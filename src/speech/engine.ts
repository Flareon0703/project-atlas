import type { TutorDef } from '../curriculum/types';
import { formatForSpeech, splitSentences } from '../lib/speechFormat';

/**
 * Web Speech API engine.
 * - One shared speech queue: new speech cancels the old one, so audio never overlaps.
 * - Sentences are queued one at a time so long text is less likely to be cut off by browsers.
 * - Modular: any object with the same interface could replace this engine later.
 */

export interface SpeechState {
  supported: boolean;
  speaking: boolean;
  paused: boolean;
  /** Tutor whose line is currently being spoken or paused. */
  activeTutorId?: string;
  text: string;
  sentenceIndex: number;
  sentenceCount: number;
  voiceName?: string;
  error?: string;
}

export interface SpeakOptions {
  text: string;
  tutor: TutorDef;
  rate?: number;
  volume?: number;
  /** Preferred voiceURI/name chosen by the learner for this tutor. */
  voiceOverride?: string;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

interface SpeechRequest extends SpeakOptions {
  id: number;
}

const initialSpeechState: SpeechState = {
  supported: false,
  speaking: false,
  paused: false,
  text: '',
  sentenceIndex: 0,
  sentenceCount: 0,
};

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';
}

/** Choose the most suitable device voice for a tutor. Pure and testable. */
export function chooseVoice(
  voices: SpeechSynthesisVoice[],
  tutor: Pick<TutorDef, 'voice'>,
  override?: string,
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;
  if (override) {
    const exact = voices.find((v) => v.voiceURI === override || v.name === override);
    if (exact) return exact;
  }
  const langPrefix = tutor.voice.lang.split('-')[0].toLowerCase();
  const sameLang = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
  const candidates = sameLang.length > 0 ? sameLang : voices;
  const hints = tutor.voice.hints.map((h) => h.toLowerCase());
  for (const hint of hints) {
    const hit = candidates.find((v) => v.name.toLowerCase().includes(hint));
    if (hit) return hit;
  }
  // Prefer local (offline) voices in the right language, then the first in that language.
  return candidates.find((v) => v.localService) ?? candidates[0];
}

export class SpeechEngine {
  private state: SpeechState = { ...initialSpeechState };
  private listeners = new Set<() => void>();
  private voices: SpeechSynthesisVoice[] = [];
  private queue: string[] = [];
  private queueIndex = 0;
  private current: SpeechRequest | null = null;
  private seq = 0;
  private lastRequest: SpeakOptions | null = null;
  private initialized = false;

  constructor() {
    this.state = { ...initialSpeechState, supported: speechSupported() };
  }

  init(): void {
    if (this.initialized || !speechSupported()) return;
    this.initialized = true;
    this.loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => this.loadVoices());
  }

  private loadVoices(): void {
    if (!speechSupported()) return;
    try {
      this.voices = window.speechSynthesis.getVoices() ?? [];
    } catch {
      this.voices = [];
    }
    this.emit();
  }

  /** Quiet lookup that is safe to call during render (never notifies subscribers). */
  getVoices(): SpeechSynthesisVoice[] {
    if (this.voices.length === 0 && speechSupported()) {
      try {
        this.voices = window.speechSynthesis.getVoices() ?? [];
      } catch {
        this.voices = [];
      }
    }
    return this.voices;
  }

  /** Reload voices and notify subscribers (call from effects or events, not during render). */
  refreshVoices(): SpeechSynthesisVoice[] {
    this.loadVoices();
    return this.voices;
  }

  getState = (): SpeechState => this.state;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private emit(): void {
    for (const l of [...this.listeners]) l();
  }

  private setState(patch: Partial<SpeechState>): void {
    this.state = { ...this.state, ...patch };
    this.emit();
  }

  /** Speak a tutor line. Always cancels whatever was playing before. */
  speak(opts: SpeakOptions): boolean {
    if (!speechSupported()) {
      this.setState({ supported: false, speaking: false, paused: false });
      opts.onError?.('Speech is not supported in this browser. The text is always shown.');
      return false;
    }
    this.init();
    const synth = window.speechSynthesis;
    const spoken = formatForSpeech(opts.text);
    const sentences = splitSentences(spoken);
    this.stopInternal(false);
    if (sentences.length === 0) return false;

    this.seq += 1;
    const request: SpeechRequest = { ...opts, id: this.seq, text: opts.text };
    this.current = request;
    this.lastRequest = { ...opts };
    this.queue = sentences;
    this.queueIndex = 0;

    const voice = chooseVoice(this.getVoices(), opts.tutor, opts.voiceOverride);
    if (!voice && this.getVoices().length === 0) {
      // Some browsers populate voices asynchronously. Continue without a specific voice.
    }
    this.setState({
      supported: true,
      speaking: true,
      paused: false,
      activeTutorId: opts.tutor.id,
      text: opts.text,
      sentenceIndex: 0,
      sentenceCount: sentences.length,
      voiceName: voice?.name,
      error: undefined,
    });
    try {
      synth.cancel();
    } catch {
      // ignore
    }
    this.playNext(request.id);
    return true;
  }

  private playNext(id: number): void {
    if (!this.current || this.current.id !== id) return;
    if (this.queueIndex >= this.queue.length) {
      this.finish(id);
      return;
    }
    const request = this.current;
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(this.queue[this.queueIndex]);
    const voice = chooseVoice(this.getVoices(), request.tutor, request.voiceOverride);
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? request.tutor.voice.lang;
    utterance.pitch = request.tutor.voice.pitch;
    utterance.rate = Math.max(0.5, Math.min(2, request.tutor.voice.rate * (request.rate ?? 1)));
    utterance.volume = Math.max(0, Math.min(1, request.volume ?? 1));

    let finished = false;
    const advance = () => {
      if (finished) return;
      finished = true;
      if (!this.current || this.current.id !== id) return;
      this.queueIndex += 1;
      this.setState({ sentenceIndex: this.queueIndex });
      this.playNext(id);
    };
    utterance.onend = advance;
    utterance.onerror = (event) => {
      if (finished) return;
      finished = true;
      if (!this.current || this.current.id !== id) return;
      const reason = (event as SpeechSynthesisErrorEvent).error ?? 'unknown';
      if (reason === 'interrupted' || reason === 'canceled') {
        return; // Replaced by newer speech or stopped; not an error for the learner.
      }
      this.stopInternal(false);
      this.setState({ speaking: false, paused: false, activeTutorId: undefined, error: reason });
      this.current?.onError?.('Speech could not be played on this device.');
    };
    this.setState({ sentenceIndex: this.queueIndex });
    try {
      synth.speak(utterance);
    } catch {
      advance();
    }
  }

  private finish(id: number): void {
    if (!this.current || this.current.id !== id) return;
    const onEnd = this.current.onEnd;
    this.current = null;
    this.queue = [];
    this.queueIndex = 0;
    this.setState({ speaking: false, paused: false, activeTutorId: undefined, sentenceIndex: 0, sentenceCount: 0 });
    onEnd?.();
  }

  private stopInternal(updateState = true): void {
    if (speechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.current = null;
    this.queue = [];
    this.queueIndex = 0;
    if (updateState) this.setState({ speaking: false, paused: false, activeTutorId: undefined, sentenceIndex: 0, sentenceCount: 0 });
  }

  stop(): void {
    this.stopInternal(true);
  }

  pause(): void {
    if (!speechSupported() || !this.current || this.state.paused) return;
    try {
      window.speechSynthesis.pause();
      this.setState({ paused: true });
    } catch {
      // ignore
    }
  }

  resume(): void {
    if (!speechSupported()) return;
    try {
      window.speechSynthesis.resume();
      this.setState({ paused: false });
      // Chrome sometimes stalls after resume; nudge the queue if needed.
      if (this.current && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
        this.playNext(this.current.id);
      }
    } catch {
      // ignore
    }
  }

  togglePause(): void {
    if (this.state.paused) this.resume();
    else this.pause();
  }

  replay(): void {
    if (this.lastRequest) this.speak(this.lastRequest);
  }
}

export const speechEngine = new SpeechEngine();
