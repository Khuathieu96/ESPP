/**
 * Exercise Types for English Learning Platform
 * Supports: Fill-in-blank, Multiple Choice, and Speaking exercises
 */

export enum ExerciseType {
  FILL_IN_BLANK = 'fill_in_blank',
  MULTIPLE_CHOICE = 'multiple_choice',
  SPEAKING = 'speaking',
}

// Base interface for all exercises
export interface IExercise {
  _id?: string;
  type: ExerciseType;
  order: number;
  question: string;
  hint?: string;
}

// Fill-in-blank exercise
export interface IFillInBlankExercise extends IExercise {
  type: ExerciseType.FILL_IN_BLANK;
  answer: string; // Correct answer
  caseSensitive?: boolean;
}

// Multiple choice exercise
export interface IMultipleChoiceExercise extends IExercise {
  type: ExerciseType.MULTIPLE_CHOICE;
  options: string[]; // Array of choices
  correctAnswer: number; // Index of correct option (0-based)
}

// Speaking exercise
export interface ISpeakingExercise extends IExercise {
  type: ExerciseType.SPEAKING;
  transcript?: string; // Full conversation transcript (A: ..., B: ..., A: ..., B: ...)
  expectedResponse: string; // What student should say (deprecated, for backwards compatibility)
  botPrompt?: string; // AI bot's initial prompt (deprecated)
  maxAttempts?: number; // Max number of tries
  minimumScore?: number; // Minimum similarity score (0-100)
}

// Union type for all exercise types
export type Exercise = IFillInBlankExercise | IMultipleChoiceExercise | ISpeakingExercise;

// Helper function to create a new exercise
export function createExercise(type: ExerciseType, order: number): Exercise {
  const base = {
    type,
    order,
    question: '',
  };

  switch (type) {
    case ExerciseType.FILL_IN_BLANK:
      return {
        ...base,
        type: ExerciseType.FILL_IN_BLANK,
        answer: '',
        caseSensitive: false,
      };
    case ExerciseType.MULTIPLE_CHOICE:
      return {
        ...base,
        type: ExerciseType.MULTIPLE_CHOICE,
        options: ['', '', '', ''],
        correctAnswer: 0,
      };
    case ExerciseType.SPEAKING:
      return {
        ...base,
        type: ExerciseType.SPEAKING,
        transcript: '',
        expectedResponse: '',
        maxAttempts: 3,
        minimumScore: 80,
      };
    default:
      throw new Error(`Unknown exercise type: ${type}`);
  }
}

// Validation function
export function validateExercise(exercise: Exercise): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!exercise.question.trim()) {
    errors.push('Câu hỏi không được để trống');
  }

  switch (exercise.type) {
    case ExerciseType.FILL_IN_BLANK:
      if (!exercise.answer.trim()) {
        errors.push('Đáp án không được để trống');
      }
      break;

    case ExerciseType.MULTIPLE_CHOICE:
      if (exercise.options.length < 2) {
        errors.push('Phải có ít nhất 2 lựa chọn');
      }
      if (exercise.options.some(opt => !opt.trim())) {
        errors.push('Tất cả lựa chọn phải có nội dung');
      }
      if (exercise.correctAnswer < 0 || exercise.correctAnswer >= exercise.options.length) {
        errors.push('Đáp án đúng không hợp lệ');
      }
      break;

    case ExerciseType.SPEAKING:
      if (exercise.transcript) {
        // New format: check transcript
        if (!exercise.transcript.trim()) {
          errors.push('Kịch bản hội thoại không được để trống');
        }
      } else {
        // Old format: check expectedResponse
        if (!exercise.expectedResponse.trim()) {
          errors.push('Câu trả lời mong đợi không được để trống');
        }
      }
      if (exercise.maxAttempts && exercise.maxAttempts < 1) {
        errors.push('Số lần thử phải lớn hơn 0');
      }
      if (exercise.minimumScore && (exercise.minimumScore < 0 || exercise.minimumScore > 100)) {
        errors.push('Điểm tối thiểu phải từ 0-100');
      }
      break;
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Display name for exercise types
export function getExerciseTypeName(type: ExerciseType): string {
  switch (type) {
    case ExerciseType.FILL_IN_BLANK:
      return 'Điền từ vào chỗ trống';
    case ExerciseType.MULTIPLE_CHOICE:
      return 'Trắc nghiệm';
    case ExerciseType.SPEAKING:
      return 'Luyện nói';
    default:
      return 'Không xác định';
  }
}
