# Implementation Plan: English Speaking Practice Platform

**Version:** 1.0.0  
**Created:** January 15, 2026  
**Phase:** Development Kickoff

---

## 🔄 Corrected Sequence

Your original plan:
1. ❌ Create tickets → 2. ❌ Write unit tests → 3. ❌ Implement code

**Recommended plan:**

```
┌─────────────────────────────────────────────────────────────────┐
│                    IMPLEMENTATION SEQUENCE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  PHASE 0: Project Setup (Day 1-2)                               │
│  ├── Initialize repository & folder structure                   │
│  ├── Setup development environment                              │
│  ├── Configure CI/CD pipeline                                   │
│  └── Create Jira project & board                                │
│                                                                  │
│  PHASE 1: Sprint Planning (Day 3-4)                             │
│  ├── Create Epics in Jira (from user-stories.md)               │
│  ├── Create Stories with acceptance criteria                    │
│  ├── Break stories into technical tasks                         │
│  ├── Estimate & prioritize Sprint 1                             │
│  └── Define "Definition of Done"                                │
│                                                                  │
│  PHASE 2: Foundation First (Week 1)                             │
│  ├── Database models & schemas                                  │
│  ├── API route structure (empty endpoints)                      │
│  ├── Basic UI layout & navigation                               │
│  └── Unit tests for models & utilities                          │
│                                                                  │
│  PHASE 3: Feature Development (Week 2+)                         │
│  ├── For each story:                                            │
│  │   ├── 1. Write failing tests first (TDD)                    │
│  │   ├── 2. Implement minimum code to pass                     │
│  │   ├── 3. Refactor & clean up                                │
│  │   └── 4. Integration test & PR review                       │
│  └── Repeat per story                                           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📌 Step 1: Jira Setup Guide

### 1.1 Create Project Structure

```
PROJECT: English Speaking Platform (ESP)

EPICS (from your user-stories.md):
├── ESP-EPIC-1: Course & Content Management
├── ESP-EPIC-2: Class Management & Distribution  
├── ESP-EPIC-3: Student Practice Experience ⭐ (Critical Path)
├── ESP-EPIC-4: AI-Powered Conversation Engine
└── ESP-EPIC-5: Submission Review & Feedback
```

### 1.2 Story Template for Jira

For each story, use this template:

```
TITLE: [1.1] Course Creation

DESCRIPTION:
As a Teacher (Linh),
I want to create a new course with title and description,
So that I can organize my teaching content.

ACCEPTANCE CRITERIA:
- [ ] Can create course with title (required)
- [ ] Can create course with description (optional)
- [ ] Course linked to teacher account
- [ ] Can view list of my courses
- [ ] Can edit course details
- [ ] Can delete course (with confirmation)

LINKS:
- User Flow: docs/PM+BA/user-flows/1.1-course-creation.md
- Design: docs/designer/1.1-course-creation-design.md
- API: docs/developer/api-documentation.md#courses
- Test Cases: docs/tester/test-cases.md#TC-1.1

STORY POINTS: 5
PRIORITY: P0 - Critical
SPRINT: Sprint 1
```

### 1.3 Sprint 1 Recommended Scope

```
┌─────────────────────────────────────────────────────────────────┐
│                    SPRINT 1 (2 weeks)                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🎯 GOAL: Teacher can create course with conversation script    │
│                                                                  │
│  STORIES:                                                        │
│  ├── [1.1] Course Creation .................. 5 pts            │
│  ├── [1.2] Lesson Management ................ 5 pts            │
│  ├── [1.3] Homework Assignment .............. 3 pts            │
│  ├── [1.4] Task Creation .................... 5 pts            │
│  ├── [1.5] Conversation Script Builder ...... 8 pts ⭐         │
│  └── [TECH] Project Setup & CI/CD ........... 5 pts            │
│                                                                  │
│  TOTAL: 31 story points                                         │
│  VELOCITY TARGET: 25-35 pts/sprint                              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📌 Step 2: Test-First Approach (Corrected)

### ⚠️ Don't Write ALL Tests First

Writing all unit tests before any code is **not TDD** - it's waterfall testing.

### ✅ Correct TDD Cycle (Per Feature)

```
┌─────────────────────────────────────────────────────────────────┐
│                    TDD CYCLE (Red-Green-Refactor)               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│     ┌─────────┐                                                 │
│     │  RED    │ ◄── Write ONE failing test                     │
│     └────┬────┘                                                 │
│          │                                                       │
│          ▼                                                       │
│     ┌─────────┐                                                 │
│     │  GREEN  │ ◄── Write MINIMUM code to pass                 │
│     └────┬────┘                                                 │
│          │                                                       │
│          ▼                                                       │
│     ┌──────────┐                                                │
│     │ REFACTOR │ ◄── Clean up, then repeat                     │
│     └──────────┘                                                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 2.1 What to Test FIRST (Foundation)

Before features, test your **core utilities**:

```typescript
// These are safe to write tests for BEFORE implementation
// because they are pure functions with no dependencies

// 1. Answer verification algorithm (CRITICAL)
// 2. Access code generator
// 3. Input validators
// 4. Data transformers
```

### 2.2 Example: Start with Answer Verification

```typescript
// filepath: src/lib/__tests__/answer-verification.test.ts
import { verifyAnswer, normalizeText, calculateSimilarity } from '../answer-verification';

describe('Answer Verification Algorithm', () => {
  
  // RED: Write this test FIRST
  describe('normalizeText', () => {
    it('should convert to lowercase', () => {
      expect(normalizeText('Hello World')).toBe('hello world');
    });

    it('should trim whitespace', () => {
      expect(normalizeText('  hello  ')).toBe('hello');
    });

    it('should remove punctuation', () => {
      expect(normalizeText('Hello, world!')).toBe('hello world');
    });

    it('should handle empty string', () => {
      expect(normalizeText('')).toBe('');
    });
  });

  // GREEN: Then implement the function
  // REFACTOR: Clean up

  describe('calculateSimilarity', () => {
    it('should return 1.0 for exact match', () => {
      expect(calculateSimilarity('hello', 'hello')).toBe(1.0);
    });

    it('should return 0 for completely different strings', () => {
      expect(calculateSimilarity('hello', 'xyz')).toBeLessThan(0.3);
    });

    it('should handle minor typos with high similarity', () => {
      expect(calculateSimilarity('hello', 'helo')).toBeGreaterThan(0.8);
    });
  });

  describe('verifyAnswer', () => {
    it('should accept exact match', () => {
      const result = verifyAnswer('I am fine', 'I am fine');
      expect(result.isCorrect).toBe(true);
      expect(result.similarity).toBe(1.0);
    });

    it('should accept with different casing', () => {
      const result = verifyAnswer('I AM FINE', 'i am fine');
      expect(result.isCorrect).toBe(true);
    });

    it('should accept close match above threshold', () => {
      const result = verifyAnswer('I am fine', 'Im fine', { threshold: 0.7 });
      expect(result.isCorrect).toBe(true);
    });

    it('should reject below threshold', () => {
      const result = verifyAnswer('I am fine', 'goodbye', { threshold: 0.7 });
      expect(result.isCorrect).toBe(false);
    });

    it('should check for required keywords', () => {
      const result = verifyAnswer(
        'I am doing great today',
        'I am fine thank you',
        { requiredKeywords: ['fine', 'thank'] }
      );
      expect(result.isCorrect).toBe(false);
      expect(result.missingKeywords).toContain('fine');
    });
  });
});
```

---

## 📌 Step 3: Implementation Order

### 3.1 Day 1-2: Project Setup

```bash
# 1. Initialize Next.js project
npx create-next-app@latest english-speaking-app --typescript --tailwind --eslint --app

# 2. Install dependencies
cd english-speaking-app
npm install mongoose @auth/mongodb-adapter next-auth
npm install -D jest @testing-library/react @testing-library/jest-dom
npm install -D @types/jest ts-jest

# 3. Setup folder structure (from your code-structure.md)
mkdir -p src/{app,components,lib,hooks,types,styles}
mkdir -p src/app/{api,\(auth\),\(teacher\),\(student\)}
mkdir -p src/components/{ui,forms,layout,features}
mkdir -p src/lib/{db,utils,validators}

# 4. Copy environment template
cp docs/developer/setup-guide.md .env.example
```

### 3.2 Day 3-4: Foundation Code + Tests

```
ORDER OF IMPLEMENTATION:

1. Database Connection (src/lib/db/connection.ts)
   └── Test: Can connect to MongoDB

2. Models (src/lib/db/models/)
   ├── User.ts + User.test.ts
   ├── Course.ts + Course.test.ts
   ├── Lesson.ts + Lesson.test.ts
   └── ...

3. Core Utilities (src/lib/utils/)
   ├── answer-verification.ts + test ⭐
   ├── access-code.ts + test
   └── validators.ts + test

4. API Routes (src/app/api/)
   └── Start with health check endpoint
```

### 3.3 Week 1-2: Feature Implementation

```
FOR EACH STORY:

┌─────────────────────────────────────────────────────────────────┐
│  STORY: [1.1] Course Creation                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  DAY 1: Backend                                                  │
│  ├── Write API tests (RED)                                      │
│  ├── Implement Course model                                     │
│  ├── Implement POST /api/courses                                │
│  ├── Implement GET /api/courses                                 │
│  └── Tests pass (GREEN)                                         │
│                                                                  │
│  DAY 2: Frontend                                                 │
│  ├── Create CourseForm component                                │
│  ├── Create CourseList component                                │
│  ├── Connect to API                                             │
│  └── Manual test in browser                                     │
│                                                                  │
│  DAY 3: Polish                                                   │
│  ├── Add validation & error handling                            │
│  ├── Add loading states                                         │
│  ├── Write component tests                                      │
│  └── Code review & merge                                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📌 Definition of Done (DoD)

Before marking any story as "Done":

```
DEFINITION OF DONE CHECKLIST:

□ Code
  ├── [ ] Feature implemented per acceptance criteria
  ├── [ ] TypeScript - no type errors
  ├── [ ] ESLint - no warnings
  └── [ ] Code reviewed by peer

□ Tests
  ├── [ ] Unit tests written and passing
  ├── [ ] Integration tests for API endpoints
  ├── [ ] Coverage > 70% for new code
  └── [ ] No regression in existing tests

□ Documentation
  ├── [ ] API documented (if new endpoint)
  ├── [ ] Complex logic has comments
  └── [ ] README updated if needed

□ Quality
  ├── [ ] Works on Chrome + Safari
  ├── [ ] Mobile responsive
  ├── [ ] Vietnamese text displays correctly
  └── [ ] No console errors
```

---

## 📌 Your Immediate Action Items

### This Week:

| Day | Task | Output |
|-----|------|--------|
| Day 1 | Setup Jira project | 5 Epics created |
| Day 1 | Create Sprint 1 stories | 6 stories with ACs |
| Day 2 | Initialize codebase | GitHub repo + CI |
| Day 2 | Setup dev environment | Can run `npm run dev` |
| Day 3 | Write foundation tests | answer-verification tests |
| Day 3 | Implement utilities | Core utils passing tests |
| Day 4 | Database models | Models + model tests |
| Day 5 | First API endpoint | POST /api/courses works |

### Jira Tickets to Create TODAY:

```
TECHNICAL SETUP TICKETS:

1. [TECH-001] Initialize Next.js 14 project with TypeScript
   - Acceptance: Can run npm run dev, see welcome page
   - Points: 2

2. [TECH-002] Setup MongoDB Atlas connection
   - Acceptance: Can connect from local dev
   - Points: 2

3. [TECH-003] Configure Jest & Testing Library
   - Acceptance: npm run test works, sample test passes
   - Points: 1

4. [TECH-004] Setup GitHub Actions CI/CD
   - Acceptance: Tests run on PR, deploy on merge
   - Points: 3

5. [TECH-005] Create database models (User, Course, Lesson)
   - Acceptance: Models match schema doc, tests pass
   - Points: 5

6. [TECH-006] Implement answer verification algorithm
   - Acceptance: All test cases from test-strategy pass
   - Points: 5
```

---

## ⚠️ Common Mistakes to Avoid

| Mistake | Why It's Bad | Do This Instead |
|---------|--------------|-----------------|
| Writing ALL tests first | Tests become outdated before code | Write tests per feature, TDD cycle |
| Big bang integration | Hard to debug, risky | Integrate incrementally |
| Skipping code review | Quality issues compound | Every PR gets review |
| No CI/CD | "Works on my machine" | Setup GitHub Actions Day 1 |
| Perfect first version | Never ship | MVP first, iterate |

---

## 🎯 Success Metrics for Week 1

```
END OF WEEK 1 CHECKLIST:

□ Jira
  ├── [ ] Project created with 5 epics
  ├── [ ] Sprint 1 planned with 6 stories
  └── [ ] Backlog groomed for Sprint 2

□ Codebase
  ├── [ ] Repository initialized
  ├── [ ] Folder structure matches code-structure.md
  ├── [ ] CI/CD pipeline working
  └── [ ] Can deploy to Vercel (empty app)

□ Foundation
  ├── [ ] MongoDB connected
  ├── [ ] 3+ models created with tests
  ├── [ ] Answer verification algorithm done
  └── [ ] Test coverage > 60% for utils

□ First Feature
  ├── [ ] POST /api/courses working
  ├── [ ] GET /api/courses working
  └── [ ] Basic course form in UI
```