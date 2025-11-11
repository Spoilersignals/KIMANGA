# System Architecture

## Overview

The Digital Garment Branding System follows a modern full-stack architecture with clear separation of concerns.

## Architecture Layers

### 1. Frontend Layer (React + TypeScript)

**Technologies**:
- React 18 with TypeScript
- Vite for fast development and building
- Tailwind CSS for styling
- Fabric.js for canvas-based design editor
- Zustand for state management
- Axios for API communication

**Structure**:
```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page-level components
│   ├── stores/         # Zustand state stores
│   ├── services/       # API service layer
│   ├── types/          # TypeScript interfaces
│   └── utils/          # Helper functions
```

**Key Features**:
- Client-side routing with React Router
- Protected routes with role-based access
- Persistent authentication state
- Real-time design preview
- Responsive design for all devices

### 2. API Layer (Express + TypeScript)

**Technologies**:
- Express.js web framework
- TypeScript for type safety
- JWT for authentication
- Express middleware for validation

**Structure**:
```
backend/src/
├── routes/             # API route definitions
├── controllers/        # Request handlers
├── middleware/         # Auth, validation, errors
├── config/             # Configuration files
└── types/              # TypeScript types
```

**API Endpoints**:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | User registration |
| `/api/auth/login` | POST | User login |
| `/api/auth/google` | POST | Google OAuth |
| `/api/designs` | GET/POST | Manage designs |
| `/api/orders` | GET/POST | Manage orders |
| `/api/templates` | GET/POST | Browse/upload templates |
| `/api/payments/create-intent` | POST | Create payment |
| `/api/admin/*` | Various | Admin operations |

### 3. Business Logic Layer

**Services**:
- **Authentication Service**: User registration, login, OAuth
- **Design Service**: CRUD operations, image processing
- **Order Service**: Order creation, status tracking
- **Payment Service**: Stripe integration, transaction handling
- **Template Service**: Artist marketplace management
- **Email Service**: Notifications and confirmations

**Design Patterns**:
- Service layer pattern for business logic
- Repository pattern via Prisma ORM
- Middleware pattern for cross-cutting concerns
- Dependency injection for testability

### 4. Data Layer (Prisma + PostgreSQL)

**Technologies**:
- Prisma ORM for type-safe database access
- PostgreSQL for relational data storage

**Database Schema**:

**Core Tables**:
- `User`: Authentication and profile data
- `Garment`: Product catalog
- `Design`: Customer designs with JSON storage
- `Order`: Order management
- `Payment`: Transaction records

**Artist Tables**:
- `Artist`: Artist profile information
- `Template`: Marketplace designs

**Utility Tables**:
- `Notification`: User notifications

**Relationships**:
- User → Designs (one-to-many)
- User → Orders (one-to-many)
- User → Artist (one-to-one)
- Artist → Templates (one-to-many)
- Garment → Designs (one-to-many)
- Order → Payment (one-to-one)

### 5. External Services

**Cloudinary**:
- Image storage and optimization
- CDN delivery for fast loading
- Automatic format conversion
- Responsive image serving

**Stripe**:
- Payment processing
- Secure card handling
- Webhook notifications
- Subscription management (future)

**Google OAuth**:
- Social authentication
- Profile information
- Email verification

**Email Service**:
- Order confirmations
- Status updates
- Artist notifications

## Data Flow

### User Registration Flow
```
1. User submits form → Frontend
2. Form validation → Frontend
3. API request → Backend
4. Hash password → Auth Service
5. Create user → Prisma
6. Insert to database → PostgreSQL
7. Generate JWT → Auth Service
8. Return token → Frontend
9. Store in state → Zustand
10. Redirect to dashboard → React Router
```

### Design Creation Flow
```
1. User creates design → Fabric.js Canvas
2. Upload images → Cloudinary
3. Save design data → API
4. Validate and process → Design Service
5. Store JSON + preview → PostgreSQL
6. Return design object → Frontend
7. Update UI → React
```

### Order and Payment Flow
```
1. User creates order → Frontend
2. Calculate price → Order Service
3. Create order record → PostgreSQL
4. Create payment intent → Stripe
5. Display checkout → Frontend
6. Customer pays → Stripe
7. Webhook notification → Backend
8. Update order status → PostgreSQL
9. Send confirmation email → Email Service
10. Notify user → Frontend
```

## Security Architecture

### Authentication
- JWT tokens with expiration
- Secure password hashing (bcrypt)
- Google OAuth integration
- Token refresh mechanism (optional)

### Authorization
- Role-based access control (RBAC)
- Middleware validation
- Protected API endpoints
- Frontend route guards

### Data Protection
- SQL injection prevention via Prisma
- XSS protection via React
- CORS configuration
- Environment variable management
- HTTPS in production

## Performance Optimization

### Frontend
- Code splitting by route
- Lazy loading components
- Image optimization via Cloudinary
- Browser caching
- Minified production builds

### Backend
- Database connection pooling
- Query optimization with indexes
- Caching frequent queries (Redis - future)
- Pagination for large datasets
- Efficient JSON serialization

### Database
- Indexed primary keys
- Foreign key indexes
- Composite indexes on queries
- Regular VACUUM and ANALYZE

## Scalability Considerations

### Horizontal Scaling
- Stateless API servers
- Load balancer compatible
- Shared session storage (future: Redis)
- CDN for static assets

### Vertical Scaling
- Database read replicas
- Connection pooling
- Optimized queries
- Caching layer

### Cloud Infrastructure
- Container-ready (Docker)
- Microservices-ready architecture
- API versioning support
- Feature flags for gradual rollout

## Monitoring and Logging

### Application Monitoring
- Error tracking (Sentry recommended)
- Performance metrics
- User analytics
- API request logging

### Infrastructure Monitoring
- Server health checks
- Database performance
- Memory and CPU usage
- Network latency

## Development Methodology

### RAD (Rapid Application Development)
- Iterative development cycles
- Continuous user feedback
- Prototyping and testing
- Modular enhancement
- Quick deployment

### Code Quality
- TypeScript for type safety
- ESLint for code standards
- Prettier for formatting
- Git for version control
- Code reviews

## Future Enhancements

### Planned Features
- Real-time collaboration
- AI design suggestions
- Advanced analytics
- Mobile apps (React Native)
- Subscription plans
- Multi-language support
- Advanced inventory management

### Technical Improvements
- Redis caching layer
- WebSocket for real-time updates
- GraphQL API alternative
- Microservices architecture
- Kubernetes deployment
- CI/CD pipeline

## API Versioning

Current version: `v1`

Future versions will use URL versioning:
- `/api/v1/*`
- `/api/v2/*`

This allows backward compatibility while introducing breaking changes.

## Error Handling

### Frontend
- User-friendly error messages
- Retry mechanisms
- Offline detection
- Validation feedback

### Backend
- Centralized error middleware
- Structured error responses
- Logging with context
- HTTP status codes

### Database
- Transaction rollback on failure
- Constraint violation handling
- Connection retry logic
- Backup and recovery

## Testing Strategy

### Unit Tests
- Service layer functions
- Utility functions
- Component logic

### Integration Tests
- API endpoints
- Database operations
- External service mocks

### E2E Tests
- Critical user flows
- Payment processing
- Order lifecycle

## Documentation

- API documentation (OpenAPI/Swagger)
- Code comments for complex logic
- Architecture decision records
- Deployment guides
- User manuals

---

This architecture supports the current system and provides a foundation for future growth and enhancements.
