# AI & Voice Integration Guide

**Project:** English Speaking Practice Platform  
**Version:** 1.0.0  
**Last Updated:** January 14, 2026

---

## Table of Contents

1. [Overview](#overview)
2. [Text-to-Speech (TTS)](#text-to-speech-tts)
3. [Speech-to-Text (STT)](#speech-to-text-stt)
4. [Answer Verification Algorithm](#answer-verification-algorithm)
5. [Audio Processing](#audio-processing)
6. [Browser Compatibility](#browser-compatibility)
7. [Cost Optimization](#cost-optimization)
8. [Testing Strategy](#testing-strategy)

---

## Overview

The platform uses AI and voice services for:

1. **Bot Speech (TTS):** Converting script text to spoken audio
2. **Student Recording (STT):** Converting student voice to text
3. **Answer Verification:** Matching student answers to expected responses

### Two-Tier Strategy

```
┌──────────────────────────────────────────────────────────────┐
│                    TESTING vs PRODUCTION                      │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  TESTING (FREE)              PRODUCTION (PAID)               │
│  ════════════════            ══════════════════              │
│                                                               │
│  Web Speech API              OpenAI APIs                     │
│  • Browser-native            • High accuracy                 │
│  • No cost                   • Natural voices                │
│  • Good for MVP              • Scalable                      │
│  • Limited accuracy          • Cost: ~$0.02/submission       │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## Text-to-Speech (TTS)

### Option 1: Web Speech API (Testing)

**Browser-based, client-side implementation.**

```typescript
// lib/ai/web-speech-tts.ts

export class WebSpeechTTS {
  private synth: SpeechSynthesis;
  
  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    } else {
      throw new Error('Web Speech API not supported');
    }
  }
  
  async speak(text: string, language: string = 'en-US'): Promise<void> {
    return new Promise((resolve, reject) => {
      // Cancel any ongoing speech
      this.synth.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.9; // Slightly slower for clarity
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      // Try to find a natural voice
      const voices = this.synth.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.lang.startsWith(language) && !voice.localService
      ) || voices.find(voice => voice.lang.startsWith(language));
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.onend = () => resolve();
      utterance.onerror = (error) => reject(error);
      
      this.synth.speak(utterance);
    });
  }
  
  stop() {
    this.synth.cancel();
  }
  
  getVoices(): SpeechSynthesisVoice[] {
    return this.synth.getVoices();
  }
}

// Usage in component
const tts = new WebSpeechTTS();
await tts.speak("Hello! How are you today?", "en-US");
```

**Pros:**

- ✅ Free
- ✅ No API calls
- ✅ Works offline
- ✅ Low latency

**Cons:**

- ❌ Voice quality varies by browser/OS
- ❌ Limited voice options
- ❌ Cannot cache audio

---

### Option 2: OpenAI TTS (Production)

**Server-side API integration.**

```typescript
// lib/ai/openai-tts.ts

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function textToSpeech(
  text: string,
  options?: {
    model?: 'tts-1' | 'tts-1-hd';
    voice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
    speed?: number;
  }
): Promise<Buffer> {
  const response = await openai.audio.speech.create({
    model: options?.model || 'tts-1', // Faster, cheaper
    voice: options?.voice || 'nova', // Natural female voice
    input: text,
    speed: options?.speed || 0.9,
  });
  
  const buffer = Buffer.from(await response.arrayBuffer());
  return buffer;
}

// API Route: /api/speech/tts
export async function POST(req: Request) {
  const { text, language } = await req.json();
  
  try {
    const audioBuffer = await textToSpeech(text);
    
    return new Response(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400', // Cache for 1 day
      },
    });
  } catch (error) {
    return Response.json({ error: 'TTS failed' }, { status: 500 });
  }
}
```

**Cost Calculation:**

- Model: `tts-1` = $0.015 per 1,000 characters
- Average bot line: 50 characters
- Homework with 10 tasks (20 bot lines): 1,000 chars = **$0.015 per homework**
- 1,000 students: **$15**

**Caching Strategy:**

```typescript
// Cache repeated phrases
const CACHE_TTL = 7 * 24 * 60 * 60; // 7 days

async function getCachedTTS(text: string): Promise<Buffer> {
  const cacheKey = `tts:${text}`;
  
  // Check cache (Redis or file system)
  const cached = await getFromCache(cacheKey);
  if (cached) return cached;
  
  // Generate audio
  const audio = await textToSpeech(text);
  
  // Store in cache
  await setCache(cacheKey, audio, CACHE_TTL);
  
  return audio;
}
```

---

## Speech-to-Text (STT)

### Option 1: Web Speech API (Testing)

```typescript
// lib/ai/web-speech-stt.ts

export class WebSpeechSTT {
  private recognition: any;
  
  constructor() {
    if (typeof window === 'undefined') {
      throw new Error('Web Speech API only available in browser');
    }
    
    const SpeechRecognition = 
      (window as any).SpeechRecognition || 
      (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      throw new Error('Web Speech API not supported');
    }
    
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.maxAlternatives = 1;
  }
  
  async listen(language: string = 'en-US'): Promise<string> {
    this.recognition.lang = language;
    
    return new Promise((resolve, reject) => {
      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        resolve(transcript);
      };
      
      this.recognition.onerror = (event: any) => {
        reject(new Error(`Speech recognition error: ${event.error}`));
      };
      
      this.recognition.start();
    });
  }
  
  stop() {
    this.recognition.stop();
  }
}

// Usage in component
const stt = new WebSpeechSTT();
const transcript = await stt.listen("en-US");
console.log("You said:", transcript);
```

**Pros:**

- ✅ Free
- ✅ Real-time processing
- ✅ No recording needed

**Cons:**

- ❌ Less accurate than Whisper
- ❌ Limited language support
- ❌ Requires internet (sends to Google/Apple)

---

### Option 2: OpenAI Whisper (Production)

```typescript
// lib/ai/openai-stt.ts

import OpenAI from 'openai';
import fs from 'fs';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function speechToText(
  audioFile: File | Buffer,
  options?: {
    model?: 'whisper-1';
    language?: string;
    prompt?: string;
  }
): Promise<{ transcript: string; duration?: number }> {
  const response = await openai.audio.transcriptions.create({
    file: audioFile,
    model: options?.model || 'whisper-1',
    language: options?.language || 'en',
    prompt: options?.prompt, // Hint for better accuracy
  });
  
  return {
    transcript: response.text,
  };
}

// API Route: /api/speech/stt
export async function POST(req: Request) {
  const formData = await req.formData();
  const audioFile = formData.get('audio') as File;
  const language = formData.get('language') as string || 'en';
  
  if (!audioFile) {
    return Response.json({ error: 'No audio file' }, { status: 400 });
  }
  
  try {
    const result = await speechToText(audioFile, { language });
    
    return Response.json({
      transcript: result.transcript,
      confidence: 0.95, // Whisper doesn't provide confidence
    });
  } catch (error) {
    return Response.json({ error: 'STT failed' }, { status: 500 });
  }
}
```

**Cost Calculation:**

- Model: `whisper-1` = $0.006 per minute
- Average student response: 3 seconds = 0.05 minutes
- Homework with 10 student lines: 0.5 minutes = **$0.003 per homework**
- 1,000 students: **$3**

**Optimization:**

```typescript
// Compress audio before sending
async function compressAudio(audioBlob: Blob): Promise<Blob> {
  // Use WebM Opus codec (best compression)
  const mediaRecorder = new MediaRecorder(stream, {
    mimeType: 'audio/webm;codecs=opus',
    audioBitsPerSecond: 32000, // 32 kbps
  });
  
  // Result: ~240KB/min instead of ~600KB/min
  return compressed Blob;
}
```

---

## Answer Verification Algorithm

### Text Matching Logic

```typescript
// lib/ai/text-matching.ts

import Fuse from 'fuse.js'; // Fuzzy search library
import leven from 'leven'; // Levenshtein distance

export interface MatchResult {
  match: boolean;
  score: number; // 0-100
  hint?: string;
}

export function verifyAnswer(
  userAnswer: string,
  expectedAnswer: string,
  alternatives: string[] = []
): MatchResult {
  // Normalize inputs
  const normalize = (text: string) => 
    text.toLowerCase()
      .trim()
      .replace(/[.,!?;:]/g, '')
      .replace(/\s+/g, ' ');
  
  const userNorm = normalize(userAnswer);
  const expectedNorm = normalize(expectedAnswer);
  const altNorms = alternatives.map(normalize);
  
  // 1. Exact match
  if (userNorm === expectedNorm || altNorms.includes(userNorm)) {
    return { match: true, score: 100 };
  }
  
  // 2. Fuzzy match using Levenshtein distance
  const allAcceptable = [expectedNorm, ...altNorms];
  let bestScore = 0;
  
  for (const acceptable of allAcceptable) {
    const distance = leven(userNorm, acceptable);
    const maxLen = Math.max(userNorm.length, acceptable.length);
    const similarity = (1 - distance / maxLen) * 100;
    
    bestScore = Math.max(bestScore, similarity);
  }
  
  // 3. Token-based matching (word order flexible)
  const userTokens = new Set(userNorm.split(' '));
  const expectedTokens = new Set(expectedNorm.split(' '));
  
  const intersection = new Set(
    [...userTokens].filter(x => expectedTokens.has(x))
  );
  const tokenScore = (intersection.size / expectedTokens.size) * 100;
  
  // Combine scores
  const finalScore = Math.max(bestScore, tokenScore);
  
  // Threshold: 80%
  const PASS_THRESHOLD = 80;
  
  if (finalScore >= PASS_THRESHOLD) {
    return { match: true, score: Math.round(finalScore) };
  }
  
  // Generate hint
  const hint = generateHint(userAnswer, expectedAnswer);
  
  return {
    match: false,
    score: Math.round(finalScore),
    hint,
  };
}

function generateHint(userAnswer: string, expectedAnswer: string): string {
  // Extract first few words of expected answer
  const words = expectedAnswer.split(' ').slice(0, 3);
  return `Try starting with: "${words.join(' ')}..."`;
}

// API Route: /api/speech/verify
export async function POST(req: Request) {
  const { userAnswer, expectedAnswer, alternatives } = await req.json();
  
  const result = verifyAnswer(userAnswer, expectedAnswer, alternatives);
  
  return Response.json(result);
}
```

### Advanced: Semantic Matching with OpenAI

```typescript
// lib/ai/semantic-matching.ts

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function semanticMatch(
  userAnswer: string,
  expectedAnswer: string,
  alternatives: string[] = []
): Promise<MatchResult> {
  const prompt = `
Compare the student's answer to the expected answer.
Score from 0-100 how well they match in meaning (not exact words).

Student answer: "${userAnswer}"
Expected answer: "${expectedAnswer}"
Alternative answers: ${alternatives.join(', ')}

Respond in JSON:
{
  "score": 85,
  "explanation": "Good match, minor grammar difference",
  "hint": "Try saying..."
}
`;
  
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });
  
  const result = JSON.parse(response.choices[0].message.content!);
  
  return {
    match: result.score >= 80,
    score: result.score,
    hint: result.score < 80 ? result.hint : undefined,
  };
}
```

**Cost:** ~$0.001 per verification (GPT-4o-mini)

---

## Audio Processing

### Client-Side Recording

```typescript
// hooks/useAudioRecorder.ts

import { useState, useRef, useCallback } from 'react';

export function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  
  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        }
      });
      
      // Use WebM Opus for best compression
      const options = { 
        mimeType: 'audio/webm;codecs=opus',
        audioBitsPerSecond: 32000, // 32 kbps
      };
      
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Failed to start recording:', error);
      throw error;
    }
  }, []);
  
  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);
  
  return {
    isRecording,
    audioBlob,
    startRecording,
    stopRecording,
  };
}
```

### Audio Compression

```typescript
// lib/audio/compression.ts

export async function compressAudio(blob: Blob): Promise<Blob> {
  // Already using WebM Opus (best compression)
  // Further compression: trim silence
  
  const audioContext = new AudioContext();
  const arrayBuffer = await blob.arrayBuffer();
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
  
  // Trim silence from start/end
  const trimmed = trimSilence(audioBuffer);
  
  // Convert back to blob
  const wavBlob = audioBufferToWav(trimmed);
  
  return wavBlob;
}

function trimSilence(audioBuffer: AudioBuffer, threshold: number = 0.01): AudioBuffer {
  const data = audioBuffer.getChannelData(0);
  
  // Find first non-silent sample
  let start = 0;
  while (start < data.length && Math.abs(data[start]) < threshold) {
    start++;
  }
  
  // Find last non-silent sample
  let end = data.length - 1;
  while (end > start && Math.abs(data[end]) < threshold) {
    end--;
  }
  
  // Create new buffer with trimmed data
  const trimmedLength = end - start + 1;
  const trimmedBuffer = new AudioBuffer({
    length: trimmedLength,
    numberOfChannels: audioBuffer.numberOfChannels,
    sampleRate: audioBuffer.sampleRate,
  });
  
  const trimmedData = data.slice(start, end + 1);
  trimmedBuffer.copyToChannel(trimmedData, 0);
  
  return trimmedBuffer;
}
```

### Storage in MongoDB

```typescript
// lib/db/audio-storage.ts

import { Db, GridFSBucket } from 'mongodb';

export class AudioStorage {
  private bucket: GridFSBucket;
  
  constructor(db: Db) {
    this.bucket = new GridFSBucket(db, {
      bucketName: 'audioFiles',
    });
  }
  
  async upload(
    audioBlob: Blob,
    metadata: {
      submissionId: string;
      taskId: string;
      scriptLineId: string;
    }
  ): Promise<string> {
    const buffer = Buffer.from(await audioBlob.arrayBuffer());
    
    return new Promise((resolve, reject) => {
      const uploadStream = this.bucket.openUploadStream('audio', {
        contentType: audioBlob.type,
        metadata,
      });
      
      uploadStream.on('finish', () => {
        resolve(uploadStream.id.toString());
      });
      
      uploadStream.on('error', reject);
      
      uploadStream.end(buffer);
    });
  }
  
  async download(fileId: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      
      const downloadStream = this.bucket.openDownloadStream(
        new ObjectId(fileId)
      );
      
      downloadStream.on('data', (chunk) => chunks.push(chunk));
      downloadStream.on('end', () => resolve(Buffer.concat(chunks)));
      downloadStream.on('error', reject);
    });
  }
  
  async delete(fileId: string): Promise<void> {
    await this.bucket.delete(new ObjectId(fileId));
  }
}
```

---

## Browser Compatibility

### Feature Detection

```typescript
// lib/utils/browser-support.ts

export function checkBrowserSupport() {
  const features = {
    mediaRecorder: typeof MediaRecorder !== 'undefined',
    getUserMedia: !!(navigator.mediaDevices?.getUserMedia),
    speechRecognition: 
      'SpeechRecognition' in window || 
      'webkitSpeechRecognition' in window,
    speechSynthesis: 'speechSynthesis' in window,
    audioContext: 
      typeof AudioContext !== 'undefined' || 
      typeof (window as any).webkitAudioContext !== 'undefined',
  };
  
  const isSupported = Object.values(features).every(Boolean);
  
  return { isSupported, features };
}

// Usage in component
useEffect(() => {
  const { isSupported, features } = checkBrowserSupport();
  
  if (!isSupported) {
    alert('Your browser does not support audio recording');
    console.log('Missing features:', features);
  }
}, []);
```

### Browser Support Matrix

| Feature | Chrome | Edge | Safari | Firefox |
|---------|--------|------|--------|---------|
| MediaRecorder | ✅ | ✅ | ✅ 14.1+ | ✅ |
| getUserMedia | ✅ | ✅ | ✅ | ✅ |
| Web Speech API | ✅ | ✅ | ✅ | ❌ |
| WebM/Opus | ✅ | ✅ | ❌ | ✅ |

**Safari Note:** Use MP3 fallback for iOS/macOS.

```typescript
const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
  ? 'audio/webm;codecs=opus'
  : 'audio/mp4';
```

---

## Cost Optimization

### Estimated Costs

**Scenario: 1,000 students completing 10 homework assignments**

| Service | Usage | Cost per Unit | Total |
|---------|-------|---------------|-------|
| OpenAI TTS | 10K bot speeches | $0.015/1K chars | **$15** |
| OpenAI Whisper | 100K recordings | $0.006/min | **$30** |
| Semantic Matching (optional) | 100K verifications | $0.001 each | **$100** |
| **Total** | | | **$45-145** |

**With Basic Algorithm (no GPT):** **$45/month**

### Optimization Strategies

1. **Cache TTS Audio**

   ```typescript
   // Bot lines are repeated - cache aggressively
   const cachedAudio = await redis.get(`tts:${text}`);
   if (cachedAudio) return cachedAudio;
   ```

2. **Batch STT Requests**

   ```typescript
   // Process multiple recordings in parallel
   const transcripts = await Promise.all(
     audioBlobs.map(blob => speechToText(blob))
   );
   ```

3. **Use Basic Algorithm First**

   ```typescript
   // Only use GPT for edge cases
   const basicResult = verifyAnswer(user, expected, alts);
   if (basicResult.score > 60 && basicResult.score < 85) {
     // Uncertain - use GPT
     return await semanticMatch(user, expected, alts);
   }
   return basicResult;
   ```

4. **Client-Side TTS for Testing**

   ```typescript
   const usePaidTTS = process.env.NODE_ENV === 'production';
   ```

---

## Testing Strategy

### Unit Tests

```typescript
// __tests__/text-matching.test.ts

import { verifyAnswer } from '@/lib/ai/text-matching';

describe('Answer Verification', () => {
  it('should match exact answers', () => {
    const result = verifyAnswer(
      "I'm fine, thank you",
      "I'm fine, thank you"
    );
    expect(result.match).toBe(true);
    expect(result.score).toBe(100);
  });
  
  it('should match alternative answers', () => {
    const result = verifyAnswer(
      "I'm good, thanks",
      "I'm fine, thank you",
      ["I'm good, thanks", "I am fine"]
    );
    expect(result.match).toBe(true);
  });
  
  it('should handle minor typos', () => {
    const result = verifyAnswer(
      "I'm fine, thankyou", // No space
      "I'm fine, thank you"
    );
    expect(result.score).toBeGreaterThan(90);
  });
  
  it('should fail completely wrong answers', () => {
    const result = verifyAnswer(
      "The weather is nice",
      "I'm fine, thank you"
    );
    expect(result.match).toBe(false);
    expect(result.hint).toBeDefined();
  });
});
```

### Integration Tests

```typescript
// __tests__/speech-flow.test.ts

describe('Speech Flow Integration', () => {
  it('should complete full TTS -> STT -> Verify flow', async () => {
    // 1. Generate bot speech
    const audio = await textToSpeech("Hello! How are you?");
    expect(audio).toBeInstanceOf(Buffer);
    
    // 2. Simulate student response (mock STT)
    const transcript = "I'm fine, thank you";
    
    // 3. Verify answer
    const result = verifyAnswer(
      transcript,
      "I'm fine, thank you"
    );
    expect(result.match).toBe(true);
  });
});
```

---

## Related Documentation

- [Architecture Overview](./architecture-overview.md)
- [API Documentation](./api-documentation.md)
- [Setup Guide](./setup-guide.md)

---

**Status:** ✅ Production Ready  
**Last Updated:** January 14, 2026
