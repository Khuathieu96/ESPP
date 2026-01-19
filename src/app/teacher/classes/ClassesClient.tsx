'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface Course {
  id: string;
  title: string;
  description?: string;
}

interface ClassData {
  id: string;
  name: string;
  description?: string;
  accessCode: string;
  courseId: { id: string; title: string; description?: string };
  students: any[];
  unlockedLessons: string[];
  isActive: boolean;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export default function ClassesClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [classes, setClasses] = useState<ClassData[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newClass, setNewClass] = useState({
    name: '',
    courseId: '',
    description: '',
    startDate: '',
    endDate: '',
  });
  const [errors, setErrors] = useState<any>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchClasses();
    fetchCourses();
  }, []);

  useEffect(() => {
    if (searchParams.get('success') === 'created') {
      setTimeout(() => {
        router.replace('/teacher/classes');
      }, 3000);
    }
  }, [searchParams, router]);

  const fetchClasses = async () => {
    try {
      const response = await fetch('/api/classes');
      if (!response.ok) throw new Error('Failed to fetch classes');
      const data = await response.json();
      setClasses(data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/courses');
      if (!response.ok) throw new Error('Failed to fetch courses');
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const validateForm = () => {
    const newErrors: any = {};
    if (!newClass.name.trim()) {
      newErrors.name = 'Tên lớp học là bắt buộc';
    } else if (newClass.name.length > 200) {
      newErrors.name = 'Tên không được vượt quá 200 ký tự';
    }

    if (!newClass.courseId) {
      newErrors.courseId = 'Vui lòng chọn khóa học';
    }

    if (newClass.description && newClass.description.length > 1000) {
      newErrors.description = 'Mô tả không được vượt quá 1000 ký tự';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateClass = async () => {
    console.log('🔵 handleCreateClass called');
    console.log('📝 Form data:', newClass);
    
    const isValid = validateForm();
    console.log('✅ Validation result:', isValid);
    console.log('❌ Validation errors:', errors);
    
    if (!isValid) {
      console.log('⛔ Validation failed, stopping');
      return;
    }

    setIsSaving(true);
    console.log('🚀 Starting API request...');
    
    try {
      const response = await fetch('/api/classes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newClass),
      });

      console.log('📡 API response status:', response.status);

      if (!response.ok) {
        const error = await response.json();
        console.log('❌ API error:', error);
        throw new Error(error.error || 'Failed to create class');
      }

      const createdClass = await response.json();
      console.log('✅ Class created:', createdClass);
      
      setShowCreateDialog(false);
      setNewClass({ name: '', courseId: '', description: '', startDate: '', endDate: '' });
      router.push(`/teacher/classes/${createdClass.id}?success=created`);
    } catch (error: any) {
      console.error('💥 Error creating class:', error);
      alert(error.message);
    } finally {
      setIsSaving(false);
      console.log('✅ Request completed');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải lớp học...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Success Message */}
      {searchParams.get('success') === 'created' && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800">✅ Lớp học đã được tạo thành công!</p>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý lớp học</h1>
          <p className="text-gray-600 mt-1">
            Tạo lớp, phân phát bài tập và theo dõi tiến độ học sinh
          </p>
        </div>
        <button
          onClick={() => setShowCreateDialog(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          + Tạo lớp mới
        </button>
      </div>

      {/* Classes Grid */}
      {classes.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg mb-4">📚 Chưa có lớp học nào</p>
          <p className="text-gray-400 mb-6">Tạo lớp học đầu tiên để bắt đầu!</p>
          <button
            onClick={() => setShowCreateDialog(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Tạo lớp học
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <div
              key={cls.id}
              onClick={() => router.push(`/teacher/classes/${cls.id}`)}
              className="border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-900">{cls.name}</h3>
                <span
                  className={`px-2 py-1 text-xs rounded ${
                    cls.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {cls.isActive ? 'Hoạt động' : 'Đã đóng'}
                </span>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  📖 {cls.courseId?.title || 'N/A'}
                </p>
                <p className="text-sm text-gray-500">
                  🔑 Mã: <span className="font-mono font-bold">{cls.accessCode}</span>
                </p>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>👥 {cls.students.length} học sinh</span>
                <span>📝 {cls.unlockedLessons.length} bài</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Class Dialog */}
      {showCreateDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4">Tạo lớp học mới</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Tên lớp học <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newClass.name}
                  onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="VD: Lớp A2 - Thứ 2, 7PM"
                  maxLength={200}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  {newClass.name.length}/200 ký tự
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Khóa học <span className="text-red-500">*</span>
                </label>
                <select
                  value={newClass.courseId}
                  onChange={(e) =>
                    setNewClass({ ...newClass, courseId: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">-- Chọn khóa học --</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
                {errors.courseId && (
                  <p className="text-red-500 text-sm mt-1">{errors.courseId}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Mô tả (tuỳ chọn)
                </label>
                <textarea
                  value={newClass.description}
                  onChange={(e) =>
                    setNewClass({ ...newClass, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  rows={3}
                  placeholder="Mô tả về lớp học..."
                  maxLength={1000}
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  {newClass.description.length}/1000 ký tự
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowCreateDialog(false);
                  setNewClass({
                    name: '',
                    courseId: '',
                    description: '',
                    startDate: '',
                    endDate: '',
                  });
                  setErrors({});
                }}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                disabled={isSaving}
              >
                Huỷ
              </button>
              <button
                onClick={handleCreateClass}
                disabled={isSaving}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
              >
                {isSaving ? 'Đang tạo...' : 'Tạo lớp học'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
