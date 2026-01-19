/**
 * Speaking Practice Component
 * Interactive component for roleplay speaking exercises with TTS/STT
 * AI plays role A (first speaker), Student plays role B
 */

'use client';

import { useState, useEffect } from 'react';
import { getTextToSpeech, getSpeechToText } from '@/lib/speech';

interface SpeakingPracticeProps {
  question: string;
  transcript?: string; // Full conversation: "A: Hello\nB: Hi\nA: How are you?\nB: I'm fine"
  expectedResponse?: string; // Legacy support
  botPrompt?: string; // Legacy support
  maxAttempts?: number;
  minimumScore?: number;
  onComplete: (result: {
    transcript: string;
    score: number;
    isCorrect: boolean;
  }) => void;
}

interface DialogueLine {
  speaker: 'A' | 'B';
  text: string;
}

export default function SpeakingPractice({
  question,
  transcript,
  expectedResponse,
  botPrompt,
  maxAttempts = 3,
  minimumScore = 70,
  onComplete,
}: SpeakingPracticeProps) {
  const [dialogueLines, setDialogueLines] = useState<DialogueLine[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [userTranscript, setUserTranscript] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [evaluation, setEvaluation] = useState<any>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState('');
  const [conversationHistory, setConversationHistory] = useState<Array<{speaker: 'A' | 'B', text: string, userText?: string}>>([]);

  const tts = getTextToSpeech();
  const stt = getSpeechToText();

  // Parse transcript on mount
  useEffect(() => {
    if (transcript) {
      const lines = parseTranscript(transcript);
      setDialogueLines(lines);
      
      // Auto-play first AI line (A)
      if (lines.length > 0 && lines[0].speaker === 'A') {
        setTimeout(() => speakLine(lines[0].text), 500);
      }
    }
  }, [transcript]);

  useEffect(() => {
    if (!stt.isSupported()) {
      setError(
        '⚠️ Trình duyệt không hỗ trợ ghi âm. Vui lòng sử dụng Chrome hoặc Edge.'
      );
    }
  }, [stt]);

  const parseTranscript = (text: string): DialogueLine[] => {
    const lines: DialogueLine[] = [];
    const rawLines = text.split('\n').filter(line => line.trim());
    
    for (const line of rawLines) {
      const match = line.match(/^([AB]):\s*(.+)$/i);
      if (match) {
        const speaker = match[1].toUpperCase() as 'A' | 'B';
        const text = match[2].trim();
        lines.push({ speaker, text });
      }
    }
    
    return lines;
  };

  const speakLine = (text: string) => {
    setIsSpeaking(true);
    tts.speak(text, { lang: 'en-US', rate: 0.9 });
    setTimeout(() => setIsSpeaking(false), text.length * 50);
  };

  const getCurrentLine = () => dialogueLines[currentLineIndex];
  
  const isConversationComplete = () => currentLineIndex >= dialogueLines.length;

  const handleStartRecording = async () => {
    if (!stt.isSupported()) {
      alert('Trình duyệt không hỗ trợ ghi âm giọng nói.');
      return;
    }

    const currentLine = getCurrentLine();
    if (!currentLine || currentLine.speaker !== 'B') {
      return;
    }

    setIsRecording(true);
    setUserTranscript('');
    setError('');
    setEvaluation(null);

    try {
      await stt.startListening(
        (result) => {
          setUserTranscript(result);
          setIsRecording(false);
          handleEvaluate(result, currentLine.text);
        },
        (error) => {
          setError(error);
          setIsRecording(false);
        }
      );
    } catch (error: any) {
      setError(error.message);
      setIsRecording(false);
    }
  };

  const handleStopRecording = () => {
    stt.stopListening();
    setIsRecording(false);
  };

  const handleEvaluate = async (transcriptText: string, expectedText: string) => {
    setIsEvaluating(true);
    setAttempts((prev) => prev + 1);

    try {
      const response = await fetch('/api/ai/evaluate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: transcriptText,
          expectedResponse: expectedText,
          context: question,
        }),
      });

      if (!response.ok) throw new Error('Failed to evaluate');

      const result = await response.json();
      setEvaluation(result);

      // If passed, move to next line
      if (result.score >= minimumScore) {
        const currentLine = getCurrentLine();
        setConversationHistory(prev => [...prev, { 
          speaker: currentLine.speaker, 
          text: currentLine.text,
          userText: transcriptText 
        }]);
        
        setTimeout(() => {
          moveToNextLine();
        }, 2000);
      }
    } catch (error) {
      console.error('Error evaluating:', error);
      setError('Không thể đánh giá. Vui lòng thử lại.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const moveToNextLine = () => {
    setEvaluation(null);
    setUserTranscript('');
    setAttempts(0);
    
    const nextIndex = currentLineIndex + 1;
    setCurrentLineIndex(nextIndex);

    // If next line is A, speak it automatically
    if (nextIndex < dialogueLines.length) {
      const nextLine = dialogueLines[nextIndex];
      if (nextLine.speaker === 'A') {
        setConversationHistory(prev => [...prev, nextLine]);
        setTimeout(() => {
          speakLine(nextLine.text);
          // Auto-advance to next B line
          setCurrentLineIndex(nextIndex + 1);
        }, 500);
      }
    } else {
      // Conversation complete
      completeExercise();
    }
  };

  const completeExercise = () => {
    const fullTranscript = conversationHistory
      .map(line => `${line.speaker}: ${line.userText || line.text}`)
      .join('\n');
    
    onComplete({
      transcript: fullTranscript,
      score: 100,
      isCorrect: true,
    });
  };

  const handleSkipLine = () => {
    const currentLine = getCurrentLine();
    if (currentLine) {
      setConversationHistory(prev => [...prev, { 
        speaker: currentLine.speaker, 
        text: currentLine.text,
        userText: '(Đã bỏ qua)' 
      }]);
    }
    moveToNextLine();
  };

  // Legacy mode for old format
  if (!transcript && expectedResponse) {
    return <LegacySpeakingPractice 
      question={question}
      expectedResponse={expectedResponse}
      botPrompt={botPrompt}
      maxAttempts={maxAttempts}
      minimumScore={minimumScore}
      onComplete={onComplete}
    />;
  }

  if (isConversationComplete()) {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-green-100 to-blue-100 p-8 rounded-lg text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-2">Hoàn thành hội thoại!</h3>
          <p className="text-gray-600">Bạn đã hoàn thành bài tập luyện nói.</p>
        </div>
      </div>
    );
  }

  const currentLine = getCurrentLine();
  const isStudentTurn = currentLine?.speaker === 'B';

  return (
    <div className="space-y-6">
      {/* Question */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-3">{question}</h3>
        <p className="text-sm text-gray-600">
          🎭 Bạn đóng vai <strong>B</strong>, AI đóng vai <strong>A</strong>
        </p>
      </div>

      {/* Conversation History */}
      {conversationHistory.length > 0 && (
        <div className="bg-white border-2 border-gray-200 rounded-lg p-4 space-y-3">
          <h4 className="font-semibold text-gray-700">Hội thoại:</h4>
          {conversationHistory.map((line, idx) => (
            <div 
              key={idx} 
              className={`p-3 rounded-lg ${
                line.speaker === 'A' 
                  ? 'bg-blue-50 border-l-4 border-blue-500' 
                  : 'bg-green-50 border-l-4 border-green-500'
              }`}
            >
              <div className="font-bold text-sm mb-1">
                {line.speaker === 'A' ? '🤖 AI (A)' : '👤 Bạn (B)'}
              </div>
              <div className="text-gray-800">{line.userText || line.text}</div>
            </div>
          ))}
        </div>
      )}

      {/* Current Line */}
      {currentLine && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-orange-300 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-3xl">
              {currentLine.speaker === 'A' ? '🤖' : '👤'}
            </div>
            <div>
              <div className="font-bold">
                {currentLine.speaker === 'A' ? 'AI nói (A)' : 'Lượt của bạn (B)'}
              </div>
              {currentLine.speaker === 'A' && (
                <div className="text-sm text-gray-600">AI đang nói...</div>
              )}
            </div>
          </div>
          
          {currentLine.speaker === 'A' ? (
            <div className="bg-white p-4 rounded border">
              <p className="text-lg italic">&quot;{currentLine.text}&quot;</p>
            </div>
          ) : (
            <div className="bg-white p-4 rounded border">
              <p className="text-sm text-gray-600 mb-2">
                💡 Gợi ý câu trả lời:
              </p>
              <p className="text-gray-800 italic">&quot;{currentLine.text}&quot;</p>
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* Recording Section */}
      {isStudentTurn && (
        <div className="bg-white border-2 border-purple-300 rounded-lg p-6 text-center">
          <div className="text-8xl mb-4">
            {isRecording ? '🎙️' : evaluation ? '✅' : '🎤'}
          </div>

          {isRecording && (
            <div className="mb-4">
              <div className="animate-pulse text-red-600 font-bold text-lg">
                ● Đang ghi âm...
              </div>
              <p className="text-sm text-gray-500 mt-2">Hãy nói to và rõ ràng</p>
            </div>
          )}

          {!isRecording && !evaluation && (
            <div className="space-y-3">
              <p className="text-gray-600 mb-4">
                Nhấn nút để ghi âm câu trả lời của bạn
              </p>
              <button
                onClick={handleStartRecording}
                disabled={attempts >= maxAttempts || !stt.isSupported()}
                className="px-8 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-bold text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                🎙️ Bắt đầu ghi âm
              </button>
              <p className="text-sm text-gray-500">
                Lần thử: {attempts}/{maxAttempts}
              </p>
              <button
                onClick={handleSkipLine}
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                Bỏ qua câu này
              </button>
            </div>
          )}

          {isRecording && (
            <button
              onClick={handleStopRecording}
              className="px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold text-lg"
            >
              ⏹️ Dừng ghi âm
            </button>
          )}

          {isEvaluating && (
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-3"></div>
              <p className="text-gray-600">Đang đánh giá câu trả lời...</p>
            </div>
          )}
        </div>
      )}

      {/* Transcript */}
      {userTranscript && (
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">
            <strong>Bạn đã nói:</strong>
          </p>
          <p className="text-lg font-medium">&quot;{userTranscript}&quot;</p>
        </div>
      )}

      {/* Evaluation Results */}
      {evaluation && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <div className="text-center mb-4">
              <div className="text-6xl font-bold text-blue-600 mb-2">
                {evaluation.score}%
              </div>
              <p className="text-xl font-medium">{evaluation.feedback}</p>
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {evaluation.pronunciation}%
                </div>
                <p className="text-sm text-gray-600">Phát âm</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {evaluation.grammar}%
                </div>
                <p className="text-sm text-gray-600">Ngữ pháp</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {evaluation.fluency}%
                </div>
                <p className="text-sm text-gray-600">Lưu loát</p>
              </div>
            </div>
          </div>

          {/* Suggestions */}
          {evaluation.suggestions && evaluation.suggestions.length > 0 && (
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="font-bold mb-2">💡 Gợi ý cải thiện:</p>
              <ul className="list-disc list-inside space-y-1">
                {evaluation.suggestions.map((suggestion: string, i: number) => (
                  <li key={i} className="text-sm text-gray-700">
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Try Again or Continue */}
          {evaluation.score < minimumScore && attempts < maxAttempts ? (
            <button
              onClick={() => {
                setEvaluation(null);
                setUserTranscript('');
              }}
              className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
            >
              🔄 Thử lại ({maxAttempts - attempts} lần còn lại)
            </button>
          ) : evaluation.score >= minimumScore ? (
            <div className="text-center text-green-600 font-medium">
              ✅ Đang chuyển sang câu tiếp theo...
            </div>
          ) : (
            <button
              onClick={handleSkipLine}
              className="w-full px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium"
            >
              ⏭️ Bỏ qua và tiếp tục
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Legacy component for old format (backwards compatibility)
function LegacySpeakingPractice({
  question,
  expectedResponse,
  botPrompt,
  maxAttempts = 3,
  minimumScore = 70,
  onComplete,
}: SpeakingPracticeProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [evaluation, setEvaluation] = useState<any>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState('');

  const tts = getTextToSpeech();
  const stt = getSpeechToText();

  useEffect(() => {
    if (!stt.isSupported()) {
      setError(
        '⚠️ Trình duyệt không hỗ trợ ghi âm. Vui lòng sử dụng Chrome hoặc Edge.'
      );
    }
  }, [stt]);

  const handlePlayPrompt = () => {
    setIsSpeaking(true);
    const textToSpeak = botPrompt || question;
    tts.speak(textToSpeak, { lang: 'en-US', rate: 0.9 });
    setTimeout(() => setIsSpeaking(false), 3000);
  };

  const handlePlayExpected = () => {
    if (!expectedResponse) return;
    setIsSpeaking(true);
    tts.speak(expectedResponse, { lang: 'en-US', rate: 0.9 });
    setTimeout(() => setIsSpeaking(false), 3000);
  };

  const handleStartRecording = async () => {
    if (!stt.isSupported()) {
      alert('Trình duyệt không hỗ trợ ghi âm giọng nói.');
      return;
    }

    setIsRecording(true);
    setTranscript('');
    setError('');

    try {
      await stt.startListening(
        (result) => {
          setTranscript(result);
          setIsRecording(false);
          handleEvaluate(result);
        },
        (error) => {
          setError(error);
          setIsRecording(false);
        }
      );
    } catch (error: any) {
      setError(error.message);
      setIsRecording(false);
    }
  };

  const handleStopRecording = () => {
    stt.stopListening();
    setIsRecording(false);
  };

  const handleEvaluate = async (transcriptText: string) => {
    if (!expectedResponse) return;
    
    setIsEvaluating(true);
    setAttempts((prev) => prev + 1);

    try {
      const response = await fetch('/api/ai/evaluate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: transcriptText,
          expectedResponse,
          context: question,
        }),
      });

      if (!response.ok) throw new Error('Failed to evaluate');

      const result = await response.json();
      setEvaluation(result);

      // Auto-complete if passed or max attempts reached
      if (
        result.score >= minimumScore ||
        attempts + 1 >= maxAttempts
      ) {
        setTimeout(() => {
          onComplete({
            transcript: transcriptText,
            score: result.score,
            isCorrect: result.isCorrect,
          });
        }, 3000);
      }
    } catch (error) {
      console.error('Error evaluating:', error);
      setError('Không thể đánh giá. Vui lòng thử lại.');
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Question */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-3">{question}</h3>
        <div className="flex gap-3">
          <button
            onClick={handlePlayPrompt}
            disabled={isSpeaking}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 flex items-center gap-2"
          >
            {isSpeaking ? '🔊 Đang phát...' : '🔊 Nghe câu hỏi'}
          </button>
          {showHint && (
            <button
              onClick={handlePlayExpected}
              disabled={isSpeaking}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center gap-2"
            >
              🔊 Nghe câu mẫu
            </button>
          )}
          {!showHint && (
            <button
              onClick={() => setShowHint(true)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              💡 Gợi ý
            </button>
          )}
        </div>
        {showHint && expectedResponse && (
          <div className="mt-3 p-3 bg-white rounded border">
            <p className="text-sm text-gray-600">
              <strong>Câu mẫu:</strong> {expectedResponse}
            </p>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* Recording Section */}
      <div className="bg-white border-2 border-purple-300 rounded-lg p-6 text-center">
        <div className="text-8xl mb-4">
          {isRecording ? '🎙️' : evaluation ? '✅' : '🎤'}
        </div>

        {isRecording && (
          <div className="mb-4">
            <div className="animate-pulse text-red-600 font-bold text-lg">
              ● Đang ghi âm...
            </div>
            <p className="text-sm text-gray-500 mt-2">Hãy nói to và rõ ràng</p>
          </div>
        )}

        {!isRecording && !evaluation && (
          <div className="space-y-3">
            <p className="text-gray-600 mb-4">
              Nhấn nút để ghi âm câu trả lời của bạn
            </p>
            <button
              onClick={handleStartRecording}
              disabled={attempts >= maxAttempts || !stt.isSupported()}
              className="px-8 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-bold text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              🎙️ Bắt đầu ghi âm
            </button>
            <p className="text-sm text-gray-500">
              Lần thử: {attempts}/{maxAttempts}
            </p>
          </div>
        )}

        {isRecording && (
          <button
            onClick={handleStopRecording}
            className="px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold text-lg"
          >
            ⏹️ Dừng ghi âm
          </button>
        )}

        {isEvaluating && (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-3"></div>
            <p className="text-gray-600">Đang đánh giá câu trả lời...</p>
          </div>
        )}
      </div>

      {/* Transcript */}
      {transcript && (
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">
            <strong>Bạn đã nói:</strong>
          </p>
          <p className="text-lg font-medium">&quot;{transcript}&quot;</p>
        </div>
      )}

      {/* Evaluation Results */}
      {evaluation && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
            <div className="text-center mb-4">
              <div className="text-6xl font-bold text-blue-600 mb-2">
                {evaluation.score}%
              </div>
              <p className="text-xl font-medium">{evaluation.feedback}</p>
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {evaluation.pronunciation}%
                </div>
                <p className="text-sm text-gray-600">Phát âm</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {evaluation.grammar}%
                </div>
                <p className="text-sm text-gray-600">Ngữ pháp</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {evaluation.fluency}%
                </div>
                <p className="text-sm text-gray-600">Lưu loát</p>
              </div>
            </div>
          </div>

          {/* Suggestions */}
          {evaluation.suggestions && evaluation.suggestions.length > 0 && (
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="font-bold mb-2">💡 Gợi ý cải thiện:</p>
              <ul className="list-disc list-inside space-y-1">
                {evaluation.suggestions.map((suggestion: string, i: number) => (
                  <li key={i} className="text-sm text-gray-700">
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Try Again */}
          {!evaluation.isCorrect && attempts < maxAttempts && (
            <button
              onClick={() => {
                setEvaluation(null);
                setTranscript('');
              }}
              className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
            >
              🔄 Thử lại ({maxAttempts - attempts} lần còn lại)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
