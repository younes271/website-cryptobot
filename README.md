# Crypoto Bot - AI Crypto Trading Assistant

A modern React application with Express.js backend for AI-powered crypto trading assistance, featuring real-time token scanning and trading signals for KuCoin.

## 🚀 Features

- **AI Token Scanner**: 24/7 market scanning to discover new tokens
- **Real-Time Signals**: Instant alerts for buy, sell, stop-loss, and take-profit opportunities
- **Manual Trading**: Full control with manual trading options
- **KuCoin Integration**: Seamlessly works with KuCoin exchange
- **Secure Contact Form**: Email integration with validation and error handling
- **Responsive Design**: Modern UI with Tailwind CSS and shadcn/ui components

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **Nodemailer** for email functionality
- **Express Rate Limit** for API protection
- **Helmet** for security headers
- **Express Validator** for input validation

### Infrastructure
- **Docker** for containerization
- **Nginx** reverse proxy (global)
- **SMTP** email service integration

## 📋 Prerequisites

- Docker and Docker Compose installed
- SMTP email credentials (for contact form)
- Global Nginx configured (for production)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd crypoto-trade-assist
```

### 2. Environment Setup

Copy the environment template and configure your settings:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Email Configuration
EMAIL_HOST=your-smtp-host.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=your-email@domain.com
EMAIL_PASS=your-email-password
EMAIL_FROM=your-email@domain.com

# Application Configuration
NODE_ENV=production
PORT=3001
HOST=0.0.0.0
FRONTEND_URL=https://yourdomain.com

# Security
JWT_SECRET=your-jwt-secret-key
```

### 3. Build and Run

```bash
# Build and start all services
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 🏗️ Development

### Local Development

```bash
# Install dependencies
npm install

# Start frontend development server
npm run dev

# Start backend development server
cd backend
npm install
npm run dev
```

### Docker Development

```bash
# Build specific service
docker-compose build frontend
docker-compose build backend

# Rebuild without cache
docker-compose build --no-cache

# View service logs
docker-compose logs frontend
docker-compose logs backend
```

## 🌐 Production Deployment

### Nginx Configuration

Configure your global Nginx to proxy requests:

```nginx
server {
    server_name yourdomain.com;
    
    # Frontend
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # Backend API
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # Health check
    location /health {
        proxy_pass http://localhost:3001/health;
    }
}
```

### SSL Configuration

Ensure your Nginx has SSL certificates configured for HTTPS.

## 📁 Project Structure

```
crypoto-trade-assist/
├── backend/                 # Express.js API server
│   ├── Dockerfile          # Backend container config
│   ├── package.json        # Backend dependencies
│   └── server.js           # Main server file
├── public/                  # Static assets
├── src/                     # React source code
│   ├── components/          # Reusable UI components
│   ├── pages/              # Page components
│   ├── assets/             # Images and static files
│   └── main.tsx            # React entry point
├── Dockerfile.frontend     # Frontend container config
├── docker-compose.yml      # Docker services configuration
├── package.json            # Frontend dependencies
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
└── README.md               # This file
```

## 🔧 API Endpoints

### Contact Form
- **POST** `/api/contact` - Submit contact form
  - Body: `{ name, email, message }`
  - Validation: Name (2-50 chars), Email (valid format), Message (10-1000 chars)

### Health Check
- **GET** `/health` - Service health status

## 🛡️ Security Features

- **Rate Limiting**: 10 requests per 15 minutes per IP
- **Input Validation**: Server-side validation for all inputs
- **Security Headers**: Helmet.js for security headers
- **CORS**: Properly configured for frontend domain
- **Error Handling**: Secure error responses

## 📧 Email Configuration

The contact form uses Nodemailer with SMTP configuration:

- **SMTP Host**: Configured via `EMAIL_HOST`
- **Port**: Usually 465 for SSL or 587 for TLS
- **Authentication**: Username and password required
- **Security**: SSL/TLS encryption

## 🐳 Docker Services

### Frontend Service
- **Image**: Custom React app with `serve`
- **Port**: 3000
- **Purpose**: Serves the React application

### Backend Service
- **Image**: Custom Node.js API
- **Port**: 3001
- **Purpose**: Handles API requests and email sending

## 🔍 Troubleshooting

### Common Issues

1. **Email not sending**
   - Check SMTP credentials in `.env`
   - Verify email service settings
   - Check firewall/network restrictions

2. **Docker build failures**
   - Clear Docker cache: `docker system prune -a`
   - Rebuild without cache: `docker-compose build --no-cache`

3. **Port conflicts**
   - Change ports in `docker-compose.yml`
   - Stop conflicting services

### Debug Commands

```bash
# Check container status
docker-compose ps

# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Rebuild and restart
docker-compose up --build -d
```

## 📝 License

This project is proprietary software. All rights reserved.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions, please use the contact form on the website or create an issue in the repository.

---

**Note**: This application is designed for KuCoin integration only. Ensure you have proper API credentials and follow all security best practices when deploying to production.