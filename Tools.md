# Tools Guide: From Current Setup to Big-Tech-Style Workflow

## Overview

This guide maps your current tools to industry-standard big-tech equivalents and shows how to integrate AI/Copilot into each workflow area.

---

## 1. Product Manager (PM)

### Your Current Tools

- **Word**: Notes, specs, documentation
- **PowerPoint**: MMI, reports, retrospectives, kickoffs, blueprints
- **Excel**: WBS, task logs, reports

### Big-Tech-Style Toolset

#### Core "Source of Truth" Tools

**Confluence / Notion / Google Docs**

- Specs (PRD)
- Decision records
- Meeting notes
- Long-lived documentation

**Jira / Linear / Azure Boards / GitHub Issues**

- Backlog management (epics, stories, tasks)
- Sprint planning and tracking

#### Collaboration & Alignment

**Figma / FigJam / Miro**

- Product discovery workshops
- User flows and journey maps
- Visualizing roadmaps and release plans

**Slides Tools (Google Slides / PowerPoint / Keynote)**

- Kickoff decks
- Stakeholder updates
- High-level roadmaps

#### Data & Metrics

**Looker / Mode / Tableau / Amplitude / Mixpanel**

- Product analytics dashboards
- Experiment results (A/B testing)

### How This Maps for You

| Current Tool | Big-Tech Equivalent |
|-------------|-------------------|
| Word | Google Docs / Notion / Confluence |
| PowerPoint | Google Slides + Figma/FigJam for visuals |
| Excel (WBS/logs) | Jira / Linear + lightweight spreadsheets |

### Where Copilot/AI Fits In

**Help draft:**

- PRDs, kick-off docs, retrospectives

**Summarize:**

- Meeting notes, issue threads, user feedback

**Generate:**

- User stories from a product vision
- Risk lists, acceptance criteria

---

## 2. Business Analyst / UX / Product Designer

### Your Current Tools

- **Word**: Documents, requirements
- **PowerPoint**: Use-case diagrams, wireframe pastes, drafts

### Big-Tech-Style Toolset

#### Core Design & Analysis Tools

**Figma** _(Industry Standard)_

- Wireframes, mocks, prototypes
- Design systems, component libraries

**FigJam / Miro**

- Use-case diagrams, flow charts, mind maps
- Workshops, event storming

#### Documentation & Requirements

**Confluence / Notion / Google Docs**

- Detailed requirement specs
- UX research summaries
- Links to Figma prototypes

#### Tracking & Alignment

**Jira / Linear** (with custom fields)

- Link user stories and dev tickets directly to designs/specs

### How This Maps for You

| Current Tool | Big-Tech Equivalent |
|-------------|-------------------|
| Word (requirements) | Confluence / Docs / Notion |
| PowerPoint (wireframes) | Figma + FigJam |

**Use Figma for:**

- Real wireframes
- Clickable prototypes

**Use FigJam/Miro for:**

- Flows and diagrams

### Where Copilot/AI Fits In

**Convert:**

- Raw notes → polished use cases / user stories

**Transform:**

- Diagrams and bullet points → structured requirements

**Generate:**

- Edge cases and alternate flows based on a primary flow

**Explain:**

- "Given this flow, what are missing error/edge cases?"

---

## 3. Developer

### Your Current Tools

- **VS Code** (editor)
- **Frameworks**: React, Node, Next.js, GraphQL, MongoDB, MUI
- **Git/GitHub**

### Big-Tech-Style Toolset

#### Coding

**VS Code / JetBrains** (IntelliJ/WebStorm) + **GitHub Copilot**

- ESLint / Prettier / TypeScript

**Local Dev Tooling:**

- Docker / Docker Compose
- Local DB instances
- Node version manager (nvm / fnm)

#### Source Control & Collaboration

**GitHub / GitLab / Bitbucket**

- PRs with templates
- Protected branches
- Code owners for reviews

#### APIs & Backend

**Postman / Insomnia / Hoppscotch**

- Testing GraphQL/REST APIs
- GraphQL Playground / Apollo Studio (for GraphQL)

#### Build & CI

**GitHub Actions / CircleCI / GitLab CI / Jenkins**

- Build, test, lint pipelines
- Preview environments for PRs

### How This Maps for You

| Current Tool | Enhancement |
|-------------|------------|
| VS Code | VS Code + Copilot (full-time use) |
| React/Node/Next | Add: ESLint + Prettier + TypeScript |
| Git | Add: GitHub Actions for CI |
| Manual API testing | Add: Postman/Insomnia |

### Where Copilot/AI Fits In

**Everyday:**

- Pair-programming in VS Code
- Quick refactors, boilerplate, test generation

**PRs:**

- Summaries, review suggestions, potential bug detection

**Architecture:**

- "Propose a clean structure for this module/service."

---

## 4. QA / Tester

### Your Current Tools

- Mostly manual testing
- **Excel**: Test cases + tracking
- **PowerPoint**: Reporting

### Big-Tech-Style Toolset

#### Test Management

**TestRail / Zephyr / Xray / Azure Test Plans**

- Centralized test case repository
- Link test cases to requirements & defects
- Execution cycles per release/sprint

**Jira / Linear** (with test-related issue types)

- Bug tracking
- Link bugs → stories → test cases

#### Automation

**UI Tests:**

- Playwright / Cypress / Selenium

**API Tests:**

- Postman Collections + Newman
- Jest/pytest-based integration tests

**CI Integration:**

- Tests run automatically on PRs & merges

#### Test Reporting

- Built-in reports in TestRail/Zephyr
- Dashboards in Jira/Confluence / BI tools

### How This Maps for You

| Current Approach | Big-Tech Equivalent |
|-----------------|-------------------|
| Excel-based test cases | TestRail/Zephyr/Xray (or Jira with structure) |
| Manual-only | Manual + targeted automation |

**Start with:**

- Playwright/Cypress for critical flows
- Basic API test suites

### Where Copilot/AI Fits In

**Generate:**

- Test cases from user stories or Figma flows
- Test data sets, edge-case scenarios

**Help write:**

- Automation scripts (Playwright, Cypress, Jest)

**Analyze:**

- Bug patterns → suggest missing test coverage

**Summarize:**

- Test run results, regression risks

---

## 5. Cross-Role Tools – Common in Big Tech

These tools are used by almost everyone:

### Communication

- **Slack / Microsoft Teams**: Daily communication, channels per team/project
- **Zoom / Google Meet / MS Teams**: Standups, refinements, retros, sprint reviews

### Collaboration

- **Figma / Miro / FigJam**: Cross-functional workshops (PM, BA, Dev, QA)

### Source Control

- **GitHub / GitLab / Bitbucket**: Single source of truth for code

### Documentation

- **Confluence / Notion**: Single source of truth for docs

---

## 6. Practical Mapping: Complete Tool Comparison

| Role | Your Current Tool | Big-Tech Equivalent | Add Copilot/AI Usage |
|------|------------------|-------------------|---------------------|
| **PM** | Word (notes/docs) | Confluence / Google Docs / Notion | Draft PRDs, vision, retros, meeting summaries |
| **PM** | PowerPoint (MMI, reports) | Google Slides / PowerPoint + Figma diagrams | Generate slide outlines, bullets, risk lists |
| **PM** | Excel (WBS, task logs) | Jira / Linear / Azure Boards | Generate stories/tasks from epics, write acceptance criteria |
| **BA** | Word (requirements) | Confluence / Docs / Notion | Turn flows → use cases, refine requirements |
| **BA** | PowerPoint (wireframes, flows) | Figma / FigJam / Miro | Convert textual flows → structured diagrams & edge cases |
| **Tester** | Excel (test cases) | TestRail / Zephyr / Jira test issues | Generate/expand test cases from stories & bugs |
| **Tester** | Manual only | Manual + Playwright/Cypress/Jest | Generate automation scripts, test data |
| **Dev** | VS Code | VS Code + Copilot / JetBrains + Copilot | Pair programming, refactors, tests, docstrings |
| **Dev** | Stack-specific tools only | + GitHub Actions, Postman, Docker, ESLint, TS | Help write workflows, configs, API calls, scripts |

---

## 7. How to Simulate This as One Person on Your Side Project

Since you're playing all roles (PM, BA, Dev, QA), you can:

### Pick One Tool Per Area (to keep it manageable)

| Area | Tool Choice |
|------|------------|
| **PM/BA docs** | Notion or Google Docs |
| **Task tracking** | GitHub Issues or Jira (free) |
| **Design** | Figma |
| **Dev** | VS Code + Copilot + GitHub Actions |
| **QA** | Jira issues + TestRail trial or structured `tests/` folder |

### Add Copilot/AI Where Big Tech Would

- ✅ While writing docs (PRD, requirements)
- ✅ While designing APIs/architecture
- ✅ While coding & reviewing PRs
- ✅ While designing tests and automation

### Organize Your Workflow Like a Big Team

1. **Requirements** → in Docs
2. **Backlog & sprints** → in Jira/GitHub Issues
3. **Designs** → in Figma
4. **Implementation** → in GitHub PRs
5. **Tests** → automated in CI
   