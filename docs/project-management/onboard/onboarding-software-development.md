# Software Development Training Guide

**Project:** English Speaking Practice Platform  
**Audience:** New Team Members  
**Last Updated:** January 15, 2026

---

## 🎯 Welcome to Software Development!

This guide will help you understand modern software development practices used in this project. No prior experience required!

---

## 📚 Table of Contents

1. [What is Software Development?](#what-is-software-development)
2. [Software Development Lifecycle (SDLC)](#software-development-lifecycle-sdlc)
3. [Agile & Scrum Framework](#agile--scrum-framework)
4. [Our Development Process](#our-development-process)
5. [Key Concepts & Terms](#key-concepts--terms)
6. [Development Workflow](#development-workflow)
7. [Quality Assurance](#quality-assurance)
8. [Tools We Use](#tools-we-use)
9. [Best Practices](#best-practices)
10. [Your First Week](#your-first-week)

---

## 🤔 What is Software Development?

### The Big Picture

Software development is the process of creating applications that solve real-world problems. Think of it like building a house:

```
Building a House              →    Building Software
─────────────────                  ─────────────────
1. Blueprint (Design)         →    Requirements & Design
2. Foundation (Structure)     →    Database & Architecture
3. Walls & Rooms (Features)   →    Features & Functions
4. Electrical & Plumbing      →    Backend APIs & Logic
5. Paint & Decor (UI)         →    User Interface
6. Inspection (Testing)       →    Quality Assurance
7. Move In (Deployment)       →    Production Release
```

### Our Project: English Speaking Practice Platform

We're building a web application where:
- **Teachers** create courses and conversation scripts
- **Students** practice speaking English with AI assistance
- **AI** evaluates pronunciation and provides feedback

---

## 🔄 Software Development Lifecycle (SDLC)

### The 7 Phases

#### 1. **Requirements Gathering**
**What:** Understanding what users need

**Example from our project:**
- Teachers need to create courses
- Students need to practice speaking
- System needs to evaluate pronunciation

**Documents:**
- [requirements.md](../PM+BA/requirements.md)
- [user-stories.md](../PM+BA/user-stories.md)

---

#### 2. **Design**
**What:** Planning how the system will work

**Example from our project:**
- Database structure (how to store courses, users, scores)
- User interface mockups (what screens look like)
- System architecture (how components connect)

**Documents:**
- [architecture-overview.md](../developer/architecture-overview.md)
- [database-schema.md](../developer/database-schema.md)

---

#### 3. **Implementation (Coding)**
**What:** Writing the actual code

**Example from our project:**
```javascript
// Creating a new course
async function createCourse(teacherId, courseData) {
  // Validate input
  // Save to database
  // Return course ID
}
```

---

#### 4. **Testing**
**What:** Verifying the code works correctly

**Types of Testing:**

| Type | What it Tests | Example |
|------|---------------|---------|
| **Unit Test** | Individual functions | Test `createCourse()` function |
| **Integration Test** | Multiple components | Test course creation + database |
| **End-to-End Test** | Complete user flow | Test teacher creating a full course |
| **Manual Test** | Human verification | Actually use the app |

**Documents:**
- [test-strategy.md](../tester/test-strategy.md)
- [test-cases.md](../tester/test-cases.md)

---

#### 5. **Deployment**
**What:** Making the application available to users

**Example from our project:**
- Upload code to production server
- Set up domain name (e.g., app.englishpractice.com)
- Configure database and security

---

#### 6. **Maintenance**
**What:** Fixing bugs and adding features after release

**Example:**
- User reports: "I can't upload audio files"
- Fix the bug and release update

---

#### 7. **Documentation**
**What:** Writing guides so others can understand and use the system

**You're reading one right now!** 📖

---

## 🏃 Agile & Scrum Framework

### What is Agile?

**Traditional (Waterfall):**
```
Requirements → Design → Code → Test → Deploy
[6 months later... hope it's what users wanted!]
```

**Agile:**
```
Sprint 1: Mini feature → Test → Deploy → Feedback
Sprint 2: Mini feature → Test → Deploy → Feedback
Sprint 3: Mini feature → Test → Deploy → Feedback
[Users see progress every 2 weeks!]
```

### What is Scrum?

Scrum is a specific Agile framework with:

#### **Roles**

| Role | Responsibility | In Our Project |
|------|----------------|----------------|
| **Product Owner** | Decides what to build | Project Manager |
| **Scrum Master** | Removes roadblocks | Tech Lead |
| **Development Team** | Builds the software | You! |

#### **Events (Ceremonies)**

| Event | Frequency | Duration | Purpose |
|-------|-----------|----------|---------|
| **Sprint Planning** | Start of sprint | 2 hours | Decide what to build |
| **Daily Standup** | Every day | 15 min | Share progress & blockers |
| **Sprint Review** | End of sprint | 1 hour | Demo completed work |
| **Sprint Retrospective** | End of sprint | 1 hour | Improve process |

#### **Artifacts**

| Artifact | What It Is | Example |
|----------|------------|---------|
| **Product Backlog** | All features to build | List of 100+ stories |
| **Sprint Backlog** | Features for current sprint | 10 stories for Sprint 1 |
| **Increment** | Working software | Completed course creation |

---

## 🔧 Our Development Process

### The TDD (Test-Driven Development) Cycle

We use **TDD**, which means: **Write Test First → Then Write Code**

#### The Red-Green-Refactor Cycle

```
┌─────────────────────────────────────────────────────────┐
│                   TDD CYCLE                             │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  1. RED: Write a failing test                           │
│     ├── Think about what the function should do         │
│     ├── Write test before code exists                   │
│     └── Test fails (red) because no code yet            │
│                                                          │
│  2. GREEN: Write minimal code to pass test              │
│     ├── Write just enough code                          │
│     ├── Don't worry about perfect code                  │
│     └── Test passes (green)                             │
│                                                          │
│  3. REFACTOR: Improve the code                          │
│     ├── Clean up the code                               │
│     ├── Make it readable                                │
│     └── Tests still pass                                │
│                                                          │
│  4. REPEAT: Next feature                                │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

#### Example: Creating a Course

**Step 1: Write Test (RED)**
```javascript
// Test file: course.test.js
test('should create a course with valid data', () => {
  const course = createCourse({
    title: 'Beginner English',
    teacherId: '123'
  });
  
  expect(course.id).toBeDefined();
  expect(course.title).toBe('Beginner English');
});
// Test FAILS - createCourse doesn't exist yet
```

**Step 2: Write Code (GREEN)**
```javascript
// Code file: course.js
function createCourse(data) {
  return {
    id: generateId(),
    title: data.title,
    teacherId: data.teacherId
  };
}
// Test PASSES
```

**Step 3: Refactor (CLEAN)**
```javascript
// Improved version
function createCourse(data) {
  validateCourseData(data); // Added validation
  
  return {
    id: generateId(),
    title: data.title,
    teacherId: data.teacherId,
    createdAt: new Date()
  };
}
// Test still PASSES
```

### Why TDD?

| Benefit | Explanation |
|---------|-------------|
| ✅ **Fewer Bugs** | Tests catch issues early |
| ✅ **Better Design** | Forces you to think before coding |
| ✅ **Documentation** | Tests show how to use the code |
| ✅ **Confidence** | Safe to refactor without breaking |
| ✅ **Faster Development** | Less debugging time |

---

## 📖 Key Concepts & Terms

### Development Terms

| Term | Definition | Example |
|------|------------|---------|
| **Repository (Repo)** | Storage for all project code | GitHub repository |
| **Commit** | Saving changes with a message | "Add course creation feature" |
| **Branch** | Separate version of code | `feature/course-creation` |
| **Merge** | Combining branches | Merge feature into main |
| **Pull Request (PR)** | Request to review and merge code | "Please review my course feature" |
| **Code Review** | Team checks code quality | Another developer reviews your PR |

### Agile Terms

| Term | Definition | Example |
|------|------------|---------|
| **Sprint** | 2-week development period | Sprint 1: Jan 20 - Feb 3 |
| **Story** | User feature requirement | "As a teacher, I can create courses" |
| **Epic** | Group of related stories | "Course Management" epic |
| **Story Points** | Effort estimate | 5 points = medium complexity |
| **Velocity** | Stories completed per sprint | Team completes 30 points/sprint |
| **Backlog** | List of work to do | 50 stories in backlog |
| **Burndown Chart** | Visual progress tracker | Shows work remaining |

### Testing Terms

| Term | Definition | Example |
|------|------------|---------|
| **Test Case** | Specific scenario to test | "Test creating course with empty title" |
| **Assertion** | Expected result verification | `expect(result).toBe(true)` |
| **Mock** | Fake version for testing | Mock database connection |
| **Coverage** | % of code tested | 85% code coverage |
| **Regression** | Old bugs reappearing | Feature broke after update |

---

## 🔄 Development Workflow

### Daily Workflow

```
┌─────────────────────────────────────────────────────────┐
│              TYPICAL DEVELOPER DAY                      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  9:00 AM  - Daily Standup (15 min)                     │
│             • What I did yesterday                       │
│             • What I'll do today                         │
│             • Any blockers                               │
│                                                          │
│  9:15 AM  - Check Jira for assigned stories            │
│             • Move story to "In Progress"                │
│             • Read acceptance criteria                   │
│                                                          │
│  9:30 AM  - Start TDD cycle                             │
│             • Write test                                 │
│             • Write code                                 │
│             • Refactor                                   │
│             • Commit changes                             │
│                                                          │
│  12:00 PM - Lunch break                                 │
│                                                          │
│  1:00 PM  - Continue development                        │
│             • More TDD cycles                            │
│             • Ask questions when blocked                 │
│                                                          │
│  3:00 PM  - Code review                                 │
│             • Review teammate's PR                       │
│             • Address feedback on your PR                │
│                                                          │
│  4:00 PM  - Update Jira                                 │
│             • Log time spent                             │
│             • Add comments                               │
│             • Move completed stories to "Done"           │
│                                                          │
│  5:00 PM  - End of day                                  │
│             • Push code to repository                    │
│             • Prepare for tomorrow                       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Story Workflow

```
TO DO
  ↓
  • Claim story in Jira
  • Read requirements
  • Ask questions
  ↓
IN PROGRESS
  ↓
  • Create feature branch
  • Write tests (TDD)
  • Write code
  • Test locally
  ↓
CODE REVIEW
  ↓
  • Create Pull Request
  • Team reviews code
  • Address feedback
  • Get approval
  ↓
DONE
  ↓
  • Merge to main branch
  • Story automatically deployed
  • Update Jira status
```

---

## 🎯 Quality Assurance

### Definition of Done (DoD)

Before marking a story as "Done", verify:

- [ ] **Code Complete**
  - All acceptance criteria met
  - No commented-out code
  - Follows code style guide

- [ ] **Tests Pass**
  - Unit tests written and passing
  - Integration tests passing
  - Manual testing completed

- [ ] **Code Review**
  - PR created and reviewed
  - Feedback addressed
  - Approved by at least 1 developer

- [ ] **Documentation**
  - Code comments added
  - README updated if needed
  - API docs updated

- [ ] **No Regressions**
  - Existing features still work
  - No new bugs introduced

### Code Quality Standards

#### Good Code Example ✅
```javascript
/**
 * Creates a new course with validation
 * @param {Object} data - Course data
 * @param {string} data.title - Course title (required)
 * @param {string} data.teacherId - Teacher ID (required)
 * @returns {Object} Created course
 */
async function createCourse(data) {
  // Validate required fields
  if (!data.title || !data.teacherId) {
    throw new Error('Title and teacherId are required');
  }
  
  // Create course
  const course = {
    id: generateId(),
    title: data.title,
    teacherId: data.teacherId,
    createdAt: new Date()
  };
  
  // Save to database
  await db.courses.insert(course);
  
  return course;
}
```

#### Bad Code Example ❌
```javascript
// No documentation
// Single-letter variables
// No error handling
function c(d) {
  var x = {i: getId(), t: d.t, ti: d.ti};
  db.c.insert(x);
  return x;
}
```

---

## 🛠️ Tools We Use

### Development Tools

| Tool | Purpose | Used For |
|------|---------|----------|
| **Git** | Version control | Track code changes |
| **GitHub** | Code hosting | Store and share code |
| **VS Code** | Code editor | Write code |
| **Node.js** | Runtime environment | Run JavaScript |
| **npm** | Package manager | Install libraries |

### Project Management Tools

| Tool | Purpose | Used For |
|------|---------|----------|
| **Jira** | Task tracking | Manage stories and sprints |
| **Confluence** | Documentation | Project wiki (optional) |
| **Slack/Teams** | Communication | Team discussions |

### Testing Tools

| Tool | Purpose | Used For |
|------|---------|----------|
| **Jest** | Testing framework | Write and run tests |
| **Playwright** | E2E testing | Test user flows |
| **Postman** | API testing | Test backend APIs |

---

## ✨ Best Practices

### Communication

| Do ✅ | Don't ❌ |
|-------|----------|
| Ask questions early | Struggle alone for hours |
| Update Jira daily | Let stories become stale |
| Attend daily standup | Skip meetings without notice |
| Share blockers immediately | Wait until it's urgent |
| Document decisions | Rely on memory |

### Code

| Do ✅ | Don't ❌ |
|-------|----------|
| Write tests first (TDD) | Write all code then test |
| Commit often with clear messages | Giant commits with "fix stuff" |
| Follow naming conventions | Use cryptic abbreviations |
| Keep functions small | Write 500-line functions |
| Review others' code | Approve without reading |

### Time Management

| Do ✅ | Don't ❌ |
|-------|----------|
| Break tasks into 2-4 hour chunks | Try to finish 3-day tasks in one sitting |
| Take breaks every 90 minutes | Code for 8 hours straight |
| Ask for help after 30 min stuck | Waste entire day on one issue |
| Update estimates if blocked | Miss deadlines silently |

---

## 🚀 Your First Week

### Day 1: Environment Setup

**Morning**
- [ ] Get access to Jira, GitHub, Slack
- [ ] Clone project repository
- [ ] Install development tools
- [ ] Run project locally
- [ ] Read README and setup guide

**Afternoon**
- [ ] Read this document
- [ ] Read [jira-training.md](jira-training.md)
- [ ] Read [implementation-plan.md](implementation-plan.md)
- [ ] Introduce yourself to team

### Day 2-3: Learning

**Tasks**
- [ ] Shadow senior developer
- [ ] Watch them complete a story (TDD process)
- [ ] Ask questions about code structure
- [ ] Review existing code
- [ ] Read documentation

### Day 4-5: First Task

**Tasks**
- [ ] Pick a simple "good first issue" story
- [ ] Write your first test
- [ ] Implement the feature
- [ ] Create Pull Request
- [ ] Address code review feedback
- [ ] Celebrate your first contribution! 🎉

---

## 📚 Learning Resources

### Essential Reading

1. **Project Documentation**
   - [implementation-plan.md](implementation-plan.md) - Development strategy
   - [architecture-overview.md](../developer/architecture-overview.md) - System design
   - [user-stories.md](../PM+BA/user-stories.md) - What we're building

2. **External Resources**
   - [Agile Manifesto](https://agilemanifesto.org/) - Agile principles
   - [Scrum Guide](https://scrumguides.org/) - Official Scrum guide
   - [Test-Driven Development by Example](https://www.amazon.com/Test-Driven-Development-Kent-Beck/dp/0321146530) - TDD book

### Glossary

**API (Application Programming Interface):** Way for software to communicate  
**Backend:** Server-side code (database, business logic)  
**Frontend:** Client-side code (what users see)  
**CI/CD:** Continuous Integration/Continuous Deployment  
**MVP:** Minimum Viable Product  
**CRUD:** Create, Read, Update, Delete operations  
**Schema:** Database structure definition  

---

## 🆘 Getting Help

### When You're Stuck

1. **Try for 15 minutes**
   - Read documentation
   - Search error messages online
   - Check similar code in project

2. **Ask teammate (30 min)**
   - Share your screen
   - Explain what you tried
   - Pair program if needed

3. **Ask team lead (if still stuck)**
   - Prepare clear description
   - Include error messages
   - Show what you've tried

### Good Question Format

```
Hi team! I'm stuck on story ESPP-25 (course creation).

**Problem:** Getting error "Cannot read property 'id' of undefined"

**What I tried:**
1. Added console.log to check data
2. Verified database connection
3. Checked similar code in other files

**Question:** Should the course ID be generated before or after validation?

**Relevant code:**
[paste code snippet]
```

---

## 🎓 Next Steps

1. ✅ **Finish this document**
2. ➡️ **Read [jira-training.md](jira-training.md)** - Learn Jira basics
3. ➡️ **Complete environment setup** - Get tools installed
4. ➡️ **Shadow a developer** - Watch the process
5. ➡️ **Pick your first story** - Start contributing!

---

## 📝 Checklist: Am I Ready?

After reading this document, you should be able to answer:

- [ ] What is the Software Development Lifecycle?
- [ ] What is Agile/Scrum?
- [ ] What is TDD and why do we use it?
- [ ] What is a Sprint?
- [ ] What is a User Story?
- [ ] What is the Definition of Done?
- [ ] What is a Pull Request?
- [ ] What happens in a daily standup?
- [ ] What tools do we use?
- [ ] Where do I find my assigned tasks?

**If you can answer these, you're ready to start! 🚀**

---

## 💬 Feedback

Found this guide helpful? Have suggestions?  
Let the team know so we can improve it!

**Welcome to the team! Let's build something amazing together! 🌟**
