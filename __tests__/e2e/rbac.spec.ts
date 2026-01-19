/**
 * E2E Tests for Role-Based Access Control
 * Tests teacher, student, and admin role permissions
 */

import { test, expect } from '@playwright/test';

test.describe('Role-Based Access Control', () => {
  const teacherUser = {
    email: `teacher-${Date.now()}@example.com`,
    password: 'TeacherPass123!',
    name: 'Test Teacher',
    role: 'teacher' as const,
  };

  const studentUser = {
    email: `student-${Date.now()}@example.com`,
    password: 'StudentPass123!',
    name: 'Test Student',
    role: 'student' as const,
  };

  test.describe('Teacher Registration', () => {
    test('should register as teacher', async ({ page }) => {
      await page.goto('/auth/register');

      await page.fill('input[name="email"], input[type="email"]', teacherUser.email);
      await page.fill('input[name="password"], input[type="password"]', teacherUser.password);
      await page.fill('input[name="name"]', teacherUser.name);

      // Select teacher role
      const roleInput = page.locator('input[value="teacher"], select[name="role"] option[value="teacher"]');
      if (await roleInput.count() > 0) {
        await roleInput.first().click();
      }

      await page.locator('button[type="submit"]').click();

      await expect(page).toHaveURL(/\/(auth\/signin|dashboard)/);
    });
  });

  test.describe('Student Registration', () => {
    test('should register as student', async ({ page }) => {
      await page.goto('/auth/register');

      await page.fill('input[name="email"], input[type="email"]', studentUser.email);
      await page.fill('input[name="password"], input[type="password"]', studentUser.password);
      await page.fill('input[name="name"]', studentUser.name);

      // Select student role
      const roleInput = page.locator('input[value="student"], select[name="role"] option[value="student"]');
      if (await roleInput.count() > 0) {
        await roleInput.first().click();
      }

      await page.locator('button[type="submit"]').click();

      await expect(page).toHaveURL(/\/(auth\/signin|dashboard)/);
    });
  });

  test.describe('Teacher Access Control', () => {
    test.beforeEach(async ({ page }) => {
      // Log in as teacher
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', teacherUser.email);
      await page.fill('input[name="password"], input[type="password"]', teacherUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);
    });

    test('should access teacher routes', async ({ page }) => {
      await page.goto('/teacher/courses');

      // Should not redirect
      await expect(page).toHaveURL(/\/teacher\/courses/);
    });

    test('should not access student routes', async ({ page }) => {
      const response = await page.goto('/student/learning');

      // Should get 403 Forbidden or redirect
      if (response) {
        expect([403, 307].includes(response.status())).toBeTruthy();
      }
    });

    test('should not access admin routes', async ({ page }) => {
      const response = await page.goto('/admin/users');

      // Should get 403 Forbidden or redirect
      if (response) {
        expect([403, 307].includes(response.status())).toBeTruthy();
      }
    });

    test('should access general protected routes', async ({ page }) => {
      await page.goto('/dashboard');
      await expect(page).toHaveURL(/\/dashboard/);

      await page.goto('/courses');
      await expect(page).toHaveURL(/\/courses/);
    });
  });

  test.describe('Student Access Control', () => {
    test.beforeEach(async ({ page }) => {
      // Log in as student
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', studentUser.email);
      await page.fill('input[name="password"], input[type="password"]', studentUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);
    });

    test('should access student routes', async ({ page }) => {
      await page.goto('/student/learning');

      // Should not redirect
      await expect(page).toHaveURL(/\/student\/learning/);
    });

    test('should not access teacher routes', async ({ page }) => {
      const response = await page.goto('/teacher/courses');

      // Should get 403 Forbidden or redirect
      if (response) {
        expect([403, 307].includes(response.status())).toBeTruthy();
      }
    });

    test('should not access admin routes', async ({ page }) => {
      const response = await page.goto('/admin/users');

      // Should get 403 Forbidden or redirect
      if (response) {
        expect([403, 307].includes(response.status())).toBeTruthy();
      }
    });

    test('should access general protected routes', async ({ page }) => {
      await page.goto('/dashboard');
      await expect(page).toHaveURL(/\/dashboard/);

      await page.goto('/courses');
      await expect(page).toHaveURL(/\/courses/);
    });
  });

  test.describe('Role Display', () => {
    test('should display teacher role in UI', async ({ page }) => {
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', teacherUser.email);
      await page.fill('input[name="password"], input[type="password"]', teacherUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);

      await page.goto('/dashboard');

      // Should see teacher role indicator
      await expect(page.locator('text=/teacher/i')).toBeVisible();
    });

    test('should display student role in UI', async ({ page }) => {
      await page.goto('/auth/signin');
      await page.fill('input[name="email"], input[type="email"]', studentUser.email);
      await page.fill('input[name="password"], input[type="password"]', studentUser.password);
      await page.locator('button[type="submit"]').click();
      await page.waitForURL(/\/(dashboard|$)/);

      await page.goto('/dashboard');

      // Should see student role indicator
      await expect(page.locator('text=/student/i')).toBeVisible();
    });
  });
});
