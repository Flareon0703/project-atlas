import { course, mt } from './builders';
import type { Course, Topic } from './types';
import type { QualificationId } from '../curriculum/types';

const CFE = 'https://education.gov.scot/curriculum-for-excellence/';
const T = (id: string, title: string, strand: string, ...objectives: string[]): Topic => mt(id, title, strand, objectives);

function B(stageId: string, subjectId: string, title: string, subtitle: string, description: string, tutorId: string, group: string, topics: Topic[], yearHint: string): Course {
  const level = stageId.replace(/^scotland-/, '');
  return course({
    id: `scotland-${level}-${subjectId}`,
    nation: 'scotland',
    stageId,
    subjectId,
    title,
    subtitle,
    description,
    group,
    tutorId,
    topics,
    yearHint,
    sources: [CFE],
  });
}

function S(
  short: 'n4' | 'n5' | 'higher' | 'ah',
  qualification: QualificationId,
  _levelName: string,
  subjectId: string,
  title: string,
  code: string,
  description: string,
  tutorId: string,
  group: string,
  topics: Topic[],
  yearHint: string,
): Course {
  return course({
    id: `scotland-${short}-${subjectId}`,
    nation: 'scotland',
    stageId: 'scotland-senior',
    subjectId,
    qualification,
    title,
    subtitle: `Senior Phase · SQA / Qualifications Scotland · ${code}`,
    description,
    group,
    tutorId,
    topics,
    yearHint,
    specs: [`sqa-${short === 'ah' ? 'ah' : short}-${subjectId}`],
    sources: ['https://www.sqa.org.uk/sqa/'],
  });
}

const NA = 'Lessons are in development. Levels describe experiences and outcomes, not rigid year objectives; learners progress at their own rate.';

/* --------------------------- Broad General Education --------------------------- */

export const scotlandBgeCourses: Course[] = [
  B('scotland-first', 'english', 'Literacy and English — First Level', 'Curriculum for Excellence · P2–P4', 'Early reading, writing, listening and talking. ' + NA, 'lex', 'Languages', [
    T('sco-first-eng-reading', 'Reading', 'Reading', 'Develop phonic knowledge and read simple texts with understanding.'),
    T('sco-first-eng-writing', 'Writing and talking', 'Writing and oracy', 'Write simple sentences and share ideas and experiences with others.'),
  ], 'First Level · P2–P4'),
  B('scotland-first', 'science', 'Sciences — First Level', 'Curriculum for Excellence · P2–P4', 'Exploring the living, material and physical world. ' + NA, 'ivy', 'Sciences', [
    T('sco-first-sci-living', 'Living things', 'Biological systems', 'Explore plants, animals and their basic needs.'),
    T('sco-first-sci-matter', 'Materials, forces and space', 'Materials and physical systems', 'Explore everyday materials, forces and the Sun, Moon and stars.'),
  ], 'First Level · P2–P4'),
  B('scotland-second', 'english', 'Literacy and English — Second Level', 'Curriculum for Excellence · P5–P7', 'Reading, writing, listening and talking for upper primary. ' + NA, 'lex', 'Languages', [
    T('sco-second-eng-reading', 'Reading for understanding and enjoyment', 'Reading', 'Read a range of texts, retrieve information and make inferences.'),
    T('sco-second-eng-writing', 'Writing and speaking', 'Writing and oracy', 'Write for different purposes and present ideas clearly to others.'),
  ], 'Second Level · P5–P7'),
  B('scotland-second', 'science', 'Sciences — Second Level', 'Curriculum for Excellence · P5–P7', 'Planet Earth, forces, electricity and living things. ' + NA, 'ivy', 'Sciences', [
    T('sco-second-sci-living', 'Biodiversity and interdependence', 'Biological systems', 'Explore how living things depend on each other and their environment.'),
    T('sco-second-sci-matter', 'Materials, forces and energy', 'Materials and physical systems', 'Investigate materials, forces, electricity and energy transfers.'),
  ], 'Second Level · P5–P7'),
  B('scotland-third', 'english', 'Literacy and English — Third Level', 'Broad General Education · S1–S3', 'Reading, writing, listening and talking in the Broad General Education. ' + NA, 'lex', 'Languages', [
    T('sco-third-eng-reading', 'Reading and analysis', 'Reading', 'Analyse language and structure in a range of texts.'),
    T('sco-third-eng-writing', 'Writing and oracy', 'Writing and oracy', 'Write accurate, well-structured texts and present ideas in spoken language.'),
  ], 'Third Level · S1–S3'),
  B('scotland-third', 'science', 'Sciences — Third Level', 'Broad General Education · S1–S3', 'Working scientifically across biology, chemistry and physics. ' + NA, 'ivy', 'Sciences', [
    T('sco-third-sci-biology', 'Biological systems', 'Biology', 'Describe cells, body systems and inheritance.'),
    T('sco-third-sci-chemistry', 'Materials and chemical changes', 'Chemistry', 'Explain particles, atoms and chemical reactions.'),
    T('sco-third-sci-physics', 'Forces, energy and waves', 'Physics', 'Apply ideas about energy, forces, waves and electricity.'),
  ], 'Third Level · S1–S3'),
  B('scotland-fourth', 'english', 'Literacy and English — Fourth Level', 'Broad General Education · S1–S3', 'Preparing for the Senior Phase through reading, writing and oracy. ' + NA, 'lex', 'Languages', [
    T('sco-fourth-eng-reading', 'Reading and evaluation', 'Reading', 'Evaluate texts, analysing language, structure and ideas.'),
    T('sco-fourth-eng-writing', 'Writing and oracy', 'Writing and oracy', 'Write extended texts for a range of purposes and audiences.'),
  ], 'Fourth Level · S1–S3'),
  B('scotland-fourth', 'biology', 'Biology — Fourth Level', 'Broad General Education · S1–S3', 'Cells, body systems, genetics and ecosystems. ' + NA, 'ivy', 'Sciences', [
    T('sco-fourth-bio-cells', 'Cells and body systems', 'Biology', 'Explain cell structure, division and the functions of body systems.'),
    T('sco-fourth-bio-genetics', 'Genetics and ecosystems', 'Biology', 'Explain inheritance, variation and interdependence in ecosystems.'),
  ], 'Fourth Level · S1–S3'),
  B('scotland-fourth', 'chemistry', 'Chemistry — Fourth Level', 'Broad General Education · S1–S3', 'Atoms, bonding, reactions and Earth materials. ' + NA, 'newton', 'Sciences', [
    T('sco-fourth-chem-atoms', 'Atoms and the periodic table', 'Chemistry', 'Describe atomic structure, elements and the periodic table.'),
    T('sco-fourth-chem-reactions', 'Reactions and energy', 'Chemistry', 'Explain chemical reactions, acids and alkalis and energy changes.'),
  ], 'Fourth Level · S1–S3'),
  B('scotland-fourth', 'physics', 'Physics — Fourth Level', 'Broad General Education · S1–S3', 'Energy, forces, waves, electricity and space. ' + NA, 'volt', 'Sciences', [
    T('sco-fourth-phys-energy', 'Energy and forces', 'Physics', 'Apply conservation of energy, forces and motion.'),
    T('sco-fourth-phys-waves', 'Waves, electricity and space', 'Physics', 'Describe waves, electric circuits and the universe.'),
  ], 'Fourth Level · S1–S3'),
];

/* -------------------------------- National 5 -------------------------------- */

const N5_YEAR = 'Senior Phase · usually S4';
const H_YEAR = 'Senior Phase · usually S5';
const AH_YEAR = 'Senior Phase · usually S6';

export const scotlandN5Courses: Course[] = [
  S('n5', 'national-5', 'National 5', 'biology', 'National 5 Biology', 'C807 75', 'Cells, body systems, genetics, ecosystems and practical skills for National 5 Biology. Lessons are in development.', 'ivy', 'Sciences', [
    T('n5-bio-cells', 'Cell biology and body systems', 'Biology', 'Describe cell structure, transport, DNA and protein synthesis.', 'Explain body systems and homeostasis.'),
    T('n5-bio-ecosystems', 'Life on Earth: genetics, evolution and ecosystems', 'Biology', 'Explain reproduction, genetics, evolution and ecosystems.', 'Apply problem-solving and experimental skills.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'chemistry', 'National 5 Chemistry', 'C813 75', 'Atomic structure, bonding, fuels, acids and bases for National 5 Chemistry. Lessons are in development.', 'newton', 'Sciences', [
    T('n5-chem-structure', 'Chemical changes and structure', 'Chemistry', 'Explain rates, atomic structure, bonding and acids and bases.'),
    T('n5-chem-nature', 'Nature’s chemistry and chemistry in society', 'Chemistry', 'Describe fuels, organic chemistry, metals and fertilisers.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'physics', 'National 5 Physics', 'C857 75', 'Dynamics, waves, electricity, radiation and space for National 5 Physics. Lessons are in development.', 'volt', 'Sciences', [
    T('n5-phys-dynamics', 'Dynamics and waves', 'Physics', 'Apply velocity, acceleration, Newton’s laws, waves and light.'),
    T('n5-phys-electricity', 'Electricity, radiation and space', 'Physics', 'Explain electric circuits, nuclear radiation and space physics.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'english', 'National 5 English', 'C824 75', 'Reading, analysis and creation of texts for National 5 English. Lessons are in development.', 'lex', 'Languages', [
    T('n5-eng-reading', 'Reading and textual analysis', 'Reading', 'Analyse language, structure and theme in literary and non-fiction texts.', 'Compare texts and evaluate the writer’s craft.'),
    T('n5-eng-writing', 'Writing and portfolio', 'Writing', 'Write creatively and discursively with technical accuracy.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'computing', 'National 5 Computing Science', 'C816 75', 'Software design, development and computer systems for National 5 Computing Science. Lessons are in development.', 'byte', 'Technologies', [
    T('n5-cs-software', 'Software design and development', 'Computing', 'Design, implement and test programs using data types and constructs.', 'Explain how programs work and evaluate solutions.'),
    T('n5-cs-systems', 'Computer systems', 'Computing', 'Describe data representation, computer structure and networking.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'history', 'National 5 History', 'C837 75', 'Scottish, British and European history for National 5 History. Lessons are in development.', 'chronos', 'Social studies', [
    T('n5-hist-units', 'Historical studies', 'History', 'Explain causes and impacts of historical developments.', 'Evaluate sources and write extended essays.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'geography', 'National 5 Geography', 'C833 75', 'Physical, human and global geography for National 5 Geography. Lessons are in development.', 'terra', 'Social studies', [
    T('n5-geog-physical', 'Physical environments', 'Geography', 'Explain weather, rivers, coast and glaciated landscapes.'),
    T('n5-geog-human', 'Human environments and global issues', 'Geography', 'Explain population, urban areas, climate change and development.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'french', 'National 5 French', 'C830 75', 'Everyday French language and culture for National 5. Lessons are in development.', 'mira', 'Languages', [
    T('n5-french-using', 'Using French in everyday contexts', 'Speaking, reading and writing', 'Talk about yourself, school, free time and holidays in French.', 'Write accurate texts and understand spoken French.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'spanish', 'National 5 Spanish', 'C869 75', 'Everyday Spanish language and culture for National 5. Lessons are in development.', 'mira', 'Languages', [
    T('n5-spanish-using', 'Using Spanish in everyday contexts', 'Speaking, reading and writing', 'Talk about yourself, school, free time and holidays in Spanish.', 'Write accurate texts and understand spoken Spanish.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'business', 'National 5 Business Management', 'C810 75', 'Business activity, influences and management for National 5. Lessons are in development.', 'penny', 'Business', [
    T('n5-bus-units', 'Understanding business and management', 'Business', 'Explain how businesses start and grow and the factors that affect them.', 'Describe management of marketing, finance, operations and people.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'economics', 'National 5 Economics', 'C822 75', 'Economic concepts and the Scottish economy for National 5 Economics. Lessons are in development.', 'sterling', 'Business', [
    T('n5-econ-units', 'Economics of the market and the Scottish economy', 'Economics', 'Explain scarcity, markets and supply and demand.', 'Explain government income, spending and economic policies.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'psychology', 'National 5 Psychology', 'C863 75', 'Individual behaviour and social behaviour for National 5 Psychology. Lessons are in development.', 'echo', 'Social subjects', [
    T('n5-psych-units', 'Individual and social behaviour', 'Psychology', 'Describe topics such as memory, learning, conformity and obedience.', 'Explain research methods and key studies.'),
  ], N5_YEAR),
  S('n5', 'national-5', 'National 5', 'sociology', 'National 5 Sociology', 'C868 75', 'Social issues and research for National 5 Sociology. Lessons are in development.', 'socrates', 'Social subjects', [
    T('n5-soc-units', 'Social structures and issues', 'Sociology', 'Explore topics such as families, education and crime.', 'Apply sociological research methods and explain key concepts.'),
  ], N5_YEAR),
];

/* --------------------------------- Higher --------------------------------- */

export const scotlandHigherCourses: Course[] = [
  S('higher', 'higher', 'Higher', 'biology', 'Higher Biology', 'C807 76', 'DNA, metabolism, sustainability and heredity for Higher Biology. Lessons are in development.', 'ivy', 'Sciences', [
    T('higher-bio-dna', 'DNA and the genome', 'Biology', 'Explain DNA structure, gene expression, mutation and evolution.'),
    T('higher-bio-metabolism', 'Metabolism, sustainability and heredity', 'Biology', 'Explain metabolism, sustainability and the inheritance of complex traits.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'chemistry', 'Higher Chemistry', 'C813 76', 'Structure, bonding, energetics, equilibrium and organic chemistry. Lessons are in development.', 'newton', 'Sciences', [
    T('higher-chem-structure', 'Chemical changes and structure', 'Chemistry', 'Explain bonding, energetics, kinetics and equilibria.'),
    T('higher-chem-research', 'Researching chemistry and applied chemistry', 'Chemistry', 'Describe organic chemistry, instrumental analysis and applied topics.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'physics', 'Higher Physics', 'C857 76', 'Particles, waves, electricity and our dynamic universe. Lessons are in development.', 'volt', 'Sciences', [
    T('higher-phys-particles', 'Our dynamic universe and particles', 'Physics', 'Apply kinematics, forces, momentum and particle physics.'),
    T('higher-phys-waves', 'Waves and electricity', 'Physics', 'Explain waves, electromagnetism and electric circuits.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'english', 'Higher English', 'C824 76', 'Critical reading and creation of texts for Higher English. Lessons are in development.', 'lex', 'Languages', [
    T('higher-eng-reading', 'Reading and critical essay', 'Reading', 'Analyse complex literary texts and write a critical essay.', 'Evaluate language, structure and theme.'),
    T('higher-eng-writing', 'Writing and portfolio', 'Writing', 'Create coherent and technically accurate written texts.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'computing', 'Higher Computing Science', 'C816 76', 'Software design and development, and computer systems for Higher Computing Science. Lessons are in development.', 'byte', 'Technologies', [
    T('higher-cs-software', 'Software design and development', 'Computing', 'Design, implement and evaluate programs using complex data structures.', 'Explain computational processes and testing.'),
    T('higher-cs-systems', 'Computer systems', 'Computing', 'Explain data representation, computer architecture and networks.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'history', 'Higher History', 'C837 76', 'Scottish, British, European and world history for Higher History. Lessons are in development.', 'chronos', 'Social studies', [
    T('higher-hist-essays', 'Historical studies and essay skills', 'History', 'Explain historical developments and evaluate sources to reach reasoned conclusions.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'geography', 'Higher Geography', 'C833 76', 'Physical, human and global geography for Higher Geography. Lessons are in development.', 'terra', 'Social studies', [
    T('higher-geog-physical', 'Physical environments and human environments', 'Geography', 'Explain physical and human processes and their interactions.'),
    T('higher-geog-global', 'Global issues and fieldwork', 'Geography', 'Analyse global climate change and development issues.', 'Collect and analyse geographical data.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'french', 'Higher French', 'C830 76', 'Language and culture for Higher French. Lessons are in development.', 'mira', 'Languages', [
    T('higher-french-using', 'Using French in everyday and unfamiliar contexts', 'Speaking, reading and writing', 'Discuss society and culture in French and write accurate texts.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'spanish', 'Higher Spanish', 'C869 76', 'Language and culture for Higher Spanish. Lessons are in development.', 'mira', 'Languages', [
    T('higher-spanish-using', 'Using Spanish in everyday and unfamiliar contexts', 'Speaking, reading and writing', 'Discuss society and culture in Spanish and write accurate texts.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'business', 'Higher Business Management', 'C810 76', 'Business understanding, management and decision-making for Higher. Lessons are in development.', 'penny', 'Business', [
    T('higher-bus-units', 'Understanding business and management of people and finance', 'Business', 'Analyse business decisions and evaluate management approaches.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'economics', 'Higher Economics', 'C822 76', 'Microeconomics, macroeconomics and the UK economy for Higher. Lessons are in development.', 'sterling', 'Business', [
    T('higher-econ-units', 'Markets, the economy and government policy', 'Economics', 'Apply economic models and evaluate government policies.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'psychology', 'Higher Psychology', 'C863 76', 'Individual, social and research psychology for Higher. Lessons are in development.', 'echo', 'Social subjects', [
    T('higher-psych-units', 'Individual behaviour, social behaviour and research', 'Psychology', 'Explain psychological topics and evaluate research methods and studies.'),
  ], H_YEAR),
  S('higher', 'higher', 'Higher', 'sociology', 'Higher Sociology', 'C868 76', 'Society, culture and research for Higher Sociology. Lessons are in development.', 'socrates', 'Social subjects', [
    T('higher-soc-units', 'Human society, culture and research', 'Sociology', 'Explain sociological theories of society and culture and evaluate research.'),
  ], H_YEAR),
];

/* ----------------------------- Advanced Higher ----------------------------- */

export const scotlandAhCourses: Course[] = [
  S('ah', 'advanced-higher', 'Advanced Higher', 'biology', 'Advanced Higher Biology', 'C807 77', 'Cells and proteins, organisms and evolution, and investigative biology. Lessons are in development.', 'ivy', 'Sciences', [
    T('ah-bio-units', 'Cells and proteins; organisms and evolution; investigation', 'Biology', 'Explain advanced cell biology, evolution and carry out an investigation.'),
  ], AH_YEAR),
  S('ah', 'advanced-higher', 'Advanced Higher', 'chemistry', 'Advanced Higher Chemistry', 'C813 77', 'Inorganic and physical chemistry, organic chemistry and instrumentation. Lessons are in development.', 'newton', 'Sciences', [
    T('ah-chem-units', 'Inorganic, physical and organic chemistry; research investigation', 'Chemistry', 'Explain advanced bonding, thermodynamics, synthesis and analysis.'),
  ], AH_YEAR),
  S('ah', 'advanced-higher', 'Advanced Higher', 'physics', 'Advanced Higher Physics', 'C857 77', 'Rotational motion, fields, waves and an investigation. Lessons are in development.', 'volt', 'Sciences', [
    T('ah-phys-units', 'Rotational motion, fields, waves and investigation', 'Physics', 'Apply advanced mechanics, electromagnetism and wave physics.'),
  ], AH_YEAR),
  S('ah', 'advanced-higher', 'Advanced Higher', 'english', 'Advanced Higher English', 'C824 77', 'Literary study, textual analysis and portfolio writing. Lessons are in development.', 'lex', 'Languages', [
    T('ah-eng-units', 'Literary study and portfolio', 'English', 'Analyse complex texts and produce an independent writing portfolio.'),
  ], AH_YEAR),
  S('ah', 'advanced-higher', 'Advanced Higher', 'computing', 'Advanced Higher Computing Science', 'C816 77', 'Advanced software development, data and an individual project. Lessons are in development.', 'byte', 'Technologies', [
    T('ah-cs-units', 'Software development, information systems and project', 'Computing', 'Design and develop complex software and complete an individual project.'),
  ], AH_YEAR),
  S('ah', 'advanced-higher', 'Advanced Higher', 'history', 'Advanced Higher History', 'C837 77', 'In-depth historical study, sources and an extended essay. Lessons are in development.', 'chronos', 'Social studies', [
    T('ah-hist-units', 'Historical study and extended essay', 'History', 'Evaluate sources and write a dissertation-style essay on a historical issue.'),
  ], AH_YEAR),
  S('ah', 'advanced-higher', 'Advanced Higher', 'geography', 'Advanced Higher Geography', 'C833 77', 'Geographical issues, study and an independent investigation. Lessons are in development.', 'terra', 'Social studies', [
    T('ah-geog-units', 'Geographical issues, study and investigation', 'Geography', 'Analyse complex geographical issues and complete a fieldwork investigation.'),
  ], AH_YEAR),
];
