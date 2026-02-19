const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  // Basic info
  name: { type: String, required: true },
  description: { type: String },
  
  // Event details
  eventDate: { type: Date, required: true },
  eventLocation: { type: String },
  eventType: { 
    type: String, 
    enum: ['wedding', 'corporate', 'birthday', 'graduation', 'other'],
    default: 'other'
  },
  
  // Photographer reference
  photographerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Photo information
  totalPhotos: { type: Number, default: 0 },
  uploadedPhotos: { type: Number, default: 0 },
  
  // Configuration
  isPublisher: { type: Boolean, default: true }, // Can customers access
  accessExpiration: { type: Date }, // When gallery expires
  maxDownloads: { type: Number, default: null }, // null = unlimited
  
  // Monetization
  chargePerDownload: { type: Boolean, default: false },
  pricePerDownload: { type: Number, default: 0 },
  
  // Analytics
  totalViews: { type: Number, default: 0 },
  totalDownloads: { type: Number, default: 0 },
  totalRevenueGenerated: { type: Number, default: 0 },
  
  // Status
  isActive: { type: Boolean, default: true },
  isArchived: { type: Boolean, default: false },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Index for faster queries
eventSchema.index({ photographerId: 1, createdAt: -1 });

module.exports = mongoose.model('Event', eventSchema);
