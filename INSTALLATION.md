# Installation Guide - Digital Garment Branding System

Complete step-by-step guide to install and run the Digital Garment Branding System on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v14.x or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)
- **npm** (comes with Node.js)

## Step 1: Clone the Repository

```bash
git clone https://github.com/Spoilersignals/KIMANGA.git
cd KIMANGA
```

## Step 2: PostgreSQL Database Setup

### Windows
1. Download and install PostgreSQL from https://www.postgresql.org/download/windows/
2. During installation:
   - Set the password for the `postgres` user (remember this!)
   - Keep the default port: `5432`
   - Install pgAdmin 4 (optional, for GUI database management)
3. PostgreSQL should start automatically as a Windows service

### macOS
```bash
brew install postgresql@14
brew services start postgresql@14
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### Create Database
```bash
# Access PostgreSQL (password you set during installation)
psql -U postgres

# Inside psql, create the database
CREATE DATABASE garment_branding;

# Exit psql
\q
```

## Step 3: Backend Setup

### Navigate to Backend Directory
```bash
cd backend
```

### Install Dependencies
```bash
npm install
```

### Create Environment File
Create a `.env` file in the `backend` directory:

```bash
# Windows
copy .env.example .env

# macOS/Linux
cp .env.example .env
```

### Configure Environment Variables
Edit `backend/.env` and update the following:

```env
# Database - Update password and database name if different
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/garment_branding"

# JWT Secret - Use a strong random string in production
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Cloudinary (Optional - for image uploads)
# Sign up at https://cloudinary.com for free
CLOUDINARY_CLOUD_NAME="your-cloudinary-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Stripe (Optional - for payments)
# Get from https://stripe.com
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"

# Google OAuth (Optional - for social login)
# Get from https://console.cloud.google.com
GOOGLE_CLIENT_ID="your-google-oauth-client-id"
GOOGLE_CLIENT_SECRET="your-google-oauth-secret"

# Frontend URL
FRONTEND_URL="http://localhost:5173"

# Server Configuration
PORT=3000
NODE_ENV="development"

# Email (Optional - for notifications)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
```

**Important:** Replace `YOUR_PASSWORD` with your PostgreSQL password.

### Generate Prisma Client
```bash
npx prisma generate
```

### Run Database Migrations
```bash
npx prisma migrate dev --name init
```

### Seed the Database (Optional)
This creates demo users and sample data:

```bash
npm run prisma:seed
```

**Demo Users Created:**
- **Admin:** admin@garmentbranding.com / Admin@123
- **Artist:** artist@garmentbranding.com / Artist@123
- **Customer:** customer@garmentbranding.com / Customer@123

## Step 4: Frontend Setup

### Navigate to Frontend Directory
```bash
# From project root
cd ../frontend

# OR if you're in backend directory
cd ../frontend
```

### Install Dependencies
```bash
npm install --include=dev
```

### Create Environment File
Create a `.env` file in the `frontend` directory:

```bash
# Windows
echo VITE_API_URL=http://localhost:3000/api > .env

# macOS/Linux
echo "VITE_API_URL=http://localhost:3000/api" > .env
```

Or manually create `frontend/.env` with:
```env
VITE_API_URL=http://localhost:3000/api
```

## Step 5: Running the Application

You need **two separate terminal windows/tabs**.

### Terminal 1 - Backend Server
```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on port 3000
📍 Environment: development
🌐 Frontend URL: http://localhost:5173
```

### Terminal 2 - Frontend Application
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.0.8  ready in 721 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## Step 6: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

### Test the Application
1. Click **Register** to create a new account
2. Or login with demo credentials:
   - Email: `customer@garmentbranding.com`
   - Password: `Customer@123`

## Troubleshooting

### Issue: "vite is not recognized"
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json  # Linux/macOS
# OR on Windows:
rmdir /s /q node_modules & del package-lock.json

npm install --include=dev
```

### Issue: "DATABASE_URL not found"
**Solution:**
- Ensure `.env` file exists in `backend` directory
- Check that `DATABASE_URL` is correctly formatted
- Restart the backend server after editing `.env`

### Issue: Database connection failed
**Solution:**
1. Verify PostgreSQL is running:
   ```bash
   # Windows - Check services
   services.msc
   # Look for "postgresql-x64-14"
   
   # macOS
   brew services list
   
   # Linux
   sudo systemctl status postgresql
   ```
2. Test connection:
   ```bash
   psql -U postgres -d garment_branding
   ```
3. Check password in `DATABASE_URL` matches PostgreSQL password

### Issue: Port already in use
**Solution:**
```bash
# Backend (port 3000)
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>

# Frontend (port 5173)
# Change port by editing frontend/vite.config.ts
```

### Issue: Prisma migration errors
**Solution:**
```bash
# Reset database (WARNING: deletes all data)
cd backend
npx prisma migrate reset

# Then run migrations again
npx prisma migrate dev --name init
npm run prisma:seed
```

### Issue: TypeScript errors
**Solution:**
```bash
# Backend
cd backend
npx tsc --noEmit

# Frontend
cd frontend
npm run build
```

## Optional: External Services Setup

### Cloudinary (Image Uploads)
1. Sign up at https://cloudinary.com
2. Get credentials from Dashboard
3. Update `backend/.env`:
   ```env
   CLOUDINARY_CLOUD_NAME="your-actual-cloud-name"
   CLOUDINARY_API_KEY="your-actual-api-key"
   CLOUDINARY_API_SECRET="your-actual-api-secret"
   ```

### Stripe (Payment Processing)
1. Sign up at https://stripe.com
2. Get test API keys from Dashboard → Developers → API Keys
3. Update `backend/.env`:
   ```env
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```

### Google OAuth (Social Login)
1. Go to https://console.cloud.google.com
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/google/callback`
6. Update `backend/.env`:
   ```env
   GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="your-client-secret"
   ```

### Email Notifications (Gmail)
1. Enable 2-Step Verification on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Update `backend/.env`:
   ```env
   EMAIL_HOST="smtp.gmail.com"
   EMAIL_PORT="587"
   EMAIL_USER="your-email@gmail.com"
   EMAIL_PASSWORD="your-16-character-app-password"
   ```

## Production Deployment

For production deployment, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## Project Structure

```
KIMANGA/
├── backend/              # Node.js + Express + TypeScript backend
│   ├── prisma/          # Database schema and migrations
│   ├── src/
│   │   ├── controllers/ # Request handlers
│   │   ├── routes/      # API routes
│   │   ├── middleware/  # Auth, error handling
│   │   ├── config/      # Database configuration
│   │   └── utils/       # Helper functions
│   ├── .env             # Environment variables (create this)
│   └── package.json
│
├── frontend/            # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── services/    # API client
│   │   ├── stores/      # Zustand state management
│   │   └── App.tsx      # Main app component
│   ├── .env             # Environment variables (create this)
│   └── package.json
│
├── INSTALLATION.md      # This file
├── README.md           # Project overview
└── ARCHITECTURE.md     # Technical architecture
```

## Available Scripts

### Backend
```bash
npm run dev          # Start development server with hot reload
npm run build        # Compile TypeScript to JavaScript
npm start            # Run compiled production code
npm run prisma:seed  # Seed database with demo data
```

### Frontend
```bash
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

## Default Credentials

After running `npm run prisma:seed`:

| Role     | Email                        | Password     |
|----------|------------------------------|--------------|
| Admin    | admin@garmentbranding.com    | Admin@123    |
| Artist   | artist@garmentbranding.com   | Artist@123   |
| Customer | customer@garmentbranding.com | Customer@123 |

## Support

For issues and questions:
- GitHub Issues: https://github.com/Spoilersignals/KIMANGA/issues
- Documentation: See [README.md](./README.md)

## Next Steps

After successful installation:
1. Explore the [User Guide](./README.md#features)
2. Review [Architecture Documentation](./ARCHITECTURE.md)
3. Configure external services (Cloudinary, Stripe, etc.)
4. Customize branding and styling
5. Deploy to production (see [DEPLOYMENT.md](./DEPLOYMENT.md))

---

**Installation Complete!** 🎉

Your Digital Garment Branding System is now running at http://localhost:5173
