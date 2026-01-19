import LessonDetailClient from './LessonDetailClient';

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ id: string; lessonId: string }>;
}) {
  const { id, lessonId } = await params;

  return <LessonDetailClient courseId={id} lessonId={lessonId} />;
}
