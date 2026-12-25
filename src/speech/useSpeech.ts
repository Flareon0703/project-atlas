import { useEffect, useSyncExternalStore } from 'react';
import { getTutor } from '../data/tutors';
import { getState } from '../state/store';
import { speechEngine, type SpeechState } from './engine';

export function useSpeechState(): SpeechState {
  return useSyncExternalStore(speechEngine.subscribe, speechEngine.getState, speechEngine.getState);
}

/** Speak a line as a tutor, using the learner's saved rate, volume and voice override. */
export function speakTutor(tutorId: string, text: string, opts: { onEnd?: () => void } = {}): boolean {
  const settings = getState().settings;
  if (settings.voiceMode === 'muted') return false;
  const tutor = getTutor(tutorId);
  return speechEngine.speak({
    text,
    tutor,
    rate: settings.speechRate,
    volume: settings.speechVolume,
    voiceOverride: settings.voiceOverrides[tutorId],
    onEnd: opts.onEnd,
  });
}

export function stopSpeech(): void {
  speechEngine.stop();
}

/**
 * Automatically speak a tutor line when Tutor Voices is set to "Always speak".
 * Cancels speech on unmount or when the text changes, so audio never overlaps.
 */
export function useAutoSpeak(tutorId: string, text: string | undefined, enabled = true): void {
  useEffect(() => {
    if (!enabled || !text) return undefined;
    if (getState().settings.voiceMode !== 'always') return undefined;
    speakTutor(tutorId, text);
    return () => {
      const active = speechEngine.getState();
      if (active.speaking && active.activeTutorId === tutorId && active.text === text) speechEngine.stop();
    };
  }, [tutorId, text, enabled]);
}
