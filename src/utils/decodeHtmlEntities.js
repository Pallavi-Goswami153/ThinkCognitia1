/**
 * Decodes HTML entities from Open Trivia DB strings (e.g. &#039;, &quot;, &amp;).
 * Fixes occasional malformed numeric entities (e.g. letter O instead of zero).
 */
export function decodeHtmlEntities(text) {
  if (text == null || text === "") return text;
  if (typeof text !== "string") return text;

  let s = text
    .replace(/&#O39;/gi, "&#039;")
    .replace(/&#O34;/gi, "&#034;");

  const textarea = document.createElement("textarea");
  textarea.innerHTML = s;
  return textarea.value;
}
