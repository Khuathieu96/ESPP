# Technical Architecture Overview

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Last Updated:** January 14, 2026  
**Target:** Development Team

---

## Table of Contents

1. [System Architecture](#system-architecture)
2. [Technology Stack](#technology-stack)
3. [High-Level Components](#high-level-components)
4. [Data Flow](#data-flow)
5. [External Dependencies](#external-dependencies)
6. [Security Architecture](#security-architecture)
7. [Scalability Considerations](#scalability-considerations)

---

## System Architecture

### Architecture Pattern: Monolithic with Serverless Functions

```
┌─────────────────────────────────────────────────────────────────┐
│                     SYSTEM ARCHITECTURE                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │               CLIENT LAYER (Browser)                   │    │
│  │                                                         │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐    │    │
│  │  │ Teacher  │  │ Student  │  │ Admin Dashboard  │    │    │
│  │  │   Web    │  │   Web    │  │                  │    │    │
│  │  └──────────┘  └──────────┘  └──────────────────┘    │    │
│  │        │             │                  │              │    │
│  └────────┼─────────────┼──────────────────┼──────────────┘    │
│           │             │                  │                   │
│           └─────────────┴──────────────────┘                   │
│                         │                                      │
│                         ▼                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │           APPLICATION LAYER (Next.js)                  │    │
│  │                                                         │    │
│  │  ┌────────────────┐  ┌─────────────────────────────┐  │    │
│  │  │  Server-Side   │  │     API Routes              │  │    │
│  │  │  Rendering     │  │  /api/courses               │  │    │
│  │  │  (SSR/SSG)     │  │  /api/lessons               │  │    │
│  │  │                │  │  /api/submissions           │  │    │
│  │  └────────────────┘  │  /api/audio/upload          │  │    │
│  │                      │  /api/speech/*              │  │    │
│  │                      └─────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────────┘    │
│                         │                                      │
│           ┌─────────────┼─────────────┐                       │
│           ▼             ▼             ▼                       │
│  ┌──────────────┐ ┌──────────┐ ┌────────────────┐            │
│  │   MongoDB    │ │   Auth   │ │  External APIs │            │
│  │   Database   │ │ Service  │ │                │            │
│  │              │ │(NextAuth)│ │ • Web Speech   │            │
│  │ • Courses    │ │          │ │ • OpenAI       │            │
│  │ • Lessons    │ │ • JWT    │ │ • Cloud STT    │            │
│  │ • Scripts    │ │ • RBAC   │ │ • Cloud TTS    │            │
│  │ • Submissions│ │          │ │                │            │
│  │ • Audio Refs │ │          │ │                │            │
│  └──────────────┘ └──────────┘ └────────────────┘            │
│                         │                                      │
│                         ▼                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              STORAGE LAYER                             │    │
│  │                                                         │    │
│  │  MongoDB GridFS / Binary Storage (Audio Files)         │    │
│  │  • Voice recordings (~400KB/min)                       │    │
│  │  • WebM/Opus or MP3 format                             │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                   DEPLOYMENT ARCHITECTURE                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                    VERCEL PLATFORM                      │    │
│  │                                                         │    │
│  │  ┌──────────────────────────────────────────────────┐  │    │
│  │  │         Next.js Application                       │  │    │
│  │  │  • Edge Functions (API Routes)                   │  │    │
│  │  │  • Serverless Functions (SSR)                    │  │    │
│  │  │  • Static Assets (CDN)                           │  │    │
│  │  └──────────────────────────────────────────────────┘  │    │
│  │                                                         │    │
│  │  ┌──────────────────────────────────────────────────┐  │    │
│  │  │         Environment Variables                     │  │    │
│  │  │  • MONGODB_URI                                   │  │    │
│  │  │  • NEXTAUTH_SECRET                               │  │    │
│  │  │  • AI_API_KEYS                                   │  │    │
│  │  └──────────────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────────┘    │
│                         │                                      │
│                         ▼                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              MONGODB ATLAS (Cloud)                     │    │
│  │                                                         │    │
│  │  • M0 Free Tier (512MB) for testing                   │    │
│  │  • M10+ for production                                 │    │
│  │  • Automatic backups                                   │    │
│  │  • Connection pooling                                  │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Frontend

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Framework** | Next.js | 14+ (App Router) | SSR, SSG, API routes |
| **UI Library** | React | 18+ | Component-based UI |
| **Styling** | Tailwind CSS | 3.x | Utility-first CSS |
| **Components** | shadcn/ui | Latest | Pre-built components |
| **Icons** | Lucide React | Latest | Icon library |
| **Forms** | React Hook Form | 7.x | Form management |
| **Validation** | Zod | 3.x | Schema validation |
| **State** | React Context/Zustand | Latest | Global state (minimal) |
| **Audio** | Web Audio API | Native | Voice recording |
| **QR Code** | qrcode.react | Latest | QR generation |

### Backend

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Runtime** | Node.js | 18+ LTS | Server runtime |
| **Framework** | Next.js API Routes | 14+ | API endpoints |
| **Auth** | NextAuth.js | v5 (Auth.js) | Authentication |
| **Database** | MongoDB | 6.x+ | Primary database |
| **ODM** | Mongoose | 8.x | MongoDB object modeling |
| **Storage** | MongoDB Binary/GridFS | - | Audio file storage |

### AI & Voice Services

| Service | Provider | Purpose | Cost |
|---------|----------|---------|------|
| **STT (Testing)** | Web Speech API | Browser-based STT | FREE |
| **STT (Production)** | OpenAI Whisper API | High-accuracy STT | $0.006/min |
| **TTS (Testing)** | Web Speech API | Browser-based TTS | FREE |
| **TTS (Production)** | OpenAI TTS | Natural voice | $0.015/1K chars |
| **Text Matching** | Custom Algorithm | Answer verification | FREE |
| **Text Matching (Adv)** | OpenAI GPT-4o-mini | Semantic matching | ~$0.001/check |

### Development Tools

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Language** | TypeScript | Type safety |
| **Linting** | ESLint | Code quality |
| **Formatting** | Prettier | Code formatting |
| **Testing** | Jest + React Testing Library | Unit/integration tests |
| **E2E Testing** | Playwright | End-to-end tests |
| **Git** | GitHub | Version control |
| **CI/CD** | GitHub Actions | Automated deployment |

---

## High-Level Components

### 1. Authentication & Authorization

```typescript
// Role-based access control
enum UserRole {
  ADMIN = 'admin',
  TEACHER = 'teacher',
  TEACHING_ASSISTANT = 'teaching_assistant',
  // No STUDENT role - students access via access code
}

// Middleware for protected routes
const withAuth = (handler, allowedRoles: UserRole[]) => {
  return async (req, res) => {
    const session = await getSession(req);
    if (!session || !allowedRoles.includes(session.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    return handler(req, res);
  };
};
```

### 2. Course Management Service

- **Responsibilities:**
  - CRUD operations for courses, lessons, homework, tasks
  - Conversation script management
  - Course duplication logic
  - Access control (teacher can only manage own courses)

### 3. Class Management Service

- **Responsibilities:**
  - Class creation with unique access codes
  - Lesson unlock/lock management
  - QR code generation
  - Student access tracking

### 4. Voice Processing Service

- **Responsibilities:**
  - Audio recording via MediaRecorder API
  - Audio compression (WebM/Opus)
  - Upload to MongoDB Binary/GridFS
  - Retrieve audio for playback

### 5. AI Conversation Engine

```typescript
interface ConversationEngine {
  textToSpeech(text: string): Promise<AudioBuffer>;
  speechToText(audioBlob: Blob): Promise<string>;
  matchAnswer(
    userAnswer: string, 
    expectedAnswer: string, 
    alternatives: string[]
  ): Promise<{ match: boolean; score: number; hint?: string }>;
}
```

### 6. Submission Management Service

- **Responsibilities:**
  - Store student submissions
  - Link voice recordings to script lines
  - Track attempts and scores
  - Generate submission reports

---

## Data Flow

### Student Practice Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    STUDENT PRACTICE DATA FLOW                    │
├─────────────────────────────────────────────────────────────────┤

1. [Student] Scans QR / clicks link
   ↓
2. [Browser] GET /practice/{accessCode}
   ↓
3. [API] Validate access code, fetch class + lessons
   ↓
4. [API] Return lesson list (only unlocked)
   ↓
5. [Student] Clicks lesson → GET /practice/{code}/lesson/{id}
   ↓
6. [API] Fetch lesson content + homework
   ↓
7. [Student] Starts homework → Request microphone permission
   ↓
8. [Browser] navigator.mediaDevices.getUserMedia({ audio: true })
   ↓
9. [Student] Bot speaks → POST /api/speech/tts
   ↓
10. [API] Call TTS service, return audio
   ↓
11. [Browser] Play audio via Audio API
   ↓
12. [Student] Records voice → MediaRecorder captures blob
   ↓
13. [Browser] POST /api/speech/stt with audio blob
   ↓
14. [API] Call STT service, return transcript
   ↓
15. [API] POST /api/verify-answer with transcript + expected
   ↓
16. [API] Calculate match score, return feedback
   ↓
17. [Browser] Display feedback (success/retry/skip)
   ↓
18. [Repeat 9-17 for all script lines]
   ↓
19. [Student] Completes all tasks
   ↓
20. [Browser] POST /api/submissions with name + all audio
   ↓
21. [API] Store submission + voice records in MongoDB
   ↓
22. [API] Return success confirmation
   ↓
23. [Browser] Show success screen

└─────────────────────────────────────────────────────────────────┘
```

### Teacher Review Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    TEACHER REVIEW DATA FLOW                      │
├─────────────────────────────────────────────────────────────────┤

1. [Teacher] Navigates to /teacher/classes/{id}/submissions
   ↓
2. [API] GET /api/classes/{id}/submissions
   ↓
3. [Database] Query submissions for class
   ↓
4. [API] Return list with metadata (name, date, status)
   ↓
5. [Teacher] Clicks submission
   ↓
6. [API] GET /api/submissions/{id}
   ↓
7. [Database] Fetch submission + voice records
   ↓
8. [API] Return submission details + audio URLs
   ↓
9. [Browser] Display transcript, scores, audio player
   ↓
10. [Teacher] Plays audio → GET /api/audio/{id}
   ↓
11. [API] Stream audio from MongoDB GridFS
   ↓
12. [Browser] Audio player plays recording
   ↓
13. [Teacher] Adds comment → POST /api/submissions/{id}/comments
   ↓
14. [API] Update submission with comment
   ↓
15. [Teacher] Marks as reviewed → PATCH /api/submissions/{id}
   ↓
16. [API] Update submission status to 'reviewed'

└─────────────────────────────────────────────────────────────────┘
```

---

## External Dependencies

### Required Services

1. **MongoDB Atlas**
   - **Purpose:** Primary database
   - **Free Tier:** 512MB storage (sufficient for testing)
   - **Connection:** Via connection string in env vars
   - **Setup:** Create cluster, get connection string

2. **NextAuth.js**
   - **Purpose:** Authentication
   - **Provider:** Credentials (email/password)
   - **Session:** JWT-based
   - **Config:** NEXTAUTH_SECRET environment variable

3. **Web Speech API (Testing)**
   - **Purpose:** Free STT/TTS for MVP
   - **Support:** Chrome, Edge, Safari
   - **Limitations:** Accuracy varies, no cost

4. **OpenAI API (Production - Optional)**
   - **Purpose:** High-quality STT/TTS
   - **API Key:** Required in env vars
   - **Cost:** Pay-per-use (see pricing above)

### Optional Services

1. **Vercel (Deployment)**
   - **Free Tier:** Generous limits for small projects
   - **Features:** Auto-deployment from GitHub
   - **CDN:** Global edge network

2. **Cloudflare R2 (Future)**
   - **Purpose:** Alternative audio storage
   - **Cost:** Cheaper than S3
   - **Integration:** Can replace MongoDB storage

---

## Security Architecture

### Authentication Flow

```typescript
// NextAuth.js configuration
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Verify credentials against database
        const user = await User.findOne({ email: credentials.email });
        if (user && await bcrypt.compare(credentials.password, user.password)) {
          return { id: user._id, email: user.email, role: user.role };
        }
        return null;
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    }
  }
};
```

### Authorization Patterns

```typescript
// Middleware for API routes
export function withRole(allowedRoles: UserRole[]) {
  return async (req: NextRequest) => {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    if (!allowedRoles.includes(session.user.role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    
    return null; // Allow request to proceed
  };
}

// Usage in API route
export async function GET(req: NextRequest) {
  const authError = await withRole([UserRole.TEACHER, UserRole.ADMIN])(req);
  if (authError) return authError;
  
  // Handle request...
}
```

### Data Security

1. **Password Hashing:** bcrypt with salt rounds = 10
2. **JWT Tokens:** Signed with NEXTAUTH_SECRET
3. **MongoDB:** Connection with TLS/SSL
4. **API Keys:** Stored in environment variables, never in code
5. **CORS:** Configured to allow only app domain

### Student Access Security

```typescript
// Students access via access codes (no authentication)
// Access code validation
async function validateAccessCode(code: string) {
  const classData = await Class.findOne({ accessCode: code });
  
  if (!classData) {
    throw new Error('Invalid access code');
  }
  
  return classData;
}

// Access codes are:
// - 6 characters (A-Z, 0-9)
// - Unique per class
// - Never expire (unless class deleted)
// - No personal data required from students
```

---

## Scalability Considerations

### Current Architecture (MVP)

- **Expected Load:** 100-500 students
- **Concurrent Users:** ~10-50
- **Database:** MongoDB Free Tier (512MB)
- **Hosting:** Vercel Free Tier
- **Cost:** $0/month

### Scaling Strategy (Future)

#### Phase 1: Small Scale (500-2000 students)
- Upgrade MongoDB to M10 cluster (~$57/month)
- Vercel Pro plan (~$20/month)
- Add Redis for session caching
- Implement CDN for audio files

#### Phase 2: Medium Scale (2000-10000 students)
- Move audio storage to Cloudflare R2
- Add database read replicas
- Implement background job queue (BullMQ)
- Add API rate limiting

#### Phase 3: Large Scale (10000+ students)
- Microservices architecture (split services)
- Kubernetes for container orchestration
- Separate audio processing service
- CDN for global delivery
- Load balancing with multiple instances

### Performance Optimization

```typescript
// Implement pagination for large datasets
const SUBMISSIONS_PER_PAGE = 20;

async function getSubmissions(classId: string, page: number) {
  const skip = (page - 1) * SUBMISSIONS_PER_PAGE;
  
  const [submissions, total] = await Promise.all([
    Submission.find({ classId })
      .skip(skip)
      .limit(SUBMISSIONS_PER_PAGE)
      .sort({ submittedAt: -1 }),
    Submission.countDocuments({ classId })
  ]);
  
  return {
    submissions,
    pagination: {
      page,
      totalPages: Math.ceil(total / SUBMISSIONS_PER_PAGE),
      totalItems: total
    }
  };
}
```

### Caching Strategy

```typescript
// Cache frequently accessed data
// 1. Class access codes (Redis or in-memory)
// 2. Lesson content (CDN + browser cache)
// 3. TTS audio (cache repeated phrases)

// Example: Cache lesson content
export const revalidate = 3600; // Revalidate every hour

async function getLessonContent(lessonId: string) {
  return await fetch(`/api/lessons/${lessonId}`, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
}
```

---

## Development Environment Setup

### Prerequisites

- Node.js 18+ LTS
- npm or pnpm
- MongoDB Atlas account (free)
- Git
- VS Code (recommended)

### Environment Variables

```bash
# .env.local
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Optional (Production)
OPENAI_API_KEY=sk-...
```

### Quick Start

```bash
# Clone repository
git clone <repo-url>
cd english-learning-app

# Install dependencies
npm install

# Run database migrations (if using Prisma)
npx prisma db push

# Start development server
npm run dev

# Open http://localhost:3000
```

---

## Related Documentation

- [Database Schema](./database-schema.md)
- [API Documentation](./api-documentation.md)
- [Setup Guide](./setup-guide.md)
- [Code Structure](./code-structure.md)
- [AI Integration Guide](./ai-integration-guide.md)
- [Testing Guide](./testing-guide.md)
- [Deployment Guide](./deployment-guide.md)

---

**Status:** ✅ Ready for Development  
**Last Updated:** January 14, 2026
