import { describe, it, expect } from 'vitest';
import { formatForSpeech, splitSentences, estimateSpeechMs, speakMathsToken } from './speechFormat';

describe('formatForSpeech', () => {
  it('reads simple fractions as words', () => {
    expect(formatForSpeech('3/4 of the pizza')).toBe('3 over 4 of the pizza');
  });

  it('reads powers as squared and cubed', () => {
    expect(formatForSpeech('x^2 + y^3')).toContain('x squared');
    expect(formatForSpeech('x^2 + y^3')).toContain('y cubed');
  });

  it('converts LaTeX fractions', () => {
    expect(formatForSpeech('\\frac{1}{2}')).toBe('1 over 2');
  });

  it('converts operators and symbols', () => {
    expect(formatForSpeech('2 × 3 = 6')).toBe('2 times 3 equals 6');
    expect(formatForSpeech('8 ÷ 2 = 4')).toBe('8 divided by 2 equals 4');
    expect(formatForSpeech('2 + 3 = 5')).toBe('2 plus 3 equals 5');
    expect(formatForSpeech('50%')).toContain('per cent');
    expect(formatForSpeech('£5')).toBe('5 pounds');
    expect(formatForSpeech('20°')).toContain('degrees');
  });

  it('cleans markdown, links and gap markers', () => {
    expect(formatForSpeech('This is **very** important.')).toBe('This is very important.');
    expect(formatForSpeech('See [the guide](https://example.com) now.')).toBe('See the guide now.');
    expect(formatForSpeech('Fill [[1]] here.')).toContain('blank');
  });

  it('expands common abbreviations', () => {
    expect(formatForSpeech('e.g. frogs')).toBe('for example, frogs');
    expect(formatForSpeech('etc.')).toBe('et cetera');
  });

  it('handles empty input and leaves plain text untouched', () => {
    expect(formatForSpeech('')).toBe('');
    expect(formatForSpeech('Hello there, learner.')).toBe('Hello there, learner.');
  });
});

describe('speakMathsToken', () => {
  it('speaks fractions, squares, cubes and other powers', () => {
    expect(speakMathsToken('4/5')).toBe('4 over 5');
    expect(speakMathsToken('x^2')).toBe('x squared');
    expect(speakMathsToken('x^3')).toBe('x cubed');
    expect(speakMathsToken('y^-2')).toBe('y to the power minus 2');
    expect(speakMathsToken('plain')).toBe('plain');
  });
});

describe('splitSentences', () => {
  it('splits into sentences', () => {
    expect(splitSentences('One. Two! Three?')).toEqual(['One.', 'Two!', 'Three?']);
  });
  it('handles empty text and missing final punctuation', () => {
    expect(splitSentences('   ')).toEqual([]);
    expect(splitSentences('No full stop here')).toEqual(['No full stop here']);
  });
  it('keeps a single sentence together', () => {
    expect(splitSentences('Fractions show equal parts of a whole.')).toEqual(['Fractions show equal parts of a whole.']);
  });
});

describe('estimateSpeechMs', () => {
  it('gives a positive estimate that grows with length and falls with faster rates', () => {
    const short = estimateSpeechMs('Hello there.');
    const long = estimateSpeechMs('Hello there. This is a much longer sentence with many more words in it.');
    expect(short).toBeGreaterThan(0);
    expect(long).toBeGreaterThan(short);
    expect(estimateSpeechMs('Hello there learner.', 1.5)).toBeLessThan(estimateSpeechMs('Hello there learner.', 0.8));
    expect(estimateSpeechMs('')).toBeGreaterThan(0);
  });
});
