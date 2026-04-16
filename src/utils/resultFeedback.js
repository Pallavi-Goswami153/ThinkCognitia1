/**
 * Friendly copy for the result screen: correct count, IQ interpretation, tips.
 * @param {number} score — correct picks, 0–10
 * @param {number} iq — displayed IQ from estimateIqFromCorrectCount
 */
export function getResultFeedback(score, iq) {
  const n = Math.max(0, Math.min(10, Number(score) || 0));
  const iqSafe = Number(iq) || 85;

  const correctSummary =
    n === 10
      ? "You got every pick right — 10 out of 10."
      : n === 0
        ? "None of the 10 picks matched our keyed answers this time."
        : `You got ${n} out of 10 picks right.`;

  let iqGoodness;
  if (iqSafe < 100) {
    iqGoodness =
      "For this readout, that IQ sits on the lower side. Many people see numbers move up with a calmer pace, an easier difficulty, or topics they already like—so treat it as a snapshot, not a limit.";
  } else if (iqSafe < 112) {
    iqGoodness =
      "That IQ is in a modest band for ThinkCognitia—think of it as room to climb. A different category or difficulty on your next run can show a higher number when things click.";
  } else if (iqSafe < 125) {
    iqGoodness =
      "That IQ is a respectable, middle-of-the-road result here—solidly in the “everyday strong” range for this calculator. It’s a good sign your reasoning is lining up consistently.";
  } else if (iqSafe < 145) {
    iqGoodness =
      "That IQ reads as clearly above average for this session—a strong signal. You’re matching a lot of what the model expects from sharper, quicker thinking.";
  } else {
    iqGoodness =
      "That IQ is very high for this readout—an outstanding session. Your picks aligned tightly with the pattern ThinkCognitia uses to score IQ here.";
  }

  let improvement;
  if (n <= 3) {
    improvement =
      "Yes—there’s plenty of room to grow. Try an easier difficulty, read every option before you tap, and pick categories you enjoy so you can focus. Run the calculator again anytime; each round refreshes the items and your IQ readout.";
  } else if (n <= 6) {
    improvement =
      "A bit of polish will help. Slow down on tricky wording, eliminate obviously wrong answers first, and consider mixing one familiar topic with one stretch topic. Another pass often lifts both your correct count and your IQ.";
  } else if (n <= 8) {
    improvement =
      "You’re in good shape—you could still push higher. Bump the difficulty when you feel confident, or shorten your decision time on easier items so you save mental energy for the hard ones.";
  } else {
    improvement =
      "You’re already performing at a high level. To keep improving, rotate topics, try the hardest difficulty when you’re fresh, and treat misses as clues about which reasoning patterns to practice.";
  }

  return { correctSummary, iqGoodness, improvement };
}
