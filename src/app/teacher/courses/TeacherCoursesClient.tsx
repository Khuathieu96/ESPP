'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, GraduationCap, LogOut, User, MoreVertical, Trash2, Edit2 } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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

interface Course {
  _id: string;
  id?: string;
  title: string;
  description?: string;
  lessons: any[];
  createdAt: string;
}

export default function TeacherCoursesClient() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingCourseId, setDeletingCourseId] = useState<string | null>(null);
  const [deletingCourse, setDeletingCourse] = useState<Course | null>(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
      return;
    }

    if (status === 'authenticated') {
      fetchCourses();
    }
  }, [status, router]);

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/courses');
      if (response.ok) {
        const data = await response.json();
        setCourses(data.courses);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = () => {
    router.push('/teacher/courses/new');
  };

  const handleCourseClick = (courseId: string) => {
    router.push(`/teacher/courses/${courseId}`);
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/signin' });
  };

  const handleDeleteCourse = async (courseId: string) => {
    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Refresh courses list
        fetchCourses();
        setDeletingCourseId(null);
        setDeletingCourse(null);
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to delete course');
      }
    } catch (error) {
      console.error('Error deleting course:', error);
      alert('Failed to delete course');
    }
  };

  const handleEditCourse = (courseId: string) => {
    router.push(`/teacher/courses/${courseId}/edit`);
  };

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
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
              <GraduationCap className="size-10 text-blue-600" />
              <span className="text-xl font-semibold">Dashboard</span>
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" style={{ marginBottom: '32px' }}>
          <div>
            <h2 className="text-2xl font-semibold mb-1">Khóa học của tôi</h2>
            <p className="text-sm text-gray-600">{courses.length} khóa học</p>
          </div>
          <Button 
            onClick={handleCreateCourse} 
            className="gap-2 bg-blue-600 hover:bg-blue-700 h-11 px-6"
          >
            <Plus className="size-5" />
            Tạo khóa học mới
          </Button>
        </div>

        {/* Course Grid */}
        {courses.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có khóa học nào</h3>
            <p className="text-gray-600 mb-6">Tạo khóa học đầu tiên để bắt đầu</p>
            <Button onClick={handleCreateCourse} className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Plus className="size-5" />
              Tạo khóa học mới
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card
                key={course._id}
                className="cursor-pointer hover:shadow-md transition-all duration-150 border border-gray-200 rounded-lg"
                onClick={() => handleCourseClick(course._id)}
              >
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div className="text-3xl">📘</div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="size-8 p-0 hover:bg-gray-100"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <MoreVertical className="size-4 text-gray-600" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenuItem 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditCourse(course._id);
                          }}
                          className="cursor-pointer"
                        >
                          <Edit2 className="mr-2 size-4" />
                          Chỉnh sửa
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeletingCourseId(course._id);
                            setDeletingCourse(course);
                          }}
                          className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                        >
                          <Trash2 className="mr-2 size-4" />
                          Xóa
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 min-h-[56px]">{course.title}</h3>
                  <div className="flex flex-col gap-1 text-sm text-gray-600">
                    <span>{course.lessons?.length || 0} bài học</span>
                    <span>0 lớp</span>
                  </div>
                  {course.description && (
                    <p className="text-sm text-gray-500 mt-3 line-clamp-2">{course.description}</p>
                  )}
                </CardContent>
              </Card>
            ))}
            {/* Add Course Card */}
            <Card
              className="cursor-pointer hover:shadow-md transition-all duration-150 border-2 border-dashed border-gray-300 hover:border-blue-600 rounded-lg bg-gray-50 hover:bg-blue-50"
              onClick={handleCreateCourse}
            >
              <CardContent className="p-5 h-full flex flex-col items-center justify-center min-h-[200px]">
                <Plus className="size-12 text-gray-400 mb-3" />
                <p className="text-gray-600 font-medium">Thêm khóa học</p>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={deletingCourseId !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingCourseId(null);
            setDeletingCourse(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa khóa học</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa khóa học "<strong>{deletingCourse?.title}</strong>"? 
              Hành động này sẽ xóa toàn bộ {deletingCourse?.lessons?.length || 0} bài học và không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingCourseId && handleDeleteCourse(deletingCourseId)}
              className="bg-red-600 hover:bg-red-700"
            >
              Xóa khóa học
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
