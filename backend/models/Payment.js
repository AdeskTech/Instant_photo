const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  // Payment identification
  stripePaymentId: { type: String, required: true, unique: true },
  stripeSessionId: { type: String },
  
  // References
  photographerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  qrCodeId: { type: mongoose.Schema.Types.ObjectId, ref: 'QRCode' },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  
  // Customer info
  customerEmail: { type: String, required: true },
  customerName: { type: String },
  
  // Payment details
  amount: { type: Number, required: true }, // in cents
  currency: { type: String, default: 'USD' },
  description: { type: String },
  
  // Items
  items: [{
    photoId: mongoose.Schema.Types.ObjectId,
    fileName: String,
    price: Number,
    quantity: Number
  }],
  
  // Fee calculation
  stripeFee: { type: Number, default: 0 },
  platformFee: { type: Number, default: 0 }, // Your cut
  photographerEarnings: { type: Number, default: 0 }, // Photographer's cut
  
  // Status
  status: { 
    type: String, 
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  
  // Payout
  payoutStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  payoutId: String,
  payoutDate: Date,
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  completedAt: Date,
  refundedAt: Date
});

// Index
paymentSchema.index({ photographerId: 1, createdAt: -1 });
paymentSchema.index({ stripePaymentId: 1 });
paymentSchema.index({ status: 1 });

module.exports = mongoose.model('Payment', paymentSchema);
