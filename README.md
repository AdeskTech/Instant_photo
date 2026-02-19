# InstantPic - Photography QR Code Download Platform

A complete solution for photographers to manage post-event photo galleries, allow customers to download their photos via QR codes, and advertise photographer's work.

## 🎯 Project Overview

InstantPic is a full-stack web application designed for the photography industry:
- **Customers**: Scan QR codes to access their event photos for download
- **Photographers**: Upload photos, generate QR codes, showcase portfolio, and earn from downloads
- **Features**: Photo gallery, QR code generation, payment processing, download management

## 📋 Project Structure

```
instantpic/
├── frontend/              # React/Next.js application
├── backend/               # Node.js/Express API server
├── docs/                  # Documentation
├── docker-compose.yml     # Container orchestration
├── .env.example           # Environment variables template
└── README.md              # This file
```

## 🛠 Tech Stack

### Frontend
- **Next.js** - React framework with SSR
- **TailwindCSS** - UI styling
- **Zustand** - State management
- **Axios** - HTTP client
- **react-qr-code** - QR code scanning

### Backend
- **Node.js + Express** - API server
- **MongoDB** - Database
- **JWT** - Authentication
- **Stripe** - Payment processing
- **AWS S3 / Local Storage** - Photo storage
- **QRCode** - QR code generation

### DevOps
- **Docker** - Containerization
- **MongoDB Atlas** - Cloud database (optional)
- **AWS** or **Azure** - Cloud deployment

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Stripe account
- AWS S3 bucket (or local storage)

### Installation

1. **Clone and Setup**
```bash
cd e:\Company\Instand_Pic
npm install
```

2. **Environment Variables**
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

3. **Start Development**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

4. **Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000/api-docs

## 📚 Key Features

### User Authentication
- Photographer registration and login
- Customer QR code access
- JWT token management

### Photo Management
- Upload multiple photos
- Organize into events/galleries
- Watermark and quality settings
- Download tracking

### QR Code System
- Unique QR codes per event
- Custom branding options
- Expiration and access control
- Analytics per QR code

### Payment Integration
- Stripe checkout
- Subscription plans
- Per-download pricing
- Photographer earnings tracking

### Portfolio Showcase
- Photographer profile page
- Portfolio gallery
- Testimonials and ratings
- Social media integration

## 📖 Documentation

See [docs/](docs/) folder for:
- [API Documentation](docs/API.md)
- [Database Schema](docs/DATABASE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Architecture](docs/ARCHITECTURE.md)

## 🔧 Development Guide

### Backend Development
```bash
cd backend
npm install
npm run dev          # Start development server
npm run test         # Run tests
npm run build        # Build for production
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run linter
```

## 🗄 Database Setup

### MongoDB Connection
1. Local: `mongodb://localhost:27017/instantpic`
2. Cloud: MongoDB Atlas connection string

### Initial Collections
- users
- events
- photos
- qr_codes
- downloads
- payments

## 💳 Payment Configuration

1. Create Stripe account: https://stripe.com
2. Get API keys (public and secret)
3. Add to .env:
```
STRIPE_PUBLIC_KEY=pk_...
STRIPE_SECRET_KEY=sk_...
```

## 🌐 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Cloud Deployment
- **Vercel**: Frontend hosting (free tier available)
- **Railway/Render**: Backend hosting
- **AWS/Azure**: Database and storage

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.

## 📊 API Endpoints Overview

```
Authentication
  POST   /api/auth/register
  POST   /api/auth/login
  POST   /api/auth/refresh

Events
  GET    /api/events
  POST   /api/events
  GET    /api/events/:id
  PUT    /api/events/:id
  DELETE /api/events/:id

Photos
  GET    /api/photos
  POST   /api/photos/upload
  GET    /api/photos/:id
  DELETE /api/photos/:id

QR Codes
  POST   /api/qrcodes/generate
  GET    /api/qrcodes/:code
  GET    /api/qrcodes/:code/analytics

Downloads
  GET    /api/downloads/:qrCode
  POST   /api/downloads/:photoId

Payments
  POST   /api/payments/create-session
  POST   /api/payments/webhook
  GET    /api/payments/history
```

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📝 Environment Variables

Create `.env.local` file:

```
# Database
MONGODB_URI=mongodb://localhost:27017/instantpic

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d

# Storage
STORAGE_TYPE=local  # or 's3'
AWS_BUCKET_NAME=
AWS_REGION=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=

# Stripe
STRIPE_PUBLIC_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Email
SENDGRID_API_KEY=

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000

# Server
NODE_ENV=development
PORT=5000
```

## 📞 Support

For issues and questions, please create an issue in the repository.

## 📄 License

MIT License - See LICENSE file

---

**Built with ❤️ for photographers around the world**
