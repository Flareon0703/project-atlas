import { CONTENT_VERSION } from '../content/index';
import { SCHEMA_VERSION, type LearnerData } from '../state/types';
import { sanitiseData } from './repository';

export interface ExportBundle {
  app: 'project-atlas';
  kind: 'learner-data';
  schemaVersion: number;
  contentVersion: string;
  exportedAt: string;
  note: string;
  data: LearnerData;
}

/** Builds a portable, privacy-respecting export. Secrets (AI API keys) are never included. */
export function buildExport(data: LearnerData, now: Date = new Date()): ExportBundle {
  const copy: LearnerData = JSON.parse(JSON.stringify(data));
  if (copy.settings.ai.apiKey) copy.settings.ai.apiKey = undefined;
  copy.settings.adminHash = undefined;
  return {
    app: 'project-atlas',
    kind: 'learner-data',
    schemaVersion: SCHEMA_VERSION,
    contentVersion: CONTENT_VERSION,
    exportedAt: now.toISOString(),
    note: 'Project Atlas learner data export. Progress belongs to this file. Import it on any device from Profile → Import My Data.',
    data: copy,
  };
}

export function serialiseExport(data: LearnerData, now: Date = new Date()): string {
  return JSON.stringify(buildExport(data, now), null, 2);
}

export type ImportResult = { ok: true; data: LearnerData } | { ok: false; error: string };

/** Parse and validate an exported file. Never throws. */
export function parseImport(text: string): ImportResult {
  if (!text || !text.trim()) return { ok: false, error: 'The file is empty.' };
  if (text.length > 5_000_000) return { ok: false, error: 'That file is too large to be an Atlas export.' };
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: 'That file is not valid JSON. Choose an Atlas export file (.json).' };
  }
  if (typeof parsed !== 'object' || parsed === null) return { ok: false, error: 'That file does not contain Atlas learner data.' };
  const obj = parsed as Record<string, unknown>;
  let candidate: unknown;
  if (obj.app === 'project-atlas' && obj.kind === 'learner-data') {
    candidate = obj.data;
  } else if (obj.schemaVersion !== undefined && (obj.settings !== undefined || obj.courses !== undefined || obj.profile !== undefined)) {
    // A bare learner-data object (for example exported from a newer version of the transfer tool).
    candidate = obj;
  } else {
    return { ok: false, error: 'That JSON file is not an Atlas export.' };
  }
  if (typeof candidate !== 'object' || candidate === null) return { ok: false, error: 'The export file has no learner data inside it.' };
  const version = Number((candidate as Record<string, unknown>).schemaVersion ?? 1);
  if (!Number.isFinite(version) || version > SCHEMA_VERSION) {
    return { ok: false, error: 'This export was made by a newer version of Atlas and cannot be imported here.' };
  }
  const data = sanitiseData(candidate);
  return { ok: true, data };
}
