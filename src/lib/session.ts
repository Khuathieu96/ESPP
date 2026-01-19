/**
 * Server-side session utilities
 * Helper functions for authentication and authorization
 */

import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth';

type UserRole = 'teacher' | 'student' | 'admin';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

/**
 * Get the current authenticated user from server session
 * @returns User object or null if not authenticated
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user) {
      return null;
    }

    return session.user;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

/**
 * Require authentication - throws error if not authenticated
 * @param message Optional custom error message
 * @returns User object
 * @throws Error if not authenticated
 */
export async function requireAuth(message = 'Unauthorized'): Promise<User> {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      throw new Error(message);
    }

    return user;
  } catch (error) {
    throw new Error(message);
  }
}

/**
 * Require specific role(s) - throws error if not authenticated or wrong role
 * @param allowedRoles Single role or array of allowed roles
 * @returns User object
 * @throws Error if not authenticated or wrong role
 */
export async function requireRole(
  allowedRoles: UserRole | UserRole[]
): Promise<User> {
  const user = await requireAuth();

  const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!rolesArray.includes(user.role)) {
    throw new Error('Forbidden');
  }

  return user;
}
