import { describe, it, expect } from 'vitest';
import { offlineTutor } from './offline';
import { buildProviderRequest, extractProviderText } from './providers';
import { askTutor, isOnlineAiReady } from './service';
import type { TutorRequest } from './types';
import type { AiSettings } from '../state/types';

const req = (over: Partial<TutorRequest> = {}): TutorRequest => ({ mode: 'explain', tutorId: 'felix', context: { subjectName: 'Mathematics', stageLabel: 'Key Stage 2' }, ...over });

describe('offline Atlas Tutor', () => {
  it('always replies with text, even without lesson context', () => {
    for (const mode of ['explain', 'hint', 'practice', 'feedback', 'plan'] as const) {
      const res = offlineTutor(req({ mode }));
      expect(res.source).toBe('offline');
      expect(res.tutorId).toBe('felix');
      expect(res.text.length).toBeGreaterThan(10);
    }
  });

  it('uses weak topics in a revision plan', () => {
    const res = offlineTutor(req({ mode: 'plan', tutorId: 'quill', context: { weakTopics: ['Expanding brackets', 'Fractions'] } }));
    expect(res.text).toContain('Expanding brackets');
    expect(res.text).toContain('Fractions');
  });

  it('recognises practice requests in chat mode', () => {
    const res = offlineTutor(req({ mode: 'chat', message: 'Can you give me more practice questions?' }));
    expect(res.text.length).toBeGreaterThan(10);
    expect(Array.isArray(res.practice)).toBe(true);
  });

  it('recognises help and hint requests without giving a final answer', () => {
    const res = offlineTutor(req({ mode: 'chat', message: 'I am stuck, help me start' }));
    expect(res.text.length).toBeGreaterThan(10);
    expect(res.text.toLowerCase()).not.toMatch(/the answer is/);
  });
});

describe('AI provider requests', () => {
  const base: AiSettings = { provider: 'openai-compatible', baseUrl: 'https://api.groq.com/openai/v1/', apiKey: 'test-key', model: 'llama-test' };

  it('builds an OpenAI-compatible chat completions request', () => {
    const r = buildProviderRequest(base, req());
    expect(r.url).toBe('https://api.groq.com/openai/v1/chat/completions');
    expect(r.headers.Authorization).toBe('Bearer test-key');
    const body = r.body as { model: string; messages: { role: string; content: string }[] };
    expect(body.model).toBe('llama-test');
    expect(body.messages[0].role).toBe('system');
    expect(body.messages[1].role).toBe('user');
    expect(body.messages[0].content.length).toBeGreaterThan(20);
  });

  it('allows a keyless local endpoint such as Ollama', () => {
    const r = buildProviderRequest({ ...base, baseUrl: 'http://localhost:11434/v1', apiKey: '' }, req());
    expect(r.headers.Authorization).toBeUndefined();
    expect(r.url).toBe('http://localhost:11434/v1/chat/completions');
  });

  it('builds a Gemini generateContent request', () => {
    const r = buildProviderRequest({ provider: 'gemini', apiKey: 'g-key', model: 'gemini-test' }, req());
    expect(r.url).toContain('/models/gemini-test:generateContent?key=g-key');
    const body = r.body as { contents: { role: string }[] };
    expect(body.contents[0].role).toBe('user');
  });

  it('throws helpful errors when required configuration is missing', () => {
    expect(() => buildProviderRequest({ ...base, model: '' }, req())).toThrow(/model/i);
    expect(() => buildProviderRequest({ ...base, baseUrl: '' }, req())).toThrow(/base URL/i);
    expect(() => buildProviderRequest({ provider: 'gemini', model: 'gemini-test' }, req())).toThrow(/key/i);
  });

  it('extracts text from provider responses', () => {
    expect(extractProviderText('openai-compatible', { choices: [{ message: { content: ' Hello ' } }] })).toBe('Hello');
    expect(extractProviderText('gemini', { candidates: [{ content: { parts: [{ text: 'Hi ' }, { text: 'there' }] } }] })).toBe('Hi there');
    expect(extractProviderText('openai-compatible', {})).toBe('');
    expect(extractProviderText('gemini', null)).toBe('');
  });
});

describe('isOnlineAiReady and askTutor', () => {
  it('is false for offline mode and incomplete configuration', () => {
    expect(isOnlineAiReady({ provider: 'offline' })).toBe(false);
    expect(isOnlineAiReady({ provider: 'openai-compatible', baseUrl: 'https://api.example.com', model: 'm' })).toBe(false);
    expect(isOnlineAiReady({ provider: 'gemini', model: 'm' })).toBe(false);
    expect(isOnlineAiReady({ provider: 'openai-compatible', baseUrl: 'http://127.0.0.1:11434/v1', model: 'm' })).toBe(true);
  });

  it('uses the offline tutor when no provider is configured', async () => {
    const res = await askTutor(req(), { ai: { provider: 'offline' } });
    expect(res.source).toBe('offline');
    expect(res.text.length).toBeGreaterThan(10);
  });

  it('returns a labelled AI reply on success', async () => {
    const fakeFetch = (async () => ({ ok: true, status: 200, json: async () => ({ choices: [{ message: { content: 'An AI explanation.' } }] }) })) as unknown as typeof fetch;
    const res = await askTutor(req(), {
      ai: { provider: 'openai-compatible', baseUrl: 'https://api.example.com/v1', apiKey: 'k', model: 'm' },
      fetchImpl: fakeFetch,
    });
    expect(res.source).toBe('ai');
    expect(res.text).toBe('An AI explanation.');
  });

  it('falls back to the offline tutor with a notice when the provider fails', async () => {
    const failingFetch = (async () => ({ ok: false, status: 401, json: async () => ({}) })) as unknown as typeof fetch;
    const res = await askTutor(req(), {
      ai: { provider: 'gemini', apiKey: 'k', model: 'gemini-test' },
      fetchImpl: failingFetch,
    });
    expect(res.source).toBe('offline');
    expect(res.text.length).toBeGreaterThan(10);
    expect(res.notice).toMatch(/Offline Atlas Tutor answered instead/i);
  });

  it('never throws when the network itself is unavailable', async () => {
    const brokenFetch = (async () => {
      throw new TypeError('Failed to fetch');
    }) as unknown as typeof fetch;
    const res = await askTutor(req(), {
      ai: { provider: 'openai-compatible', baseUrl: 'https://api.example.com/v1', apiKey: 'k', model: 'm' },
      fetchImpl: brokenFetch,
    });
    expect(res.source).toBe('offline');
    expect(res.notice).toBeTruthy();
  });
});
