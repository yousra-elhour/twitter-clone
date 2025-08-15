# 🐳 Docker Setup Guide - Twitter Clone

Docker makes this project **incredibly easy** to run! No need to install PostgreSQL, Redis, or worry about database configuration. Everything runs in containers.

## 🚀 **One-Command Setup**

```bash
# Start everything with Docker
npm run docker:setup
```

This single command will:
- Build all Docker images
- Start PostgreSQL database
- Start Redis cache
- Start the backend API
- Start the frontend React app
- Run database migrations
- Connect everything together

## 📋 **Prerequisites**

- **Docker Desktop** installed ([Download here](https://www.docker.com/products/docker-desktop/))
- **Node.js 18+** (for npm commands)
- **Git** (to clone the project)

## 🛠 **Available Docker Commands**

```bash
# Setup and start everything
npm run docker:setup          # Build and start all services

# Container management
npm run docker:up             # Start all containers
npm run docker:down           # Stop all containers
npm run docker:restart        # Restart all containers

# Development helpers
npm run docker:logs           # View all logs
npm run docker:logs:backend   # View backend logs only
npm run docker:logs:frontend  # View frontend logs only

# Database operations
npm run docker:migrate        # Run database migrations
npm run docker:studio         # Open Prisma Studio

# Cleanup
npm run docker:clean          # Stop containers and clean up
```

## 🌐 **Access Your Application**

Once Docker is running, access these URLs:

- **🎨 Frontend**: http://localhost:5173
- **⚡ Backend API**: http://localhost:3000
- **📊 Database Admin**: http://localhost:8080
- **❤️ Health Check**: http://localhost:3000/health

## 📊 **What's Running?**

### **Container Services**
```
┌─────────────────┬──────────┬─────────────────────┐
│ Service         │ Port     │ Purpose             │
├─────────────────┼──────────┼─────────────────────┤
│ Frontend        │ 5173     │ React App           │
│ Backend         │ 3000     │ Fastify API         │
│ PostgreSQL      │ 5432     │ Main Database       │
│ Redis           │ 6379     │ Cache & Sessions    │
│ Adminer         │ 8080     │ Database GUI        │
└─────────────────┴──────────┴─────────────────────┘
```

### **Database Access**
- **Host**: localhost
- **Port**: 5432
- **Database**: twitter_clone
- **Username**: twitter_user
- **Password**: twitter_password_123

## 🔧 **Step-by-Step Setup**

### 1. **Clone the Repository**
```bash
git clone <your-repo-url>
cd twitter-clone
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Start with Docker**
```bash
npm run docker:setup
```

### 4. **Run Database Migrations**
```bash
# Wait for containers to start, then:
npm run docker:migrate
```

### 5. **Open the App**
Visit http://localhost:5173 and start using your Twitter clone!

## 🎯 **First Time Setup Process**

```bash
# 1. Start containers
npm run docker:setup

# 2. Wait for all services to be healthy (check logs)
npm run docker:logs

# 3. Run database migrations
npm run docker:migrate

# 4. Open browser and enjoy!
open http://localhost:5173
```

## 🔍 **Monitoring & Debugging**

### **Check Container Status**
```bash
docker ps
```

### **View All Logs**
```bash
npm run docker:logs
```

### **View Specific Service Logs**
```bash
# Backend only
npm run docker:logs:backend

# Frontend only  
npm run docker:logs:frontend

# Database logs
docker-compose logs postgres
```

### **Access Container Shell**
```bash
# Backend container
docker-compose exec backend sh

# Database container
docker-compose exec postgres psql -U twitter_user -d twitter_clone
```

## 🗄️ **Database Management**

### **Using Adminer (Web GUI)**
1. Open http://localhost:8080
2. Login with:
   - **System**: PostgreSQL
   - **Server**: postgres
   - **Username**: twitter_user
   - **Password**: twitter_password_123
   - **Database**: twitter_clone

### **Using Prisma Studio**
```bash
npm run docker:studio
```

### **Direct Database Access**
```bash
docker-compose exec postgres psql -U twitter_user -d twitter_clone
```

## 🔄 **Development Workflow**

### **Making Changes**
1. Edit your code normally
2. Changes auto-reload (hot reload enabled)
3. Database persists between restarts

### **Restarting Services**
```bash
# Restart everything
npm run docker:restart

# Restart specific service
docker-compose restart backend
docker-compose restart frontend
```

### **Database Changes**
```bash
# After changing Prisma schema
npm run docker:migrate
```

## 🧹 **Cleanup**

### **Stop Everything**
```bash
npm run docker:down
```

### **Complete Cleanup**
```bash
# Remove containers, networks, and volumes
npm run docker:clean
```

### **Reset Database**
```bash
npm run docker:clean
npm run docker:setup
npm run docker:migrate
```

## 🚨 **Troubleshooting**

### **Port Already in Use**
```bash
# Check what's using the port
netstat -an | findstr :5173
netstat -an | findstr :3000

# Stop conflicting services or change ports in docker-compose.yml
```

### **Database Connection Issues**
```bash
# Check if PostgreSQL container is healthy
docker-compose ps postgres

# View database logs
docker-compose logs postgres

# Restart database
docker-compose restart postgres
```

### **Frontend Not Loading**
```bash
# Check frontend logs
npm run docker:logs:frontend

# Rebuild frontend container
docker-compose build frontend
docker-compose up -d frontend
```

### **Backend API Issues**
```bash
# Check backend logs
npm run docker:logs:backend

# Restart backend
docker-compose restart backend

# Check health endpoint
curl http://localhost:3000/health
```

## 🎨 **Development Tips**

### **Environment Variables**
- Backend uses `backend/env.docker`
- Frontend uses `frontend/env.docker`
- Modify these files for Docker-specific config

### **Code Changes**
- All code changes auto-reload
- No need to rebuild containers for code changes
- Only rebuild if you change dependencies

### **Database Persistence**
- Database data persists in Docker volumes
- Survives container restarts
- Use `npm run docker:clean` to reset

## 🌟 **Advantages of Docker Setup**

✅ **No PostgreSQL installation needed**  
✅ **No Redis installation needed**  
✅ **No environment configuration**  
✅ **Consistent across all machines**  
✅ **Easy cleanup and reset**  
✅ **Production-like environment**  
✅ **Isolated from host system**  
✅ **Team collaboration friendly**  

## 🚀 **Ready for Production**

This Docker setup is also production-ready:

```bash
# For production deployment
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

**Enjoy your hassle-free Twitter clone development! 🎉**
