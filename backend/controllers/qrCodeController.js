const QRCode = require('qrcode');
const crypto = require('crypto');
const qrCodeModel = require('../models/QRCode');
const Event = require('../models/Event');

// Generate unique code
const generateUniqueCode = async () => {
  let code;
  let exists = true;
  while (exists) {
    code = crypto.randomBytes(4).toString('hex').toUpperCase();
    exists = await qrCodeModel.findOne({ code });
  }
  return code;
};

// Generate QR code
const generateQRDataUrl = async (data) => {
  try {
    const qrDataUrl = await QRCode.toDataURL(data, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 300,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    return qrDataUrl;
  } catch (error) {
    throw new Error('Failed to generate QR code');
  }
};

// Create QR Code
exports.createQRCode = async (req, res) => {
  try {
    const { eventId, displayName, expiresAt, maxDownloads, requiresPayment, price } = req.body;
    const photographerId = req.user.id;

    // Validate event exists and belongs to photographer
    const event = await Event.findOne({ _id: eventId, photographerId });
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Generate unique code and access token
    const code = await generateUniqueCode();
    const accessToken = crypto.randomBytes(32).toString('hex');

    // Generate QR data URL pointing to the download page
    const qrUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/gallery/${code}`;
    const qrDataUrl = await generateQRDataUrl(qrUrl);

    // Create QR code record
    const qrCode = new qrCodeModel({
      code,
      qrDataUrl,
      accessToken,
      eventId,
      photographerId,
      displayName: displayName || event.name,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      maxDownloads: maxDownloads || null,
      requiresPayment,
      price: requiresPayment ? price : 0
    });

    await qrCode.save();

    res.status(201).json({
      code: qrCode.code,
      qrDataUrl: qrCode.qrDataUrl,
      accessUrl: qrUrl,
      expiresAt: qrCode.expiresAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get QR code by code
exports.getQRCode = async (req, res) => {
  try {
    const { code } = req.params;

    const qrCode = await qrCodeModel.findOne({ code, isActive: true });
    if (!qrCode) {
      return res.status(404).json({ error: 'QR code not found' });
    }

    // Check if expired
    if (qrCode.expiresAt && qrCode.expiresAt < new Date()) {
      return res.status(410).json({ error: 'QR code has expired' });
    }

    // Update access history
    qrCode.totalScans += 1;
    qrCode.accessHistory.push({
      timestamp: new Date(),
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });
    await qrCode.save();

    // Return event info and photos
    const event = await Event.findById(qrCode.eventId);
    const photos = await require('../models/Photo').find({ 
      eventId: qrCode.eventId,
      isActive: true,
      isDeleted: false 
    }).sort({ orderIndex: 1 });

    res.json({
      event: {
        name: event.name,
        date: event.eventDate,
        location: event.eventLocation
      },
      qrCode: {
        code: qrCode.code,
        requiresPayment: qrCode.requiresPayment,
        price: qrCode.price
      },
      photos: photos.map(p => ({
        id: p._id,
        thumbnailUrl: p.thumbnailUrl || p.originalUrl,
        caption: p.caption
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get QR code analytics
exports.getQRAnalytics = async (req, res) => {
  try {
    const { code } = req.params;
    const photographerId = req.user.id;

    const qrCode = await qrCodeModel.findOne({ code, photographerId });
    if (!qrCode) {
      return res.status(404).json({ error: 'QR code not found' });
    }

    res.json({
      code: qrCode.code,
      totalScans: qrCode.totalScans,
      totalDownloads: qrCode.totalDownloads,
      totalRevenue: qrCode.totalRevenue,
      createdAt: qrCode.createdAt,
      expiresAt: qrCode.expiresAt,
      accessHistory: qrCode.accessHistory.slice(-100) // Last 100 accesses
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// List QR codes for an event
exports.listQRCodes = async (req, res) => {
  try {
    const { eventId } = req.query;
    const photographerId = req.user.id;

    const query = { photographerId };
    if (eventId) query.eventId = eventId;

    const qrCodes = await qrCodeModel.find(query)
      .select('code displayName totalScans totalDownloads totalRevenue expiresAt createdAt')
      .sort({ createdAt: -1 });

    res.json(qrCodes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deactivate QR code
exports.deactivateQRCode = async (req, res) => {
  try {
    const { code } = req.params;
    const photographerId = req.user.id;

    const qrCode = await qrCodeModel.findOneAndUpdate(
      { code, photographerId },
      { isActive: false, updatedAt: new Date() },
      { new: true }
    );

    if (!qrCode) {
      return res.status(404).json({ error: 'QR code not found' });
    }

    res.json({ message: 'QR code deactivated', code });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
