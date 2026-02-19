const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // User info
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  
  // User type: photographer or customer
  userType: { type: String, enum: ['photographer', 'customer'], default: 'customer' },
  
  // Profile information
  profilePhoto: { type: String },
  bio: { type: String },
  phoneNumber: { type: String },
  
  // Photographer specific
  businessName: { type: String },
  businessDescription: { type: String },
  portfolioUrl: { type: String },
  socialMedia: {
    instagram: String,
    facebook: String,
    website: String
  },
  
  // Pricing
  pricePerDownload: { type: Number, default: 0 }, // Free by default
  subscriptionTier: { type: String, enum: ['free', 'pro', 'enterprise'], default: 'free' },
  
  // Account status
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
