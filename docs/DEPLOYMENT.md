# Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] SSL certificates ready
- [ ] API keys secured in vault
- [ ] Load balancer configured
- [ ] CDN configured
- [ ] Monitoring & alerting setup
- [ ] Backup & disaster recovery plan
- [ ] Security audit completed

## Deployment Options

## Option 1: Deploy to Vercel (Frontend - Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:

1. **Connect GitHub Repository**
   ```bash
   # Create GitHub repo
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Sign up on Vercel**
   - Go to https://vercel.com
   - Click "Sign Up"
   - Select "GitHub"
   - Authorize Vercel

3. **Import Project**
   - Click "Add New" → "Project"
   - Select your repository
   - Choose `frontend` as root directory
   - Add environment variables:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend.herokuapp.com
     ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live!

**Cost:** $0 - $20/month for hobby/pro

---

## Option 2: Deploy Backend to Heroku

### Prerequisites:
- Heroku account (https://heroku.com)
- Heroku CLI installed

### Steps:

1. **Login to Heroku**
   ```bash
   heroku login
   ```

2. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name
   ```

3. **Add MongoDB Atlas**
   ```bash
   heroku addons:create mongolab:sandbox
   # Heroku will set MONGODB_URI for you
   ```

4. **Add Environment Variables**
   ```bash
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set STRIPE_SECRET_KEY=sk_live_xxx
   heroku config:set STRIPE_PUBLIC_KEY=pk_live_xxx
   heroku config:set NODE_ENV=production
   heroku config:set FRONTEND_URL=https://your-frontend.vercel.app
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

6. **View Logs**
   ```bash
   heroku logs --tail
   ```

**Cost:** $7 - $50+/month

---

## Option 3: Deploy to Railway

### Steps:

1. **Connect GitHub**
   - Sign up at https://railway.app
   - Connect GitHub account

2. **Create New Project**
   - Click "New Project"
   - Click "Deploy from GitHub repo"
   - Select your repository

3. **Configure Services**
   ```bash
   # Add MongoDB plugin
   # Add environment variables through Railway dashboard
   ```

4. **Deploy Backend**
   - Configure to start from `backend` folder
   - Add `npm run dev` as start script

5. **Deploy Frontend**
   - Create separate project for frontend
   - Add `NEXT_PUBLIC_API_URL` environment variable

**Cost:** $5 - $20/month

---

## Option 4: AWS EC2 + RDS

### For Production-Grade Deployment

1. **Create EC2 Instance**
   ```bash
   # Launch Ubuntu 22.04 instance
   # t2.small (at least)
   # Open ports: 22, 80, 443, 5000
   ```

2. **Connect to Instance**
   ```bash
   ssh -i key.pem ubuntu@your-instance-ip
   ```

3. **Setup Server**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PM2 (process manager)
   sudo npm install -g pm2
   
   # Clone repository
   git clone your-repo-url
   cd your-repo/backend
   npm install
   ```

4. **Setup MongoDB RDS**
   - Create MongoDB instance in RDS
   - Get connection string
   - Add to environment variables

5. **Setup Nginx Reverse Proxy**
   ```bash
   sudo apt install -y nginx
   
   # Edit /etc/nginx/sites-available/default
   sudo nano /etc/nginx/sites-available/default
   ```

   ```nginx
   server {
     listen 80;
     server_name your-domain.com;

     location / {
       proxy_pass http://localhost:5000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

6. **Start Application with PM2**
   ```bash
   pm2 start server.js --name "instantpic-api"
   pm2 startup
   pm2 save
   ```

7. **Setup SSL with Certbot**
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot certonly --nginx -d your-domain.com
   ```

**Cost:** $5 - $30+/month

---

## Option 5: Docker + Kubernetes (Advanced)

### Build Docker Images

```dockerfile
# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .

EXPOSE 5000
CMD ["npm", "start"]
```

```dockerfile
# frontend/Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
RUN npm install --production

EXPOSE 3000
CMD ["npm", "start"]
```

### Deploy with Docker Compose

```bash
docker-compose up -d
```

### Deploy to Kubernetes

```bash
# Create deployment configs
kubectl apply -f backend-deployment.yaml
kubectl apply -f frontend-deployment.yaml
kubectl apply -f mongodb-deployment.yaml

# Check status
kubectl get pods
kubectl logs deployment/instantpic-backend
```

---

## Environment Variables for Production

### Backend
```
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-domain.com

MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/instantpic
JWT_SECRET=(min 32 chars random string)
JWT_EXPIRE=7d

STRIPE_PUBLIC_KEY=pk_live_xxx (from Stripe dashboard)
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

STORAGE_TYPE=s3
AWS_BUCKET_NAME=your-bucket
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=xxx
AWS_SECRET_ACCESS_KEY=xxx

SENDGRID_API_KEY=xxx (for email notifications)
```

### Frontend
```
NEXT_PUBLIC_API_URL=https://api.your-domain.com
```

---

## Database Migration (Local to Production)

### Backup Local MongoDB
```bash
# Export data
mongodump --db instantpic --out ./backup

# Create archive
tar -czf instantpic-backup.tar.gz ./backup
```

### Restore to MongoDB Atlas
```bash
# Restore data to MongoDB Atlas
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net" ./backup
```

---

## Monitoring & Logging

### Application Monitoring
```bash
# Install PM2 Plus
pm2 install pm2-auto-pull

# Monitor with Datadog
# npm install dd-trace
```

### Log Aggregation
```bash
# Use Loggly or ELK Stack
# Aggregate logs in one place
```

### Performance Monitoring
- Set up alerts for:
  - High error rates
  - Slow response times
  - Database connection failures
  - API rate limit usage

---

## SSL/HTTPS Setup

### Using Let's Encrypt (Free)
```bash
# Certbot auto-renewal
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer

# Check renewal
sudo certbot renew --dry-run
```

### Update Nginx
```nginx
server {
  listen 443 ssl http2;
  server_name your-domain.com;

  ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_ciphers HIGH:!aNULL:!MD5;
}

# Redirect HTTP to HTTPS
server {
  listen 80;
  server_name your-domain.com;
  return 301 https://$server_name$request_uri;
}
```

---

## Performance Optimization

### Database
```bash
# Create indexes (MongoDB)
db.users.createIndex({ email: 1 })
db.events.createIndex({ photographerId: 1, createdAt: -1 })
db.qrcodes.createIndex({ code: 1 })
```

### Image Optimization
```bash
# Use ImageMagick for thumbnail generation
# Convert full-res to multiple sizes
convert original.jpg -thumbnail 400x300 thumbnail.jpg
```

### Caching
- Redis for session caching
- CloudFront for static assets
- Browser caching headers

---

##CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2

      - name: Deploy Frontend to Vercel
        run: npx vercel --prod --token ${{ secrets.VERCEL_TOKEN }}

      - name: Deploy Backend to Heroku
        run: git push https://git.heroku.com/your-app.git main
        env:
          HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
```

---

## Scaling to Production

### Phase 1: MVP (Single Server)
- Single EC2 instance
- Local MongoDB or small RDS
- Cost: ~$10-20/month

### Phase 2: Growth (Multi-Server)
- Load balancer
- 2-3 app servers
- MongoDB Atlas
- S3 for storage
- CloudFront CDN
- Cost: ~$50-100/month

### Phase 3: Enterprise (Kubernetes)
- Kubernetes cluster
- Auto-scaling
- Global CDN
- Advanced monitoring
- High availability
- Cost: ~$200+/month

---

## Post-Deployment

- [ ] Test all features in production
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Backup database daily
- [ ] Monitor costs
- [ ] Setup alerts for failures
- [ ] Plan for scaling

---

## Rollback Plan

If deployment fails:
```bash
# Heroku rollback
heroku releases
heroku rollback v123

# Vercel rollback
# Use dashboard to rollback to previous deployment

# Docker rollback
docker-compose down
docker-compose --file docker-compose.old.yml up -d
```
