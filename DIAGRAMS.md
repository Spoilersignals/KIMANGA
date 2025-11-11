# System Diagrams

## Database Entity Relationship Diagram

```
┌─────────────┐         ┌──────────────┐
│    User     │────────>│   Artist     │
│             │  1:1    │              │
│ - id        │         │ - id         │
│ - email     │         │ - userId  FK │
│ - password  │         │ - commission │
│ - name      │         │ - earnings   │
│ - role      │         └──────┬───────┘
│ - phone     │                │
│ - address   │                │ 1:N
└──────┬──────┘                │
       │                       ▼
       │ 1:N          ┌────────────────┐
       │              │   Template     │
       ├─────────────>│                │
       │              │ - id           │
       │              │ - artistId  FK │
       │              │ - title        │
       │              │ - imagePath    │
       │              │ - price        │
       │              │ - downloads    │
       │              └────────────────┘
       │
       │ 1:N
       ├─────────────>┌────────────────┐
       │              │    Design      │
       │              │                │
       │              │ - id           │
       │              │ - userId    FK │
       │              │ - garmentId FK │
       │              │ - title        │
       │              │ - designData   │
       │              │ - previewImage │
       │              │ - isDraft      │
       │              └────────┬───────┘
       │                       │
       │ 1:N                   │ 1:N
       │                       │
       ▼                       ▼
┌─────────────┐         ┌─────────────┐
│   Order     │<────────│   Design    │
│             │         │             │
│ - id        │         └─────────────┘
│ - userId FK │
│ - designId  │──┐      ┌─────────────┐
│ - garmentId │  │      │  Garment    │
│ - quantity  │  │      │             │
│ - totalPrice│  └─────>│ - id        │
│ - status    │   N:1   │ - type      │
│ - payment   │         │ - name      │
└──────┬──────┘         │ - basePrice │
       │                │ - sizes[]   │
       │ 1:1            │ - colors[]  │
       │                └─────────────┘
       ▼
┌─────────────┐
│  Payment    │
│             │
│ - id        │
│ - orderId FK│
│ - amount    │
│ - status    │
│ - stripeId  │
└─────────────┘
```

## System Architecture

```
┌────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │              React Application                    │  │
│  │  ┌──────────┬───────────┬──────────┬──────────┐  │  │
│  │  │  Home    │Dashboard  │ Design   │ Orders   │  │  │
│  │  │          │           │ Editor   │          │  │  │
│  │  ├──────────┼───────────┼──────────┼──────────┤  │  │
│  │  │Templates │  Artist   │  Admin   │  Auth    │  │  │
│  │  │          │ Portal    │Dashboard │          │  │  │
│  │  └──────────┴───────────┴──────────┴──────────┘  │  │
│  │                                                   │  │
│  │  State: Zustand  |  Router: React Router         │  │
│  │  Styling: Tailwind CSS  |  Editor: Fabric.js    │  │
│  └───────────────────────┬───────────────────────────┘  │
└────────────────────────┼──────────────────────────────┘
                         │ HTTP/REST
                         │ (Axios)
┌────────────────────────┴──────────────────────────────┐
│                    API LAYER                          │
│  ┌──────────────────────────────────────────────────┐ │
│  │           Express.js Server                      │ │
│  │  ┌────────────────────────────────────────────┐  │ │
│  │  │         Middleware Stack                   │  │ │
│  │  │  ┌──────────┬──────────┬──────────────┐   │  │ │
│  │  │  │   CORS   │   Auth   │    Error     │   │  │ │
│  │  │  │          │   JWT    │   Handler    │   │  │ │
│  │  │  └──────────┴──────────┴──────────────┘   │  │ │
│  │  └────────────────────────────────────────────┘  │ │
│  │                                                   │ │
│  │  ┌────────────────────────────────────────────┐  │ │
│  │  │            Route Controllers               │  │ │
│  │  │  ┌──────┬────────┬───────┬────────────┐   │  │ │
│  │  │  │ Auth │ Design │ Order │  Template  │   │  │ │
│  │  │  ├──────┼────────┼───────┼────────────┤   │  │ │
│  │  │  │Artist│Garment │Payment│   Admin    │   │  │ │
│  │  │  └──────┴────────┴───────┴────────────┘   │  │ │
│  │  └────────────────────────────────────────────┘  │ │
│  └───────────────────────┬───────────────────────────┘ │
└──────────────────────────┼─────────────────────────────┘
                           │
┌──────────────────────────┴─────────────────────────────┐
│                  BUSINESS LOGIC LAYER                  │
│  ┌──────────────────────────────────────────────────┐  │
│  │                  Services                        │  │
│  │  ┌───────────┬──────────┬────────┬────────────┐ │  │
│  │  │   Auth    │  Design  │ Order  │  Payment   │ │  │
│  │  │  Service  │ Service  │Service │  Service   │ │  │
│  │  ├───────────┼──────────┼────────┼────────────┤ │  │
│  │  │ Template  │  Email   │ Image  │   Price    │ │  │
│  │  │  Service  │ Service  │Service │  Service   │ │  │
│  │  └───────────┴──────────┴────────┴────────────┘ │  │
│  └───────────────────────┬───────────────────────────┘  │
└──────────────────────────┼─────────────────────────────┘
                           │
┌──────────────────────────┴─────────────────────────────┐
│                    DATA LAYER                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Prisma ORM                          │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │      Type-safe Database Client             │  │  │
│  │  │  - Connection Pooling                      │  │  │
│  │  │  - Query Builder                           │  │  │
│  │  │  - Migration Management                    │  │  │
│  │  └────────────────┬───────────────────────────┘  │  │
│  └───────────────────┼───────────────────────────────┘  │
│                      │                                  │
│  ┌───────────────────▼───────────────────────────────┐  │
│  │            PostgreSQL Database                    │  │
│  │  ┌────────┬────────┬────────┬────────┬────────┐  │  │
│  │  │  User  │ Artist │Template│ Design │Garment │  │  │
│  │  ├────────┼────────┼────────┼────────┼────────┤  │  │
│  │  │ Order  │Payment │ Notif  │        │        │  │  │
│  │  └────────┴────────┴────────┴────────┴────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│                EXTERNAL SERVICES                       │
│  ┌──────────────┬──────────────┬──────────────────┐   │
│  │  Cloudinary  │    Stripe    │  Google OAuth    │   │
│  │   (Images)   │  (Payments)  │  (Social Auth)   │   │
│  └──────────────┴──────────────┴──────────────────┘   │
│  ┌──────────────────────────────────────────────────┐  │
│  │           Email Service (Nodemailer)             │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

## User Authentication Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     ▼
┌──────────────────┐
│  Login Form      │
│  - Email         │
│  - Password      │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐      ┌──────────────────┐
│  Frontend        │─────>│   Backend API    │
│  Validation      │      │   /api/auth/login│
└──────────────────┘      └────┬─────────────┘
                               │
                               ▼
                          ┌─────────────────┐
                          │ Auth Controller │
                          └────┬────────────┘
                               │
                               ▼
                          ┌─────────────────┐
                          │  Find User in   │
                          │    Database     │
                          └────┬────────────┘
                               │
                               ▼
                          ┌─────────────────┐
                          │  Verify Password│
                          │   with bcrypt   │
                          └────┬────────────┘
                               │
                   ┌───────────┴───────────┐
                   │                       │
                   ▼                       ▼
            ┌──────────┐           ┌──────────┐
            │  Valid   │           │ Invalid  │
            └────┬─────┘           └────┬─────┘
                 │                      │
                 ▼                      ▼
         ┌───────────────┐      ┌─────────────┐
         │ Generate JWT  │      │Return Error │
         │    Token      │      │   401       │
         └───────┬───────┘      └─────────────┘
                 │
                 ▼
         ┌───────────────┐
         │  Return User  │
         │   + Token     │
         └───────┬───────┘
                 │
                 ▼
         ┌───────────────┐
         │   Frontend    │
         │  Save Token   │
         │  in Zustand   │
         └───────┬───────┘
                 │
                 ▼
         ┌───────────────┐
         │   Redirect    │
         │  to Dashboard │
         └───────────────┘
```

## Design Creation Flow

```
┌──────────────┐
│   Customer   │
│   Opens      │
│Design Editor │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│  Fabric.js       │
│  Canvas Editor   │
│                  │
│  1. Add Text     │
│  2. Add Shapes   │
│  3. Upload Image │──────> ┌────────────┐
│  4. Position     │        │ Cloudinary │
│  5. Style        │<───────│  Upload    │
└──────┬───────────┘        └────────────┘
       │
       │ User clicks "Save"
       │
       ▼
┌──────────────────┐
│  Serialize       │
│  Canvas to JSON  │
│  + Preview PNG   │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│   POST Request   │
│  /api/designs    │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│Design Controller │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Validate Data   │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Save to         │
│  Database        │
│                  │
│  - userId        │
│  - garmentId     │
│  - designData    │
│  - previewImage  │
│  - isDraft       │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Return Success  │
│  + Design Object │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│   Update UI      │
│ Navigate to      │
│  My Designs      │
└──────────────────┘
```

## Order and Payment Flow

```
┌───────────────┐
│   Customer    │
│ Selects Design│
└───────┬───────┘
        │
        ▼
┌───────────────────┐
│  Create Order     │
│  - Quantity       │
│  - Sizes          │
│  - Branding Method│
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Calculate Price  │
│  = Base Price +   │
│    Method Cost    │
│    - Bulk Discount│
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│   Save Order to   │
│    Database       │
│  Status: PENDING  │
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Create Payment   │
│  Intent (Stripe)  │
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│   Show Checkout   │
│   Stripe Form     │
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Customer Pays    │
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Stripe Webhook   │
│  Notification     │
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Update Payment   │
│  Status: COMPLETED│
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Update Order     │
│  Status: APPROVED │
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Send Email       │
│  Confirmation     │
└───────┬───────────┘
        │
        ▼
┌───────────────────┐
│  Admin Processes  │
│  Order            │
│                   │
│  APPROVED →       │
│  IN_PRODUCTION →  │
│  SHIPPED →        │
│  DELIVERED        │
└───────────────────┘
```

## Role-Based Access Control

```
┌──────────────────────────────────────────────────┐
│                    System                        │
└──────┬───────────────────┬───────────────┬───────┘
       │                   │               │
       ▼                   ▼               ▼
┌─────────────┐    ┌──────────────┐  ┌──────────┐
│  CUSTOMER   │    │   ARTIST     │  │  ADMIN   │
└─────────────┘    └──────────────┘  └──────────┘

Customer Can:          Artist Can:       Admin Can:
✓ View Designs        ✓ All Customer    ✓ All Artist
✓ Create Designs       Features          Features
✓ Edit Own Designs    ✓ Upload          ✓ Manage Users
✓ Delete Designs       Templates        ✓ View All Orders
✓ Place Orders        ✓ View Earnings   ✓ Update Statuses
✓ View Orders         ✓ Artist          ✓ Create Garments
✓ Track Orders         Dashboard        ✓ Edit Garments
✓ Browse Templates    ✓ Sales           ✓ View Reports
✓ Download             Analytics        ✓ System Config
  Templates
```

## Technology Stack Visualization

```
┌───────────────────────────────────────────────────┐
│               FRONTEND STACK                      │
├───────────────────────────────────────────────────┤
│  React 18        │  TypeScript  │  Vite          │
│  Tailwind CSS    │  Fabric.js   │  Zustand       │
│  React Router    │  Axios       │  ESLint        │
└───────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────┐
│               BACKEND STACK                       │
├───────────────────────────────────────────────────┤
│  Node.js 18      │  Express     │  TypeScript    │
│  Prisma ORM      │  JWT         │  bcrypt        │
│  PostgreSQL      │  Nodemailer  │  Multer        │
└───────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────┐
│           EXTERNAL SERVICES                       │
├───────────────────────────────────────────────────┤
│  Cloudinary      │  Stripe      │  Google OAuth  │
│  SMTP Email      │  CDN         │                │
└───────────────────────────────────────────────────┘
```

---

These diagrams provide a visual overview of the system architecture, data relationships, and key workflows.
