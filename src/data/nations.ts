import type { NationDef, NationId, BoardId, StageDef, YearOption } from '../curriculum/types';

const NC_SOURCE = {
  label: 'National Curriculum in England: framework for key stages 1 to 4 (gov.uk)',
  url: 'https://www.gov.uk/government/publications/national-curriculum-in-england-framework-for-key-stages-1-to-4',
};
const CFW_SOURCE = {
  label: 'Curriculum for Wales guidance (Hwb)',
  url: 'https://hwb.gov.wales/curriculum-for-wales',
};
const CFE_SOURCE = {
  label: 'Curriculum for Excellence (Education Scotland)',
  url: 'https://education.gov.scot/curriculum-for-excellence/',
};
const NI_SOURCE = {
  label: 'The Northern Ireland Curriculum (CCEA)',
  url: 'https://ccea.org.uk/curriculum/overview',
};

const engStages: StageDef[] = [
  { id: 'eng-ks1', nation: 'england', label: 'Key Stage 1', short: 'KS1', ages: '5–7', years: 'Years 1–2', description: 'The first years of primary school: building confidence in reading, writing and number.', qualifications: [], source: NC_SOURCE },
  { id: 'eng-ks2', nation: 'england', label: 'Key Stage 2', short: 'KS2', ages: '7–11', years: 'Years 3–6', description: 'The rest of primary school: deeper reading, reasoning and a first foreign language.', qualifications: [], source: NC_SOURCE },
  { id: 'eng-ks3', nation: 'england', label: 'Key Stage 3', short: 'KS3', ages: '11–14', years: 'Years 7–9', description: 'Lower secondary school: a broad foundation across all subjects.', qualifications: [], source: NC_SOURCE },
  { id: 'eng-ks4', nation: 'england', label: 'Key Stage 4', short: 'KS4', ages: '14–16', years: 'Years 10–11', description: 'GCSE study. Most learners take GCSEs in English, maths and science, plus other chosen subjects.', qualifications: ['gcse', 'igcse', 'btec'], source: NC_SOURCE },
  { id: 'eng-post16', nation: 'england', label: 'Post-16', short: 'Post-16', ages: '16–18', years: 'Years 12–13', description: 'Sixth form and college: A-Levels, AS-Levels, BTEC and T Levels.', qualifications: ['a-level', 'as', 'btec', 't-level'], source: NC_SOURCE },
];

const walesStages: StageDef[] = [
  { id: 'wales-ps1', nation: 'wales', label: 'Progression Step 1', short: 'PS1', ages: '3–5', years: 'Suggested: Nursery–Reception', description: 'Early learning and play through the six Areas of Learning and Experience.', progressionNote: 'Progression steps describe expectations at about ages 5, 8, 11, 14 and 16. Year links are a suggested pathway only. Schools design their own curriculum.', qualifications: [], source: CFW_SOURCE },
  { id: 'wales-ps2', nation: 'wales', label: 'Progression Step 2', short: 'PS2', ages: '5–8', years: 'Suggested: Years 1–3', description: 'Building core skills across the Areas of Learning and Experience.', progressionNote: 'Progression steps describe expectations at about ages 5, 8, 11, 14 and 16. Year links are a suggested pathway only.', qualifications: [], source: CFW_SOURCE },
  { id: 'wales-ps3', nation: 'wales', label: 'Progression Step 3', short: 'PS3', ages: '8–11', years: 'Suggested: Years 4–6', description: 'Widening knowledge and independence across the curriculum.', progressionNote: 'Progression steps describe expectations at about ages 5, 8, 11, 14 and 16. Year links are a suggested pathway only.', qualifications: [], source: CFW_SOURCE },
  { id: 'wales-ps4', nation: 'wales', label: 'Progression Step 4', short: 'PS4', ages: '11–14', years: 'Suggested: Years 7–9', description: 'Lower secondary: broad learning across all six Areas of Learning and Experience.', progressionNote: 'Progression steps describe expectations at about ages 5, 8, 11, 14 and 16. Year links are a suggested pathway only.', qualifications: [], source: CFW_SOURCE },
  { id: 'wales-ps5', nation: 'wales', label: 'Progression Step 5', short: 'PS5', ages: '14–16', years: 'Suggested: Years 10–11', description: 'GCSE study under the National 14–16 Qualifications.', progressionNote: 'Progression steps describe expectations at about ages 5, 8, 11, 14 and 16. Year links are a suggested pathway only.', qualifications: ['gcse'], source: CFW_SOURCE },
  { id: 'wales-post16', nation: 'wales', label: 'Post-16', short: 'Post-16', ages: '16–18', years: 'Years 12–13 (age 16–19)', description: 'A-Levels, AS-Levels and vocational qualifications after GCSE.', qualifications: ['a-level', 'as', 'btec'], source: { label: 'Qualifications Wales: post-16 qualifications', url: 'https://qualifications.wales/information-support/learners-parents-carers/qualifications/post-16-qualifications/as-a-levels' } },
];

const scotlandStages: StageDef[] = [
  { id: 'scotland-first', nation: 'scotland', label: 'First Level', short: 'First', ages: 'approx. 5–8', years: 'P2–P4', description: 'Broad general education in the early primary years. Learners progress at their own rate.', progressionNote: 'Curriculum for Excellence levels are not fixed to a single year. Early Level is outside the initial scope of Atlas.', qualifications: [], source: CFE_SOURCE },
  { id: 'scotland-second', nation: 'scotland', label: 'Second Level', short: 'Second', ages: 'approx. 8–11', years: 'P5–P7', description: 'Broad general education in upper primary, building skills across the curriculum.', progressionNote: 'Learners progress at their own rate through the levels.', qualifications: [], source: CFE_SOURCE },
  { id: 'scotland-third', nation: 'scotland', label: 'Third Level', short: 'Third', ages: 'approx. 11–14', years: 'S1–S3 (Broad General Education)', description: 'Lower secondary broad general education. Third and Fourth Level experiences run across S1–S3.', progressionNote: 'Third Level is not tied to one year. Learners work through experiences and outcomes at their own pace.', qualifications: [], source: CFE_SOURCE },
  { id: 'scotland-fourth', nation: 'scotland', label: 'Fourth Level', short: 'Fourth', ages: 'approx. 12–15', years: 'S1–S3 (Broad General Education)', description: 'The final level of broad general education, preparing for the Senior Phase.', progressionNote: 'Fourth Level is not tied to one year. Some learners reach it earlier or later than others.', qualifications: [], source: CFE_SOURCE },
  { id: 'scotland-senior', nation: 'scotland', label: 'Senior Phase', short: 'Senior', ages: 'approx. 15–18', years: 'S4–S6', description: 'National 4 and National 5 (often S4), Higher (often S5) and Advanced Higher (often S6), plus other awards.', progressionNote: 'Qualifications can be taken in different years to suit each learner. Atlas shows the usual year as a guide only.', qualifications: ['national-4', 'national-5', 'higher', 'advanced-higher'], source: { label: 'Senior Phase (Education Scotland)', url: 'https://education.gov.scot/curriculum-for-excellence/about-curriculum-for-excellence/curriculum-stages/senior-phase-and-beyond/senior-phase/' } },
];

const niStages: StageDef[] = [
  { id: 'ni-ks1', nation: 'ni', label: 'Key Stage 1', short: 'KS1', ages: '6–8', years: 'Primary P3–P4', description: 'The first key stage after the Foundation Stage: reading, number and the world around us.', qualifications: [], source: NI_SOURCE },
  { id: 'ni-ks2', nation: 'ni', label: 'Key Stage 2', short: 'KS2', ages: '8–11', years: 'Primary P5–P7', description: 'Upper primary: deeper skills across the Areas of Learning.', qualifications: [], source: NI_SOURCE },
  { id: 'ni-ks3', nation: 'ni', label: 'Key Stage 3', short: 'KS3', ages: '11–14', years: 'Years 8–10', description: 'Post-primary lower school: a broad curriculum across the Areas of Learning.', qualifications: [], source: NI_SOURCE },
  { id: 'ni-ks4', nation: 'ni', label: 'Key Stage 4', short: 'KS4', ages: '14–16', years: 'Years 11–12', description: 'GCSE study. CCEA is the local board; AQA, OCR, Pearson Edexcel and WJEC/Eduqas also offer GCSEs in Northern Ireland.', qualifications: ['gcse', 'btec'], source: NI_SOURCE },
  { id: 'ni-post16', nation: 'ni', label: 'Post-16', short: 'Post-16', ages: '16–18', years: 'Years 13–14', description: 'Sixth form and college: AS-Levels, A-Levels and vocational qualifications.', qualifications: ['a-level', 'as', 'btec'], source: { label: 'CCEA: GCE qualifications', url: 'https://ccea.org.uk/regulation/qualifications-regulation/information-gce-and-gcse/gce' } },
];

const engYears: YearOption[] = [
  ...['1', '2'].map((y) => ({ id: `y${y}`, label: `Year ${y}`, stageId: 'eng-ks1' })),
  ...['3', '4', '5', '6'].map((y) => ({ id: `y${y}`, label: `Year ${y}`, stageId: 'eng-ks2' })),
  ...['7', '8', '9'].map((y) => ({ id: `y${y}`, label: `Year ${y}`, stageId: 'eng-ks3' })),
  ...['10', '11'].map((y) => ({ id: `y${y}`, label: `Year ${y}`, stageId: 'eng-ks4', qualification: 'gcse' as const })),
  ...['12', '13'].map((y) => ({ id: `y${y}`, label: `Year ${y}`, stageId: 'eng-post16', qualification: 'a-level' as const })),
];

const walesYears: YearOption[] = [
  { id: 'ps1', label: 'Progression Step 1', hint: 'Age 5 · suggested Nursery–Reception', stageId: 'wales-ps1' },
  { id: 'ps2', label: 'Progression Step 2', hint: 'Age 8 · suggested Years 1–3', stageId: 'wales-ps2' },
  { id: 'ps3', label: 'Progression Step 3', hint: 'Age 11 · suggested Years 4–6', stageId: 'wales-ps3' },
  { id: 'ps4', label: 'Progression Step 4', hint: 'Age 14 · suggested Years 7–9', stageId: 'wales-ps4' },
  { id: 'ps5', label: 'Progression Step 5', hint: 'Age 16 · suggested Years 10–11', stageId: 'wales-ps5', qualification: 'gcse' },
  { id: 'wales-post16', label: 'Post-16', hint: 'Years 12–13 · A-Levels and more', stageId: 'wales-post16', qualification: 'a-level' },
];

const scotlandYears: YearOption[] = [
  { id: 'first', label: 'First Level', hint: 'P2–P4', stageId: 'scotland-first' },
  { id: 'second', label: 'Second Level', hint: 'P5–P7', stageId: 'scotland-second' },
  { id: 'third', label: 'Third Level', hint: 'S1–S3 · Broad General Education', stageId: 'scotland-third' },
  { id: 'fourth', label: 'Fourth Level', hint: 'S1–S3 · Broad General Education', stageId: 'scotland-fourth' },
  { id: 'n4', label: 'National 4', hint: 'Senior Phase · usually S4', stageId: 'scotland-senior', qualification: 'national-4' },
  { id: 'n5', label: 'National 5', hint: 'Senior Phase · usually S4', stageId: 'scotland-senior', qualification: 'national-5' },
  { id: 'higher', label: 'Higher', hint: 'Senior Phase · usually S5', stageId: 'scotland-senior', qualification: 'higher' },
  { id: 'ah', label: 'Advanced Higher', hint: 'Senior Phase · usually S6', stageId: 'scotland-senior', qualification: 'advanced-higher' },
];

const niYears: YearOption[] = [
  { id: 'p3', label: 'Primary 3', hint: 'Key Stage 1', stageId: 'ni-ks1' },
  { id: 'p4', label: 'Primary 4', hint: 'Key Stage 1', stageId: 'ni-ks1' },
  { id: 'p5', label: 'Primary 5', hint: 'Key Stage 2', stageId: 'ni-ks2' },
  { id: 'p6', label: 'Primary 6', hint: 'Key Stage 2', stageId: 'ni-ks2' },
  { id: 'p7', label: 'Primary 7', hint: 'Key Stage 2', stageId: 'ni-ks2' },
  { id: 'ni-y8', label: 'Year 8', hint: 'Key Stage 3', stageId: 'ni-ks3' },
  { id: 'ni-y9', label: 'Year 9', hint: 'Key Stage 3', stageId: 'ni-ks3' },
  { id: 'ni-y10', label: 'Year 10', hint: 'Key Stage 3', stageId: 'ni-ks3' },
  { id: 'y11', label: 'Year 11', hint: 'Key Stage 4 · GCSE', stageId: 'ni-ks4', qualification: 'gcse' },
  { id: 'y12', label: 'Year 12', hint: 'Key Stage 4 · GCSE', stageId: 'ni-ks4', qualification: 'gcse' },
  { id: 'ni-y13', label: 'Year 13', hint: 'Post-16 · A-Level', stageId: 'ni-post16', qualification: 'a-level' },
  { id: 'ni-y14', label: 'Year 14', hint: 'Post-16 · A-Level', stageId: 'ni-post16', qualification: 'a-level' },
];

export const NATIONS: NationDef[] = [
  {
    id: 'england',
    name: 'England',
    system: 'National Curriculum and GCSEs',
    tagline: 'The most common system, with GCSEs and A-Levels.',
    description: 'Key Stages 1 to 4 follow the National Curriculum. At Key Stage 4 learners usually take GCSEs, then A-Levels, BTECs or T Levels in Years 12–13.',
    image: 'assets/nation-england.jpg',
    stages: engStages,
    yearOptions: engYears,
    boards: ['aqa', 'edexcel', 'ocr', 'wjec', 'eduqas', 'cambridge'],
    notes: [
      'The 2014 National Curriculum is still the statutory framework. A draft new curriculum was published for consultation in November 2026, with first teaching planned for 2028; Atlas tracks this and will mark affected lessons as needing updates.',
      'GCSE reform in England introduced new French and Spanish specifications from September 2024 (first exams 2026). Atlas lists the current codes.',
    ],
  },
  {
    id: 'wales',
    name: 'Wales',
    system: 'Curriculum for Wales and made-for-Wales GCSEs',
    tagline: 'With GCSEs, A-Levels and more.',
    description: 'Curriculum for Wales is organised into six Areas of Learning and Experience (AOLEs) and five Progression Steps. GCSEs are being replaced by made-for-Wales National 14–16 Qualifications.',
    image: 'assets/nation-wales.jpg',
    stages: walesStages,
    yearOptions: walesYears,
    boards: ['wjec', 'eduqas', 'aqa', 'edexcel', 'ocr'],
    notes: [
      'Progression steps are not a rigid year-by-year syllabus. They broadly describe expectations at ages 5, 8, 11, 14 and 16, and schools design their own year pathways.',
      'Made-for-Wales GCSEs are being introduced in waves (first awards from 2027). Current WJEC codes are tracked in each specification record.',
    ],
  },
  {
    id: 'scotland',
    name: 'Scotland',
    system: 'Curriculum for Excellence and the Senior Phase',
    tagline: 'With National 5, Highers and Advanced Highers.',
    description: 'Broad General Education runs from the First to Fourth Levels, with learners progressing at their own rate. The Senior Phase offers National 4, National 5, Higher and Advanced Higher qualifications.',
    image: 'assets/nation-scotland.jpg',
    stages: scotlandStages,
    yearOptions: scotlandYears,
    boards: ['sqa'],
    notes: [
      'Early Level is outside the initial scope of Atlas.',
      'Course specifications are published by Qualifications Scotland (the successor body to SQA). Course codes use the SQA numbering (for example C847 75 is National 5 Mathematics).',
      'Levels are not fixed to one year. National 5 is usually taken in S4, Higher in S5 and Advanced Higher in S6, but learners can take them in other years.',
    ],
  },
  {
    id: 'ni',
    name: 'Northern Ireland',
    system: 'The Northern Ireland Curriculum and GCSEs',
    tagline: 'With GCSEs, A-Levels and more.',
    description: 'After the Foundation Stage, learners move through Key Stages 1 to 4 (Primary P3–P7 and Years 8–12). GCSEs are followed by A-Levels, AS-Levels or vocational qualifications in Years 13–14.',
    image: 'assets/nation-ni.jpg',
    stages: niStages,
    yearOptions: niYears,
    boards: ['ccea', 'aqa', 'edexcel', 'ocr', 'wjec', 'eduqas'],
    notes: [
      'Foundation Stage (P1–P2) is outside the initial scope of Atlas.',
      'CCEA is the local awarding body and regulator. GCSEs and A-Levels from AQA, OCR, Pearson Edexcel and WJEC/Eduqas are also available in Northern Ireland.',
      'CCEA GCSEs use A*–G grades (with a C* grade); other boards use 9–1.',
    ],
  },
];

export const NATION_MAP: Record<NationId, NationDef> = Object.fromEntries(NATIONS.map((n) => [n.id, n])) as Record<NationId, NationDef>;

export function getNation(id: NationId): NationDef {
  return NATION_MAP[id] || NATION_MAP.england;
}

export function getStage(stageId: string | undefined): StageDef | undefined {
  if (!stageId) return undefined;
  for (const n of NATIONS) {
    const s = n.stages.find((x) => x.id === stageId);
    if (s) return s;
  }
  return undefined;
}

export function getYearOption(optionId: string | undefined): YearOption | undefined {
  if (!optionId) return undefined;
  for (const n of NATIONS) {
    const y = n.yearOptions.find((x) => x.id === optionId);
    if (y) return y;
  }
  return undefined;
}

export const BOARD_NAMES: Record<BoardId, { name: string; full: string }> = {
  aqa: { name: 'AQA', full: 'Assessment and Qualifications Alliance' },
  edexcel: { name: 'Pearson Edexcel', full: 'Pearson Edexcel' },
  ocr: { name: 'OCR', full: 'OCR (Cambridge OCR)' },
  wjec: { name: 'WJEC', full: 'Welsh Joint Education Committee' },
  eduqas: { name: 'Eduqas', full: 'Eduqas (WJEC)' },
  ccea: { name: 'CCEA', full: 'Council for the Curriculum, Examinations and Assessment' },
  sqa: { name: 'SQA', full: 'Qualifications Scotland (SQA)' },
  cambridge: { name: 'Cambridge International', full: 'Cambridge Assessment International Education' },
};
