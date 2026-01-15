# Jira Training Guide

**Project:** English Speaking Practice Platform  
**Audience:** New Team Members (No Jira Experience Required)  
**Last Updated:** January 15, 2026

---

## 🎯 What is Jira?

**Jira** is a project management tool that helps teams plan, track, and manage software development work.

Think of it as a **smart to-do list** for the entire team where:
- Everyone sees what needs to be done
- You can track progress in real-time
- Nothing gets forgotten
- Team collaboration is seamless

### Why We Use Jira

| Problem Without Jira | Solution With Jira |
|----------------------|-------------------|
| ❌ "What should I work on?" | ✅ Clear list of assigned tasks |
| ❌ "Is anyone working on this?" | ✅ See task status in real-time |
| ❌ "What's the priority?" | ✅ Tasks ordered by priority |
| ❌ "What did I do last week?" | ✅ Complete work history |
| ❌ "How much work is left?" | ✅ Visual progress charts |

---

## 📚 Table of Contents

1. [Jira Basics](#jira-basics)
2. [Key Concepts](#key-concepts)
3. [Our Jira Setup](#our-jira-setup)
4. [Navigation Guide](#navigation-guide)
5. [Working with Issues](#working-with-issues)
6. [Workflow & Status](#workflow--status)
7. [Sprint Board](#sprint-board)
8. [Common Tasks](#common-tasks)
9. [Best Practices](#best-practices)
10. [Troubleshooting](#troubleshooting)

---

## 🎨 Jira Basics

### The Hierarchy

```
┌─────────────────────────────────────────────────────┐
│                 JIRA HIERARCHY                      │
├─────────────────────────────────────────────────────┤
│                                                      │
│  PROJECT: English Speaking Practice Platform        │
│  (ESPP)                                             │
│     │                                                │
│     ├── EPIC: Course Management                     │
│     │     │                                          │
│     │     ├── STORY: Teacher can create course      │
│     │     │     │                                    │
│     │     │     ├── TASK: Design database schema    │
│     │     │     ├── TASK: Create API endpoint       │
│     │     │     └── TASK: Build UI form             │
│     │     │                                          │
│     │     └── STORY: Teacher can edit course        │
│     │                                                │
│     ├── EPIC: Student Access                        │
│     │     │                                          │
│     │     ├── STORY: Student joins via QR code      │
│     │     └── STORY: Student sees course content    │
│     │                                                │
│     └── BUG: Login page not loading                 │
│                                                      │
└─────────────────────────────────────────────────────┘
```

### Issue Types Explained

| Type | What It Is | Example | Size |
|------|------------|---------|------|
| **EPIC** | Large feature area | "Course Management" | Weeks-months |
| **STORY** | User feature | "Teacher can create course" | 1-5 days |
| **TASK** | Technical work | "Create database schema" | 2-8 hours |
| **BUG** | Something broken | "Login button doesn't work" | Varies |

---

## 🔑 Key Concepts

### 1. Issue

An **issue** is any piece of work (story, task, bug, epic).

**Every issue has:**
- **Issue Key:** Unique ID (e.g., ESPP-25)
- **Summary:** Short title
- **Description:** Details about the work
- **Assignee:** Who's doing it
- **Status:** Current state (To Do, In Progress, Done)
- **Priority:** How important (High, Medium, Low)
- **Story Points:** Effort estimate

### 2. Sprint

A **sprint** is a 2-week period where the team focuses on completing a set of stories.

```
Sprint 1: Jan 20 - Feb 3
├── Goal: Setup + Course Creation
├── Stories: 10 stories (30 points)
└── Outcome: Teachers can create basic courses
```

### 3. Backlog

The **backlog** is the list of all work that hasn't been completed yet.

- **Product Backlog:** All stories for entire project
- **Sprint Backlog:** Stories selected for current sprint

### 4. Story Points

**Story points** measure the effort/complexity of a story (not time!).

| Points | Complexity | Time (Rough) | Example |
|--------|------------|--------------|---------|
| 1 | Trivial | 2-4 hours | Fix button color |
| 2 | Simple | 4-8 hours | Add new form field |
| 3 | Easy | 1 day | Simple CRUD feature |
| 5 | Medium | 2-3 days | Course creation |
| 8 | Complex | 3-5 days | AI pronunciation scoring |
| 13 | Very Complex | 5+ days | Complete authentication |
| 21 | Huge | Too big! | Split into smaller stories |

**Note:** We use Fibonacci sequence (1, 2, 3, 5, 8, 13, 21) because it gets harder to estimate larger tasks accurately.

### 5. Velocity

**Velocity** is how many story points the team completes per sprint.

```
Sprint 1: 28 points completed
Sprint 2: 32 points completed
Sprint 3: 30 points completed
───────────────────────────────
Average Velocity: 30 points/sprint
```

**Used for:** Planning future sprints (if velocity = 30, don't plan 50 points!)

---

## 🏗️ Our Jira Setup

### Project Information

- **Project Name:** English Speaking Practice Platform
- **Project Key:** ESPP
- **Project Type:** Scrum
- **Board Name:** ESPP Board
- **URL:** https://hieulinhapps.atlassian.net/jira/software/projects/ESPP/boards/1

### Our Epics

| Epic | Label | Stories | Goal |
|------|-------|---------|------|
| **Course Management** | `epic-course-management` | 15 | Teachers create & manage courses |
| **Class Management** | `epic-class-management` | 12 | Teachers create classes & QR codes |
| **Student Access** | `epic-student-access` | 10 | Students join and access content |
| **Speaking Practice** | `epic-speaking-practice` | 18 | AI-powered speaking evaluation |
| **Vocabulary & Quiz** | `epic-vocab-quiz` | 8 | Learning reinforcement |

### Our Workflow

```
┌──────────┐     ┌─────────────┐     ┌─────────────┐     ┌──────┐
│  TO DO   │ ──→ │ IN PROGRESS │ ──→ │ CODE REVIEW │ ──→ │ DONE │
└──────────┘     └─────────────┘     └─────────────┘     └──────┘
```

**Status Meanings:**

| Status | Meaning | Who Can Move It |
|--------|---------|-----------------|
| **To Do** | Not started yet | Anyone |
| **In Progress** | Someone is working on it | Assignee |
| **Code Review** | Code written, needs review | Assignee |
| **Done** | Completed & merged | Reviewer |

---

## 🗺️ Navigation Guide

### Main Menu (Left Sidebar)

```
┌────────────────────────────┐
│  ☰ JIRA MENU              │
├────────────────────────────┤
│  🏠 Your work              │  ← See your assigned tasks
│  📋 Projects               │  ← Access ESPP project
│  📊 Dashboards             │  ← View reports
│  👥 People                 │  ← Team directory
│  ⚙️  Settings              │  ← Admin only
└────────────────────────────┘
```

### Project Menu (After selecting ESPP)

```
┌────────────────────────────┐
│  ESPP PROJECT              │
├────────────────────────────┤
│  🎯 Board                  │  ← Main work view (USE THIS!)
│  📚 Backlog                │  ← All stories
│  📈 Reports                │  ← Progress charts
│  🚀 Releases               │  ← Version tracking
│  ⚙️  Project settings      │  ← Configuration
└────────────────────────────┘
```

### Where to Start

**95% of your time will be spent here:**

1. **Board View** → See current sprint tasks
2. **Your Work** → See what's assigned to you

---

## 📋 Working with Issues

### Viewing an Issue

Click any issue to open the detail panel:

```
┌─────────────────────────────────────────────────────────┐
│  ESPP-25: Teacher can create a new course              │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  TYPE: Story        STATUS: In Progress                 │
│  ASSIGNEE: You      PRIORITY: High                      │
│  STORY POINTS: 5    SPRINT: Sprint 1                    │
│                                                          │
│  DESCRIPTION:                                            │
│  As a teacher, I want to create a new course so that    │
│  I can organize my lessons for students.                │
│                                                          │
│  ACCEPTANCE CRITERIA:                                    │
│  ✅ Teacher can enter course title                      │
│  ✅ Teacher can add description                         │
│  ✅ Teacher can select proficiency level                │
│  ✅ Course is saved to database                         │
│  ✅ Teacher sees confirmation message                   │
│                                                          │
│  COMMENTS: [3 comments]                                 │
│  ATTACHMENTS: [design-mockup.png]                       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Important Fields

| Field | What It Means | Your Action |
|-------|---------------|-------------|
| **Assignee** | Who's responsible | Assign yourself when claiming work |
| **Status** | Current state | Update as you progress |
| **Story Points** | Effort estimate | Set during planning (team decides) |
| **Priority** | Importance | Work on high priority first |
| **Sprint** | Which sprint | Automatically set during planning |
| **Description** | Details | Read carefully before starting! |
| **Comments** | Discussions | Ask questions here |

### Creating an Issue

**When to create issues:**
- Found a bug
- Have a suggestion
- Need to break down a story into tasks

**Steps:**

1. Click **"Create"** button (top menu)
2. Fill in form:
   ```
   Project: ESPP
   Issue Type: [Story/Task/Bug]
   Summary: Short title
   Description: Detailed explanation
   Assignee: Leave blank or assign yourself
   Priority: [Low/Medium/High]
   Sprint: Current sprint (if applicable)
   ```
3. Click **"Create"**

### Editing an Issue

1. Open the issue
2. Click any field to edit:
   - **Description:** Click edit icon
   - **Status:** Drag on board OR click status dropdown
   - **Assignee:** Click assignee field
   - **Story Points:** Click field, enter number
3. Changes save automatically ✨

---

## 🔄 Workflow & Status

### Moving Issues Through Workflow

#### Method 1: Drag and Drop (Board View)

```
Grab issue card → Drag to new column → Drop

Example:
[ESPP-25] in "To Do" → Drag → Drop in "In Progress"
```

#### Method 2: Status Dropdown (Detail View)

```
Open issue → Click status → Select new status → Done
```

### When to Update Status

| Status Change | When | Action |
|---------------|------|--------|
| To Do → In Progress | Starting work | Assign yourself, start coding |
| In Progress → Code Review | Code complete | Create Pull Request, link in Jira |
| Code Review → In Progress | Changes requested | Address feedback |
| Code Review → Done | Approved & merged | Mark complete, close PR |
| Any → To Do | Blocked/can't continue | Add comment explaining why |

### Status Best Practices

✅ **DO:**
- Update status same day you start work
- Add comments when changing status
- Move to "Done" only when truly complete

❌ **DON'T:**
- Leave status stale for days
- Mark "Done" if tests are failing
- Skip "Code Review" status

---

## 📊 Sprint Board

### Board Layout

```
┌────────────────────────────────────────────────────────────────┐
│  SPRINT 1: Jan 20 - Feb 3                    [Sprint Settings] │
├─────────────┬─────────────────┬──────────────┬────────────────┤
│             │                 │              │                │
│  TO DO (5)  │ IN PROGRESS (3) │ CODE REVIEW  │  DONE (12)     │
│             │                 │      (2)     │                │
├─────────────┼─────────────────┼──────────────┼────────────────┤
│             │                 │              │                │
│ ┌─────────┐ │ ┌─────────────┐ │ ┌──────────┐ │ ┌────────────┐ │
│ │ ESPP-30 │ │ │ ESPP-25 (5) │ │ │ ESPP-28  │ │ │ ESPP-1 (5) │ │
│ │ Create  │ │ │ You         │ │ │ John     │ │ │ Completed  │ │
│ │ Course  │ │ └─────────────┘ │ │ (2)      │ │ └────────────┘ │
│ │ Form (3)│ │                 │ └──────────┘ │                │
│ └─────────┘ │ ┌─────────────┐ │              │ ┌────────────┐ │
│             │ │ ESPP-27 (3) │ │              │ │ ESPP-2 (3) │ │
│ ┌─────────┐ │ │ Sarah       │ │              │ │ Completed  │ │
│ │ ESPP-31 │ │ └─────────────┘ │              │ └────────────┘ │
│ │ Validate│ │                 │              │                │
│ │ Input   │ │                 │              │   [12 more]    │
│ │ (2)     │ │                 │              │                │
│ └─────────┘ │                 │              │                │
│             │                 │              │                │
│  [3 more]   │                 │              │                │
│             │                 │              │                │
└─────────────┴─────────────────┴──────────────┴────────────────┘
      ↑                ↑               ↑              ↑
   Not started     Working on it    Needs review   Complete!
```

### Understanding the Board

**Each card shows:**
- Issue key (ESPP-XX)
- Summary (title)
- Story points (in parentheses)
- Assignee (your photo/name)
- Priority indicator (color-coded)

**Card Colors:**
- 🔴 Red border = High priority
- 🟠 Orange border = Medium priority  
- 🟢 Green border = Low priority
- 🟡 Yellow = Bug

### Using the Board

**Quick Actions on Cards:**
- **Click card:** Open detail view
- **Drag card:** Move between columns
- **Hover card:** See quick preview

**Filters (top of board):**
- **Only My Issues:** See only your work
- **By Assignee:** Group by person
- **By Epic:** Group by epic
- **Quick filters:** Custom saved filters

---

## 🎯 Common Tasks

### 1. Find Your Assigned Work

**Method A: Your Work (Recommended)**
```
1. Click "Your work" (left menu)
2. See list of assigned issues
3. Click issue to open
```

**Method B: Board Filter**
```
1. Go to Board
2. Click "Only My Issues" toggle
3. See only your assigned work
```

### 2. Claim a Story

```
1. Go to Board or Backlog
2. Find unassigned story (no photo)
3. Click story to open
4. Click "Assignee" field
5. Select yourself
6. Drag to "In Progress"
```

### 3. Update Progress

```
1. Open your issue
2. Scroll to "Comments"
3. Click "Add comment"
4. Write update:
   "Completed database schema. Starting API endpoints tomorrow."
5. Click "Save"
```

### 4. Log Time Spent

```
1. Open issue
2. Click "..." (more actions)
3. Select "Log work"
4. Enter:
   - Time spent: "4h" (4 hours)
   - Date: Today
   - Comment: "Implemented course creation API"
5. Click "Log"
```

**Time Format:**
- `2h` = 2 hours
- `30m` = 30 minutes
- `1d` = 1 day (8 hours)
- `2h 30m` = 2 hours 30 minutes

### 5. Link Pull Request

```
1. Open issue
2. Scroll to "Development" section
3. Click "Create branch"
4. Or paste PR link in comments:
   "PR: https://github.com/.../pull/123"
```

### 6. Report a Bug

```
1. Click "Create" button
2. Select:
   - Issue Type: Bug
   - Summary: "Login button not working on mobile"
   - Description:
     * Steps to reproduce
     * Expected behavior
     * Actual behavior
     * Screenshots (if any)
   - Priority: High (if critical)
3. Click "Create"
```

### 7. Ask for Help

```
1. Open the issue you're stuck on
2. Click "Add comment"
3. Type: "@John Doe Can you help with this error?"
4. They'll get notification
```

### 8. Mark Story as Done

**Before marking Done:**
- [ ] All code merged to main branch
- [ ] Tests passing
- [ ] Code review approved
- [ ] Acceptance criteria met

**Steps:**
```
1. Open issue
2. Drag to "Done" column
   OR
   Click Status → Select "Done"
3. Add final comment:
   "Completed. Merged in PR #123"
```

---

## ✨ Best Practices

### Daily Jira Habits

**Morning (5 min)**
```
1. Check "Your Work"
2. Review assigned issues
3. Update status if needed
4. Plan what to work on today
```

**During Day**
```
1. Update status when you start/finish
2. Log time spent
3. Add comments on progress
4. Ask questions via comments/mentions
```

**End of Day (5 min)**
```
1. Update all issue statuses
2. Log final time for the day
3. Add comment on tomorrow's plan
4. Check for mentions/notifications
```

### Communication Tips

**Good Comments ✅**
```
✅ "Completed API endpoints. UI form next."
✅ "Blocked: Need database credentials. @John?"
✅ "Found edge case: empty title. Should we validate?"
✅ "Ready for review. PR: https://github.com/.../123"
```

**Bad Comments ❌**
```
❌ "Done" (too vague)
❌ "Working on it" (not specific)
❌ [No comments for 3 days]
❌ "idk" (unhelpful)
```

### Status Update Discipline

| Scenario | What to Do |
|----------|------------|
| Starting work | Move to "In Progress" + assign yourself |
| Code complete | Move to "Code Review" + link PR |
| Review feedback | Move back to "In Progress" |
| Approved & merged | Move to "Done" + add comment |
| Blocked | Add comment explaining blocker |
| Taking break | Add comment "On hold until [reason]" |

### Priority Management

**Work Order:**
1. 🔥 **Blockers** (blocking others)
2. 🔴 **High Priority** (critical features)
3. 🐛 **Bugs** (broken functionality)
4. 🟠 **Medium Priority** (important features)
5. 🟢 **Low Priority** (nice-to-haves)

---

## 🔍 Advanced Features

### Filters

**Creating a Filter:**
```
1. Board → "Search" box
2. Enter JQL (Jira Query Language):
   assignee = currentUser() AND status = "In Progress"
3. Click "Save as" → "Save filter"
4. Name: "My In Progress"
```

**Useful Filters:**

| Filter Name | JQL | Shows |
|-------------|-----|-------|
| My Work | `assignee = currentUser()` | All your issues |
| My Open | `assignee = currentUser() AND status != Done` | Your incomplete work |
| High Priority | `priority = High` | Critical items |
| Current Sprint | `sprint in openSprints()` | Sprint work |

### Shortcuts

| Action | Shortcut |
|--------|----------|
| Create issue | `C` |
| Search issues | `/` |
| Assign to me | `I` |
| Comment | `M` |
| Close dialog | `ESC` |

### Notifications

**Configuring Notifications:**
```
1. Your profile (top-right) → "Account settings"
2. Click "Notifications"
3. Choose what emails you want:
   ✅ Issue assigned to you
   ✅ Someone mentions you
   ✅ Status changes on your issues
   ❌ Every comment (too noisy!)
```

---

## 🚨 Troubleshooting

### Common Issues

#### "I can't find my issue"

**Solutions:**
1. Check filters are cleared (click "x" on filters)
2. Search by issue key: "ESPP-25" in search box
3. Check it's in the right sprint
4. Check backlog (might not be in a sprint yet)

#### "I can't move an issue"

**Possible Reasons:**
- Not assigned to you → Assign yourself first
- Workflow restrictions → Some statuses need conditions
- Permission issue → Contact team lead

#### "Issue disappeared from board"

**Likely Reasons:**
- Moved to different sprint
- Status changed to "Done" (check Done column)
- Filtered out (clear filters)
- Check backlog

#### "Can't assign issue to myself"

**Solutions:**
1. Make sure you're in the project team
2. Check permission settings with admin
3. Try clicking your name from dropdown

### Getting Help

**If you're stuck:**

1. **Check Jira help:** Click "?" icon (top-right)
2. **Ask teammate:** Mention in Slack or standup
3. **Documentation:** [Jira User Guide](https://support.atlassian.com/jira-software-cloud/)
4. **Team lead:** For permission/configuration issues

---

## 📈 Reports & Metrics

### Sprint Burndown Chart

**Shows:** How much work remains in the sprint

```
Story Points
     │
  30 │●
     │ ●
  20 │  ●●
     │    ●●
  10 │      ●●
     │        ●●
   0 │          ●●●
     └─────────────────── Days
      1  3  5  7  9  11  13
```

**Ideal line:** Straight diagonal (steady progress)  
**Your line:** Actual progress

**Reading the chart:**
- Line above ideal = Behind schedule
- Line below ideal = Ahead of schedule
- Flat line = No progress (investigate!)

### Velocity Chart

**Shows:** Story points completed per sprint

```
Points
     │
  40 │        ■■■
     │    ■■■ ■■■ ■■■
  30 │■■■ ■■■ ■■■ ■■■
     │■■■ ■■■ ■■■ ■■■
  20 │■■■ ■■■ ■■■ ■■■
     │■■■ ■■■ ■■■ ■■■
  10 │■■■ ■■■ ■■■ ■■■
     │■■■ ■■■ ■■■ ■■■
   0 └─────────────────
      S1  S2  S3  S4
```

**Used for:** Planning next sprint capacity

### Accessing Reports

```
1. Go to project
2. Click "Reports" (left menu)
3. Select report type:
   - Burndown Chart
   - Velocity Chart
   - Sprint Report
   - Cumulative Flow
```

---

## 📝 Cheat Sheet

### Quick Reference

**Issue Key Format:** `ESPP-###` (e.g., ESPP-25)

**Story Points Scale:** 1, 2, 3, 5, 8, 13, 21

**Workflow:** To Do → In Progress → Code Review → Done

**Time Logging:** `2h` = 2 hours, `30m` = 30 minutes

**Priority Order:** High > Medium > Low

**Sprint Length:** 2 weeks

### Essential URLs

```
Project Board:
https://hieulinhapps.atlassian.net/jira/software/projects/ESPP/boards/1

Your Work:
https://hieulinhapps.atlassian.net/jira/your-work

Backlog:
https://hieulinhapps.atlassian.net/jira/software/projects/ESPP/backlog
```

### Daily Checklist

**Morning**
- [ ] Check "Your Work"
- [ ] Review assigned issues
- [ ] Update any stale statuses

**During Day**
- [ ] Update status when starting work
- [ ] Add comments on progress
- [ ] Log time spent

**End of Day**
- [ ] All issues have current status
- [ ] Time logged for today
- [ ] Blockers commented

---

## 🎓 Learning Path

### Week 1: Basics

**Goals:**
- [ ] Log in to Jira
- [ ] Find and open issues
- [ ] Understand issue types
- [ ] View sprint board
- [ ] Read issue descriptions

**Practice Tasks:**
- Browse existing issues
- Read team's completed stories
- Familiarize with board layout

### Week 2: Active Participation

**Goals:**
- [ ] Claim first story
- [ ] Update issue status
- [ ] Add comments
- [ ] Log time
- [ ] Move card to Done

**Practice Tasks:**
- Pick a simple story
- Update it through workflow
- Complete full lifecycle

### Week 3: Proficiency

**Goals:**
- [ ] Create issues (bugs/tasks)
- [ ] Use filters
- [ ] Link PRs to issues
- [ ] Review reports
- [ ] Help others with Jira

**Practice Tasks:**
- Create filter for your work
- Check velocity chart
- Log time daily

### Week 4: Mastery

**Goals:**
- [ ] Comfortable with all features
- [ ] Efficient workflow
- [ ] Help onboard others
- [ ] Suggest improvements

---

## 🎯 Success Criteria

You've mastered Jira when you can:

- [ ] Find your assigned work in < 10 seconds
- [ ] Update issue status without thinking
- [ ] Know what each status means
- [ ] Explain story points to new members
- [ ] Log time habitually
- [ ] Use comments for team communication
- [ ] Read burndown charts
- [ ] Create and track your own tasks
- [ ] Link PRs to issues automatically
- [ ] Help troubleshoot others' Jira issues

---

## 📚 Additional Resources

### Official Documentation
- [Jira Software Guide](https://www.atlassian.com/software/jira/guides)
- [Jira Tutorial Videos](https://www.atlassian.com/software/jira/guides/getting-started/tutorials)
- [Scrum Board Guide](https://www.atlassian.com/software/jira/features/scrum-boards)

### Our Project Docs
- [README.md](README.md) - Project management overview
- [onboarding-software-development.md](onboarding-software-development.md) - Software dev basics
- [jira-setup-guide.md](jira-setup-guide.md) - Admin setup (reference)
- [implementation-plan.md](implementation-plan.md) - Development strategy

### Help & Support
- **Team Slack:** #jira-help channel
- **Daily Standup:** Ask questions
- **Jira Admin:** Your team lead
- **Atlassian Support:** [support.atlassian.com](https://support.atlassian.com)

---

## 💬 FAQs

**Q: How much time should I spend in Jira daily?**  
A: ~10-15 minutes. Morning check (5 min), status updates throughout day, evening wrap-up (5 min).

**Q: Should I create a new issue for every small task?**  
A: No. Only create issues for:
- Features that take > 2 hours
- Bugs you found
- Work that needs tracking
- Breaking down larger stories

**Q: What if I disagree with story points?**  
A: Discuss in sprint planning. Story points are team consensus, not one person's decision.

**Q: Can I work on issues not assigned to me?**  
A: Ask first! Someone else might be planning to work on it. Always assign yourself before starting.

**Q: What if I can't finish a story in the sprint?**  
A: Communicate early! Tell the team in standup. It's okay—we'll adjust.

**Q: How detailed should my comments be?**  
A: Enough for others to understand. Pretend you won't remember anything tomorrow.

---

## 🎉 Congratulations!

You've completed the Jira training guide. You now know:

✅ What Jira is and why we use it  
✅ Key concepts (issues, sprints, story points)  
✅ How to navigate Jira  
✅ How to work with issues  
✅ The workflow and status meanings  
✅ Common tasks and best practices  
✅ How to troubleshoot problems  

**Next Steps:**

1. Log in to Jira
2. Explore the ESPP project
3. Browse existing issues
4. Attend sprint planning
5. Claim your first story!

**Remember:** Everyone was new to Jira once. Don't hesitate to ask questions!

**Welcome to the team! Let's build great software together! 🚀**

---

## 📝 Training Completion

Please confirm you understand these concepts:

- [ ] I can log in to Jira
- [ ] I know where to find my assigned work
- [ ] I understand issue types (Epic, Story, Task, Bug)
- [ ] I know what story points mean
- [ ] I can update issue status
- [ ] I know when to add comments
- [ ] I understand our workflow (To Do → In Progress → Code Review → Done)
- [ ] I know how to log time
- [ ] I can use the sprint board
- [ ] I know who to ask if I'm stuck

**Completed?** Great! You're ready to start using Jira! 🎊

---

**Document Version:** 1.0  
**Last Review:** January 15, 2026  
**Next Review:** April 15, 2026  
**Maintainer:** Project Management Team
