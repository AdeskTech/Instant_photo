const mongoose = require('mongoose');

const downloadSchema = new mongoose.Schema({
  // Reference
  qrCodeId: { type: mongoose.Schema.Types.ObjectId, ref: 'QRCode', required: true },
  photoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Photo', required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  photographerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Download info
  fileName: { type: String },
  fileSize: { type: Number },
  downloadUrl: { type: String },
  
  // Tracking
  ipAddress: String,
  userAgent: String,
  referrer: String,
  
  // Payment
  paymentRequired: { type: Boolean, default: false },
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  amount: { type: Number, default: 0 },
  
  // Status
  downloadedAt: { type: Date, default: Date.now },
  expiresAt: { type: Date }, // Link expiration
  isValid: { type: Boolean, default: true }
});

// Index
downloadSchema.index({ qrCodeId: 1, downloadedAt: -1 });
downloadSchema.index({ photographerId: 1, downloadedAt: -1 });

module.exports = mongoose.model('Download', downloadSchema);
