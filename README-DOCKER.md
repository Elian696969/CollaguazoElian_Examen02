# Docker Compose - Support Ticket System

## Overview
This Docker Compose configuration sets up the complete Support Ticket System with three services:
- **MySQL Database** - Data persistence
- **Spring Boot Backend** - REST API
- **React Frontend** - Web interface

## Services

### 1. MySQL Database
- **Container**: `mysql-ticket-db`
- **Port**: `3306:3306`
- **Database**: `support_tickets_db`
- **User**: `ticket_user` / `ticket_pass`
- **Volume**: `mysql_data` for persistence
- **Health Check**: MySQL connectivity verification

### 2. Spring Boot Backend
- **Container**: `support-ticket-backend`
- **Port**: `8080:8080`
- **Profile**: `docker`
- **Health Check**: Actuator health endpoint
- **Depends**: MySQL service healthy

### 3. React Frontend
- **Container**: `support-ticket-frontend`
- **Port**: `3000:3000`
- **Proxy**: API requests to backend
- **Health Check**: HTTP connectivity

## Quick Start

### Prerequisites
- Docker Desktop installed
- Docker Compose available

### Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild and start
docker-compose up --build -d
```

## Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **Health Checks**: http://localhost:8080/actuator/health

## Development Workflow

### Making Changes
```bash
# Rebuild specific service
docker-compose up --build backend

# View real-time logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Database Management
```bash
# Connect to MySQL
docker exec -it mysql-ticket-db mysql -u ticket_user -p support_tickets_db

# View database status
docker exec mysql-ticket-db mysqladmin ping
```

## Environment Variables

### Backend
- `SPRING_PROFILES_ACTIVE=docker`
- `SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/support_tickets_db`
- `SPRING_DATASOURCE_USERNAME=ticket_user`
- `SPRING_DATASOURCE_PASSWORD=ticket_pass`

### Frontend
- `REACT_APP_API_URL=http://localhost:8080`

## Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000, 3306, 8080 are available
2. **Database connection**: Check MySQL health status
3. **Build failures**: Clear Docker cache with `docker system prune`

### Health Check Commands
```bash
# Check all services status
docker-compose ps

# Test backend health
curl http://localhost:8080/actuator/health

# Test frontend
curl http://localhost:3000
```

## Production Considerations

- Change default passwords
- Use environment files for secrets
- Configure proper resource limits
- Set up backup strategy for MySQL volume
- Consider reverse proxy configuration
