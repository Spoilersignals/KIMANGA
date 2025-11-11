# Production Deployment Guide

This guide covers deploying the Digital Garment Branding System to production.

## Deployment Options

### Recommended Stack

- **Frontend**: Vercel or Netlify
- **Backend**: Railway, Render, or Heroku
- **Database**: Railway PostgreSQL, Supabase, or AWS RDS
- **Images**: Cloudinary (already configured)

## Option 1: Railway (Recommended - All-in-One)

Railway provides both backend hosting and managed PostgreSQL.

### Backend on Railway

1. **Create Railway Account**: https://railway.app

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo" (if using Git)
   - Or use "Empty Project" and deploy via CLI

3. **Add PostgreSQL Database**
   - Click "New"
   - Select "Database" → "PostgreSQL"
   - Railway will create DATABASE_URL automatically

4. **Configure Backend Service**
   - Add environment variables in Railway dashboard
   - Copy all variables from `.env.example`
   - Update DATABASE_URL with Railway's PostgreSQL URL

5. **Deploy**
   ```bash
   cd backend
   npm run build
   ```
   
   Railway will automatically:
   - Install dependencies
   - Run build
   - Start the server

6. **Run Migrations**
   ```bash
   # In Railway CLI or one-time command
   npx prisma migrate deploy
   npx prisma db seed
   ```

### Frontend on Vercel

1. **Create Vercel Account**: https://vercel.com

2. **Import Project**
   - Click "New Project"
   - Import from Git or upload folder
   - Select `frontend` directory

3. **Configure Build Settings**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables**
   ```
   VITE_API_URL=https://your-backend.railway.app/api
   VITE_STRIPE_PUBLIC_KEY=pk_live_your-key
   VITE_GOOGLE_CLIENT_ID=your-client-id
   ```

5. **Deploy**
   - Vercel auto-deploys on Git push
   - Or use Vercel CLI: `vercel --prod`

## Option 2: Render

### Backend on Render

1. **Create Render Account**: https://render.com

2. **Create Web Service**
   - New → Web Service
   - Connect repository or upload code
   - Choose `backend` directory

3. **Configure Service**
   - Name: garment-branding-api
   - Environment: Node
   - Build Command: `npm install && npx prisma generate && npm run build`
   - Start Command: `npm start`

4. **Add Environment Variables**
   - Copy from `.env.example`
   - Add DATABASE_URL from Render PostgreSQL

5. **Create PostgreSQL Database**
   - New → PostgreSQL
   - Copy connection string to backend env vars

6. **Deploy and Migrate**
   ```bash
   # After first deploy, run in Render shell
   npx prisma migrate deploy
   npm run prisma:seed
   ```

### Frontend on Render (or Vercel/Netlify)

Similar steps as Vercel above.

## Option 3: Docker Deployment

### Build Docker Images

**Backend Dockerfile** (`backend/Dockerfile`):

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci
RUN npx prisma generate

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Frontend Dockerfile** (`frontend/Dockerfile`):

```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

`docker-compose.yml`:

```yaml
version: '3.8'

services:
  db:
    image: postgres:14
    environment:
      POSTGRES_DB: garment_branding
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: your_password
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:your_password@db:5432/garment_branding
    depends_on:
      - db

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

Deploy with: `docker-compose up -d`

## Environment Variables for Production

### Backend (.env)

```env
NODE_ENV=production
DATABASE_URL="your-production-database-url"
JWT_SECRET="strong-random-production-secret"
JWT_EXPIRES_IN="7d"

CLOUDINARY_CLOUD_NAME="your-cloud"
CLOUDINARY_API_KEY="your-key"
CLOUDINARY_API_SECRET="your-secret"

STRIPE_SECRET_KEY="sk_live_your-production-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"

GOOGLE_CLIENT_ID="your-production-client-id"
GOOGLE_CLIENT_SECRET="your-production-secret"

FRONTEND_URL="https://your-frontend-domain.com"
PORT=3000

EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="noreply@yourdomain.com"
EMAIL_PASSWORD="your-app-password"
```

### Frontend (.env)

```env
VITE_API_URL=https://your-backend-domain.com/api
VITE_STRIPE_PUBLIC_KEY=pk_live_your-key
VITE_GOOGLE_CLIENT_ID=your-production-client-id
```

## Post-Deployment Checklist

- [ ] Database migrations completed
- [ ] Seed data loaded (or production data migrated)
- [ ] SSL certificates configured (auto with Vercel/Railway/Render)
- [ ] Environment variables set correctly
- [ ] Stripe webhook endpoint configured
- [ ] Google OAuth redirect URIs updated
- [ ] Email service configured and tested
- [ ] Cloudinary storage limits checked
- [ ] CORS configured for production domain
- [ ] Admin account created and secured
- [ ] Monitoring and logging set up
- [ ] Backup strategy implemented
- [ ] Rate limiting enabled
- [ ] Security headers configured

## Monitoring and Maintenance

### Logging

Use services like:
- **LogTail**: https://logtail.com
- **Datadog**: https://www.datadoghq.com
- **Sentry**: https://sentry.io (error tracking)

### Backups

**Database Backups**:
- Railway: Auto backups included
- Render: Configure in dashboard
- Manual: Use `pg_dump` regularly

### Performance Monitoring

- **Backend**: Use Railway/Render built-in metrics
- **Frontend**: Vercel Analytics or Google Analytics
- **Application**: New Relic or Datadog APM

### Security

1. **Enable Rate Limiting**
   ```typescript
   import rateLimit from 'express-rate-limit';
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   
   app.use('/api/', limiter);
   ```

2. **Add Helmet.js**
   ```bash
   npm install helmet
   ```
   
   ```typescript
   import helmet from 'helmet';
   app.use(helmet());
   ```

3. **Regular Updates**
   ```bash
   npm audit
   npm update
   ```

## Scaling Considerations

### Database

- Use connection pooling (Prisma includes this)
- Add indexes for frequently queried fields
- Consider read replicas for high traffic

### Backend

- Enable horizontal scaling in Railway/Render
- Use Redis for session storage
- Implement caching layer

### Frontend

- Enable CDN (automatic with Vercel/Netlify)
- Optimize images and assets
- Implement lazy loading

## Troubleshooting Production Issues

### 500 Server Errors
- Check backend logs
- Verify environment variables
- Test database connection

### CORS Errors
- Update FRONTEND_URL in backend .env
- Check CORS middleware configuration

### Payment Failures
- Verify Stripe keys (live vs test)
- Check webhook endpoint
- Review Stripe dashboard logs

### Image Upload Failures
- Verify Cloudinary credentials
- Check storage quota
- Test with small images first

## Support and Updates

Keep the system updated:
```bash
# Backend
cd backend
npm update
npx prisma migrate dev

# Frontend
cd frontend
npm update
npm run build
```

For major updates, test in staging environment first.

## Rollback Strategy

If deployment fails:

1. **Railway/Render**: Use built-in rollback feature
2. **Vercel**: Revert to previous deployment
3. **Docker**: Keep previous image tags
4. **Database**: Restore from latest backup

Always test migrations in staging before production!
