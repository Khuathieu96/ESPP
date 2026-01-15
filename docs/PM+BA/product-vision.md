# Product Vision: English Speaking Practice Platform

**Version:** 1.0.0  
**Last Updated:** January 14, 2026  
**Document Owner:** Product & Business Analysis Team

---

## 1. Vision Statement

**Empower Vietnamese English learners to gain confidence in spoken English through AI-guided, scripted conversations that combine the structure of classroom learning with the freedom of unlimited practice.**

---

## 2. The Problem

### Current Pain Points

Vietnamese students face significant barriers when learning to speak English:

1. **Limited Speaking Practice**: Traditional classrooms provide insufficient one-on-one speaking time
2. **Fear of Judgment**: Students hesitate to practice speaking in front of peers
3. **Homework Gap**: Written homework doesn't develop speaking skills
4. **No Immediate Feedback**: Students practice incorrectly without knowing their mistakes
5. **Teacher Overload**: Teachers cannot listen to every student practice outside class
6. **Access Barriers**: Not all students can afford private tutoring or conversation partners

### The Opportunity

Technology can bridge the gap between classroom instruction and independent practice by:
- Providing unlimited, judgment-free speaking practice
- Offering immediate AI-powered feedback
- Allowing teachers to create structured, curriculum-aligned exercises
- Enabling teachers to review actual student performance at scale

---

## 3. Target Users

### Primary Personas

#### 🎓 **Linh - The English Teacher**
- **Age**: 28-45
- **Context**: Teaches English at a language center or school in Vietnam
- **Goals**: 
  - Reinforce offline lessons with speaking homework
  - Monitor student progress efficiently
  - Provide personalized feedback at scale
- **Pain Points**:
  - Cannot listen to every student speak in class
  - Difficult to assign and review speaking homework
  - Time-consuming to create practice materials

#### 🎤 **Minh - The Motivated Student**
- **Age**: 16-25
- **Context**: High school or university student learning English
- **Goals**:
  - Improve English speaking confidence
  - Practice conversations without embarrassment
  - Get immediate feedback on pronunciation
- **Pain Points**:
  - Shy to speak in class
  - No one to practice with at home
  - Unsure if pronunciation is correct

### Secondary Personas

#### 👨‍🏫 **Teaching Assistant**
- Supports teachers by reviewing submissions and providing basic feedback

#### 🏫 **School Administrator**
- Oversees multiple teachers and classes, monitors overall usage

---

## 4. The Solution

### Product Overview

An **online English speaking practice platform** where:

1. **Teachers** create courses with conversation-based homework aligned to their curriculum
2. **Students** access lessons via simple QR code or link (no account required)
3. **AI Bot** guides students through scripted conversations with voice interaction
4. **System** records student responses and provides instant feedback
5. **Teachers** review actual student voice recordings and track progress

### How It Works

```
Teacher Flow:
Create Course → Add Lessons → Design Conversation Scripts → 
Create Class → Unlock Lessons → Share QR/Link → Review Submissions

Student Flow:
Scan QR → View Lesson Content → Practice with AI Bot → 
Speak Responses → Receive Feedback → Submit with Name
```

### Core Value Propositions

| For Teachers | For Students |
|-------------|-------------|
| ✅ Easy curriculum-aligned content creation | ✅ Unlimited practice opportunities |
| ✅ Authentic student performance review | ✅ Zero judgment, safe environment |
| ✅ Scalable homework management | ✅ Immediate pronunciation feedback |
| ✅ QR code simplicity (no student accounts) | ✅ Learn by doing (conversation-based) |
| ✅ Time-efficient feedback delivery | ✅ Simple access (scan & go) |

---

## 5. Key Features (MVP Scope)

### Teacher Features
- **Course Management**: Create, edit, organize courses with multiple lessons
- **Lesson Builder**: Write lecture summaries and attach homework
- **Script Builder**: Design bot-student conversation flows line-by-line
- **Class Management**: Organize students, unlock lessons progressively
- **Easy Sharing**: Generate QR codes and shareable links
- **Submission Review**: Listen to student recordings, view transcripts

### Student Features
- **Frictionless Access**: No login required, just scan/click
- **Lesson Content**: Read lecture summaries before homework
- **AI Conversation**: Natural conversation flow with text-to-speech bot
- **Voice Input**: Record responses via browser microphone
- **Real-time Feedback**: Instant verification with hints (in Vietnamese)
- **Simple Submission**: Enter name and submit

### AI/Conversation Engine
- **Speech-to-Text**: Convert student speech to text
- **Text Matching**: Verify answers against expected script (80% threshold)
- **Text-to-Speech**: Bot speaks naturally in English
- **Smart Retry Logic**: 3 attempts before auto-skip
- **Vietnamese Guidance**: Hints and UI in native language

---

## 6. What Makes This Different

### Our Unique Approach

1. **Teacher-Centered Design**
   - Teachers control the curriculum and scripts
   - Not a generic conversation app—tied to their actual lessons
   
2. **Ultra-Simple Student Experience**
   - No accounts, passwords, or complex onboarding
   - QR code → practice in 30 seconds
   
3. **Scripted ≠ Boring**
   - Structured enough for learning objectives
   - Flexible enough for natural conversation practice
   
4. **Vietnamese-First**
   - All UI and guidance in Vietnamese
   - Designed for Vietnamese learning patterns
   
5. **Focus on Speaking**
   - Unlike text-heavy apps, this is voice-only homework
   - Bridges the gap traditional homework misses

---

## 7. Success Criteria

### MVP Success Metrics (First 3 Months)

**Adoption:**
- 10+ teachers actively using the platform
- 200+ student homework submissions
- 50+ lessons created

**Engagement:**
- 70%+ homework completion rate
- Average 3+ practice sessions per student per lesson
- Teachers review 80%+ of submissions within 48 hours

**Quality:**
- 80%+ student satisfaction (simple survey)
- 85%+ teacher satisfaction
- <5% technical issues (microphone, audio playback)

**Learning Outcomes:**
- Teacher-reported improvement in student speaking confidence
- Students attempt more English speaking in class

---

## 8. Design Principles

### Core Principles Guiding Every Decision

1. **Simplicity First**
   - If a feature adds friction, cut it (for v1)
   - QR code > Login forms
   
2. **Teacher Empowerment**
   - Teachers are the experts; we're the tool
   - Maximum flexibility in content creation
   
3. **Student Safety**
   - No public profiles or social features
   - Privacy-focused (minimal data collection)
   
4. **Immediate Value**
   - Students practice within 1 minute of scanning
   - Teachers create a lesson in under 10 minutes
   
5. **Offline-Classroom Connection**
   - Digital tool reinforces in-person teaching
   - Not a replacement, but an enhancement

---

## 9. Scope & Constraints (v1)

### In Scope ✅
- Course, lesson, homework creation
- Conversation script builder
- QR/link sharing
- AI-guided voice conversations
- Voice recording & storage
- Teacher submission review
- Vietnamese UI

### Out of Scope (v1) ❌
- Student user accounts
- Progress analytics/dashboards
- Gamification (points, badges)
- Mobile native apps (web-first)
- Offline mode
- Automated grading
- Parent portal
- Time limits on homework

### Technical Constraints
- **Browser-based**: Chrome, Edge, Safari (modern browsers)
- **Requires**: Microphone access
- **Storage**: MongoDB (512MB limit for testing)
- **Cost Target**: $0 for testing, <$100/month at scale

---

## 10. Long-term Vision (Beyond MVP)

### Future Possibilities

**v2 - Enhanced Learning:**
- Student progress dashboards
- Adaptive difficulty
- Open-ended conversation practice
- Speaking fluency scores

**v3 - Scale & Ecosystem:**
- Public course marketplace
- Teacher collaboration tools
- Integration with LMS (Google Classroom, Canvas)
- Mobile apps (iOS/Android)
- Multi-language support (expand beyond Vietnamese)

**North Star Vision:**
> **Every Vietnamese student has access to unlimited, personalized English speaking practice, closing the gap between classroom learning and real-world fluency.**

---

## 11. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Teachers find script creation too complex | High | Simple UI, templates, examples, quick onboarding |
| Students lack microphone access | Medium | Clear instructions, permission handling, fallback messaging |
| AI accuracy too low for Vietnamese accents | High | Test with Web Speech API first, upgrade to Whisper if needed |
| Storage costs exceed budget | Medium | Use MongoDB free tier (512MB), compress audio, cleanup old files |
| Teachers don't review submissions | Medium | Push notifications (v2), simple review interface, batch playback |
| Students abuse system (spam submissions) | Low | Track by class/time, teacher moderation tools |

---

## 12. Next Steps

### Immediate Actions

1. **Validate** with 3-5 English teachers (interviews, demos)
2. **Create** detailed requirements document (functional specs)
3. **Design** core user flows and wireframes
4. **Build** technical architecture and data models
5. **Develop** MVP in phases (auth → content → conversation)
6. **Test** with 1-2 pilot classes
7. **Iterate** based on real user feedback

### Success Dependencies

- ✅ Teacher buy-in and active participation
- ✅ Reliable Web Speech API performance
- ✅ Simple, intuitive UX (especially QR flow)
- ✅ Fast audio recording and playback
- ✅ Clear Vietnamese UI copy

---

## 13. Alignment with Educational Goals

This platform supports broader educational outcomes:

- **21st Century Skills**: Technology-enhanced learning, self-directed practice
- **Confidence Building**: Low-stakes practice environment
- **Personalized Learning**: Practice at own pace
- **Teacher Effectiveness**: Technology amplifies teacher impact
- **Access & Equity**: Simple QR access reduces barriers

---

## Appendix: Related Documents

- [Requirements Document](./requirements.md)
- [User Flows](./user-flows.md)
- [User Personas](./personas.md)
- [Technical Stack](../Techstack.txt)
- [High-Level Roadmap](../High-level%20roadmap.md)

---

**Questions or Feedback?**  
Contact: [Your Team/Email]  
Last Review: January 14, 2026
