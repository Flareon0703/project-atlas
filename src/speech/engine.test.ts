import { describe, it, expect } from 'vitest';
import { chooseVoice } from './engine';
import { getTutor } from '../data/tutors';

function voice(name: string, lang: string, voiceURI = name, localService = true): SpeechSynthesisVoice {
  return { name, lang, voiceURI, localService, default: false } as unknown as SpeechSynthesisVoice;
}

describe('chooseVoice', () => {
  it('returns undefined when the device has no voices', () => {
    expect(chooseVoice([], getTutor('tavi'))).toBeUndefined();
  });

  it('prefers the learner’s chosen override', () => {
    const voices = [voice('Voice A', 'en-GB'), voice('Voice B', 'en-US')];
    const picked = chooseVoice(voices, getTutor('tavi'), 'Voice B');
    expect(picked?.name).toBe('Voice B');
  });

  it('falls back to automatic selection when the override is not available', () => {
    const tutor = getTutor('tavi');
    const hint = tutor.voice.hints[0];
    const voices = [voice(`Some ${hint} Voice`, tutor.voice.lang), voice('Other', 'en-US')];
    const picked = chooseVoice(voices, tutor, 'Missing Voice');
    expect(picked?.name).toContain(hint);
  });

  it('matches a tutor hint in the right language', () => {
    const tutor = getTutor('felix');
    const hint = tutor.voice.hints[0];
    const voices = [voice('Completely Unrelated', 'en-GB'), voice(`My ${hint} Reader`, tutor.voice.lang)];
    expect(chooseVoice(voices, tutor)?.name).toBe(`My ${hint} Reader`);
  });

  it('stays within the tutor language when possible', () => {
    const tutor = getTutor('tavi');
    const voices = [voice('English Voice', 'en-GB'), voice('French Voice', 'fr-FR')];
    const picked = chooseVoice(voices, tutor);
    expect(picked?.lang.toLowerCase().startsWith(tutor.voice.lang.split('-')[0].toLowerCase())).toBe(true);
  });

  it('uses any available voice rather than failing when the language is missing', () => {
    const voices = [voice('Only French', 'fr-FR')];
    expect(chooseVoice(voices, getTutor('tavi'))?.name).toBe('Only French');
  });

  it('prefers local voices when there is no hint match', () => {
    const tutor = getTutor('tavi');
    const voices = [voice('Remote Voice', tutor.voice.lang, 'r1', false), voice('Local Voice', tutor.voice.lang, 'l1', true)];
    expect(chooseVoice(voices, tutor)?.name).toBe('Local Voice');
  });

  it('gives every tutor a complete voice identity', () => {
    const ids = ['tavi', 'felix', 'ivy', 'newton', 'volt', 'lex', 'terra', 'chronos', 'melody', 'pixel', 'byte', 'mira', 'sage', 'penny', 'sterling', 'echo', 'socrates', 'dash', 'sketch', 'nova', 'civic', 'quill'];
    for (const id of ids) {
      const t = getTutor(id);
      expect(t.voice.lang.length, id).toBeGreaterThan(1);
      expect(t.voice.description.length, id).toBeGreaterThan(5);
      expect(t.voice.greeting.length, id).toBeGreaterThan(5);
      expect(t.voice.pitch, id).toBeGreaterThanOrEqual(0.5);
      expect(t.voice.pitch, id).toBeLessThanOrEqual(1.6);
      expect(t.voice.rate, id).toBeGreaterThanOrEqual(0.6);
      expect(t.voice.rate, id).toBeLessThanOrEqual(1.2);
      expect(Array.isArray(t.voice.hints), id).toBe(true);
    }
  });
});
