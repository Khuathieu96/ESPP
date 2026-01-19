'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { AlertCircle, Plus, Trash2, Check } from 'lucide-react';
import {
  Exercise,
  ExerciseType,
  IFillInBlankExercise,
  IMultipleChoiceExercise,
  ISpeakingExercise,
  validateExercise,
} from '@/types/exercise';

interface ExerciseFormProps {
  exercise: Exercise;
  onChange: (exercise: Exercise) => void;
  onRemove: () => void;
  index: number;
}

export default function ExerciseForm({ exercise, onChange, onRemove, index }: ExerciseFormProps) {
  const validation = validateExercise(exercise);

  const renderExerciseTypeForm = () => {
    switch (exercise.type) {
      case ExerciseType.FILL_IN_BLANK:
        return <FillInBlankForm exercise={exercise} onChange={onChange} />;
      case ExerciseType.MULTIPLE_CHOICE:
        return <MultipleChoiceForm exercise={exercise} onChange={onChange} />;
      case ExerciseType.SPEAKING:
        return <SpeakingForm exercise={exercise} onChange={onChange} />;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 border border-gray-200 rounded-lg space-y-4 bg-white">
      <div className="flex justify-between items-start">
        <h4 className="font-medium text-gray-900">Bài tập {index + 1}</h4>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onRemove}
          className="text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <Trash2 className="size-4 mr-1" />
          Xóa
        </Button>
      </div>

      {/* Question */}
      <div className="space-y-2">
        <Label htmlFor={`exercise-${index}-question`}>
          Câu hỏi <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id={`exercise-${index}-question`}
          value={exercise.question}
          onChange={(e) => onChange({ ...exercise, question: e.target.value })}
          placeholder="Nhập câu hỏi"
          rows={2}
          className="resize-none"
        />
      </div>

      {/* Hint (optional) */}
      <div className="space-y-2">
        <Label htmlFor={`exercise-${index}-hint`}>Gợi ý (tùy chọn)</Label>
        <Input
          id={`exercise-${index}-hint`}
          value={exercise.hint || ''}
          onChange={(e) => onChange({ ...exercise, hint: e.target.value })}
          placeholder="Nhập gợi ý giúp học sinh"
        />
      </div>

      {/* Type-specific form */}
      {renderExerciseTypeForm()}

      {/* Validation errors */}
      {!validation.valid && (
        <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          <AlertCircle className="size-4 mt-0.5 flex-shrink-0" />
          <ul className="list-disc list-inside space-y-1">
            {validation.errors.map((error, i) => (
              <li key={i}>{error}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// Fill-in-blank exercise form
function FillInBlankForm({
  exercise,
  onChange,
}: {
  exercise: IFillInBlankExercise;
  onChange: (exercise: IFillInBlankExercise) => void;
}) {
  return (
    <>
      <div className="space-y-2">
        <Label>
          Đáp án đúng <span className="text-red-500">*</span>
        </Label>
        <Input
          value={exercise.answer}
          onChange={(e) => onChange({ ...exercise, answer: e.target.value })}
          placeholder="Nhập đáp án"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id={`exercise-${exercise.order}-case`}
          checked={exercise.caseSensitive || false}
          onChange={(e) => onChange({ ...exercise, caseSensitive: e.target.checked })}
          className="size-4 rounded border-gray-300"
        />
        <Label htmlFor={`exercise-${exercise.order}-case`} className="cursor-pointer">
          Phân biệt chữ hoa/thường
        </Label>
      </div>
    </>
  );
}

// Multiple choice exercise form
function MultipleChoiceForm({
  exercise,
  onChange,
}: {
  exercise: IMultipleChoiceExercise;
  onChange: (exercise: IMultipleChoiceExercise) => void;
}) {
  const addOption = () => {
    onChange({
      ...exercise,
      options: [...exercise.options, ''],
    });
  };

  const removeOption = (index: number) => {
    if (exercise.options.length <= 2) return;
    const newOptions = exercise.options.filter((_, i) => i !== index);
    onChange({
      ...exercise,
      options: newOptions,
      correctAnswer: exercise.correctAnswer >= newOptions.length ? 0 : exercise.correctAnswer,
    });
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...exercise.options];
    newOptions[index] = value;
    onChange({ ...exercise, options: newOptions });
  };

  return (
    <>
      <div className="space-y-2">
        <Label>
          Các lựa chọn <span className="text-red-500">*</span>
        </Label>
        {exercise.options.map((option, index) => (
          <div key={index} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChange({ ...exercise, correctAnswer: index })}
              className={`flex-shrink-0 size-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                exercise.correctAnswer === index
                  ? 'bg-green-500 border-green-500'
                  : 'border-gray-300 hover:border-green-400'
              }`}
            >
              {exercise.correctAnswer === index && <Check className="size-4 text-white" />}
            </button>
            <Input
              value={option}
              onChange={(e) => updateOption(index, e.target.value)}
              placeholder={`Lựa chọn ${index + 1}`}
            />
            {exercise.options.length > 2 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeOption(index)}
                className="flex-shrink-0 text-red-600 hover:text-red-700"
              >
                <Trash2 className="size-4" />
              </Button>
            )}
          </div>
        ))}
        {exercise.options.length < 6 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addOption}
            className="w-full"
          >
            <Plus className="size-4 mr-1" />
            Thêm lựa chọn
          </Button>
        )}
      </div>
      <p className="text-sm text-gray-600">💡 Nhấp vào vòng tròn để chọn đáp án đúng</p>
    </>
  );
}

// Speaking exercise form
function SpeakingForm({
  exercise,
  onChange,
}: {
  exercise: ISpeakingExercise;
  onChange: (exercise: ISpeakingExercise) => void;
}) {
  return (
    <>
      <div className="space-y-2">
        <Label>
          Kịch bản hội thoại (Transcript) <span className="text-red-500">*</span>
        </Label>
        <Textarea
          value={exercise.transcript || ''}
          onChange={(e) => onChange({ ...exercise, transcript: e.target.value })}
          placeholder={`Nhập kịch bản hội thoại giữa 2 người (A và B).\nAI sẽ đóng vai A (nói trước), học sinh đóng vai B.\n\nVí dụ:\nA: Hello! How are you today?\nB: I'm fine, thank you. And you?\nA: I'm doing great! What are you up to?\nB: I'm studying English.`}
          rows={8}
          className="font-mono text-sm"
        />
        <p className="text-xs text-gray-500">
          💡 Mỗi câu nói bắt đầu bằng "A:" hoặc "B:". AI sẽ đọc các câu của A, học sinh trả lời các câu của B.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Số lần thử tối đa</Label>
          <Input
            type="number"
            min="1"
            max="10"
            value={exercise.maxAttempts || 3}
            onChange={(e) =>
              onChange({ ...exercise, maxAttempts: parseInt(e.target.value) || 3 })
            }
          />
        </div>

        <div className="space-y-2">
          <Label>Điểm tối thiểu (%)</Label>
          <Input
            type="number"
            min="0"
            max="100"
            value={exercise.minimumScore || 80}
            onChange={(e) =>
              onChange({ ...exercise, minimumScore: parseInt(e.target.value) || 80 })
            }
          />
        </div>
      </div>
    </>
  );
}
