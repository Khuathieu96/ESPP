/**
 * Access Code Generator
 * Generates unique 6-character access codes for classes
 */

/**
 * Generate a random 6-character access code
 * Uses uppercase letters and numbers (excluding ambiguous characters: 0, O, I, 1)
 */
export function generateAccessCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Validate access code format
 */
export function isValidAccessCode(code: string): boolean {
  if (!code || typeof code !== 'string') return false;
  if (code.length !== 6) return false;
  return /^[A-Z2-9]{6}$/.test(code);
}

/**
 * Generate QR code data URL for class access
 */
export function generateQRCodeURL(accessCode: string): string {
  const baseURL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return `${baseURL}/practice/${accessCode}`;
}
