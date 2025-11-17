# Artist Orders & Registration Fix

This document explains the fixes implemented to address the following issues:

1. Artists couldn't see customer orders
2. Artists could place orders without payment
3. Email verification with payment codes for artist registration

## Changes Made

### 1. Database Schema Updates (`backend/prisma/schema.prisma`)

#### New Enum
- Added `CodePurpose` enum with `ARTIST_REGISTRATION` value

#### User Model
- Added `emailVerified` (Boolean, default false)
- Added `verificationToken` (String, nullable)
- Added `verificationExpiresAt` (DateTime, nullable)
- Added `paymentCodes` relation to PaymentCode model

#### Artist Model
- Added `orders` relation to Order model

#### Design Model
- Added `templateId` (String, nullable) to link designs to templates
- Added `template` relation to Template model

#### Template Model
- Added `designs` relation to Design model

#### Order Model
- Added `artistId` (String, nullable) to denormalize artist association
- Added `artist` relation to Artist model

#### New PaymentCode Model
- `code` (String, primary key)
- `purpose` (CodePurpose enum)
- `isUsed` (Boolean, default false)
- `usedByUserId` (String, nullable)
- `usedAt` (DateTime, nullable)
- `expiresAt` (DateTime, nullable)
- `createdAt` (DateTime)
- `usedByUser` relation to User model

### 2. Backend Controllers

#### Order Controller (`backend/src/controllers/order.controller.ts`)

**createOrder:**
- Now restricts order creation to CUSTOMERS only (artists cannot place orders)
- Validates that the design belongs to the requesting user
- Automatically links orders to artists via `design.template.artistId`
- Sets `order.artistId` when creating the order

**approveOrder:**
- Added payment verification - orders can only be approved if `paymentStatus === 'COMPLETED'`

#### Artist Controller (`backend/src/controllers/artist.controller.ts`)

Added two new endpoints:

**getArtistOrders:**
- Fetches all orders associated with the logged-in artist
- Includes design, garment, payment, and customer information
- Orders are sorted by creation date (newest first)

**getArtistOrderById:**
- Fetches a specific order by ID for the logged-in artist
- Includes full order details, customer information, and payment status

#### Auth Controller (`backend/src/controllers/auth.controller.ts`)

**register:**
- Added `paymentCode` parameter for artist registrations
- Validates payment code for ARTIST role registrations
- Generates verification token and expiration (24 hours)
- Marks payment code as used after successful registration
- Returns `emailVerified` status in response

**verifyEmail (new):**
- Validates verification token
- Checks token hasn't expired
- Updates user's `emailVerified` status
- Clears verification token after successful verification

### 3. Backend Routes

#### Artist Routes (`backend/src/routes/artist.routes.ts`)
- Added `GET /artists/orders` → getArtistOrders
- Added `GET /artists/orders/:id` → getArtistOrderById

#### Auth Routes (`backend/src/routes/auth.routes.ts`)
- Added `POST /auth/verify-email` → verifyEmail

### 4. Frontend Updates

#### API Service (`frontend/src/services/api.ts`)

**authAPI:**
- Added `verifyEmail(token: string)` method

**artistAPI:**
- Added `getOrders()` method
- Added `getOrderById(id: string)` method

#### Register Page (`frontend/src/pages/Register.tsx`)
- Added `paymentCode` field to form data
- Shows payment code input field when "Artist" role is selected
- Field is required for artist registrations
- Added helper text explaining payment code requirement

#### Artist Dashboard (`frontend/src/pages/ArtistDashboard.tsx`)
- Added `orders` state to store customer orders
- Added `loadOrders()` function to fetch artist's orders
- Split dashboard into two columns: Templates and Customer Orders
- Displays up to 5 recent customer orders with:
  - Customer name
  - Order quantity and garment type
  - Order total price
  - Order status
- Added "View all orders" button when there are more than 5 orders

## How It Works

### Order Flow
1. **Customer creates order** → Design is validated, artist is automatically linked via template
2. **Payment is processed** → Payment status updates to COMPLETED
3. **Order can be approved** → Only if payment is completed
4. **Artist sees the order** → Order appears in artist dashboard and orders list

### Artist Registration Flow
1. **User selects "Artist" role** → Payment code field appears
2. **User enters payment code** → System validates code is valid, unused, and not expired
3. **Registration succeeds** → Payment code is marked as used, verification email sent
4. **User verifies email** → Clicks link with verification token
5. **Email confirmed** → User's account is fully activated

### Payment Code Management
- Payment codes must be created manually in the database (or via admin panel)
- Each code can only be used once
- Codes can have an expiration date
- Codes are linked to the user who used them

## Database Migration

Migration created: `20251112195755_add_artist_orders_and_email_verification`

Run the migration with:
```bash
cd backend
npx prisma migrate dev
```

## Testing

### Test Artist Order Visibility
1. Create a design from a template (templateId is set)
2. Create an order using that design as a customer
3. Log in as the artist who created the template
4. Visit artist dashboard → should see the order in "Customer Orders"
5. Call `GET /artists/orders` → should return the order

### Test Artist Order Restriction
1. Log in as an artist
2. Try to create an order → should receive 403 error "Only customers can place orders"

### Test Payment Requirement
1. Create an order as a customer
2. Try to approve the order without payment → should receive 400 error "Payment required before approval"
3. Complete payment (paymentStatus = COMPLETED)
4. Approve the order → should succeed

### Test Artist Registration
1. Go to registration page, select "Artist" role
2. Try to submit without payment code → validation error
3. Enter invalid payment code → receive error "Invalid or expired payment code"
4. Create valid payment code in database:
   ```sql
   INSERT INTO "PaymentCode" (code, purpose, "isUsed", "createdAt")
   VALUES ('ARTIST-2024-001', 'ARTIST_REGISTRATION', false, NOW());
   ```
5. Register with valid code → success, verification email sent
6. Verify email with token → emailVerified set to true

## API Endpoints

### New Endpoints
- `POST /auth/verify-email` - Verify user email with token
- `GET /artists/orders` - Get all orders for logged-in artist
- `GET /artists/orders/:id` - Get specific order for logged-in artist

### Modified Endpoints
- `POST /auth/register` - Now accepts `paymentCode` for artist registration
- `POST /orders` - Now restricted to customers only, links artist automatically

## Email Configuration

To enable email verification, configure these environment variables in `backend/.env`:

```env
EMAIL_HOST="smtp.gmail.com"           # Your SMTP host
EMAIL_PORT="587"                       # SMTP port
EMAIL_USER="your-email@gmail.com"     # Your email address
EMAIL_PASSWORD="your-app-password"    # App password (not regular password)
FRONTEND_URL="http://localhost:5173"  # Frontend URL for verification links
```

### Using Gmail
1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the generated password in `EMAIL_PASSWORD`

## Email Verification Flow

1. **User registers** → Verification token generated and saved to database
2. **Email sent** → User receives email with verification link
3. **User clicks link** → Redirected to `/verify-email?token=xxx`
4. **Token validated** → If valid, `emailVerified` set to `true`
5. **User redirected** → Sent to login page after 3 seconds

## Notes

- Orders are linked to artists through the design's template
- If a design has no template, the order will have `artistId = null`
- Email verification is implemented for both customers and artists
- Email verification is currently NOT enforced in login (optional enhancement)
- Payment codes must be managed manually or through an admin interface
- All existing data will need artistId backfilling if designs have templates
- Verification links expire in 24 hours
