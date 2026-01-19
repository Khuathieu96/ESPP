'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Pencil, Trash2, LogOut, User, BookOpen } from 'lucide-react';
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
import ExerciseForm from '@/components/ExerciseForm';
import {
  Exercise,
  ExerciseType,
  createExercise,
  getExerciseTypeName,
  validateExercise,
} from '@/types/exercise';

interface Lesson {
  _id: string;
  title: string;
  description?: string;
  content?: string;
  order: number;
  exercises: Exercise[];
}

export default function LessonDetailClient({
  courseId,
  lessonId,
}: {
  courseId: string;
  lessonId: string;
}) {
  const router = useRouter();
  const { data: session } = useSession();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showTypeSelector, setShowTypeSelector] = useState(false);

  useEffect(() => {
    fetchLesson();
  }, [courseId, lessonId]);

  const fetchLesson = async () => {
    try {
      const response = await fetch(`/api/courses/${courseId}`);
      if (response.ok) {
        const data = await response.json();
        const foundLesson = data.course.lessons.find((l: any) => l._id === lessonId);
        if (foundLesson) {
          setLesson(foundLesson);
          setExercises(foundLesson.exercises || []);
        } else {
          router.push(`/teacher/courses/${courseId}`);
        }
      }
    } catch (error) {
      console.error('Error fetching lesson:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExercise = (type: ExerciseType) => {
    const nextOrder = exercises.length + 1;
    const newExercise = createExercise(type, nextOrder);
    setExercises([...exercises, newExercise]);
    setShowTypeSelector(false);
  };

  const handleUpdateExercise = (index: number, exercise: Exercise) => {
    const newExercises = [...exercises];
    newExercises[index] = exercise;
    setExercises(newExercises);
  };

  const handleRemoveExercise = (index: number) => {
    const newExercises = exercises.filter((_, i) => i !== index);
    // Update order numbers
    newExercises.forEach((ex, i) => {
      ex.order = i + 1;
    });
    setExercises(newExercises);
  };

  const handleSave = async () => {
    // Validate all exercises
    const invalidExercises = exercises.filter((ex) => !validateExercise(ex).valid);
    if (invalidExercises.length > 0) {
      alert('Vui lòng sửa các lỗi trong bài tập trước khi lưu');
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch(`/api/courses/${courseId}/lessons/${lessonId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          exercises,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save exercises');
      }

      router.push(`/teacher/courses/${courseId}?success=lesson-updated`);
    } catch (error: any) {
      alert(error.message);
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/signin' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Đang tải...</div>
      </div>
    );
  }

  if (!lesson) {
    return null;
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
                onClick={() => router.push(`/teacher/courses/${courseId}`)}
                className="gap-2 hover:bg-gray-100 -ml-2"
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">Quay lại khóa học</span>
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="gap-2 hover:bg-gray-100">
                <User className="size-4" />
                <span className="hidden sm:inline">
                  {session?.user?.name || session?.user?.email} (Teacher)
                </span>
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
      <main
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: '32px', paddingBottom: '32px' }}
      >
        {/* Lesson Info */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="size-5 text-blue-600" />
            <h1 className="text-2xl font-semibold">{lesson.title}</h1>
          </div>
          {lesson.description && <p className="text-gray-600">{lesson.description}</p>}
          {lesson.content && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{lesson.content}</p>
            </div>
          )}
        </div>

        {/* Exercises Section */}
        <Card className="border-gray-200 rounded-lg">
          <CardHeader style={{ padding: '24px' }}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <CardTitle className="text-lg font-semibold">
                Bài tập ({exercises.length})
              </CardTitle>
              <Button
                onClick={() => setShowTypeSelector(true)}
                className="gap-2 bg-blue-600 hover:bg-blue-700 h-11 px-6"
              >
                <Plus className="size-4" />
                Thêm bài tập
              </Button>
            </div>
          </CardHeader>
          <CardContent style={{ padding: '24px', paddingTop: 0 }}>
            {exercises.length > 0 ? (
              <div className="space-y-4">
                {exercises.map((exercise, index) => (
                  <ExerciseForm
                    key={index}
                    exercise={exercise}
                    onChange={(ex) => handleUpdateExercise(index, ex)}
                    onRemove={() => handleRemoveExercise(index)}
                    index={index}
                  />
                ))}

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <Button
                    variant="outline"
                    onClick={() => router.push(`/teacher/courses/${courseId}`)}
                    disabled={isSaving}
                  >
                    Hủy
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={isSaving || exercises.length === 0}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {isSaving ? 'Đang lưu...' : 'Lưu bài tập'}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-5xl mb-3">📝</div>
                <p className="text-gray-600 mb-1">Chưa có bài tập nào.</p>
                <p className="text-sm text-gray-500">Nhấn "Thêm bài tập" để bắt đầu.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Exercise Type Selector Dialog */}
      <AlertDialog open={showTypeSelector} onOpenChange={setShowTypeSelector}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Chọn loại bài tập</AlertDialogTitle>
            <AlertDialogDescription>
              Chọn một trong các loại bài tập dưới đây:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2 py-4">
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-4"
              onClick={() => handleAddExercise(ExerciseType.FILL_IN_BLANK)}
            >
              <div className="text-left">
                <div className="font-medium">📝 {getExerciseTypeName(ExerciseType.FILL_IN_BLANK)}</div>
                <div className="text-sm text-gray-600">
                  Học sinh điền từ/cụm từ vào chỗ trống
                </div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-4"
              onClick={() => handleAddExercise(ExerciseType.MULTIPLE_CHOICE)}
            >
              <div className="text-left">
                <div className="font-medium">
                  ✅ {getExerciseTypeName(ExerciseType.MULTIPLE_CHOICE)}
                </div>
                <div className="text-sm text-gray-600">Chọn đáp án đúng từ nhiều lựa chọn</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-4"
              onClick={() => handleAddExercise(ExerciseType.SPEAKING)}
            >
              <div className="text-left">
                <div className="font-medium">🎤 {getExerciseTypeName(ExerciseType.SPEAKING)}</div>
                <div className="text-sm text-gray-600">
                  Luyện phát âm và giao tiếp với AI bot
                </div>
              </div>
            </Button>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
