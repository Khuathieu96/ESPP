# Project Management Documentation

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Last Updated:** January 15, 2026

---

## 📁 Folder Contents

This folder contains all project management materials for planning, tracking, and executing the English Speaking Platform project.

### Documents

| File | Purpose | Audience |
|------|---------|----------|
| `onboarding-software-development.md` | ⭐ Training guide for software development basics | New team members |
| `jira-training.md` | ⭐ Complete Jira training from beginner to proficient | New team members |
| `implementation-plan.md` | Overall development phases and sequence | PM, Tech Lead, Team |
| `jira-setup-guide.md` | Complete guide to setting up Jira | PM, Scrum Master |
| `jira-import-stories.csv` | CSV file with all stories for import | PM |
| `STORY-POINTS-GUIDE.md` | Guide for estimating story complexity | Entire team |

### Scripts

| File | Purpose |
|------|---------|
| `../../scripts/setup-jira.ts` | Automated Jira epic creation |

---

## 🚀 Quick Start Guide

### New to the Team? (Start Here! 👋)

**Complete these in order:**

1. **Day 1:** Read `onboarding-software-development.md`
   - Understand software development lifecycle
   - Learn Agile/Scrum framework
   - Understand TDD approach

2. **Day 1-2:** Read `jira-training.md`
   - Learn Jira basics
   - Practice navigating the board
   - Complete hands-on exercises

3. **Day 2:** Environment setup
   - Follow setup guide in `/docs/developer/setup-guide.md`
   - Get access to tools (Jira, GitHub, Slack)
   - Clone repository and run locally

4. **Day 3+:** Start contributing
   - Shadow senior developer
   - Claim your first story
   - Attend daily standup

### New to the Project?

1. **Read:** `implementation-plan.md` - Understand the development approach
2. **Setup:** `jira-setup-guide.md` - Get Jira configured
3. **Plan:** Check current sprint in Jira board

### Starting Sprint 1?

1. **Review:** Sprint 1 goals in Jira backlog
2. **Check:** Definition of Done before claiming stories
3. **Estimate:** Use `STORY-POINTS-GUIDE.md` for estimates

---

## 📊 Project Status

**Current Phase:** Setup & Sprint Planning  
**Next Milestone:** Sprint 1 Kickoff (Week 1)  
**Team Velocity:** TBD (will establish after Sprint 1)

---

## 🔄 Workflow Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    PROJECT WORKFLOW                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. JIRA SETUP                                                   │
│     └── Run scripts/setup-jira.ts                               │
│     └── Import jira-import-stories.csv                          │
│     └── Create Sprint 1 & 2                                     │
│                                                                  │
│  2. SPRINT PLANNING                                              │
│     └── Review sprint-planning.md                               │
│     └── Assign stories to team                                  │
│     └── Set sprint dates                                        │
│                                                                  │
│  3. DEVELOPMENT                                                  │
│     └── Follow implementation-plan.md                           │
│     └── TDD: Write test → Code → Refactor                      │
│     └── Code review on every PR                                 │
│                                                                  │
│  4. QUALITY CHECK                                                │
│     └── Verify definition-of-done.md                            │
│     └── Run all tests (npm test)                                │
│     └── Manual QA testing                                       │
│                                                                  │
│  5. SPRINT REVIEW                                                │
│     └── Demo completed stories                                  │
│     └── Collect feedback                                        │
│     └── Plan next sprint                                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📋 Document Dependencies

```
implementation-plan.md
    ↓ references
user-stories.md (../PM+BA/)
    ↓ breaks into
jira-import-stories.csv
    ↓ imported to
Jira Board
    ↓ organized into
sprint-planning.md
    ↓ executed with
definition-of-done.md
```

---

## 🎯 Current Sprint Status

### Sprint 1 (Weeks 1-2)

**Goal:** Teacher can create course with conversation script

**Stories:** 9 stories, 31 story points

**Status:**
- [ ] Sprint created in Jira
- [ ] Stories imported
- [ ] Team assigned
- [ ] Sprint started

**Burndown:** TBD after sprint starts

---

## 📊 Metrics & KPIs

### Velocity (Story Points per Sprint)

| Sprint | Planned | Completed | Velocity |
|--------|---------|-----------|----------|
| Sprint 1 | 31 pts | TBD | TBD |
| Sprint 2 | 29 pts | TBD | TBD |

**Target Velocity:** 25-35 pts/sprint

### Quality Metrics

| Metric | Target | Current |
|--------|--------|---------|
| Test Coverage | >70% | TBD |
| Code Review Time | <24h | TBD |
| Bug Escape Rate | <5% | TBD |
| Sprint Completion | >80% | TBD |

---

## 🔗 Related Documentation

### Product & Requirements
- `../PM+BA/product-vision.md` - Product vision and goals
- `../PM+BA/personas.md` - User personas
- `../PM+BA/user-stories.md` - All user stories with ACs
- `../PM+BA/requirements.md` - Detailed requirements

### Design
- `../designer/1.1-course-creation-design.md` - Course creation screens
- `../designer/3.1-3.8-speaking-session-design.md` - Speaking session flow

### Technical
- `../developer/architecture-overview.md` - System architecture
- `../developer/database-schema.md` - Database design
- `../developer/api-documentation.md` - API reference
- `../developer/setup-guide.md` - Developer setup

### Testing
- `../tester/test-strategy.md` - Test approach
- `../tester/test-cases.md` - Manual test cases

---

## 🚦 Project Phases

### Phase 0: Setup ✅ (Completed)
- Documentation complete
- User stories defined
- Design specs created
- Technical architecture defined

### Phase 1: Jira & Environment Setup 🔄 (Current)
- [ ] Jira project created
- [ ] Epics created (5)
- [ ] Stories imported (23)
- [ ] Sprints planned (2)
- [ ] Development environment ready

### Phase 2: Sprint 1 - Foundation 📅 (Week 1-2)
- Database models
- Core utilities
- Teacher course creation

### Phase 3: Sprint 2 - Student Flow 📅 (Week 3-4)
- Class management
- QR code access
- Speaking practice UI

### Phase 4: Sprint 3+ - Completion 📅 (Week 5-8)
- AI integration
- Submission review
- Polish & testing

---

## 👥 Team Roles & Responsibilities

| Role | Responsibilities | Contact |
|------|------------------|---------|
| **Product Owner** | Requirements, priorities, acceptance | You |
| **Scrum Master** | Process, ceremonies, impediments | You |
| **Tech Lead** | Architecture, code review, mentoring | TBD |
| **Backend Dev** | API, database, AI integration | TBD |
| **Frontend Dev** | UI components, state management | TBD |
| **QA Engineer** | Test strategy, test execution | TBD |
| **Designer** | UI/UX, mockups, design system | TBD |

---

## 📅 Meeting Schedule

### Daily Standup (15 min)
- **When:** Every day, 9:00 AM
- **Who:** Entire team
- **Format:** What did you do? What will you do? Any blockers?

### Sprint Planning (2 hours)
- **When:** First day of sprint
- **Who:** Entire team
- **Output:** Sprint backlog, sprint goal

### Sprint Review (1 hour)
- **When:** Last day of sprint
- **Who:** Team + stakeholders
- **Output:** Demo, feedback

### Sprint Retrospective (1 hour)
- **When:** After sprint review
- **Who:** Team only
- **Output:** Action items for improvement

### Backlog Refinement (1 hour)
- **When:** Mid-sprint
- **Who:** PO + Tech Lead
- **Output:** Stories ready for next sprint

---

## 🛠️ Tools & Access

### Development Tools
- **Jira:** https://hieulinhapps.atlassian.net/
- **GitHub:** [Repository URL]
- **Vercel:** [Deployment URL]
- **MongoDB Atlas:** [Cluster URL]

### Communication
- **Slack/Discord:** [Workspace URL]
- **Email:** hieulinh.apps@gmail.com
- **Meetings:** [Calendar link]

### Documentation
- **Confluence:** [If used]
- **Google Drive:** [If used]
- **This Repo:** All docs in `/docs` folder

---

## 📞 Getting Help

### I'm a Developer
- **Setup issues?** → See `../developer/setup-guide.md`
- **Architecture questions?** → See `../developer/architecture-overview.md`
- **API questions?** → See `../developer/api-documentation.md`

### I'm a Designer
- **Need user flows?** → See `../PM+BA/user-flows/`
- **Need components?** → See `../designer/`
- **Need personas?** → See `../PM+BA/personas.md`

### I'm QA
- **Test strategy?** → See `../tester/test-strategy.md`
- **Test cases?** → See `../tester/test-cases.md`
- **Bug reporting?** → Use Jira, link to test case

### I'm New
1. Read `implementation-plan.md`
2. Review `../PM+BA/product-vision.md`
3. Set up environment with `../developer/setup-guide.md`
4. Pick a story from Sprint 1
5. Ask questions in team chat!

---

## 🎉 Success Criteria

### Sprint 1 Success
- ✅ All 9 stories completed
- ✅ Demo successful (teacher creates course)
- ✅ 70%+ test coverage
- ✅ Deployed to staging
- ✅ Zero critical bugs

### Project Success (MVP)
- ✅ All 5 epics completed
- ✅ Teacher can create courses with scripts
- ✅ Students can practice via QR code
- ✅ AI conversation works reliably
- ✅ Teachers can review submissions
- ✅ 5 pilot teachers successfully use it

---

## 📈 Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0.0 | 2026-01-15 | Initial project setup | GitHub Copilot |

---

## 📝 Notes

- All times in local timezone
- Story points: 1 pt ≈ 3-4 hours of work
- Sprint duration: 2 weeks (10 working days)
- Code freeze: 1 day before sprint end
- Definition of Done is mandatory for all stories

---

**Last Updated:** January 15, 2026  
**Next Review:** After Sprint 1 completion