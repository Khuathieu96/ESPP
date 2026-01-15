# User Stories: English Speaking Practice Platform

**Version:** 1.0.0  
**Last Updated:** January 14, 2026  
**MVP Scope Definition**

---

## Overview

This document defines the MVP scope through **5 main epics**, each containing prioritized user stories in standard format:

> **As a** [persona], **I want** [capability], **so that** [benefit]

---

## Epic 1: Course & Content Management

**Goal:** Enable teachers to create structured courses with conversation-based homework

**Priority:** 🔴 Critical (P0)

### User Stories

#### 1.1 Course Creation
**As a** Teacher (Linh),  
**I want** to create a new course with a title and description,  
**so that** I can organize my teaching content into separate courses for different classes or levels.

**Acceptance Criteria:**
- Can create course with title (required) and description (optional)
- Course is associated with my teacher account
- Can view list of all my courses
- Can edit course details after creation
- Can delete courses (with confirmation)

---

#### 1.2 Lesson Management
**As a** Teacher (Linh),  
**I want** to add multiple lessons to a course in a specific order,  
**so that** I can structure content to match my curriculum sequence.

**Acceptance Criteria:**
- Can add new lesson to existing course
- Can set lesson title and order/sequence number
- Can add lesson content (lecture summary in rich text)
- Can reorder lessons via drag-and-drop or up/down buttons
- Can edit or delete lessons
- Lessons display in correct order on student side

---

#### 1.3 Homework Assignment
**As a** Teacher (Linh),  
**I want** to attach homework assignments to specific lessons,  
**so that** students practice speaking related to what they learned in class.

**Acceptance Criteria:**
- Can create homework linked to a lesson
- Can set homework title and instructions (in Vietnamese)
- One lesson can have one homework assignment
- Can view which lessons have homework vs. which don't
- Can edit homework details

---

#### 1.4 Task Creation
**As a** Teacher (Linh),  
**I want** to create multiple conversation tasks within each homework,  
**so that** I can break down practice into manageable speaking exercises.

**Acceptance Criteria:**
- Can add 1-10 tasks to a homework
- Each task has a title (e.g., "Task 1: Greeting", "Task 2: Asking about plans")
- Tasks are numbered automatically
- Can reorder tasks
- Can delete tasks

---

#### 1.5 Conversation Script Builder
**As a** Teacher (Linh),  
**I want** to build conversation scripts line-by-line (bot says X, student should say Y),  
**so that** I can create structured speaking practice that matches my lesson objectives.

**Acceptance Criteria:**
- Can add script lines to a task in sequence
- Can specify if line is spoken by "Bot" or "Student"
- Bot lines: Enter the English text the bot will speak
- Student lines: Enter the expected English answer
- Can add multiple acceptable variations for student answers (e.g., "I'm fine" / "I'm good" / "I am fine")
- Can reorder, edit, or delete script lines
- Preview shows full conversation flow
- Must have at least 1 bot line and 1 student response per task

---

#### 1.6 Script Templates
**As a** Teacher (Linh),  
**I want** to access pre-built conversation script templates,  
**so that** I can quickly create homework without starting from scratch every time.

**Acceptance Criteria:**
- Can browse template library (e.g., "Greeting", "Shopping", "Directions")
- Can preview template conversation
- Can insert template into my homework
- Can customize template after insertion
- Templates include common conversation patterns

---

#### 1.7 Course Duplication
**As a** Teacher (Linh),  
**I want** to duplicate an existing course with all its lessons and homework,  
**so that** I can reuse content for different classes or semesters without recreating everything.

**Acceptance Criteria:**
- Can select "Duplicate Course" from course menu
- Duplicate includes all lessons, homework, tasks, and scripts
- Duplicate is named "[Original Name] - Copy"
- Can edit duplicated content independently
- Student submissions from original are NOT copied

---

## Epic 2: Class Management & Distribution

**Goal:** Enable teachers to organize students and share content via simple access methods

**Priority:** 🔴 Critical (P0)

### User Stories

#### 2.1 Class Creation
**As a** Teacher (Linh),  
**I want** to create classes and assign courses to them,  
**so that** I can organize different student groups and control which content they see.

**Acceptance Criteria:**
- Can create class with name (e.g., "Monday 7PM - A2 Level")
- Can assign one course to a class
- Can view list of all my classes
- System generates unique access code for each class (e.g., "ABC123")
- Can edit class name or reassign course

---

#### 2.2 Lesson Unlocking
**As a** Teacher (Linh),  
**I want** to unlock specific lessons for each class after teaching them,  
**so that** students only access content when they're ready, not all at once.

**Acceptance Criteria:**
- Can see list of all lessons in class's course
- Each lesson shows locked/unlocked status
- Can toggle lesson from locked to unlocked with one click
- Can set unlock date/time (optional)
- Students can only see unlocked lessons
- Can re-lock a lesson if needed

---

#### 2.3 QR Code Generation
**As a** Teacher (Linh),  
**I want** to generate a QR code for each class,  
**so that** students can scan it with their phones and instantly access lessons.

**Acceptance Criteria:**
- Can click "Generate QR" button on class page
- QR code displays on screen
- Can download QR code as PNG image
- Can print QR code directly from browser
- QR code encodes the class access URL
- Scanning QR opens the class lesson list in browser

---

#### 2.4 Shareable Links
**As a** Teacher (Linh),  
**I want** to copy a shareable link for my class,  
**so that** I can send it to students via messaging apps or email.

**Acceptance Criteria:**
- Can click "Copy Link" button
- Link is copied to clipboard
- Browser shows confirmation message
- Link format: `https://[app-url]/practice/[access-code]`
- Link works on mobile and desktop browsers
- Link never expires (unless class is deleted)

---

#### 2.5 Class Access Monitoring
**As a** Teacher (Linh),  
**I want** to see how many students have accessed my class,  
**so that** I can verify students received and used the link/QR code.

**Acceptance Criteria:**
- Can view total number of unique student names who submitted homework
- Can see list of student names who submitted
- Can see when last submission was received
- Can see which lessons have submissions

---

#### 2.6 Multiple Class Management
**As a** Teacher (Linh),  
**I want** to manage multiple classes using the same course,  
**so that** I can unlock different lessons for different groups at different times.

**Acceptance Criteria:**
- Can create multiple classes with same course
- Each class has independent unlock schedule
- Submissions are tracked per class
- Can view side-by-side comparison of class progress

---

## Epic 3: Student Practice Experience

**Goal:** Provide frictionless, engaging speaking practice for students

**Priority:** 🔴 Critical (P0)

### User Stories

#### 3.1 Quick Access via QR/Link
**As a** Student (Minh),  
**I want** to access my English homework by scanning a QR code or clicking a link,  
**so that** I can start practicing immediately without creating accounts or logging in.

**Acceptance Criteria:**
- Scan QR code or click link opens class page
- No login or signup required
- Page loads in <3 seconds
- Works on mobile and desktop browsers (Chrome, Safari, Edge)
- Shows class name and list of unlocked lessons
- Vietnamese UI throughout

---

#### 3.2 Lesson Content Viewing
**As a** Student (Minh),  
**I want** to read the lesson summary before starting homework,  
**so that** I can review what was taught in class and prepare for practice.

**Acceptance Criteria:**
- Can see lesson title and full content (lecture summary)
- Content is formatted with headings, bullets, bold text
- Can scroll through longer content
- "Start Homework" button is clearly visible
- Can return to lesson list to choose different lesson

---

#### 3.3 Microphone Permission
**As a** Student (Minh),  
**I want** clear instructions when the app needs microphone access,  
**so that** I understand why it's needed and how to enable it.

**Acceptance Criteria:**
- App requests microphone permission before starting homework
- Modal explains: "We need microphone access to record your speaking practice"
- Text in Vietnamese
- If permission denied, show helpful message with instructions to enable in browser settings
- If permission granted, proceed to homework immediately
- Permission only requested once per session

---

#### 3.4 Conversation Interface
**As a** Student (Minh),  
**I want** to see a clear conversation interface with the AI bot,  
**so that** I understand what to say and when to speak.

**Acceptance Criteria:**
- Chat-bubble interface (bot on left, student on right)
- Bot messages appear in gray bubbles with bot avatar
- Student messages appear in blue bubbles
- Current task title shown at top (e.g., "Task 1/3: Greeting")
- Progress indicator shows tasks completed vs. total
- Clear visual distinction between bot turn and student turn

---

#### 3.5 Voice Recording & Response
**As a** Student (Minh),  
**I want** to press a button to speak my answer,  
**so that** I can respond naturally to the bot's questions.

**Acceptance Criteria:**
- Large, obvious "Press to Speak" button (with microphone icon)
- Button changes appearance when recording (e.g., pulsing red)
- Can see recording timer (e.g., "00:05")
- Can stop recording manually or auto-stops after 30 seconds
- Visual feedback that recording is being processed
- Vietnamese labels: "Nhấn để nói", "Đang ghi âm...", "Đang xử lý..."

---

#### 3.6 Immediate Feedback
**As a** Student (Minh),  
**I want** to receive instant feedback on whether my answer was correct,  
**so that** I know if I need to try again or can move forward.

**Acceptance Criteria:**
- Feedback appears within 2-3 seconds of finishing speaking
- If ≥80% match: Show "Tốt lắm! 🎉" (Great job!) and auto-advance to next line
- If <80% match: Show "Thử lại nhé!" (Try again!) with hint in Vietnamese
- Display what I said (transcript) vs. what was expected
- Show attempts remaining (e.g., "Còn 2 lần thử")
- After 3 failed attempts: Show correct answer and auto-skip to next line

---

#### 3.7 Task Navigation
**As a** Student (Minh),  
**I want** to move through conversation tasks smoothly,  
**so that** I can complete all practice exercises in one session.

**Acceptance Criteria:**
- After completing one task, automatically show next task
- Can see progress: "Task 2/3"
- Cannot skip ahead to next task without completing current one
- Can go back to review previous tasks (but cannot re-record)
- When all tasks complete, show completion screen

---

#### 3.8 Submission with Name
**As a** Student (Minh),  
**I want** to enter my name and submit my practice recording,  
**so that** my teacher knows who completed the homework.

**Acceptance Criteria:**
- After completing all tasks, show "Nhập tên của bạn" (Enter your name) form
- Name field is required
- Can submit with "Nộp bài tập" (Submit homework) button
- Show loading indicator while submitting
- On success: Show "✅ Nộp bài thành công! 🎉" (Submission successful!)
- Can return to lesson list to do more homework

---

#### 3.9 Homework Retry/Overwrite
**As a** Student (Minh),  
**I want** to redo homework if I'm not satisfied with my first attempt,  
**so that** I can improve my score and practice more.

**Acceptance Criteria:**
- Can access same homework again after submitting
- System warns: "You already submitted. Redo will replace your previous submission."
- Can proceed with redo
- New submission overwrites old one (teacher only sees latest)
- All voice recordings from previous attempt are replaced

---

## Epic 4: AI-Powered Conversation Engine

**Goal:** Provide intelligent, natural conversation guidance and feedback

**Priority:** 🔴 Critical (P0)

### User Stories

#### 4.1 Text-to-Speech for Bot
**As a** Student (Minh),  
**I want** the bot to speak its lines out loud in clear English,  
**so that** I can hear proper pronunciation and practice listening.

**Acceptance Criteria:**
- Bot lines are automatically spoken using TTS
- Voice is clear, natural-sounding English
- Volume is consistent across all bot messages
- Speech speed is appropriate for learners (not too fast)
- Can replay bot message by clicking on it
- Works on mobile and desktop browsers

---

#### 4.2 Speech-to-Text for Student
**As a** Student (Minh),  
**I want** my spoken words converted to text accurately,  
**so that** the system can verify if my answer matches the expected response.

**Acceptance Criteria:**
- Student voice is converted to text within 2 seconds
- Accuracy ≥85% for clear speech
- Handles common Vietnamese-English accents
- Shows transcript: "You said: [text]"
- Works in typical classroom/home noise levels
- Gracefully handles unclear audio with retry option

---

#### 4.3 Answer Verification
**As the** System,  
**I want** to compare student's spoken answer against expected script,  
**so that** I can provide accurate feedback on correctness.

**Acceptance Criteria:**
- Comparison is case-insensitive
- Ignores minor punctuation differences
- Accepts alternative phrasings defined by teacher
- Calculates match score (0-100%)
- Threshold: ≥80% = pass, <80% = retry
- Shows visual match indicator (e.g., "Match: 65%")

---

#### 4.4 Smart Hints (Vietnamese)
**As a** Student (Minh),  
**I want** helpful hints in Vietnamese when I struggle,  
**so that** I can learn what I should say without giving up.

**Acceptance Criteria:**
- After 1st failed attempt: Generic hint ("Try using 'I am...'")
- After 2nd failed attempt: More specific hint (show first word)
- After 3rd failed attempt: Show full correct answer
- Hints are in Vietnamese for clarity
- Hints are contextual based on expected answer type (greeting, question, etc.)

---

#### 4.5 Attempt Management
**As the** System,  
**I want** to track student attempts per script line,  
**so that** students get fair chances to answer but aren't stuck indefinitely.

**Acceptance Criteria:**
- Each script line allows up to 3 attempts
- Counter shows remaining attempts
- After 3 failed attempts, auto-skip to next line
- Skipped lines are marked in submission for teacher review
- All attempts are recorded for teacher to listen to later

---

#### 4.6 Audio Recording Quality
**As the** System,  
**I want** to record high-quality student audio efficiently,  
**so that** teachers can clearly hear student pronunciation.

**Acceptance Criteria:**
- Audio format: WebM/Opus or MP3
- Bitrate: 32-64 kbps (optimized for speech)
- File size: ~400KB per minute
- Audio is clear and intelligible
- Automatically compress/optimize on upload
- Handle poor internet gracefully (retry upload)

---

## Epic 5: Submission Review & Feedback

**Goal:** Enable teachers to efficiently review student work and provide feedback

**Priority:** 🟡 High (P1)

### User Stories

#### 5.1 Submission List View
**As a** Teacher (Linh),  
**I want** to see all student submissions for a class,  
**so that** I can track who completed homework and when.

**Acceptance Criteria:**
- Can view submissions grouped by lesson
- Shows: Student name, submission date/time, lesson title
- Sortable by date (newest first) or name (alphabetical)
- Filterable by lesson
- Shows status: "New" (not reviewed) vs. "Reviewed"
- Can click on submission to view details

---

#### 5.2 Playback Student Recordings
**As a** Teacher (Linh),  
**I want** to play back all of a student's voice recordings,  
**so that** I can assess their pronunciation and speaking quality.

**Acceptance Criteria:**
- Can play individual recordings per script line
- Audio player shows: play/pause, progress bar, time elapsed
- Can skip forward/backward 5 seconds
- Can adjust playback speed (0.75x, 1x, 1.25x)
- Can download recording as file
- All recordings for one submission play in sequence

---

#### 5.3 View Transcripts & Match Scores
**As a** Teacher (Linh),  
**I want** to see the transcript and match score for each student response,  
**so that** I can quickly identify where students struggled.

**Acceptance Criteria:**
- Each script line shows:
  - Expected answer
  - Student's spoken text (transcript)
  - Match score percentage
  - Number of attempts
- Color-coded: Green (≥80%), yellow (60-79%), red (<60%)
- Can see which lines were skipped after 3 attempts
- Can see hints that were shown to student

---

#### 5.4 Add Teacher Comments
**As a** Teacher (Linh),  
**I want** to add text comments to student submissions,  
**so that** I can provide personalized feedback.

**Acceptance Criteria:**
- Can add general comment for entire submission
- Can add specific comments to individual script lines
- Comments support Vietnamese and English text
- Can edit or delete comments
- Comments are saved immediately
- (Future: Students can see comments on next login)

---

#### 5.5 Mark as Reviewed
**As a** Teacher (Linh),  
**I want** to mark submissions as "reviewed" after checking them,  
**so that** I can track which ones I've already assessed.

**Acceptance Criteria:**
- Can click "Mark as Reviewed" button
- Submission status changes to "Reviewed"
- Reviewed submissions appear in different color/style
- Can filter to show only "New" or only "Reviewed"
- Can un-mark if needed

---

#### 5.6 Bulk Review Actions
**As a** Teacher (Linh),  
**I want** to perform actions on multiple submissions at once,  
**so that** I can save time when reviewing many students.

**Acceptance Criteria:**
- Can select multiple submissions via checkboxes
- Can mark selected as "Reviewed" in bulk
- Can export selected submissions data as CSV
- Can delete selected submissions (with confirmation)

---

#### 5.7 Download All Recordings
**As a** Teacher (Linh),  
**I want** to download all recordings from a submission as a ZIP file,  
**so that** I can listen offline or keep records for evaluation.

**Acceptance Criteria:**
- Can click "Download All" button on submission detail page
- System generates ZIP file containing all audio files
- Files are named descriptively (e.g., "Task1_Line2_attempt1.mp3")
- ZIP includes a text file with transcripts and metadata
- Download completes within 30 seconds for typical submission

---

## Epic Priority Summary

| Epic | Priority | Stories | Estimated Effort |
|------|----------|---------|------------------|
| **1. Course & Content Management** | 🔴 P0 Critical | 7 | 3-4 weeks |
| **2. Class Management & Distribution** | 🔴 P0 Critical | 6 | 2-3 weeks |
| **3. Student Practice Experience** | 🔴 P0 Critical | 9 | 4-5 weeks |
| **4. AI-Powered Conversation Engine** | 🔴 P0 Critical | 6 | 3-4 weeks |
| **5. Submission Review & Feedback** | 🟡 P1 High | 7 | 2-3 weeks |

**Total User Stories:** 35  
**Estimated MVP Timeline:** 14-19 weeks (~3.5-4.5 months)

---

## Story Point Estimation (Fibonacci Scale)

### Epic 1: Course & Content Management
- 1.1 Course Creation: **3 points**
- 1.2 Lesson Management: **5 points**
- 1.3 Homework Assignment: **3 points**
- 1.4 Task Creation: **3 points**
- 1.5 Conversation Script Builder: **8 points** (complex UI)
- 1.6 Script Templates: **5 points**
- 1.7 Course Duplication: **3 points**
- **Subtotal: 30 points**

### Epic 2: Class Management & Distribution
- 2.1 Class Creation: **3 points**
- 2.2 Lesson Unlocking: **5 points**
- 2.3 QR Code Generation: **2 points**
- 2.4 Shareable Links: **1 point**
- 2.5 Class Access Monitoring: **3 points**
- 2.6 Multiple Class Management: **3 points**
- **Subtotal: 17 points**

### Epic 3: Student Practice Experience
- 3.1 Quick Access via QR/Link: **3 points**
- 3.2 Lesson Content Viewing: **2 points**
- 3.3 Microphone Permission: **3 points**
- 3.4 Conversation Interface: **5 points**
- 3.5 Voice Recording & Response: **8 points** (browser APIs)
- 3.6 Immediate Feedback: **5 points**
- 3.7 Task Navigation: **3 points**
- 3.8 Submission with Name: **3 points**
- 3.9 Homework Retry/Overwrite: **3 points**
- **Subtotal: 35 points**

### Epic 4: AI-Powered Conversation Engine
- 4.1 Text-to-Speech for Bot: **8 points** (API integration)
- 4.2 Speech-to-Text for Student: **8 points** (API integration)
- 4.3 Answer Verification: **5 points** (algorithm)
- 4.4 Smart Hints: **3 points**
- 4.5 Attempt Management: **3 points**
- 4.6 Audio Recording Quality: **5 points**
- **Subtotal: 32 points**

### Epic 5: Submission Review & Feedback
- 5.1 Submission List View: **3 points**
- 5.2 Playback Student Recordings: **5 points**
- 5.3 View Transcripts & Match Scores: **3 points**
- 5.4 Add Teacher Comments: **3 points**
- 5.5 Mark as Reviewed: **2 points**
- 5.6 Bulk Review Actions: **5 points**
- 5.7 Download All Recordings: **5 points**
- **Subtotal: 26 points**

---

## **Total MVP Effort: 140 Story Points**

Assuming 1 developer velocity of ~15-20 points/sprint (2 weeks):
- **Timeline: 7-9 sprints = 14-18 weeks**

---

## Dependencies & Critical Path

### Must Complete First (Sprint 1-2)
1. User authentication (Teacher login)
2. Basic course/lesson/homework creation (Epic 1: Stories 1.1-1.4)

### Then Build (Sprint 3-4)
3. Script builder (Epic 1: Story 1.5)
4. Class creation & QR codes (Epic 2: Stories 2.1, 2.3, 2.4)

### Then Build (Sprint 5-6)
5. Student practice interface (Epic 3: Stories 3.1-3.4)
6. Voice recording (Epic 3: Story 3.5)
7. AI integration (Epic 4: Stories 4.1-4.3)

### Then Build (Sprint 7-8)
8. Feedback & navigation (Epic 3: Stories 3.6-3.8, Epic 4: Stories 4.4-4.5)
9. Submission review (Epic 5: Stories 5.1-5.3)

### Polish (Sprint 9)
10. Templates, bulk actions, remaining features

---

## Related Documents

- [Product Vision](./product-vision.md)
- [User Personas](./personas.md)
- [User Flows](./user-flows.md)
- [Technical Architecture](../Techstack.txt)

---

**Document Status:** ✅ Ready for Development Planning  
**Next Steps:** Sprint planning, technical design, wireframe creation  
**Last Updated:** January 14, 2026
