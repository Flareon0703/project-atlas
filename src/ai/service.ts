import type { AiSettings } from '../state/types';
import { offlineTutor } from './offline';
import { callProvider } from './providers';
import type { TutorRequest, TutorResponse } from './types';

export interface AskOptions {
  ai: AiSettings;
  fetchImpl?: typeof fetch;
}

export function isOnlineAiReady(ai: AiSettings): boolean {
  if (ai.provider === 'offline') return false;
  if (!ai.model || !ai.model.trim()) return false;
  if (ai.provider === 'openai-compatible') {
    if (!ai.baseUrl || !ai.baseUrl.trim()) return false;
    // A local Ollama endpoint does not need a key; hosted providers normally do.
    const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(ai.baseUrl);
    return isLocal || Boolean(ai.apiKey && ai.apiKey.trim());
  }
  return Boolean(ai.apiKey && ai.apiKey.trim());
}

/**
 * Ask the subject tutor.
 * Online AI is optional: any failure falls back to the offline Atlas Tutor so learning never stops.
 */
export async function askTutor(req: TutorRequest, opts: AskOptions): Promise<TutorResponse> {
  if (!isOnlineAiReady(opts.ai)) {
    return offlineTutor(req);
  }
  try {
    const text = await callProvider(opts.ai, req, opts.fetchImpl);
    return { tutorId: req.tutorId, source: 'ai', text };
  } catch (err) {
    const offline = offlineTutor(req);
    return {
      ...offline,
      notice: `The optional AI provider could not be used (${(err as Error).message}) Offline Atlas Tutor answered instead.`,
    };
  }
}
