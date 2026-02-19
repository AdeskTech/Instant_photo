# InstantPic - Quick Start Guide

Get your photography QR code platform running in 5 minutes! 🚀

## Prerequisites (2 minutes)

1. **Install Node.js 18+**
   - Download from https://nodejs.org/
   - Verify: `node --version` in terminal

2. **Install MongoDB**
   - Download from https://www.mongodb.com/products/tools/compass
   - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

3. **Git** (for version control)
   - Verify: `git --version`

## Setup (3 minutes)      

### Step 1: Backend Setup
```bash
# Navigate to project
cd e:\Company\Instand_Pic

# Go to backend
cd backend

# Install dependencies
npm install

# Create .env file
echo MONGODB_URI=mongodb://localhost:27017/instantpic > .env.local
echo JWT_SECRET=your_super_secret_key_change_this >> .env.local
echo NODE_ENV=development >> .env.local
echo PORT=5000 >> .env.local
echo FRONTEND_URL=http://localhost:3000 >> .env.local

# Start backend server
npm run dev
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected: localhost
```

### Step 2: Frontend Setup (New Terminal)
```bash
# From project root
cd frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```

**Expected Output:**
```
▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

## You're Live! 🎉

### Test the Platform

1. **Open http://localhost:3000** in browser

2. **Create Account**
   - Click "Become a Photographer"
   - Enter: John Doe, john@test.com, password123
   - Select "Photographer"

3. **Create Event**
   - Go to Dashboard
   - Click "Create Event"
   - Name: "Test Wedding"
   - Date: Select today
   - Click "Create"

4. **Generate QR Code**
   - Click "Generate QR" on your event
   - Download/print the QR code

5. **Test as Customer**
   - Open new incognito window
   - Scan QR code with phone
   - See gallery and download photos

## What's Next?

### Add Sample Photos
See [Upload Photos Guide](./docs/SETUP.md#adding-sample-photos)

### Setup Payments
Configure Stripe: [Payment Setup](./docs/DEPLOYMENT.md#stripe-setup)

### Deploy to Production
Follow: [Deployment Guide](./docs/DEPLOYMENT.md)

## Troubleshooting

### MongoDB Connection Error
```bash
# Windows: Start MongoDB
net start MongoDB

# Mac: 
brew services start mongodb-community

# Linux:
sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## Key Features

✅ **Photographer Dashboard**
- Create and manage events
- Generate QR codes
- Track downloads
- View analytics

✅ **QR Code Gallery**
- Public access via QR code
- Photo browsing
- Batch download
- Mobile responsive

✅ **User Authentication**
- Photographer signup
- Customer login (optional)
- JWT token management

✅ **Coming Soon**
- Payment processing
- Email notifications
- Photo upload
- Advanced analytics

## Project Structure

```
instantpic/
├── frontend/          # React Next.js app (port 3000)
├── backend/           # Node.js Express API (port 5000)
├── docs/              # Documentation
└── README.md          # This file
```

## Common Commands

### Backend
```bash
cd backend

npm run dev      # Start development server
npm test         # Run tests
npm run build    # Build for production
```

### Frontend
```bash
cd frontend

npm run dev      # Start development server
npm run build    # Build for production
npm run export   # Export as static HTML
```

## API Endpoints

```
POST   /api/auth/register        # Create account
POST   /api/auth/login           # Login
GET    /api/events               # Get user's events
POST   /api/events               # Create event
POST   /api/qrcodes              # Generate QR code
GET    /api/qrcodes/:code        # Access gallery
```

Full API docs: [API.md](./docs/API.md)

## Need Help?

- 📖 **Setup Issues?** See [SETUP.md](./docs/SETUP.md)
- 🏗️ **Architecture?** See [ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- 🚀 **Deploy?** See [DEPLOYMENT.md](./docs/DEPLOYMENT.md)
- 💾 **Database?** See [DATABASE.md](./docs/DATABASE.md)

## Security Notes

⚠️ **Development Only**
- JWT_SECRET is hardcoded
- No HTTPS
- Database is local

🔒 **Before Production**
- Change JWT_SECRET to random 32+ char string
- Enable HTTPS/SSL
- Use environment variables for all secrets
- Enable CORS properly
- Setup rate limiting
- Enable database authentication

## Features Roadmap

- [x] User authentication
- [x] Event management
- [x] QR code generation
- [x] Photo gallery
- [ ] Photo upload
- [ ] Stripe payments
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Photographer portfolio
- [ ] Admin dashboard

## License

MIT - Feel free to use this for your projects!

---

**Happy building! 🚀📸**

Questions? Check the [full documentation](./docs/SETUP.md)
