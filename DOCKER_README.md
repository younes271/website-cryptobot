# Crypto Trade Assist - Docker Setup

This guide explains how to run the Crypto Trade Assist application using Docker Compose.

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- SMTP credentials configured

### 1. Environment Setup

Copy the `.env` file and update the SMTP configuration:

```bash
cp .env.example .env
```

Update the following variables in `.env`:
```env
EMAIL_HOST=smtp.hostinger.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=support@cryptomindbot.com
EMAIL_PASS=your-email-password
EMAIL_FROM=support@cryptomindbot.com
FRONTEND_URL=https://cryptomindbot.com
```

### 2. Build and Run

#### Development Mode (Frontend + Backend only)
```bash
docker-compose up --build
```

#### Production Mode (with Nginx Proxy)
```bash
docker-compose --profile production up --build
```

### 3. Access the Application

- **Frontend**: http://localhost (or https://cryptomindbot.com in production)
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 📁 Project Structure

```
crypto-trade-assist/
├── backend/                 # Express.js API server
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── public/                  # Static assets
├── src/                     # React source code
├── .env                     # Environment variables
├── .dockerignore
├── Dockerfile              # Frontend Dockerfile
├── docker-compose.yml      # Main compose file
├── nginx.conf              # Frontend nginx config
├── nginx-proxy.conf        # Production nginx proxy
└── package.json
```

## 🔧 Services

### Frontend (React + Nginx)
- **Port**: 80 (HTTP), 443 (HTTPS)
- **Purpose**: Serves the React application
- **Features**: Gzip compression, SPA routing, static asset caching

### Backend (Express.js API)
- **Port**: 3001
- **Purpose**: Handles form submissions and email sending
- **Features**: Rate limiting, validation, SMTP integration

### Nginx Proxy (Production)
- **Port**: 8080 (HTTP), 8443 (HTTPS)
- **Purpose**: Reverse proxy with SSL termination
- **Features**: Load balancing, rate limiting, security headers

## 📧 Email Configuration

The backend service handles form submissions and sends emails using the configured SMTP settings:

### Contact Form Endpoint
- **URL**: `POST /api/contact`
- **Rate Limit**: 5 requests per 15 minutes per IP
- **Validation**: Name, email, message validation

### Newsletter Subscription
- **URL**: `POST /api/newsletter`
- **Rate Limit**: 10 requests per 15 minutes per IP
- **Validation**: Email validation

## 🛡️ Security Features

- **Rate Limiting**: Prevents spam and abuse
- **Input Validation**: Sanitizes and validates all inputs
- **Security Headers**: XSS protection, CSRF protection
- **CORS**: Configured for frontend domain
- **Helmet**: Additional security middleware

## 🔄 Development

### Hot Reload (Backend)
```bash
cd backend
npm install
npm run dev
```

### Frontend Development
```bash
npm install
npm run dev
```

## 🚀 Production Deployment

### 1. SSL Certificate Setup
Place your SSL certificates in the `ssl/` directory:
```
ssl/
├── fullchain.pem
└── privkey.pem
```

### 2. Environment Variables
Ensure all production environment variables are set:
```env
NODE_ENV=production
FRONTEND_URL=https://cryptomindbot.com
EMAIL_HOST=smtp.hostinger.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=support@cryptomindbot.com
EMAIL_PASS=your-secure-password
EMAIL_FROM=support@cryptomindbot.com
```

### 3. Deploy
```bash
docker-compose --profile production up -d
```

## 📊 Monitoring

### Health Checks
- **Backend**: `GET /health`
- **Frontend**: `GET /health`

### Logs
```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## 🔧 Troubleshooting

### Common Issues

1. **SMTP Connection Failed**
   - Check email credentials in `.env`
   - Verify SMTP server settings
   - Check firewall/network restrictions

2. **Port Already in Use**
   - Change ports in `docker-compose.yml`
   - Stop conflicting services

3. **Build Failures**
   - Clear Docker cache: `docker system prune -a`
   - Rebuild without cache: `docker-compose build --no-cache`

### Debug Mode
```bash
# Run with debug logging
DEBUG=* docker-compose up
```

## 📝 API Documentation

### Contact Form
```bash
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry",
    "message": "Hello, I have a question about your service."
  }'
```

### Newsletter Subscription
```bash
curl -X POST http://localhost:3001/api/newsletter \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com"}'
```

## 🎯 Next Steps

1. Configure your domain DNS to point to your server
2. Set up SSL certificates
3. Configure monitoring and logging
4. Set up automated backups
5. Configure CI/CD pipeline
