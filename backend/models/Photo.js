const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema({
  // Photo metadata
  originalFileName: { type: String, required: true },
  fileName: { type: String, required: true, unique: true },
  fileSize: { type: Number },
  fileType: { type: String },
  
  // File paths
  originalUrl: { type: String, required: true }, // Full resolution
  thumbnailUrl: { type: String }, // Preview thumbnail
  
  // Event reference
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  photographerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Photo details
  caption: { type: String },
  tags: [String],
  orderIndex: { type: Number, default: 0 }, // For sorting in gallery
  
  // Quality and processing
  hasWatermark: { type: Boolean, default: false },
  isProcessed: { type: Boolean, default: false },
  processedAt: { type: Date },
  
  // Status
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date },
  
  // Statistics
  downloadCount: { type: Number, default: 0 },
  viewCount: { type: Number, default: 0 },
  
  // Timestamps
  uploadedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Index for faster queries
photoSchema.index({ eventId: 1, orderIndex: 1 });
photoSchema.index({ photographerId: 1, uploadedAt: -1 });

module.exports = mongoose.model('Photo', photoSchema);
