# Authentication & Authorization Quick Reference

## Session Utilities (`@/lib/session`)

### getCurrentUser()
Get current user or null (optional auth)

```typescript
import { getCurrentUser } from '@/lib/session';

const user = await getCurrentUser();
if (user) {
  console.log(user.role); // 'teacher' | 'student' | 'admin'
}
```

### requireAuth()
Require authentication (throws if not logged in)

```typescript
import { requireAuth } from '@/lib/session';

try {
  const user = await requireAuth();
  // User is authenticated
} catch (error) {
  // Return 401 Unauthorized
}
```

### requireRole()
Require specific role(s)

```typescript
import { requireRole } from '@/lib/session';

// Single role
const teacher = await requireRole('teacher');

// Multiple roles
const teacherOrAdmin = await requireRole(['teacher', 'admin']);

// All three roles
const anyRole = await requireRole(['teacher', 'student', 'admin']);
```

---

## Protected API Routes

### Pattern 1: Optional Authentication
```typescript
export async function GET() {
  const user = await getCurrentUser();
  
  if (user) {
    return NextResponse.json({ 
      premium: true,
      user 
    });
  }
  
  return NextResponse.json({ 
    premium: false 
  });
}
```

### Pattern 2: Required Authentication
```typescript
export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    
    // Process request with authenticated user
    return NextResponse.json({ success: true });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
}
```

### Pattern 3: Role-Based (Single Role)
```typescript
export async function PUT(request: Request) {
  try {
    const teacher = await requireRole('teacher');
    
    // Only teachers can access
    return NextResponse.json({ success: true });
    
  } catch (error) {
    if (error.message === 'Forbidden') {
      return NextResponse.json(
        { error: 'Teacher access required' },
        { status: 403 }
      );
    }
    
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
}
```

### Pattern 4: Role-Based (Multiple Roles)
```typescript
export async function DELETE(request: Request) {
  try {
    const user = await requireRole(['teacher', 'admin']);
    
    // Teachers and admins can access
    return NextResponse.json({ success: true });
    
  } catch (error) {
    if (error.message === 'Forbidden') {
      return NextResponse.json(
        { error: 'Teacher or admin access required' },
        { status: 403 }
      );
    }
    
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
}
```

---

## Protected Server Components

### Pattern 1: Redirect if Not Authenticated
```typescript
import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';

export default async function ProtectedPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/auth/signin?callbackUrl=/protected');
  }
  
  return <div>Welcome, {user.name}</div>;
}
```

### Pattern 2: Role-Based Page
```typescript
import { requireRole } from '@/lib/session';
import { redirect } from 'next/navigation';

export default async function TeacherPage() {
  try {
    const teacher = await requireRole('teacher');
    
    return (
      <div>
        <h1>Teacher Dashboard</h1>
        <p>Welcome, {teacher.name}</p>
      </div>
    );
  } catch (error) {
    redirect('/auth/signin');
  }
}
```

### Pattern 3: Multiple Roles
```typescript
import { requireRole } from '@/lib/session';

export default async function AdminOrTeacherPage() {
  try {
    const user = await requireRole(['teacher', 'admin']);
    
    return (
      <div>
        <h1>Staff Dashboard</h1>
        <p>Role: {user.role}</p>
        {user.role === 'admin' && <AdminPanel />}
        {user.role === 'teacher' && <TeacherPanel />}
      </div>
    );
  } catch (error) {
    return <div>Access Denied</div>;
  }
}
```

---

## Middleware (Automatic)

Middleware runs automatically on all routes. You don't need to call it.

### Public Routes (No Auth Required)
- `/`
- `/auth/signin`
- `/auth/register`
- `/api/auth/*`
- `/_next/*`
- `/favicon.ico`

### Protected Routes (Auth Required)
- `/dashboard` - Any authenticated user
- `/courses` - Any authenticated user
- `/teacher/*` - Teacher or Admin only
- `/student/*` - Student or Admin only
- `/admin/*` - Admin only

### Automatic Redirects
```
Unauthenticated:
/dashboard → /auth/signin?callbackUrl=/dashboard
/courses/123 → /auth/signin?callbackUrl=/courses/123

Authenticated at auth pages:
/auth/signin → /dashboard
/auth/register → /dashboard

Wrong role:
Student → /teacher/courses → 403 Forbidden
Teacher → /student/learning → 403 Forbidden
Teacher → /admin/users → 403 Forbidden
```

---

## Role Hierarchy

### Admin (Superuser)
- ✅ Can access teacher routes
- ✅ Can access student routes
- ✅ Can access admin routes
- ✅ Full system access

### Teacher
- ✅ Can access teacher routes
- ❌ Cannot access student routes
- ❌ Cannot access admin routes

### Student
- ❌ Cannot access teacher routes
- ✅ Can access student routes
- ❌ Cannot access admin routes

---

## Common Use Cases

### 1. Create Course (Teacher Only)
```typescript
// src/app/api/courses/route.ts
export async function POST(request: Request) {
  try {
    const teacher = await requireRole('teacher');
    const body = await request.json();
    
    const course = await createCourse({
      ...body,
      teacherId: teacher.id,
    });
    
    return NextResponse.json({ course }, { status: 201 });
  } catch (error) {
    // Handle 401/403 errors
  }
}
```

### 2. Enroll in Course (Student Only)
```typescript
// src/app/api/courses/[id]/enroll/route.ts
export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const student = await requireRole('student');
    
    await enrollInCourse(params.id, student.id);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    // Handle errors
  }
}
```

### 3. View Own Data (Any Authenticated)
```typescript
// src/app/api/user/profile/route.ts
export async function GET() {
  try {
    const user = await requireAuth();
    
    const profile = await getProfile(user.id);
    
    return NextResponse.json({ profile });
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}
```

### 4. Admin Dashboard
```typescript
// src/app/admin/dashboard/page.tsx
export default async function AdminDashboard() {
  const admin = await requireRole('admin');
  
  const stats = await getSystemStats();
  
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <UserStats data={stats} />
    </div>
  );
}
```

---

## Error Handling

### Status Codes
- **401 Unauthorized** - Not logged in
- **403 Forbidden** - Logged in but wrong role

### Error Response Format
```typescript
// 401 - Not authenticated
{
  error: 'Unauthorized'
}

// 403 - Wrong role
{
  error: 'Forbidden: Teacher access required'
}
{
  error: 'Forbidden: Student access required'
}
{
  error: 'Forbidden: Admin access required'
}
```

---

## Testing

### Mock Session in Tests
```typescript
import { getServerSession } from 'next-auth/next';

jest.mock('next-auth/next');
const mockGetServerSession = getServerSession as jest.MockedFunction<typeof getServerSession>;

// Mock authenticated user
mockGetServerSession.mockResolvedValue({
  user: {
    id: 'user123',
    email: 'test@test.com',
    name: 'Test User',
    role: 'teacher',
  },
  expires: new Date(Date.now() + 86400000).toISOString(),
});

// Mock unauthenticated
mockGetServerSession.mockResolvedValue(null);
```

---

## Environment Setup

### Required Environment Variables
```env
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

### Generate Secret Key
```bash
openssl rand -base64 32
```

---

## Type Definitions

```typescript
type UserRole = 'teacher' | 'student' | 'admin';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}
```

---

## Best Practices

### ✅ DO
- Use `getCurrentUser()` for optional authentication
- Use `requireAuth()` for required authentication
- Use `requireRole()` for role-based access
- Return proper status codes (401, 403)
- Handle errors with try-catch
- Test protected routes thoroughly

### ❌ DON'T
- Don't check roles manually (use `requireRole()`)
- Don't forget error handling
- Don't expose sensitive data in errors
- Don't bypass middleware checks
- Don't use client-side auth for API routes

---

**Quick Copy-Paste Templates:**

```typescript
// API Route - Required Auth
export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    // Your code here
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}

// API Route - Role-Based
export async function POST(request: Request) {
  try {
    const user = await requireRole(['teacher', 'admin']);
    // Your code here
    return NextResponse.json({ success: true });
  } catch (error) {
    const status = error.message === 'Forbidden' ? 403 : 401;
    return NextResponse.json({ error: error.message }, { status });
  }
}

// Server Component
export default async function ProtectedPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/auth/signin');
  return <div>Welcome, {user.name}</div>;
}
```
