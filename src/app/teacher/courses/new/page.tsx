'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LogOut, User } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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

const MAX_TITLE_LENGTH = 200;
const MAX_DESCRIPTION_LENGTH = 2000;

export default function NewCoursePage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState('');
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTitleChange = (value: string) => {
    if (value.length <= MAX_TITLE_LENGTH) {
      setTitle(value);
      setTitleError('');
    }
  };

  const handleDescriptionChange = (value: string) => {
    if (value.length <= MAX_DESCRIPTION_LENGTH) {
      setDescription(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      setTitleError('Vui lòng nhập tiêu đề khóa học');
      document.getElementById('title')?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push(`/teacher/courses/${data.course._id || data.course.id}?success=created`);
      } else {
        setTitleError(data.error || 'Failed to create course');
      }
    } catch (error) {
      console.error('Error creating course:', error);
      setTitleError('An error occurred while creating the course');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (title || description) {
      setShowCancelDialog(true);
    } else {
      router.back();
    }
  };

  const confirmCancel = () => {
    setShowCancelDialog(false);
    router.back();
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/signin' });
  };

  const titleCharCount = title.length;
  const descCharCount = description.length;
  const isTitleNearLimit = titleCharCount >= MAX_TITLE_LENGTH * 0.9;
  const isDescNearLimit = descCharCount >= MAX_DESCRIPTION_LENGTH * 0.9;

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
                onClick={handleCancel}
                className="gap-2 hover:bg-gray-100 -ml-2"
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">Quay lại</span>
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200" style={{ padding: '32px' }}>
          <h1 className="text-2xl font-semibold mb-6">Tạo khóa học mới</h1>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Title Field */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-semibold flex items-center gap-1">
                Tiêu đề khóa học <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Nhập tiêu đề khóa học"
                className={`h-11 border ${titleError ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'} focus-visible:ring-blue-600`}
                style={{ borderRadius: '6px' }}
                autoFocus
              />
              <div className="flex justify-between items-center">
                {titleError ? (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <span>⚠️</span> {titleError}
                  </p>
                ) : (
                  <div />
                )}
                <p className={`text-xs ${isTitleNearLimit ? 'text-amber-600 font-medium' : 'text-gray-500'}`}>
                  {titleCharCount}/{MAX_TITLE_LENGTH} ký tự
                </p>
              </div>
            </div>

            {/* Description Field */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-semibold">
                Mô tả khóa học <span className="text-gray-500 font-normal">(tùy chọn)</span>
              </Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => handleDescriptionChange(e.target.value)}
                placeholder="Nhập mô tả về khóa học của bạn..."
                rows={6}
                className="resize-none border-gray-300 focus-visible:ring-blue-600"
                style={{ borderRadius: '6px', minHeight: '120px', maxHeight: '300px' }}
              />
              <div className="flex justify-end">
                <p className={`text-xs ${isDescNearLimit ? 'text-amber-600 font-medium' : 'text-gray-500'}`}>
                  {descCharCount}/{MAX_DESCRIPTION_LENGTH} ký tự
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isSubmitting}
                className="h-11 px-6 border-gray-300 hover:bg-gray-50"
              >
                Hủy
              </Button>
              <Button
                type="submit"
                disabled={!title.trim() || isSubmitting}
                className="h-11 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="mr-2">⏳</span>
                    Đang tạo...
                  </>
                ) : (
                  'Tạo khóa học'
                )}
              </Button>
            </div>
          </form>
        </div>
      </main>

      {/* Cancel Confirmation Dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc muốn hủy?</AlertDialogTitle>
            <AlertDialogDescription>
              Dữ liệu chưa lưu sẽ bị mất.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Tiếp tục chỉnh sửa</AlertDialogCancel>
            <AlertDialogAction onClick={confirmCancel} className="bg-red-600 hover:bg-red-700">
              Hủy bỏ
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
