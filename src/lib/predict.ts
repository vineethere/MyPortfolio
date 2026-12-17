/** Splits a prediction like "1, 2 3\n4" into tokens. */
export function parsePrediction(input: string): string[] {
  return input
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export type Verdict =
  | { kind: 'empty' }
  | { kind: 'correct' }
  | { kind: 'wrong'; index: number; expected: string | undefined; got: string | undefined };

/** Compares a prediction with the real output and reports the first difference. */
export function checkPrediction(input: string, actual: string[]): Verdict {
  const guess = parsePrediction(input);
  if (guess.length === 0) return { kind: 'empty' };
  const length = Math.max(guess.length, actual.length);
  for (let i = 0; i < length; i++) {
    if (guess[i] !== actual[i]) return { kind: 'wrong', index: i, expected: actual[i], got: guess[i] };
  }
  return { kind: 'correct' };
}
