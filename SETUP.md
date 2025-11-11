# Setup and Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher): [Download here](https://nodejs.org/)
- **PostgreSQL** (v14 or higher): [Download here](https://www.postgresql.org/download/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional): [Download here](https://git-scm.com/)

## Step-by-Step Installation

### 1. Clone or Navigate to Project

```bash
cd pkimanga
```

### 2. Backend Setup

#### Install Dependencies

```bash
cd backend
npm install
```

#### Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your actual credentials:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/garment_branding"
JWT_SECRET="your-secure-random-string-here"
JWT_EXPIRES_IN="7d"

# Cloudinary (Sign up at https://cloudinary.com)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Stripe (Sign up at https://stripe.com)
STRIPE_SECRET_KEY="sk_test_your-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"

# Google OAuth (Get from https://console.cloud.google.com)
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"

FRONTEND_URL="http://localhost:5173"
PORT=3000
```

#### Setup Database

1. Create PostgreSQL database:

```bash
# Using psql
createdb garment_branding

# Or using PostgreSQL command line
psql -U postgres
CREATE DATABASE garment_branding;
\q
```

2. Generate Prisma Client and Run Migrations:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

3. Seed the Database:

```bash
npm run prisma:seed
```

This will create:
- Admin user: `admin@garmentbranding.com` / `Admin@123`
- Artist user: `artist@example.com` / `Artist@123`
- Customer user: `customer@example.com` / `Customer@123`
- Sample garments (T-shirts, hoodies, caps, polos)

#### Start Backend Server

```bash
npm run dev
```

Backend should now be running on `http://localhost:3000`

### 3. Frontend Setup

Open a new terminal window:

#### Install Dependencies

```bash
cd frontend
npm install
```

#### Configure Environment Variables

Create a `.env` file in the `frontend` directory:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:3000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your-public-key
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

#### Start Frontend Development Server

```bash
npm run dev
```

Frontend should now be running on `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to:

**Frontend**: http://localhost:5173
**Backend API**: http://localhost:3000/api/health

## Default Login Credentials

### Admin Account
- **Email**: admin@garmentbranding.com
- **Password**: Admin@123
- **Access**: Full system control, user management, reports

### Artist Account
- **Email**: artist@example.com
- **Password**: Artist@123
- **Access**: Upload templates, view artist dashboard, commission tracking

### Customer Account
- **Email**: customer@example.com
- **Password**: Customer@123
- **Access**: Design garments, place orders, track deliveries

## Testing the System

### 1. Test Customer Workflow

1. Login as customer
2. Navigate to "Create New Design"
3. Use the design editor to create a custom design
4. Save the design
5. Create an order from the design
6. Proceed to checkout (test mode with Stripe)

### 2. Test Artist Workflow

1. Login as artist
2. Navigate to "Artist Portal"
3. View dashboard and earnings
4. Upload a new template
5. Check template in marketplace

### 3. Test Admin Workflow

1. Login as admin
2. Navigate to "Admin Dashboard"
3. View reports and analytics
4. Manage users and orders
5. Update order statuses
6. Create new garment types

## Troubleshooting

### Database Connection Issues

If you see database connection errors:

1. Verify PostgreSQL is running
2. Check DATABASE_URL in `.env`
3. Ensure database exists: `psql -l | grep garment_branding`

### Port Already in Use

If port 3000 or 5173 is already in use:

**Backend**: Change PORT in `backend/.env`
**Frontend**: Change port in `frontend/vite.config.ts`

### Prisma Issues

Clear and regenerate:

```bash
cd backend
rm -rf node_modules
rm -rf prisma/migrations
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### Frontend Build Errors

Clear cache and reinstall:

```bash
cd frontend
rm -rf node_modules
rm -rf dist
npm install
npm run build
```

## Additional Configuration

### Email Notifications (Optional)

To enable email notifications, add to `backend/.env`:

```env
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
```

### Cloudinary Setup

1. Create account at https://cloudinary.com
2. Get credentials from Dashboard
3. Add to `backend/.env`

### Stripe Setup

1. Create account at https://stripe.com
2. Get test API keys from Dashboard
3. Add both secret and public keys to respective `.env` files

### Google OAuth Setup

1. Go to https://console.cloud.google.com
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs
6. Add credentials to `.env` files

## Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment instructions.

## Development Tools

### Prisma Studio (Database GUI)

```bash
cd backend
npx prisma studio
```

Access at: http://localhost:5555

### API Testing

Use tools like:
- Postman
- Insomnia
- Thunder Client (VS Code extension)

Import the API collection from `backend/api-collection.json` (if provided)

## Getting Help

- Check the main [README.md](./README.md)
- Review error logs in terminal
- Check browser console for frontend errors
- Verify all environment variables are set correctly

## Next Steps

1. Customize garment types in database
2. Add your own branding/logo
3. Configure payment methods
4. Set up email templates
5. Add more artist templates
6. Customize UI/UX to match your brand

Enjoy building with the Digital Garment Branding System!
