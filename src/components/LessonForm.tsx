'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle } from 'lucide-react';

interface LessonFormProps {
  courseId: string;
  lesson?: {
    _id?: string;
    title: string;
    description?: string;
    content?: string;
  };
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export default function LessonForm({ courseId, lesson, open, onOpenChange, onSuccess }: LessonFormProps) {
  const [title, setTitle] = useState(lesson?.title || '');
  const [description, setDescription] = useState(lesson?.description || '');
  const [content, setContent] = useState(lesson?.content || '');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = !!lesson?._id;

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!title.trim()) {
      newErrors.title = 'Tiêu đề bài học là bắt buộc';
    } else if (title.length > 200) {
      newErrors.title = 'Tiêu đề không được vượt quá 200 ký tự';
    }

    if (description && description.length > 1000) {
      newErrors.description = 'Mô tả không được vượt quá 1000 ký tự';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const url = isEditMode
        ? `/api/courses/${courseId}/lessons/${lesson._id}`
        : `/api/courses/${courseId}/lessons`;
      
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          content: content.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save lesson');
      }

      // Reset form
      setTitle('');
      setDescription('');
      setContent('');
      setErrors({});
      onOpenChange(false);
      onSuccess();
    } catch (error: any) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isEditMode) {
      setTitle('');
      setDescription('');
      setContent('');
    } else {
      setTitle(lesson.title);
      setDescription(lesson.description || '');
      setContent(lesson.content || '');
    }
    setErrors({});
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? 'Chỉnh sửa bài học' : 'Thêm bài học mới'}
          </DialogTitle>
          <DialogClose onClick={handleClose} />
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="lesson-title">
              Tiêu đề bài học <span className="text-red-500">*</span>
            </Label>
            <Input
              id="lesson-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tiêu đề bài học"
              maxLength={200}
              className={errors.title ? 'border-red-500' : ''}
              autoFocus
            />
            <div className="flex justify-between items-center min-h-[20px]">
              {errors.title && (
                <div className="flex items-center gap-1 text-red-500 text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>{errors.title}</span>
                </div>
              )}
              <span
                className={`text-sm ml-auto ${
                  title.length > 180 ? 'text-amber-600' : 'text-gray-500'
                }`}
              >
                {title.length}/200
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="lesson-description">Mô tả bài học</Label>
            <Textarea
              id="lesson-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Nhập mô tả bài học (tùy chọn)"
              maxLength={1000}
              rows={3}
              className={errors.description ? 'border-red-500' : ''}
            />
            <div className="flex justify-between items-center min-h-[20px]">
              {errors.description && (
                <div className="flex items-center gap-1 text-red-500 text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>{errors.description}</span>
                </div>
              )}
              <span
                className={`text-sm ml-auto ${
                  description.length > 900 ? 'text-amber-600' : 'text-gray-500'
                }`}
              >
                {description.length}/1000
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="lesson-content">Nội dung bài học</Label>
            <Textarea
              id="lesson-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Nhập nội dung bài học (tùy chọn)"
              rows={6}
            />
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span>{errors.submit}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Hủy
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? 'Đang lưu...'
                : isEditMode
                ? 'Cập nhật bài học'
                : 'Thêm bài học'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
