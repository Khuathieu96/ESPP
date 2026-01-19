'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface ClassDetailClientProps {
  classId: string;
}

export default function ClassDetailClient({ classId }: ClassDetailClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [classData, setClassData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    fetchClass();
  }, [classId]);

  useEffect(() => {
    if (searchParams.get('success') === 'created') {
      setTimeout(() => {
        router.replace(`/teacher/classes/${classId}`);
      }, 3000);
    }
  }, [searchParams, router, classId]);

  const fetchClass = async () => {
    try {
      const response = await fetch(`/api/classes/${classId}`);
      if (!response.ok) throw new Error('Failed to fetch class');
      const data = await response.json();
      setClassData(data);
    } catch (error) {
      console.error('Error fetching class:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAccessCode = () => {
    navigator.clipboard.writeText(classData.accessCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyAccessLink = () => {
    const url = `${window.location.origin}/practice/${classData.accessCode}`;
    navigator.clipboard.writeText(url);
    alert('Đã sao chép link truy cập!');
  };

  const handleToggleLessonLock = async (lessonId: string) => {
    const isUnlocked = classData.unlockedLessons.includes(lessonId);
    const updatedUnlocked = isUnlocked
      ? classData.unlockedLessons.filter((id: string) => id !== lessonId)
      : [...classData.unlockedLessons, lessonId];

    try {
      const response = await fetch(`/api/classes/${classId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ unlockedLessons: updatedUnlocked }),
      });

      if (!response.ok) throw new Error('Failed to update lessons');
      await fetchClass();
    } catch (error) {
      console.error('Error updating lessons:', error);
      alert('Không thể cập nhật. Vui lòng thử lại.');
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

  if (!classData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-red-500">Không tìm thấy lớp học.</p>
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

      {/* Back Button */}
      <button
        onClick={() => router.push('/teacher/classes')}
        className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
      >
        ← Quay lại danh sách lớp
      </button>

      {/* Class Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {classData.name}
            </h1>
            <p className="text-gray-600 mb-4">
              📖 {classData.courseId?.title || 'N/A'}
            </p>
            {classData.description && (
              <p className="text-gray-600 mb-4">{classData.description}</p>
            )}
          </div>
          <span
            className={`px-3 py-1 rounded ${
              classData.isActive
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {classData.isActive ? 'Hoạt động' : 'Đã đóng'}
          </span>
        </div>

        {/* Access Code Section */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-bold text-lg mb-2">🔑 Mã truy cập lớp học</h3>
          <div className="flex items-center gap-3">
            <code className="text-3xl font-bold font-mono text-blue-600">
              {classData.accessCode}
            </code>
            <button
              onClick={handleCopyAccessCode}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {copiedCode ? '✓ Đã sao chép' : 'Sao chép mã'}
            </button>
            <button
              onClick={handleCopyAccessLink}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Sao chép link
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Học sinh dùng mã này để truy cập bài tập tại /practice/{classData.accessCode}
          </p>
        </div>
      </div>

      {/* Students Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">
          👥 Học sinh ({classData.students.length})
        </h2>
        {classData.students.length === 0 ? (
          <p className="text-gray-500">Chưa có học sinh nào truy cập lớp học này.</p>
        ) : (
          <div className="space-y-2">
            {classData.students.map((student: any, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border rounded hover:bg-gray-50"
              >
                <div>
                  <p className="font-medium">{student.studentName}</p>
                  <p className="text-sm text-gray-500">
                    Truy cập lần đầu:{' '}
                    {new Date(student.accessedAt).toLocaleDateString('vi-VN')}
                  </p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <p>
                    ✅ {student.progress?.completedExercises || 0}/
                    {student.progress?.totalExercises || 0} bài tập
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lessons Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold mb-4">
          📚 Bài học ({classData.courseId?.lessons?.length || 0})
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          Nhấn vào biểu tượng khoá để mở/khoá bài học cho học sinh
        </p>

        {classData.courseId?.lessons?.length === 0 ? (
          <p className="text-gray-500">Khoá học chưa có bài học nào.</p>
        ) : (
          <div className="space-y-2">
            {classData.courseId?.lessons
              ?.sort((a: any, b: any) => a.order - b.order)
              .map((lesson: any) => {
                const isUnlocked = classData.unlockedLessons.includes(
                  lesson._id?.toString() || lesson.id
                );
                return (
                  <div
                    key={lesson._id || lesson.id}
                    className="flex items-center justify-between p-4 border rounded hover:bg-gray-50"
                  >
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">
                        {lesson.order}. {lesson.title}
                      </h3>
                      {lesson.description && (
                        <p className="text-sm text-gray-600">{lesson.description}</p>
                      )}
                      <p className="text-sm text-gray-500 mt-1">
                        📝 {lesson.exercises?.length || 0} bài tập
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleToggleLessonLock(lesson._id?.toString() || lesson.id)
                      }
                      className={`ml-4 p-3 rounded-lg ${
                        isUnlocked
                          ? 'bg-green-100 hover:bg-green-200'
                          : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                      title={isUnlocked ? 'Khoá bài học' : 'Mở khoá bài học'}
                    >
                      {isUnlocked ? '🔓 Đã mở' : '🔒 Đã khoá'}
                    </button>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
