/**
 * Tests for NextAuth configuration
 * Testing authentication provider setup
 */

import { authOptions } from '@/lib/auth';
import { connectTestDB, disconnectTestDB, clearTestDB } from '../../helpers/db-helper';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

describe('NextAuth Configuration', () => {
  beforeAll(async () => {
    await connectTestDB();
  }, 30000);

  afterAll(async () => {
    await disconnectTestDB();
  }, 30000);

  beforeEach(async () => {
    await clearTestDB();
    
    // Create test user
    await User.create({
      email: 'test@test.com',
      password: await bcrypt.hash('Password123!', 10),
      name: 'Test User',
      role: 'teacher',
    });
  });

  describe('AuthOptions Configuration', () => {
    it('should have providers defined', () => {
      expect(authOptions.providers).toBeDefined();
      expect(Array.isArray(authOptions.providers)).toBe(true);
      expect(authOptions.providers.length).toBeGreaterThan(0);
    });

    it('should have credentials provider', () => {
      const credentialsProvider = authOptions.providers.find(
        (provider: any) => provider.id === 'credentials'
      );
      expect(credentialsProvider).toBeDefined();
    });

    it('should have session configuration', () => {
      expect(authOptions.session).toBeDefined();
      expect(authOptions.session?.strategy).toBe('jwt');
    });

    it('should have callbacks defined', () => {
      expect(authOptions.callbacks).toBeDefined();
      expect(authOptions.callbacks?.jwt).toBeDefined();
      expect(authOptions.callbacks?.session).toBeDefined();
    });

    it('should have pages configuration', () => {
      expect(authOptions.pages).toBeDefined();
      expect(authOptions.pages?.signIn).toBeDefined();
    });
  });

  describe('Credentials Provider', () => {
    it('should have email and password fields', () => {
      const credentialsProvider = authOptions.providers.find(
        (provider: any) => provider.id === 'credentials'
      ) as any;

      expect(credentialsProvider.credentials).toBeDefined();
      expect(credentialsProvider.credentials.email).toBeDefined();
      expect(credentialsProvider.credentials.password).toBeDefined();
    });

    it('should authorize valid credentials', async () => {
      const credentialsProvider = authOptions.providers.find(
        (provider: any) => provider.id === 'credentials'
      ) as any;

      const result = await credentialsProvider.authorize(
        {
          email: 'test@test.com',
          password: 'Password123!',
        },
        {} as any
      );

      expect(result).toBeDefined();
      expect(result.email).toBe('test@test.com');
      expect(result.role).toBe('teacher');
    });

    it('should reject invalid email', async () => {
      const credentialsProvider = authOptions.providers.find(
        (provider: any) => provider.id === 'credentials'
      ) as any;

      const result = await credentialsProvider.authorize(
        {
          email: 'wrong@test.com',
          password: 'Password123!',
        },
        {} as any
      );

      expect(result).toBeNull();
    });

    it('should reject invalid password', async () => {
      const credentialsProvider = authOptions.providers.find(
        (provider: any) => provider.id === 'credentials'
      ) as any;

      const result = await credentialsProvider.authorize(
        {
          email: 'test@test.com',
          password: 'WrongPassword!',
        },
        {} as any
      );

      expect(result).toBeNull();
    });

    it('should not include password in returned user', async () => {
      const credentialsProvider = authOptions.providers.find(
        (provider: any) => provider.id === 'credentials'
      ) as any;

      const result = await credentialsProvider.authorize(
        {
          email: 'test@test.com',
          password: 'Password123!',
        },
        {} as any
      );

      expect(result?.password).toBeUndefined();
    });
  });

  describe('JWT Callback', () => {
    it('should add user id to token', async () => {
      const user = await User.findOne({ email: 'test@test.com' });
      
      const token = await authOptions.callbacks!.jwt!({
        token: {},
        user: {
          id: user!._id.toString(),
          email: user!.email,
          name: user!.name,
          role: user!.role,
        },
      } as any);

      expect(token.id).toBe(user!._id.toString());
    });

    it('should add user role to token', async () => {
      const user = await User.findOne({ email: 'test@test.com' });
      
      const token = await authOptions.callbacks!.jwt!({
        token: {},
        user: {
          id: user!._id.toString(),
          email: user!.email,
          name: user!.name,
          role: user!.role,
        },
      } as any);

      expect(token.role).toBe('teacher');
    });

    it('should preserve existing token data', async () => {
      const token = await authOptions.callbacks!.jwt!({
        token: { id: '123', role: 'student', someOtherField: 'value' },
        user: undefined,
      } as any);

      expect(token.id).toBe('123');
      expect(token.role).toBe('student');
      expect(token.someOtherField).toBe('value');
    });
  });

  describe('Session Callback', () => {
    it('should add user id to session', async () => {
      const session = await authOptions.callbacks!.session!({
        session: { user: {} } as any,
        token: { id: 'user123', role: 'teacher' } as any,
      } as any);

      expect(session.user.id).toBe('user123');
    });

    it('should add user role to session', async () => {
      const session = await authOptions.callbacks!.session!({
        session: { user: {} } as any,
        token: { id: 'user123', role: 'teacher' } as any,
      } as any);

      expect(session.user.role).toBe('teacher');
    });

    it('should preserve existing session data', async () => {
      const session = await authOptions.callbacks!.session!({
        session: { user: { email: 'test@test.com', name: 'Test' } } as any,
        token: { id: 'user123', role: 'teacher' } as any,
      } as any);

      expect(session.user.email).toBe('test@test.com');
      expect(session.user.name).toBe('Test');
      expect(session.user.id).toBe('user123');
      expect(session.user.role).toBe('teacher');
    });
  });

  describe('Session Strategy', () => {
    it('should use JWT strategy', () => {
      expect(authOptions.session?.strategy).toBe('jwt');
    });

    it('should have appropriate maxAge for JWT', () => {
      // Default NextAuth JWT maxAge is 30 days
      expect(authOptions.session?.maxAge).toBeUndefined(); // Uses default
    });
  });
});
