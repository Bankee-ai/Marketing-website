# Bankee.ai - AI-Powered Payments for Wearable Technology

## Overview

Bankee.ai is a fintech startup specializing in AI-powered payment solutions for wearable technology. The platform combines autonomous AI agents with European open banking integration to create sovereign payment experiences for wearable devices. The application is built as a modern full-stack web platform targeting B2B clients, particularly technology manufacturers and enterprise customers looking to integrate payment capabilities into wearable devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite Build System**: Fast development and optimized production builds
- **Tailwind CSS**: Utility-first styling with custom design system based on shadcn/ui components
- **Wouter Routing**: Lightweight client-side routing
- **TanStack Query**: Server state management and caching
- **Design System**: Professional fintech-inspired UI components with light/dark mode support

### Backend Architecture
- **Express.js Server**: RESTful API server with middleware for logging and error handling
- **TypeScript**: Full type safety across the application
- **Memory Storage**: Simple in-memory data storage for user management (development/demo purposes)
- **Email Integration**: Nodemailer with Gmail SMTP for contact form submissions
- **Health Monitoring**: Container-ready health check endpoints

### Data Layer
- **Drizzle ORM**: Type-safe database queries and migrations
- **PostgreSQL Ready**: Configured for PostgreSQL with Neon serverless support
- **Schema Validation**: Zod schemas for runtime type checking and validation
- **Session Management**: PostgreSQL session store with connect-pg-simple

### Contact System
- **Form Validation**: Comprehensive contact form with inquiry type categorization
- **Email Delivery**: Automated email forwarding to jonathan@bankee.ai
- **Error Handling**: Robust error handling with user feedback

### Development & Deployment
- **Docker Containerization**: Full Docker support for development and production
- **Environment Configuration**: Flexible environment variable management
- **Development Tools**: Hot reloading, source maps, and debugging support
- **Cloud Platform Ready**: Optimized for deployment on Google Cloud Run and other container platforms

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **nodemailer**: Email sending functionality
- **express**: Web server framework

### UI Components
- **@radix-ui**: Accessible UI primitives for forms, dialogs, and interactive components
- **@tanstack/react-query**: Server state management
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library

### Development Tools
- **vite**: Build tool and development server
- **typescript**: Static type checking
- **esbuild**: Fast JavaScript bundler for production builds

### Email Service
- **Gmail SMTP**: Production email delivery service
- **Environment Variables**: EMAIL_USER and EMAIL_PASS for secure configuration

### Deployment Services
- **Docker**: Containerization for consistent deployments
- **Google Cloud Run**: Recommended cloud deployment platform
- **PostgreSQL**: Production database (Neon serverless recommended)