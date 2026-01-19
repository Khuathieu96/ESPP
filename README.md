# English Speaking Practice Platform (ESPP)

AI-powered English conversation practice platform for Vietnamese students.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ LTS
- npm 9+ or pnpm 8+
- MongoDB (local or Atlas)
- Git

### Installation

```bash
# 1. Clone repository
git clone <repository-url>
cd espp

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env and add your MongoDB URI and secrets

# 4. Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🧪 Testing

### Run Tests

```bash
# Watch mode (recommended for development)
npm test

# Run all tests once
npm run test:ci

# Unit tests only
npm run test:unit

# Integration tests only
npm run test:integration

# E2E tests
npm run test:e2e

# E2E tests with UI
npm run test:e2e:ui

# All tests (unit + integration + e2e)
npm run test:all
```

### Test Coverage

```bash
npm run test:ci
```

Coverage reports are generated in `coverage/` directory.

---

## 📁 Project Structure

```
espp/
├── __tests__/              # All tests
│   ├── helpers/           # Test utilities
│   ├── unit/              # Unit tests
│   ├── integration/       # API integration tests
│   └── e2e/               # End-to-end tests
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── api/          # API routes
│   │   ├── (auth)/       # Auth pages
│   │   ├── (teacher)/    # Teacher routes
│   │   └── (student)/    # Student routes
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── audio/        # Audio components
│   │   └── forms/        # Form components
│   ├── lib/              # Utilities & helpers
│   │   ├── db.ts         # Database connection
│   │   ├── auth/         # Authentication
│   │   └── ai/           # AI services
│   ├── models/           # Mongoose models
│   ├── hooks/            # Custom React hooks
│   └── types/            # TypeScript types
├── docs/                  # Documentation
│   ├── developer/        # Dev docs
│   ├── designer/         # Design docs
│   ├── PM+BA/            # Requirements
│   ├── tester/           # Test docs
│   └── project-management/
├── jest.config.ts         # Jest configuration
├── jest.setup.ts          # Jest setup
├── playwright.config.ts   # Playwright config
├── next.config.js         # Next.js config
└── package.json
```

---

## 🧑‍💻 Development

### TDD Workflow (Red-Green-Refactor)

This project follows **Test-Driven Development (TDD)**:

1. **🔴 RED**: Write failing test
2. **🟢 GREEN**: Write minimal code to pass
3. **🔵 REFACTOR**: Improve code quality
4. **Repeat**

See [docs/tester/tdd-guide.md](docs/tester/tdd-guide.md) for detailed TDD workflow.

### Daily Development Workflow

```bash
# 1. Create feature branch
git checkout -b feature/story-1.1-create-course

# 2. Start test watch mode
npm test

# 3. Write test (it will fail - RED)
# Edit: __tests__/unit/models/Course.test.ts

# 4. Implement feature (make it pass - GREEN)
# Edit: src/models/Course.ts

# 5. Refactor (improve code - REFACTOR)

# 6. Commit
git add .
git commit -m "test: add Course model validation test"
git commit -m "feat: implement Course model"

# 7. Push and create PR
git push origin feature/story-1.1-create-course
```

---

## 📚 Documentation

- **Developer Guide**: [docs/developer/setup-guide.md](docs/developer/setup-guide.md)
- **TDD Guide**: [docs/tester/tdd-guide.md](docs/tester/tdd-guide.md)
- **Test Strategy**: [docs/tester/test-strategy.md](docs/tester/test-strategy.md)
- **Architecture**: [docs/developer/architecture-overview.md](docs/developer/architecture-overview.md)
- **API Docs**: [docs/developer/api-documentation.md](docs/developer/api-documentation.md)
- **Database Schema**: [docs/developer/database-schema.md](docs/developer/database-schema.md)

---

## 🎯 Sprint Progress

### ✅ Sprint 0: Foundation (Complete)
- [x] Project setup with Next.js
- [x] Testing infrastructure (Jest, Playwright)
- [x] Configuration files
- [x] Test helpers and utilities

### 🔄 Sprint 1: Authentication (In Progress)
- [ ] User model with validation
- [ ] Registration API
- [ ] Login with NextAuth
- [ ] Protected routes

### 📋 Sprint 2: Course Management (Upcoming)
- [ ] Course CRUD operations
- [ ] Lesson management
- [ ] Teacher dashboard

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB + Mongoose
- **Auth**: NextAuth.js
- **Testing**: Jest, React Testing Library, Playwright
- **Styling**: Tailwind CSS + shadcn/ui
- **AI**: OpenAI API (GPT-4, Whisper)

---

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run tests in watch mode |
| `npm run test:ci` | Run all tests with coverage |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript type checking |

---

## 🤝 Contributing

1. Follow TDD workflow (Red-Green-Refactor)
2. Write tests before implementation
3. Maintain 70%+ code coverage
4. Follow TypeScript strict mode
5. Use conventional commits

---

## 📄 License

Private - All Rights Reserved

---

## 👥 Team

- **PM/BA**: Product requirements and user stories
- **Designer**: UI/UX design and components
- **Developer**: Implementation and testing
- **QA**: Test strategy and quality assurance

---

**Current Phase**: Sprint 0 Complete ✓ | Sprint 1 Ready to Start

For questions or issues, refer to documentation in `docs/` directory.
