# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All authenticated endpoints require an `Authorization` header:
```
Authorization: Bearer <JWT_TOKEN>
```

---

## Authentication Endpoints

### Register User
Create a new user account (photographer or customer).

**POST** `/auth/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "userType": "photographer" // or "customer"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "userType": "photographer"
  }
}
```

### Login
Authenticate user and get JWT token.

**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "userType": "photographer",
    "businessName": "John's Photography"
  }
}
```

### Get Current User
Get authenticated user's profile.

**GET** `/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "userType": "photographer",
  "businessName": "John's Photography",
  "bio": "Professional photographer",
  "profilePhoto": "https://...",
  "socialMedia": {
    "instagram": "@johndoe",
    "facebook": "johndoe",
    "website": "johndoe.com"
  }
}
```

### Refresh Token
Get a new authentication token.

**POST** `/auth/refresh`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "token": "eyJhbGc..."
}
```

---

## Event Endpoints

### Create Event
Create a new photography event.

**POST** `/events`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "Smith Wedding",
  "description": "Beautiful outdoor wedding ceremony",
  "eventDate": "2024-06-15T14:00:00Z",
  "eventLocation": "Central Park, NY",
  "eventType": "wedding"
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Smith Wedding",
  "eventDate": "2024-06-15T14:00:00Z",
  "photographerId": "507f1f77bcf86cd799439011",
  "totalPhotos": 0,
  "uploadedPhotos": 0,
  "createdAt": "2024-01-20T10:00:00Z"
}
```

### List Events
Get all events for authenticated photographer.

**GET** `/events`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Smith Wedding",
    "eventDate": "2024-06-15T14:00:00Z",
    "eventLocation": "Central Park, NY",
    "uploadedPhotos": 45,
    "totalViews": 120,
    "totalDownloads": 45
  }
]
```

### Get Single Event
Get detailed event information.

**GET** `/events/:id`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Smith Wedding",
  "description": "Beautiful outdoor wedding ceremony",
  "eventDate": "2024-06-15T14:00:00Z",
  "eventLocation": "Central Park, NY",
  "eventType": "wedding",
  "photographerId": "507f1f77bcf86cd799439011",
  "uploadedPhotos": 45,
  "totalViews": 120,
  "totalDownloads": 45,
  "totalRevenueGenerated": 45.00,
  "chargePerDownload": true,
  "pricePerDownload": 1.00
}
```

### Update Event
Modify event details.

**PUT** `/events/:id`

**Headers:** `Authorization: Bearer <token>`

**Request Body:** (Any fields to update)
```json
{
  "pricePerDownload": 2.00,
  "chargePerDownload": true
}
```

**Response (200):** Updated event object

### Delete Event
Remove an event (soft delete - marks as archived).

**DELETE** `/events/:id`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Event deleted"
}
```

---

## QR Code Endpoints

### Generate QR Code
Create a QR code for an event.

**POST** `/qrcodes`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "eventId": "507f1f77bcf86cd799439012",
  "displayName": "Smith Wedding - Photos",
  "expiresAt": "2024-07-15T23:59:59Z",
  "maxDownloads": 100,
  "requiresPayment": true,
  "price": 2.00
}
```

**Response (201):**
```json
{
  "code": "ABC123XYZ",
  "qrDataUrl": "data:image/png;base64,iVBORw0KGgoA...",
  "accessUrl": "http://localhost:3000/gallery/ABC123XYZ",
  "expiresAt": "2024-07-15T23:59:59Z"
}
```

### Get QR Code & Gallery
Access gallery via QR code (public endpoint).

**GET** `/qrcodes/:code`

**Response (200):**
```json
{
  "event": {
    "name": "Smith Wedding",
    "date": "2024-06-15T14:00:00Z",
    "location": "Central Park, NY"
  },
  "qrCode": {
    "code": "ABC123XYZ",
    "requiresPayment": true,
    "price": 2.00
  },
  "photos": [
    {
      "id": "507f1f77bcf86cd799439013",
      "thumbnailUrl": "https://...",
      "caption": "First Dance"
    }
  ]
}
```

### Get QR Code Analytics
View QR code performance metrics.

**GET** `/qrcodes/:code/analytics`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "code": "ABC123XYZ",
  "totalScans": 150,
  "totalDownloads": 45,
  "totalRevenue": 90.00,
  "createdAt": "2024-06-15T10:00:00Z",
  "expiresAt": "2024-07-15T23:59:59Z",
  "accessHistory": [
    {
      "timestamp": "2024-06-20T14:30:00Z",
      "ipAddress": "192.168.1.1",
      "downloadedPhotos": ["507f1f77bcf86cd799439013"]
    }
  ]
}
```

### List QR Codes
Get all QR codes for photographer.

**GET** `/qrcodes/list?eventId=:eventId`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "code": "ABC123XYZ",
    "displayName": "Smith Wedding",
    "totalScans": 150,
    "totalDownloads": 45,
    "totalRevenue": 90.00,
    "createdAt": "2024-06-15T10:00:00Z"
  }
]
```

### Deactivate QR Code
Disable a QR code.

**DELETE** `/qrcodes/:code/deactivate`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "QR code deactivated",
  "code": "ABC123XYZ"
}
```

---

## Payment Endpoints

### Create Payment Session
Initiate a Stripe payment for photo downloads.

**POST** `/payments/create-session`

**Request Body:**
```json
{
  "items": [
    {
      "photoId": "507f1f77bcf86cd799439013",
      "price": 2.00,
      "quantity": 1
    }
  ],
  "qrCodeId": "507f1f77bcf86cd799439014"
}
```

**Response (200):**
```json
{
  "clientSecret": "pi_1234567890",
  "sessionId": "cs_test_..."
}
```

### Payment Webhook
Handle Stripe webhook events (POST from Stripe).

**POST** `/payments/webhook`

**Headers:** `Stripe-Signature: <signature>`

Will process successful payments and generate download links.

### Payment History
Get photographer's payment history.

**GET** `/payments/history`

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439015",
    "stripePaymentId": "pi_1234567890",
    "amount": 10.00,
    "currency": "USD",
    "status": "completed",
    "photographerEarnings": 9.00,
    "createdAt": "2024-06-20T14:30:00Z",
    "completedAt": "2024-06-20T14:35:00Z"
  }
]
```

---

## Photographer Endpoints

### Get Photographer Profile
Get public photographer profile.

**GET** `/photographers/:id`

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "firstName": "John",
  "lastName": "Doe",
  "businessName": "John's Photography",
  "bio": "Professional photographer",
  "profilePhoto": "https://...",
  "portfolioUrl": "https://johndoe.com",
  "socialMedia": {
    "instagram": "@johndoe",
    "facebook": "johndoe"
  }
}
```

### Update Photographer Profile
Update photographer's profile information.

**PUT** `/photographers/profile`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "businessName": "John's Photography Studio",
  "businessDescription": "Professional event photography",
  "portfolioUrl": "https://johndoe.com",
  "socialMedia": {
    "instagram": "@johndoe_photos",
    "facebook": "johndoephoto"
  },
  "pricePerDownload": 2.00
}
```

**Response (200):** Updated user object

### List All Photographers
Get directory of photographers.

**GET** `/photographers?page=1&limit=20`

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "businessName": "John's Photography",
    "profilePhoto": "https://...",
    "pricePerDownload": 2.00
  }
]
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided"
}
```

### 403 Forbidden
```json
{
  "error": "Only photographers can access this resource"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting

To prevent abuse, implement rate limiting:
- 100 requests per minute per IP
- 1000 requests per day per user

---

## Pagination

For list endpoints, use query parameters:
```
GET /endpoint?page=1&limit=20&sort=-createdAt
```

Response:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```
