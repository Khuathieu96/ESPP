# Implementation Plan: English Speaking Practice Platform

**Version:** 1.0.0  
**Created:** January 15, 2026  
**Phase:** Development Kickoff

---

## 🎯 Executive Summary

This document outlines the complete implementation strategy for building the English Speaking Practice Platform. It covers:

- **What:** Development sequence from setup to production
- **How:** TDD approach with continuous integration
- **When:** 8-week timeline to MVP
- **Why:** Rationale for each decision

**Key Insight:** We're correcting a common mistake—writing all tests before code (waterfall) vs. test-driven development (TDD).

---

## 📋 Table of Contents

1. [Development Sequence](#development-sequence)
2. [TDD Approach](#tdd-approach)
3. [Week-by-Week Plan](#week-by-week-plan)
4. [Daily Workflow](#daily-workflow)
5. [Sprint Goals](#sprint-goals)
6. [Anti-Patterns to Avoid](#anti-patterns-to-avoid)
7. [Definition of Done](#definition-of-done)
8. [Tracking & Metrics](#tracking--metrics)
9. [Risk Management](#risk-management)

---

## 🔄 Development Sequence

### Your Original Plan (Needs Correction)

```
❌ WRONG APPROACH:
1. Create all Jira tickets
2. Write all unit tests
3. Implement all code
```

**Why This Fails:**

- Tests become outdated before implementation
- No feedback loop during development
- Big bang integration is high-risk
- Hard to debug when everything fails at once
- Team sits idle waiting for tests to be written

### ✅ Corrected Sequence

```
┌─────────────────────────────────────────────────────────────────┐
│                    IMPLEMENTATION SEQUENCE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  PHASE 0: Project Setup (Day 1-2)                    [2 days]  │
│  ├── Initialize repository & folder structure                   │
│  ├── Setup development environment                              │
│  ├── Configure CI/CD pipeline                                   │
│  └── Create Jira project & board                                │
│                                                                  │
│  PHASE 1: Sprint Planning (Day 3-4)                 [2 days]  │
│  ├── Create Epics in Jira (from user-stories.md)               │
│  ├── Create Stories with acceptance criteria                    │
│  ├── Break stories into technical tasks                         │
│  ├── Estimate & prioritize Sprint 1                             │
│  └── Define "Definition of Done"                                │
│                                                                  │
│  PHASE 2: Foundation First (Week 1)                 [1 week]  │
│  ├── Database models & schemas                                  │
│  ├── API route structure (empty endpoints)                      │
│  ├── Basic UI layout & navigation                               │
│  └── Unit tests for models & utilities                          │
│                                                                  │
│  PHASE 3: Feature Development (Week 2+)             [6 weeks] │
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

## 🔴🟢🔵 TDD Approach

### The Red-Green-Refactor Cycle

```
┌─────────────────────────────────────────────────────────────────┐
│                    TDD CYCLE (Per Feature)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│     ┌─────────┐                                                 │
│     │  🔴 RED  │ ◄── Write ONE failing test                     │
│     └────┬────┘     "Feature doesn't exist yet"                │
│          │                                                       │
│          ▼                                                       │
│     ┌─────────┐                                                 │
│     │ 🟢 GREEN │ ◄── Write MINIMUM code to pass                 │
│     └────┬────┘     "Just make it work"                        │
│          │                                                       │
│          ▼                                                       │
│     ┌──────────┐                                                │
│     │ 🔵 REFACTOR │ ◄── Clean up & improve                      │
│     └──────────┘     "Make it beautiful"                       │
│          │                                                       │
│          └──────► Repeat for next test                         │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Example: Answer Verification

**🔴 RED: Write failing test**

```typescript
// filepath: src/lib/__tests__/answer-verification.test.ts

describe('verifyAnswer', () => {
  it('should accept exact match', () => {
    const result = verifyAnswer('I am fine', 'I am fine');
    expect(result.isCorrect).toBe(true);
    expect(result.similarity).toBe(1.0);
  });
});

// Test FAILS: verifyAnswer doesn't exist yet ❌
```

**🟢 GREEN: Minimum code to pass**

```typescript
// filepath: src/lib/answer-verification.ts

export function verifyAnswer(expected: string, actual: string) {
  return {
    isCorrect: expected === actual,
    similarity: expected === actual ? 1.0 : 0.0
  };
}

// Test PASSES: Basic implementation ✅
```

**🔵 REFACTOR: Improve design**

```typescript
// filepath: src/lib/answer-verification.ts

export interface VerificationResult {
  isCorrect: boolean;
  similarity: number;
  feedback?: string;
}

export function verifyAnswer(
  expected: string,
  actual: string,
  options?: { threshold?: number }
): VerificationResult {
  const normalizedExpected = normalizeText(expected);
  const normalizedActual = normalizeText(actual);
  const similarity = calculateSimilarity(normalizedExpected, normalizedActual);
  const threshold = options?.threshold ?? 0.8;

  return {
    isCorrect: similarity >= threshold,
    similarity,
    feedback: similarity < threshold ? 'Try again' : 'Good job!'
  };
}

// Test STILL PASSES: Better design ✅
```

---

## ⏰ What to Test FIRST

These are **pure functions** with no dependencies. Safe to write tests before implementation:

### 1. ⭐ Answer Verification Algorithm (CRITICAL)

```typescript
// filepath: src/lib/__tests__/answer-verification.test.ts

describe('Answer Verification Algorithm', () => {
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
  });

  describe('calculateSimilarity', () => {
    it('should return 1.0 for exact match', () => {
      expect(calculateSimilarity('hello', 'hello')).toBe(1.0);
    });

    it('should return high score for minor typos', () => {
      expect(calculateSimilarity('hello', 'helo')).toBeGreaterThan(0.8);
    });

    it('should return low score for different strings', () => {
      expect(calculateSimilarity('hello', 'goodbye')).toBeLessThan(0.3);
    });
  });

  describe('verifyAnswer', () => {
    it('should accept exact match', () => {
      const result = verifyAnswer('I am fine', 'I am fine');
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

    it('should check required keywords', () => {
      const result = verifyAnswer(
        'I am doing great',
        'I am fine',
        { requiredKeywords: ['fine'] }
      );
      expect(result.isCorrect).toBe(true);
    });
  });
});
```

### 2. Access Code Generator

```typescript
// filepath: src/lib/__tests__/access-code.test.ts

describe('Access Code Generator', () => {
  it('should generate 8-character code', () => {
    const code = generateAccessCode();
    expect(code).toHaveLength(8);
    expect(code).toMatch(/^[A-Z0-9]{8}$/);
  });

  it('should generate unique codes', () => {
    const codes = new Set();
    for (let i = 0; i < 1000; i++) {
      codes.add(generateAccessCode());
    }
    expect(codes.size).toBe(1000); // All unique
  });

  it('should exclude ambiguous characters', () => {
    for (let i = 0; i < 100; i++) {
      const code = generateAccessCode();
      expect(code).not.toMatch(/[0O1Il]/); // No 0, O, 1, I, l
    }
  });
});
```

### 3. Input Validators

```typescript
// filepath: src/lib/__tests__/validators.test.ts

describe('Validators', () => {
  describe('validateCourseTitle', () => {
    it('should accept valid title', () => {
      expect(validateCourseTitle('English 101')).toEqual({ valid: true });
    });

    it('should reject empty title', () => {
      const result = validateCourseTitle('');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Title is required');
    });

    it('should reject title too long', () => {
      const longTitle = 'A'.repeat(201);
      const result = validateCourseTitle(longTitle);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('maximum 200 characters');
    });
  });

  describe('validateConversationTurn', () => {
    it('should accept valid bot turn', () => {
      const turn = {
        speaker: 'bot',
        text: 'Hello, how are you?',
        order: 1
      };
      expect(validateConversationTurn(turn)).toEqual({ valid: true });
    });

    it('should require expected answer for student turn', () => {
      const turn = {
        speaker: 'student',
        text: 'How are you?',
        order: 2
        // Missing expectedAnswer
      };
      const result = validateConversationTurn(turn);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('expectedAnswer is required');
    });
  });
});
```

---

## 📅 Week-by-Week Breakdown

### Week 0: Setup (Days 1-4)

| Day | Morning (9-12) | Afternoon (1-5) | Deliverable |
|-----|----------------|-----------------|-------------|
| **Mon** | Create Jira project<br>Run setup-jira.ts | Import stories CSV<br>Create Sprint 1 & 2 | 5 epics, 23 stories in Jira |
| **Tue** | `npx create-next-app`<br>Setup folder structure | Install dependencies<br>Configure tsconfig | Can run `npm run dev` |
| **Wed** | MongoDB Atlas setup<br>Create .env.local | Test DB connection<br>Create connection utility | Can connect to database |
| **Thu** | GitHub Actions workflow<br>Configure Jest | Write sample test<br>Verify CI/CD | Tests run on PR |

**Week 0 Success Criteria:**

- ✅ Jira board populated
- ✅ Development environment working
- ✅ CI/CD pipeline functional
- ✅ Team can start coding Monday

---

### Week 1: Foundation (Sprint 1 Part 1)

| Day | Stories | Focus | Test Coverage Target |
|-----|---------|-------|---------------------|
| **Mon** | [TECH-005] | Create Mongoose models<br>(User, Course, Lesson, Homework, Task) | 80% model coverage |
| **Tue** | [TECH-006] | Answer verification algorithm<br>Text normalization, similarity | 90% util coverage |
| **Wed** | [TECH-001] | API route structure<br>Middleware, error handling | N/A (structure only) |
| **Thu** | [1.1] Backend | POST/GET /api/courses<br>Course CRUD operations | 70% API coverage |
| **Fri** | [1.1] Frontend | Course form & list UI<br>Connect to API | Manual testing |

**Week 1 Deliverable:** Teacher can create and list courses

---

### Week 2: Core Features (Sprint 1 Part 2)

| Story | Days | Focus | Components |
|-------|------|-------|------------|
| **[1.2] Lesson Management** | Mon-Tue | CRUD for lessons<br>Lesson ordering | LessonForm, LessonList |
| **[1.3] Homework Assignment** | Wed | Link homework to lesson<br>Homework form | HomeworkForm |
| **[1.4] Task Creation** | Thu-Fri | Multi-task support<br>Task ordering | TaskList, TaskForm |

**Week 2 Deliverable:** Teacher can create course → add lessons → assign homework → create tasks

---

### Week 3: Script Builder (Sprint 2 Part 1)

| Story | Days | Focus | Components |
|-------|------|-------|------------|
| **[1.5] Script Builder** | Mon-Wed | Conversation turns<br>Bot/Student alternating<br>Answer rules | ScriptBuilder, TurnEditor, PreviewPanel |

**Week 3 Deliverable:** Teacher can build multi-turn conversation script with verification rules

---

### Week 4: Class & Distribution (Sprint 2 Part 2)

| Story | Days | Focus | Components |
|-------|------|-------|------------|
| **[2.1] Class Creation** | Mon | Create class, assign course | ClassForm |
| **[2.2] Lesson Unlocking** | Tue | Toggle lesson locks | LessonToggle |
| **[2.3] QR Code** | Wed | Generate & download QR | QRCodeGenerator |
| **[3.1-3.2] Student Access** | Thu-Fri | QR landing page<br>Lesson view | ClassLanding, LessonView |

**Week 4 Deliverable:** Teacher creates class → generates QR → student scans → sees lessons

---

### Week 5-6: Speaking Practice (Sprint 3)

| Story | Days | Focus | Components |
|-------|------|-------|------------|
| **[3.3] Mic Permission** | Mon | Request & handle mic | MicPermission |
| **[3.4] Conversation UI** | Tue-Wed | Chat interface<br>Bot/Student bubbles | ChatContainer, MessageBubble |
| **[3.5] Voice Recording** | Thu | Record & visualize | VoiceRecorder, Waveform |
| **[3.6] AI Verification** | Fri | STT + answer check | useSTT, useVerification |
| **[3.7] Completion** | Mon | Submit flow<br>Name collection | CompletionForm |
| **[3.8] Submission** | Tue | Save to database | SubmissionAPI |

**Week 5-6 Deliverable:** Complete student practice flow working end-to-end

---

### Week 7-8: Review & Polish (Sprint 4)

| Story | Days | Focus |
|-------|------|-------|
| **[5.1-5.3] Submission List** | Mon-Tue | View & filter submissions |
| **[5.4-5.5] Playback** | Wed | Audio player + transcript |
| **[5.6-5.7] Feedback** | Thu | Comments & marking reviewed |
| **Polish & Bug Fixes** | Fri | UI polish, edge cases |
| **E2E Testing** | Mon | Full flow testing |
| **UAT** | Tue-Thu | User acceptance testing |
| **MVP Release** | Fri | Deploy to production |

---

## 🔄 Daily Workflow

### Morning Routine (9:00 - 12:00)

```
┌─────────────────────────────────────────────────────────────────┐
│                    MORNING WORKFLOW                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  9:00  │ Daily Standup (15 min)                                 │
│        │ • What I did yesterday                                 │
│        │ • What I'm doing today                                 │
│        │ • Any blockers?                                        │
│        │                                                         │
│  9:15  │ Pick ONE Story                                         │
│        │ • Move from "To Do" → "In Progress"                   │
│        │ • Update Jira                                          │
│        │ • Create feature branch                                │
│        │                                                         │
│  9:30  │ 🔴 RED: Write Failing Test                            │
│        │ • Open *.test.ts file                                  │
│        │ • Write ONE test that fails                            │
│        │ • Run: npm test -- --watch                             │
│        │                                                         │
│  10:00 │ 🟢 GREEN: Make It Pass                                │
│        │ • Write minimum code to pass test                      │
│        │ • Don't optimize yet                                   │
│        │ • Test should now pass ✅                             │
│        │                                                         │
│  11:00 │ 🔵 REFACTOR: Clean Up                                 │
│        │ • Improve code quality                                 │
│        │ • Extract functions                                    │
│        │ • Add comments                                         │
│        │ • Tests still pass ✅                                 │
│        │                                                         │
│  12:00 │ Lunch Break                                            │
│        │                                                         │
└─────────────────────────────────────────────────────────────────┘
```

### Afternoon Routine (13:00 - 17:00)

```
┌─────────────────────────────────────────────────────────────────┐
│                    AFTERNOON WORKFLOW                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  13:00 │ Integration Testing (if backend)                       │
│        │ • Test API with database                               │
│        │ • Test error scenarios                                 │
│        │ • Test with Postman/Insomnia                           │
│        │                                                         │
│  14:00 │ Manual Testing (if frontend)                           │
│        │ • Test UI in browser                                   │
│        │ • Test on mobile viewport                              │
│        │ • Test user interactions                               │
│        │                                                         │
│  15:00 │ Code Review Prep                                       │
│        │ • Run linter: npm run lint                             │
│        │ • Run all tests: npm test                              │
│        │ • Check coverage: npm run test:coverage                │
│        │ • Write PR description                                 │
│        │                                                         │
│  15:30 │ Create Pull Request                                    │
│        │ • Push branch to GitHub                                │
│        │ • Create PR with template                              │
│        │ • Link to Jira story                                   │
│        │ • Request 1-2 reviewers                                │
│        │                                                         │
│  16:00 │ Code Review (for others' PRs)                          │
│        │ • Review 1-2 PRs from team                             │
│        │ • Check tests pass                                     │
│        │ • Suggest improvements                                 │
│        │ • Approve or request changes                           │
│        │                                                         │
│  16:30 │ Update Jira                                            │
│        │ • Move story to "In Review"                            │
│        │ • Add comment with PR link                             │
│        │ • Update time spent                                    │
│        │                                                         │
│  17:00 │ End of Day                                             │
│        │ • Push all changes                                     │
│        │ • Update tomorrow's plan                               │
│        │                                                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Sprint Goals

### Sprint 1: Teacher Course Creation (Weeks 1-2)

**Goal:** Teacher can create a complete course with multi-turn conversation scripts

**User Story for Demo:**

```
As Teacher Linh,
I want to create "English 101" course
With lesson "Greetings"
With homework "Practice Introductions"
With 3 tasks:
  1. Simple greeting
  2. Self-introduction
  3. Asking about someone
With conversation script:
  Bot: "Hello! How are you?"
  Student: [Expected: "I am fine" or similar]
  Bot: "What's your name?"
  Student: [Expected: name]
  Bot: "Nice to meet you!"
```

**Demo Script:**

1. Login as teacher
2. Click "Create Course"
3. Fill form: Title "English 101", Description "Beginner English"
4. Click "Add Lesson"
5. Fill form: Title "Greetings", Content "Learn basic greetings"
6. Click "Add Homework"
7. Fill form: Title "Practice Introductions"
8. Click "Add Task"
9. Fill form: Title "Simple Greeting"
10. Click "Build Script"
11. Add turn: Bot says "Hello! How are you?"
12. Add turn: Student responds, Expected answer "I am fine", Threshold 0.7
13. Add turn: Bot says "Great! Nice to meet you."
14. Save script
15. **Success:** Course is ready for students!

**Success Metrics:**

- ✅ All 9 stories completed
- ✅ Demo runs without errors
- ✅ 70%+ test coverage
- ✅ Deployed to staging
- ✅ PM approves demo

---

### Sprint 2: Student Practice Flow (Weeks 3-4)

**Goal:** Student can access via QR code, practice speaking, and submit recording

**User Story for Demo:**

```
As Student Minh,
I want to scan QR code with my phone
See "English 101" class
Click on "Greetings" lesson
Start homework
Grant microphone permission
Talk to AI bot
Complete conversation
Submit with my name
```

**Demo Script:**

1. Teacher generates QR code for class
2. Student scans QR with phone camera
3. Lands on class page showing "English 101"
4. Sees lesson "Greetings" (unlocked)
5. Clicks "Start Homework"
6. Browser asks for microphone permission → Allow
7. Sees chat interface with Bot saying "Hello! How are you?"
8. Student clicks record button
9. Student says "I am fine"
10. Bot responds "Great! What's your name?"
11. Student says "My name is Minh"
12. Bot responds "Nice to meet you, Minh!"
13. Shows completion screen
14. Student enters name "Minh Nguyen"
15. Clicks "Submit"
16. **Success:** Submission saved, thank you screen

**Success Metrics:**

- ✅ All 8 stories completed
- ✅ Works on Chrome + Safari (desktop & mobile)
- ✅ Microphone works reliably
- ✅ AI responses feel natural
- ✅ 5 test users complete flow successfully

---

## 🚫 Anti-Patterns to Avoid

| ❌ Anti-Pattern | Why It's Bad | ✅ Do This Instead |
|----------------|--------------|-------------------|
| **Code without tests** | No safety net, regressions inevitable | Write test first (TDD) |
| **Tests without assertions** | False confidence, tests pass but don't check anything | Every test must have `expect()` |
| **Big PRs (>500 lines)** | Hard to review, risky to merge, likely has bugs | Small PRs per story (<300 lines) |
| **Skipping code review** | Quality issues compound, knowledge silos | EVERY PR gets reviewed |
| **Working on multiple stories** | Context switching, nothing gets done | ONE story at a time until PR merged |
| **Merging broken tests** | Build is always red, team ignores failures | Fix tests before merging, or skip the test temporarily with a TODO |
| **No CI/CD** | "Works on my machine" syndrome | Tests run automatically on every PR |
| **Hardcoded secrets** | Security breach waiting to happen | Use .env files, never commit secrets |
| **No error handling** | App crashes in production | Handle errors gracefully, show user-friendly messages |
| **Console.log debugging** | Left in code, clutters console | Use debugger, remove before committing |

---

## ✅ Definition of Done

Before marking ANY story as "Done", it must pass this checklist:

### Code Quality

- [ ] **Feature implemented** per all acceptance criteria
- [ ] **TypeScript** - Zero type errors (`npm run type-check`)
- [ ] **ESLint** - Zero warnings (`npm run lint`)
- [ ] **Prettier** - Code formatted (`npm run format`)
- [ ] **No console.log** - All debug statements removed
- [ ] **Error handling** - All error cases handled gracefully

### Testing

- [ ] **Unit tests** - All new functions have tests
- [ ] **Integration tests** - API endpoints tested with database
- [ ] **Test coverage** - >70% for new code
- [ ] **Tests pass** - `npm test` passes 100%
- [ ] **No skipped tests** - No `test.skip` or `it.todo` without JIRA ticket

### Documentation

- [ ] **API documented** - If new endpoint, added to api-documentation.md
- [ ] **Complex logic commented** - Non-obvious code has comments
- [ ] **README updated** - If setup changed, update README
- [ ] **Type definitions** - Complex types exported and documented

### Code Review

- [ ] **PR created** - Pull request with description and screenshots
- [ ] **Reviewed** - At least 1 approval from team member
- [ ] **Comments addressed** - All review feedback resolved
- [ ] **CI passes** - GitHub Actions workflow green ✅

### Functionality

- [ ] **Works locally** - Tested on developer's machine
- [ ] **Works on staging** - Deployed and tested on Vercel preview
- [ ] **Desktop browser** - Tested in Chrome & Safari
- [ ] **Mobile browser** - Tested on actual phone or responsive mode
- [ ] **Vietnamese text** - All Vietnamese characters display correctly
- [ ] **No console errors** - Browser console clean (no red errors)

### Acceptance

- [ ] **Demo-able** - Can show working feature to PM
- [ ] **Acceptance criteria met** - PM confirms all ACs passed
- [ ] **No regressions** - Existing features still work

---

## 📊 Tracking & Metrics

### Daily Tracking

**Update every day:**

- Jira story status (To Do → In Progress → In Review → Done)
- Story points remaining (update estimate to completion)
- Blockers (flag immediately if stuck >4 hours)

### Weekly Tracking

**Update every Friday:**

| Metric | How to Calculate | Target |
|--------|------------------|--------|
| **Velocity** | Completed story points this week | 25-35 pts |
| **Burndown** | Remaining pts vs. days left | On track |
| **Test Coverage** | `npm run test:coverage` | >70% |
| **PR Merge Time** | Time from PR creation to merge | <24 hours |
| **Bug Count** | Open bugs in Jira | <5 |
| **Blockers** | Stories blocked >1 day | 0 |

### Sprint Metrics

**Calculate at sprint end:**

```
Velocity = Total completed story points
Completion Rate = Completed stories / Planned stories
Quality Score = 1 - (Bugs found / Stories completed)
```

**Example:**

```
Sprint 1 planned: 31 pts (9 stories)
Sprint 1 completed: 28 pts (8 stories)
Bugs found: 2

Velocity: 28 pts
Completion Rate: 8/9 = 89% ✅
Quality Score: 1 - (2/8) = 75% ⚠️ (needs improvement)
```

---

## ⚠️ Risk Management

### High-Risk Areas

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **Microphone not working** | High | Critical | Test on multiple browsers/devices early; fallback to text input |
| **Speech recognition accuracy** | Medium | High | Use Whisper API (high accuracy); provide "retry" option |
| **Answer matching too strict** | Medium | High | Extensive testing with real students; adjustable threshold |
| **Mobile browser compatibility** | Medium | Medium | Test on iOS Safari & Android Chrome from Week 1 |
| **Database query performance** | Low | Medium | Add indexes early; load test with sample data |
| **Third-party API failures** | Medium | High | Implement retries & fallbacks; show clear error messages |

### Mitigation Strategies

#### For Microphone Issues

```typescript
// Test microphone early in development
async function testMicrophone() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    return { success: true, stream };
  } catch (error) {
    if (error.name === 'NotAllowedError') {
      return { success: false, reason: 'Permission denied' };
    }
    if (error.name === 'NotFoundError') {
      return { success: false, reason: 'No microphone found' };
    }
    return { success: false, reason: 'Unknown error' };
  }
}
```

#### For Speech Recognition Accuracy

```typescript
// Use progressive enhancement
const speechServices = {
  primary: 'openai-whisper',    // Most accurate
  fallback: 'web-speech-api',   // Free but less accurate
  emergency: 'text-input'        // Always works
};
```

#### For Answer Matching

```typescript
// Make threshold configurable per task
interface VerificationOptions {
  threshold: number;          // 0.0 to 1.0
  requiredKeywords?: string[]; // Must include these words
  fuzzyMatch: boolean;        // Allow typos
  caseInsensitive: boolean;   // Ignore case
}
```

---

## 🆘 When Things Go Wrong

### Story Taking Too Long (>2x estimate)

**Symptoms:**

- Story in "In Progress" for 3+ days
- Developer says "almost done" repeatedly
- PR has >500 lines changed

**Actions:**

1. **Stop and assess:** Is scope too big?
2. **Split story:** Can we ship part of it?
3. **Pair program:** Get another developer to help (2 hours)
4. **Re-estimate:** Was original estimate too low?
5. **Escalate:** If still stuck, notify in standup

**Example:**

```
[1.5] Conversation Script Builder is taking 5 days (estimated 3)

Split into:
- [1.5a] Basic script editor (2 days) ← Ship this first
- [1.5b] Preview panel (1 day)
- [1.5c] Validation & error handling (1 day)
```

---

### Tests Failing

**Symptoms:**

- CI/CD pipeline red
- Tests pass locally but fail in GitHub Actions
- Flaky tests (sometimes pass, sometimes fail)

**Actions:**

1. **Don't skip tests:** Never merge with failing tests
2. **Reproduce locally:** Run exact same command as CI
3. **Check environment:** Are environment variables set?
4. **Isolate failure:** Which specific test is failing?
5. **Debug:** Add console.log, use debugger
6. **Ask for help:** Share error in team chat

**Common causes:**

```typescript
// ❌ Test depends on external state
it('should get user', async () => {
  const user = await User.findById('123'); // What if user doesn't exist?
  expect(user.name).toBe('John');
});

// ✅ Test creates its own data
it('should get user', async () => {
  const user = await User.create({ name: 'John' });
  const found = await User.findById(user.id);
  expect(found.name).toBe('John');
});
```

---

### Behind Schedule

**Symptoms:**

- Sprint burndown not trending toward zero
- 3+ days before sprint end, >40% points remaining
- Multiple stories still "To Do"

**Actions:**

1. **Triage:** Which stories are must-have vs. nice-to-have?
2. **Cut scope:** Move nice-to-haves to next sprint
3. **Add capacity:** Can someone help? Pair programming?
4. **Extend sprint:** Last resort—adds 2-3 days
5. **Retrospective:** What went wrong? How to improve?

**Example Sprint 1 Adjustment:**

```
Day 7 of 10-day sprint:
- Completed: 15 pts (48%)
- Remaining: 16 pts (52%)
- Trend: Will finish ~25 pts (not 31)

ACTION:
- Move [1.4] Task Creation (5 pts) to Sprint 2
- Move [1.5] Script Builder (8 pts) to Sprint 2
- Focus on finishing [1.1-1.3] (18 pts)
- New sprint goal: Teacher can create course with homework
```

---

## 📈 Continuous Improvement

### After Each Sprint

**Retrospective Questions:**

1. What went well?
2. What could be improved?
3. What will we commit to doing differently next sprint?

**Action Items Format:**

```
KEEP DOING:
- ✅ Daily standups were focused and under 15 min
- ✅ Code reviews happened within 24 hours

STOP DOING:
- ❌ Working on multiple stories at once
- ❌ Skipping manual testing before PR

START DOING:
- ➕ Pair programming for complex features
- ➕ Mid-sprint check-in on Thursday
```

---

## 🎓 Learning Resources

### For Developers

- **Next.js 14:** <https://nextjs.org/docs>
- **TypeScript:** <https://www.typescriptlang.org/docs/>
- **Jest Testing:** <https://jestjs.io/docs/getting-started>
- **TDD:** "Test Driven Development: By Example" by Kent Beck

### For Team

- **Scrum Guide:** <https://scrumguides.org/>
- **User Stories:** "User Story Mapping" by Jeff Patton
- **Clean Code:** "Clean Code" by Robert C. Martin

---

## 📞 Support Contacts

| Need | Contact | Response Time |
|------|---------|---------------|
| Jira issues | PM (you) | Same day |
| Technical blockers | Tech Lead | <4 hours |
| Design questions | Designer | Same day |
| Testing questions | QA Lead | Same day |
| Urgent production issue | Everyone in group chat | <1 hour |

---

## 🎉 Definition of Success

### Sprint Success

- ✅ All planned stories completed OR
- ✅ Sprint goal achieved (even if some stories moved)
- ✅ Demo successful (stakeholders approve)
- ✅ Zero critical bugs
- ✅ Code deployed to staging

### Project Success (MVP)

- ✅ All 5 epics completed
- ✅ Teacher can create full course with scripts
- ✅ Students can practice speaking via QR code
- ✅ AI conversation works reliably (>80% accuracy)
- ✅ Teachers can review all submissions
- ✅ 80%+ test coverage
- ✅ Deployed to production
- ✅ 5 pilot teachers use it successfully
- ✅ 50+ students complete practice sessions

---

**Remember:** This is a marathon, not a sprint. Sustainable pace, quality over speed, team collaboration over individual heroics.

**Good luck!** 🚀

---

**Last Updated:** January 15, 2026  
**Next Review:** After Sprint 1 completion
