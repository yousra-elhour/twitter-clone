# 🏗️ Twitter Clone - System Architecture

This document provides a comprehensive overview of the Twitter clone architecture, including system components, data flow, and technology stack.

## 🎯 Architecture Overview

The Twitter clone follows a modern **full-stack architecture** with clear separation of concerns:

- **Frontend**: React SPA with TypeScript
- **Backend**: Fastify API server with TypeScript  
- **Database**: PostgreSQL with Prisma ORM
- **Real-time**: Socket.io WebSockets
- **Caching**: Redis for performance
- **Media**: Cloudinary for file storage

## 📊 System Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend (React + TypeScript)"
        A[Landing Page]
        B[Authentication Pages]
        C[Home Feed]
        D[Profile Pages]
        E[Tweet Composer]
        F[Real-time Updates]
    end
    
    subgraph "State Management"
        G[Zustand Store]
        H[React Query Cache]
        I[Socket.io Client]
    end
    
    subgraph "Backend (Fastify + TypeScript)"
        J[Auth Routes]
        K[Tweet Routes]
        L[User Routes]
        M[WebSocket Server]
        N[Middleware]
    end
    
    subgraph "Database Layer"
        O[(PostgreSQL)]
        P[Prisma ORM]
    end
    
    subgraph "External Services"
        Q[Cloudinary<br/>Media Storage]
        R[Redis<br/>Caching]
    end
    
    A --> B
    B --> J
    C --> K
    D --> L
    E --> K
    F --> M
    
    G --> H
    H --> I
    
    J --> P
    K --> P
    L --> P
    M --> P
    N --> P
    
    P --> O
    
    K --> Q
    J --> R
    
    classDef frontend fill:#61dafb,stroke:#000,color:#000
    classDef backend fill:#f39c12,stroke:#000,color:#000
    classDef database fill:#336791,stroke:#000,color:#fff
    classDef external fill:#27ae60,stroke:#000,color:#fff
    
    class A,B,C,D,E,F frontend
    class J,K,L,M,N backend
    class O,P database
    class Q,R external
```

## 🎨 Frontend Architecture

### **React Components Structure**
```
src/
├── components/          # Reusable UI components
│   ├── TweetCard.tsx   # Individual tweet display
│   ├── TweetComposer.tsx # Tweet creation form
│   └── ProtectedRoute.tsx # Route protection
├── pages/              # Page-level components
│   ├── LandingPage.tsx # Public homepage
│   ├── HomePage.tsx    # Main feed
│   ├── LoginPage.tsx   # Authentication
│   └── ProfilePage.tsx # User profiles
├── hooks/              # Custom React hooks
│   ├── useAuth.ts      # Authentication logic
│   ├── useTweets.ts    # Tweet operations
│   └── useSocket.ts    # Real-time connections
└── store/              # State management
    └── authStore.ts    # User authentication state
```

### **State Management Flow**
```mermaid
graph LR
    A[User Action] --> B[React Component]
    B --> C[Custom Hook]
    C --> D[API Service]
    D --> E[React Query]
    E --> F[Zustand Store]
    F --> G[UI Update]
    
    H[Socket Event] --> I[useSocket Hook]
    I --> E
```

## ⚡ Backend Architecture

### **API Routes Structure**
```
backend/src/
├── routes/
│   ├── auth.ts         # Authentication endpoints
│   ├── tweets.ts       # Tweet CRUD operations
│   └── users.ts        # User management
├── services/
│   ├── authService.ts  # Auth business logic
│   ├── tweetService.ts # Tweet operations
│   └── userService.ts  # User operations
├── middleware/
│   └── auth.ts         # JWT verification
└── schemas/
    ├── auth.ts         # Authentication validation
    └── tweet.ts        # Tweet validation
```

### **Request Flow**
```mermaid
graph TD
    A[HTTP Request] --> B[Fastify Router]
    B --> C[Middleware]
    C --> D[Route Handler]
    D --> E[Service Layer]
    E --> F[Prisma ORM]
    F --> G[PostgreSQL]
    G --> F
    F --> E
    E --> D
    D --> H[JSON Response]
    
    I[Socket.io Event] --> J[WebSocket Handler]
    J --> E
```

## 🗄️ Database Architecture

### **Entity Relationship Diagram**
```mermaid
erDiagram
    User ||--o{ Tweet : creates
    User ||--o{ Like : makes
    User ||--o{ Retweet : makes
    User ||--o{ Comment : makes
    User ||--o{ Follow : follows
    User ||--o{ Poll : creates
    User ||--o{ PollVote : votes
    User ||--o{ Notification : receives
    
    Tweet ||--o{ Like : receives
    Tweet ||--o{ Retweet : receives
    Tweet ||--o{ Comment : receives
    
    Poll ||--o{ PollVote : receives
    
    User {
        string id PK
        string email UK
        string username UK
        string displayName
        string bio
        string avatar
        boolean isVerified
        datetime createdAt
    }
    
    Tweet {
        string id PK
        string content
        string authorId FK
        string[] images
        int likesCount
        int retweetsCount
        datetime createdAt
    }
    
    Follow {
        string id PK
        string followerId FK
        string followingId FK
        datetime createdAt
    }
```

### **Key Database Features**
- **ACID Compliance**: PostgreSQL ensures data integrity
- **Efficient Indexing**: Optimized queries for timeline feeds
- **Relationship Modeling**: Proper foreign key constraints
- **Scalable Design**: Ready for horizontal partitioning

## 🔄 Real-time Architecture

### **WebSocket Event Flow**
```mermaid
sequenceDiagram
    participant U1 as User 1
    participant F1 as Frontend 1
    participant B as Backend
    participant F2 as Frontend 2
    participant U2 as User 2
    
    U1->>F1: Like Tweet
    F1->>B: POST /api/tweets/:id/like
    B->>B: Update Database
    B->>F2: Socket: tweet-liked
    F2->>U2: UI Update (live)
    B->>F1: HTTP Response
    F1->>U1: UI Update
```

### **Socket.io Room Management**
- **User Rooms**: `user-${userId}` for personal notifications
- **Tweet Rooms**: `tweet-${tweetId}` for tweet-specific updates
- **Global Feed**: Broadcast for trending content

## 📱 Component Interaction Flow

### **Tweet Creation Flow**
```mermaid
graph TD
    A[User Types Tweet] --> B[TweetComposer]
    B --> C[Form Validation]
    C --> D[useCreateTweet Hook]
    D --> E[API Call]
    E --> F[TweetService]
    F --> G[Database Insert]
    G --> H[Socket Broadcast]
    H --> I[Real-time Update]
    I --> J[Feed Refresh]
```

### **Authentication Flow**
```mermaid
graph TD
    A[Login Form] --> B[Form Validation]
    B --> C[useLogin Hook]
    C --> D[API Call]
    D --> E[AuthService]
    E --> F[Password Verification]
    F --> G[JWT Generation]
    G --> H[Zustand Store Update]
    H --> I[Route Redirect]
    I --> J[Protected Content]
```

## 🔧 Technology Stack Details

### **Frontend Technologies**
| Technology | Purpose | Why Chosen |
|------------|---------|------------|
| React 18 | UI Framework | Industry standard, excellent ecosystem |
| TypeScript | Type Safety | Prevents runtime errors, better DX |
| Vite | Build Tool | Fast development, modern tooling |
| Tailwind CSS | Styling | Utility-first, consistent design |
| React Query | Server State | Intelligent caching, background updates |
| Zustand | Client State | Lightweight, no boilerplate |
| Socket.io | Real-time | Reliable WebSocket with fallbacks |

### **Backend Technologies**
| Technology | Purpose | Why Chosen |
|------------|---------|------------|
| Fastify | Web Framework | 2x faster than Express, TypeScript native |
| TypeScript | Type Safety | End-to-end type safety |
| Prisma | ORM | Type-safe database access, great DX |
| PostgreSQL | Database | ACID compliance, complex queries |
| JWT | Authentication | Stateless, scalable |
| Socket.io | Real-time | Room management, reliable delivery |

## 📈 Scalability Considerations

### **Horizontal Scaling**
```mermaid
graph TB
    LB[Load Balancer]
    
    subgraph "Application Tier"
        API1[API Server 1]
        API2[API Server 2]
        API3[API Server 3]
    end
    
    subgraph "Database Tier"
        DB1[(Primary DB)]
        DB2[(Read Replica 1)]
        DB3[(Read Replica 2)]
    end
    
    subgraph "Cache Tier"
        R1[Redis Cluster]
    end
    
    LB --> API1
    LB --> API2
    LB --> API3
    
    API1 --> DB1
    API2 --> DB2
    API3 --> DB3
    
    API1 --> R1
    API2 --> R1
    API3 --> R1
```

### **Performance Optimizations**
- **Database Indexing**: Strategic indexes on frequently queried columns
- **Query Optimization**: Efficient joins and pagination
- **Caching Strategy**: Redis for session data and frequent queries
- **CDN Integration**: Cloudinary for global asset delivery
- **Connection Pooling**: Prisma manages database connections efficiently

## 🔒 Security Architecture

### **Security Layers**
```mermaid
graph TD
    A[Client Request] --> B[HTTPS/TLS]
    B --> C[CORS Validation]
    C --> D[Rate Limiting]
    D --> E[JWT Verification]
    E --> F[Input Validation]
    F --> G[SQL Injection Prevention]
    G --> H[Business Logic]
```

### **Security Features**
- **Authentication**: JWT tokens with secure secrets
- **Authorization**: Role-based access control
- **Input Validation**: Zod schemas for all endpoints
- **SQL Injection Prevention**: Prisma parameterized queries
- **CORS Protection**: Configured for specific origins
- **Rate Limiting**: Prevents abuse and DDoS

## 📊 Monitoring & Observability

### **Monitoring Stack**
```mermaid
graph LR
    A[Application] --> B[Metrics Collection]
    B --> C[Prometheus]
    C --> D[Grafana Dashboard]
    
    A --> E[Error Tracking]
    E --> F[Sentry]
    
    A --> G[Logging]
    G --> H[Winston/Pino]
    H --> I[Log Aggregation]
```

This architecture provides a solid foundation for a scalable, maintainable, and performant Twitter clone that can handle real-world usage patterns.
