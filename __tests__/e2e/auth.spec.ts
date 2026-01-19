/**
 * E2E Tests for Authentication Flow
 * Tests user registration, login, and session management
 */

import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  const testUser = {
    email: `test-${Date.now()}@example.com`,
    password: 'TestPassword123!',
    name: 'Test User',
  };

  test.describe('User Registration', () => {
    test('should display registration page', async ({ page }) => {
      await page.goto('/auth/register');

      await expect(page).toHaveTitle(/Register|Sign Up/i);
      await expect(page.locator('h1, h2')).toContainText(/register|sign up|create account/i);
    });

    test('should show validation errors for empty form', async ({ page }) => {
      await page.goto('/auth/register');

      const submitButton = page.locator('button[type="submit"]');
      await submitButton.click();

      // Should show validation errors
      await expect(page.locator('text=/email.*required/i')).toBeVisible();
      await expect(page.locator('text=/password.*required/i')).toBeVisible();
      await expect(page.locator('text=/name.*required/i')).toBeVisible();
    });

    test('should show error for invalid email', async ({ page }) => {
      await page.goto('/auth/register');

      await page.fill('input[name="email"], input[type="email"]', 'invalid-email');
      await page.fill('input[name="password"], input[type="password"]', testUser.password);
      await page.fill('input[name="name"]', testUser.name);

      await page.locator('button[type="submit"]').click();

      await expect(page.locator('text=/invalid.*email/i')).toBeVisible();
    });

    test('should show error for weak password', async ({ page }) => {
      await page.goto('/auth/register');

      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', 'weak');
      await page.fill('input[name="name"]', testUser.name);

      await page.locator('button[type="submit"]').click();

      await expect(page.locator('text=/password.*8.*characters/i')).toBeVisible();
    });

    test('should successfully register new user', async ({ page }) => {
      await page.goto('/auth/register');

      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);
      await page.fill('input[name="name"]', testUser.name);

      // Select role (teacher or student)
      const roleSelect = page.locator('select[name="role"], input[value="teacher"], input[value="student"]');
      if (await roleSelect.count() > 0) {
        await roleSelect.first().click();
      }

      await page.locator('button[type="submit"]').click();

      // Should redirect to sign-in or dashboard
      await expect(page).toHaveURL(/\/(auth\/signin|dashboard)/);

      // If redirected to sign-in, should see success message
      if (page.url().includes('signin')) {
        await expect(page.locator('text=/success|registered|account created/i')).toBeVisible();
      }
    });

    test('should show error for duplicate email', async ({ page }) => {
      await page.goto('/auth/register');

      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);
      await page.fill('input[name="name"]', testUser.name);

      await page.locator('button[type="submit"]').click();

      await expect(page.locator('text=/already.*exists|email.*taken/i')).toBeVisible();
    });
  });

  test.describe('User Login', () => {
    test('should display login page', async ({ page }) => {
      await page.goto('/auth/signin');

      await expect(page).toHaveTitle(/Sign In|Login/i);
      await expect(page.locator('h1, h2')).toContainText(/sign in|login/i);
    });

    test('should show validation errors for empty form', async ({ page }) => {
      await page.goto('/auth/signin');

      await page.locator('button[type="submit"]').click();

      await expect(page.locator('text=/email.*required/i')).toBeVisible();
      await expect(page.locator('text=/password.*required/i')).toBeVisible();
    });

    test('should show error for invalid credentials', async ({ page }) => {
      await page.goto('/auth/signin');

      await page.fill('input[name="email"], input[type="email"]', 'wrong@example.com');
      await page.fill('input[name="password"], input[type="password"]', 'WrongPassword123!');

      await page.locator('button[type="submit"]').click();

      await expect(page.locator('text=/invalid.*credentials|incorrect.*password|email.*password/i')).toBeVisible();
    });

    test('should successfully log in with valid credentials', async ({ page }) => {
      await page.goto('/auth/signin');

      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);

      await page.locator('button[type="submit"]').click();

      // Should redirect to dashboard or home
      await expect(page).toHaveURL(/\/(dashboard|$)/);

      // Should see user name or welcome message
      await expect(page.locator('text=/welcome|dashboard/i')).toBeVisible();
    });

    test('should preserve callback URL after login', async ({ page }) => {
      await page.goto('/auth/signin?callbackUrl=/courses');

      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);

      await page.locator('button[type="submit"]').click();

      // Should redirect to callback URL
      await expect(page).toHaveURL(/\/courses/);
    });
  });

  test.describe('Session Persistence', () => {
    test.beforeEach(async ({ page }) => {
      // Log in before each test
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);
    });

    test('should persist session after page reload', async ({ page }) => {
      await page.goto('/dashboard');
      await expect(page.locator('text=/welcome|dashboard/i')).toBeVisible();

      await page.reload();

      // Should still be logged in
      await expect(page).toHaveURL(/\/dashboard/);
      await expect(page.locator('text=/welcome|dashboard/i')).toBeVisible();
    });

    test('should persist session across navigation', async ({ page }) => {
      await page.goto('/dashboard');
      await expect(page.locator('text=/welcome|dashboard/i')).toBeVisible();

      await page.goto('/courses');
      await expect(page).toHaveURL(/\/courses/);

      await page.goto('/dashboard');
      await expect(page).toHaveURL(/\/dashboard/);
    });

    test('should display user information in header/navbar', async ({ page }) => {
      await page.goto('/dashboard');

      // Should see user name or email in navbar
      const navbar = page.locator('nav, header');
      await expect(navbar).toContainText(new RegExp(testUser.name, 'i'));
    });
  });

  test.describe('Protected Routes', () => {
    test('should redirect unauthenticated user to sign-in', async ({ page }) => {
      await page.goto('/dashboard');

      // Should redirect to sign-in with callback URL
      await expect(page).toHaveURL(/\/auth\/signin.*callbackUrl/);
    });

    test('should allow access to protected routes when authenticated', async ({ page }) => {
      // Log in
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);

      // Access protected route
      await page.goto('/dashboard');
      await expect(page).toHaveURL(/\/dashboard/);
      await expect(page.locator('text=/welcome|dashboard/i')).toBeVisible();
    });

    test('should allow access to courses page when authenticated', async ({ page }) => {
      // Log in
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);

      // Access courses
      await page.goto('/courses');
      await expect(page).toHaveURL(/\/courses/);
    });
  });

  test.describe('Logout', () => {
    test.beforeEach(async ({ page }) => {
      // Log in before each test
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', testUser.email);
      await page.fill('input[name="password"], input[type="password"]', testUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);
    });

    test('should successfully log out', async ({ page }) => {
      await page.goto('/dashboard');

      // Click logout button
      await page.locator('button:has-text("Sign Out"), button:has-text("Logout"), a:has-text("Sign Out"), a:has-text("Logout")').click();

      // Should redirect to home or sign-in
      await expect(page).toHaveURL(/\/(auth\/signin|$)/);
    });

    test('should clear session after logout', async ({ page }) => {
      await page.goto('/dashboard');

      // Logout
      await page.locator('button:has-text("Sign Out"), button:has-text("Logout"), a:has-text("Sign Out"), a:has-text("Logout")').click();

      // Try to access protected route
      await page.goto('/dashboard');

      // Should redirect to sign-in
      await expect(page).toHaveURL(/\/auth\/signin/);
    });
  });
});
