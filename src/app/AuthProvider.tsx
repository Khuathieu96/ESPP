'use client';

/**
 * Session Provider Component
 * Wraps app with NextAuth session context
 */

import { SessionProvider } from 'next-auth/react';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
