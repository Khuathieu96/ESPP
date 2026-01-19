'use client';

/**
 * Dashboard Content Component
 * Client component for dashboard UI
 */

import { signOut } from 'next-auth/react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'teacher' | 'student' | 'admin';
}

interface DashboardContentProps {
  user: User;
}

export default function DashboardContent({ user }: DashboardContentProps) {
  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' });
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <nav className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">
              {user.name} ({user.role})
            </span>
            <button
              onClick={handleSignOut}
              className="text-sm text-blue-600 hover:text-blue-500 font-medium"
            >
              Sign Out
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Welcome, {user.name}!
          </h2>

          <div className="space-y-4">
            <div>
              <p className="text-gray-600">
                <strong>Email:</strong> {user.email}
              </p>
              <p className="text-gray-600">
                <strong>Role:</strong> <span className="capitalize">{user.role}</span>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* Courses Link */}
              <a
                href="/courses"
                className="block p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
              >
                <h3 className="text-lg font-medium text-blue-900">Courses</h3>
                <p className="mt-2 text-sm text-blue-700">
                  Browse and manage courses
                </p>
              </a>

              {/* Role-specific links */}
              {user.role === 'teacher' && (
                <a
                  href="/teacher/courses"
                  className="block p-6 bg-green-50 rounded-lg hover:bg-green-100 transition"
                >
                  <h3 className="text-lg font-medium text-green-900">
                    My Courses
                  </h3>
                  <p className="mt-2 text-sm text-green-700">
                    Create and manage your courses
                  </p>
                </a>
              )}

              {user.role === 'student' && (
                <a
                  href="/student/learning"
                  className="block p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
                >
                  <h3 className="text-lg font-medium text-purple-900">
                    My Learning
                  </h3>
                  <p className="mt-2 text-sm text-purple-700">
                    View your enrolled courses
                  </p>
                </a>
              )}

              {user.role === 'admin' && (
                <a
                  href="/admin/users"
                  className="block p-6 bg-red-50 rounded-lg hover:bg-red-100 transition"
                >
                  <h3 className="text-lg font-medium text-red-900">
                    User Management
                  </h3>
                  <p className="mt-2 text-sm text-red-700">
                    Manage system users
                  </p>
                </a>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
