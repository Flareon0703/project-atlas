/**
 * Turns written learning text into text that sounds right when spoken by a speech synthesiser.
 * Pure function: safe to unit test and reuse with any speech engine.
 */

const FORMULAS: [RegExp, string][] = [
  [/\bCO2\b/g, 'carbon dioxide'],
  [/\bH2O\b/g, 'water'],
  [/\bO2\b/g, 'oxygen'],
  [/\bN2\b/g, 'nitrogen'],
  [/\bH2\b/g, 'hydrogen'],
  [/\bCO\b/g, 'carbon monoxide'],
  [/\bNH3\b/g, 'ammonia'],
  [/\bHCl\b/g, 'hydrochloric acid'],
  [/\bNaCl\b/g, 'sodium chloride'],
  [/\bCaCO3\b/g, 'calcium carbonate'],
  [/\bNaOH\b/g, 'sodium hydroxide'],
  [/\bH2SO4\b/g, 'sulfuric acid'],
  [/\bCH4\b/g, 'methane'],
  [/\bC6H12O6\b/g, 'glucose'],
  [/\bMgO\b/g, 'magnesium oxide'],
  [/\bCuSO4\b/g, 'copper sulfate'],
];

const SUBSCRIPTS: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
const SUPERSCRIPTS: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };

function normaliseSymbols(input: string): string {
  return input
    .replace(/[₀-₉]/g, (c) => SUBSCRIPTS[c] ?? c)
    .replace(/[⁰-⁹]/g, (c) => `^${SUPERSCRIPTS[c] ?? c}`)
    .replace(/[−–—]/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"');
}

/** Convert a single mathematical token to words. Exported for tests. */
export function speakMathsToken(token: string): string {
  const t = token.trim();
  if (!t) return '';
  let m = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (m) return `${m[1]} over ${m[2]}`;
  m = t.match(/^([A-Za-z])\^(-?\d+)$/);
  if (m) {
    const exp = m[2];
    if (exp === '2') return `${m[1]} squared`;
    if (exp === '3') return `${m[1]} cubed`;
    return `${m[1]} to the power ${exp.replace('-', 'minus ')}`;
  }
  return t;
}

export function formatForSpeech(input: string): string {
  if (!input) return '';
  let s = normaliseSymbols(input);

  // Markdown and markup
  s = s.replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1');
  s = s.replace(/\[\[(\d+)\]\]/g, ' blank ');
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  // LaTeX-style fractions and powers
  s = s.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '$1 over $2');
  s = s.replace(/\^\{?(-?\d+)\}?/g, (_whole, exp: string) => {
    if (exp === '2') return ' squared ';
    if (exp === '3') return ' cubed ';
    return ` to the power ${exp.replace('-', 'minus ')} `;
  });

  // Chemical formulas (after unicode subscripts become plain digits)
  for (const [re, words] of FORMULAS) s = s.replace(re, words);

  // Standalone fractions like 3/4 or 1/2
  s = s.replace(/(?<![\w/])(-?\d+)\/(\d+)(?![\w/])/g, (_whole, a: string, b: string) => (b === '0' ? `${a}/${b}` : `${a} over ${b}`));

  // Operators and symbols
  const replacements: [RegExp, string][] = [
    [/\s*×\s*/g, ' times '],
    [/\s*÷\s*/g, ' divided by '],
    [/\s*\+\s*/g, ' plus '],
    [/\s*=\s*/g, ' equals '],
    [/\s*≤\s*/g, ' is less than or equal to '],
    [/\s*≥\s*/g, ' is greater than or equal to '],
    [/\s*≠\s*/g, ' is not equal to '],
    [/\s*≈\s*/g, ' is approximately '],
    [/\s*±\s*/g, ' plus or minus '],
    [/\s*→\s*/g, ' gives '],
    [/\s*<\s*/g, ' is less than '],
    [/\s*>\s*/g, ' is greater than '],
    [/\b(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\b/g, '$1 minus $2'],
    [/\s*-\s*(?=\d)/g, ' minus '],
    [/°/g, ' degrees '],
    [/±/g, ' plus or minus '],
    [/%/g, ' per cent'],
    [/£\s?(\d[\d,]*(?:\.\d+)?)/g, '$1 pounds'],
    [/€\s?(\d[\d,]*(?:\.\d+)?)/g, '$1 euros'],
    [/\bapprox\.\s*/gi, ' approximately '],
    [/\be\.g\.\s*/gi, ' for example, '],
    [/\bi\.e\.\s*/gi, ' that is, '],
    [/\betc\./gi, ' et cetera'],
    [/\bvs\.?\s*/gi, ' versus '],
    [/\bDr\b\.?/g, 'Doctor'],
    [/\bMr\b\.?/g, 'Mister'],
    [/\bMrs\b\.?/g, 'Missus'],
    [/&/g, ' and '],
    [/→/g, ' gives '],
  ];
  for (const [re, words] of replacements) s = s.replace(re, words);

  // Spoken-style mathematical tokens (x^2, 3/4 remaining, etc.)
  s = s.replace(/(?<![\w.])([A-Za-z]\^-?\d+|-?\d+\/\d+)(?![\w.])/g, (tok) => speakMathsToken(tok));

  // Standalone lowercase letters used as variables before "equals" read naturally in most engines; leave as is.
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

/** Split text into speakable sentences for sentence-level playback. */
export function splitSentences(text: string): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts = clean.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? [clean];
  const out: string[] = [];
  for (const raw of parts) {
    const piece = raw.trim();
    if (!piece) continue;
    // Merge very short fragments (e.g. "e.g." or "Dr.") into the previous sentence.
    if (out.length > 0 && piece.replace(/[^A-Za-z0-9]/g, '').length < 3) {
      out[out.length - 1] = `${out[out.length - 1]} ${piece}`;
    } else {
      out.push(piece);
    }
  }
  return out;
}

/** Rough spoken duration estimate in milliseconds. */
export function estimateSpeechMs(text: string, rate = 1): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const perMinute = 165 * Math.max(0.5, rate);
  return Math.max(900, Math.round((words / perMinute) * 60000));
}
