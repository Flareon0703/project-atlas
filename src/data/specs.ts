import type { BoardId, QualificationId, SpecDef, VerificationStatus } from '../curriculum/types';
import { REVIEW_DATE } from '../content/types';

/**
 * Awarding-organisation specifications.
 *
 * Codes were checked against awarding-body and government sources in December 2026
 * (see docs/CURRICULUM_COVERAGE.md for the source list). Specification versions change:
 * each record carries a version note and a review date so that affected lessons can be found.
 * `status` reflects the workflow in the Content Studio: 'verified' means the code/title was
 * checked against the awarding body; 'mapped' means the specification is mapped at a summary level.
 */
type SpecInput = [
  id: string,
  board: BoardId,
  qualification: QualificationId,
  subjectId: string,
  courseId: string,
  code: string,
  title: string,
  version: string,
  assessment: string,
  status: VerificationStatus,
  source: string,
  notes?: string,
];

const AQA = 'https://www.aqa.org.uk/qualifications';
const EDEXCEL = 'https://qualifications.pearson.com/';
const OCR = 'https://www.ocr.org.uk/qualifications/';
const WJEC = 'https://www.wjec.co.uk/qualifications/';
const EDUQAS = 'https://www.eduqas.co.uk/qualifications/';
const CCEA = 'https://ccea.org.uk/qualifications';
const SQA = 'https://www.sqa.org.uk/sqa/';
const CAM = 'https://www.cambridgeinternational.org/';

const ROWS: SpecInput[] = [
  /* ------------------------------ GCSE England ------------------------------ */
  ['aqa-gcse-maths', 'aqa', 'gcse', 'maths', 'eng-ks4-maths', '8300', 'GCSE Mathematics', 'Current for 2026–27 (8300)', '3 papers · 1h30 each · 80 marks each · Foundation and Higher tiers', 'verified', AQA],
  ['edexcel-gcse-maths', 'edexcel', 'gcse', 'maths', 'eng-ks4-maths', '1MA1', 'GCSE Mathematics', 'Current (1MA1)', '3 papers · 1h30 each · 80 marks each · Foundation and Higher tiers', 'verified', EDEXCEL],
  ['ocr-gcse-maths', 'ocr', 'gcse', 'maths', 'eng-ks4-maths', 'J560', 'GCSE (9–1) Mathematics', 'Current (J560)', '3 papers · 1h30 each · 100 marks each · Foundation and Higher tiers', 'mapped', OCR],
  ['eduqas-gcse-maths', 'eduqas', 'gcse', 'maths', 'eng-ks4-maths', 'C300QS', 'WJEC Eduqas GCSE (9–1) Mathematics', 'Current (C300QS)', '3 papers · Foundation and Higher tiers', 'verified', EDUQAS],
  ['edexcel-igcse-maths', 'edexcel', 'igcse', 'maths', 'eng-ks4-maths', '4MA1', 'Pearson Edexcel International GCSE Mathematics A', 'Current (4MA1)', '2 papers · Foundation or Higher tier', 'verified', EDEXCEL],
  ['cambridge-igcse-maths', 'cambridge', 'igcse', 'maths', 'eng-ks4-maths', '0580', 'Cambridge IGCSE Mathematics', 'Syllabus 2025–2027 (0580)', '2 papers · Core or Extended', 'verified', CAM],
  ['aqa-gcse-biology', 'aqa', 'gcse', 'biology', 'eng-ks4-biology', '8461', 'GCSE Biology', 'Current for 2026–27 (8461)', '2 papers · 1h45 each · 100 marks each · Foundation and Higher tiers', 'verified', AQA],
  ['edexcel-gcse-biology', 'edexcel', 'gcse', 'biology', 'eng-ks4-biology', '1BI0', 'GCSE (9–1) Biology', 'Current (1BI0)', '2 papers · 1h45 each · 100 marks each · Foundation and Higher tiers', 'verified', EDEXCEL],
  ['ocr-gcse-biology', 'ocr', 'gcse', 'biology', 'eng-ks4-biology', 'J247', 'GCSE (9–1) Biology A (Gateway Science)', 'Current (J247)', '2 papers · 1h45 each · Foundation and Higher tiers', 'mapped', OCR],
  ['aqa-gcse-chemistry', 'aqa', 'gcse', 'chemistry', 'eng-ks4-chemistry', '8462', 'GCSE Chemistry', 'Current for 2026–27 (8462)', '2 papers · 1h45 each · 100 marks each · Foundation and Higher tiers', 'verified', AQA],
  ['edexcel-gcse-chemistry', 'edexcel', 'gcse', 'chemistry', 'eng-ks4-chemistry', '1CH0', 'GCSE (9–1) Chemistry', 'Current (1CH0)', '2 papers · 1h45 each · 100 marks each · Foundation and Higher tiers', 'verified', EDEXCEL],
  ['ocr-gcse-chemistry', 'ocr', 'gcse', 'chemistry', 'eng-ks4-chemistry', 'J248', 'GCSE (9–1) Chemistry A (Gateway Science)', 'Current (J248)', '2 papers · 1h45 each · Foundation and Higher tiers', 'mapped', OCR],
  ['aqa-gcse-physics', 'aqa', 'gcse', 'physics', 'eng-ks4-physics', '8463', 'GCSE Physics', 'Current for 2026–27 (8463)', '2 papers · 1h45 each · 100 marks each · Foundation and Higher tiers', 'verified', AQA],
  ['edexcel-gcse-physics', 'edexcel', 'gcse', 'physics', 'eng-ks4-physics', '1PH0', 'GCSE (9–1) Physics', 'Current (1PH0)', '2 papers · 1h45 each · 100 marks each · Foundation and Higher tiers', 'verified', EDEXCEL],
  ['ocr-gcse-physics', 'ocr', 'gcse', 'physics', 'eng-ks4-physics', 'J249', 'GCSE (9–1) Physics A (Gateway Science)', 'Current (J249)', '2 papers · 1h45 each · Foundation and Higher tiers', 'mapped', OCR],
  ['aqa-gcse-combined-science', 'aqa', 'gcse', 'science', 'eng-ks4-science', '8464', 'GCSE Combined Science: Trilogy', 'Current for 2026–27 (8464)', '6 papers · 1h15 each · 70 marks each · Foundation and Higher tiers', 'verified', AQA],
  ['edexcel-gcse-combined-science', 'edexcel', 'gcse', 'science', 'eng-ks4-science', '1SC0', 'GCSE (9–1) Combined Science', 'Current (1SC0)', '6 papers · Foundation and Higher tiers', 'verified', EDEXCEL],
  ['aqa-gcse-english-language', 'aqa', 'gcse', 'english', 'eng-ks4-english', '8700', 'GCSE English Language', 'Current for 2026–27 (8700)', '2 written papers plus a spoken language endorsement', 'verified', AQA],
  ['edexcel-gcse-english-language', 'edexcel', 'gcse', 'english', 'eng-ks4-english', '1EN0', 'GCSE (9–1) English Language', 'Current (1EN0)', '2 written papers plus a spoken language endorsement', 'verified', EDEXCEL],
  ['ocr-gcse-english-language', 'ocr', 'gcse', 'english', 'eng-ks4-english', 'J351', 'GCSE (9–1) English Language', 'Current (J351)', '2 written papers plus a spoken language endorsement', 'mapped', OCR],
  ['aqa-gcse-english-literature', 'aqa', 'gcse', 'english-literature', 'eng-ks4-english-literature', '8702', 'GCSE English Literature', 'Current for 2026–27 (8702)', '2 written papers (closed book)', 'verified', AQA],
  ['edexcel-gcse-english-literature', 'edexcel', 'gcse', 'english-literature', 'eng-ks4-english-literature', '1ET0', 'GCSE (9–1) English Literature', 'Current (1ET0)', '2 written papers (closed book)', 'verified', EDEXCEL],
  ['ocr-gcse-english-literature', 'ocr', 'gcse', 'english-literature', 'eng-ks4-english-literature', 'J352', 'GCSE (9–1) English Literature', 'Current (J352)', '2 written papers (closed book)', 'mapped', OCR],
  ['aqa-gcse-history', 'aqa', 'gcse', 'history', 'eng-ks4-history', '8145', 'GCSE History', 'Current for 2026–27 (8145)', '2 papers · 2h each · 84 marks each', 'verified', AQA, 'Paper 2 includes the British depth study Norman England c1066–c1100.'],
  ['edexcel-gcse-history', 'edexcel', 'gcse', 'history', 'eng-ks4-history', '1HI0', 'GCSE (9–1) History', 'Current (1HI0)', '3 papers · 1h15 to 1h45 each', 'verified', EDEXCEL, 'Paper 2 includes Anglo-Saxon and Norman England, c1060–88.'],
  ['ocr-gcse-history', 'ocr', 'gcse', 'history', 'eng-ks4-history', 'J411', 'GCSE (9–1) History B (Schools History Project)', 'Current (J411)', '3 papers · 1h45 each', 'mapped', OCR, 'The Norman Conquest 1066–1087 is a British depth study option.'],
  ['aqa-gcse-geography', 'aqa', 'gcse', 'geography', 'eng-ks4-geography', '8035', 'GCSE Geography', 'Current for 2026–27 (8035)', '3 papers: Physical (1h30), Human (1h30) and Geographical applications (1h15)', 'verified', AQA],
  ['edexcel-gcse-geography', 'edexcel', 'gcse', 'geography', 'eng-ks4-geography', '1GA0', 'GCSE (9–1) Geography A', 'Current (1GA0)', '3 papers: Physical, Human and Geographical investigations', 'verified', EDEXCEL],
  ['ocr-gcse-geography', 'ocr', 'gcse', 'geography', 'eng-ks4-geography', 'J384', 'GCSE (9–1) Geography B (Geography for Enquiring Minds)', 'Current (J384)', '3 papers · 1h15 to 1h30 each', 'mapped', OCR],
  ['aqa-gcse-computing', 'aqa', 'gcse', 'computing', 'eng-ks4-computing', '8525', 'GCSE Computer Science', 'Current for 2026–27 (8525)', '2 papers · 2h each · 90 marks each · Python used in exams', 'verified', AQA],
  ['edexcel-gcse-computing', 'edexcel', 'gcse', 'computing', 'eng-ks4-computing', '1CP2', 'GCSE (9–1) Computer Science', 'Current (1CP2)', '2 papers: Principles of Computer Science and Application of Computational Thinking', 'mapped', EDEXCEL],
  ['ocr-gcse-computing', 'ocr', 'gcse', 'computing', 'eng-ks4-computing', 'J277', 'GCSE (9–1) Computer Science', 'Specification v3.1 (May 2026); first assessment 2022', '2 papers · 1h30 each · 80 marks each: Computer systems; Computational thinking, algorithms and programming', 'verified', OCR, 'Current in 2026; a new GCSE Computing is proposed for first teaching September 2029.'],
  ['aqa-gcse-spanish', 'aqa', 'gcse', 'spanish', 'eng-ks4-spanish', '8692', 'GCSE Spanish', '2024 specification (first exams 2026)', '4 papers: listening, speaking, reading and writing · Foundation and Higher tiers · 25% each', 'verified', AQA, 'Replaces the retired 8698 specification.'],
  ['edexcel-gcse-spanish', 'edexcel', 'gcse', 'spanish', 'eng-ks4-spanish', '1SP1', 'GCSE (9–1) Spanish', '2024 specification (first exams 2026)', '4 papers: listening, speaking, reading and writing · Foundation and Higher tiers · 25% each', 'verified', EDEXCEL, 'Replaces the retired 1SP0 specification.'],
  ['aqa-gcse-french', 'aqa', 'gcse', 'french', 'eng-ks4-french', '8652', 'GCSE French', '2024 specification (first exams 2026)', '4 papers: listening, speaking, reading and writing · Foundation and Higher tiers · 25% each', 'verified', AQA, 'Replaces the retired 8658 specification.'],
  ['edexcel-gcse-french', 'edexcel', 'gcse', 'french', 'eng-ks4-french', '1FR1', 'GCSE (9–1) French', '2024 specification (first exams 2026)', '4 papers: listening, speaking, reading and writing · Foundation and Higher tiers · 25% each', 'verified', EDEXCEL, 'Replaces the retired 1FR0 specification.'],
  ['aqa-gcse-business', 'aqa', 'gcse', 'business', 'eng-ks4-business', '8132', 'GCSE Business', 'Current for 2026–27 (8132)', '2 papers · 1h45 each · 80 marks each', 'verified', AQA],
  ['edexcel-gcse-business', 'edexcel', 'gcse', 'business', 'eng-ks4-business', '1BS0', 'GCSE (9–1) Business', 'Current (1BS0)', '2 papers · 1h45 each · 90 marks each', 'verified', EDEXCEL],
  ['aqa-gcse-economics', 'aqa', 'gcse', 'economics', 'eng-ks4-economics', '8136', 'GCSE Economics', 'Current for 2026–27 (8136)', '2 papers · 1h45 each · 80 marks each', 'verified', AQA],
  ['aqa-gcse-psychology', 'aqa', 'gcse', 'psychology', 'eng-ks4-psychology', '8182', 'GCSE Psychology', 'Current for 2026–27 (8182)', '2 papers · 1h45 each · 100 marks each', 'verified', AQA],
  ['edexcel-gcse-psychology', 'edexcel', 'gcse', 'psychology', 'eng-ks4-psychology', '1PS0', 'GCSE (9–1) Psychology', 'Current (1PS0)', '2 papers · 1h45 each', 'mapped', EDEXCEL],
  ['aqa-gcse-sociology', 'aqa', 'gcse', 'sociology', 'eng-ks4-sociology', '8192', 'GCSE Sociology', 'Current for 2026–27 (8192)', '2 papers · 1h45 each · 100 marks each', 'verified', AQA],
  ['aqa-gcse-pe', 'aqa', 'gcse', 'pe', 'eng-ks4-pe', '8582', 'GCSE Physical Education', 'Current for 2026–27 (8582)', '2 written papers (1h15 each, 78 marks each) plus non-exam assessment (60%)', 'verified', AQA],
  ['ocr-gcse-pe', 'ocr', 'gcse', 'pe', 'eng-ks4-pe', 'J587', 'GCSE (9–1) Physical Education', 'Current (J587)', '2 written papers plus non-exam assessment', 'mapped', OCR],
  ['aqa-gcse-dt', 'aqa', 'gcse', 'dt', 'eng-ks4-dt', '8552', 'GCSE Design and Technology', 'Current for 2026–27 (8552)', '1 written paper (2h, 100 marks) plus non-exam assessment (50%)', 'verified', AQA],
  ['aqa-gcse-art', 'aqa', 'gcse', 'art', 'eng-ks4-art', '8201', 'GCSE Art and Design (Art, Craft and Design)', 'Current for 2026–27 (8201)', 'Portfolio (60%) and externally set assignment (40%)', 'verified', AQA],
  ['aqa-gcse-music', 'aqa', 'gcse', 'music', 'eng-ks4-music', '8271', 'GCSE Music', 'Current for 2026–27 (8271)', 'Understanding music (40%) plus performing and composing (60%)', 'verified', AQA],
  ['aqa-gcse-drama', 'aqa', 'gcse', 'drama', 'eng-ks4-drama', '8261', 'GCSE Drama', 'Current for 2026–27 (8261)', 'Understanding drama (40%) plus devising and texts in practice (60%)', 'verified', AQA],
  ['eduqas-gcse-media', 'eduqas', 'gcse', 'media', 'eng-ks4-media', 'C680QS', 'WJEC Eduqas GCSE (9–1) Media Studies', 'Current (C680QS)', '2 written papers plus non-exam media production', 'verified', EDUQAS],
  ['aqa-gcse-media', 'aqa', 'gcse', 'media', 'eng-ks4-media', '8572', 'GCSE Media Studies', 'Current for 2026–27 (8572)', '2 written papers plus non-exam assessment', 'mapped', AQA],
  ['aqa-gcse-citizenship', 'aqa', 'gcse', 'citizenship', 'eng-ks4-citizenship', '8100', 'GCSE Citizenship Studies', 'Current for 2026–27 (8100)', '2 written papers plus citizenship action (25%)', 'verified', AQA],
  ['aqa-gcse-re', 'aqa', 'gcse', 're', 'eng-ks4-re', '8062', 'GCSE Religious Studies A', 'Current for 2026–27 (8062)', '2 written papers · 1h45 each · 96 marks each', 'verified', AQA],

  /* ------------------------------ A-level & AS (England, NI, Wales) ------------------------------ */
  ['aqa-a-level-maths', 'aqa', 'a-level', 'maths', 'eng-post16-maths', '7357', 'A-level Mathematics', 'Current for 2026–27 (7357)', '3 papers · 2h each · 100 marks each · linear', 'verified', AQA],
  ['edexcel-a-level-maths', 'edexcel', 'a-level', 'maths', 'eng-post16-maths', '9MA0', 'A-level Mathematics', 'Current (9MA0)', '3 papers · 2h each · 100 marks each · linear', 'verified', EDEXCEL],
  ['aqa-as-maths', 'aqa', 'as', 'maths', 'eng-post16-maths', '7356', 'AS Mathematics', 'Current for 2026–27 (7356)', '2 papers · 1h30 each · 80 marks each', 'verified', AQA],
  ['edexcel-as-maths', 'edexcel', 'as', 'maths', 'eng-post16-maths', '8MA0', 'AS Mathematics', 'Current (8MA0)', '2 papers · 1h30 each', 'verified', EDEXCEL],
  ['aqa-a-level-biology', 'aqa', 'a-level', 'biology', 'eng-post16-biology', '7402', 'A-level Biology', 'Current for 2026–27 (7402)', '3 papers · 2h each · includes essay questions · linear', 'verified', AQA],
  ['aqa-as-biology', 'aqa', 'as', 'biology', 'eng-post16-biology', '7401', 'AS Biology', 'Current for 2026–27 (7401)', '2 papers · 1h30 each', 'verified', AQA],
  ['aqa-a-level-chemistry', 'aqa', 'a-level', 'chemistry', 'eng-post16-chemistry', '7405', 'A-level Chemistry', 'Current for 2026–27 (7405)', '3 papers · 2h each · linear', 'verified', AQA],
  ['aqa-as-chemistry', 'aqa', 'as', 'chemistry', 'eng-post16-chemistry', '7404', 'AS Chemistry', 'Current for 2026–27 (7404)', '2 papers · 1h30 each', 'verified', AQA],
  ['aqa-a-level-physics', 'aqa', 'a-level', 'physics', 'eng-post16-physics', '7408', 'A-level Physics', 'Current for 2026–27 (7408)', '3 papers · 2h each · linear', 'verified', AQA],
  ['aqa-as-physics', 'aqa', 'as', 'physics', 'eng-post16-physics', '7407', 'AS Physics', 'Current for 2026–27 (7407)', '2 papers · 1h30 each', 'verified', AQA],
  ['aqa-a-level-english-language', 'aqa', 'a-level', 'english', 'eng-post16-english-language', '7702', 'A-level English Language', 'Current for 2026–27 (7702)', '2 papers · 2h30 each plus non-exam assessment', 'verified', AQA],
  ['aqa-a-level-english-literature', 'aqa', 'a-level', 'english-literature', 'eng-post16-english-literature', '7712', 'A-level English Literature A', 'Current for 2026–27 (7712)', '2 papers · 2h30 each plus non-exam assessment', 'verified', AQA],
  ['aqa-a-level-history', 'aqa', 'a-level', 'history', 'eng-post16-history', '7042', 'A-level History', 'Current for 2026–27 (7042)', '2 papers · 2h30 each plus a historical investigation', 'verified', AQA],
  ['aqa-a-level-geography', 'aqa', 'a-level', 'geography', 'eng-post16-geography', '7037', 'A-level Geography', 'Current for 2026–27 (7037)', '2 papers · 2h30 each plus a fieldwork investigation', 'verified', AQA],
  ['aqa-a-level-french', 'aqa', 'a-level', 'french', 'eng-post16-french', '7652', 'A-level French', 'Current for 2026–27 (7652)', '2 written papers plus a speaking test', 'verified', AQA],
  ['aqa-a-level-spanish', 'aqa', 'a-level', 'spanish', 'eng-post16-spanish', '7692', 'A-level Spanish', 'Current for 2026–27 (7692)', '2 written papers plus a speaking test', 'verified', AQA],
  ['aqa-a-level-psychology', 'aqa', 'a-level', 'psychology', 'eng-post16-psychology', '7182', 'A-level Psychology', 'Current for 2026–27 (7182); revised content first taught 2025', '3 papers · 2h each · 96 marks each', 'verified', AQA],
  ['aqa-a-level-sociology', 'aqa', 'a-level', 'sociology', 'eng-post16-sociology', '7192', 'A-level Sociology', 'Current for 2026–27 (7192)', '3 papers · 2h each · 80 marks each', 'verified', AQA],
  ['aqa-a-level-economics', 'aqa', 'a-level', 'economics', 'eng-post16-economics', '7136', 'A-level Economics', 'Current for 2026–27 (7136)', '3 papers · 2h each', 'verified', AQA],
  ['aqa-a-level-business', 'aqa', 'a-level', 'business', 'eng-post16-business', '7132', 'A-level Business', 'Current for 2026–27 (7132)', '3 papers · 2h each', 'verified', AQA, 'AQA also lists a new A-level Business 7138; check which specification your school teaches.'],
  ['edexcel-a-level-business', 'edexcel', 'a-level', 'business', 'eng-post16-business', '9BS0', 'A-level Business', 'Current (9BS0)', '3 papers · 2h each', 'verified', EDEXCEL],
  ['ocr-a-level-computing', 'ocr', 'a-level', 'computing', 'eng-post16-computing', 'H446', 'A-level Computer Science', 'Specification v3.0 (April 2026)', '2 papers · 2h30 each · plus a programming project', 'verified', OCR],
  ['aqa-a-level-computing', 'aqa', 'a-level', 'computing', 'eng-post16-computing', '7517', 'A-level Computer Science', 'Current for 2026–27 (7517)', '2 papers · 2h30 each plus a programming project', 'verified', AQA],
  ['eduqas-a-level-media', 'eduqas', 'a-level', 'media', 'eng-post16-media', 'A680QS', 'WJEC Eduqas A-level Media Studies', 'Current (A680QS; AS B680QS)', '2 written papers plus a cross-media production', 'verified', EDUQAS],

  /* ------------------------------ WJEC / Eduqas Wales ------------------------------ */
  ['wjec-gcse-maths-numeracy', 'wjec', 'gcse', 'maths', 'wales-ps5-maths', '3320QD', 'GCSE Mathematics and Numeracy (Double Award)', 'Made-for-Wales; first teaching September 2025; first award November 2026', 'Double Award · made-for-Wales qualification (see WJEC for components)', 'verified', WJEC, 'Replaces legacy WJEC GCSE Mathematics (3300) and Mathematics–Numeracy (3310).'],
  ['wjec-gcse-english-lang-lit', 'wjec', 'gcse', 'english', 'wales-ps5-english', '3750QS / 3750QD', 'GCSE English Language and Literature (Single and Double Award)', 'Made-for-Wales; 2025 cohort (first award 2027)', 'Single and Double Award · see WJEC for components', 'verified', WJEC, 'From Year 10 in September 2026 WJEC lists code 3755 (check the WJEC page for the latest letter suffix).'],
  ['wjec-gcse-sciences', 'wjec', 'gcse', 'science', 'wales-ps5-science', '3455QD', 'GCSE The Sciences (Double Award)', 'Made-for-Wales; first teaching September 2026; first award 2028', 'Double Award · see WJEC for components', 'verified', WJEC],

  /* ------------------------------ SQA / Qualifications Scotland ------------------------------ */
  ['sqa-n4-maths', 'sqa', 'national-4', 'maths', 'scotland-n4-maths', 'C847 74', 'National 4 Mathematics', 'National Course (current)', 'Units assessed internally; added value unit', 'verified', SQA],
  ['sqa-n5-maths', 'sqa', 'national-5', 'maths', 'scotland-n5-maths', 'C847 75', 'National 5 Mathematics', 'National Course (current)', 'Question paper (exam) plus assignments/units', 'verified', SQA],
  ['sqa-higher-maths', 'sqa', 'higher', 'maths', 'scotland-higher-maths', 'C847 76', 'Higher Mathematics', 'National Course (current)', 'Question paper (exam) plus units', 'verified', SQA],
  ['sqa-ah-maths', 'sqa', 'advanced-higher', 'maths', 'scotland-ah-maths', 'C847 77', 'Advanced Higher Mathematics', 'National Course (current)', 'Question paper (exam) plus project/units', 'verified', SQA],
  ['sqa-n5-biology', 'sqa', 'national-5', 'biology', 'scotland-n5-biology', 'C807 75', 'National 5 Biology', 'National Course (current)', 'Question paper plus assignment', 'verified', SQA],
  ['sqa-higher-biology', 'sqa', 'higher', 'biology', 'scotland-higher-biology', 'C807 76', 'Higher Biology', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-ah-biology', 'sqa', 'advanced-higher', 'biology', 'scotland-ah-biology', 'C807 77', 'Advanced Higher Biology', 'National Course (current)', 'Question paper plus project', 'mapped', SQA],
  ['sqa-n5-chemistry', 'sqa', 'national-5', 'chemistry', 'scotland-n5-chemistry', 'C813 75', 'National 5 Chemistry', 'National Course (current)', 'Question paper plus assignment', 'verified', SQA],
  ['sqa-higher-chemistry', 'sqa', 'higher', 'chemistry', 'scotland-higher-chemistry', 'C813 76', 'Higher Chemistry', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-ah-chemistry', 'sqa', 'advanced-higher', 'chemistry', 'scotland-ah-chemistry', 'C813 77', 'Advanced Higher Chemistry', 'National Course (current)', 'Question paper plus project', 'mapped', SQA],
  ['sqa-n5-physics', 'sqa', 'national-5', 'physics', 'scotland-n5-physics', 'C857 75', 'National 5 Physics', 'National Course (current)', 'Question paper plus assignment', 'verified', SQA],
  ['sqa-higher-physics', 'sqa', 'higher', 'physics', 'scotland-higher-physics', 'C857 76', 'Higher Physics', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-ah-physics', 'sqa', 'advanced-higher', 'physics', 'scotland-ah-physics', 'C857 77', 'Advanced Higher Physics', 'National Course (current)', 'Question paper plus project', 'mapped', SQA],
  ['sqa-n5-english', 'sqa', 'national-5', 'english', 'scotland-n5-english', 'C824 75', 'National 5 English', 'National Course (current)', 'Reading, writing and talk/listening assessments', 'verified', SQA],
  ['sqa-higher-english', 'sqa', 'higher', 'english', 'scotland-higher-english', 'C824 76', 'Higher English', 'National Course (current)', 'Reading and writing assessments', 'mapped', SQA],
  ['sqa-ah-english', 'sqa', 'advanced-higher', 'english', 'scotland-ah-english', 'C824 77', 'Advanced Higher English', 'National Course (current)', 'Literary study, textual analysis and portfolio', 'mapped', SQA],
  ['sqa-n5-computing', 'sqa', 'national-5', 'computing', 'scotland-n5-computing', 'C816 75', 'National 5 Computing Science', 'National Course (current)', 'Question paper plus assignment', 'verified', SQA],
  ['sqa-higher-computing', 'sqa', 'higher', 'computing', 'scotland-higher-computing', 'C816 76', 'Higher Computing Science', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-ah-computing', 'sqa', 'advanced-higher', 'computing', 'scotland-ah-computing', 'C816 77', 'Advanced Higher Computing Science', 'National Course (current)', 'Question paper plus project', 'verified', SQA],
  ['sqa-n5-history', 'sqa', 'national-5', 'history', 'scotland-n5-history', 'C837 75', 'National 5 History', 'National Course (current)', 'Question paper and assignment', 'mapped', SQA],
  ['sqa-higher-history', 'sqa', 'higher', 'history', 'scotland-higher-history', 'C837 76', 'Higher History', 'National Course (current)', 'Question paper and assignment', 'mapped', SQA],
  ['sqa-ah-history', 'sqa', 'advanced-higher', 'history', 'scotland-ah-history', 'C837 77', 'Advanced Higher History', 'National Course (current)', 'Question paper and dissertation', 'mapped', SQA],
  ['sqa-n5-geography', 'sqa', 'national-5', 'geography', 'scotland-n5-geography', 'C833 75', 'National 5 Geography', 'National Course (current)', 'Question paper and assignment', 'mapped', SQA],
  ['sqa-higher-geography', 'sqa', 'higher', 'geography', 'scotland-higher-geography', 'C833 76', 'Higher Geography', 'National Course (current)', 'Question paper and assignment', 'mapped', SQA],
  ['sqa-ah-geography', 'sqa', 'advanced-higher', 'geography', 'scotland-ah-geography', 'C833 77', 'Advanced Higher Geography', 'National Course (current)', 'Question paper and project', 'mapped', SQA],
  ['sqa-n5-french', 'sqa', 'national-5', 'french', 'scotland-n5-french', 'C830 75', 'National 5 French', 'National Course (current)', 'Performance (speaking and writing) plus reading and listening', 'mapped', SQA],
  ['sqa-higher-french', 'sqa', 'higher', 'french', 'scotland-higher-french', 'C830 76', 'Higher French', 'National Course (current)', 'Performance (speaking and writing) plus reading and listening', 'mapped', SQA],
  ['sqa-n5-spanish', 'sqa', 'national-5', 'spanish', 'scotland-n5-spanish', 'C869 75', 'National 5 Spanish', 'National Course (current)', 'Performance (speaking and writing) plus reading and listening', 'mapped', SQA],
  ['sqa-higher-spanish', 'sqa', 'higher', 'spanish', 'scotland-higher-spanish', 'C869 76', 'Higher Spanish', 'National Course (current)', 'Performance (speaking and writing) plus reading and listening', 'mapped', SQA],
  ['sqa-n5-business', 'sqa', 'national-5', 'business', 'scotland-n5-business', 'C810 75', 'National 5 Business Management', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-higher-business', 'sqa', 'higher', 'business', 'scotland-higher-business', 'C810 76', 'Higher Business Management', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-n5-economics', 'sqa', 'national-5', 'economics', 'scotland-n5-economics', 'C822 75', 'National 5 Economics', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-higher-economics', 'sqa', 'higher', 'economics', 'scotland-higher-economics', 'C822 76', 'Higher Economics', 'National Course (current)', 'Question paper plus assignment', 'verified', SQA],
  ['sqa-n5-psychology', 'sqa', 'national-5', 'psychology', 'scotland-n5-psychology', 'C863 75', 'National 5 Psychology', 'National Course (current)', 'Question paper plus assignment', 'verified', SQA],
  ['sqa-higher-psychology', 'sqa', 'higher', 'psychology', 'scotland-higher-psychology', 'C863 76', 'Higher Psychology', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],
  ['sqa-n5-sociology', 'sqa', 'national-5', 'sociology', 'scotland-n5-sociology', 'C868 75', 'National 5 Sociology', 'National Course (current)', 'Question paper plus assignment', 'verified', SQA],
  ['sqa-higher-sociology', 'sqa', 'higher', 'sociology', 'scotland-higher-sociology', 'C868 76', 'Higher Sociology', 'National Course (current)', 'Question paper plus assignment', 'mapped', SQA],

  /* ------------------------------ CCEA Northern Ireland ------------------------------ */
  ['ccea-gcse-maths', 'ccea', 'gcse', 'maths', 'ni-ks4-maths', '2210', 'GCSE Mathematics', 'Current CCEA specification (cash-in code G9602)', 'See CCEA for assessment components', 'verified', CCEA],
  ['ccea-gcse-english-language', 'ccea', 'gcse', 'english', 'ni-ks4-english-language', '5030', 'GCSE English Language', 'Current CCEA specification (cash-in G9294)', 'See CCEA for assessment components', 'verified', CCEA],
  ['ccea-gcse-biology', 'ccea', 'gcse', 'biology', 'ni-ks4-biology', '1010', 'GCSE Biology', 'Current CCEA specification (cash-in G9092)', 'See CCEA for assessment components', 'verified', CCEA],
  ['ccea-gcse-chemistry', 'ccea', 'gcse', 'chemistry', 'ni-ks4-chemistry', '1110', 'GCSE Chemistry', 'Current CCEA specification (cash-in G9142)', 'See CCEA for assessment components', 'verified', CCEA],
  ['ccea-gcse-physics', 'ccea', 'gcse', 'physics', 'ni-ks4-physics', '1210', 'GCSE Physics', 'Current CCEA specification (cash-in G9762)', 'See CCEA for assessment components', 'verified', CCEA],
  ['ccea-gcse-history', 'ccea', 'gcse', 'history', 'ni-ks4-history', '4010', 'GCSE History', 'Current CCEA specification (cash-in G9462)', 'See CCEA for assessment components', 'verified', CCEA],
  ['ccea-gcse-geography', 'ccea', 'gcse', 'geography', 'ni-ks4-geography', '3910', 'GCSE Geography', 'Current CCEA specification (cash-in G9362)', 'See CCEA for assessment components', 'verified', CCEA],
  ['ccea-gcse-digital-technology', 'ccea', 'gcse', 'computing', 'ni-ks4-computing', '2650', 'GCSE Digital Technology', 'Current CCEA specification (cash-in G9582 / G9583)', 'See CCEA for assessment components', 'mapped', CCEA],
];

export const SPECS: SpecDef[] = ROWS.map(([id, board, qualification, subjectId, courseId, code, title, version, assessment, status, source, notes]) => ({
  id, board, qualification, subjectId, courseId, code, title, version, assessment, status, source, notes,
  lastReviewed: REVIEW_DATE,
}));

export const SPEC_MAP: Record<string, SpecDef> = Object.fromEntries(SPECS.map((s) => [s.id, s]));
