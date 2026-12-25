/** Text normalisation used by auto-marking, answer checking and search. */

export function stripDiacritics(input: string): string {
  return input.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function normaliseAnswer(input: string): string {
  return stripDiacritics(String(input ?? ''))
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[×✕]/g, 'x')
    .replace(/−|–|—/g, '-')
    .replace(/[^a-z0-9\s/.\-+%']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.'"]+$/g, '')
    .trim();
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
}

/** Plain word tokens (diacritics stripped, lower-case). */
export function tokenise(text: string): string[] {
  return stripDiacritics(String(text ?? ''))
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function tokenMatches(hay: string, needle: string): boolean {
  if (hay === needle) return true;
  if (needle.length >= 4 && hay.startsWith(needle)) return true;
  if (needle.length >= 5 && hay.endsWith(needle) && hay.length - needle.length <= 3) return true;
  return false;
}

/**
 * True when `phrase` appears in `tokens` as a contiguous run of words,
 * allowing simple plural/tense suffixes (e.g. "differentiated" matches "differentiate").
 */
export function containsSignal(tokens: string[], phrase: string): boolean {
  const needles = tokenise(phrase);
  if (needles.length === 0) return false;
  if (needles.length === 1) return tokens.some((t) => tokenMatches(t, needles[0]));
  for (let i = 0; i <= tokens.length - needles.length; i += 1) {
    let ok = true;
    for (let j = 0; j < needles.length; j += 1) {
      if (!tokenMatches(tokens[i + j], needles[j])) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

export function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function titleCase(text: string): string {
  return text.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function truncate(text: string, max = 120): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}
