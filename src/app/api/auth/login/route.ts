/**
 * User Login API Route
 * POST /api/auth/login
 * Authenticates user with email and password
 */

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { validateEmail } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    // Parse request body
    const body = await request.json();
    const { email, password } = body;

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      return NextResponse.json(
        { error: emailValidation.error },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    // Find user by email (case-insensitive, trimmed)
    const user = await User.findOne({ 
      email: email.toLowerCase().trim() 
    });

    // If user doesn't exist, return generic error
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Compare password using bcrypt
    const isPasswordValid = await user.comparePassword(password);

    // If password is incorrect, return generic error
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Return success response (password excluded via toJSON)
    return NextResponse.json(
      {
        user: user.toJSON(),
        message: 'Login successful',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Login error:', error);

    // Generic error response (don't leak information)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
