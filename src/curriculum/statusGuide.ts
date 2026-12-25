import type { VerificationStatus } from './types';

/** Human explanation of every content verification status, shared by Studio and About. */
export const LEAD_META: Record<VerificationStatus, { meaning: string; learnable: boolean }> = {
  'not-researched': { meaning: 'Source documents have not been examined yet. Nothing is claimed about coverage.', learnable: false },
  researching: { meaning: 'A researcher is reading the official curriculum or specification.', learnable: false },
  mapped: { meaning: 'Curriculum requirements (strands, topics, objectives, sources) are recorded. Lessons are not written yet.', learnable: false },
  'in-development': { meaning: 'Lessons, questions and mark schemes are being written.', learnable: false },
  'awaiting-review': { meaning: 'Content is written and waiting for an independent reviewer to check accuracy, curriculum match and accessibility.', learnable: false },
  verified: { meaning: 'Checked by a reviewer against official sources. May be shown to learners.', learnable: true },
  published: { meaning: 'Reviewed and released as a complete lesson in the learning path.', learnable: true },
  'needs-updating': { meaning: 'A curriculum or specification change affects this content. It is hidden from learners until revised.', learnable: false },
};
