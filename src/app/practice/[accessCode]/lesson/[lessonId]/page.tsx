/**
 * Student Lesson Practice Page
 * Route: /practice/[accessCode]/lesson/[lessonId]
 */

import LessonPracticeClient from './LessonPracticeClient';

export default async function LessonPracticePage({
  params,
}: {
  params: Promise<{ accessCode: string; lessonId: string }>;
}) {
  const { accessCode, lessonId } = await params;
  return <LessonPracticeClient accessCode={accessCode} lessonId={lessonId} />;
}
