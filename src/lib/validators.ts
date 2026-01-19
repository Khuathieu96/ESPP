/**
 * Input validation utilities
 * Validates user input for forms and API requests
 */

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validate email address format
 * @param email - Email address to validate
 * @returns ValidationResult with valid flag and optional error message
 */
export function validateEmail(email: string): ValidationResult {
  // Check if email exists
  if (!email || email.trim() === '') {
    return { valid: false, error: 'Email is required' };
  }

  // Trim whitespace
  const trimmedEmail = email.trim();

  // Email regex pattern
  // Pattern explanation:
  // ^[^\s@]+ - Start with one or more characters that aren't space or @
  // @ - Exactly one @ symbol
  // [^\s@]+ - One or more characters that aren't space or @
  // \. - A dot
  // [^\s@]+$ - End with one or more characters that aren't space or @
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(trimmedEmail)) {
    return { valid: false, error: 'Invalid email format' };
  }

  return { valid: true };
}

/**
 * Validate password strength
 * Requirements:
 * - At least 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * 
 * @param password - Password to validate
 * @returns ValidationResult with valid flag and optional error message
 */
export function validatePassword(password: string): ValidationResult {
  // Check length
  if (!password || password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters' };
  }

  // Check for uppercase letter
  if (!/[A-Z]/.test(password)) {
    return {
      valid: false,
      error: 'Password must contain at least one uppercase letter'
    };
  }

  // Check for lowercase letter
  if (!/[a-z]/.test(password)) {
    return {
      valid: false,
      error: 'Password must contain at least one lowercase letter'
    };
  }

  // Check for number
  if (!/[0-9]/.test(password)) {
    return {
      valid: false,
      error: 'Password must contain at least one number'
    };
  }

  return { valid: true };
}

/**
 * Validate course title
 * Requirements:
 * - Required field
 * - Minimum 3 characters
 * - Maximum 200 characters
 */
export function validateCourseTitle(title: string): ValidationResult {
  if (!title || title.trim() === '') {
    return { valid: false, error: 'Title is required' };
  }

  const trimmedTitle = title.trim();

  if (trimmedTitle.length < 3) {
    return { valid: false, error: 'Title must be at least 3 characters' };
  }

  if (trimmedTitle.length > 200) {
    return { valid: false, error: 'Title cannot exceed 200 characters' };
  }

  return { valid: true };
}

/**
 * Validate name (for users)
 * Requirements:
 * - Required field
 * - Minimum 2 characters
 * - Maximum 100 characters
 */
export function validateName(name: string): ValidationResult {
  if (!name || name.trim() === '') {
    return { valid: false, error: 'Name is required' };
  }

  const trimmedName = name.trim();

  if (trimmedName.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }

  if (trimmedName.length > 100) {
    return { valid: false, error: 'Name cannot exceed 100 characters' };
  }

  return { valid: true };
}
