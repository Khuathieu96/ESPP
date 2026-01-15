# Manual Test Cases

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Document Owner:** QA Team  
**Last Updated:** January 15, 2026

---

## Table of Contents

1. [Test Case Template](#test-case-template)
2. [How to Generate Test Cases](#how-to-generate-test-cases)
3. [Epic 1: Course & Content Management](#epic-1-course--content-management)
4. [Epic 2: Class Management & Distribution](#epic-2-class-management--distribution)
5. [Epic 3: Student Practice Experience](#epic-3-student-practice-experience)
6. [Epic 4: AI-Powered Conversation Engine](#epic-4-ai-powered-conversation-engine)
7. [Epic 5: Submission Review & Feedback](#epic-5-submission-review--feedback)
8. [Test Execution Tracking](#test-execution-tracking)

---

## Test Case Template

### Standard Format

| Field | Description |
|-------|-------------|
| **ID** | Unique identifier (e.g., TC-1.1-001) |
| **User Story** | Reference to user story (e.g., Story 1.1) |
| **Title** | Short descriptive title |
| **Priority** | P0 (Critical), P1 (High), P2 (Medium), P3 (Low) |
| **Type** | Normal, Edge Case, Error Case |
| **Preconditions** | Setup required before test |
| **Test Steps** | Numbered steps to execute |
| **Expected Result** | What should happen |
| **Test Data** | Specific data to use |

---

## How to Generate Test Cases

### Step 1: Read User Story & Acceptance Criteria

Example from Story 1.1:

```
As a teacher, I want to create a new course 
so that I can organize lessons.

Acceptance Criteria:
✓ Course has title and optional description
✓ Title is required (3-200 chars)
✓ Empty form shows validation errors
```

### Step 2: Identify Test Scenarios

- **Normal Case:** Happy path, everything works
- **Edge Cases:** Boundary values, minimum/maximum lengths
- **Error Cases:** Invalid input, missing data, system errors

### Step 3: Create Test Cases

For each scenario, create a test case with unique ID.

---

## Epic 1: Course & Content Management

### Story 1.1: Create Course

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-1.1-001 | Story 1.1 | Create course with valid title and description | P0 | Normal | • Teacher logged in<br>• On Dashboard | 1. Click "Create Course" button<br>2. Enter title: "Basic English A1"<br>3. Enter description: "Beginner course for Vietnamese students"<br>4. Click "Create" button | • Success message displayed<br>• Course appears in course list<br>• Course detail page opened<br>• Database record created | Title: "Basic English A1"<br>Description: "Beginner course" |
| TC-1.1-002 | Story 1.1 | Create course with minimum valid title (3 chars) | P1 | Edge Case | • Teacher logged in<br>• On Dashboard | 1. Click "Create Course"<br>2. Enter title: "ABC" (exactly 3 characters)<br>3. Leave description empty<br>4. Click "Create" | • Course created successfully<br>• Title saved as "ABC" | Title: "ABC" (3 chars) |
| TC-1.1-003 | Story 1.1 | Create course with maximum valid title (200 chars) | P1 | Edge Case | • Teacher logged in<br>• On Dashboard | 1. Click "Create Course"<br>2. Enter title: 200 character string<br>3. Click "Create" | • Course created successfully<br>• Full title saved | Title: "A" repeated 200 times |
| TC-1.1-004 | Story 1.1 | Create course without title (empty) | P0 | Error Case | • Teacher logged in<br>• On Dashboard | 1. Click "Create Course"<br>2. Leave title field empty<br>3. Click "Create" | • Error message: "Title is required"<br>• Title field highlighted in red<br>• Form not submitted<br>• User remains on form | Title: "" (empty) |
| TC-1.1-005 | Story 1.1 | Create course with title too short (2 chars) | P1 | Error Case | • Teacher logged in<br>• On Dashboard | 1. Click "Create Course"<br>2. Enter title: "AB"<br>3. Click "Create" | • Error message: "Title must be at least 3 characters"<br>• Form not submitted | Title: "AB" (2 chars) |
| TC-1.1-006 | Story 1.1 | Create course with title too long (201 chars) | P1 | Error Case | • Teacher logged in<br>• On Dashboard | 1. Click "Create Course"<br>2. Enter title: 201 character string<br>3. Click "Create" | • Error message: "Title cannot exceed 200 characters"<br>• Form not submitted | Title: "A" repeated 201 times |
| TC-1.1-007 | Story 1.1 | Create course with special characters in title | P2 | Edge Case | • Teacher logged in<br>• On Dashboard | 1. Click "Create Course"<br>2. Enter title: "English A1 - Basic (2024)"<br>3. Click "Create" | • Course created successfully<br>• Special characters preserved | Title with: - ( ) numbers |
| TC-1.1-008 | Story 1.1 | Create course with duplicate title | P2 | Edge Case | • Teacher logged in<br>• Existing course "Basic English A1" already created | 1. Click "Create Course"<br>2. Enter title: "Basic English A1" (same as existing)<br>3. Click "Create" | • Course created successfully (duplicates allowed)<br>• Both courses exist independently | Same title as existing |
| TC-1.1-009 | Story 1.1 | Cancel course creation | P2 | Normal | • Teacher logged in<br>• On Create Course form | 1. Enter title: "Test Course"<br>2. Click "Cancel" button | • Form closed<br>• No course created<br>• Returned to Dashboard<br>• No database record | N/A |
| TC-1.1-010 | Story 1.1 | Create course during network error | P1 | Error Case | • Teacher logged in<br>• Network disconnected | 1. Click "Create Course"<br>2. Enter valid title<br>3. Click "Create"<br>4. Disconnect network | • Error message: "Network error. Please try again."<br>• Form data preserved<br>• User can retry | Valid title |

---

### Story 1.2: List and View Courses

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-1.2-001 | Story 1.2 | View course list with multiple courses | P0 | Normal | • Teacher logged in<br>• 5 courses created | 1. Navigate to Dashboard<br>2. View course list | • All 5 courses displayed<br>• Each shows: title, description, creation date<br>• Courses sorted by newest first | 5 courses with various dates |
| TC-1.2-002 | Story 1.2 | View empty course list | P1 | Edge Case | • Teacher logged in<br>• No courses created | 1. Navigate to Dashboard | • Empty state message: "No courses yet"<br>• "Create Course" button visible | 0 courses |
| TC-1.2-003 | Story 1.2 | View course details | P0 | Normal | • Teacher logged in<br>• Course exists with lessons | 1. Click on course card "Basic English A1"<br>2. View course detail page | • Course title displayed<br>• Description displayed<br>• Lessons list shown<br>• Classes list shown<br>• Edit/Delete buttons visible | Course with 3 lessons |
| TC-1.2-004 | Story 1.2 | Search courses by title | P2 | Normal | • Teacher logged in<br>• 10 courses created | 1. Enter "English" in search box<br>2. Press Enter | • Only courses with "English" in title displayed<br>• Other courses hidden | Search: "English" |
| TC-1.2-005 | Story 1.2 | Pagination with 25+ courses | P2 | Edge Case | • Teacher logged in<br>• 25 courses created | 1. Navigate to Dashboard<br>2. Scroll to bottom | • First 20 courses displayed<br>• "Load More" or pagination controls visible<br>• Clicking loads next page | 25 courses |

---

### Story 1.5: Conversation Script Builder

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-1.5-001 | Story 1.5 | Add bot line to script | P0 | Normal | • Teacher logged in<br>• Task created<br>• On Script Builder page | 1. Click "Add Line" button<br>2. Select speaker: "Bot"<br>3. Enter text: "Hello! How are you today?"<br>4. Click "Save" | • Bot line added to script<br>• Line number: 1<br>• Speaker icon shows bot<br>• Text displayed correctly | Bot text: "Hello! How are you today?" |
| TC-1.5-002 | Story 1.5 | Add student line with expected answer | P0 | Normal | • Bot line exists<br>• On Script Builder | 1. Click "Add Line"<br>2. Select speaker: "Student"<br>3. Enter expected answer: "I'm fine, thank you"<br>4. Click "Save" | • Student line added<br>• Expected answer saved<br>• Line number: 2<br>• Speaker icon shows student | Expected: "I'm fine, thank you" |
| TC-1.5-003 | Story 1.5 | Add alternative answers (multiple) | P1 | Normal | • Student line exists | 1. Click student line to edit<br>2. Click "Add Alternative"<br>3. Enter: "I am fine, thanks"<br>4. Click "Add Alternative" again<br>5. Enter: "I'm good, thank you"<br>6. Click "Save" | • Both alternatives saved<br>• Displayed in alternatives list<br>• Count shows: "2 alternatives" | Alt 1: "I am fine, thanks"<br>Alt 2: "I'm good, thank you" |
| TC-1.5-004 | Story 1.5 | Reorder script lines by drag-and-drop | P1 | Normal | • Script with 4 lines exists | 1. Click and hold line 3<br>2. Drag to position 1<br>3. Release | • Line 3 moved to position 1<br>• Other lines renumbered<br>• Order saved to database | 4 lines in script |
| TC-1.5-005 | Story 1.5 | Delete script line | P1 | Normal | • Script with 3 lines exists | 1. Click "Delete" icon on line 2<br>2. Confirm deletion | • Line 2 removed<br>• Remaining lines renumbered<br>• Script now has 2 lines | 3 lines initially |
| TC-1.5-006 | Story 1.5 | Add student line without expected answer | P0 | Error Case | • On Script Builder | 1. Click "Add Line"<br>2. Select speaker: "Student"<br>3. Leave expected answer empty<br>4. Click "Save" | • Error: "Expected answer is required for student lines"<br>• Line not saved<br>• Form remains open | Expected: "" (empty) |
| TC-1.5-007 | Story 1.5 | Add line with text too long (>500 chars) | P1 | Error Case | • On Script Builder | 1. Click "Add Line"<br>2. Enter text: 501 character string<br>3. Click "Save" | • Error: "Text cannot exceed 500 characters"<br>• Character count displayed<br>• Line not saved | Text: 501 chars |
| TC-1.5-008 | Story 1.5 | Add too many alternatives (>5) | P2 | Error Case | • Student line with 5 alternatives exists | 1. Click "Add Alternative"<br>2. Enter 6th alternative<br>3. Click "Save" | • Error: "Maximum 5 alternatives allowed"<br>• 6th alternative not saved | 5 existing + 1 new |
| TC-1.5-009 | Story 1.5 | Preview conversation flow | P1 | Normal | • Complete script with 6 lines | 1. Click "Preview" button<br>2. View preview modal | • Bot lines shown on left (gray)<br>• Student lines shown on right (blue)<br>• Order matches script<br>• Expected answers hidden | 6-line script |
| TC-1.5-010 | Story 1.5 | Create script with unbalanced conversation | P2 | Edge Case | • On Script Builder | 1. Add 5 bot lines<br>2. Add only 1 student line<br>3. Save script | • Warning: "Conversation is unbalanced"<br>• Script saved anyway<br>• Suggestion to add more student responses | 5 bot, 1 student |

---

## Epic 2: Class Management & Distribution

### Story 2.1: Create Class

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-2.1-001 | Story 2.1 | Create class with valid name and course | P0 | Normal | • Teacher logged in<br>• Course "Basic English A1" exists | 1. Navigate to Classes page<br>2. Click "Create Class"<br>3. Enter name: "Monday 7PM - A2"<br>4. Select course: "Basic English A1"<br>5. Click "Create" | • Class created successfully<br>• Access code generated (6 chars)<br>• Class appears in list<br>• All lessons locked by default | Name: "Monday 7PM - A2" |
| TC-2.1-002 | Story 2.1 | Create class with minimum name (3 chars) | P1 | Edge Case | • Teacher logged in<br>• Course exists | 1. Click "Create Class"<br>2. Enter name: "Mon"<br>3. Select course<br>4. Click "Create" | • Class created<br>• Name saved as "Mon" | Name: "Mon" (3 chars) |
| TC-2.1-003 | Story 2.1 | Create class without name | P0 | Error Case | • Teacher logged in | 1. Click "Create Class"<br>2. Leave name empty<br>3. Select course<br>4. Click "Create" | • Error: "Class name is required"<br>• Form not submitted | Name: "" (empty) |
| TC-2.1-004 | Story 2.1 | Verify access code uniqueness | P0 | Normal | • 2 classes created | 1. Create class A<br>2. Note access code<br>3. Create class B<br>4. Compare access codes | • Both access codes different<br>• Both 6 characters<br>• Only A-Z and 0-9<br>• No I, O, 0, 1 (confusing chars) | 2 classes |
| TC-2.1-005 | Story 2.1 | Create class without selecting course | P0 | Error Case | • Teacher logged in | 1. Click "Create Class"<br>2. Enter name<br>3. Leave course unselected<br>4. Click "Create" | • Error: "Please select a course"<br>• Form not submitted | No course selected |

---

### Story 2.3: Generate QR Code

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-2.3-001 | Story 2.3 | Generate QR code for class | P0 | Normal | • Class "Monday 7PM" exists<br>• Access code: ABC123 | 1. Navigate to class detail page<br>2. Click "Generate QR Code" button | • QR code displayed<br>• QR contains URL: /practice/ABC123<br>• Scannable with mobile device | Access code: ABC123 |
| TC-2.3-002 | Story 2.3 | Download QR code as PNG | P1 | Normal | • QR code displayed | 1. Click "Download QR Code"<br>2. Save file | • PNG file downloaded<br>• Filename: class-monday-7pm-ABC123.png<br>• Image size: 256x256px | QR code image |
| TC-2.3-003 | Story 2.3 | Print QR code | P1 | Normal | • QR code displayed | 1. Click "Print QR Code" | • Print dialog opens<br>• QR code and access code formatted for A4<br>• Class name included | Print preview |
| TC-2.3-004 | Story 2.3 | Scan QR code with mobile device | P0 | Normal | • QR code printed/displayed<br>• Mobile device with camera | 1. Open camera app on phone<br>2. Point at QR code<br>3. Tap notification | • Browser opens<br>• URL: /practice/ABC123<br>• Class landing page loads | Mobile scan |
| TC-2.3-005 | Story 2.3 | Regenerate QR code (same code) | P2 | Normal | • QR code exists | 1. Navigate to class<br>2. Click "Generate QR Code" again | • Same access code displayed<br>• Same QR code generated<br>• Code not changed | Same access code |

---

## Epic 3: Student Practice Experience

### Story 3.1: Quick Access via QR/Link

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-3.1-001 | Story 3.1 | Access class via valid access code | P0 | Normal | • Class exists with code ABC123<br>• Lesson unlocked | 1. Navigate to /practice/ABC123 | • Class landing page displayed<br>• Class name shown<br>• Unlocked lessons visible<br>• Locked lessons grayed out | Code: ABC123 |
| TC-3.1-002 | Story 3.1 | Access class via invalid code | P0 | Error Case | • No class with code XYZ999 | 1. Navigate to /practice/XYZ999 | • Error page: "Mã truy cập không hợp lệ"<br>• Suggestion to check code<br>• No class data displayed | Code: XYZ999 (invalid) |
| TC-3.1-003 | Story 3.1 | Access class with no unlocked lessons | P1 | Edge Case | • Class exists<br>• All lessons locked | 1. Navigate to /practice/ABC123 | • Class page displayed<br>• Message: "Chưa có bài học nào được mở"<br>• Empty lesson list<br>• Contact teacher message | All lessons locked |
| TC-3.1-004 | Story 3.1 | Bookmark class URL | P2 | Normal | • Student accessed class before | 1. Bookmark /practice/ABC123 in browser<br>2. Close browser<br>3. Open bookmark | • Class page loads immediately<br>• Lessons displayed<br>• No re-authentication needed | Bookmarked URL |
| TC-3.1-005 | Story 3.1 | Share class link with classmate | P2 | Normal | • Student A has class URL | 1. Copy URL: /practice/ABC123<br>2. Send to Student B via message<br>3. Student B clicks link | • Student B accesses same class<br>• Both students see same lessons<br>• Independent sessions | Shared link |
| TC-3.1-006 | Story 3.1 | Access on slow network | P2 | Edge Case | • 3G/slow connection | 1. Navigate to /practice/ABC123<br>2. Wait for page load | • Loading indicator shown<br>• Page loads within 10 seconds<br>• Essential content loads first | Slow network |
| TC-3.1-007 | Story 3.1 | Access with case-sensitive code | P2 | Edge Case | • Code stored as ABC123 | 1. Navigate to /practice/abc123 (lowercase) | • Access denied OR<br>• Code converted to uppercase and works | Lowercase code |

---

### Story 3.3: View Lesson Content

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-3.3-001 | Story 3.3 | View unlocked lesson content | P0 | Normal | • Student on class page<br>• Lesson 1 unlocked | 1. Click "Lesson 1: Greetings" card<br>2. View lesson page | • Lesson title displayed<br>• Content rendered (Markdown)<br>• "Bắt đầu bài tập" button visible<br>• Homework title shown | Lesson with content |
| TC-3.3-002 | Story 3.3 | View lesson with images | P1 | Normal | • Lesson contains images | 1. Click lesson<br>2. Scroll through content | • Images loaded and displayed<br>• Alt text shown if image fails<br>• Layout responsive | Lesson with 3 images |
| TC-3.3-003 | Story 3.3 | View lesson with long content | P2 | Edge Case | • Lesson has 5000 words | 1. Click lesson<br>2. Scroll to bottom | • Content scrollable<br>• No performance issues<br>• "Start homework" button at bottom | Long content (5000 words) |
| TC-3.3-004 | Story 3.3 | Attempt to access locked lesson | P0 | Error Case | • Lesson 2 is locked | 1. Try to navigate to /practice/ABC123/lessons/lesson2 directly | • Redirected to class page OR<br>• Error: "Bài học này chưa được mở"<br>• Cannot access content | Locked lesson |
| TC-3.3-005 | Story 3.3 | View lesson on mobile (portrait) | P1 | Normal | • Mobile device<br>• Lesson content | 1. Access lesson on phone<br>2. View in portrait mode | • Content fits screen<br>• No horizontal scroll<br>• Images responsive<br>• Button accessible | Mobile device |

---

### Story 3.5: Record Voice Response

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-3.5-001 | Story 3.5 | Record voice successfully (Chrome desktop) | P0 | Normal | • Homework started<br>• Chrome browser<br>• Microphone connected | 1. Bot speaks: "Hello! How are you?"<br>2. Click microphone button<br>3. Grant permission<br>4. Say: "I'm fine, thank you"<br>5. Click button to stop | • Recording indicator shown (pulsing red)<br>• Recording stopped<br>• Audio sent for verification<br>• Feedback displayed within 3 seconds | Response: "I'm fine, thank you" |
| TC-3.5-002 | Story 3.5 | Record voice on mobile (Chrome Android) | P0 | Normal | • Mobile device<br>• Chrome Android | 1. Click large mic button<br>2. Grant permission<br>3. Record voice<br>4. Stop recording | • Recording works on mobile<br>• Button large enough (80x80px minimum)<br>• Audio quality acceptable | Mobile recording |
| TC-3.5-003 | Story 3.5 | Deny microphone permission | P0 | Error Case | • First time accessing homework | 1. Click start homework<br>2. Browser prompts for mic<br>3. Click "Block" | • Error message: "Cần quyền truy cập microphone để tiếp tục"<br>• Instructions to enable in settings<br>• Cannot proceed | Permission denied |
| TC-3.5-004 | Story 3.5 | Request permission again after denial | P1 | Normal | • Previously denied permission | 1. Refresh page<br>2. Click mic button<br>3. See permission blocked | • Message: "Microphone blocked. Please enable in browser settings"<br>• Link to help article | Permission blocked |
| TC-3.5-005 | Story 3.5 | Record with background noise | P2 | Edge Case | • Noisy environment | 1. Play background music<br>2. Record voice response | • Recording captured<br>• STT may have lower accuracy<br>• System handles noisy audio | Noisy environment |
| TC-3.5-006 | Story 3.5 | Record very long response (>60 seconds) | P2 | Edge Case | • Recording in progress | 1. Start recording<br>2. Speak for 65 seconds | • Recording auto-stops at 60 seconds OR<br>• Warning: "Maximum 60 seconds"<br>• Audio trimmed to 60s | Very long recording |
| TC-3.5-007 | Story 3.5 | Record silence (no speech) | P1 | Error Case | • Mic button clicked | 1. Start recording<br>2. Stay silent for 10 seconds<br>3. Stop recording | • Warning: "No speech detected. Please try again"<br>• Can retry without penalty | Silence (no speech) |
| TC-3.5-008 | Story 3.5 | Microphone disconnected during recording | P1 | Error Case | • Recording started<br>• Unplug microphone | 1. Start recording<br>2. Physically disconnect mic<br>3. Attempt to continue | • Error: "Microphone disconnected"<br>• Recording stopped<br>• Can retry when reconnected | Mic disconnected |

---

### Story 3.6: Verify Answer & Feedback

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-3.6-001 | Story 3.6 | Exact match answer (100% score) | P0 | Normal | • Recording completed<br>• Expected: "I'm fine, thank you" | 1. Student says: "I'm fine, thank you"<br>2. Wait for verification | • Green success banner: "Tốt lắm! 🎉"<br>• Score: 100%<br>• Auto-advance to next line after 2 seconds | User: "I'm fine, thank you"<br>Expected: "I'm fine, thank you" |
| TC-3.6-002 | Story 3.6 | Alternative answer match | P0 | Normal | • Expected: "I'm fine, thank you"<br>• Alt: "I am fine, thanks" | 1. Student says: "I am fine, thanks"<br>2. Wait for verification | • Green success: "Tốt lắm!"<br>• Score: 100%<br>• Auto-advance | User: "I am fine, thanks" (alternative) |
| TC-3.6-003 | Story 3.6 | High match with minor typo (>80% score) | P1 | Normal | • Expected: "I'm fine, thank you" | 1. Student says: "I'm fine, thankyou" (no space)<br>2. Wait for verification | • Green success: "Tốt lắm!"<br>• Score: 90-95%<br>• Auto-advance | User: "I'm fine, thankyou" |
| TC-3.6-004 | Story 3.6 | Partial match (60-79% score) - Retry | P0 | Normal | • Expected: "I'm fine, thank you"<br>• Attempt 1 of 3 | 1. Student says: "I fine, thank you" (missing 'm)<br>2. Wait for verification | • Yellow retry banner: "Thử lại nhé!"<br>• Score: 70-79%<br>• Hint: "Try saying 'I'm fine...'"<br>• Attempts remaining: 2<br>• Mic button enabled for retry | User: "I fine, thank you" |
| TC-3.6-005 | Story 3.6 | Low match (<60% score) - Retry | P1 | Normal | • Expected: "I'm fine, thank you" | 1. Student says: "Hello there"<br>2. Wait for verification | • Yellow retry: "Thử lại nhé!"<br>• Score: 20-40%<br>• Hint: "Try starting with: I'm fine..."<br>• Attempts: 2 remaining | User: "Hello there" |
| TC-3.6-006 | Story 3.6 | Fail after 3 attempts - Auto skip | P0 | Normal | • 3 failed attempts on same line | 1. Attempt 1: Wrong answer (Retry)<br>2. Attempt 2: Wrong answer (Retry)<br>3. Attempt 3: Wrong answer (Fail) | • Red banner: "Đừng lo! Thầy cô sẽ xem lại."<br>• Show correct answer<br>• Auto-advance to next line after 3 seconds<br>• Line marked as skipped | 3 attempts failed |
| TC-3.6-007 | Story 3.6 | Success on 2nd attempt | P1 | Normal | • 1st attempt: 70% (retry) | 1. Retry speaking correct answer<br>2. Get 95% match | • Green success<br>• Score: 95%<br>• Final attempt count: 2<br>• Auto-advance | 2nd attempt success |
| TC-3.6-008 | Story 3.6 | Case-insensitive matching | P2 | Edge Case | • Expected: "I'm fine, thank you" | 1. Student says: "IM FINE THANK YOU" (all caps) | • Success<br>• Score: 100%<br>• Capitalization ignored | All uppercase |
| TC-3.6-009 | Story 3.6 | Punctuation ignored | P2 | Edge Case | • Expected: "I'm fine, thank you" | 1. Student says: "Im fine thank you" (no punctuation) | • Success<br>• Score: 95-100%<br>• Punctuation ignored | No punctuation |
| TC-3.6-010 | Story 3.6 | STT returns empty transcript | P1 | Error Case | • Network/API error | 1. Recording completed<br>2. STT fails/returns empty | • Error: "Không nghe rõ. Vui lòng thử lại."<br>• Does not count as attempt<br>• Can retry immediately | Empty transcript |

---

### Story 3.8: Submit Completed Homework

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-3.8-001 | Story 3.8 | Submit homework with valid name | P0 | Normal | • All tasks completed<br>• On submission form | 1. Enter name: "Nguyen Van A"<br>2. Click "Nộp bài tập" button | • Success screen displayed<br>• Message: "Nộp bài thành công! 🎉"<br>• Submission saved to database<br>• All audio files stored | Name: "Nguyen Van A" |
| TC-3.8-002 | Story 3.8 | Submit without entering name | P0 | Error Case | • All tasks completed<br>• Name field empty | 1. Leave name field empty<br>2. Click "Nộp bài tập" | • Error: "Vui lòng nhập tên của bạn"<br>• Name field highlighted<br>• Form not submitted | Name: "" (empty) |
| TC-3.8-003 | Story 3.8 | Submit with name too short (2 chars) | P1 | Error Case | • All tasks completed | 1. Enter name: "AB"<br>2. Click "Nộp bài tập" | • Error: "Tên phải có ít nhất 3 ký tự"<br>• Form not submitted | Name: "AB" |
| TC-3.8-004 | Story 3.8 | Submit with Vietnamese name (Unicode) | P1 | Normal | • All tasks completed | 1. Enter name: "Nguyễn Văn Ánh"<br>2. Click "Nộp bài tập" | • Success<br>• Vietnamese characters preserved<br>• Diacritics saved correctly | Name: "Nguyễn Văn Ánh" |
| TC-3.8-005 | Story 3.8 | Submit same lesson twice (same student) | P2 | Edge Case | • Student submitted lesson before<br>• Access code: ABC123 | 1. Complete homework again<br>2. Submit with same name | • Success<br>• Previous submission overwritten OR<br>• New submission created<br>• Latest submission used | Same name, 2nd time |
| TC-3.8-006 | Story 3.8 | Submit during network error | P1 | Error Case | • Network disconnected | 1. Complete homework<br>2. Enter name<br>3. Click submit<br>4. Network fails | • Error: "Lỗi kết nối. Vui lòng thử lại."<br>• Data preserved in browser<br>• Can retry when network restored | Network error |
| TC-3.8-007 | Story 3.8 | View submission summary before submit | P2 | Normal | • All tasks completed<br>• On submission form | 1. View summary section | • Total lines completed<br>• Passed: X lines<br>• Skipped: Y lines<br>• Average score: Z% | Summary stats |
| TC-3.8-008 | Story 3.8 | Submit incomplete homework | P1 | Error Case | • Only 2 of 3 tasks completed | 1. Try to submit | • Warning: "Bạn chưa hoàn thành tất cả bài tập"<br>• Option to submit anyway OR forced to complete | Incomplete homework |
| TC-3.8-009 | Story 3.8 | Close browser before submitting | P2 | Edge Case | • Homework completed<br>• Browser closed before submit | 1. Complete all tasks<br>2. Close browser<br>3. Reopen link<br>4. Check progress | • Progress saved in browser OR<br>• Need to redo homework<br>• Audio recordings may be lost | Browser closed |

---

## Epic 4: AI-Powered Conversation Engine

### Story 4.1: Text-to-Speech (Bot Voice)

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-4.1-001 | Story 4.1 | Bot speaks first line | P0 | Normal | • Homework started<br>• Web Speech API supported | 1. Start homework<br>2. Listen to bot | • Audio plays automatically<br>• Clear English voice<br>• Text: "Hello! How are you today?"<br>• Speech completes within 5 seconds | Bot text |
| TC-4.1-002 | Story 4.1 | Replay bot audio | P1 | Normal | • Bot has spoken | 1. Click speaker icon to replay | • Audio plays again<br>• Same voice and speed<br>• Can replay multiple times | Replay feature |
| TC-4.1-003 | Story 4.1 | Bot speaks long sentence (>100 words) | P2 | Edge Case | • Bot line has 150 words | 1. Advance to long bot line<br>2. Listen | • Full sentence spoken<br>• Clear at normal speed<br>• No cutoff or errors | 150-word text |
| TC-4.1-004 | Story 4.1 | TTS fails (API error) | P1 | Error Case | • TTS service down | 1. Advance to bot line<br>2. TTS fails | • Error: "Không thể phát âm thanh"<br>• Text displayed visually<br>• Option to continue or retry | TTS error |
| TC-4.1-005 | Story 4.1 | Browser without TTS support | P1 | Error Case | • Old browser | 1. Access on unsupported browser | • Graceful fallback<br>• Text displayed<br>• Warning about browser compatibility | No TTS support |

---

### Story 4.2: Speech-to-Text (Student Voice)

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-4.2-001 | Story 4.2 | Transcribe clear English speech | P0 | Normal | • Microphone working<br>• Quiet environment | 1. Record: "I'm fine, thank you"<br>2. Wait for transcription | • Transcript: "I'm fine, thank you"<br>• Accuracy: 95-100%<br>• Processing time: <3 seconds | Clear speech |
| TC-4.2-002 | Story 4.2 | Transcribe with Vietnamese accent | P0 | Normal | • Vietnamese speaker | 1. Record with Vietnamese accent | • Transcript generated<br>• Accuracy: 80-95%<br>• Minor pronunciation variations tolerated | Vietnamese accent |
| TC-4.2-003 | Story 4.2 | Transcribe fast speech | P2 | Edge Case | • Speaking very quickly | 1. Record at fast speed | • Transcript may have errors<br>• System attempts transcription<br>• Matching algorithm compensates | Fast speech |
| TC-4.2-004 | Story 4.2 | Transcribe with background noise | P1 | Edge Case | • Noisy environment | 1. Record with music playing | • Transcript generated<br>• Accuracy reduced (60-80%)<br>• Still functional | Background noise |
| TC-4.2-005 | Story 4.2 | STT timeout (>30 seconds processing) | P1 | Error Case | • Large audio file or slow API | 1. Record audio<br>2. Wait for processing<br>3. Times out | • Error: "Xử lý quá lâu. Vui lòng thử lại."<br>• Can retry<br>• Audio not lost | Timeout |

---

## Epic 5: Submission Review & Feedback

### Story 5.1: View Submission List

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-5.1-001 | Story 5.1 | View all submissions for class | P0 | Normal | • Teacher logged in<br>• Class has 10 submissions | 1. Navigate to class detail<br>2. Click "Submissions" tab | • 10 submissions displayed<br>• Each shows: student name, lesson, date, reviewed status<br>• Sorted by newest first | 10 submissions |
| TC-5.1-002 | Story 5.1 | Filter by lesson | P1 | Normal | • Submissions from 3 lessons | 1. Select "Lesson 1" from filter dropdown<br>2. View list | • Only Lesson 1 submissions shown<br>• Other lessons hidden<br>• Count updated | Filter by lesson |
| TC-5.1-003 | Story 5.1 | Filter by review status (unreviewed) | P1 | Normal | • 5 reviewed, 5 unreviewed submissions | 1. Select "Unreviewed" filter<br>2. View list | • Only 5 unreviewed shown<br>• Reviewed submissions hidden | Filter unreviewed |
| TC-5.1-004 | Story 5.1 | Search by student name | P1 | Normal | • Submissions from various students | 1. Enter "Nguyen" in search box<br>2. Press Enter | • Only submissions with "Nguyen" in name shown<br>• Real-time filtering | Search: "Nguyen" |
| TC-5.1-005 | Story 5.1 | View empty submission list | P2 | Edge Case | • Class with no submissions | 1. Navigate to class submissions | • Empty state: "Chưa có bài nộp nào"<br>• Message to wait for students | 0 submissions |

---

### Story 5.2: Listen to Student Audio

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-5.2-001 | Story 5.2 | Play single audio recording | P0 | Normal | • Viewing submission detail<br>• 10 voice records | 1. Click play button on first recording<br>2. Listen to audio | • Audio plays in browser<br>• Playback controls shown (play/pause, seek)<br>• Duration displayed<br>• Clear audio quality | Audio file |
| TC-5.2-002 | Story 5.2 | Play all recordings in sequence | P1 | Normal | • Viewing submission | 1. Click "Play All" button<br>2. Listen | • First audio plays<br>• Automatically advances to next<br>• Continues through all 10 recordings<br>• Can pause/resume | 10 recordings |
| TC-5.2-003 | Story 5.2 | View transcript alongside audio | P0 | Normal | • Playing audio | 1. Play recording<br>2. View transcript section | • Transcript displayed<br>• Expected answer shown<br>• Match score shown<br>• Differences highlighted (if any) | Transcript + audio |
| TC-5.2-004 | Story 5.2 | Adjust playback speed | P2 | Normal | • Audio playing | 1. Click speed control<br>2. Select 0.5x | • Audio slows to half speed<br>• Pitch maintained<br>• Options: 0.5x, 0.75x, 1x, 1.25x, 1.5x | Slow playback |
| TC-5.2-005 | Story 5.2 | Audio file corrupted/missing | P1 | Error Case | • Audio file deleted or corrupted | 1. Click play on corrupted recording | • Error: "Audio file unavailable"<br>• Transcript still visible<br>• Can continue to next recording | Corrupted file |
| TC-5.2-006 | Story 5.2 | Download audio file | P2 | Normal | • Viewing recording | 1. Click download icon<br>2. Save file | • WebM/MP3 file downloaded<br>• Filename: student-name-line-1.webm<br>• Can play in media player | Download audio |

---

### Story 5.3: Add Teacher Comment

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-5.3-001 | Story 5.3 | Add comment to submission | P0 | Normal | • Teacher viewing submission | 1. Scroll to comment section<br>2. Enter: "Good job! Practice pronunciation of 'thank you'"<br>3. Click "Save Comment" | • Comment saved<br>• Success message shown<br>• Comment visible on submission<br>• Timestamp added | Comment text |
| TC-5.3-002 | Story 5.3 | Edit existing comment | P1 | Normal | • Comment already exists | 1. Click "Edit" on comment<br>2. Change text<br>3. Click "Save" | • Comment updated<br>• Edit timestamp added<br>• History preserved (optional) | Edit comment |
| TC-5.3-003 | Story 5.3 | Delete comment | P2 | Normal | • Comment exists | 1. Click "Delete" button<br>2. Confirm deletion | • Comment removed<br>• Confirmation: "Comment deleted" | Delete comment |
| TC-5.3-004 | Story 5.3 | Add comment with special characters | P2 | Edge Case | • Viewing submission | 1. Enter comment with emoji: "Great! 🎉 Keep practicing 👍"<br>2. Save | • Comment saved<br>• Emoji displayed correctly | Emoji in comment |
| TC-5.3-005 | Story 5.3 | Add very long comment (>2000 chars) | P2 | Error Case | • Viewing submission | 1. Enter 2001 character comment<br>2. Click Save | • Error: "Comment too long (max 2000 characters)"<br>• Character count shown<br>• Comment not saved | 2001 chars |

---

### Story 5.7: Mark as Reviewed

| ID | User Story | Title | Priority | Type | Preconditions | Test Steps | Expected Result | Test Data |
|----|-----------|-------|----------|------|---------------|------------|----------------|-----------|
| TC-5.7-001 | Story 5.7 | Mark single submission as reviewed | P0 | Normal | • Viewing submission<br>• Status: Unreviewed | 1. Click "Mark as Reviewed" button<br>2. Confirm | • Status changed to "Reviewed"<br>• Green checkmark displayed<br>• Reviewed date added<br>• Button changes to "Mark as Unreviewed" | Mark reviewed |
| TC-5.7-002 | Story 5.7 | Bulk mark 5 submissions as reviewed | P1 | Normal | • Submission list<br>• 5 submissions selected | 1. Check boxes for 5 submissions<br>2. Click "Bulk Actions" → "Mark as Reviewed"<br>3. Confirm | • All 5 marked as reviewed<br>• Success: "5 submissions marked as reviewed"<br>• List updated | Bulk action (5) |
| TC-5.7-003 | Story 5.7 | Unmark as reviewed | P2 | Normal | • Submission marked as reviewed | 1. Click "Mark as Unreviewed"<br>2. Confirm | • Status changed to "Unreviewed"<br>• Reviewed date removed | Unmark reviewed |
| TC-5.7-004 | Story 5.7 | Filter to show only unreviewed | P1 | Normal | • 10 submissions (3 unreviewed) | 1. Select filter: "Unreviewed"<br>2. View list | • Only 3 unreviewed shown<br>• Count badge: "3 unreviewed" | Filter unreviewed |
| TC-5.7-005 | Story 5.7 | Bulk mark all submissions | P2 | Normal | • 20 submissions in list | 1. Click "Select All" checkbox<br>2. Click "Mark All as Reviewed"<br>3. Confirm | • All 20 marked<br>• Progress indicator shown<br>• Success message | Bulk all (20) |

---

## Test Execution Tracking

### Execution Template

Copy this table to track test execution:

| Test ID | Status | Executed By | Date | Browser/Device | Actual Result | Defects | Notes |
|---------|--------|-------------|------|----------------|---------------|---------|-------|
| TC-1.1-001 | ⏳ Not Started | | | | | | |
| TC-1.1-002 | ✅ Pass | QA1 | 2026-01-15 | Chrome 120 | As expected | - | |
| TC-1.1-004 | ❌ Fail | QA2 | 2026-01-15 | Safari 17 | No error shown | BUG-001 | Validation missing |
| TC-3.5-001 | 🚧 Blocked | | | | | | Mic hardware issue |

### Status Legend

- ⏳ **Not Started:** Test not executed yet
- ✅ **Pass:** Test passed, expected result matched
- ❌ **Fail:** Test failed, defect found
- 🚧 **Blocked:** Cannot execute (dependency missing)
- ⚠️ **Partial:** Some steps passed, some failed
- 🔄 **Retest:** Failed previously, needs retest

### Test Metrics

Track these metrics weekly:

- **Total Test Cases:** [COUNT]
- **Executed:** [COUNT] ([%])
- **Passed:** [COUNT] ([%])
- **Failed:** [COUNT] ([%])
- **Blocked:** [COUNT] ([%])
- **Pass Rate:** [PASS / EXECUTED]%
- **Defect Density:** [DEFECTS / EXECUTED]

### Priority Execution Order

**Week 1-2 (Pre-Alpha):**

- All P0 test cases (Critical path)
- Focus: TC-1.1-*, TC-3.1-*, TC-3.5-*, TC-3.6-*, TC-3.8-*

**Week 3-4 (Alpha):**

- All P1 test cases (High priority)
- Complete E2E scenarios

**Week 5-6 (Beta):**

- P2 test cases (Medium priority)
- Edge cases and error scenarios

**Week 7-8 (MVP Release):**

- P3 test cases (Low priority)
- Regression testing
- Cross-browser testing

---

## Related Documentation

- [Test Strategy](./test-strategy.md)
- [User Stories](../PM+BA/user-stories.md)
- [User Flows](../PM+BA/user-flows/)
- [API Documentation](../developer/api-documentation.md)

---

**Status:** ✅ Ready for Test Execution  
**Last Updated:** January 15, 2026  
**Next Review:** After Each Sprint
