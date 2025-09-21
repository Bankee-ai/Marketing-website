# Bankee.ai Deployment Guide

This application is containerized and can be deployed on any cloud platform that supports Docker containers.

## Quick Start with Docker

### Local Development
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your email credentials
# EMAIL_USER=your-smtp-email@gmail.com
# EMAIL_PASS=your-app-specific-password

# Build and run with Docker Compose
docker-compose up --build
```

The application will be available at `http://localhost:5000`

### Production Deployment

#### Build Docker Image
```bash
docker build -t bankee-ai .
```

#### Run Container
```bash
docker run -d \
  --name bankee-ai \
  -p 5000:5000 \
  -e NODE_ENV=production \
  -e PORT=5000 \
  -e EMAIL_USER=your-smtp-email@gmail.com \
  -e EMAIL_PASS=your-app-password \
  bankee-ai
```

## Cloud Platform Deployment

### 1. Google Cloud Run
```bash
# Build and push to Container Registry
gcloud builds submit --tag gcr.io/PROJECT-ID/bankee-ai

# Deploy to Cloud Run
gcloud run deploy bankee-ai \
  --image gcr.io/PROJECT-ID/bankee-ai \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production \
  --set-env-vars EMAIL_USER=your-email@gmail.com \
  --set-env-vars EMAIL_PASS=your-app-password
```

### 2. AWS ECS/Fargate
```bash
# Push to ECR
aws ecr create-repository --repository-name bankee-ai
docker tag bankee-ai:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/bankee-ai:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/bankee-ai:latest

# Deploy using ECS task definition with environment variables
```

### 3. Railway
```bash
# Connect your GitHub repository to Railway
# Set environment variables in Railway dashboard:
# - NODE_ENV=production
# - EMAIL_USER=your-email@gmail.com
# - EMAIL_PASS=your-app-password

# Railway will automatically build and deploy using the Dockerfile
```

### 4. Render
```bash
# Connect your GitHub repository to Render
# Create a new Web Service with these settings:
# - Build Command: docker build -t bankee-ai .
# - Start Command: docker run -p 10000:5000 bankee-ai
# - Add environment variables in Render dashboard
```

### 5. Azure Container Instances
```bash
# Push to Azure Container Registry
az acr build --registry myregistry --image bankee-ai .

# Deploy to Container Instances
az container create \
  --resource-group myResourceGroup \
  --name bankee-ai \
  --image myregistry.azurecr.io/bankee-ai:latest \
  --ports 5000 \
  --environment-variables NODE_ENV=production EMAIL_USER=your-email@gmail.com \
  --secure-environment-variables EMAIL_PASS=your-app-password
```

## Environment Variables

### Required
- `NODE_ENV`: Set to "production" for production deployments
- `PORT`: Port number (default: 5000, automatically set by most cloud platforms)
- `EMAIL_USER`: SMTP email address for sending contact form emails
- `EMAIL_PASS`: SMTP password or app-specific password

### Optional SMTP Configuration
If not using Gmail, you can configure custom SMTP:
- `SMTP_HOST`: SMTP server hostname
- `SMTP_PORT`: SMTP server port (587 for TLS, 465 for SSL)
- `SMTP_SECURE`: Set to "true" for SSL, "false" for TLS
- `SMTP_USER`: SMTP username
- `SMTP_PASS`: SMTP password

## Health Checks

The application includes a health check endpoint at `/health` that returns:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

Configure your cloud platform to use this endpoint for health checks and load balancer probes.

## Security Considerations

1. **Environment Variables**: Never hardcode secrets in the image. Always use environment variables or secret management services.

2. **SMTP Security**: Use app-specific passwords for Gmail or dedicated SMTP services like SendGrid, Mailgun, or AWS SES for production.

3. **HTTPS**: Always use HTTPS in production. Most cloud platforms provide this automatically.

4. **Resource Limits**: Set appropriate CPU and memory limits based on your expected traffic.

## Scaling

The application is stateless and can be horizontally scaled. Configure auto-scaling based on:
- CPU utilization (recommended: scale up at 70% CPU)
- Memory utilization (recommended: scale up at 80% memory)
- Request count or response time metrics

## Monitoring

Monitor these key metrics:
- Application uptime (via `/health` endpoint)
- Response times for the contact form (`/api/contact`)
- Email delivery success rates
- Container resource utilization

## Troubleshooting

### Common Issues

1. **Email not sending**: Check SMTP credentials and network connectivity
2. **Port binding errors**: Ensure PORT environment variable is set correctly
3. **Health check failures**: Verify the application is binding to the correct port

### Logs
```bash
# View container logs
docker logs bankee-ai

# Follow logs in real-time
docker logs -f bankee-ai
```