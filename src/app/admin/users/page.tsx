/**
 * Admin Users Page
 * Protected route - requires admin role only
 */

import { requireRole } from '@/lib/session';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'User Management | Admin Dashboard',
  description: 'Manage system users',
};

export default async function AdminUsersPage() {
  try {
    const user = await requireRole('admin');

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
            <p className="text-sm text-gray-600">Admin Dashboard</p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              System Users
            </h2>
            <p className="text-gray-600">
              User management features will be displayed here. (Coming soon)
            </p>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    redirect('/auth/signin');
  }
}
