# API Documentation

Base URL: `http://localhost:3000/api` (Development)

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "phone": "+254712345678",
  "address": "123 Main St",
  "role": "CUSTOMER"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "CUSTOMER"
  },
  "token": "jwt-token"
}
```

#### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Google OAuth
```http
POST /api/auth/google
```

**Request Body:**
```json
{
  "token": "google-oauth-token"
}
```

#### Get Current User
```http
GET /api/auth/me
```
🔒 Requires authentication

---

### Designs

#### Get All Designs
```http
GET /api/designs
```
🔒 Requires authentication

**Response:**
```json
{
  "designs": [
    {
      "id": "uuid",
      "title": "My Design",
      "designData": "{...}",
      "previewImage": "https://...",
      "isDraft": false,
      "garment": {
        "name": "Classic T-Shirt"
      }
    }
  ]
}
```

#### Get Design by ID
```http
GET /api/designs/:id
```
🔒 Requires authentication

#### Create Design
```http
POST /api/designs
```
🔒 Requires authentication

**Request Body:**
```json
{
  "garmentId": "uuid",
  "title": "My New Design",
  "designData": "{fabric-json}",
  "previewImage": "data:image/png;base64,...",
  "isDraft": true
}
```

#### Update Design
```http
PUT /api/designs/:id
```
🔒 Requires authentication

#### Delete Design
```http
DELETE /api/designs/:id
```
🔒 Requires authentication

---

### Garments

#### Get All Garments
```http
GET /api/garments?type=T-SHIRT
```

**Response:**
```json
{
  "garments": [
    {
      "id": "uuid",
      "type": "T-SHIRT",
      "name": "Classic Cotton T-Shirt",
      "basePrice": 15.00,
      "sizes": ["XS", "S", "M", "L", "XL"],
      "colors": ["White", "Black", "Navy"],
      "mockupImage": "/mockups/tshirt.png"
    }
  ]
}
```

#### Get Garment by ID
```http
GET /api/garments/:id
```

---

### Orders

#### Get All Orders
```http
GET /api/orders
```
🔒 Requires authentication

**Response:**
```json
{
  "orders": [
    {
      "id": "uuid",
      "quantity": 10,
      "brandingMethod": "SCREEN_PRINTING",
      "totalPrice": 250.00,
      "orderStatus": "PENDING",
      "paymentStatus": "PENDING",
      "design": {...},
      "garment": {...}
    }
  ]
}
```

#### Create Order
```http
POST /api/orders
```
🔒 Requires authentication

**Request Body:**
```json
{
  "designId": "uuid",
  "garmentId": "uuid",
  "quantity": 10,
  "sizeBreakdown": {
    "S": 2,
    "M": 5,
    "L": 3
  },
  "brandingMethod": "SCREEN_PRINTING"
}
```

#### Approve Order
```http
PUT /api/orders/:id/approve
```
🔒 Requires authentication

**Request Body:**
```json
{
  "approved": true,
  "revisionNotes": "Looks great!"
}
```

#### Track Order
```http
GET /api/orders/:id/track
```
🔒 Requires authentication

**Response:**
```json
{
  "order": {
    "id": "uuid",
    "orderStatus": "IN_PRODUCTION",
    "trackingNumber": "TRK123456"
  },
  "timeline": [
    { "status": "PENDING", "date": "2024-01-01", "completed": true },
    { "status": "APPROVED", "date": "2024-01-02", "completed": true },
    { "status": "IN_PRODUCTION", "date": null, "completed": true },
    { "status": "SHIPPED", "date": null, "completed": false }
  ]
}
```

---

### Templates

#### Get All Templates
```http
GET /api/templates?page=1&limit=20&tags=abstract,geometric
```

**Response:**
```json
{
  "templates": [
    {
      "id": "uuid",
      "title": "Abstract Design",
      "description": "Modern abstract pattern",
      "imagePath": "https://...",
      "price": 9.99,
      "downloads": 50,
      "views": 200,
      "tags": ["abstract", "modern"],
      "artist": {
        "user": {
          "name": "Artist Name"
        }
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

#### Create Template
```http
POST /api/templates
```
🔒 Requires authentication (Artist or Admin)

**Request Body:**
```json
{
  "title": "My Template",
  "description": "Cool design",
  "imagePath": "data:image/png;base64,...",
  "price": 9.99,
  "tags": ["abstract", "colorful"]
}
```

#### Download Template
```http
POST /api/templates/:id/download
```
🔒 Requires authentication

---

### Artist Portal

#### Get Artist Dashboard
```http
GET /api/artists/dashboard
```
🔒 Requires authentication (Artist or Admin)

**Response:**
```json
{
  "artist": {
    "totalEarnings": 150.50,
    "commissionRate": 0.15
  },
  "stats": {
    "totalTemplates": 10,
    "totalDownloads": 50,
    "totalViews": 200
  },
  "recentTemplates": [...]
}
```

#### Update Artist Profile
```http
PUT /api/artists/profile
```
🔒 Requires authentication (Artist or Admin)

---

### Payments

#### Create Payment Intent
```http
POST /api/payments/create-intent
```
🔒 Requires authentication

**Request Body:**
```json
{
  "orderId": "uuid"
}
```

**Response:**
```json
{
  "clientSecret": "pi_xxx_secret_xxx",
  "paymentIntentId": "pi_xxx"
}
```

#### Confirm Payment
```http
POST /api/payments/confirm
```
🔒 Requires authentication

**Request Body:**
```json
{
  "paymentIntentId": "pi_xxx"
}
```

#### Get Payment History
```http
GET /api/payments/history
```
🔒 Requires authentication

---

### Admin Panel

#### Get Users
```http
GET /api/admin/users?page=1&limit=20&role=CUSTOMER
```
🔒 Requires authentication (Admin)

#### Get All Orders
```http
GET /api/admin/orders?page=1&limit=20&status=PENDING
```
🔒 Requires authentication (Admin)

#### Update Order Status
```http
PUT /api/admin/orders/:id/status
```
🔒 Requires authentication (Admin)

**Request Body:**
```json
{
  "orderStatus": "IN_PRODUCTION",
  "trackingNumber": "TRK123456"
}
```

#### Get Reports
```http
GET /api/admin/reports
```
🔒 Requires authentication (Admin)

**Response:**
```json
{
  "summary": {
    "totalUsers": 100,
    "totalOrders": 50,
    "totalRevenue": 5000.00,
    "recentOrders": 10
  },
  "topGarments": [...],
  "artistPayouts": [...]
}
```

#### Create Garment
```http
POST /api/admin/garments
```
🔒 Requires authentication (Admin)

**Request Body:**
```json
{
  "type": "HOODIE",
  "name": "Premium Hoodie",
  "description": "Soft fleece hoodie",
  "basePrice": 35.00,
  "sizes": ["S", "M", "L", "XL"],
  "colors": ["Black", "Gray", "Navy"],
  "mockupImage": "/mockups/hoodie.png"
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message here"
}
```

### Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## Rate Limiting

No rate limiting in development. Production will implement:
- 100 requests per 15 minutes per IP
- 1000 requests per hour for authenticated users

## Pagination

Endpoints that return lists support pagination:

```
GET /api/endpoint?page=1&limit=20
```

Response includes:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

## Webhooks

### Stripe Webhook
```http
POST /api/webhooks/stripe
```

Handles payment status updates from Stripe.

---

For more details, see the [source code](./backend/src/routes) or contact the development team.
