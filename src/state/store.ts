import { useSyncExternalStore } from 'react';
import { setContentOverrides } from '../curriculum/catalog';
import { emptyData, type LearnerData } from './types';
import { MemoryKV, openKV, type KVAdapter, type StorageKind } from '../storage/kv';
import { loadData, saveData } from '../storage/repository';

let kv: KVAdapter = new MemoryKV();
let storageKind: StorageKind = 'memory';
let state: LearnerData = emptyData();
let ready = false;
let initPromise: Promise<void> | null = null;
const listeners = new Set<() => void>();
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let persistEnabled = true;

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit(): void {
  for (const listener of [...listeners]) listener();
}

export function getState(): LearnerData {
  return state;
}

export function getReady(): boolean {
  return ready;
}

export function getStorageKind(): StorageKind {
  return storageKind;
}

/** React hook: the whole learner record. Components re-render on every change. */
export function useAtlas(): LearnerData {
  return useSyncExternalStore(subscribe, getState, getState);
}

export function useAtlasReady(): boolean {
  return useSyncExternalStore(subscribe, getReady, getReady);
}

/**
 * Load learner data from the best available local storage.
 * Safe to call more than once; pass a custom adapter in tests.
 */
export async function initStore(opts: { adapter?: KVAdapter; initial?: LearnerData } = {}): Promise<void> {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    if (opts.adapter) {
      kv = opts.adapter;
      storageKind = 'memory';
    } else {
      const opened = await openKV();
      kv = opened.kv;
      storageKind = opened.kind;
    }
    if (opts.initial) {
      state = opts.initial;
      persistEnabled = false;
    } else {
      const loaded = await loadData(kv);
      state = loaded.data;
    }
    setContentOverrides(state.contentOverrides);
    ready = true;
    emit();
    attachFlushListeners();
  })();
  return initPromise;
}

function attachFlushListeners(): void {
  if (typeof window === 'undefined') return;
  window.addEventListener('pagehide', () => {
    void flushSave();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') void flushSave();
  });
}

function scheduleSave(): void {
  if (!persistEnabled) return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    void flushSave();
  }, 150);
}

export async function flushSave(): Promise<void> {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  if (!persistEnabled || !ready) return;
  try {
    await saveData(kv, state);
  } catch (err) {
    console.warn('Atlas could not save learner data', err);
  }
}

/** Replace state using a pure updater function. Persists automatically. */
export function setState(updater: (current: LearnerData) => LearnerData): void {
  state = updater(state);
  scheduleSave();
  emit();
}

/** Test helper: replace state without persistence. */
export function replaceStateForTests(next: LearnerData): void {
  state = next;
  emit();
}

/** Test helper: re-read persisted state from the adapter. */
export async function reloadForTests(): Promise<LearnerData> {
  const loaded = await loadData(kv);
  state = loaded.data;
  emit();
  return state;
}

/** Expose the adapter for backup/restore helpers in tests. */
export function getAdapter(): KVAdapter {
  return kv;
}
