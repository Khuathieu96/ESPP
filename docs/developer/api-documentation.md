# API Documentation

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Base URL:** `/api`  
**Last Updated:** January 14, 2026

---

## Table of Contents

1. [Authentication](#authentication)
2. [Course Management](#course-management)
3. [Lesson Management](#lesson-management)
4. [Homework & Tasks](#homework--tasks)
5. [Class Management](#class-management)
6. [Student Access (Public)](#student-access-public)
7. [Speech Services](#speech-services)
8. [Submission Management](#submission-management)
9. [Error Handling](#error-handling)
10. [Rate Limiting](#rate-limiting)

---

## Authentication

All teacher/admin endpoints require authentication via NextAuth.js session.

### Login

```http
POST /api/auth/signin
Content-Type: application/json

{
  "email": "teacher@example.com",
  "password": "password123"
}
```

**Response:**


```json
{
  "user": {
    "id": "user_id",
    "email": "teacher@example.com",
    "role": "teacher",
    "name": "Teacher Name"
  },
  "expires": "2026-01-21T10:00:00.000Z"
}
```

### Get Session

```http
GET /api/auth/session
```


**Response:**

```json
{
  "user": {
    "id": "user_id",
    "email": "teacher@example.com",
    "role": "teacher"
  }
}
```

### Logout

```http
POST /api/auth/signout
```

---

## Course Management

### List Courses (Teacher)

```http
GET /api/courses
Authorization: Required (Teacher/Admin)
```


**Query Parameters:**

- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)

- `search` (optional): Search in title/description

**Response:**

```json
{
  "courses": [
    {
      "id": "course_id",
      "title": "Basic English A1",
      "description": "Beginner course",
      "createdAt": "2026-01-10T10:00:00Z",
      "lessonsCount": 10
    }
  ],
  "pagination": {
    "page": 1,
    "totalPages": 5,
    "totalItems": 100
  }
}
```

### Get Course Details

```http
GET /api/courses/:id

Authorization: Required (Teacher/Admin)
```

**Response:**

```json
{
  "id": "course_id",
  "title": "Basic English A1",
  "description": "Beginner course",
  "teacherId": "teacher_id",
  "lessons": [
    {
      "id": "lesson_id",
      "title": "Lesson 1: Greetings",
      "order": 1,
      "hasHomework": true
    }
  ],
  "classes": [
    {
      "id": "class_id",
      "name": "Monday 7PM - A2",
      "accessCode": "ABC123"
    }
  ],
  "createdAt": "2026-01-10T10:00:00Z"
}
```

### Create Course

```http
POST /api/courses
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "title": "Intermediate English B1",

  "description": "For intermediate learners"
}
```


**Validation:**

- `title`: Required, 3-200 characters
- `description`: Optional, max 2000 characters

**Response:**

```json
{
  "id": "new_course_id",
  "title": "Intermediate English B1",
  "description": "For intermediate learners",
  "teacherId": "teacher_id",
  "createdAt": "2026-01-14T10:00:00Z"
}
```

### Update Course

```http
PATCH /api/courses/:id
Authorization: Required (Owner Teacher/Admin)
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description"
}
```

### Delete Course

```http

DELETE /api/courses/:id
Authorization: Required (Owner Teacher/Admin)
```

**Note:** Soft delete. Sets `isDeleted: true` instead of removing.

**Response:**

```json
{
  "message": "Course deleted successfully"
}
```


### Duplicate Course

```http
POST /api/courses/:id/duplicate
Authorization: Required (Teacher/Admin)
```

**Response:**

```json
{
  "id": "duplicated_course_id",
  "title": "Basic English A1 (Copy)",
  "originalId": "original_course_id"
}
```

---

## Lesson Management


### List Lessons (for Course)

```http
GET /api/courses/:courseId/lessons
Authorization: Required (Teacher/Admin)
```

**Response:**

```json
{
  "lessons": [
    {
      "id": "lesson_id",
      "title": "Lesson 1: Greetings",
      "order": 1,
      "content": "# Greetings\n\nBasic greetings...",
      "hasHomework": true,
      "createdAt": "2026-01-10T10:00:00Z"
    }
  ]
}

```

### Get Lesson Details

```http
GET /api/lessons/:id
Authorization: Required (Teacher/Admin)
```

**Response:**

```json
{
  "id": "lesson_id",
  "courseId": "course_id",
  "title": "Lesson 1: Greetings",
  "content": "# Greetings\n\nBasic greetings...",
  "order": 1,
  "homework": {
    "id": "homework_id",
    "title": "Practice Greetings",
    "tasks": [
      {
        "id": "task_id",
        "title": "Task 1: Basic Greeting",
        "order": 1,
        "scriptLinesCount": 4
      }
    ]
  },
  "createdAt": "2026-01-10T10:00:00Z"
}
```

### Create Lesson

```http
POST /api/courses/:courseId/lessons

Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "title": "Lesson 2: Introducing Yourself",

  "content": "# Introducing Yourself\n\nLearn to introduce...",
  "order": 2
}
```

**Validation:**

- `title`: Required, 3-200 characters
- `content`: Required, max 10000 characters (Markdown)
- `order`: Required, positive integer

**Response:**

```json
{
  "id": "new_lesson_id",
  "title": "Lesson 2: Introducing Yourself",
  "order": 2,
  "createdAt": "2026-01-14T10:00:00Z"
}
```

### Update Lesson

```http
PATCH /api/lessons/:id
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content",
  "order": 3
}
```

### Delete Lesson

```http
DELETE /api/lessons/:id
Authorization: Required (Teacher/Admin)
```

**Note:** Cascades to homework, tasks, and script lines.


### Reorder Lessons

```http
POST /api/courses/:courseId/lessons/reorder
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "lessonIds": ["lesson_id_1", "lesson_id_2", "lesson_id_3"]
}
```

**Response:**

```json
{
  "message": "Lessons reordered successfully"
}
```

---

## Homework & Tasks


### Create Homework for Lesson

```http
POST /api/lessons/:lessonId/homework
Authorization: Required (Teacher/Admin)

Content-Type: application/json

{
  "title": "Practice Greetings",
  "instructions": "Thực hành hội thoại với bot"
}
```

**Validation:**

- One homework per lesson
- `title`: Required, 3-200 characters
- `instructions`: Optional, max 1000 characters

**Response:**

```json
{
  "id": "homework_id",
  "lessonId": "lesson_id",
  "title": "Practice Greetings",
  "instructions": "Thực hành hội thoại với bot",
  "createdAt": "2026-01-14T10:00:00Z"
}
```

### Update Homework

```http
PATCH /api/homework/:id
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "title": "Updated title",
  "instructions": "Updated instructions"
}

```

### Add Task to Homework

```http

POST /api/homework/:homeworkId/tasks
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "title": "Task 2: Asking Questions",
  "order": 2
}
```

**Validation:**

- Max 10 tasks per homework
- `title`: Required, 3-200 characters
- `order`: Required, positive integer

**Response:**

```json
{
  "id": "task_id",
  "homeworkId": "homework_id",
  "title": "Task 2: Asking Questions",
  "order": 2,
  "createdAt": "2026-01-14T10:00:00Z"
}
```

### Add Script Lines to Task

```http
POST /api/tasks/:taskId/script-lines
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{

  "lines": [
    {
      "speaker": "bot",
      "text": "What is your name?",
      "order": 1
    },
    {

      "speaker": "student",
      "text": "My name is [name]",
      "expectedAnswer": "My name is John",
      "alternatives": ["I am John", "I'm John"],
      "order": 2
    }
  ]
}
```

**Validation:**

- `speaker`: Required, "bot" or "student"
- `text`: Required, max 500 characters
- `expectedAnswer`: Required if speaker is "student"
- `alternatives`: Optional array, max 5 items
- `order`: Required, positive integer

**Response:**

```json
{
  "scriptLines": [
    {
      "id": "line_id_1",
      "speaker": "bot",
      "text": "What is your name?",
      "order": 1
    },
    {
      "id": "line_id_2",
      "speaker": "student",
      "expectedAnswer": "My name is John",
      "alternatives": ["I am John", "I'm John"],
      "order": 2
    }
  ]
}
```

### Reorder Script Lines

```http
POST /api/tasks/:taskId/script-lines/reorder
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "lineIds": ["line_id_2", "line_id_1", "line_id_3"]
}
```

### Update Script Line

```http
PATCH /api/script-lines/:id
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "text": "Updated text",
  "expectedAnswer": "Updated expected answer",
  "alternatives": ["Alt 1", "Alt 2"]
}
```


### Delete Script Line

```http
DELETE /api/script-lines/:id
Authorization: Required (Teacher/Admin)
```

---

## Class Management

### List Classes (Teacher)

```http
GET /api/classes
Authorization: Required (Teacher/Admin)
```

**Response:**

```json
{
  "classes": [

    {
      "id": "class_id",
      "name": "Monday 7PM - A2",
      "courseName": "Basic English A1",
      "accessCode": "ABC123",
      "studentsCount": 15,
      "unlockedLessonsCount": 3,
      "createdAt": "2026-01-10T10:00:00Z"
    }
  ]
}
```

### Get Class Details

```http
GET /api/classes/:id
Authorization: Required (Teacher/Admin)
```

**Response:**

```json
{
  "id": "class_id",
  "name": "Monday 7PM - A2",
  "courseId": "course_id",
  "courseName": "Basic English A1",
  "accessCode": "ABC123",
  "teacherId": "teacher_id",
  "lessons": [
    {
      "lessonId": "lesson_id",
      "title": "Lesson 1: Greetings",
      "order": 1,
      "isUnlocked": true,

      "unlockDate": "2026-01-10T10:00:00Z",
      "submissionsCount": 12
    }
  ],

  "createdAt": "2026-01-10T10:00:00Z"
}
```

### Create Class

```http
POST /api/classes
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "name": "Tuesday 8PM - B1",
  "courseId": "course_id"
}
```

**Validation:**

- `name`: Required, 3-200 characters
- `courseId`: Required, must exist and belong to teacher

**Response:**

```json
{
  "id": "new_class_id",
  "name": "Tuesday 8PM - B1",
  "courseId": "course_id",
  "accessCode": "XYZ789",
  "createdAt": "2026-01-14T10:00:00Z"
}
```

**Note:** Access code is auto-generated (6 chars, A-Z0-9, unique).

### Update Class

```http

PATCH /api/classes/:id
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "name": "Updated Class Name"
}
```

### Delete Class

```http
DELETE /api/classes/:id
Authorization: Required (Teacher/Admin)
```

### Unlock Lesson for Class

```http
POST /api/classes/:classId/lessons/:lessonId/unlock
Authorization: Required (Teacher/Admin)
```


**Response:**


```json
{
  "message": "Lesson unlocked successfully",
  "unlockDate": "2026-01-14T10:00:00Z"
}
```

### Lock Lesson for Class

```http
POST /api/classes/:classId/lessons/:lessonId/lock
Authorization: Required (Teacher/Admin)
```

### Get QR Code

```http
GET /api/classes/:id/qr
Authorization: Required (Teacher/Admin)
```


**Query Parameters:**

- `size` (optional): QR code size in pixels (default: 256)

**Response:**

```json
{
  "qrCodeDataUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUg...",
  "url": "https://app.example.com/practice/ABC123"
}
```

---

## Student Access (Public)

**Note:** No authentication required for student endpoints.


### Validate Access Code

```http
GET /api/practice/:accessCode
```

**Response (Valid):**

```json
{
  "valid": true,
  "class": {
    "id": "class_id",
    "name": "Monday 7PM - A2",

    "courseName": "Basic English A1",
    "unlockedLessons": [
      {
        "id": "lesson_id",
        "title": "Lesson 1: Greetings",
        "order": 1,
        "hasHomework": true
      }
    ]
  }
}
```

**Response (Invalid):**

```json
{
  "valid": false,
  "error": "Invalid access code"
}
```

### Get Lesson Content (Student)

```http
GET /api/practice/:accessCode/lessons/:lessonId
```

**Response:**

```json
{
  "lesson": {
    "id": "lesson_id",
    "title": "Lesson 1: Greetings",
    "content": "# Greetings\n\nBasic greetings...",
    "homework": {
      "id": "homework_id",

      "title": "Practice Greetings",
      "instructions": "Thực hành hội thoại với bot",
      "tasks": [
        {
          "id": "task_id",
          "title": "Task 1: Basic Greeting",
          "order": 1,
          "scriptLines": [
            {
              "id": "line_id_1",
              "speaker": "bot",
              "text": "Hello! How are you today?",
              "order": 1
            },
            {
              "id": "line_id_2",
              "speaker": "student",
              "expectedAnswer": "I'm fine, thank you",
              "alternatives": ["I am fine, thanks", "I'm good"],
              "order": 2
            }
          ]
        }
      ]

    }
  }
}
```

**Error (Lesson locked):**

```json

{
  "error": "This lesson is not unlocked yet",
  "code": "LESSON_LOCKED"
}
```

---

## Speech Services

### Text-to-Speech

```http
POST /api/speech/tts
Content-Type: application/json


{
  "text": "Hello! How are you today?",
  "language": "en-US"
}
```

**Response:**


```json
{
  "audioUrl": "data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAA...",
  "duration": 2.5
}

```

**Notes:**

- For testing: Uses Web Speech API (client-side)
- For production: Uses OpenAI TTS API
- Rate limit: 100 requests/minute per IP

### Speech-to-Text

```http
POST /api/speech/stt
Content-Type: multipart/form-data

audio: [audio blob]
language: en-US
```


**Response:**

```json
{
  "transcript": "I'm fine, thank you",
  "confidence": 0.95,
  "duration": 1.8
}

```

**Validation:**

- Max audio duration: 60 seconds
- Supported formats: webm, mp3, wav, opus
- Max file size: 10MB

**Notes:**


- For testing: Uses Web Speech API (client-side)
- For production: Uses OpenAI Whisper API

### Verify Answer

```http
POST /api/speech/verify
Content-Type: application/json

{
  "userAnswer": "I'm fine, thank you",
  "expectedAnswer": "I'm fine, thank you",
  "alternatives": ["I am fine, thanks", "I'm good"]
}
```

**Response:**

```json
{
  "match": true,
  "score": 95,
  "hint": null
}
```

**Response (Retry):**

```json
{

  "match": false,
  "score": 65,
  "hint": "Try saying 'I'm fine, thank you'"
}
```


**Algorithm:**

1. Exact match: score = 100
2. Alternative match: score = 100
3. Fuzzy match (Levenshtein distance): score = 0-100
4. Threshold: 80% to pass

---

## Submission Management

### Submit Homework

```http
POST /api/practice/:accessCode/lessons/:lessonId/submit
Content-Type: multipart/form-data

studentName: Nguyen Van A
voiceRecords: [
  {
    taskId: task_id,

    scriptLineId: line_id,
    audio: [blob],
    transcript: "I'm fine, thank you",
    expectedAnswer: "I'm fine, thank you",
    matchScore: 95,
    attempts: 1,

    wasSkipped: false
  }
]
```

**Validation:**

- `studentName`: Required, 3-100 characters
- `voiceRecords`: Required, must match all student script lines
- Each audio: Max 60 seconds, max 10MB

**Response:**

```json
{
  "submissionId": "submission_id",
  "message": "Homework submitted successfully",
  "submittedAt": "2026-01-14T10:00:00Z",
  "stats": {
    "totalLines": 10,
    "passedLines": 8,
    "skippedLines": 2,
    "averageScore": 87
  }
}
```

### List Submissions (Teacher)

```http
GET /api/classes/:classId/submissions
Authorization: Required (Teacher/Admin)

```

**Query Parameters:**

- `lessonId` (optional): Filter by lesson
- `isReviewed` (optional): Filter by review status
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**

```json
{
  "submissions": [
    {
      "id": "submission_id",
      "studentName": "Nguyen Van A",
      "lessonTitle": "Lesson 1: Greetings",
      "submittedAt": "2026-01-14T10:00:00Z",
      "isReviewed": false,
      "stats": {
        "totalLines": 10,
        "passedLines": 8,
        "averageScore": 87
      }
    }
  ],
  "pagination": {
    "page": 1,
    "totalPages": 3,
    "totalItems": 45
  }
}
```

### Get Submission Details

```http
GET /api/submissions/:id
Authorization: Required (Teacher/Admin)
```

**Response:**


```json
{
  "id": "submission_id",
  "studentName": "Nguyen Van A",
  "classId": "class_id",
  "lessonId": "lesson_id",
  "lessonTitle": "Lesson 1: Greetings",
  "submittedAt": "2026-01-14T10:00:00Z",
  "isReviewed": false,
  "teacherComment": null,
  "voiceRecords": [
    {
      "id": "record_id",
      "taskTitle": "Task 1: Basic Greeting",
      "scriptLine": {

        "speaker": "student",
        "expectedAnswer": "I'm fine, thank you"
      },
      "audioUrl": "/api/audio/record_id",
      "transcript": "I'm fine, thank you",
      "matchScore": 95,
      "attempts": 1,
      "wasSkipped": false,
      "duration": 1.8
    }
  ],
  "stats": {
    "totalLines": 10,
    "passedLines": 8,
    "skippedLines": 2,
    "averageScore": 87
  }
}
```

### Get Audio Recording

```http
GET /api/audio/:recordId
Authorization: Required (Teacher/Admin)
```

**Response:**

- Content-Type: audio/webm or audio/mpeg
- Binary audio stream

### Add Teacher Comment


```http
POST /api/submissions/:id/comments
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "comment": "Good job! Practice more on pronunciation."
}
```

**Response:**

```json
{

  "message": "Comment added successfully",
  "comment": "Good job! Practice more on pronunciation."
}
```


### Mark as Reviewed

```http
PATCH /api/submissions/:id/review
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "isReviewed": true
}
```

### Bulk Review

```http
POST /api/submissions/bulk-review
Authorization: Required (Teacher/Admin)
Content-Type: application/json

{
  "submissionIds": ["id1", "id2", "id3"],
  "isReviewed": true
}
```

**Response:**

```json
{
  "message": "3 submissions marked as reviewed",
  "updatedCount": 3
}
```

### Download Submissions (CSV)

```http
GET /api/classes/:classId/submissions/export
Authorization: Required (Teacher/Admin)
```

**Query Parameters:**

- `lessonId` (optional): Filter by lesson
- `format`: "csv" or "json"

**Response:**

- Content-Type: text/csv or application/json
- CSV format: Student Name, Lesson, Submitted At, Average Score, Reviewed

---


## Error Handling

### Standard Error Response

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "validation error message"
  }

}
```

### HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | Success | Resource retrieved |

| 201 | Created | Resource created |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Not logged in |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate resource |
| 422 | Unprocessable Entity | Invalid data |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |

### Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Input validation failed |
| `UNAUTHORIZED` | Authentication required |
| `FORBIDDEN` | Insufficient permissions |
| `NOT_FOUND` | Resource not found |
| `DUPLICATE` | Resource already exists |
| `LESSON_LOCKED` | Lesson not unlocked |
| `INVALID_ACCESS_CODE` | Invalid class access code |
| `MAX_TASKS_EXCEEDED` | Max 10 tasks per homework |
| `MAX_ALTERNATIVES_EXCEEDED` | Max 5 alternatives per line |
| `AUDIO_TOO_LARGE` | Audio file exceeds 10MB |
| `RATE_LIMIT_EXCEEDED` | Too many requests |

### Example Error Responses

**Validation Error:**

```json
{
  "error": "Validation failed",
  "code": "VALIDATION_ERROR",
  "details": {
    "title": "Title must be at least 3 characters",
    "order": "Order must be a positive integer"
  }
}
```

**Unauthorized:**

```json
{
  "error": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

**Forbidden:**

```json
{
  "error": "You do not have permission to access this resource",
  "code": "FORBIDDEN"
}
```

---

## Rate Limiting

### Limits

| Endpoint Pattern | Limit | Window |
|-----------------|-------|--------|
| `/api/auth/*` | 10 requests | 1 minute |
| `/api/speech/stt` | 100 requests | 1 minute |
| `/api/speech/tts` | 100 requests | 1 minute |
| `/api/practice/*` (student) | 300 requests | 1 minute |
| `/api/*` (authenticated) | 1000 requests | 1 minute |

### Rate Limit Headers

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 87
X-RateLimit-Reset: 1705233600
```

### Rate Limit Exceeded Response

```json
{
  "error": "Rate limit exceeded. Please try again later.",
  "code": "RATE_LIMIT_EXCEEDED",
  "retryAfter": 60
}
```

---

## Related Documentation

- [Architecture Overview](./architecture-overview.md)
- [Database Schema](./database-schema.md)
- [Setup Guide](./setup-guide.md)

---

**Status:** ✅ Production Ready  
**Last Updated:** January 14, 2026
