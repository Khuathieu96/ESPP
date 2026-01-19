/**
 * OpenAI Integration Services
 * Provides AI-powered features for speech evaluation and text matching
 */

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

/**
 * Transcribe audio using OpenAI Whisper (Production-ready)
 */
export async function transcribeWithWhisper(
  audioBlob: Blob
): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('model', 'whisper-1');
  formData.append('language', 'en'); // Force English recognition

  const response = await fetch(
    'https://api.openai.com/v1/audio/transcriptions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error('Whisper transcription failed');
  }

  const result = await response.json();
  return result.text;
}

/**
 * Text-to-Speech using OpenAI TTS (Production-ready)
 */
export async function textToSpeechOpenAI(
  text: string,
  voice: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer' = 'nova'
): Promise<ArrayBuffer> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  const response = await openai.audio.speech.create({
    model: 'tts-1',
    voice: voice,
    input: text,
    speed: 0.9, // Slightly slower for learners
  });

  return response.arrayBuffer();
}

/**
 * Smart text matching with GPT (Premium feature)
 */
export async function matchWithGPT(
  studentAnswer: string,
  expectedAnswer: string,
  context?: string
): Promise<{ rate: number; feedback: string; suggestions?: string[] }> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are an English teacher assistant. Compare the student's spoken answer with the expected answer. 
        Consider:
        - Minor pronunciation differences are OK
        - Similar meaning is acceptable
        - Missing key words reduce the score
        
        Respond in JSON format: 
        {
          "rate": <0-100>,
          "feedback": "<feedback in Vietnamese>",
          "suggestions": ["suggestion1", "suggestion2"]
        }`,
      },
      {
        role: 'user',
        content: `Expected: "${expectedAnswer}"
Student said: "${studentAnswer}"
${context ? `Context: "${context}"` : ''}

Rate the match (0-100) and provide feedback in Vietnamese.`,
      },
    ],
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}
