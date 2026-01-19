/**
 * Text Matching Algorithms
 * Free algorithms for comparing student answers with expected answers
 */

/**
 * Calculate match rate using Levenshtein distance
 */
export function calculateMatchRate(
  studentAnswer: string,
  expectedAnswer: string
): number {
  // Normalize both strings
  const normalize = (str: string) =>
    str
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove punctuation
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim();

  const student = normalize(studentAnswer);
  const expected = normalize(expectedAnswer);

  // If exact match
  if (student === expected) return 100;

  // Calculate Levenshtein distance
  const distance = levenshteinDistance(student, expected);
  const maxLength = Math.max(student.length, expected.length);

  // Calculate similarity percentage
  const similarity = ((maxLength - distance) / maxLength) * 100;

  return Math.round(similarity);
}

/**
 * Levenshtein distance algorithm
 */
function levenshteinDistance(str1: string, str2: string): number {
  const m = str1.length;
  const n = str2.length;
  const dp: number[][] = Array(m + 1)
    .fill(null)
    .map(() => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1, // deletion
          dp[i][j - 1] + 1, // insertion
          dp[i - 1][j - 1] + 1 // substitution
        );
      }
    }
  }

  return dp[m][n];
}

/**
 * Enhanced matching with word-level comparison
 */
export function calculateSmartMatchRate(
  studentAnswer: string,
  expectedAnswer: string
): { rate: number; feedback: string; missingWords: string[] } {
  const normalize = (str: string) =>
    str.toLowerCase().replace(/[^\w\s]/g, '').trim();

  const studentWords = normalize(studentAnswer).split(/\s+/);
  const expectedWords = normalize(expectedAnswer).split(/\s+/);

  let matchedWords = 0;
  const missingWords: string[] = [];

  for (const expected of expectedWords) {
    if (
      studentWords.some(
        (sw) => sw === expected || levenshteinDistance(sw, expected) <= 1
      )
    ) {
      matchedWords++;
    } else {
      missingWords.push(expected);
    }
  }

  const rate = Math.round((matchedWords / expectedWords.length) * 100);

  let feedback = '';
  if (rate >= 90) {
    feedback = 'Xuất sắc! Phát âm và từ vựng rất chính xác.';
  } else if (rate >= 70) {
    feedback = 'Tốt! Câu trả lời đúng ý.';
  } else if (rate >= 50) {
    feedback = 'Cần cải thiện. Một số từ chưa chính xác.';
    if (missingWords.length > 0) {
      feedback += ` Thiếu: "${missingWords.slice(0, 3).join(', ')}"`;
    }
  } else {
    feedback = 'Hãy thử lại. Câu trả lời chưa đúng.';
    if (missingWords.length > 0) {
      feedback += ` Gợi ý: "${missingWords.slice(0, 3).join(', ')}"`;
    }
  }

  return { rate, feedback, missingWords };
}

/**
 * Check if two strings are similar (fuzzy match)
 */
export function isSimilar(
  str1: string,
  str2: string,
  threshold: number = 80
): boolean {
  return calculateMatchRate(str1, str2) >= threshold;
}
