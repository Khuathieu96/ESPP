/**
 * Student Learning Page
 * Protected route - requires student or admin role
 */

import { requireRole } from '@/lib/session';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'My Learning | Student Dashboard',
  description: 'Your learning dashboard',
};

export default async function StudentLearningPage() {
  try {
    const user = await requireRole(['student', 'admin']);

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-2xl font-bold text-gray-900">My Learning</h1>
            <p className="text-sm text-gray-600">Student Dashboard</p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Welcome, {user.name}
            </h2>
            <p className="text-gray-600">
              Your enrolled courses will be displayed here. (Coming soon)
            </p>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    redirect('/auth/signin');
  }
}
