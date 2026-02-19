# Project Structure & File Guide

## Complete Project Directory Tree

```
instantpic/
│
├── 📄 README.md                    # Main project documentation
├── 📄 QUICKSTART.md                # 5-minute quick start guide
├── 📄 DEVELOPMENT.md               # Development guidelines
├── 📄 .gitignore                   # Git ignore rules
│
├── 📁 backend/                     # Node.js/Express API Server
│   ├── 📄 package.json              # Dependencies & scripts
│   ├── 📄 server.js                 # Express app entry point
│   ├── 📄 .env.example              # Environment template
│   │
│   ├── 📁 models/                   # MongoDB schemas
│   │   ├── User.js                  # User model with auth
│   │   ├── Event.js                 # Event model
│   │   ├── Photo.js                 # Photo model
│   │   ├── QRCode.js                # QR code model
│   │   ├── Download.js              # Download tracking
│   │   └── Payment.js               # Payment records
│   │
│   ├── 📁 routes/                   # API endpoint definitions
│   │   ├── auth.js                  # Auth routes (register, login)
│   │   ├── events.js                # Event CRUD routes
│   │   ├── photos.js                # Photo management routes
│   │   ├── qrcodes.js               # QR code routes
│   │   ├── downloads.js             # Download tracking
│   │   ├── payments.js              # Payment processing
│   │   └── photographers.js         # Photographer profiles
│   │
│   ├── 📁 controllers/              # Business logic
│   │   ├── authController.js        # Auth logic
│   │   └── qrCodeController.js      # QR code generation & analytics
│   │
│   ├── 📁 middleware/               # Express middlewares
│   │   ├── auth.js                  # JWT authentication
│   │   ├── validation.js            # Input validation
│   │   └── errorHandler.js          # Error handling
│   │
│   └── 📁 utils/                    # Utility functions
│       ├── fileManager.js           # File upload/storage
│       ├── qrGenerator.js           # QR code generation
│       ├── emailService.js          # Email handling
│       └── stripe.js                # Stripe integration
│
├── 📁 frontend/                    # Next.js/React Frontend
│   ├── 📄 package.json              # Dependencies & scripts
│   ├── 📄 next.config.js            # Next.js configuration
│   ├── 📄 tailwind.config.js        # Tailwind CSS config
│   ├── 📄 postcss.config.js         # PostCSS config
│   ├── 📄 .env.example              # Environment template
│   │
│   ├── 📁 app/                      # Next.js app directory
│   │   ├── layout.js                # Root layout
│   │   ├── page.js                  # Home page
│   │   ├── globals.css              # Global styles
│   │   ├── providers.js             # Context providers
│   │   │
│   │   ├── 📁 auth/                 # Authentication pages
│   │   │   ├── login/page.js        # Login page
│   │   │   └── register/page.js     # Registration page
│   │   │
│   │   ├── 📁 gallery/              # Gallery pages
│   │   │   └── [code]/page.js       # Public gallery (QR code)
│   │   │
│   │   └── 📁 photographer/         # Photographer pages
│   │       ├── dashboard/page.js    # Main dashboard
│   │       ├── events/page.js       # Events list
│   │       ├── create-event/page.js # Event creation
│   │       └── qr-code/[id]/page.js # QR code editor
│   │
│   ├── 📁 components/               # Reusable React components
│   │   ├── Header.js                # Navigation header
│   │   ├── Footer.js                # Footer
│   │   ├── EventCard.js             # Event card component
│   │   ├── PhotoGrid.js             # Photo gallery grid
│   │   └── QRCodeViewer.js          # QR code display
│   │
│   ├── 📁 store/                    # State management (Zustand)
│   │   └── index.js                 # Auth, Event, QRCode stores
│   │
│   ├── 📁 hooks/                    # Custom React hooks
│   │   ├── useAuth.js               # Auth hook
│   │   ├── usePhotographers.js      # Photographers data hook
│   │   └── useQRCode.js             # QR code hook
│   │
│   ├── 📁 utils/                    # Frontend utilities
│   │   ├── api.js                   # API configuration
│   │   ├── validation.js            # Form validation
│   │   └── helpers.js               # Utility functions
│   │
│   └── 📁 public/                   # Static assets
│       └── (favicon, logo, etc.)
│
└── 📁 docs/                        # Documentation
    ├── SETUP.md                     # Setup & installation
    ├── API.md                       # API documentation
    ├── DATABASE.md                  # Database schema & design
    ├── ARCHITECTURE.md              # System architecture
    ├── DEPLOYMENT.md                # Deployment guide
    └── FEATURES.md                  # Features & roadmap
```

## Key Files Explained

### Backend

| File | Purpose |
|------|---------|
| `server.js` | Express app initialization, routes, middleware |
| `models/*.js` | MongoDB schemas and validations |
| `routes/*.js` | API endpoint definitions |
| `controllers/*.js` | Business logic for routes |
| `middleware/auth.js` | JWT authentication |
| `.env.example` | Environment variables template |

### Frontend

| File | Purpose |
|------|---------|
| `app/page.js` | Home/landing page |
| `app/layout.js` | Root layout wrapper |
| `app/globals.css` | Global styles |
| `store/index.js` | Zustand state management |
| `components/*.js` | Reusable components |
| `app/photo/dashboard/page.js` | Photographer dashboard |

### Configuration

| File | Purpose |
|------|---------|
| `.env.local` | Local environment variables |
| `.gitignore` | Git ignore rules |
| `package.json` | Dependencies, scripts |
| `next.config.js` | Next.js configuration |
| `tailwind.config.js` | Tailwind CSS customization |
| `mongodb/indexes.js` | Database indexes (if using) |

## Common File Locations

### Add a new API endpoint:
1. Create route in `backend/routes/featureName.js`
2. Import in `backend/server.js`
3. Create controller in `backend/controllers/featureController.js`
4. Create model if needed in `backend/models/Feature.js`

### Add a new page:
1. Create file in `frontend/app/path/page.js`
2. Add navigation to `components/Header.js` if needed
3. Create any custom components in `components/`
4. Add store hooks in `store/index.js` if needed

### Add styles:
1. Use Tailwind classes in JSX: `<div className="...">`
2. Or create CSS module: `component.module.css`
3. Or add to `globals.css` for global styles

## Package.json Scripts

### Backend
```bash
npm run dev      # Start with nodemon (development)
npm start        # Start production server
npm test         # Run tests
npm run build    # Build for production
```

### Frontend
```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Environment Variables

### Backend (.env.local)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instantpic
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_xxx
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Database Collections

All MongoDB collections are defined in `backend/models/`:
- `User` - User accounts
- `Event` - Photography events
- `Photo` - Photos in events
- `QRCode` - QR codes for galleries
- `Download` - Download tracking
- `Payment` - Payment records

## API Endpoint Organization

```
/api
├── /auth            # Authentication
│   ├── POST /register
│   ├── POST /login
│   ├── POST /refresh
│   └── GET /me
├── /events          # Event management
│   ├── GET /
│   ├── POST /
│   ├── GET /:id
│   ├── PUT /:id
│   └── DELETE /:id
├── /qrcodes         # QR code management
│   ├── POST /
│   ├── GET /list
│   ├── GET /:code       (Public)
│   ├── GET /:code/analytics
│   └── DELETE /:code/deactivate
└── ...              # Other routes
```

## Component Hierarchy

```
Layout (RootLayout)
├── Header
│   ├── Navigation Links
│   └── User Menu
├── Main Content (children)
│   ├── Home Page
│   ├── Gallery (public or auth)
│   ├── Dashboard
│   ├── Auth Pages
│   └── ...
└── Footer
    ├── Links
    └── Social
```

## State Management Tree

```
useAuthStore
├── user (current logged-in user)
├── token (JWT token)
├── isLoading
├── error
├── register() method
├── login() method
├── logout() method
└── getCurrentUser() method

useEventStore
├── events (array)
├── isLoading
├── error
├── createEvent() method
├── fetchEvents() method
└── deleteEvent() method

useQRCodeStore
├── qrCodes (array)
├── isLoading
├── error
├── generateQRCode() method
└── fetchQRCodes() method
```

## Database Relationships

```
User (1) ──── (Many) Events
User (1) ──── (Many) Photos
User (1) ──── (Many) QRCodes
User (1) ──── (Many) Payments

Event (1) ──── (Many) Photos
Event (1) ──── (Many) QRCodes
Event (1) ──── (Many) Downloads

QRCode (1) ──── (Many) Downloads
QRCode (1) ──── (Many) Payments

Photo (1) ──── (Many) Downloads
```

## Development Workflow

1. **Create feature branch**: `git checkout -b feature/name`
2. **Make changes** in appropriate files
3. **Test changes** locally
4. **Commit changes**: `git commit -m "msg"`
5. **Push branch**: `git push origin feature/name`
6. **Create Pull Request** on GitHub
7. **Review and merge** when approved

## Creating a Feature Step-by-Step

### Example: Add User Profile Page

1. **Backend**
   - Update `User` model if needed
   - Create route in `routes/photographers.js`
   - Create controller method in `controllers/`
   - Add middleware for authentication if needed

2. **Frontend**
   - Create page: `app/profile/page.js`
   - Use store hook: `useAuthStore.getState().user`
   - Create components: `components/ProfileCard.js`
   - Add route to navigation

3. **Test**
   - Test with sample data
   - Check API responses
   - Verify styles on mobile

4. **Commit**
   - `git add .`
   - `git commit -m "feat: Add user profile page"`
   - `git push origin feature/user-profile`

## Useful VS Code Extensions

- **Required:**
  - ES7+ React/Redux/React-Native snippets
  - MongoDB for VS Code
  - Thunder Client (API testing)

- **Recommended:**
  - Prettier (code formatter)
  - ESLint
  - Tailwind CSS IntelliSense
  - GitLens
  - REST Client

## Tips for Maintaining the Project

1. **Keep dependencies updated**
   - `npm outdated` to check
   - `npm update` to update

2. **Clean up unused files**
   - Remove .DS_Store, node_modules before commit
   - Use .gitignore properly

3. **Document as you code**
   - Add comments for complex logic
   - Update README when adding features

4. **Test before committing**
   - Run API endpoints
   - Check UI in different browsers
   - Verify database changes

5. **Use consistent formatting**
   - Configure Prettier
   - Use ESLint
   - Follow coding guidelines in DEVELOPMENT.md
