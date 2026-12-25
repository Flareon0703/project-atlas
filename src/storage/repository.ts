import { DEFAULT_SETTINGS, emptyData, SCHEMA_VERSION, type LearnerData, type Settings } from '../state/types';
import type { KVAdapter } from './kv';

export const DATA_KEY = 'atlas:data:v1';

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/**
 * Defensive sanitiser for stored or imported data.
 * Accepts partial or older objects and fills every missing field from a clean default.
 * Unknown fields are dropped, so corrupted or hostile JSON cannot inject arbitrary structure.
 */
export function sanitiseData(raw: unknown): LearnerData {
  const base = emptyData();
  if (!isObj(raw)) return base;

  const d: LearnerData = { ...base };

  if (isObj(raw.profile)) {
    const p = raw.profile;
    const subjects = Array.isArray(p.subjects)
      ? p.subjects
          .filter((s): s is Record<string, unknown> => isObj(s) && typeof s.courseId === 'string' && typeof s.subjectId === 'string')
          .map((s) => ({
            courseId: String(s.courseId),
            subjectId: String(s.subjectId),
            qualification: typeof s.qualification === 'string' ? (s.qualification as LearnerData['profile'] extends infer P ? (P extends { subjects: (infer Q)[] } ? (Q extends { qualification?: infer R } ? R : never) : never) : never) : undefined,
            specId: typeof s.specId === 'string' ? s.specId : undefined,
          }))
      : [];
    const nation = ['england', 'wales', 'scotland', 'ni'].includes(String(p.nation)) ? (p.nation as LearnerData['profile'] extends infer P ? (P extends { nation: infer N } ? N : never) : never) : 'england';
    d.profile = {
      createdAt: typeof p.createdAt === 'string' ? p.createdAt : new Date().toISOString(),
      mode: p.mode === 'explore' ? 'explore' : 'school',
      nation,
      stageId: typeof p.stageId === 'string' ? p.stageId : undefined,
      yearOptionId: typeof p.yearOptionId === 'string' ? p.yearOptionId : undefined,
      yearLabel: typeof p.yearLabel === 'string' ? p.yearLabel : undefined,
      subjects,
      goals: Array.isArray(p.goals) ? p.goals.filter((g): g is string => typeof g === 'string') : [],
      dailyGoalMinutes: typeof p.dailyGoalMinutes === 'number' && Number.isFinite(p.dailyGoalMinutes) ? Math.max(5, Math.min(240, p.dailyGoalMinutes)) : 15,
      displayName: typeof p.displayName === 'string' ? p.displayName.slice(0, 40) : undefined,
    };
  }

  if (isObj(raw.settings)) {
    const s = raw.settings;
    const settings: Settings = { ...DEFAULT_SETTINGS };
    settings.voiceMode = s.voiceMode === 'always' || s.voiceMode === 'muted' || s.voiceMode === 'on-request' ? s.voiceMode : DEFAULT_SETTINGS.voiceMode;
    settings.speechRate = typeof s.speechRate === 'number' ? Math.max(0.5, Math.min(2, s.speechRate)) : 1;
    settings.speechVolume = typeof s.speechVolume === 'number' ? Math.max(0, Math.min(1, s.speechVolume)) : 1;
    settings.voiceOverrides = isObj(s.voiceOverrides) ? Object.fromEntries(Object.entries(s.voiceOverrides).filter(([, v]) => typeof v === 'string')) as Record<string, string> : {};
    settings.textScale = s.textScale === 'large' || s.textScale === 'xlarge' ? s.textScale : 'standard';
    settings.dyslexiaFont = Boolean(s.dyslexiaFont);
    settings.highContrast = Boolean(s.highContrast);
    settings.reducedMotion = Boolean(s.reducedMotion);
    settings.profileFrame = typeof s.profileFrame === 'string' ? s.profileFrame : 'classic';
    settings.adminHash = typeof s.adminHash === 'string' ? s.adminHash : undefined;
    if (isObj(s.ai)) {
      const ai = s.ai;
      settings.ai = {
        provider: ai.provider === 'openai-compatible' || ai.provider === 'gemini' ? ai.provider : 'offline',
        baseUrl: typeof ai.baseUrl === 'string' ? ai.baseUrl.slice(0, 300) : undefined,
        apiKey: typeof ai.apiKey === 'string' ? ai.apiKey.slice(0, 300) : undefined,
        model: typeof ai.model === 'string' ? ai.model.slice(0, 120) : undefined,
      };
    }
    d.settings = settings;
  }

  d.xp = typeof raw.xp === 'number' && Number.isFinite(raw.xp) ? Math.max(0, Math.floor(raw.xp)) : 0;
  if (isObj(raw.streak)) {
    d.streak = {
      current: typeof raw.streak.current === 'number' ? Math.max(0, Math.floor(raw.streak.current)) : 0,
      best: typeof raw.streak.best === 'number' ? Math.max(0, Math.floor(raw.streak.best)) : 0,
      lastDay: typeof raw.streak.lastDay === 'string' ? raw.streak.lastDay : undefined,
    };
  }
  d.activeDays = Array.isArray(raw.activeDays) ? raw.activeDays.filter((x): x is string => typeof x === 'string').slice(-400) : [];
  d.courses = isObj(raw.courses) ? (raw.courses as LearnerData['courses']) : {};
  d.questionStats = isObj(raw.questionStats) ? (raw.questionStats as LearnerData['questionStats']) : {};
  d.cards = isObj(raw.cards) ? (raw.cards as LearnerData['cards']) : {};
  d.attempts = Array.isArray(raw.attempts) ? (raw.attempts.filter(isObj) as unknown as LearnerData['attempts']).slice(-500) : [];
  d.activity = Array.isArray(raw.activity) ? (raw.activity.filter(isObj) as unknown as LearnerData['activity']).slice(0, 60) : [];
  d.achievements = isObj(raw.achievements) ? Object.fromEntries(Object.entries(raw.achievements).filter(([, v]) => typeof v === 'string')) as Record<string, string> : {};
  d.challenges = isObj(raw.challenges) ? (raw.challenges as LearnerData['challenges']) : {};
  d.notes = Array.isArray(raw.notes) ? (raw.notes.filter(isObj) as unknown as LearnerData['notes']).slice(0, 200) : [];
  d.mocks = Array.isArray(raw.mocks) ? (raw.mocks.filter(isObj) as unknown as LearnerData['mocks']).slice(-100) : [];
  d.revisionSessions = Array.isArray(raw.revisionSessions) ? (raw.revisionSessions.filter(isObj) as unknown as LearnerData['revisionSessions']).slice(-300) : [];
  d.contentOverrides = isObj(raw.contentOverrides) ? (raw.contentOverrides as LearnerData['contentOverrides']) : {};
  d.schemaVersion = SCHEMA_VERSION;

  if (d.profile && d.profile.subjects.length === 0 && d.profile.mode === 'school') {
    // A school-mode profile with no valid subjects is treated as incomplete onboarding.
    // Keep the profile only if there is saved progress (so we never silently lose data).
    const hasProgress = Object.keys(d.courses).length > 0;
    if (!hasProgress) d.profile = null;
  }
  return d;
}

export async function loadData(kv: KVAdapter): Promise<{ data: LearnerData; found: boolean }> {
  try {
    const raw = await kv.get(DATA_KEY);
    if (raw === undefined) return { data: emptyData(), found: false };
    return { data: sanitiseData(raw), found: true };
  } catch {
    return { data: emptyData(), found: false };
  }
}

export async function saveData(kv: KVAdapter, data: LearnerData): Promise<void> {
  await kv.set(DATA_KEY, data);
}
