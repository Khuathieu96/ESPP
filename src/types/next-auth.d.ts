/**
 * NextAuth TypeScript module augmentation
 * Extends default session and JWT types
 */

import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: 'teacher' | 'student' | 'admin';
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    role: 'teacher' | 'student' | 'admin';
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: 'teacher' | 'student' | 'admin';
  }
}
