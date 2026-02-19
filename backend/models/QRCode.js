const mongoose = require('mongoose');

const qrCodeSchema = new mongoose.Schema({
  // QR code data
  code: { type: String, required: true, unique: true }, // Unique identifier
  qrDataUrl: { type: String, required: true }, // SVG or PNG data
  
  // Event reference
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  photographerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Access control
  accessToken: { type: String, required: true, unique: true },
  isActive: { type: Boolean, default: true },
  expiresAt: { type: Date }, // When QR code expires
  
  // Configuration
  maxDownloads: { type: Number, default: null }, // null = unlimited
  maxAccesses: { type: Number, default: null }, // Limit scans
  requiresPayment: { type: Boolean, default: false },
  price: { type: Number, default: 0 },
  
  // Custom branding
  displayName: { type: String }, // Event name for QR
  colorScheme: { // For future QR customization
    dark: { type: String, default: '#000000' },
    light: { type: String, default: '#FFFFFF' }
  },
  
  // Analytics
  totalScans: { type: Number, default: 0 },
  totalDownloads: { type: Number, default: 0 },
  totalRevenue: { type: Number, default: 0 },
  accessHistory: [{
    timestamp: { type: Date, default: Date.now },
    ipAddress: String,
    userAgent: String,
    downloadedPhotos: [mongoose.Schema.Types.ObjectId]
  }],
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Index for faster lookups
qrCodeSchema.index({ code: 1 });
qrCodeSchema.index({ accessToken: 1 });
qrCodeSchema.index({ eventId: 1 });
qrCodeSchema.index({ photographerId: 1 });

module.exports = mongoose.model('QRCode', qrCodeSchema);
