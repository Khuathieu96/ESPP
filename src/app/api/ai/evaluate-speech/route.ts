/**
 * AI Speech Evaluation API
 * POST /api/ai/evaluate-speech - Evaluate spoken response
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  calculateMatchRate,
  calculateSmartMatchRate,
} from '@/lib/ai/text-matching';
import { matchWithGPT } from '@/lib/ai/openai-services';

interface EvaluationRequest {
  transcript: string;
  expectedResponse: string;
  context?: string;
  useAI?: boolean; // Flag to use OpenAI GPT for evaluation
}

interface EvaluationResult {
  score: number; // 0-100
  isCorrect: boolean;
  feedback: string;
  pronunciation?: number;
  grammar?: number;
  fluency?: number;
  suggestions?: string[];
  missingWords?: string[];
}

export async function POST(request: NextRequest) {
  try {
    const body: EvaluationRequest = await request.json();
    const { transcript, expectedResponse, context, useAI = false } = body;

    if (!transcript || !expectedResponse) {
      return NextResponse.json(
        { error: 'Transcript and expected response are required' },
        { status: 400 }
      );
    }

    // Choose evaluation method
    let result: EvaluationResult;

    if (useAI && process.env.OPENAI_API_KEY) {
      // Use OpenAI GPT for smart evaluation (Premium)
      try {
        const gptResult = await matchWithGPT(
          transcript,
          expectedResponse,
          context
        );
        result = {
          score: gptResult.rate,
          isCorrect: gptResult.rate >= 70,
          feedback: gptResult.feedback,
          pronunciation: Math.max(50, gptResult.rate - 10),
          grammar: Math.max(50, gptResult.rate - 5),
          fluency: Math.max(50, gptResult.rate),
          suggestions: gptResult.suggestions || [],
        };
      } catch (error) {
        console.error('GPT evaluation failed, falling back to basic:', error);
        result = evaluateSpeechBasic(transcript, expectedResponse);
      }
    } else {
      // Use free text matching algorithm
      result = evaluateSpeechBasic(transcript, expectedResponse);
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error evaluating speech:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate speech', details: error.message },
      { status: 500 }
    );
  }
}

function evaluateSpeechBasic(
  transcript: string,
  expectedResponse: string
): EvaluationResult {
  // Use smart matching with word-level comparison
  const { rate, feedback, missingWords } = calculateSmartMatchRate(
    transcript,
    expectedResponse
  );

  // Determine if correct (threshold: 70%)
  const isCorrect = rate >= 70;

  // Generate suggestions based on score
  const suggestions: string[] = [];

  if (rate >= 90) {
    // Excellent
  } else if (rate >= 70) {
    suggestions.push('Thử phát âm rõ ràng hơn');
    suggestions.push('Chú ý ngữ điệu tự nhiên');
  } else if (rate >= 50) {
    suggestions.push(`Câu mẫu: "${expectedResponse}"`);
    suggestions.push('Luyện tập thêm với câu này');
    if (missingWords.length > 0) {
      suggestions.push(`Thiếu từ: "${missingWords.slice(0, 3).join(', ')}"`);
    }
  } else {
    suggestions.push(`Đáp án mong đợi: "${expectedResponse}"`);
    suggestions.push('Nhấn nút 🔊 để nghe lại');
    suggestions.push('Luyện từng từ một trước');
    if (missingWords.length > 0) {
      suggestions.push(`Gợi ý: "${missingWords.slice(0, 3).join(', ')}"`);
    }
  }

  return {
    score: rate,
    isCorrect,
    feedback,
    pronunciation: Math.max(50, rate - 10),
    grammar: Math.max(50, rate - 5),
    fluency: Math.max(50, rate),
    suggestions,
    missingWords,
  };
}
