# System Architecture

## Overview Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Next.js Frontend (React)                                │  │
│  │  - Photo Gallery Interface                               │  │
│  │  - QR Code Scanner                                       │  │
│  │  - Photographer Dashboard                                │  │
│  │  - User Authentication UI                                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                    HTTP/REST │ API
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API LAYER (Backend)                        │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Express.js REST API                                     │  │
│  │  - Authentication Service (JWT)                          │  │
│  │  - Event Management                                      │  │
│  │  - Photo Management                                      │  │
│  │  - QR Code Generation                                    │  │
│  │  - Payment Processing (Stripe Integration)               │  │
│  │  - File Management (S3/Local)                            │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ├──────────────┬──────────────┐
                              ▼              ▼              ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│   MongoDB        │  │  Stripe API      │  │   AWS S3         │
│   Database       │  │   Payment        │  │   File Storage   │
│                  │  │   Processing     │  │   (Optional)     │
├──────────────────┤  ├──────────────────┤  ├──────────────────┤
│ Collections:     │  │ - Charges        │  │ - Photo uploads  │
│ - Users          │  │ - Customers      │  │ - Thumbnails     │
│ - Events         │  │ - Payouts        │  │ - Downloads      │
│ - Photos         │  │                  │  │                  │
│ - QRCodes        │  │                  │  │                  │
│ - Downloads      │  │                  │  │                  │
│ - Payments       │  │                  │  │                  │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

## Component Architecture

### Frontend Components

```
app/
├── page.js                    # Home/Landing page
├── layout.js                  # Root layout with providers
├── globals.css               # Global styles
├── providers.js              # Context/store initialization
│
├── auth/
│   ├── login/page.js        # Login form
│   └── register/page.js      # Registration form
│
├── gallery/
│   └── [code]/page.js       # Photo gallery (public)
│
└── photographer/
    ├── dashboard/page.js     # Main dashboard
    ├── events/page.js        # Events management
    ├── create-event/page.js  # Event creation
    └── qr-code/[id]/page.js # QR code generation

components/
├── Header.js                 # Navigation header
├── Footer.js                 # Footer
├── EventCard.js             # Reusable event card
├── PhotoGrid.js             # Photo gallery grid
└── QRCodeViewer.js          # QR code display

store/
└── index.js                 # Zustand stores
    ├── useAuthStore         # Authentication state
    ├── useEventStore        # Events state
    └── useQRCodeStore       # QR codes state

hooks/
├── useAuth.js              # Custom auth hook
├── usePhotographers.js     # Get photographers list
└── useQRCode.js            # QR code operations
```

### Backend Structure

```
backend/
├── server.js               # App entry point
├── models/
│   ├── User.js            # User schema
│   ├── Event.js           # Event schema
│   ├── Photo.js           # Photo schema
│   ├── QRCode.js          # QR code schema
│   ├── Download.js        # Download tracking
│   └── Payment.js         # Payment records
│
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── events.js          # Event CRUD routes
│   ├── photos.js          # Photo management routes
│   ├── qrcodes.js         # QR code routes
│   ├── downloads.js       # Download tracking routes
│   ├── payments.js        # Payment routes
│   └── photographers.js   # Photographer profile routes
│
├── controllers/
│   ├── authController.js  # Auth logic
│   ├── eventController.js # Event logic
│   ├── qrCodeController.js# QR code logic
│   └── paymentController.js# Payment logic
│
├── middleware/
│   ├── auth.js            # JWT authentication
│   ├── validation.js      # Input validation
│   └── errorHandler.js    # Error handling
│
└── utils/
    ├── fileManager.js     # File upload/storage
    ├── qrGenerator.js     # QR code generation
    ├── emailService.js    # Email notifications
    └── stripe.js          # Stripe integration
```

## Data Flow

### User Registration Flow
```
User Input (Frontend)
    │
    ▼
POST /api/auth/register
    │
    ▼
authController.register()
    │
    ├─ Validate input
    ├─ Hash password (bcrypt)
    ├─ Create User document
    │
    ▼
Generate JWT Token
    │
    ▼
Return token + user data (Frontend)
    │
    ▼
Store token in localStorage
```

### QR Code Generation & Access Flow
```
Photographer: Create Event
    │ (POST /events)
    ▼
Create Event Document
    │
    ▼
Photographer: Generate QR Code
    │ (POST /qrcodes)
    ▼
Generate unique code + access token
    │
    ▼
Create QR image (base64)
    │
    ▼
Store QRCode document
    │
    ▼
Return QR code data + access URL
    │
    ▼
Customer: Scan QR Code
    │
    ▼
GET /qrcodes/:code (Public)
    │
    ├─ Verify code exists & not expired
    ├─ Fetch event & photodata
    ├─ Record scan in access history
    │
    ▼
Display Gallery
    │
    ▼
Customer: Select photos & download
    │
    ▼
POST /payments/create-session (if paid)
    │
    ▼
Stripe Payment Processing
    │
    ▼
POST /payments/webhook (Stripe)
    │
    ├─ Verify payment
    ├─ Create Download records
    ├─ Update photographer earnings
    │
    ▼
Generate download links
```

## Authentication Flow

```
1. User Login
   email + password → POST /auth/login
                 ↓
         Verify credentials (bcrypt)
                 ↓
         Generate JWT token
                 ↓
         Return token (valid for 7 days)

2. Access Protected Endpoint
   Request with "Authorization: Bearer <token>"
                 ↓
         Verify token signature
                 ↓
         Decode & extract user ID
                 ↓
         Attach user to request object
                 ↓
         Proceed to route handler

3. Token Expiration
   Old token expires
                 ↓
         POST /auth/refresh
                 ↓
         Generate new token
                 ↓
         Return new token
```

## Database Relationships

```
User (Photographer)
    ├─── hasMany Events
    │        ├─── hasMany Photos
    │        ├─── hasMany QRCodes
    │        └─── hasMany Downloads
    │
    ├─── hasMany QRCodes
    ├─── hasMany Payments
    └─── hasMany Downloads

Event
    ├─── belongsTo User (photographer)
    ├─── hasMany Photos
    ├─── hasMany QRCodes
    └─── hasMany Downloads

Photo
    ├─── belongsTo Event
    ├─── belongsTo User (photographer)
    └─── hasMany Downloads

QRCode
    ├─── belongsTo Event
    ├─── belongsTo User (photographer)
    ├─── hasMany Downloads
    └─── hasMany Payments

Payment
    ├─── belongsTo User (photographer)
    ├─── belongsTo QRCode
    └─── belongsTo Event

Download
    ├─── belongsTo QRCode
    ├─── belongsTo Photo
    ├─── belongsTo Event
    └─── belongsTo Payment (optional)
```

## Security Architecture

```
Frontend Security:
├─ HTTPS only (production)
├─ Token stored in secure storage
├─ CORS protection
├─ Input validation
└─ XSS prevention (React escaping)

Backend Security:
├─ JWT token validation
├─ Password hashing (bcrypt)
├─ SQL injection prevention (Mongoose)
├─ Rate limiting
├─ Input validation & sanitization
├─ CORS whitelist
├─ Helmet.js security headers
└─ Request logging & monitoring

Data Security:
├─ Environment variables for secrets
├─ Encrypted payment data (Stripe)
├─ Database access control
├─ Regular backups
└─ GDPR compliance (data deletion)
```

## Scalability Considerations

### Horizontal Scaling
- Load balancer in front of multiple backend instances
- Database replication (MongoDB Atlas)
- CDN for static assets (Cloudflare/AWS CloudFront)
- S3 for photo storage (unlimited, auto-scaling)

### Vertical Scaling
- Increase server resources
- Cache frequently accessed data (Redis)
- Optimize database queries with indexes

### Performance
- Database indexes on commonly queried fields
- API response pagination
- Image lazy loading on frontend
- Compression (gzip)
- Caching headers

## Deployment Architecture

```
Production Environment:
┌──────────────────────────────────────┐
│         Load Balancer                │
│         (AWS ELB / Nginx)            │
└──────────────────┬───────────────────┘
                   │
        ┌──────────┼──────────┐
        ▼          ▼          ▼
    ┌─────────┐┌─────────┐┌─────────┐
    │Backend 1││Backend 2││Backend 3│
    │Container││Container││Container│
    └────┬────┘└────┬────┘└────┬────┘
         │          │          │
         └──────────┼──────────┘
                    ▼
        ┌─────────────────────────┐
        │  MongoDB Atlas Cloud    │
        │  (Replicated)           │
        └─────────────────────────┘
        
        ┌─────────────────────────┐
        │  AWS S3 (Photos)        │
        │  CloudFront CDN         │
        └─────────────────────────┘
```

## Error Handling

```
Client Error (4xx)
    ├─ 400: Bad Request
    ├─ 401: Unauthorized (invalid/missing token)
    ├─ 403: Forbidden (insufficient permissions)
    └─ 404: Not Found

Server Error (5xx)
    ├─ 500: Internal Server Error
    ├─ Logging to monitoring service
    ├─ Alert to development team
    └─ Return generic error to client
```
