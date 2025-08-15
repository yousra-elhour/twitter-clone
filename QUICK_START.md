# Quick Start Guide - Twitter Clone

Get your Twitter clone up and running in minutes!

## 🚀 One-Command Setup

\`\`\`bash
# Clone and setup everything
git clone <your-repo-url>
cd twitter-clone
npm run setup
\`\`\`

## ⚡ Quick Development Start

### Prerequisites
- Node.js (v18+)
- PostgreSQL running locally
- Git

### 1. Environment Setup

**Backend (.env):**
\`\`\`bash
cd backend
cp env.example .env
# Edit .env with your database connection
\`\`\`

**Frontend (.env.local):**
\`\`\`bash
cd frontend
cp env.local.example .env.local
\`\`\`

### 2. Database Setup

\`\`\`bash
# Start PostgreSQL and create database
createdb twitter_clone

# Run migrations
cd backend
npm run prisma:migrate
\`\`\`

### 3. Start Development Servers

\`\`\`bash
# From project root - starts both frontend and backend
npm run dev
\`\`\`

🎉 **That's it!** 

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- API Health: http://localhost:3000/health

## 🧪 Test the API

Import `postman_collection.json` into Postman and run the test suite.

## 🐛 Common Issues

**Database Connection Error:**
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify database exists

**Port Already in Use:**
- Check if ports 3000 or 5173 are in use
- Kill processes: `npx kill-port 3000 5173`

**Module Not Found:**
- Run `npm run setup` again
- Clear node_modules: `rm -rf */node_modules && npm run setup`

## 📚 Next Steps

1. **Create an account** at http://localhost:5173/register
2. **Login** and explore the interface
3. **Check the documentation** in README.md
4. **Review the architecture** in TECHNICAL_DOCUMENTATION.md
5. **Start building features** - see remaining TODOs

Happy coding! 🚀
