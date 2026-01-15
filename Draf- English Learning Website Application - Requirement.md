English Learning Website Application - Planning Document
This is a comprehensive project! Let me help you plan this homework/speaking practice application. I'll break it down into a structured plan.

📋 Project Overview
Application Name: English Speaking Practice Platform Core Purpose: Help students practice speaking English through AI-guided conversations based on teacher-prepared scripts, with voice recording for teacher review.

🏗️ System Architecture

1. User Roles & Permissions
Role Permissions
Administrator Full system access, manage all users, courses, classes, view analytics
Teacher Create/manage courses, lessons, homework, classes; review student submissions; unlock lessons
Teaching Assistant View assigned classes, review student submissions, assist teachers
Student (Client) Access lessons via link/QR, complete homework, submit voice recordings (no account needed in v1)
2. Core Objects/Entities
Code
┌─────────────────────────────────────────────────────────────────────┐
│                        DATA MODEL OVERVIEW                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Teacher ─────┬───── Course (many) ────── Lesson (many)            │
│               │           │                    │                    │
│               │           │                    └── Homework         │
│               │           │                          │              │
│               └───── Class ────────────────── Task (many)          │
│                        │                          │                 │
│                        │                    Conversation Script     │
│                        │                          │                 │
│                        └───── Student Submissions (voice records)  ��
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
 Updated Student Flow with Vietnamese UI
Code
┌─────────────────────────────────────────────────────────────────┐
│              STUDENT HOMEWORK FLOW (Vietnamese UI)               │
├──────────────────────────────────────────────────────���──────────┤
│                                                                  │
│  ┌─────────────────────────────────────┐                        │
│  │  📱 Quét mã QR / Nhấn vào link      │                        │
│  └──────────────────┬──────────────────┘                        │
│                     │                                            │
│                     ▼                                            │
│  ┌─────────────────────────────────────┐                        │
│  │  📖 Xem nội dung bài học            │                        │
│  │  (Tóm tắt bài giảng offline)        │                        │
│  └──────────────────┬──────────────────┘                        │
│                     │                                            │
│                     ▼                                            │
│  ┌─────────────────────────────────────┐                        │
│  │  🎤 Cho phép microphone              │                        │
│  │  "Cần quyền truy cập microphone"    │                        │
│  └──────────────────┬──────────────────┘                        │
│                     │                                            │
│                     ▼                                            │
│  ┌─────────────────────────────────────┐                        │
│  │  🗣️ Bài tập 1 / 3                   │                        │
│  │                                      │                        │
│  │  Bot:  "Hello!  How are you today?"   │                        │
│  │                                      │                        │
│  │  ┌─────────────────────────────┐    │                        │
│  │  │     🎙️ Nhấn để nói          │    │                        │
│  │  └─────────────────────────────┘    │                        │
│  │                                      │                        │
│  │  Còn 3 lần thử                       │                        │
│  └──────────────────┬──────────────────┘                        │
│                     │                                            │
│              ┌──────┴──────┐                                     │
│              │             │                                     │
│         ≥80% ▼        <80% ▼                                     │
│     ┌───────────┐  ┌──��──────────────┐                          │
│     │ Tốt lắm!  │  │ Thử lại nhé!     │                          │
│     │    🎉     │  │ Gợi ý: "I'm..." │                          │
│     └─────┬─────┘  └────────┬────────┘                          │
│           │                 │                                    │
│           │          (sau 3 lần)                                 │
│           │                 │                                    │
│           ▼                 ▼                                    │
│  ┌─────────────────────────────────────┐                        │
│  │  Câu tiếp theo / Bài tiếp theo      │                        │
│  └──────────────────┬──────────────────┘                        │
│                     │                                            │
│              (hoàn thành tất cả)                                 │
│                     │                                            │
│                     ▼                                            │
│  ┌─────────────────────────────────────┐                        │
│  │  📝 Nhập tên của bạn                │                        │
│  │  ┌─────────────────────────────┐    │                        │
│  │  │ Nguyễn Văn A                │    │                        │
│  │  └─────────────────────────────┘    │                        │
│  │                                      │                        │
│  │  ┌─────────────────────────────┐    │                        │
│  │  │       Nộp bài tập           │    │                        │
│  │  └─────────────────────────────┘    │                        │
│  └──────────────────┬──────────────────┘                        │
│                     │                                            │
│                     ▼                                            │
│  ┌─────────────────────────────────────┐                        │
│  │  ✅ Nộp bài thành công! 🎉          │                        │
│  └─────────────────────────────────────┘                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

📊 Detailed Entity Design
Entity Relationships
Code
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Teacher    │────<│    Course    │────<│   Lesson     │
└──────────────┘     └──────────────┘     └──────────────┘
       │                                         │
       │                                         │
       ▼                                         ▼
┌──────────────┐                         ┌──────────────┐
│    Class     │                         │   Homework   │
│  (course_id) │                         └──────────────┘
└──────────────┘                                │
       │                                        │
       │                                        ▼
       │                                 ┌──────────────┐
       │                                 │    Task      │
       │                                 │(conversation)│
       │                                 └──────────────┘
       │                                        │
       ▼                                        ▼
┌──────────────────────────────────────────────────────┐
│              Student Submission                       │
│  (student_name, class_id, lesson_id, voice_records)  │
└──────────────────────────────────────────────────────┘
Database Schema (Simplified)
SQL
-- Users (for admin, teacher, teaching assistant)
users {
  id, email, password, role, name, created_at
}

-- Courses
courses {
  id, teacher_id, title, description, created_at
}

-- Lessons
lessons {
  id, course_id, title, content (lecture summary), order, created_at
}

-- Homework
homeworks {
  id, lesson_id, title, instructions, created_at
}

-- Tasks (conversation scripts)
tasks {
  id, homework_id, order, title
}

-- Conversation Scripts (each line in the conversation)
script_lines {
  id, task_id, order, speaker (bot/student), text, is_bot_line
}

-- Classes
classes {
  id, teacher_id, course_id, name, access_code, created_at
}

-- Class Lessons (unlocked lessons per class)
class_lessons {
  id, class_id, lesson_id, is_unlocked, unlock_date
}

-- Student Submissions
submissions {
  id, class_id, lesson_id, student_name, submitted_at
}

-- Voice Records
voice_records {
  id, submission_id, task_id, script_line_id, audio_url,
  transcript, match_rate, attempts, created_at
}
🔄 User Flow Diagrams
Teacher Flow
Code
┌─────────────────────────────────────────────────────────────────┐
│                        TEACHER WORKFLOW                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Login ──► 2. Create Course ──► 3. Add Lessons               │
│                                          │                       │
│                                          ▼                       │
│                                    4. Create Homework            │
│                                          │                       │
│                                          ▼                       │
│                                    5. Add Tasks with             │
│                                       Conversation Scripts       │
│                                          │                       │
│                                          ▼                       │
│  6. Create Class ◄───────────────────────┘                      │
│        │                                                         │
│        ▼                                                         │
│  7. After offline class ──► 8. Unlock Lesson                    │
│                                    │                             │
│                                    ▼                             │
│                             9. Share QR/Link                     │
│                                    │                             │
│                                    ▼                             │
│                            10. Review Submissions                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
Student Flow
Code
┌─────────────────────────────────────────────────────────────────┐
│                        STUDENT WORKFLOW                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Scan QR / Click Link                                        │
│           │                                                      │
│           ▼                                                      │
│  2. View Lesson Content (Lecture Summary)                       │
│           │                                                      │
│           ▼                                                      │
│  3. Start Homework ──► Grant Microphone Permission              │
│           │                                                      │
│           ▼                                                      │
│  4. Task 1: Conversation with AI Bot                            │
│           │                                                      │
│           ├──► Bot speaks first (script line)                   │
│           │                                                      │
│           ├──► Student responds via voice                       │
│           │         │                                            │
│           │         ▼                                            │
│           │    AI verifies answer                                │
│           │         │                                            │
│           │    ┌────┴────┐                                       │
│           │    │         │                                       │
│           │  ≥80%      <80%                                      │
│           │    │         │                                       │
│           │    ▼         ▼                                       │
│           │  Next    Retry (max 3x)                             │
│           │  Line        │                                       │
│           │              ▼                                       │
│           │         Skip to next                                 │
│           │                                                      │
│  5. Complete all tasks                                          │
│           │                                                      │
│           ▼                                                      │
│  6. Enter Name ──► Submit All Voice Records                     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
🎯 Homework Conversation Logic
Code
┌─────────────────────────────────────────────────────────────────┐
│              AI CONVERSATION VERIFICATION FLOW                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│                    ┌──────────────┐                              │
│                    │  Bot Speaks  │                              │
│                    │ (Script Line)│                              │
│                    └──────┬───────┘                              │
│                           │                                      │
│                           ▼                                      │
│                    ┌──────────────┐                              │
│                    │Student Speaks│                              │
│                    │  (via mic)   │                              │
│                    └──────┬───────┘                              │
│                           │                                      │
│                           ▼                                      │
│              ┌────────────────────────┐                          │
│              │  Speech-to-Text (STT)  │                          │
│              │  Convert voice → text  │                          │
│              └───────────┬────────────┘                          │
│                          │                                       │
│                          ▼                                       │
│              ┌────────────────────────┐                          │
│              │   Compare with Script  │                          │
│              │   Calculate Match Rate │                          │
│              └───────────┬────────────┘                          │
│                          │                                       │
│           ┌──────────────┼──────────────┐                        │
│           │              │              │                        │
│           ▼              ▼              ▼                        │
│      ┌────────┐    ┌──────────┐   ┌──────────┐                   │
│      │ ≥ 80%  │    │  < 80%   │   │ 3 fails  │                   │
│      │  PASS  │    │  RETRY   │   │   SKIP   │                   │
│      └───┬────┘    └────┬─────┘   └────┬─────┘                   │
│          │              │              │                         │
│          │              ▼              │                         │
│          │    ┌─────────────────┐      │                         │
│          │    │ Show hint/guide │      │                         │
│          │    │ "Try saying..." │      │                         │
│          │    └─────────────────┘      │                         │
│          │                             │                         │
│          └──────────────┬──────────────┘                         │
│                         │                                        │
│                         ▼                                        │
│                  ┌─────────────┐                                 │
│                  │ Next Line / │                                 │
│                  │ Next Task   │                                 │
│                  └─────────────┘                                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
🛠️ Technology Stack Recommendations
Frontend
Category Recommendation Reason
Framework Next.js or React SEO, responsive, mobile-friendly
UI Library Tailwind CSS + shadcn/ui Fast, responsive design
Audio Web Audio API + MediaRecorder API Browser mic access
QR Code qrcode.react Generate shareable QR codes
Backend
Category Recommendation Reason
Framework Node.js + Express or Next.js API Routes JavaScript ecosystem
Database PostgreSQL Relational data, robust
Auth NextAuth.js or JWT Role-based access
Storage AWS S3 or Cloudflare R2 Voice file storage
AI/Voice Services
Category Recommendation Reason
Speech-to-Text OpenAI Whisper API or Google Speech-to-Text Accurate transcription
Text-to-Speech OpenAI TTS or Google TTS Bot voice output
Text Matching Custom algorithm or OpenAI API Semantic similarity check
📱 Responsive Design Requirements
Code
┌─────────────────────────────────────────────────────────────────┐
│                    RESPONSIVE BREAKPOINTS                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Mobile (< 640px)      Tablet (640-1024px)    Desktop (>1024px) │
│  ┌─────────────┐       ┌───────────────┐      ┌───────────────┐ │
│  │ ┌─────────┐ │       │ ┌───────────┐ │      │ ┌───┐ ┌─────┐ │ │
│  │ │  Nav    │ │       │ │   Nav     │ │      │ │Nav│ │Content│ │
│  │ └─────────┘ │       │ └───────────┘ │      │ │   │ │     │ │ │
│  │ ┌─────────┐ │       │ ┌───┐ ┌─────┐ │      │ │   │ │     │ │ │
│  │ │ Content │ │       │ │   │ │     │ │      │ │   │ │     │ │ │
│  │ │ (full)  │ │       │ │   │ │     │ │      │ │   │ │     │ │ │
│  │ └─────────┘ │       │ └───┘ └─────┘ │      │ └───┘ └─────┘ │ │
│  │ ┌─────────┐ │       └───────────────┘      └───────────────┘ │
│  │ │  Mic    │ │                                                 │
│  │ │ Button  │ │       * Mic permission modal appears on all    │
│  │ └─────────┘ │         devices when starting homework          │
│  └─────────────┘                                                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
📁 Suggested Project Structure
Code
english-learning-app/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (admin)/
│   │   │   ├── dashboard/
│   │   │   └── users/
│   │   ├── (teacher)/
│   │   │   ├── courses/
│   │   │   ├── lessons/
│   │   │   ├── homework/
│   │   │   ├── classes/
│   │   │   └── submissions/
│   │   ├── (student)/            # Public routes (no auth)
│   │   │   ├── [classCode]/
│   │   │   │   ├── lesson/[id]/
│   │   │   │   └── homework/[id]/
│   │   └── api/
│   │       ├── auth/
│   │       ├── courses/
│   │       ├── lessons/
│   │       ├── homework/
│   │       ├── submissions/
│   │       ├── speech-to-text/
│   │       └── text-to-speech/
│   ├── components/
│   │   ├── ui/                   # Reusable UI components
│   │   ├── audio/
│   │   │   ├── MicrophoneButton.tsx
│   │   │   ├── AudioPlayer.tsx
│   │   │   └── VoiceRecorder.tsx
│   │   ├── conversation/
│   │   │   ├── ChatBubble.tsx
│   │   │   ├── ConversationView.tsx
│   │   │   └── ScriptProgress.tsx
│   │   └── forms/
│   ├── lib/
│   │   ├── db/                   # Database utilities
│   │   ├── auth/                 # Authentication
│   │   ├── ai/                   # AI service integrations
│   │   │   ├── speech-to-text.ts
│   │   │   ├── text-to-speech.ts
│   │   │   └── text-matching.ts
│   │   └── utils/
│   ├── hooks/
│   │   ├── useAudioRecorder.ts
│   │   ├── useMicrophonePermission.ts
│   │   └── useConversation.ts
│   └── types/
│       └── index.ts
├── prisma/
│   └── schema.prisma
├── public/
└── package.json
🚀 Development Phases
Phase 1: Foundation (Week 1-2)
 Project setup (Next.js, database, auth)
 User authentication (admin, teacher, TA)
 Basic UI layout (responsive)
Phase 2: Course Management (Week 3-4)
 Course CRUD operations
 Lesson CRUD with content editor
 Homework & Task creation
 Conversation script builder
Phase 3: Class Management (Week 5)
 Class creation with course assignment
 Lesson unlock functionality
 QR code / link generation
Phase 4: Student Experience (Week 6-7)
 Public lesson view page
 Microphone permission handling
 Voice recording component
 Speech-to-text integration
Phase 5: AI Conversation (Week 8-9)
 Text-to-speech for bot
 Text matching algorithm
 Conversation flow logic
 Retry/skip mechanism
Phase 6: Submission & Review (Week 10)
 Student name input & submission
 Voice records storage
 Teacher review dashboard
 Audio playback interface
Phase 7: Polish & Testing (Week 11-12)
 Mobile optimization
 Cross-browser testing
 Performance optimization
 Bug fixes
🔐 Microphone Permission Handling
JavaScript
// Pseudocode for microphone permission
async function requestMicrophonePermission() {
  try {
    // Check if browser supports getUserMedia
    if (!navigator.mediaDevices?. getUserMedia) {
      throw new Error('Browser does not support audio recording');
    }

    // Request permission
    const stream = await navigator. mediaDevices.getUserMedia({ 
      audio: true 
    });
    
    // Permission granted
    return { success: true, stream };
    
  } catch (error) {
    if (error.name === 'NotAllowedError') {
      // User denied permission
      return {
        success: false,
        message: 'Please allow microphone access to continue'
      };
    }
    // Other errors
    return { success:  false, message: error.message };
  }
}
