'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ExerciseType,
  IFillInBlankExercise,
  IMultipleChoiceExercise,
  ISpeakingExercise,
} from '@/types/exercise';
import SpeakingPractice from '@/components/SpeakingPractice';

interface LessonPracticeClientProps {
  accessCode: string;
  lessonId: string;
}

export default function LessonPracticeClient({
  accessCode,
  lessonId,
}: LessonPracticeClientProps) {
  const router = useRouter();
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    fetchLesson();
  }, [accessCode, lessonId]);

  const fetchLesson = async () => {
    try {
      // Fetch class data with unlocked lessons (includes exercises)
      const classResponse = await fetch(`/api/practice/${accessCode}`);
      if (!classResponse.ok) throw new Error('Class not found');
      const classData = await classResponse.json();

      // Find the lesson in the unlocked lessons
      const foundLesson = classData.course.lessons.find(
        (l: any) => (l._id?.toString() || l.id) === lessonId
      );

      if (!foundLesson) {
        throw new Error('Lesson not found or not unlocked');
      }

      setLesson(foundLesson);
      setAnswers(new Array(foundLesson?.exercises?.length || 0).fill(null));
    } catch (error) {
      console.error('Error fetching lesson:', error);
      alert('Không thể tải bài học. Vui lòng thử lại.');
      router.push(`/practice/${accessCode}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (index: number, answer: any) => {
    const newAnswers = [...answers];
    newAnswers[index] = answer;
    setAnswers(newAnswers);
  };

  const checkAnswers = () => {
    const newResults = lesson.exercises.map((exercise: any, index: number) => {
      const studentAnswer = answers[index];
      let isCorrect = false;
      let feedback = '';

      switch (exercise.type) {
        case ExerciseType.FILL_IN_BLANK:
          const fillEx = exercise as IFillInBlankExercise;
          const expected = fillEx.caseSensitive
            ? fillEx.answer
            : fillEx.answer.toLowerCase();
          const actual = fillEx.caseSensitive
            ? studentAnswer
            : studentAnswer?.toLowerCase();
          isCorrect = expected === actual;
          feedback = isCorrect
            ? '✅ Chính xác!'
            : `❌ Sai. Đáp án đúng: "${fillEx.answer}"`;
          break;

        case ExerciseType.MULTIPLE_CHOICE:
          const mcEx = exercise as IMultipleChoiceExercise;
          isCorrect = studentAnswer === mcEx.correctAnswer;
          feedback = isCorrect
            ? '✅ Chính xác!'
            : `❌ Sai. Đáp án đúng: "${mcEx.options[mcEx.correctAnswer]}"`;
          break;

        case ExerciseType.SPEAKING:
          // Speaking exercises will be evaluated by AI in Sprint 5
          isCorrect = true;
          feedback = '🎤 Bài nói đã được ghi nhận. Chờ đánh giá từ AI.';
          break;
      }

      return { isCorrect, feedback };
    });

    setResults(newResults);
    setShowResults(true);
  };

  const resetExercises = () => {
    setAnswers(new Array(lesson.exercises.length).fill(null));
    setShowResults(false);
    setResults([]);
    setCurrentExerciseIndex(0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải bài học...</p>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-red-500">Không tìm thấy bài học.</p>
      </div>
    );
  }

  const currentExercise = lesson.exercises?.[currentExerciseIndex];
  const totalExercises = lesson.exercises?.length || 0;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const score =
    totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <button
          onClick={() => router.push(`/practice/${accessCode}`)}
          className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
        >
          ← Quay lại danh sách bài học
        </button>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {lesson.title}
          </h1>
          {lesson.description && (
            <p className="text-gray-600 mb-4">{lesson.description}</p>
          )}
          {lesson.content && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-bold mb-2">📝 Nội dung bài học:</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{lesson.content}</p>
            </div>
          )}
        </div>

        {/* Exercises */}
        {totalExercises === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-gray-500 text-lg">📭 Bài học này chưa có bài tập</p>
          </div>
        ) : !showResults ? (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-bold">
                  Bài tập {currentExerciseIndex + 1}/{totalExercises}
                </h2>
                <span className="text-sm text-gray-600">
                  {currentExerciseIndex + 1} / {totalExercises}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{
                    width: `${((currentExerciseIndex + 1) / totalExercises) * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            {currentExercise && (
              <ExerciseRenderer
                exercise={currentExercise}
                answer={answers[currentExerciseIndex]}
                onAnswerChange={(answer) =>
                  handleAnswerChange(currentExerciseIndex, answer)
                }
              />
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <button
                onClick={() =>
                  setCurrentExerciseIndex(Math.max(0, currentExerciseIndex - 1))
                }
                disabled={currentExerciseIndex === 0}
                className="px-6 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ← Trước
              </button>

              {currentExerciseIndex === totalExercises - 1 ? (
                <button
                  onClick={checkAnswers}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                >
                  Nộp bài
                </button>
              ) : (
                <button
                  onClick={() =>
                    setCurrentExerciseIndex(
                      Math.min(totalExercises - 1, currentExerciseIndex + 1)
                    )
                  }
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Tiếp theo →
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6">
            {/* Results */}
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold mb-2">
                {score >= 80 ? '🎉' : score >= 50 ? '👍' : '💪'} Kết quả
              </h2>
              <div className="text-6xl font-bold text-blue-600 mb-2">
                {score}%
              </div>
              <p className="text-lg text-gray-600">
                Đúng {correctCount}/{totalExercises} câu
              </p>
            </div>

            {/* Detailed Results */}
            <div className="space-y-4">
              {lesson.exercises.map((exercise: any, index: number) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold">
                      Câu {index + 1}: {exercise.question}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded ${
                        results[index].isCorrect
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {results[index].isCorrect ? '✓' : '✗'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {results[index].feedback}
                  </p>
                  <p className="text-sm text-gray-500">
                    <strong>Câu trả lời của bạn:</strong>{' '}
                    {answers[index]?.toString() || '(Không trả lời)'}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={resetExercises}
                className="flex-1 px-6 py-3 border rounded-lg hover:bg-gray-50 font-medium"
              >
                Làm lại
              </button>
              <button
                onClick={() => router.push(`/practice/${accessCode}`)}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Quay lại danh sách
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Exercise Renderer Component
function ExerciseRenderer({
  exercise,
  answer,
  onAnswerChange,
}: {
  exercise: any;
  answer: any;
  onAnswerChange: (answer: any) => void;
}) {
  if (exercise.type === ExerciseType.FILL_IN_BLANK) {
    return (
      <div>
        <h3 className="text-lg font-bold mb-3">{exercise.question}</h3>
        <input
          type="text"
          value={answer || ''}
          onChange={(e) => onAnswerChange(e.target.value)}
          className="w-full px-4 py-3 border-2 rounded-lg text-lg"
          placeholder="Nhập câu trả lời..."
        />
      </div>
    );
  }

  if (exercise.type === ExerciseType.MULTIPLE_CHOICE) {
    return (
      <div>
        <h3 className="text-lg font-bold mb-4">{exercise.question}</h3>
        <div className="space-y-3">
          {exercise.options.map((option: string, index: number) => (
            <button
              key={index}
              onClick={() => onAnswerChange(index)}
              className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                answer === index
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <span className="font-bold mr-3">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
              {answer === index && (
                <span className="float-right text-blue-600">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (exercise.type === ExerciseType.SPEAKING) {
    const speakingEx = exercise as ISpeakingExercise;
    return (
      <SpeakingPractice
        question={speakingEx.question}
        expectedResponse={speakingEx.expectedResponse}
        botPrompt={speakingEx.botPrompt}
        maxAttempts={speakingEx.maxAttempts}
        minimumScore={speakingEx.minimumScore}
        onComplete={(result) => {
          onAnswerChange({
            transcript: result.transcript,
            score: result.score,
            isCorrect: result.isCorrect,
          });
        }}
      />
    );
  }

  return null;
}
