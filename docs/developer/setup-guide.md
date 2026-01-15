# Development Setup Guide

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Last Updated:** January 14, 2026

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [Environment Configuration](#environment-configuration)
4. [Database Setup](#database-setup)
5. [Running the Application](#running-the-application)
6. [Development Workflow](#development-workflow)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

Install these before starting:

| Software | Version | Download |
|----------|---------|----------|
| Node.js | 18+ LTS | [nodejs.org](https://nodejs.org) |
| npm or pnpm | 9+ / 8+ | Included with Node.js |
| Git | Latest | [git-scm.com](https://git-scm.com) |
| VS Code | Latest | [code.visualstudio.com](https://code.visualstudio.com) |

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "Prisma.prisma",
    "mongodb.mongodb-vscode",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

Save this in `.vscode/extensions.json` in your project root.

---

## Initial Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd english-learning-app
```

### 2. Install Dependencies

**Using npm:**
```bash
npm install
```

**Using pnpm (faster):**
```bash
npm install -g pnpm
pnpm install
```

### 3. Project Structure

```
english-learning-app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Auth routes (login, register)
│   │   ├── (teacher)/         # Teacher routes
│   │   ├── (student)/         # Public student routes
│   │   ├── api/               # API routes
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   ├── audio/             # Audio components
│   │   ├── conversation/      # Conversation UI
│   │   └── forms/
│   ├── lib/
│   │   ├── db/                # Database utilities
│   │   ├── auth/              # Authentication
│   │   ├── ai/                # AI services
│   │   └── utils/
│   ├── hooks/                 # Custom React hooks
│   └── types/                 # TypeScript types
├── public/
├── .env.local                 # Environment variables (create this)
├── .env.example               # Example env file
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Environment Configuration

### Create Environment File

```bash
cp .env.example .env.local
```

### Required Environment Variables

```bash
# .env.local

# MongoDB Connection
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/english-learning?retryWrites=true&w=majority

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-generate-with-openssl

# OpenAI API (Optional - for production)
OPENAI_API_KEY=sk-proj-...

# Environment
NODE_ENV=development
```

### Generate NEXTAUTH_SECRET

```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

Copy the output to `NEXTAUTH_SECRET` in `.env.local`.

---

## Database Setup

### 1. Create MongoDB Atlas Account (Free)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new cluster (M0 Free tier)
4. Wait ~5 minutes for cluster to provision

### 2. Configure Database Access

**Network Access:**
1. Go to "Network Access" in Atlas
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

**Database User:**
1. Go to "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `appuser`
5. Password: Generate strong password
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### 3. Get Connection String

1. Go to "Database" → Click "Connect"
2. Choose "Connect your application"
3. Copy connection string:
   ```
   mongodb+srv://appuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<password>` with your database user password
5. Add database name: `english-learning`
   ```
   mongodb+srv://appuser:yourpassword@cluster0.xxxxx.mongodb.net/english-learning?retryWrites=true&w=majority
   ```
6. Paste into `.env.local` as `MONGODB_URI`

### 4. Initialize Database

```bash
# Seed database with sample data
npm run db:seed

# Or manually connect and test
npm run db:test
```

**Create `db:seed` script:**

```typescript
// scripts/seed.ts
import { connectDB } from '@/lib/db';
import bcrypt from 'bcryptjs';
import User from '@/models/User';
import Course from '@/models/Course';
// Import other models...

async function seed() {
  await connectDB();
  
  console.log('🌱 Seeding database...');
  
  // Create admin user
  const admin = await User.create({
    email: 'admin@example.com',
    password: await bcrypt.hash('admin123', 10),
    role: 'admin',
    name: 'Admin User',
  });
  
  console.log('✅ Admin created:', admin.email);
  
  // Create teacher
  const teacher = await User.create({
    email: 'teacher@example.com',
    password: await bcrypt.hash('teacher123', 10),
    role: 'teacher',
    name: 'Teacher Linh',
  });
  
  console.log('✅ Teacher created:', teacher.email);
  
  // Create sample course
  const course = await Course.create({
    teacherId: teacher._id,
    title: 'Basic English A1',
    description: 'Beginner English for Vietnamese students',
  });
  
  console.log('✅ Course created:', course.title);
  
  // ... more seed data
  
  console.log('✅ Database seeded successfully!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('❌ Seed failed:', error);
  process.exit(1);
});
```

**Add to `package.json`:**

```json
{
  "scripts": {
    "db:seed": "tsx scripts/seed.ts",
    "db:test": "tsx scripts/test-connection.ts"
  }
}
```

---

## Running the Application

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build
npm run build

# Start production server
npm start
```

### Run Tests

```bash
# Unit tests
npm test

# Watch mode
npm test -- --watch

# Coverage
npm test -- --coverage

# E2E tests
npm run test:e2e
```

### Linting & Formatting

```bash
# Lint
npm run lint

# Fix lint errors
npm run lint -- --fix

# Format with Prettier
npm run format
```

---

## Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b feature/user-authentication
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Make Changes

Edit files in `src/` directory.

**Hot Reload:** Changes auto-reload in browser.

### 4. Test Changes

```bash
# Run relevant tests
npm test -- UserAuth

# Check types
npm run type-check
```

### 5. Commit Changes

```bash
git add .
git commit -m "feat: implement user authentication"
```

**Commit Message Convention:**

| Prefix | Description | Example |
|--------|-------------|---------|
| `feat:` | New feature | `feat: add course creation` |
| `fix:` | Bug fix | `fix: audio upload error` |
| `docs:` | Documentation | `docs: update setup guide` |
| `style:` | Code style | `style: format components` |
| `refactor:` | Code refactor | `refactor: extract audio hook` |
| `test:` | Add tests | `test: add auth tests` |
| `chore:` | Maintenance | `chore: update dependencies` |

### 6. Push & Create PR

```bash
git push origin feature/user-authentication
```

Create Pull Request on GitHub.

---

## Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error

**Error:**
```
MongooseServerSelectionError: Could not connect to any servers in your MongoDB Atlas cluster
```

**Solutions:**
- ✅ Check IP whitelist in MongoDB Atlas (0.0.0.0/0)
- ✅ Verify connection string in `.env.local`
- ✅ Check username/password in connection string
- ✅ Ensure database user has read/write permissions

#### 2. NextAuth Secret Missing

**Error:**
```
[next-auth][error][NO_SECRET]
```

**Solution:**
```bash
# Generate secret
openssl rand -base64 32

# Add to .env.local
NEXTAUTH_SECRET=<generated-secret>
```

#### 3. Module Not Found

**Error:**
```
Error: Cannot find module '@/components/ui/button'
```

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Or use pnpm
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

#### 4. Port Already in Use

**Error:**
```
Error: Port 3000 is already in use
```

**Solution:**
```bash
# Find process on port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

#### 5. TypeScript Errors

**Error:**
```
Type 'string | undefined' is not assignable to type 'string'
```

**Solution:**
```typescript
// Add null checks
const value = process.env.API_KEY;
if (!value) throw new Error('API_KEY not set');

// Or use non-null assertion (if certain)
const value = process.env.API_KEY!;
```

#### 6. Web Speech API Not Working

**Error:**
```
TypeError: Cannot read property 'getUserMedia' of undefined
```

**Solution:**
- ✅ Use HTTPS (required for microphone access)
- ✅ Use `localhost` for development (allowed without HTTPS)
- ✅ Check browser compatibility (Chrome/Edge recommended)
- ✅ Grant microphone permission in browser

```typescript
// Check support before using
if (!navigator.mediaDevices?.getUserMedia) {
  alert('Your browser does not support audio recording');
}
```

#### 7. Audio Upload Too Large

**Error:**
```
PayloadTooLargeError: request entity too large
```

**Solution:**

```typescript
// next.config.js
module.exports = {
  api: {
    bodyParser: {
      sizeLimit: '10mb', // Increase limit
    },
  },
};

// Or compress audio client-side
const compressed = await compressAudio(audioBlob);
```

---

## Development Tools

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

### Database GUI Tools

**MongoDB Compass (Recommended):**
1. Download: [mongodb.com/products/compass](https://www.mongodb.com/products/compass)
2. Connect using your `MONGODB_URI`
3. Browse/edit data visually

**VS Code Extension:**
1. Install "MongoDB for VS Code"
2. Add connection with URI
3. Browse databases in sidebar

### API Testing

**Use REST Client Extension:**

Create `test.http`:

```http
### Login
POST http://localhost:3000/api/auth/signin
Content-Type: application/json

{
  "email": "teacher@example.com",
  "password": "teacher123"
}

### Get Courses
GET http://localhost:3000/api/courses
Cookie: next-auth.session-token=<session-token>

### Create Course
POST http://localhost:3000/api/courses
Content-Type: application/json
Cookie: next-auth.session-token=<session-token>

{
  "title": "Test Course",
  "description": "Test description"
}
```

---

## Next Steps

After setup is complete:

1. **Explore the codebase:**
   - Read [Code Structure Guide](./code-structure.md)
   - Review [API Documentation](./api-documentation.md)

2. **Start building features:**
   - Pick a user story from [User Stories](../PM+BA/user-stories.md)
   - Implement according to [User Flows](../PM+BA/user-flows/)

3. **Follow best practices:**
   - Read [Development Guidelines](./development-guidelines.md)
   - Review [Testing Guide](./testing-guide.md)

4. **Deploy to staging:**
   - Follow [Deployment Guide](./deployment-guide.md)

---

## Support

**Issues?**
- Check [Troubleshooting](#troubleshooting) above
- Search existing GitHub issues
- Create new issue with:
  - Error message
  - Steps to reproduce
  - Environment info (`node -v`, `npm -v`)

**Questions?**
- Review all documentation in `docs/developer/`
- Ask in team chat/Slack
- Consult with tech lead

---

**Status:** ✅ Ready for Development  
**Last Updated:** January 14, 2026
