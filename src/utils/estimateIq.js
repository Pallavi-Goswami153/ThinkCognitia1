/**
 * Maps how many items were answered correctly (0–10) to a single IQ-style
 * number shown on the result screen.
 */
export function estimateIqFromCorrectCount(correctCount) {
  const n = Math.max(0, Math.min(10, Number(correctCount) || 0));
  return 85 + Math.round(n * 9);
}
