# Bankee.ai

A professional website for Bankee.ai, a startup payments solutions provider specializing in AI-powered wearable technology, agentic payment solutions, open banking integration, and sovereign European payment infrastructure.

## 🌟 Overview

Bankee.ai envisions the future of payments through privately-hosted, open source, distributed AI systems operating at the network edge. Our platform combines cutting-edge technology with European data sovereignty principles to deliver secure, intelligent payment solutions.

## ✨ Features

### 🎨 **Professional Design**
- Modern, responsive fintech-focused design
- Dark/light mode support with seamless theme switching
- Mobile-first responsive layout
- European design sensibilities with GDPR compliance emphasis

### 🤖 **Core Solutions**
- **AI-Powered Wearables**: Next-generation payment devices with embedded intelligence
- **Agentic Payments**: Autonomous payment systems that learn and adapt
- **Open Banking Integration**: Seamless connectivity with European banking infrastructure
- **Sovereign Infrastructure**: EU-hosted, privacy-first payment processing

### 📧 **Smart Contact System**
- Intelligent email routing based on inquiry type:
  - **General Inquiries**: hello@bankee.ai
  - **Partnerships**: partners@bankee.ai
  - **Technical Support**: help@bankee.ai
  - **Enterprise Solutions**: info@bankee.ai
- Professional contact form with validation
- Graceful error handling and user feedback

### 🐳 **Production Ready**
- Fully containerized with Docker
- Multi-cloud deployment support
- Health monitoring and scaling capabilities
- Security hardened with best practices

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ and npm
- Docker (optional, for containerized deployment)

### Development Setup

```bash
# Clone the repository
git clone https://github.com/jonathanpchapman/bankee.git
cd bankee

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your SMTP credentials

# Start development server
npm run dev
```

The application will be available at `http://localhost:5000`

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up --build

# Or build and run manually
docker build -t bankee-ai .
docker run -p 5000:5000 -e NODE_ENV=production bankee-ai
```

## 🏗️ Architecture

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling with custom design system
- **Framer Motion** for smooth animations
- **Shadcn/ui** component library
- **Wouter** for client-side routing

### Backend
- **Express.js** server with TypeScript
- **Nodemailer** for email functionality
- **Zod** for data validation
- **Health check endpoints** for monitoring

### Infrastructure
- **Multi-stage Docker builds** for optimized production images
- **Environment-based configuration** for different deployment targets
- **Security hardening** with non-root user and proper permissions

## 🌐 Deployment

This application is designed for multi-cloud deployment. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions on deploying to:

- Google Cloud Run
- AWS ECS/Fargate
- Railway
- Render
- Azure Container Instances
- Any Docker-compatible platform

## 📋 Environment Variables

### Required
```env
NODE_ENV=production
EMAIL_USER=your-smtp-email@domain.com
EMAIL_PASS=your-smtp-password
```

### Optional SMTP Configuration
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
```

## 🏢 Company Information

**Bankee.ai** is a forward-thinking payments startup focused on:

- **European Values**: Data sovereignty, privacy-first design, GDPR compliance
- **Open Source Philosophy**: Transparent, auditable, community-driven development
- **Edge Computing**: Distributed AI systems for faster, more secure transactions
- **Innovation**: Pushing the boundaries of what's possible in fintech

## 📞 Contact

- **Website**: [bankee.ai](https://bankee.ai)
- **General Inquiries**: hello@bankee.ai
- **Partnerships**: partners@bankee.ai
- **Technical Support**: help@bankee.ai
- **Enterprise Solutions**: info@bankee.ai

## 📄 License

This project is proprietary software of Bankee.ai. All rights reserved.

## 🤝 Contributing

This is a private repository for Bankee.ai's website. For partnership opportunities or technical discussions, please contact us through our official channels.

---

**Built with ❤️ by the Bankee.ai team**

*Empowering the future of payments through sovereign, intelligent, and open technology.*
