import CourseEditClient from './CourseEditClient';

export default async function CourseEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return <CourseEditClient courseId={id} />;
}
