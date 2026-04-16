import { decodeHtmlEntities } from "./decodeHtmlEntities";

/**
 * Decodes all user-visible string fields on each Open Trivia result object.
 */
export function normalizeTriviaResults(results) {
  if (!Array.isArray(results)) return [];
  return results.map((q) => ({
    ...q,
    category: decodeHtmlEntities(q.category),
    question: decodeHtmlEntities(q.question),
    correct_answer: decodeHtmlEntities(q.correct_answer),
    incorrect_answers: (q.incorrect_answers || []).map((a) =>
      decodeHtmlEntities(a),
    ),
  }));
}
