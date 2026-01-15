# High-Level Roadmap: Building with GitHub Copilot & 6 Toolkits

## Overview

We'll walk through **8 phases** of development. In each phase I'll show:

- 🎯 **Goal**
- 👤 **Your actions** (human)
- 🤖 **How to use the 6 toolkits:**
  1. Awesome Agents
  2. Awesome Prompts
  3. Awesome Instructions
  4. Awesome Skills
  5. Awesome Collections
  6. Chat Modes / Configs

---

## The 8 Phases

1. [Vision & Product Definition](#1-vision--product-definition)
2. [Requirements & System Design](#2-requirements--system-design)
3. [Architecture & Tech Design](#3-architecture--tech-design)
4. [Implementation (Feature-by-Feature)](#4-implementation-feature-by-feature)
5. [Testing & Quality](#5-testing--quality)
6. [Documentation & Knowledge](#6-documentation--knowledge)
7. [Release & Operations](#7-release--operations)
8. [Iteration & Continuous Improvement](#8-iteration--continuous-improvement)

---

## 1. Vision & Product Definition

### 🎯 Goal

Turn your idea:
> "English app + speaking learner + AI bot + scripted conversations"

Into:
- Problem statement
- User personas
- Key features (MVP vs later)

### 👤 Your Actions

1. Create a repo (or use an existing one)
2. Add a `/docs` folder with:
   - `product-vision.md`
   - `personas.md`
   - `mvp-scope.md`

### 🤖 Use the 6 Toolkits

#### 6️⃣ Chat Modes – "Product Strategist / PM mode"

Activate a Product/PM mode.

**Prompt:**
```
Use the Product Strategist mode from our Awesome Collections/modes. I want to define an English-speaking learning web app with an AI bot and scripted conversations. Help me:

1. Write a concise product vision
2. Define 3 primary user personas
3. Propose an MVP feature set and 2 future versions.
```

#### 2️⃣ Awesome Prompts – for product docs

Use a "Product Vision / PRD prompt" if available:

```
Using the Product PRD prompt, generate a product vision and problem statement for my English-speaking learning app. Focus on: learners who want speaking practice, AI-driven conversation partner, and reusable conversation scripts for different levels.
```

Then one for MVP vs future roadmap:

```
Using the Roadmap Planning prompt, split the feature ideas into: MVP (3–4 features), v2 (3–4 features), and v3 (longer term). Include risks and assumptions.
```

#### 5️⃣ Awesome Collections – "Product Definition Collection"

If there's a Product / Discovery Collection, use it:

```
Activate the Product Discovery Collection. Walk me through:

1. Clarifying target users
2. Defining key user journeys
3. Writing a 1-page product spec for the MVP.
```

#### 1️⃣ 4️⃣ 3️⃣ Awesome Agents / Skills / Instructions

Mostly not yet used heavily here, but:
- If there's a **"UX Writer"** or **"Product Spec Agent"**, call it to polish `product-vision.md`
- If there's a **"Requirements-writing Skill"**, use it to format your spec in a consistent template

---

## 2. Requirements & System Design

### 🎯 Goal

Produce:
- User flows (login, choose lesson, practice speaking, feedback)
- Functional & non-functional requirements
- High-level system diagram (frontend, backend, DB, AI services)

### 👤 Your Actions

In `/docs`, add:
- `requirements.md`
- `user-flows.md`
- `system-context.md`

Sketch flows (even in text form) and rough system components.

### 🤖 Use the 6 Toolkits

#### 6️⃣ Chat Modes – "System Architect / Tech Lead mode"

Switch to an Architect mode:

```
Use the System Architect mode. Based on this product vision (pasted), help me define:

1. System context diagram
2. Major components (Next.js frontend, GraphQL API, MongoDB, AI integration layer)
3. External dependencies (auth provider, speech-to-text, LLM).
```

#### 2️⃣ Awesome Prompts – Requirements & Diagrams

**Use a "Requirements prompt":**
```
Using the Requirements prompt, convert this product vision into structured functional requirements and non-functional requirements (performance, latency, scalability, security) for an MVP web app.
```

**Use a "Diagram prompt"** (if present) to get textual C4-style diagrams:
```
Using the System Diagram prompt, produce a C4-style description (Context and Container levels) for this system with Next.js frontend, Node/GraphQL backend, MongoDB, and AI provider integration.
```

#### 4️⃣ Awesome Skills – Design skills

If there is a **"System Design Skill"**:
```
Use the System Design Skill. Here are my requirements. Propose an architecture with tradeoffs, and call out capacity assumptions and scaling path.
```

#### 5️⃣ Awesome Collections – "Architecture / Design Collection"

Activate a Design Collection (if exists):

```
Activate the Architecture/Design Collection. Help me sequence:

1. Define API boundaries for the app
2. Identify data models (User, Lesson, Script, Session, Attempt)
3. Highlight potential scalability bottlenecks.
```

#### 1️⃣ 3️⃣ Awesome Agents / Instructions

- If you have a **"Data Modeling Agent"**, use it to design MongoDB collections
- Instructions will become important in the next phase when you design code structure

---

## 3. Architecture & Tech Design

### 🎯 Goal

Produce:
- Folder/module structure for Next.js app
- GraphQL schema v1
- MongoDB models
- API contracts for core flows

### 👤 Your Actions

Add:
- `architecture.md`
- `api-design.graphql` (or `schema.graphql`)
- `data-models.md`

Draft initial schema and models.

### 🤖 Use the 6 Toolkits

#### 3️⃣ Awesome Instructions – Coding/architecture standards

Find instructions for:
- `backend/src/**/*.ts` (services, resolvers)
- `frontend/src/components/**/*.tsx`
- `graphql/schema/**/*.graphql`

**Ask Copilot:**
```
Summarize the Awesome Instructions that apply to Next.js pages, React components, and GraphQL schema files in this repo.
```

**Then, when designing:**
```
Following the Awesome Instructions for GraphQL schemas and backend services, propose an initial GraphQL schema for: User, Lesson, ConversationScript, Session, SessionTurn. Include mutations for starting a session, sending user speech text, and receiving AI replies + feedback.
```

#### 2️⃣ Awesome Prompts – API & Data Model prompts

**API Design prompt:**
```
Using the API Design prompt, refine this initial GraphQL schema for the speaking app to:

1. Be consistent in naming
2. Include pagination where needed
3. Support future multi-language expansion.
```

**Data Modeling prompt:**
```
Using the MongoDB Data Modeling prompt, design collections and indexes for users, lessons, scripts, and speaking attempts. Optimize for querying by user, date, and lesson level.
```

#### 4️⃣ Awesome Skills – Specific design skills

If you have skills like:
- `graphql-api-design`
- `mongodb-schema-optimization`

**Call them:**
```
Use the graphql-api-design Skill. Given my product requirements, propose:

1. Schema
2. Resolvers layout
3. Error patterns
4. Versioning strategy.
```

#### 6️⃣ Chat Modes – "Critic / Reviewer mode"

After drafting `architecture.md` and `schema.graphql`, ask:

```
Use the Architecture Reviewer mode. Critique this architecture and schema. Identify risks, complexity hotspots, and missing pieces (e.g., auth, rate limiting, monitoring). Be strict.
```

#### 1️⃣ 5️⃣ Awesome Agents / Collections

If there's an **"API Architect Agent"** or **"Backend Collection"**, use it to refine the backend-focused docs and enforce patterns (layering, dependency rules).

---

## 4. Implementation (Feature-by-Feature)

### 🎯 Goal

Deliver an MVP in iterative slices:
1. Auth + basic layout
2. Lesson browser
3. Conversation session with AI
4. Basic progress tracking

### 👤 Your Actions

1. Create GitHub issues for major features (Backlog)
2. Plan Sprint 1 (e.g., 1–2 weeks)
3. For each ticket: branch → code → PR

### 🤖 Use the 6 Toolkits — Per Feature

#### 5️⃣ Awesome Collections – "Sprint / Implementation Collection"

Activate a "Feature Implementation" or "Sprint Execution" Collection:

```
Activate the Sprint Execution Collection. For this sprint, I want to implement:

1. Basic auth + onboarding
2. Lesson list page
3. Starting a conversation session (without speech yet).

Help me break these into tasks, and for each task suggest prompts and agents to use.
```

This gives you a big-tech-style breakdown.

#### 1️⃣ Awesome Agents – specialized for coding

For each coding task, pick the right agent:

**Frontend UI Agent:**
```
Use the Frontend UI agent. Implement a Next.js page pages/lessons/index.tsx that lists lessons from the GraphQL API using MUI components. Follow our frontend instructions.
```

**Backend Agent:**
```
Use the Backend Service agent. Implement the GraphQL resolvers for lessons query using MongoDB, following our backend service and error-handling instructions.
```

**Integration Agent (AI / LLM):**
```
Use the AI Integration agent. Implement a server-side function generateConversationTurn that sends user text and context to the LLM provider and returns AI messages + simple CEFR-level feedback. Use our existing HTTP client and config patterns.
```

#### 3️⃣ Awesome Instructions – enforce standards in every file

Before coding, remind Copilot:

```
When working on this file, strictly follow the Awesome Instructions for <FILE_PATTERN>: TypeScript style, error handling, logging, GraphQL resolver patterns, and React component conventions.
```

**Examples:**

On a service file:
```
Follow backend-service instructions: use dependency injection, no direct DB access in resolvers, handle errors with AppError pattern.
```

On a component:
```
Follow React UI instructions: functional components, hooks for data, no business logic in UI, use MUI theme.
```

#### 2️⃣ Awesome Prompts – task-specific templates

For each task, you use a Prompt recipe:

**"Implement feature from user story" prompt:**
```
Using the 'Implement Feature from Story' prompt, here is the user story:

As a learner, I want to see a list of available conversation lessons with titles, levels, and estimated time, so I can pick one quickly.

Existing code: [links or pasted snippets].
Generate the changes needed in frontend, backend schema, and resolvers, step by step. Then we'll integrate manually.
```

**"Refactor + add tests" prompt:**
```
Using the Refactor with Tests prompt, refactor this conversation session handler to improve readability and then generate unit tests for edge cases (empty input, API errors, long text).
```

#### 6️⃣ Chat Modes – "Pair Programmer" mode

Work with Copilot in Pair Programmer mode. Ask it to:
- Suggest code
- Explain tradeoffs
- Ask you clarifying questions

**Example:**
```
Use Pair Programmer mode. We are implementing the conversation session page. I'll paste current code; you:

1. Suggest UI improvements
2. Propose better state management for conversation turns
3. Identify potential performance issues.
```

#### 4️⃣ Awesome Skills – specialized domain tasks

Use skills when tasks are non-trivial:

**State management skill:**
```
Use the Frontend State Management Skill to design state structure and hooks for a conversation session with multiple turns, pending messages, and error states.
```

**AI prompt design skill:**
```
Use the Prompt Engineering Skill to design a robust system prompt for the AI bot that keeps conversation level appropriate, gives feedback, and avoids unsafe content.
```

---

## 5. Testing & Quality

### 🎯 Goal

Have:
- Unit tests for core logic
- Integration tests for key flows (GraphQL + Mongo)
- Maybe E2E tests (basic user path)

### 👤 Your Actions

1. Choose your tools: Jest / Vitest for unit tests, Playwright/Cypress for E2E
2. Create `/tests` structure
3. Aim for risk-based coverage instead of 100% blindly

### 🤖 Use the 6 Toolkits

#### 5️⃣ Awesome Collections – "Testing Collection"

Activate a Testing Collection:

```
Activate the Testing Collection. For this project, define:

1. Test strategy (unit vs integration vs E2E)
2. Priority areas (conversation AI logic, progress tracking, auth)
3. A checklist for each PR to ensure correct test coverage.
```

#### 1️⃣ Awesome Agents – testing agents

**Use a Test Writer Agent:**

For each module:
```
Use the Testing agent. Generate Jest unit tests for conversationService.ts, focusing on:

1. Success with valid AI response
2. Timeouts and API errors
3. Invalid user input.

Follow our testing instructions.
```

**Use a Test Reviewer Agent on PRs:**
```
Review this PR as a testing-focused reviewer. Are tests sufficient and meaningful? Suggest additional cases.
```

#### 2️⃣ Awesome Prompts – test prompts

Use prompts like:
- "Generate unit tests for function/class"
- "Propose E2E scenario set"

**Example:**
```
Using the Test Generation prompt, create E2E scenarios for:

1. User registers and completes first lesson
2. User starts a conversation but loses network mid-way
3. User repeatedly uses the same lesson; check that history is stored.
```

#### 3️⃣ Awesome Instructions – testing standards

Follow Testing Instructions:
- Naming
- Structure (AAA pattern)
- Mocking patterns

```
When generating tests for *.spec.ts, follow the Awesome Instructions for tests: AAA pattern, minimal mocking, high-value assertions, avoid over-specifying implementation details.
```

#### 4️⃣ Awesome Skills – coverage & quality

If you have skills like:

**test-gap-analysis:**
```
Use the Test Gap Analysis skill: Here are current test files and coverage summary. Identify high-risk untested areas in the AI conversation flow and suggest test additions.
```

- **property-based-testing** (if present) for complex logic (e.g., text scoring)

#### 6️⃣ Chat Modes

Use **"Strict QA Reviewer" mode** for final checks on critical modules.

---

## 6. Documentation & Knowledge

### 🎯 Goal

Maintain up-to-date:
- README / high-level overview
- Architecture doc
- API docs
- "How to work on this project" doc

### 👤 Your Actions

Keep `/docs` updated:
- `README.md`
- `architecture.md`
- `api-reference.md`
- `contributing.md`

### 🤖 Use the 6 Toolkits

#### 1️⃣ Awesome Agents – Documentation Agent

For each major feature:

```
Use the Documentation agent. Based on this module and its tests, write:

1. A high-level explanation
2. A usage example
3. Notes on edge cases.

Output in Markdown for docs/api/conversation.md.
```

#### 2️⃣ Awesome Prompts – doc prompts

Use "Generate docs from code" prompt:

```
Using the Code-to-Docs prompt, generate technical documentation for the Conversation Session feature from these files: [list].
```

#### 3️⃣ Awesome Instructions – doc style guides

Follow instructions for:
- `docs/**/*.md` – style, headings, tone

**Prompt:**
```
Follow the Awesome Instructions for documentation. Rewrite this README to be beginner-friendly but precise, with clear sections for Setup, Architecture, Development Workflow, and Testing.
```

#### 4️⃣ Awesome Skills – knowledge organization

If you have a **"Docs structuring skill"**, use it to design a docs tree that can scale.

#### 5️⃣ Awesome Collections – Onboarding Collection

Create or use an Onboarding Collection:

```
Activate the Onboarding Collection and generate an onboarding guide for a new engineer joining this project: what to read first, how to run it locally, and first starter tasks.
```

#### 6️⃣ Chat Modes – "Teacher / Mentor mode"

Use Mentor mode to help you learn your own system deeper:

```
Use Mentor mode. Explain the architecture doc back to me and quiz me with 5 questions about tradeoffs we made.
```

---

## 7. Release & Operations

### 🎯 Goal

- Automated tests on PRs
- Deployment pipeline (e.g., Vercel/Netlify + backend hosting)
- Basic logging & monitoring

### 👤 Your Actions

1. Create CI config(s) (`.github/workflows/*.yml`)
2. Wire up deployment (Vercel for Next.js, maybe Render/Fly.io/Heroku for backend)
3. Add application logging & simple error monitoring

### 🤖 Use the 6 Toolkits

#### 4️⃣ Awesome Skills – DevOps/CI Skills

**Use a CI Setup Skill:**
```
Use the CI/CD Skill to design GitHub Actions workflows for:

1. Running tests on PR
2. Building frontend & backend
3. Deploying to staging on merge to develop and to production on main.
```

**If you have Monitoring/Logging Skills:**
```
Use the Observability Skill to propose logging patterns and minimal monitoring setup for backend errors and AI provider failures.
```

#### 2️⃣ Awesome Prompts – pipeline prompts

Use prompts like:
- "Generate GitHub Actions workflow for Node/Next.js project with tests and build."

**Example:**
```
Using the CI Workflow prompt, generate a GitHub Actions workflow that installs dependencies with pnpm, runs unit tests, and builds both frontend and backend.
```

#### 3️⃣ Awesome Instructions

If there are Ops/CI Instructions, ensure consistency (e.g., environment naming, secrets handling).

#### 1️⃣ 5️⃣ 6️⃣ Awesome Agents / Collections / Chat Modes

Use a **DevOps Agent** or **Ops Collection** for:
- Reviewing pipeline configs
- Suggesting safety checks (e.g., manual approvals for prod)

Use **Risk-averse / Reliability Reviewer mode** to review any infra change.

---

## 8. Iteration & Continuous Improvement

### 🎯 Goal

- Regularly refine product
- Use data & feedback
- Improve code quality & developer experience

### 👤 Your Actions

1. Maintain a backlog of improvements (issues)
2. Run "sprint retrospectives," even solo

### 🤖 Use the 6 Toolkits

#### 5️⃣ Awesome Collections – Retrospective / Continuous Improvement

Use a Retro Collection:

```
Activate the Retrospective Collection. Analyze the last N PRs and test failures. Suggest:

1. Process improvements
2. Coding standard updates
3. New Skills or Instructions we should add.
```

#### 1️⃣ Awesome Agents – Analytics / Metrics Agents

If you track metrics (usage, errors), use an **Analysis Agent** to interpret them and suggest product or tech changes.

#### 2️⃣ Awesome Prompts – refactor & cleanup

Use prompts for:
- "Tech debt cleanup"
- "Refactoring roadmap"

**Example:**
```
Using the Tech Debt prompt, scan the architecture and current code modules and suggest a prioritized list of refactors for the next sprint.
```

#### 3️⃣ 4️⃣ Awesome Instructions / Skills

**Update Instructions** as you learn:
- Add new rules when you see repeated bugs
- Build new Skills when a certain workflow becomes frequent

#### 6️⃣ Chat Modes

Use **Planner mode** at the start of each sprint to:
- Define goals
- Pick tickets
- Decide which toolkits/agents you'll rely on

---

**End of Roadmap**
