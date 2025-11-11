# Digital Garment Branding System

A comprehensive full-stack web application for custom garment design, branding, and order management.

## 🔗 Repository
```
https://github.com/Spoilersignals/KIMANGA.git
```

## 📚 Documentation

| Guide | Description | Use When |
|-------|-------------|----------|
| **[QUICKSTART.md](./QUICKSTART.md)** | 5-minute quick start guide | Get running fast |
| **[INSTALLATION.md](./INSTALLATION.md)** | Complete installation guide | Detailed setup |
| **[PUSH_TO_GITHUB_NOW.md](./PUSH_TO_GITHUB_NOW.md)** | Push to GitHub commands | Publishing code |
| **[GIT_SETUP.md](./GIT_SETUP.md)** | Git workflow guide | Git operations |
| **[SETUP_COMPLETE.md](./SETUP_COMPLETE.md)** | Setup summary | Status overview |
| **[CHECKLIST.md](./CHECKLIST.md)** | Project checklist | Track progress |
| **[ARCHITECTURE.md](./ARCHITECTURE.md)** | Technical architecture | Understanding code |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | Production deployment | Going live |

> **🚀 New Users:** Start with [QUICKSTART.md](./QUICKSTART.md) or [INSTALLATION.md](./INSTALLATION.md)

## 🎯 Features

- **Interactive Design Editor**: Create custom designs with Fabric.js canvas editor
- **Multi-Role System**: Customer, Artist, and Admin portals
- **Artist Marketplace**: Commission-based template marketplace
- **Multiple Branding Methods**: Screen printing, DTG, embroidery, heat press, vinyl cutting
- **Order Management**: Complete workflow from design to delivery
- **Payment Integration**: Secure payments via Stripe
- **Real-time Preview**: Instant design visualization on garments
- **Approval System**: Customer feedback and approval workflow

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (Build tool)
- Tailwind CSS (Styling)
- Fabric.js (Design editor)
- Zustand (State management)
- React Router (Navigation)
- Axios (HTTP client)

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Cloudinary (Image storage)
- Stripe (Payments)

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Stripe account (for payments)
- Cloudinary account (for image storage)

## 🚀 Quick Installation

**For detailed installation instructions, see [INSTALLATION.md](./INSTALLATION.md)**

```bash
# 1. Clone repository
git clone https://github.com/Spoilersignals/KIMANGA.git
cd KIMANGA

# 2. Install backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed

# 3. Install frontend
cd ../frontend
npm install --include=dev

# 4. Run application (2 terminals)
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev
```

**Access:** http://localhost:5173

**Demo Login:**
- Customer: `customer@garmentbranding.com` / `Customer@123`
- Artist: `artist@garmentbranding.com` / `Artist@123`
- Admin: `admin@garmentbranding.com` / `Admin@123`

### 2. Environment Configuration

**Backend** (`backend/.env`):
```env
DATABASE_URL="postgresql://user:password@localhost:5432/garment_branding"
JWT_SECRET="your-super-secret-jwt-key-change-this"
JWT_EXPIRES_IN="7d"
CLOUDINARY_CLOUD_NAME="your-cloudinary-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
STRIPE_SECRET_KEY="your-stripe-secret-key"
STRIPE_WEBHOOK_SECRET="your-webhook-secret"
GOOGLE_CLIENT_ID="your-google-oauth-client-id"
GOOGLE_CLIENT_SECRET="your-google-oauth-secret"
FRONTEND_URL="http://localhost:5173"
PORT=3000
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:3000/api
VITE_STRIPE_PUBLIC_KEY=your-stripe-public-key
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
```

### 3. Database Setup

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Run the Application

**Backend**:
```bash
cd backend
npm run dev
```

**Frontend**:
```bash
cd frontend
npm run dev
```

Access the application at `http://localhost:5173`

## 👤 Default Admin Credentials

```
Email: admin@garmentbranding.com
Password: Admin@123
```

## 📁 Project Structure

```
pkimanga/
├── backend/
│   ├── src/
│   │   ├── config/       # Configuration files
│   │   ├── controllers/  # Route controllers
│   │   ├── middleware/   # Custom middleware
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   ├── utils/        # Utility functions
│   │   ├── types/        # TypeScript types
│   │   └── server.ts     # Entry point
│   ├── prisma/
│   │   ├── schema.prisma # Database schema
│   │   └── seed.ts       # Seed data
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── stores/       # Zustand stores
│   │   ├── services/     # API services
│   │   ├── utils/        # Utilities
│   │   ├── types/        # TypeScript types
│   │   ├── App.tsx       # Main app component
│   │   └── main.tsx      # Entry point
│   └── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/google` - Google OAuth login
- `GET /api/auth/me` - Get current user

### Designs
- `GET /api/designs` - Get user designs
- `POST /api/designs` - Create new design
- `PUT /api/designs/:id` - Update design
- `DELETE /api/designs/:id` - Delete design

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/approve` - Approve design
- `GET /api/orders/:id/track` - Track order

### Artist Portal
- `GET /api/templates` - Browse templates
- `POST /api/templates` - Upload template (artists)
- `GET /api/artists/dashboard` - Artist analytics

### Admin
- `GET /api/admin/users` - Manage users
- `GET /api/admin/orders` - Manage orders
- `GET /api/admin/reports` - Generate reports

## 🎨 Design Editor Features

- Upload custom images (PNG, JPG, SVG)
- Add text with custom fonts and colors
- Shapes, clipart, and stickers
- Layer management
- Undo/redo functionality
- Real-time preview on garment mockups
- Save drafts and revisions

## 💳 Payment Flow

1. Customer designs garment
2. System calculates price
3. Customer approves design
4. Secure payment via Stripe
5. Order enters production queue
6. Delivery tracking activated

## 📊 Database Schema

See [prisma/schema.prisma](backend/prisma/schema.prisma) for complete schema.

Key models:
- **User**: Authentication and profile
- **Garment**: Product catalog
- **Design**: Customer designs
- **Order**: Order management
- **Template**: Artist marketplace
- **Payment**: Transaction records

## 🚢 Deployment

### Backend (Railway/Render/Heroku)
```bash
cd backend
npm run build
npm start
```

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Database
- Use managed PostgreSQL (Railway, Supabase, or AWS RDS)
- Run migrations: `npx prisma migrate deploy`

## 📝 Development Methodology

This project follows Rapid Application Development (RAD):
- Iterative development
- Modular architecture
- Continuous integration
- User feedback integration

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📄 License

MIT License - see LICENSE file

## 🆘 Support

For issues and questions, please open a GitHub issue or contact support.

---

Built with ❤️ using modern web technologies
