'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Edit2, Plus, BookOpen, Users, LogOut, User, Pencil, Trash2, GripVertical } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import LessonForm from '@/components/LessonForm';

interface Lesson {
  _id?: string;
  title: string;
  description?: string;
  content?: string;
  order: number;
  exercises?: any[];
}

interface Course {
  _id: string;
  title: string;
  description?: string;
  lessons: Lesson[];
  createdAt: string;
}

export default function CourseDetailClient({ courseId }: { courseId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showLessonForm, setShowLessonForm] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | undefined>(undefined);
  const [deletingLessonId, setDeletingLessonId] = useState<string | null>(null);
  const [draggedLessonIndex, setDraggedLessonIndex] = useState<number | null>(null);
  const [showCreateClassDialog, setShowCreateClassDialog] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassDescription, setNewClassDescription] = useState('');
  const [isCreatingClass, setIsCreatingClass] = useState(false);
  const [classError, setClassError] = useState('');

  useEffect(() => {
    const success = searchParams.get('success');
    if (success === 'created') {
      setSuccessMessage('Khóa học được tạo thành công!');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
      router.replace(`/teacher/courses/${courseId}`, { scroll: false });
    } else if (success === 'updated') {
      setSuccessMessage('Khóa học được cập nhật thành công!');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
      router.replace(`/teacher/courses/${courseId}`, { scroll: false });
    }
  }, [searchParams, courseId, router]);

  useEffect(() => {
    fetchCourse();
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const response = await fetch(`/api/courses/${courseId}`);
      if (response.ok) {
        const data = await response.json();
        setCourse(data.course);
      } else if (response.status === 404) {
        router.push('/teacher/courses');
      }
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.push('/teacher/courses');
  };

  const handleEdit = () => {
    router.push(`/teacher/courses/${courseId}/edit`);
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/signin' });
  };

  const handleAddLesson = () => {
    setEditingLesson(undefined);
    setShowLessonForm(true);
  };

  const handleEditLesson = (lesson: Lesson) => {
    setEditingLesson(lesson);
    setShowLessonForm(true);
  };

  const handleCreateClass = () => {
    setNewClassName('');
    setNewClassDescription('');
    setClassError('');
    setShowCreateClassDialog(true);
  };

  const handleSubmitClass = async () => {
    // Validate
    if (!newClassName.trim()) {
      setClassError('Tên lớp học là bắt buộc');
      return;
    }

    if (newClassName.length > 200) {
      setClassError('Tên không được vượt quá 200 ký tự');
      return;
    }

    if (newClassDescription && newClassDescription.length > 1000) {
      setClassError('Mô tả không được vượt quá 1000 ký tự');
      return;
    }

    setIsCreatingClass(true);
    setClassError('');

    try {
      const response = await fetch('/api/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newClassName,
          courseId: courseId,
          description: newClassDescription,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create class');
      }

      const createdClass = await response.json();
      
      setShowCreateClassDialog(false);
      setNewClassName('');
      setNewClassDescription('');
      
      // Navigate to the created class
      router.push(`/teacher/classes/${createdClass.id}?success=created`);
    } catch (error: any) {
      setClassError(error.message || 'Có lỗi xảy ra khi tạo lớp học');
    } finally {
      setIsCreatingClass(false);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    try {
      const response = await fetch(`/api/courses/${courseId}/lessons/${lessonId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchCourse();
        setDeletingLessonId(null);
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to delete lesson');
      }
    } catch (error) {
      console.error('Error deleting lesson:', error);
      alert('Failed to delete lesson');
    }
  };

  const handleLessonFormSuccess = () => {
    fetchCourse();
  };

  const handleDragStart = (index: number) => {
    setDraggedLessonIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (dropIndex: number) => {
    if (draggedLessonIndex === null || draggedLessonIndex === dropIndex) {
      setDraggedLessonIndex(null);
      return;
    }

    const lessons = [...(course?.lessons || [])];
    const [draggedLesson] = lessons.splice(draggedLessonIndex, 1);
    lessons.splice(dropIndex, 0, draggedLesson);

    // Update order
    const lessonIds = lessons.map((lesson) => lesson._id);

    try {
      const response = await fetch(`/api/courses/${courseId}/lessons/reorder`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ lessonIds }),
      });

      if (response.ok) {
        fetchCourse();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to reorder lessons');
      }
    } catch (error) {
      console.error('Error reordering lessons:', error);
      alert('Failed to reorder lessons');
    }

    setDraggedLessonIndex(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Course not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center" style={{ height: '64px' }}>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="gap-2 hover:bg-gray-100 -ml-2"
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">Quay lại danh sách</span>
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="gap-2 hover:bg-gray-100">
                <User className="size-4" />
                <span className="hidden sm:inline">{session?.user?.name || session?.user?.email} (Teacher)</span>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-2 hover:bg-gray-100"
                onClick={handleLogout}
              >
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Đăng xuất</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
        {/* Success Message */}
        {showSuccess && (
          <div 
            className="mb-6 rounded-lg border border-green-200 flex items-center gap-3 px-4" 
            style={{ 
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              height: '56px'
            }}
          >
            <div className="flex items-center justify-center size-5 rounded-full bg-green-500">
              <svg className="size-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-green-800 font-medium">
              {successMessage}
            </p>
          </div>
        )}

        {/* Course Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-semibold mb-3">{course.title}</h1>
              {course.description && (
                <p className="text-gray-600">{course.description}</p>
              )}
            </div>
            <Button 
              variant="outline" 
              className="gap-2 border-gray-300 hover:bg-gray-50"
              onClick={handleEdit}
            >
              <Edit2 className="size-4" />
              Sửa
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <BookOpen className="size-4" />
              <span>{course.lessons?.length || 0} bài học</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Tạo ngày: {new Date(course.createdAt).toLocaleDateString('vi-VN')}</span>
            </div>
          </div>
        </div>

        {/* Lessons Section */}
        <Card className="mb-6 border-gray-200 rounded-lg">
          <CardHeader style={{ padding: '24px' }}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                <BookOpen className="size-5" />
                Bài học ({course.lessons?.length || 0})
              </CardTitle>
              <Button 
                className="gap-2 bg-blue-600 hover:bg-blue-700 h-11 px-6"
                onClick={handleAddLesson}
              >
                <Plus className="size-4" />
                Thêm bài học
              </Button>
            </div>
          </CardHeader>
          <CardContent style={{ padding: '24px', paddingTop: 0 }}>
            {course.lessons && course.lessons.length > 0 ? (
              <div className="space-y-2">
                {course.lessons
                  .sort((a, b) => a.order - b.order)
                  .map((lesson, index) => (
                    <div
                      key={lesson._id}
                      draggable
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={handleDragOver}
                      onDrop={() => handleDrop(index)}
                      className="group flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 cursor-move transition-colors"
                    >
                      <div className="text-gray-400 cursor-grab active:cursor-grabbing">
                        <GripVertical className="size-5" />
                      </div>
                      
                      <div
                        className="flex-1 min-w-0 cursor-pointer"
                        onClick={() => router.push(`/teacher/courses/${courseId}/lessons/${lesson._id}`)}
                      >
                        <h3 className="font-medium text-gray-900 hover:text-blue-600 transition-colors">
                          {lesson.title}
                        </h3>
                        {lesson.description && (
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {lesson.description}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                          <span>📝 {lesson.exercises?.length || 0} bài tập</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 hover:bg-white"
                          onClick={() => handleEditLesson(lesson)}
                        >
                          <Pencil className="size-4" />
                          <span className="hidden sm:inline">Sửa</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 hover:bg-red-50 hover:text-red-600"
                          onClick={() => setDeletingLessonId(lesson._id || null)}
                        >
                          <Trash2 className="size-4" />
                          <span className="hidden sm:inline">Xóa</span>
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-5xl mb-3">📚</div>
                <p className="text-gray-600 mb-1">Chưa có bài học nào.</p>
                <p className="text-sm text-gray-500">Nhấn "Thêm bài học" để bắt đầu.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Classes Section */}
        <Card className="border-gray-200 rounded-lg">
          <CardHeader style={{ padding: '24px' }}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                <Users className="size-5" />
                Lớp học (0)
              </CardTitle>
              <Button 
                className="gap-2 bg-blue-600 hover:bg-blue-700 h-11 px-6"
                onClick={handleCreateClass}
              >
                <Plus className="size-4" />
                Tạo lớp học
              </Button>
            </div>
          </CardHeader>
          <CardContent style={{ padding: '24px', paddingTop: 0 }}>
            <div className="text-center py-12">
              <div className="text-5xl mb-3">👥</div>
              <p className="text-gray-600 mb-1">Chưa có lớp học nào.</p>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Lesson Form Dialog */}
      <LessonForm
        courseId={courseId}
        lesson={editingLesson}
        open={showLessonForm}
        onOpenChange={setShowLessonForm}
        onSuccess={handleLessonFormSuccess}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={deletingLessonId !== null}
        onOpenChange={(open) => !open && setDeletingLessonId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa bài học</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa bài học này? Hành động này không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingLessonId && handleDeleteLesson(deletingLessonId)}
              className="bg-red-600 hover:bg-red-700"
            >
              Xóa bài học
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Create Class Dialog */}
      <Dialog open={showCreateClassDialog} onOpenChange={setShowCreateClassDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Tạo lớp học mới</DialogTitle>
            <DialogDescription>
              Tạo lớp học cho khóa: <span className="font-semibold">{course?.title}</span>
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="className">
                Tên lớp học <span className="text-red-500">*</span>
              </Label>
              <Input
                id="className"
                placeholder="Ví dụ: Lớp A1 - Sáng Thứ 2,4,6"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                disabled={isCreatingClass}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="classDescription">Mô tả (tùy chọn)</Label>
              <Textarea
                id="classDescription"
                placeholder="Mô tả về lớp học..."
                value={newClassDescription}
                onChange={(e) => setNewClassDescription(e.target.value)}
                disabled={isCreatingClass}
                rows={3}
              />
            </div>

            {classError && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
                {classError}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowCreateClassDialog(false)}
              disabled={isCreatingClass}
            >
              Hủy
            </Button>
            <Button
              onClick={handleSubmitClass}
              disabled={isCreatingClass}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isCreatingClass ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Đang tạo...
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Tạo lớp học
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
