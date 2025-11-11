# Quick Start Guide

Get the Digital Garment Branding System up and running in 5 minutes!

## Prerequisites Check

Before starting, verify you have:
- ✅ Node.js 18+ installed: `node --version`
- ✅ PostgreSQL 14+ installed and running
- ✅ Git installed: `git --version`

## Installation (5 Steps)

### Step 1: Clone Repository (30 seconds)
```bash
git clone https://github.com/Spoilersignals/KIMANGA.git
cd KIMANGA
```

### Step 2: Setup PostgreSQL Database (1 minute)
```bash
# Access PostgreSQL
psql -U postgres

# Create database (in psql prompt)
CREATE DATABASE garment_branding;
\q
```

### Step 3: Setup Backend (2 minutes)
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and update DATABASE_URL with your PostgreSQL password:
# DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/garment_branding"

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed database with demo data
npm run prisma:seed
```

### Step 4: Setup Frontend (1 minute)
```bash
cd ../frontend

# Install dependencies
npm install --include=dev

# Create .env file
echo "VITE_API_URL=http://localhost:3000/api" > .env
```

### Step 5: Run Application (30 seconds)
Open **2 terminal windows**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Wait for: `🚀 Server running on port 3000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Wait for: `Local: http://localhost:5173/`

## Access the Application

Open your browser: **http://localhost:5173**

## Demo Accounts

| Role     | Email                        | Password     |
|----------|------------------------------|--------------|
| Customer | customer@garmentbranding.com | Customer@123 |
| Artist   | artist@garmentbranding.com   | Artist@123   |
| Admin    | admin@garmentbranding.com    | Admin@123    |

## Test the System

### As a Customer:
1. Login with customer credentials
2. Go to "Design Editor"
3. Select a garment
4. Add text/shapes to design
5. Save design
6. Create an order

### As an Artist:
1. Login with artist credentials
2. View artist dashboard
3. Upload templates
4. Track earnings

### As an Admin:
1. Login with admin credentials
2. View all orders
3. Manage garments
4. View reports

## Troubleshooting

### Frontend won't start: "vite is not recognized"
```bash
cd frontend
rm -rf node_modules
npm install --include=dev
npm run dev
```

### Backend: "DATABASE_URL not found"
1. Check that `backend/.env` exists
2. Verify `DATABASE_URL` format
3. Update password in connection string

### Database connection failed
```bash
# Test PostgreSQL is running
psql -U postgres -d garment_branding

# If fails, start PostgreSQL service
# Windows: services.msc -> postgresql
# Mac: brew services start postgresql
# Linux: sudo systemctl start postgresql
```

### Port already in use
```bash
# Kill process on port 3000 (backend)
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

## Next Steps

- 📖 Read the full [Installation Guide](./INSTALLATION.md)
- 🏗️ Explore [Architecture Documentation](./ARCHITECTURE.md)
- 🚀 Deploy to production with [Deployment Guide](./DEPLOYMENT.md)
- ⚙️ Configure external services (Cloudinary, Stripe)

## External Services (Optional)

The system works without these, but for full functionality:

### Cloudinary (Image Uploads)
1. Sign up: https://cloudinary.com
2. Get credentials from dashboard
3. Update in `backend/.env`

### Stripe (Payments)
1. Sign up: https://stripe.com
2. Get test API keys
3. Update in `backend/.env`

### Google OAuth (Social Login)
1. Go to: https://console.cloud.google.com
2. Create OAuth credentials
3. Update in `backend/.env`

## Support

Issues? Check:
- [Full Installation Guide](./INSTALLATION.md)
- [GitHub Issues](https://github.com/Spoilersignals/KIMANGA/issues)
- [README.md](./README.md)

---

**You're all set!** 🎉 Start designing custom garments at http://localhost:5173
