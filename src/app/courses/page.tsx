/**
 * Courses Page
 * Protected route - requires authentication
 */

import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Courses | English Speaking Practice Platform',
  description: 'Browse courses',
};

export default async function CoursesPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/auth/signin?callbackUrl=/courses');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Available Courses
          </h2>
          <p className="text-gray-600">
            Courses will be displayed here. (Coming soon)
          </p>
        </div>
      </main>
    </div>
  );
}
