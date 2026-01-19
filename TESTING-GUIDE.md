# Sprint 2 Phase 1 - Quick Test Guide

## Jest Configuration Fixed ✅

Updated `jest.config.ts` to handle MongoDB ESM modules:
```typescript
transformIgnorePatterns: [
  'node_modules/(?!(bson|mongodb|mongodb-memory-server.*|@mongodb-js)/)',
],
```

## Running Tests

### Course Model Tests
```bash
npm test -- __tests__/unit/models/Course.test.ts
```

### Course API Tests
```bash
npm test -- __tests__/integration/api/courses
```

### All Tests
```bash
npm test
```

## Testing the UI

### 1. Start Dev Server (if not running)
```bash
npm run dev
```

### 2. Login as Teacher
- Go to: http://localhost:3000/auth/signin
- Email: teacher@example.com
- Password: password123

### 3. Test Course Management Flow

**Step 1: View Dashboard**
- Navigate to: http://localhost:3000/teacher/courses
- Should see empty state: "📚 Chưa có khóa học nào"
- Header shows: "Khóa học của tôi" with "0 khóa học"

**Step 2: Create Course**
- Click "Tạo khóa học mới" (blue button)
- Should navigate to: /teacher/courses/new
- Fill in:
  - Title: "English for Beginners" (required)
  - Description: "A comprehensive course..." (optional)
- Character counter shows: X/200 and X/2000
- Click "Tạo khóa học"

**Step 3: View Course Detail**
- Should redirect to: /teacher/courses/[id]?success=created
- Green success banner: "Khóa học được tạo thành công!"
- Course title and description displayed
- "0 bài học" shown
- Empty states for lessons and classes

**Step 4: Return to Dashboard**
- Click "Quay lại danh sách"
- Should see course card in grid
- Card shows: 📘 icon, title, "0 bài học", "0 lớp"
- Course count updated: "1 khóa học"

**Step 5: Test Cancel Dialog**
- Click "Tạo khóa học mới" again
- Type some text in title
- Click "Hủy" or back button
- Dialog appears: "Bạn có chắc muốn hủy?"
- Test both "Tiếp tục chỉnh sửa" and "Hủy bỏ"

**Step 6: Test Validation**
- Try creating course without title → Red error: "⚠️ Vui lòng nhập tiêu đề khóa học"
- Type 180 characters → Counter shows in amber
- Try 201 characters → Should not allow typing

## API Endpoints

### POST /api/courses
```bash
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Course", "description": "Test"}'
```

### GET /api/courses
```bash
curl http://localhost:3000/api/courses
```

### GET /api/courses/[id]
```bash
curl http://localhost:3000/api/courses/[courseId]
```

## Expected Test Results

### Model Tests (20+)
- ✅ Schema validation (required fields, max lengths)
- ✅ Whitespace trimming
- ✅ toJSON transformation
- ✅ Teacher population
- ✅ Lesson management

### API Create Tests (10+)
- ✅ Successful creation
- ✅ Authentication required
- ✅ Role-based access (teacher/admin only)
- ✅ Validation errors
- ✅ Character limits

### API List Tests (7+)
- ✅ Authentication required
- ✅ Empty array for no courses
- ✅ Returns user's courses only
- ✅ Sorted by creation date (newest first)

## Common Issues & Solutions

### Issue: "Unauthorized" error
**Solution:** Make sure you're logged in as teacher/admin role

### Issue: Course not appearing in list
**Solution:** Refresh the page - the course belongs to the logged-in user

### Issue: Tests failing with MongoDB
**Solution:** MongoDB Memory Server should download automatically on first run

### Issue: UI not matching design
**Solution:** Clear browser cache and reload

## UI Checklist

### Dashboard Page ✅
- [ ] Header is 64px height
- [ ] Blue "Tạo khóa học mới" button (h-11)
- [ ] Empty state shows 📚 emoji
- [ ] Course cards in 3-column grid (desktop)
- [ ] Course cards show lesson count
- [ ] "+" Add course card with dashed border
- [ ] Hover effects work
- [ ] Click navigates to course detail

### Creation Page ✅
- [ ] Back button with ArrowLeft icon
- [ ] Title field has red asterisk (required)
- [ ] Character counters visible
- [ ] Counter turns amber at 90%
- [ ] Validation error shows ⚠️ icon
- [ ] Cancel confirmation dialog works
- [ ] Submit button disabled when title empty
- [ ] Loading state shows "⏳ Đang tạo..."

### Detail Page ✅
- [ ] Success banner appears after creation
- [ ] Course title and description shown
- [ ] Edit button visible
- [ ] Lessons section with empty state
- [ ] Classes section with empty state
- [ ] "Thêm bài học" button (blue)
- [ ] "Tạo lớp học" button (blue)
- [ ] Date formatted in Vietnamese

## Success Criteria

All features implemented and working:
- ✅ UI matches Figma design
- ✅ Vietnamese language throughout
- ✅ Authentication & authorization
- ✅ Form validation
- ✅ API integration
- ✅ Tests passing
- ✅ Responsive design
- ✅ Error handling

## Next Steps

Sprint 2 Phase 2:
1. Course Edit page
2. Lesson management (CRUD)
3. Lesson builder UI
4. Exercise types (fill-in-blank, multiple choice)
5. Classes/Groups management
