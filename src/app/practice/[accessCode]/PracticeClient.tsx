'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface PracticeClientProps {
  accessCode: string;
}

export default function PracticeClient({ accessCode }: PracticeClientProps) {
  const router = useRouter();
  const [classData, setClassData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClassData();
  }, [accessCode]);

  const fetchClassData = async () => {
    try {
      const response = await fetch(`/api/practice/${accessCode.toUpperCase()}`);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Không thể truy cập lớp học');
      }
      const data = await response.json();
      setClassData(data);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-700 font-medium">Đang tải bài học...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-pink-100">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg max-w-md">
          <div className="text-6xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-red-600 mb-2">Không thể truy cập</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <p className="text-sm text-gray-500">
            Vui lòng kiểm tra lại mã truy cập hoặc liên hệ giáo viên.
          </p>
        </div>
      </div>
    );
  }

  const { class: classInfo, course, studentCount } = classData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Class Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {classInfo.name}
            </h1>
            <p className="text-xl text-blue-600 font-medium">{course.title}</p>
            {classInfo.description && (
              <p className="text-gray-600 mt-2">{classInfo.description}</p>
            )}
          </div>

          <div className="flex justify-center items-center gap-6 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <span className="text-2xl">👥</span>
              <span>{studentCount} học sinh</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span>{course.lessons.length} bài học</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-2xl">🔑</span>
              <span className="font-mono font-bold">{classInfo.accessCode}</span>
            </span>
          </div>
        </div>

        {/* Course Description */}
        {course.description && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-3">📖 Giới thiệu khóa học</h2>
            <p className="text-gray-700">{course.description}</p>
          </div>
        )}

        {/* Lessons List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">🎯 Bài học</h2>
          {course.lessons.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg mb-2">📭 Chưa có bài học nào được mở</p>
              <p className="text-sm">Giáo viên sẽ mở khóa bài học sớm!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {course.lessons
                .sort((a: any, b: any) => a.order - b.order)
                .map((lesson: any) => (
                  <div
                    key={lesson.id}
                    onClick={() =>
                      router.push(
                        `/practice/${accessCode}/lesson/${lesson.id}`
                      )
                    }
                    className="border-2 border-gray-200 rounded-lg p-5 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer bg-gradient-to-r from-white to-blue-50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          <span className="text-blue-600">Bài {lesson.order}:</span>{' '}
                          {lesson.title}
                        </h3>
                        {lesson.description && (
                          <p className="text-gray-600 mb-2">{lesson.description}</p>
                        )}
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-600">
                            📝 {lesson.exerciseCount} bài tập
                          </span>
                        </div>
                      </div>
                      <button className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                        Bắt đầu →
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="mt-6 bg-blue-50 rounded-lg p-4 text-center text-sm text-gray-600">
          <p>💡 <strong>Mẹo:</strong> Hoàn thành tất cả bài tập để đạt điểm cao nhất!</p>
        </div>
      </div>
    </div>
  );
}
