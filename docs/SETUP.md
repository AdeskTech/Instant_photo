# Setup & Installation Guide

## Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB (local or cloud)
- A code editor (VS Code recommended)
- Git

## Step 1: Clone and Initial Setup

```bash
# Navigate to project directory
cd e:\Company\Instand_Pic

# Install dependencies for both frontend and backend
npm install
```

## Step 2: Setup Backend

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

```bash
# Copy example to actual
cp .env.example .env.local

# Edit .env.local with your configuration
```

Create your `.env.local` file with:

```
# Database
MONGODB_URI=mongodb://localhost:27017/instantpic

# JWT
JWT_SECRET=your_super_secret_key_min_32_chars
JWT_EXPIRE=7d

# Node Settings
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Storage (local or S3)
STORAGE_TYPE=local
UPLOAD_DIR=./uploads

# Stripe (optional for development)
STRIPE_PUBLIC_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx

# Email (optional)
# SENDGRID_API_KEY=your_key_here
```

### 3. Start MongoDB

**Option 1: Local MongoDB**
```bash
# Start MongoDB service
mongod
```

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string: `mongodb+srv://user:password@cluster.mongodb.net/instantpic`
4. Add to `.env.local`

### 4. Initialize Database

```bash
# Optional: Seed sample data
# Create a seed script to initialize collections if needed
```

### 5. Start Backend Server

```bash
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB Connected: localhost
```

## Step 3: Setup Frontend

### 1. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 2. Create `.env.local`

```bash
cp .env.example .env.local
```

Or create manually:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Start Frontend Development Server

```bash
npm run dev
```

Expected output:
```
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

## Step 4: Access the Application

### URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/health

### Test the Setup

1. Open http://localhost:3000
2. Click "Create an Account"
3. Register as a photographer
4. Create an event
5. Generate a QR code
6. Test the gallery access

## Development Workflow

### Terminal Setup (Recommended)

**Terminal 1 - Backend**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Optional: MongoDB Shell**
```bash
mongosh
# View collections
use instantpic
show collections
db.users.find()
```

## Building for Production

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm start
```

## Docker Setup (Optional)

### Single Command Deploy

```bash
# In root directory
docker-compose up -d
```

### Create `docker-compose.yml`

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: instantpic
    volumes:
      - mongo_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://mongodb:27017/instantpic
      JWT_SECRET: your_secret_key
      NODE_ENV: production
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:5000
    depends_on:
      - backend

volumes:
  mongo_data:
```

## Cloud Deployment

### Option 1: Vercel (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd frontend
vercel
```

### Option 2: Railway (Backend)

1. Push code to GitHub
2. Connect to Railway.app
3. Configure environment variables
4. Deploy

### Option 3: AWS/Azure

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed cloud setup.

## Troubleshooting

### MongoDB Connection Failed

```bash
# Check if MongoDB is running
netstat -an | grep 27017

# Or restart MongoDB
# Windows:
net stop MongoDB
net start MongoDB

# Mac/Linux:
brew services restart mongodb-community
```

### Port Already in Use

```bash
# Find process on port
lsof -i :5000  # Backend
lsof -i :3000  # Frontend

# Kill process
kill -9 <PID>
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Environment Variables Not Loading

- Restart dev server after adding `.env.local`
- Ensure variables are prefixed with `NEXT_PUBLIC_` in frontend
- No `NEXT_PUBLIC_` prefix needed in backend

## Next Steps After Setup

1. ✅ Test user registration
2. ✅ Create events as photographer
3. ✅ Upload photos to events
4. ✅ Generate QR codes
5. ✅ Test gallery access
6. 🔜 Set up Stripe payments
7. 🔜 Configure email notifications
8. 🔜 Deploy to production

## Support & Resources

- **Backend API Docs**: http://localhost:5000/api-docs (coming soon)
- **Frontend Docs**: See [FRONTEND.md](./FRONTEND.md)
- **Architecture**: See [ARCHITECTURE.md](./ARCHITECTURE.md)
