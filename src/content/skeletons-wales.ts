import { course, mt } from './builders';
import type { Course, Topic } from './types';

const CFW = 'https://hwb.gov.wales/curriculum-for-wales/areas-of-learning-and-experience/';
const AOLE = {
  llc: 'Languages, Literacy and Communication',
  maths: 'Mathematics and Numeracy',
  sci: 'Science and Technology',
  health: 'Health and Well-being',
  hum: 'Humanities',
  arts: 'Expressive Arts',
};

const T = (id: string, title: string, strand: string, ...objectives: string[]): Topic => mt(id, title, strand, objectives);

function C(
  stageId: string,
  subjectId: string,
  title: string,
  subtitle: string,
  description: string,
  tutorId: string,
  group: string,
  topics: Topic[],
  extra: { specs?: string[]; yearHint?: string } = {},
): Course {
  const stage = stageId.replace(/^wales-/, '');
  return course({
    id: `wales-${stage}-${subjectId}`,
    nation: 'wales',
    stageId,
    subjectId,
    title,
    subtitle,
    description,
    group,
    tutorId,
    topics,
    sources: [CFW],
    ...extra,
  });
}

const PS = 'Progression steps describe expectations at about ages 5, 8, 11, 14 and 16 and are not rigid year-by-year objectives.';

/* ------------------------------- PS1 & PS2 ------------------------------- */

export const walesPs1Courses: Course[] = [
  C('wales-ps1', 'maths', 'Mathematics and Numeracy — Progression Step 1', 'Curriculum for Wales · PS1 · age 5', 'Early mathematical experiences through play, exploration and everyday routines.', 'felix', AOLE.maths, [
    T('ps1-number', 'Number and counting', 'Number', 'Explore numbers through play, counting objects and noticing patterns.'),
    T('ps1-shape', 'Shape, space and measures', 'Geometry and measurement', 'Explore shapes, sizes and quantities in everyday play.'),
  ], { yearHint: 'PS1 · suggested Nursery–Reception' }),
  C('wales-ps1', 'english', 'Languages, Literacy and Communication — Progression Step 1', 'Curriculum for Wales · PS1 · age 5', 'Early language, listening and mark-making through stories, rhymes and play.', 'lex', AOLE.llc, [
    T('ps1-llc-listening', 'Listening and speaking', 'Oracy', 'Listen to and join in with rhymes, songs and stories.', 'Communicate ideas and feelings through words and play.'),
    T('ps1-llc-reading', 'Early reading and writing', 'Reading and writing', 'Explore books and print, and make marks to communicate meaning.'),
  ], { yearHint: 'PS1 · suggested Nursery–Reception' }),
  C('wales-ps1', 'science', 'Science and Technology — Progression Step 1', 'Curriculum for Wales · PS1 · age 5', 'Curiosity about the living and physical world through exploration.', 'ivy', AOLE.sci, [
    T('ps1-sci-curious', 'Curiosity and the living world', 'Being curious', 'Explore the natural world and living things using the senses.', 'Notice and talk about changes in the world around us.'),
    T('ps1-sci-materials', 'Materials and how things work', 'Matter and design', 'Explore materials and simple mechanisms through hands-on play.'),
  ], { yearHint: 'PS1 · suggested Nursery–Reception' }),
  C('wales-ps1', 'art', 'Expressive Arts — Progression Step 1', 'Curriculum for Wales · PS1 · age 5', 'Exploring creativity through mark-making, sound, movement and imaginative play.', 'pixel', AOLE.arts, [
    T('ps1-art-explore', 'Exploring and creating', 'Creating', 'Experiment with a range of media, sounds and movement to express ideas.', 'Share and respond to creative work.'),
  ], { yearHint: 'PS1 · suggested Nursery–Reception' }),
];

export const walesPs2Courses: Course[] = [
  C('wales-ps2', 'english', 'Languages, Literacy and Communication — Progression Step 2', 'Curriculum for Wales · PS2 · age 8', 'Reading, writing and speaking for early primary learners.', 'lex', AOLE.llc, [
    T('ps2-llc-reading', 'Reading with understanding', 'Reading', 'Read a range of simple texts and retell what happens.', 'Use phonics and context to work out unfamiliar words.'),
    T('ps2-llc-writing', 'Writing for different purposes', 'Writing', 'Write simple sentences and short texts to share ideas and information.'),
    T('ps2-llc-oracy', 'Speaking and listening', 'Oracy', 'Speak clearly and listen to others, taking turns in conversation.'),
  ], { yearHint: 'PS2 · suggested Years 1–3' }),
  C('wales-ps2', 'science', 'Science and Technology — Progression Step 2', 'Curriculum for Wales · PS2 · age 8', 'First scientific investigations and design thinking.', 'ivy', AOLE.sci, [
    T('ps2-sci-living', 'Living things', 'Biology', 'Observe and describe the needs of living things and how they grow.'),
    T('ps2-sci-matter', 'Matter and forces', 'Chemistry and physics', 'Explore materials, forces and simple changes through practical investigations.'),
    T('ps2-sci-design', 'Design and digital creativity', 'Design and technology', 'Design and make simple products and use digital tools to create content.'),
  ], { yearHint: 'PS2 · suggested Years 1–3' }),
  C('wales-ps2', 'art', 'Expressive Arts — Progression Step 2', 'Curriculum for Wales · PS2 · age 8', 'Creating and performing through art, music, dance and drama.', 'pixel', AOLE.arts, [
    T('ps2-art-create', 'Creating and performing', 'Creating', 'Use a range of techniques and media to create and perform artistic work.', 'Respond to and describe creative work using simple vocabulary.'),
  ], { yearHint: 'PS2 · suggested Years 1–3' }),
  C('wales-ps2', 'pe', 'Health and Well-being — Progression Step 2', 'Curriculum for Wales · PS2 · age 8', 'Movement, health and wellbeing for early primary learners.', 'dash', AOLE.health, [
    T('ps2-pe-move', 'Movement and physical health', 'Physical health', 'Develop basic movement skills and enjoy being physically active.', 'Understand simple ways to stay healthy and safe.'),
  ], { yearHint: 'PS2 · suggested Years 1–3' }),
];

/* --------------------------------- PS3 --------------------------------- */

export const walesPs3Courses: Course[] = [
  C('wales-ps3', 'english', 'Languages, Literacy and Communication — Progression Step 3', 'Curriculum for Wales · PS3 · age 11', 'Reading, writing and oracy for upper primary learners. ' + PS, 'lex', AOLE.llc, [
    T('ps3-llc-reading', 'Reading: comprehension and inference', 'Reading', 'Retrieve information and make inferences from a range of texts.', 'Compare texts and express opinions about them.'),
    T('ps3-llc-writing', 'Writing: purpose and audience', 'Writing', 'Write clear, organised texts for different purposes and audiences.', 'Use paragraphs, varied sentences and accurate punctuation.'),
    T('ps3-llc-oracy', 'Oracy', 'Speaking and listening', 'Explain ideas clearly and listen and respond to others.'),
  ], { yearHint: 'PS3 · suggested Years 4–6' }),
  C('wales-ps3', 'science', 'Science and Technology — Progression Step 3', 'Curriculum for Wales · PS3 · age 11', 'Investigating the living world, matter, energy and design. ' + PS, 'ivy', AOLE.sci, [
    T('ps3-sci-living', 'Living things and ecosystems', 'Biology', 'Describe the needs of organisms, food chains and how living things are interdependent.'),
    T('ps3-sci-matter', 'Matter, forces and energy', 'Chemistry and physics', 'Explain changes of state, forces and simple energy transfers.', 'Plan and carry out fair investigations and record results.'),
    T('ps3-sci-design', 'Design, engineering and computing', 'Design and technology', 'Design and make products and create simple programs to solve problems.'),
  ], { yearHint: 'PS3 · suggested Years 4–6' }),
  C('wales-ps3', 'history', 'Humanities — History at Progression Step 3', 'Curriculum for Wales · PS3 · age 11', 'Exploring change, sources and significance in history. ' + PS, 'chronos', AOLE.hum, [
    T('ps3-hist-evidence', 'Evidence and sources', 'Historical enquiry', 'Use a range of sources to find out about the past and ask questions.'),
    T('ps3-hist-events', 'People, events and change', 'Chronology', 'Place events and people in chronological order and explain why they were significant.'),
  ], { yearHint: 'PS3 · suggested Years 4–6' }),
  C('wales-ps3', 'geography', 'Humanities — Geography at Progression Step 3', 'Curriculum for Wales · PS3 · age 11', 'Places, environments and people in the local area and wider world. ' + PS, 'terra', AOLE.hum, [
    T('ps3-geog-places', 'Places and environments', 'Place knowledge', 'Locate places using maps and describe their physical and human features.'),
    T('ps3-geog-interaction', 'People and the environment', 'Human and physical geography', 'Explore how people interact with environments and change landscapes.'),
  ], { yearHint: 'PS3 · suggested Years 4–6' }),
  C('wales-ps3', 'computing', 'Science and Technology — Computing at Progression Step 3', 'Curriculum for Wales · PS3 · age 11', 'Computational thinking, programming and digital citizenship. ' + PS, 'byte', AOLE.sci, [
    T('ps3-comp-programming', 'Programming and algorithms', 'Computing', 'Design, write and debug simple programs using sequence, selection and repetition.'),
    T('ps3-comp-systems', 'Data, systems and safety', 'Computing', 'Collect and present data, explain how the internet works and use technology safely.'),
  ], { yearHint: 'PS3 · suggested Years 4–6' }),
  C('wales-ps3', 'art', 'Expressive Arts — Art at Progression Step 3', 'Curriculum for Wales · PS3 · age 11', 'Developing creative ideas and techniques in art. ' + PS, 'pixel', AOLE.arts, [
    T('ps3-art-create', 'Creating and evaluating art', 'Creating', 'Develop creative ideas using a range of techniques, materials and processes.', 'Evaluate creative work using the language of art.'),
  ], { yearHint: 'PS3 · suggested Years 4–6' }),
  C('wales-ps3', 'music', 'Expressive Arts — Music at Progression Step 3', 'Curriculum for Wales · PS3 · age 11', 'Performing, composing and listening. ' + PS, 'melody', AOLE.arts, [
    T('ps3-music-perform', 'Performing and composing', 'Performing', 'Perform and compose simple music using voices and instruments.', 'Describe and respond to music from different traditions.'),
  ], { yearHint: 'PS3 · suggested Years 4–6' }),
];

/* --------------------------------- PS4 --------------------------------- */

export const walesPs4SkeletonCourses: Course[] = [
  C('wales-ps4', 'english', 'Languages, Literacy and Communication — Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Language, literature and oracy for lower secondary learners. ' + PS, 'lex', AOLE.llc, [
    T('ps4-llc-reading', 'Reading and analysing texts', 'Reading', 'Read, analyse and compare a range of literary and non-fiction texts.', 'Analyse how writers use language to create meaning and effect.'),
    T('ps4-llc-writing', 'Writing for purpose and effect', 'Writing', 'Write extended texts for a range of purposes, adapting style and structure.'),
    T('ps4-llc-oracy', 'Oracy and performance', 'Speaking and listening', 'Present ideas and points of view clearly and respond critically to others.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'biology', 'Biology at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Cells, body systems, genetics and ecosystems for the Science and Technology AoLE. ' + PS, 'ivy', AOLE.sci, [
    T('ps4-bio-cells', 'Cells and body systems', 'Biology', 'Explain how cells, tissues and organs work together in body systems.'),
    T('ps4-bio-genetics', 'Genetics and variation', 'Biology', 'Explain how characteristics are inherited and how variation arises.'),
    T('ps4-bio-ecology', 'Ecosystems and the environment', 'Biology', 'Describe interdependence in ecosystems and how human activity affects them.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'chemistry', 'Chemistry at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Particles, atoms, reactions and the periodic table. ' + PS, 'newton', AOLE.sci, [
    T('ps4-chem-atoms', 'Atoms, elements and compounds', 'Chemistry', 'Describe atoms, elements, compounds and the periodic table.'),
    T('ps4-chem-reactions', 'Reactions and energy', 'Chemistry', 'Describe chemical reactions, acids and alkalis and energy changes.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'physics', 'Physics at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Energy, forces, waves and electricity. ' + PS, 'volt', AOLE.sci, [
    T('ps4-phys-energy', 'Energy, forces and motion', 'Physics', 'Describe energy stores and transfers, forces and motion.'),
    T('ps4-phys-waves', 'Waves, light and electricity', 'Physics', 'Describe waves, light and sound, and simple electric circuits.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'computing', 'Computing at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Computational thinking, programming and digital systems. ' + PS, 'byte', AOLE.sci, [
    T('ps4-comp-thinking', 'Computational thinking and programming', 'Computing', 'Design and write programs using sequence, selection and iteration.', 'Test, debug and improve programs.'),
    T('ps4-comp-systems', 'Systems, data and cybersecurity', 'Computing', 'Explain how computer systems and networks work and how to stay safe online.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'history', 'Humanities — History at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Enquiry, evidence and interpretation in history. ' + PS, 'chronos', AOLE.hum, [
    T('ps4-hist-enquiry', 'Historical enquiry and source evaluation', 'Historical enquiry', 'Evaluate the usefulness and reliability of historical sources.'),
    T('ps4-hist-periods', 'Change over time', 'Chronology', 'Explain causes, consequences and change across different periods.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'geography', 'Humanities — Geography at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Physical and human processes and geographical enquiry. ' + PS, 'terra', AOLE.hum, [
    T('ps4-geog-physical', 'Physical processes and landscapes', 'Physical geography', 'Explain weather, rivers, coasts and ecosystems.'),
    T('ps4-geog-human', 'People, places and sustainability', 'Human geography', 'Explore population, urbanisation and sustainable development.', 'Carry out geographical enquiry and fieldwork.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 're', 'Humanities — Religion, Values and Ethics at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Beliefs, ethics and worldviews, respecting the right to disagree. ' + PS, 'sage', AOLE.hum, [
    T('ps4-re-beliefs', 'Beliefs and worldviews', 'Religion, values and ethics', 'Explore beliefs, practices and worldviews and how they shape people’s lives.'),
    T('ps4-re-ethics', 'Ethics and ethical decision-making', 'Ethics', 'Explore ethical questions and the values that guide decisions.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'art', 'Expressive Arts — Art at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Developing skills and ideas in art. ' + PS, 'pixel', AOLE.arts, [
    T('ps4-art-create', 'Creating art and design work', 'Creating', 'Develop creative ideas and skills using a range of materials and techniques.', 'Evaluate and refine creative work.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'music', 'Expressive Arts — Music at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Performing, composing and appraising music. ' + PS, 'melody', AOLE.arts, [
    T('ps4-music-perform', 'Performing and composing', 'Performing', 'Perform and compose music in a range of styles.', 'Analyse and evaluate music from different traditions.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'pe', 'Health and Well-being — Physical Education at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Physical literacy, health and wellbeing. ' + PS, 'dash', AOLE.health, [
    T('ps4-pe-health', 'Physical literacy and wellbeing', 'Physical health', 'Develop movement skills, fitness and tactics in a range of activities.', 'Understand how physical activity supports health and wellbeing.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'french', 'Languages, Literacy and Communication — French at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'International languages: French for lower secondary learners. ' + PS, 'mira', AOLE.llc, [
    T('ps4-french-basics', 'Talking about yourself and daily life', 'Speaking and writing', 'Talk about yourself, family, school and free time in French.', 'Use the present tense and give opinions with reasons.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'spanish', 'Languages, Literacy and Communication — Spanish at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'International languages: Spanish for lower secondary learners. ' + PS, 'mira', AOLE.llc, [
    T('ps4-spanish-basics', 'Talking about yourself and daily life', 'Speaking and writing', 'Talk about yourself, family, school and free time in Spanish.', 'Use the present tense and give opinions with reasons.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
  C('wales-ps4', 'welsh', 'Languages, Literacy and Communication — Welsh at Progression Step 4', 'Curriculum for Wales · PS4 · age 14', 'Cymraeg: language, literature and oracy. ' + PS, 'mira', AOLE.llc, [
    T('ps4-welsh-basics', 'Communicating in Welsh', 'Speaking and writing', 'Talk about yourself, everyday life and interests in Welsh.', 'Read simple Welsh texts and write short passages.'),
  ], { yearHint: 'PS4 · suggested Years 7–9' }),
];

/* ------------------------------- PS5 & Post-16 ------------------------------- */

export const walesPs5Courses: Course[] = [
  C('wales-ps5', 'english', 'GCSE English Language and Literature (WJEC)', 'Progression Step 5 · WJEC made-for-Wales qualification', 'Mapped to the WJEC made-for-Wales GCSE English Language and Literature (Single and Double Award). Lessons are in development.', 'lex', AOLE.llc, [
    T('wales-ps5-eng-reading', 'Reading and analysis', 'Reading', 'Analyse language, structure and form in literary and non-fiction texts.', 'Compare texts and evaluate writers’ craft.'),
    T('wales-ps5-eng-writing', 'Writing: purpose, audience and accuracy', 'Writing', 'Write creatively and transactionally with accuracy and effect.'),
    T('wales-ps5-eng-oracy', 'Oracy and spoken language', 'Oracy', 'Present, discuss and respond in spoken language tasks.'),
  ], { yearHint: 'PS5 · suggested Years 10–11', specs: ['wjec-gcse-english-lang-lit'] }),
  C('wales-ps5', 'science', 'GCSE The Sciences (Double Award) (WJEC)', 'Progression Step 5 · WJEC made-for-Wales qualification', 'Mapped to the WJEC made-for-Wales GCSE The Sciences (Double Award). Lessons are in development.', 'ivy', AOLE.sci, [
    T('wales-ps5-sci-biology', 'Biology: cells, systems, genetics and ecosystems', 'Biology', 'Explain cells, body systems, inheritance and ecosystems.', 'Evaluate scientific evidence and practical methods.'),
    T('wales-ps5-sci-chemistry', 'Chemistry: matter, reactions and Earth', 'Chemistry', 'Explain atomic structure, bonding, reactions and the Earth’s resources.'),
    T('wales-ps5-sci-physics', 'Physics: energy, forces, waves and electricity', 'Physics', 'Apply energy, forces, waves, electricity and space physics.'),
  ], { yearHint: 'PS5 · suggested Years 10–11', specs: ['wjec-gcse-sciences'] }),
];

export const walesPost16Courses: Course[] = [
  C('wales-post16', 'maths', 'A-Level Mathematics', 'Post-16 · Years 12–13', 'A-Level Mathematics delivered through designated qualifications (AQA, Pearson Edexcel) in Wales. Lessons are in development.', 'felix', AOLE.maths, [
    T('wales-p16-maths-pure', 'Pure mathematics', 'Pure', 'Use algebra, functions, coordinate geometry, calculus and vectors.'),
    T('wales-p16-maths-applied', 'Statistics and mechanics', 'Applied', 'Apply statistics, probability, kinematics and forces.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-maths', 'edexcel-a-level-maths'] }),
  C('wales-post16', 'biology', 'A-Level Biology', 'Post-16 · Years 12–13', 'A-Level Biology delivered through designated qualifications in Wales. Lessons are in development.', 'ivy', AOLE.sci, [
    T('wales-p16-bio', 'Cells, genetics, ecosystems and practical skills', 'Biology', 'Explain biological molecules, cells, genetics, evolution and ecosystems.', 'Apply practical and investigative skills.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-biology'] }),
  C('wales-post16', 'chemistry', 'A-Level Chemistry', 'Post-16 · Years 12–13', 'A-Level Chemistry delivered through designated qualifications in Wales. Lessons are in development.', 'newton', AOLE.sci, [
    T('wales-p16-chem', 'Physical, inorganic and organic chemistry', 'Chemistry', 'Explain bonding, energetics, kinetics, equilibria and organic mechanisms.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-chemistry'] }),
  C('wales-post16', 'physics', 'A-Level Physics', 'Post-16 · Years 12–13', 'A-Level Physics delivered through designated qualifications in Wales. Lessons are in development.', 'volt', AOLE.sci, [
    T('wales-p16-phys', 'Particles, mechanics, electricity and fields', 'Physics', 'Apply mechanics, waves, electricity, fields and nuclear physics.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-physics'] }),
  C('wales-post16', 'psychology', 'A-Level Psychology', 'Post-16 · Years 12–13', 'A-Level Psychology delivered through designated qualifications in Wales. Lessons are in development.', 'echo', AOLE.health, [
    T('wales-p16-psych', 'Introductory topics, psychology in context and options', 'Psychology', 'Explain social influence, memory, attachment, approaches and research methods.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-psychology'] }),
  C('wales-post16', 'french', 'A-Level French', 'Post-16 · Years 12–13', 'A-Level French delivered through designated qualifications in Wales. Lessons are in development.', 'mira', AOLE.llc, [
    T('wales-p16-french', 'Social issues, politics, culture and research', 'French', 'Discuss social and political culture in French and analyse film and literature.', 'Carry out an individual research project.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-french'] }),
];
