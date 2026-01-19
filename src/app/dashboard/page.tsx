/**
 * Dashboard Page
 * Protected route - requires authentication
 */

import { getCurrentUser } from '@/lib/session';
import { redirect } from 'next/navigation';
import DashboardContent from './DashboardContent';

export const metadata = {
  title: 'Dashboard | English Speaking Practice Platform',
  description: 'Your dashboard',
};

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/auth/signin?callbackUrl=/dashboard');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardContent user={user} />
    </div>
  );
}
