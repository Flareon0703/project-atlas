import type { AiSettings } from '../state/types';
import { getTutor } from '../data/tutors';
import { getSubject } from '../data/subjects';
import type { TutorRequest } from './types';

/** Optional zero-cost AI providers. The learner supplies their own key; keys stay in this browser. */

export interface ProviderPreset {
  id: string;
  label: string;
  kind: 'openai-compatible' | 'gemini';
  baseUrl: string;
  model: string;
  keyUrl: string;
  note: string;
}

export const PROVIDER_PRESETS: ProviderPreset[] = [
  {
    id: 'groq',
    label: 'Groq (OpenAI-compatible)',
    kind: 'openai-compatible',
    baseUrl: 'https://api.groq.com/openai/v1',
    model: 'llama-3.3-70b-versatile',
    keyUrl: 'https://console.groq.com/keys',
    note: 'Free tier with rate limits. Model names change; check your Groq console.',
  },
  {
    id: 'openrouter',
    label: 'OpenRouter (OpenAI-compatible)',
    kind: 'openai-compatible',
    baseUrl: 'https://openrouter.ai/api/v1',
    model: 'meta-llama/llama-3.3-70b-instruct:free',
    keyUrl: 'https://openrouter.ai/keys',
    note: 'Some models are free with daily limits. Availability can change without notice.',
  },
  {
    id: 'ollama',
    label: 'Ollama on this computer',
    kind: 'openai-compatible',
    baseUrl: 'http://localhost:11434/v1',
    model: 'llama3.2',
    keyUrl: 'https://ollama.com/download',
    note: 'Runs locally with no key. Useful only if Ollama is installed and running on this device.',
  },
  {
    id: 'gemini',
    label: 'Google Gemini',
    kind: 'gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    model: 'gemini-2.5-flash',
    keyUrl: 'https://aistudio.google.com/app/apikey',
    note: 'Free tier with daily limits. Check Google AI Studio for current limits and model names.',
  },
];

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

const SAFETY_RULES = [
  'You are an Atlas tutor for UK learners aged roughly 7 to 18.',
  'Use British English spelling and keep sentences short and clear.',
  'Be warm, encouraging and age-appropriate. Never be rude, scary or judgmental.',
  'Never ask for personal details such as full name, school, address, email, passwords or phone number.',
  'Do not include external links or mention other products or paid services.',
  'Do not reveal the answer immediately when the learner asks for a hint: give one small step first.',
  'If you are not sure about a fact, say so clearly. You are not a verified exam board document.',
  'Keep replies under about 150 words unless the learner asks for an essay plan.',
  'Never discuss topics that are unsafe for children. If asked, gently return to the subject.',
];

export function buildSystemPrompt(req: TutorRequest): string {
  const tutor = getTutor(req.tutorId);
  const ctx = req.context;
  const subject = ctx.subjectName ?? (ctx.course ? getSubject(ctx.course.subjectId).name : tutor.subjectLabel);
  const lines = [
    `You are ${tutor.name} the ${tutor.species}, the Atlas ${tutor.role} for ${subject}. Personality: ${tutor.personality.join(', ')}.`,
    ...SAFETY_RULES,
  ];
  if (ctx.course) lines.push(`Course: ${ctx.course.title}.`)
  if (ctx.stageLabel) lines.push(`Stage: ${ctx.stageLabel}.`);
  if (ctx.specLabel) lines.push(`Specification: ${ctx.specLabel}.`);
  if (ctx.topic) lines.push(`Topic: ${ctx.topic.title}. Description: ${ctx.topic.description}`);
  if (ctx.lesson) {
    lines.push(`Lesson: ${ctx.lesson.title}. Objective: ${ctx.lesson.objective}`);
    const keys = ctx.lesson.pages.flatMap((p) => (p.blocks ?? []).filter((b) => b.type === 'key' || b.type === 'text').map((b) => (b.type === 'key' || b.type === 'text' ? b.text : '')));
    if (keys.length > 0) lines.push(`Lesson notes (use these as the source of truth): ${keys.slice(0, 4).join(' ').slice(0, 1500)}`);
  }
  if (ctx.weakTopics && ctx.weakTopics.length > 0) lines.push(`Topics the learner has found hard recently: ${ctx.weakTopics.join(', ')}.`);
  lines.push('The platform will label your reply as AI-generated and not verified by Atlas. Worked examples can be marked as a guide.');
  return lines.join('\n');
}

export function buildUserPrompt(req: TutorRequest): string {
  const ctx = req.context;
  const parts: string[] = [];
  if (req.message && req.message.trim()) parts.push(req.message.trim());
  if (ctx.question) {
    parts.push(`Question: ${ctx.question.prompt}`);
    if (ctx.question.type === 'mcq') parts.push(`Options: ${ctx.question.options.join(' | ')}`);
    if (ctx.learnerAnswer) parts.push(`My answer: ${ctx.learnerAnswer}`);
    if (ctx.markCorrect !== undefined) parts.push(`The quiz marked my answer as ${ctx.markCorrect ? 'correct' : 'not correct'}.`);
  }
  const task = {
    explain: 'Explain this in small, clear steps and check my understanding with one short question.',
    hint: 'Give me ONE hint that helps me start. Do not give the answer.',
    practice: 'Give me two short practice questions on this, one at a time, and wait for my answer.',
    feedback: 'Explain my mistake kindly and show the correct reasoning step by step.',
    plan: 'Suggest a short, encouraging study plan for today. Missing a day is never a punishment.',
    chat: 'Answer my message using the lesson context. If I ask for a hint, do not give the answer.',
  }[req.mode];
  parts.push(task);
  return parts.join('\n');
}

export interface ProviderRequest {
  url: string;
  headers: Record<string, string>;
  body: unknown;
}

/** Build the HTTPS request for an OpenAI-compatible or Gemini endpoint. */
export function buildProviderRequest(ai: AiSettings, req: TutorRequest): ProviderRequest {
  const system = buildSystemPrompt(req);
  const user = buildUserPrompt(req);
  const model = (ai.model ?? '').trim();
  if (!model) throw new Error('Add a model name in Settings before using this provider.');
  if (ai.provider === 'gemini') {
    const base = (ai.baseUrl || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/+$/, '');
    const key = (ai.apiKey ?? '').trim();
    if (!key) throw new Error('Add your Gemini API key in Settings, or switch back to Offline Atlas Tutor.');
    return {
      url: `${base}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
      headers: { 'Content-Type': 'application/json' },
      body: {
        system_instruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 700 },
      },
    };
  }
  const base = (ai.baseUrl || '').trim().replace(/\/+$/, '');
  if (!base) throw new Error('Add the provider base URL in Settings.');
  const key = (ai.apiKey ?? '').trim();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (key) headers.Authorization = `Bearer ${key}`;
  const messages: ChatMessage[] = [
    { role: 'system', content: system },
    { role: 'user', content: user },
  ];
  return { url: `${base}/chat/completions`, headers, body: { model, messages, temperature: 0.4, max_tokens: 600 } };
}

export function extractProviderText(provider: AiSettings['provider'], json: unknown): string {
  const obj = json as Record<string, unknown>;
  if (provider === 'gemini') {
    const candidates = (obj?.candidates as { content?: { parts?: { text?: string }[] } }[] | undefined) ?? [];
    const text = candidates[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
    return text.trim();
  }
  const choices = (obj?.choices as { message?: { content?: string } }[] | undefined) ?? [];
  return (choices[0]?.message?.content ?? '').trim();
}

export async function callProvider(ai: AiSettings, req: TutorRequest, fetchImpl: typeof fetch = fetch): Promise<string> {
  const request = buildProviderRequest(ai, req);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetchImpl(request.url, { method: 'POST', headers: request.headers, body: JSON.stringify(request.body), signal: controller.signal });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) throw new Error('The provider refused the API key (check it in Settings).');
      if (res.status === 429) throw new Error('The provider’s free limit was reached. Try again later.');
      if (res.status === 404) throw new Error('The provider could not find that model or URL.');
      throw new Error(`The provider returned an error (HTTP ${res.status}).`);
    }
    const json = await res.json();
    const text = extractProviderText(ai.provider, json);
    if (!text) throw new Error('The provider returned an empty reply.');
    return text;
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw new Error('The provider took too long to reply.');
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
