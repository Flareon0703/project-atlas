/**
 * Core curriculum types for Project Atlas.
 * A curriculum record always knows its nation, stage, subject, and (where relevant)
 * qualification, awarding organisation and specification version.
 */

export type NationId = 'england' | 'wales' | 'scotland' | 'ni';

export type BoardId = 'aqa' | 'edexcel' | 'ocr' | 'wjec' | 'eduqas' | 'ccea' | 'sqa' | 'cambridge';

export type QualificationId =
  | 'gcse'
  | 'igcse'
  | 'as'
  | 'a-level'
  | 'btec'
  | 't-level'
  | 'national-4'
  | 'national-5'
  | 'higher'
  | 'advanced-higher';

/** Content verification workflow statuses used by the Content Studio and coverage tracker. */
export type VerificationStatus =
  | 'not-researched'
  | 'researching'
  | 'mapped'
  | 'in-development'
  | 'awaiting-review'
  | 'verified'
  | 'published'
  | 'needs-updating';

export const STATUS_ORDER: VerificationStatus[] = [
  'not-researched',
  'researching',
  'mapped',
  'in-development',
  'awaiting-review',
  'verified',
  'published',
  'needs-updating',
];

export const STATUS_LABEL: Record<VerificationStatus, string> = {
  'not-researched': 'Not researched',
  researching: 'Researching',
  mapped: 'Curriculum mapped',
  'in-development': 'In development',
  'awaiting-review': 'Awaiting review',
  verified: 'Verified',
  published: 'Published',
  'needs-updating': 'Needs updating',
};

/** Statuses whose lessons learners may open. */
export const LEARNABLE_STATUSES: VerificationStatus[] = ['published', 'verified'];

export interface StageDef {
  id: string;
  nation: NationId;
  label: string;
  short: string;
  ages: string;
  years: string;
  description: string;
  /** True when the stage is a set of national progression descriptors, not statutory year objectives. */
  progressionNote?: string;
  qualifications: QualificationId[];
  source: { label: string; url: string };
}

export interface YearOption {
  id: string;
  label: string;
  stageId: string;
  hint?: string;
  qualification?: QualificationId;
}

export interface NationDef {
  id: NationId;
  name: string;
  system: string;
  tagline: string;
  description: string;
  image: string;
  stages: StageDef[];
  yearOptions: YearOption[];
  boards: BoardId[];
  notes: string[];
}

export interface TutorVoice {
  pitch: number;
  rate: number;
  lang: string;
  /** Names of common browser voices to prefer, best first. A gender word is a final hint. */
  hints: string[];
  description: string;
  greeting: string;
}

export interface TutorDef {
  id: string;
  name: string;
  species: string;
  role: string;
  subjectIds: string[];
  subjectLabel: string;
  tagline: string;
  personality: string[];
  bio: string;
  funFact: string;
  color: string;
  colorSoft: string;
  colorDark: string;
  outfit: 'hoodie' | 'coat' | 'cardigan' | 'waistcoat' | 'suit' | 'overalls';
  voice: TutorVoice;
}

export interface SubjectDef {
  id: string;
  name: string;
  short: string;
  tutorId: string;
  color: string;
  soft: string;
  icon: string;
  description: string;
}

export interface SpecDef {
  id: string;
  board: BoardId;
  qualification: QualificationId;
  subjectId: string;
  courseId: string;
  code: string;
  title: string;
  version: string;
  assessment?: string;
  status: VerificationStatus;
  lastReviewed?: string;
  source: string;
  notes?: string;
}

export const QUALIFICATION_LABEL: Record<QualificationId, string> = {
  gcse: 'GCSE',
  igcse: 'IGCSE',
  as: 'AS-Level',
  'a-level': 'A-Level',
  btec: 'BTEC',
  't-level': 'T Level',
  'national-4': 'National 4',
  'national-5': 'National 5',
  higher: 'Higher',
  'advanced-higher': 'Advanced Higher',
};

/** Short label that is safe to show on a course card. */
export function qualificationLabel(q: QualificationId, nation?: NationId): string {
  if (nation === 'wales' && q === 'gcse') return 'GCSE (Wales)';
  if (nation === 'ni' && q === 'gcse') return 'GCSE';
  return QUALIFICATION_LABEL[q];
}
