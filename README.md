# 🐦 Twitter Clone - Full Stack Social Media Application

A modern, feature-rich Twitter clone built with React, Node.js, TypeScript, and PostgreSQL. This project demonstrates a complete social media platform with real-time features, media uploads, polls, and more.

## 🚀 **Live Demo**
> *Add your deployment URL here when deployed*

## 📋 **Table of Contents**
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Environment Setup](#-environment-setup)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [What's Completed](#-whats-completed)
- [What's Still Left](#-whats-still-left)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ **Features**

### 🔐 **Authentication & Security**
- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Password validation and security
- ✅ Protected routes and middleware

### 📱 **Core Social Features**
- ✅ Create, read, update, delete tweets
- ✅ Real-time feed with latest tweets
- ✅ Like and retweet functionality
- ✅ User profiles with bio, location, website
- ✅ Follow/unfollow system
- ✅ Tweet comments and replies

### 🎨 **Rich Media & Content**
- ✅ **Image uploads** (up to 4 per tweet)
- ✅ **Video uploads** with React Player
- ✅ **Interactive polls** with voting and results
- ✅ **Hashtag parsing** and clickable links
- ✅ **@username mentions** with links
- ✅ Media preview in composer
- ✅ Responsive media grid layouts

### 🔍 **Discovery & Engagement**
- ✅ Trending hashtags
- ✅ Global search (users and hashtags)
- ✅ Bookmarks system
- ✅ Notifications for interactions
- ✅ User suggestions

### 🎯 **User Experience**
- ✅ **Fully responsive design** (mobile, tablet, desktop)
- ✅ **Dark theme** Twitter-like UI
- ✅ **GSAP animations** for smooth interactions
- ✅ **Lucide icons** for modern iconography
- ✅ **Real-time updates** with React Query
- ✅ **Infinite scroll** feed
- ✅ **Form validation** with Zod and React Hook Form

## 🛠 **Tech Stack**

### **Frontend**
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router DOM** - Client-side routing
- **React Query** - Data fetching and caching
- **Zustand** - Lightweight state management
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **GSAP** - High-performance animations
- **React Player** - Video playback
- **Lucide React** - Modern icons

### **Backend**
- **Node.js** - JavaScript runtime
- **Fastify** - Fast web framework
- **TypeScript** - Type-safe backend
- **Prisma ORM** - Database toolkit
- **PostgreSQL** - Relational database
- **Redis** - Caching and sessions
- **JWT** - Authentication tokens
- **Multer** - File upload handling
- **Socket.IO** - Real-time communication

### **DevOps & Tools**
- **Docker & Docker Compose** - Containerization
- **npm** - Package management
- **ESLint** - Code linting
- **Git** - Version control

## 📋 **Prerequisites**

Before you begin, ensure you have the following installed:

- **Node.js** (v20 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Docker & Docker Compose** - [Download here](https://www.docker.com/get-started)
- **Git** - [Download here](https://git-scm.com/downloads)

## 🔧 **Installation**

### 1. **Clone the Repository**
```bash
git clone https://github.com/YOUR-USERNAME/twitter-clone.git
cd twitter-clone
```

### 2. **Install Dependencies**
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root
cd ..
```

## 🌍 **Environment Setup**

### 1. **Backend Environment**
Create `backend/.env` file:
```env
# Database
DATABASE_URL="postgresql://twitter_user:twitter_password_123@localhost:5432/twitter_clone"

# JWT Secret (change in production)
JWT_SECRET="super-secret-jwt-key-for-development-change-in-production"

# Server Configuration
PORT=3000
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"

# Redis (if using)
REDIS_URL="redis://localhost:6379"
```

### 2. **Frontend Environment**
Create `frontend/.env.local` file:
```env
# API Configuration
VITE_API_URL=http://localhost:3000
```

## 🚀 **Running the Application**

### **Option 1: Docker (Recommended)**
```bash
# Start all services with Docker
npm run docker:setup
npm run docker:up

# Run database migrations
npm run docker:migrate

# Access the application
# Frontend: http://localhost:5173
# Backend API: http://localhost:3000
# Database Admin: http://localhost:8080
```

### **Option 2: Local Development**
```bash
# Start PostgreSQL and Redis with Docker
docker-compose up postgres redis adminer -d

# Start backend
cd backend
npm run dev

# In another terminal, start frontend
cd frontend
npm run dev

# Access the application
# Frontend: http://localhost:5173
# Backend API: http://localhost:3000
```

### **Useful Commands**
```bash
# Docker management
npm run docker:up          # Start all services
npm run docker:down        # Stop all services
npm run docker:logs        # View logs
npm run docker:migrate     # Run database migrations

# Development
npm run dev                # Start both frontend and backend
npm run build              # Build for production
npm run test               # Run tests
```

## 📖 **API Documentation**

### **Authentication Endpoints**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### **Tweet Endpoints**
- `GET /api/tweets/feed` - Get tweet feed
- `POST /api/tweets` - Create tweet
- `POST /api/tweets/upload` - Create tweet with media
- `POST /api/tweets/:id/like` - Like/unlike tweet
- `POST /api/tweets/:id/retweet` - Retweet
- `GET /api/tweets/:id` - Get single tweet

### **User Endpoints**
- `GET /api/users/:username` - Get user profile
- `GET /api/users/:username/tweets` - Get user tweets
- `POST /api/users/:id/follow` - Follow/unfollow user
- `GET /api/trending` - Get trending hashtags
- `GET /api/search` - Search users and hashtags

### **Poll Endpoints**
- `POST /api/polls/:id/vote` - Vote on poll
- `GET /api/polls/:id` - Get poll results

## 📁 **Project Structure**

```
twitter-clone/
├── 📂 backend/
│   ├── 📂 src/
│   │   ├── 📂 routes/          # API routes
│   │   ├── 📂 services/        # Business logic
│   │   ├── 📂 middleware/      # Auth, upload middleware
│   │   ├── 📂 schemas/         # Zod validation schemas
│   │   └── 📄 index.ts         # Server entry point
│   ├── 📂 prisma/
│   │   └── 📄 schema.prisma    # Database schema
│   ├── 📄 package.json
│   └── 📄 .env.example
├── 📂 frontend/
│   ├── 📂 src/
│   │   ├── 📂 components/      # React components
│   │   ├── 📂 hooks/           # Custom hooks
│   │   ├── 📂 services/        # API services
│   │   ├── 📂 store/           # State management
│   │   ├── 📂 types/           # TypeScript types
│   │   └── 📄 App.tsx          # Main app component
│   ├── 📄 package.json
│   └── 📄 .env.local.example
├── 📄 docker-compose.yml       # Docker services
├── 📄 package.json            # Root package.json
└── 📄 README.md               # This file
```

## ✅ **What's Completed**

### 🔐 **Authentication System**
- [x] User registration with validation
- [x] Secure login with JWT tokens
- [x] Password hashing and security
- [x] Protected routes and middleware
- [x] User profile management

### 📱 **Core Features**
- [x] Tweet creation, editing, deletion
- [x] Real-time tweet feed
- [x] Like and retweet functionality
- [x] User profiles with customizable info
- [x] Follow/unfollow system
- [x] Tweet comments and replies

### 🎨 **Rich Content**
- [x] **Image uploads** (multiple per tweet)
- [x] **Video uploads** with professional player
- [x] **Interactive polls** with real-time voting
- [x] **Hashtag parsing** and navigation
- [x] **@username mentions** with links
- [x] Media grid layouts

### 🔍 **Discovery**
- [x] Trending hashtags
- [x] Global search functionality
- [x] Bookmarks system
- [x] Notifications system
- [x] User suggestions

### 🎯 **User Experience**
- [x] **Fully responsive design**
- [x] **Dark theme** UI
- [x] **Smooth animations** with GSAP
- [x] **Modern icons** with Lucide
- [x] **Form validation** with Zod
- [x] **Real-time updates**

## 🚧 **What's Still Left**

### 🔧 **Infrastructure & Deployment**
- [ ] **Cloud file storage** (AWS S3, Cloudinary)
- [ ] **Production deployment** (Vercel, Railway, AWS)
- [ ] **CDN integration** for media delivery
- [ ] **Environment-specific configs**

### 🎯 **Enhanced Features**
- [ ] **Direct messaging** system
- [ ] **Push notifications** (PWA)
- [ ] **Tweet scheduling**
- [ ] **Advanced search filters**
- [ ] **Analytics dashboard**
- [ ] **Content moderation**

### 🔍 **Additional Functionality**
- [ ] **Tweet threads** (connected tweets)
- [ ] **Spaces** (audio chat rooms)
- [ ] **Lists** (curated user groups)
- [ ] **Moments** (curated tweet collections)
- [ ] **Advanced privacy settings**
- [ ] **Two-factor authentication**

### 📱 **Mobile & PWA**
- [ ] **Progressive Web App** features
- [ ] **Offline functionality**
- [ ] **Mobile app** (React Native)
- [ ] **Push notification service**

### 🧪 **Testing & Quality**
- [ ] **Unit tests** for components
- [ ] **Integration tests** for API
- [ ] **E2E tests** with Cypress
- [ ] **Performance optimization**
- [ ] **Accessibility improvements**

### 📊 **Monitoring & Analytics**
- [ ] **Error tracking** (Sentry)
- [ ] **Performance monitoring**
- [ ] **User analytics**
- [ ] **API monitoring**

## 👥 **Contributing**

This is a group project! Here's how to contribute:

### 1. **Fork the Repository**
```bash
git fork https://github.com/YOUR-USERNAME/twitter-clone.git
```

### 2. **Create a Feature Branch**
```bash
git checkout -b feature/your-feature-name
```

### 3. **Make Your Changes**
- Follow the existing code style
- Add tests for new features
- Update documentation as needed

### 4. **Commit Your Changes**
```bash
git commit -m "feat: add your feature description"
```

### 5. **Push and Create PR**
```bash
git push origin feature/your-feature-name
```

### **Development Guidelines**
- Use TypeScript for type safety
- Follow the existing folder structure
- Write clear commit messages
- Test your changes locally
- Update the README if needed

## 🐛 **Known Issues**

- File uploads currently use placeholder URLs (need cloud storage)
- Some real-time features need Socket.IO implementation
- Mobile responsiveness can be improved
- Need better error handling in some components

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 **Team Members**

- **Your Name** - Frontend Developer
- **Team Member 2** - Backend Developer
- **Team Member 3** - UI/UX Designer
- **Team Member 4** - DevOps Engineer

*Add your team members and their roles here!*

## 📞 **Support**

If you have any questions or need help:

1. Check the [Issues](https://github.com/YOUR-USERNAME/twitter-clone/issues) page
2. Create a new issue if your problem isn't already listed
3. Join our discussion in the project Discord/Slack
4. Email: your-email@example.com

---

**⭐ Star this repository if you found it helpful!**

**🔗 Connect with us:**
- Twitter: [@your-handle](https://twitter.com/your-handle)
- LinkedIn: [Your Profile](https://linkedin.com/in/your-profile)
- Portfolio: [your-website.com](https://your-website.com)

---
*Made with ❤️ by [Your Team Name]*