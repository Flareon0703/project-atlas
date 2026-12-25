import { describe, it, expect } from 'vitest';
import { buildExport, serialiseExport, parseImport } from './transfer';
import { emptyData, type LearnerData } from '../state/types';

function sampleData(): LearnerData {
  const d = emptyData();
  d.profile = {
    createdAt: '2026-12-01T09:00:00.000Z',
    mode: 'school',
    nation: 'england',
    stageId: 'eng-ks2',
    yearOptionId: 'eng-ks2-y4',
    yearLabel: 'Year 4',
    subjects: [{ courseId: 'eng-ks2-maths', subjectId: 'maths' }],
    goals: ['build-confidence'],
    dailyGoalMinutes: 15,
    displayName: 'Alex',
  };
  d.xp = 140;
  d.notes = [{ id: 'n1', title: 'Note', body: 'Body', updatedAt: '2026-12-02T09:00:00.000Z' }];
  d.settings.ai = { provider: 'openai-compatible', baseUrl: 'https://api.example.com/v1', apiKey: 'sk-secret-key', model: 'test-model' };
  d.settings.adminHash = 'abcdef0123456789';
  return d;
}

describe('buildExport', () => {
  it('never includes the AI API key or studio passphrase, and does not mutate the input', () => {
    const data = sampleData();
    const bundle = buildExport(data, new Date('2026-12-25T12:00:00.000Z'));
    expect(bundle.app).toBe('project-atlas');
    expect(bundle.kind).toBe('learner-data');
    expect(bundle.exportedAt).toBe('2026-12-25T12:00:00.000Z');
    expect(bundle.data.settings.ai.apiKey).toBeUndefined();
    expect(bundle.data.settings.adminHash).toBeUndefined();
    expect(bundle.data.settings.ai.provider).toBe('openai-compatible');
    expect(bundle.data.xp).toBe(140);
    // The original object is untouched.
    expect(data.settings.ai.apiKey).toBe('sk-secret-key');
    expect(data.settings.adminHash).toBe('abcdef0123456789');
  });

  it('serialises to valid JSON with no secret inside', () => {
    const text = serialiseExport(sampleData());
    expect(() => JSON.parse(text)).not.toThrow();
    expect(text).not.toContain('sk-secret-key');
    expect(text).not.toContain('abcdef0123456789');
  });
});

describe('parseImport', () => {
  it('round-trips an exported backup', () => {
    const text = serialiseExport(sampleData());
    const res = parseImport(text);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.xp).toBe(140);
      expect(res.data.profile?.nation).toBe('england');
      expect(res.data.profile?.displayName).toBe('Alex');
      expect(res.data.notes).toHaveLength(1);
      expect(res.data.settings.ai.provider).toBe('openai-compatible');
      expect(res.data.settings.ai.apiKey).toBeUndefined();
    }
  });

  it('accepts a bare learner-data object', () => {
    const bare = emptyData();
    bare.xp = 55;
    const res = parseImport(JSON.stringify(bare));
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.data.xp).toBe(55);
  });

  it('rejects empty, invalid and unrelated files with friendly errors', () => {
    const empty = parseImport('');
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.error.length).toBeGreaterThan(5);

    const bad = parseImport('{ not json');
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toMatch(/valid JSON/i);

    const unrelated = parseImport('{"hello":"world"}');
    expect(unrelated.ok).toBe(false);
    if (!unrelated.ok) expect(unrelated.error).toMatch(/not an Atlas export/i);

    const wrongKind = parseImport(JSON.stringify({ app: 'project-atlas', kind: 'content-pack', data: null }));
    expect(wrongKind.ok).toBe(false);
  });

  it('rejects files from a newer schema version', () => {
    const future = parseImport(JSON.stringify({ app: 'project-atlas', kind: 'learner-data', data: { schemaVersion: 99, settings: {} } }));
    expect(future.ok).toBe(false);
    if (!future.ok) expect(future.error).toMatch(/newer version/i);
  });

  it('sanitises missing or malformed fields instead of crashing', () => {
    const res = parseImport(JSON.stringify({ app: 'project-atlas', kind: 'learner-data', data: { schemaVersion: 1, xp: 'not a number', courses: null } }));
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(typeof res.data.xp).toBe('number');
      expect(res.data.courses).toEqual({});
      expect(res.data.schemaVersion).toBe(1);
    }
  });
});
