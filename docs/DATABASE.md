# Database Schema

## Overview
This document describes all MongoDB collections and their relationships in the InstantPic system.

## Collections

### Users Collection
Stores user information for both photographers and customers.

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  
  // User Type
  userType: String (enum: ['photographer', 'customer']),
  
  // Profile
  profilePhoto: String,
  bio: String,
  phoneNumber: String,
  
  // Photographer Specific
  businessName: String,
  businessDescription: String,
  portfolioUrl: String,
  socialMedia: {
    instagram: String,
    facebook: String,
    website: String
  },
  
  // Pricing
  pricePerDownload: Number,
  subscriptionTier: String (enum: ['free', 'pro', 'enterprise']),
  
  // Status
  isVerified: Boolean,
  isActive: Boolean,
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date
}
```

### Events Collection
Stores photography events created by photographers.

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  eventDate: Date,
  eventLocation: String,
  eventType: String (enum: ['wedding', 'corporate', 'birthday', 'graduation', 'other']),
  
  photographerId: ObjectId (ref: 'User'),
  
  totalPhotos: Number,
  uploadedPhotos: Number,
  
  isPublic: Boolean,
  accessExpiration: Date,
  maxDownloads: Number,
  
  chargePerDownload: Boolean,
  pricePerDownload: Number,
  
  // Analytics
  totalViews: Number,
  totalDownloads: Number,
  totalRevenueGenerated: Number,
  
  isActive: Boolean,
  isArchived: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

### Photos Collection
Individual photos uploaded for events.

```javascript
{
  _id: ObjectId,
  originalFileName: String,
  fileName: String (unique),
  fileSize: Number,
  fileType: String,
  
  originalUrl: String,
  thumbnailUrl: String,
  
  eventId: ObjectId (ref: 'Event'),
  photographerId: ObjectId (ref: 'User'),
  
  caption: String,
  tags: [String],
  orderIndex: Number,
  
  hasWatermark: Boolean,
  isProcessed: Boolean,
  processedAt: Date,
  
  isActive: Boolean,
  isDeleted: Boolean,
  deletedAt: Date,
  
  downloadCount: Number,
  viewCount: Number,
  
  uploadedAt: Date,
  updatedAt: Date
}
```

### QRCodes Collection
Unique QR codes for accessing event galleries.

```javascript
{
  _id: ObjectId,
  code: String (unique, short code like "ABC123"),
  qrDataUrl: String (base64 or URL),
  
  eventId: ObjectId (ref: 'Event'),
  photographerId: ObjectId (ref: 'User'),
  
  accessToken: String (unique, long secure token),
  isActive: Boolean,
  expiresAt: Date,
  
  maxDownloads: Number,
  maxAccesses: Number,
  
  requiresPayment: Boolean,
  price: Number,
  
  displayName: String,
  colorScheme: {
    dark: String,
    light: String
  },
  
  // Analytics
  totalScans: Number,
  totalDownloads: Number,
  totalRevenue: Number,
  accessHistory: [{
    timestamp: Date,
    ipAddress: String,
    userAgent: String,
    downloadedPhotos: [ObjectId]
  }],
  
  createdAt: Date,
  updatedAt: Date
}
```

### Downloads Collection
Tracks all photo downloads.

```javascript
{
  _id: ObjectId,
  
  qrCodeId: ObjectId (ref: 'QRCode'),
  photoId: ObjectId (ref: 'Photo'),
  eventId: ObjectId (ref: 'Event'),
  photographerId: ObjectId (ref: 'User'),
  
  fileName: String,
  fileSize: Number,
  downloadUrl: String,
  
  // Tracking
  ipAddress: String,
  userAgent: String,
  referrer: String,
  
  // Payment
  paymentRequired: Boolean,
  paymentId: ObjectId (ref: 'Payment'),
  amount: Number,
  
  // Status
  downloadedAt: Date,
  expiresAt: Date,
  isValid: Boolean
}
```

### Payments Collection
Records all payment transactions.

```javascript
{
  _id: ObjectId,
  
  stripePaymentId: String (unique),
  stripeSessionId: String,
  
  photographerId: ObjectId (ref: 'User'),
  qrCodeId: ObjectId (ref: 'QRCode'),
  eventId: ObjectId (ref: 'Event'),
  
  customerEmail: String,
  customerName: String,
  
  amount: Number (cents),
  currency: String,
  description: String,
  
  items: [{
    photoId: ObjectId,
    fileName: String,
    price: Number,
    quantity: Number
  }],
  
  // Fees
  stripeFee: Number,
  platformFee: Number,
  photographerEarnings: Number,
  
  // Status
  status: String (enum: ['pending', 'completed', 'failed', 'refunded']),
  payoutStatus: String (enum: ['pending', 'processing', 'completed', 'failed']),
  payoutId: String,
  payoutDate: Date,
  
  createdAt: Date,
  completedAt: Date,
  refundedAt: Date
}
```

## Relationships

```
User (Photographer) ------> Events
                      \----> Photos
                      \----> QRCodes
                      \----> Payments
                      \----> Downloads (via photos)

Event ----------> Photos
      \---------> QRCodes

QRCode ----------> Downloads
       \---------> Payments
        \-------> Access History

Photo ----------> Downloads
       \-------> Views/Downloads stats
```

## Indexes

Create these indexes for optimal performance:

```javascript
// Users
db.users.createIndex({ email: 1 })
db.users.createIndex({ userType: 1 })

// Events
db.events.createIndex({ photographerId: 1, createdAt: -1 })
db.events.createIndex({ isActive: 1, isArchived: 1 })

// Photos
db.photos.createIndex({ eventId: 1, orderIndex: 1 })
db.photos.createIndex({ photographerId: 1, uploadedAt: -1 })
db.photos.createIndex({ isDeleted: 1 })

// QRCodes
db.qrcodes.createIndex({ code: 1 })
db.qrcodes.createIndex({ accessToken: 1 })
db.qrcodes.createIndex({ eventId: 1 })
db.qrcodes.createIndex({ photographerId: 1 })
db.qrcodes.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })

// Downloads
db.downloads.createIndex({ qrCodeId: 1, downloadedAt: -1 })
db.downloads.createIndex({ photographerId: 1, downloadedAt: -1 })

// Payments
db.payments.createIndex({ photographerId: 1, createdAt: -1 })
db.payments.createIndex({ stripePaymentId: 1 })
db.payments.createIndex({ status: 1 })
```
