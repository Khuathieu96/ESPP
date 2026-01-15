# Jira Setup Guide

**Project:** English Speaking Practice Platform  
**Last Updated:** January 15, 2026

---

## 🎯 Overview

This guide walks you through setting up the Jira project from scratch, including creating epics, importing stories, and configuring sprints.

---

## 📋 Prerequisites

- [ ] Jira account at https://hieulinhapps.atlassian.net/
- [ ] Admin access to create projects
- [ ] Node.js installed (for setup script)
- [ ] Files ready: `jira-import-stories.csv`

---

## 🚀 Step-by-Step Setup

### Step 1: Create Jira Project (5 min)

1. Log in to https://hieulinhapps.atlassian.net/
2. Click **Projects** → **Create Project**
3. Select **Scrum** template
4. Configure project:
   - **Name:** English Speaking Practice Platform
   - **Key:** ESPP
   - **Project Lead:** Your account
5. Click **Create**

### Step 2: Configure Project Settings (10 min)

#### 2.1 Issue Types
Navigate to **Project Settings** → **Issue Types**

Keep these issue types:
- ✅ Epic
- ✅ Story
- ✅ Task
- ✅ Bug
- ❌ Remove: Subtask (we'll use tasks)

#### 2.2 Workflow
Navigate to **Project Settings** → **Workflows**

Use default Scrum workflow:
- **To Do** → **In Progress** → **Done**
- Add custom status: **Code Review** (between In Progress and Done)

Updated workflow:
```
To Do → In Progress → Code Review → Done
```

#### 2.3 Story Points
Navigate to **Project Settings** → **Estimation**
- Enable: **Story Points**
- Scale: 1, 2, 3, 5, 8, 13, 21

#### 2.4 Board Columns
Navigate to **Board Settings** → **Columns**

Configure columns:
1. **To Do** (maps to: To Do)
2. **In Progress** (maps to: In Progress)
3. **Code Review** (maps to: Code Review)
4. **Done** (maps to: Done)

---

### Step 3: Create Epics Manually (15 min)

Create 5 epics in Jira:

#### Epic 1: Course Management
- **Summary:** Course Management
- **Epic Name:** Course Management
- **Description:**
  ```
  Teachers can create, edit, and manage courses with conversation scripts.
  Includes course CRUD operations and script builder functionality.
  ```
- **Label:** epic-course-management

#### Epic 2: Class Management
- **Summary:** Class Management
- **Epic Name:** Class Management
- **Description:**
  ```
  Teachers can create classes, generate QR codes/links for student access.
  Includes class scheduling and student enrollment.
  ```
- **Label:** epic-class-management

#### Epic 3: Student Access
- **Summary:** Student Access
- **Epic Name:** Student Access
- **Description:**
  ```
  Students can access speaking practice sessions via QR code or link.
  No login required, instant access to practice.
  ```
- **Label:** epic-student-access

#### Epic 4: Speaking Practice
- **Summary:** Speaking Practice
- **Epic Name:** Speaking Practice
- **Description:**
  ```
  Students engage in AI-powered conversation practice.
  Real-time speech-to-text, AI responses, conversation flow.
  ```
- **Label:** epic-speaking-practice

#### Epic 5: Review & Feedback
- **Summary:** Review & Feedback
- **Epic Name:** Review & Feedback
- **Description:**
  ```
  Teachers review student submissions, provide feedback and scores.
  Includes transcript view and audio playback.
  ```
- **Label:** epic-review-feedback

---

### Step 4: Run Automated Setup Script (5 min)

The script will create epics programmatically (alternative to Step 3).

```bash
# Install dependencies
cd c:\Users\Ceuli\Downloads\Project English Course
npm install

# Set environment variables
# Create .env file with:
JIRA_HOST=https://hieulinhapps.atlassian.net
JIRA_EMAIL=hieulinh.apps@gmail.com
JIRA_API_TOKEN=your_api_token_here
JIRA_PROJECT_KEY=ESPP

# Run setup script
npm run setup-jira
```

**Script output:**
```
✅ Epic 1 created: ESPP-1 - Course Management
✅ Epic 2 created: ESPP-2 - Class Management
✅ Epic 3 created: ESPP-3 - Student Access
✅ Epic 4 created: ESPP-4 - Speaking Practice
✅ Epic 5 created: ESPP-5 - Review & Feedback
```

---

### Step 5: Import User Stories (10 min)

#### 5.1 Prepare CSV File
File location: `docs/project-management/jira-import-stories.csv`

Verify CSV has these columns:
- Summary
- Description
- Issue Type
- Epic Link
- Story Points
- Priority
- Labels
- Acceptance Criteria

#### 5.2 Import to Jira

1. Go to **Projects** → **ESPP**
2. Click **⋯** (More) → **Import**
3. Select **CSV**
4. Upload `jira-import-stories.csv`
5. Map columns:
   - Summary → Summary
   - Description → Description
   - Issue Type → Issue Type
   - Epic Link → Epic Link (match by Epic Name)
   - Story Points → Story Points
   - Priority → Priority
   - Labels → Labels
6. Click **Begin Import**
7. Review import results (should show 23 stories imported)

#### 5.3 Verify Import

Check that all stories are imported:
- [ ] 5 stories for Epic 1 (Course Management)
- [ ] 4 stories for Epic 2 (Class Management)
- [ ] 2 stories for Epic 3 (Student Access)
- [ ] 8 stories for Epic 4 (Speaking Practice)
- [ ] 4 stories for Epic 5 (Review & Feedback)
- [ ] Total: 23 stories

---

### Step 6: Create Sprints (5 min)

#### Sprint 1: Foundation (Weeks 1-2)

1. Go to **Backlog**
2. Click **Create Sprint**
3. Configure:
   - **Name:** Sprint 1 - Foundation
   - **Goal:** Teacher can create course with conversation script
   - **Duration:** 2 weeks
   - **Start Date:** [Your start date]
   - **End Date:** [Start date + 14 days]

4. Drag these stories to Sprint 1:
   - ESPP-11: Database schema design (5 pts)
   - ESPP-12: User authentication system (8 pts)
   - ESPP-13: Create course form (5 pts)
   - ESPP-14: Save course to database (3 pts)
   - ESPP-15: Course list view (2 pts)
   - ESPP-16: Edit course (3 pts)
   - ESPP-17: Delete course (2 pts)
   - ESPP-18: Build conversation script (3 pts)
   - **Total: 31 story points**

#### Sprint 2: Student Flow (Weeks 3-4)

1. Click **Create Sprint** again
2. Configure:
   - **Name:** Sprint 2 - Student Flow
   - **Goal:** Students can access and practice via QR code
   - **Duration:** 2 weeks
   - **Start Date:** [Sprint 1 end date + 1 day]
   - **End Date:** [Start date + 14 days]

3. Drag these stories to Sprint 2:
   - ESPP-19: Create class form (3 pts)
   - ESPP-20: Generate QR code (5 pts)
   - ESPP-21: Class list view (2 pts)
   - ESPP-22: Manage class students (5 pts)
   - ESPP-23: Scan QR code (3 pts)
   - ESPP-24: Load practice session (3 pts)
   - ESPP-25: Display script content (2 pts)
   - ESPP-26: Record audio (3 pts)
   - ESPP-27: Speech-to-text (3 pts)
   - **Total: 29 story points**

---

### Step 7: Configure Board Filters (5 min)

1. Go to **Board Settings** → **General**
2. Set **Board Filter:**
   ```
   project = ESPP AND issuetype IN (Story, Task, Bug) AND status != Closed
   ```

3. Set **Quick Filters:**
   - **My Issues:** `assignee = currentUser()`
   - **Sprint 1:** `Sprint = "Sprint 1 - Foundation"`
   - **Sprint 2:** `Sprint = "Sprint 2 - Student Flow"`
   - **High Priority:** `priority = High`
   - **Blocked:** `labels = blocked`

---

### Step 8: Set Up Automation (Optional, 10 min)

Navigate to **Project Settings** → **Automation**

#### Auto-assign to Sprint
```
WHEN: Issue created
IF: Story Points is set
THEN: Add to current sprint
```

#### Notify on story completion
```
WHEN: Issue transitioned to Done
IF: Issue type = Story
THEN: Send notification to reporter
```

#### Auto-close after 7 days in Done
```
WHEN: Scheduled (daily)
IF: Status = Done AND updated < -7d
THEN: Transition to Closed
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Project created with key "ESPP"
- [ ] 5 epics created and visible
- [ ] 23 user stories imported
- [ ] All stories linked to correct epics
- [ ] Sprint 1 created with 9 stories (31 pts)
- [ ] Sprint 2 created with 10 stories (29 pts)
- [ ] Board columns configured (To Do, In Progress, Code Review, Done)
- [ ] Story points enabled
- [ ] Quick filters working
- [ ] Team members have access

---

## 🎯 Next Steps

1. **Start Sprint 1:**
   - Go to Backlog
   - Click **Start Sprint** on Sprint 1
   - Confirm sprint dates
   - Sprint begins!

2. **Assign Stories:**
   - Assign stories to team members
   - Set yourself as assignee for first story
   - Others pick from backlog

3. **Daily Standups:**
   - Use Jira board during standup
   - Update story status
   - Add blockers as comments

---

## 🔧 Troubleshooting

### CSV Import Fails
- Ensure CSV is UTF-8 encoded
- Check that Epic Names match exactly
- Verify Story Points are numbers

### Stories Not Showing in Sprint
- Check board filter includes stories
- Verify sprint assignment in backlog
- Refresh browser

### Can't Create Epic
- Verify you have admin access
- Check Epic issue type is enabled
- Try creating via Jira UI first

---

## 📚 Resources

- [Jira Scrum Board Guide](https://www.atlassian.com/agile/tutorials/how-to-do-scrum-with-jira-software)
- [CSV Import Format](https://support.atlassian.com/jira-cloud-administration/docs/import-data-from-a-csv-file/)
- [Jira REST API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)

---

**Setup Complete!** 🎉

Your Jira project is ready for Sprint 1.