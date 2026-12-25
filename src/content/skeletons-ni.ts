import { course, mt } from './builders';
import type { Course, Topic } from './types';

const NI = 'https://ccea.org.uk/curriculum/overview';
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
  extra: { specs?: string[]; yearHint?: string; sources?: string[] } = {},
): Course {
  const stage = stageId.replace(/^ni-/, '');
  return course({
    id: `ni-${stage}-${subjectId}`,
    nation: 'ni',
    stageId,
    subjectId,
    title,
    subtitle,
    description,
    group,
    tutorId,
    topics,
    sources: [NI],
    ...extra,
  });
}

const NI_NA = 'Mapped to the Northern Ireland Curriculum. Lessons are in development.';

export const niPrimaryCourses: Course[] = [
  C('ni-ks1', 'english', 'Language and Literacy — Key Stage 1', 'Northern Ireland Curriculum · P3–P4', 'Talking, listening, reading and writing for Key Stage 1. ' + NI_NA, 'lex', 'Language and Literacy', [
    T('ni-ks1-eng-talking', 'Talking and listening', 'Oracy', 'Listen and respond to stories, instructions and others in the class.', 'Talk about experiences, thoughts and feelings.'),
    T('ni-ks1-eng-reading', 'Reading', 'Reading', 'Read simple texts and understand what has been read.', 'Use phonics and context to read unfamiliar words.'),
    T('ni-ks1-eng-writing', 'Writing', 'Writing', 'Write simple sentences and short texts to communicate ideas.'),
  ], { yearHint: 'P3–P4' }),
  C('ni-ks1', 'world-around-us', 'The World Around Us — Key Stage 1', 'Northern Ireland Curriculum · P3–P4', 'Interacting with the world: geography, history, science and technology. ' + NI_NA, 'terra', 'The World Around Us', [
    T('ni-ks1-wau-interdependence', 'Interdependence and place', 'Interdependence; Place', 'Explore living things, their needs and the place where you live.', 'Identify features of the local area and how people use it.'),
    T('ni-ks1-wau-movement', 'Movement, energy and change', 'Movement and energy; Change over time', 'Explore forces, materials, weather and seasonal changes.', 'Talk about how things change over time.'),
  ], { yearHint: 'P3–P4' }),
  C('ni-ks1', 'art', 'The Arts — Art and Design at Key Stage 1', 'Northern Ireland Curriculum · P3–P4', 'Exploring art through drawing, colour, craft and looking at artworks. ' + NI_NA, 'pixel', 'The Arts', [
    T('ni-ks1-art-making', 'Creating and responding', 'Art and design', 'Explore and use a range of materials and techniques to make artworks.', 'Look at and respond to artworks and objects.'),
  ], { yearHint: 'P3–P4' }),
  C('ni-ks1', 'pe', 'Physical Education — Key Stage 1', 'Northern Ireland Curriculum · P3–P4', 'Movement skills, games, dance and healthy living. ' + NI_NA, 'dash', 'Physical Education', [
    T('ni-ks1-pe-move', 'Movement and games', 'Physical development', 'Develop fundamental movement skills through play, games and dance.', 'Explore how physical activity keeps us healthy.'),
  ], { yearHint: 'P3–P4' }),
  C('ni-ks2', 'english', 'Language and Literacy — Key Stage 2', 'Northern Ireland Curriculum · P5–P7', 'Talking, listening, reading and writing for Key Stage 2. ' + NI_NA, 'lex', 'Language and Literacy', [
    T('ni-ks2-eng-reading', 'Reading comprehension and inference', 'Reading', 'Retrieve information and make inferences from a range of texts.', 'Read for pleasure and explore how words and phrases create meaning.'),
    T('ni-ks2-eng-writing', 'Writing for purpose and audience', 'Writing', 'Write clear, organised texts for different purposes.', 'Use punctuation, spelling and grammar accurately.'),
    T('ni-ks2-eng-oracy', 'Talking and listening', 'Oracy', 'Present ideas clearly and take part in discussions and drama.'),
  ], { yearHint: 'P5–P7' }),
  C('ni-ks2', 'world-around-us', 'The World Around Us — Key Stage 2', 'Northern Ireland Curriculum · P5–P7', 'Geography, history, science and technology through enquiry. ' + NI_NA, 'terra', 'The World Around Us', [
    T('ni-ks2-wau-place', 'Interdependence and place', 'Interdependence; Place', 'Explore living things, ecosystems and human impact on the environment.', 'Investigate places and how they change over time.'),
    T('ni-ks2-wau-energy', 'Movement, energy and change', 'Movement and energy; Change over time', 'Investigate forces, energy, materials and Earth and space.', 'Explore how people and places have changed over time.'),
  ], { yearHint: 'P5–P7' }),
  C('ni-ks2', 'art', 'The Arts — Art and Design at Key Stage 2', 'Northern Ireland Curriculum · P5–P7', 'Developing ideas and skills in art and craft. ' + NI_NA, 'pixel', 'The Arts', [
    T('ni-ks2-art-making', 'Creating and responding', 'Art and design', 'Develop ideas and improve skills in drawing, painting, sculpture and craft.', 'Respond to artists’ work with appropriate vocabulary.'),
  ], { yearHint: 'P5–P7' }),
  C('ni-ks2', 'music', 'The Arts — Music at Key Stage 2', 'Northern Ireland Curriculum · P5–P7', 'Singing, playing, composing and listening. ' + NI_NA, 'melody', 'The Arts', [
    T('ni-ks2-music-making', 'Performing, composing and listening', 'Music', 'Perform and compose simple music using voices and instruments.', 'Listen to and respond to music of different styles.'),
  ], { yearHint: 'P5–P7' }),
  C('ni-ks2', 'pe', 'Physical Education — Key Stage 2', 'Northern Ireland Curriculum · P5–P7', 'Movement skills, games, athletics and dance. ' + NI_NA, 'dash', 'Physical Education', [
    T('ni-ks2-pe-move', 'Movement and physical activity', 'Physical development', 'Develop skills and tactics in games, athletics, dance and gymnastics.'),
  ], { yearHint: 'P5–P7' }),
  C('ni-ks2', 're', 'Religious Education — Key Stage 2', 'Northern Ireland Curriculum · P5–P7', 'RE following the Northern Ireland core syllabus commonly used in schools. ' + NI_NA, 'sage', 'Religious Education', [
    T('ni-ks2-re-beliefs', 'Beliefs, practices and values', 'Religious education', 'Explore beliefs, stories and practices from the main religions.', 'Explore values, morality and respect for others.'),
  ], { yearHint: 'P5–P7' }),
];

export const niKs3SkeletonCourses: Course[] = [
  C('ni-ks3', 'english', 'Language and Literacy — English at Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Reading, writing, talking and listening, including media education. ' + NI_NA, 'lex', 'Language and Literacy', [
    T('ni-ks3-eng-reading', 'Reading and media', 'Reading', 'Analyse language, structure and meaning in fiction, non-fiction and media texts.', 'Explore how writers and media creators create effects.'),
    T('ni-ks3-eng-writing', 'Writing for purpose and audience', 'Writing', 'Write extended texts with accuracy, variety and effect.'),
    T('ni-ks3-eng-oracy', 'Talking and listening', 'Oracy', 'Present ideas and points of view and respond to others.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'science', 'Science at Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Biology, chemistry and physics within Science and Technology. ' + NI_NA, 'ivy', 'Science and Technology', [
    T('ni-ks3-sci-biology', 'Living organisms and life processes', 'Biology', 'Explain cells, body systems, nutrition and reproduction.'),
    T('ni-ks3-sci-chemistry', 'Matter and chemical reactions', 'Chemistry', 'Describe particles, atoms, elements and reactions.'),
    T('ni-ks3-sci-physics', 'Forces, energy and electricity', 'Physics', 'Apply ideas about forces, energy, waves and electric circuits.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'geography', 'Environment and Society — Geography', 'Northern Ireland Curriculum · Years 8–10', 'Local, national and global geography. ' + NI_NA, 'terra', 'Environment and Society', [
    T('ni-ks3-geog-local', 'Our place and the UK', 'Place', 'Explore the local area, Northern Ireland, the UK and Europe.', 'Carry out fieldwork and use maps and GIS.'),
    T('ni-ks3-geog-world', 'Physical and human geography', 'Physical and human geography', 'Explain physical processes, population, settlement and development.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'history', 'Environment and Society — History', 'Northern Ireland Curriculum · Years 8–10', 'Historical skills and significant periods and events. ' + NI_NA, 'chronos', 'Environment and Society', [
    T('ni-ks3-hist-skills', 'Historical enquiry and source skills', 'Historical enquiry', 'Use sources critically to investigate the past and understand interpretations.'),
    T('ni-ks3-hist-periods', 'Significant periods and events', 'Chronology', 'Study key events in Northern Ireland, Irish, British and world history.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'french', 'Modern Languages — French at Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Speaking, listening, reading and writing French. ' + NI_NA, 'mira', 'Modern Languages', [
    T('ni-ks3-french-basics', 'Talking about yourself', 'Speaking and writing', 'Talk about yourself, family, hobbies and school in French.', 'Use the present tense and give opinions.'),
    T('ni-ks3-french-culture', 'Everyday life and culture', 'Reading and listening', 'Read and listen to French texts on everyday topics and explore culture, including Irish/French connections.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'spanish', 'Modern Languages — Spanish at Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Speaking, listening, reading and writing Spanish. ' + NI_NA, 'mira', 'Modern Languages', [
    T('ni-ks3-spanish-basics', 'Talking about yourself', 'Speaking and writing', 'Talk about yourself, family, hobbies and school in Spanish.', 'Use the present tense and give opinions.'),
    T('ni-ks3-spanish-culture', 'Everyday life and culture', 'Reading and listening', 'Read and listen to Spanish texts on everyday topics and explore Hispanic culture.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'art', 'The Arts — Art and Design at Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Skills, creativity and evaluation in art and design. ' + NI_NA, 'pixel', 'The Arts', [
    T('ni-ks3-art-making', 'Creating and evaluating', 'Art and design', 'Develop ideas using a range of media, techniques and processes.', 'Evaluate creative work and relate it to artists and designers.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'music', 'The Arts — Music at Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Performing, composing and listening. ' + NI_NA, 'melody', 'The Arts', [
    T('ni-ks3-music', 'Performing, composing and listening', 'Music', 'Perform and compose music in a range of styles.', 'Analyse and appreciate music from different traditions.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'drama', 'The Arts — Drama at Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Creating, performing and responding to drama. ' + NI_NA, 'nova', 'The Arts', [
    T('ni-ks3-drama', 'Creating, performing and responding', 'Drama', 'Devise and perform drama and explore scripted plays.', 'Respond to and evaluate drama performance.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'pe', 'Physical Education — Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Health and fitness, sports and physical activity. ' + NI_NA, 'dash', 'Physical Education', [
    T('ni-ks3-pe', 'Healthy active lifestyles and sport', 'Physical development', 'Develop fitness, skills and tactics in a range of sports and activities.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 're', 'Religious Education — Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Beliefs, practices and ethics in the main religions. ' + NI_NA, 'sage', 'Religious Education', [
    T('ni-ks3-re', 'Beliefs, practices and ethics', 'Religious education', 'Explore beliefs and practices of the main religions and ethical questions.'),
  ], { yearHint: 'Years 8–10' }),
  C('ni-ks3', 'llw', 'Learning for Life and Work — Key Stage 3', 'Northern Ireland Curriculum · Years 8–10', 'Employability, Local and Global Citizenship, and Personal Development. ' + NI_NA, 'civic', 'Learning for Life and Work', [
    T('ni-ks3-llw-employability', 'Employability', 'Employability', 'Explore careers, work and enterprise skills.'),
    T('ni-ks3-llw-citizenship', 'Local and Global Citizenship', 'Citizenship', 'Explore diversity, rights, equality, democracy and active citizenship.'),
    T('ni-ks3-llw-personal', 'Personal Development', 'Personal development', 'Explore health, relationships, emotional wellbeing and personal finance.'),
  ], { yearHint: 'Years 8–10' }),
];

/* ------------------------------ Key Stage 4 & Post-16 ------------------------------ */

const KS4_NOTE = 'Mapped to the CCEA GCSE specification. Lessons are in development. CCEA is the local board; AQA, OCR, Pearson Edexcel and WJEC/Eduqas are also available in Northern Ireland — mapping for those boards is in progress.';

export const niKs4Courses: Course[] = [
  C('ni-ks4', 'english', 'GCSE English Language (CCEA)', 'Key Stage 4 · Years 11–12 · CCEA 5030', KS4_NOTE, 'lex', 'Language and Literacy', [
    T('ni-gcse-eng-reading', 'Reading and analysing texts', 'Reading', 'Analyse language, structure and form in literary and non-fiction texts.', 'Compare texts and evaluate writers’ craft.'),
    T('ni-gcse-eng-writing', 'Writing and spoken language', 'Writing', 'Write accurately and effectively for purpose and audience.', 'Take part in spoken language activities.'),
  ], { yearHint: 'Years 11–12', specs: ['ccea-gcse-english-language'], sources: ['https://ccea.org.uk/english-language'] }),
  C('ni-ks4', 'biology', 'GCSE Biology (CCEA)', 'Key Stage 4 · Years 11–12 · CCEA 1010', KS4_NOTE, 'ivy', 'Science and Technology', [
    T('ni-gcse-bio-cells', 'Cells, living processes and biodiversity', 'Biology', 'Describe cells, living processes, nutrition and biodiversity.'),
    T('ni-gcse-bio-systems', 'Body systems, genetics, microorganisms and health', 'Biology', 'Explain body systems, inheritance, microorganisms and health.'),
  ], { yearHint: 'Years 11–12', specs: ['ccea-gcse-biology'], sources: ['https://ccea.org.uk/biology'] }),
  C('ni-ks4', 'chemistry', 'GCSE Chemistry (CCEA)', 'Key Stage 4 · Years 11–12 · CCEA 1110', KS4_NOTE, 'newton', 'Science and Technology', [
    T('ni-gcse-chem-atoms', 'Atomic structure, bonding and the periodic table', 'Chemistry', 'Explain atomic structure, bonding and periodic trends.'),
    T('ni-gcse-chem-reactions', 'Chemical reactions, rates and organic chemistry', 'Chemistry', 'Explain rates, acids and bases, energy changes and organic chemistry.'),
  ], { yearHint: 'Years 11–12', specs: ['ccea-gcse-chemistry'], sources: ['https://ccea.org.uk/chemistry'] }),
  C('ni-ks4', 'physics', 'GCSE Physics (CCEA)', 'Key Stage 4 · Years 11–12 · CCEA 1210', KS4_NOTE, 'volt', 'Science and Technology', [
    T('ni-gcse-phys-motion', 'Motion, forces and energy', 'Physics', 'Apply kinematics, forces, momentum and energy.'),
    T('ni-gcse-phys-waves', 'Waves, electricity and nuclear physics', 'Physics', 'Explain waves, electricity, magnetism and radioactivity.'),
  ], { yearHint: 'Years 11–12', specs: ['ccea-gcse-physics'], sources: ['https://ccea.org.uk/physics'] }),
  C('ni-ks4', 'history', 'GCSE History (CCEA)', 'Key Stage 4 · Years 11–12 · CCEA 4010', KS4_NOTE, 'chronos', 'Environment and Society', [
    T('ni-gcse-hist-studies', 'Historical studies and source enquiry', 'History', 'Investigate key periods in Northern Ireland, Irish, British and European history.', 'Evaluate sources and write extended explanations.'),
  ], { yearHint: 'Years 11–12', specs: ['ccea-gcse-history'], sources: ['https://ccea.org.uk/history'] }),
  C('ni-ks4', 'geography', 'GCSE Geography (CCEA)', 'Key Stage 4 · Years 11–12 · CCEA 3910', KS4_NOTE, 'terra', 'Environment and Society', [
    T('ni-gcse-geog-physical', 'Physical geography', 'Geography', 'Explain landscapes, weather, rivers and ecosystems.'),
    T('ni-gcse-geog-human', 'Human geography and fieldwork', 'Geography', 'Explain population, settlement, development and carry out fieldwork.'),
  ], { yearHint: 'Years 11–12', specs: ['ccea-gcse-geography'], sources: ['https://ccea.org.uk/key-stage-4/gcse/subjects/gcse-geography-2017'] }),
  C('ni-ks4', 'computing', 'GCSE Digital Technology (CCEA)', 'Key Stage 4 · Years 11–12 · CCEA 2650', KS4_NOTE, 'byte', 'Science and Technology', [
    T('ni-gcse-dt-systems', 'Digital systems and data', 'Digital technology', 'Describe digital systems, data representation, networks and cybersecurity.'),
    T('ni-gcse-dt-programming', 'Programming and development', 'Digital technology', 'Design, develop and test programs and digital solutions.'),
  ], { yearHint: 'Years 11–12', specs: ['ccea-gcse-digital-technology'], sources: ['https://ccea.org.uk/digital-technology'] }),
];

export const niPost16SkeletonCourses: Course[] = [
  C('ni-post16', 'biology', 'A-Level Biology', 'Post-16 · Years 13–14', 'A-Level Biology in Northern Ireland. CCEA and other boards (for example AQA) are available. Lessons are in development.', 'ivy', 'Science and Technology', [
    T('ni-p16-bio', 'Cells, genetics, ecosystems and practical skills', 'Biology', 'Explain cells, biological molecules, genetics, evolution and ecosystems.'),
  ], { yearHint: 'Years 13–14', specs: ['aqa-a-level-biology'], sources: ['https://ccea.org.uk/biology'] }),
  C('ni-post16', 'chemistry', 'A-Level Chemistry', 'Post-16 · Years 13–14', 'A-Level Chemistry in Northern Ireland. CCEA and other boards (for example AQA) are available. Lessons are in development.', 'newton', 'Science and Technology', [
    T('ni-p16-chem', 'Physical, inorganic and organic chemistry', 'Chemistry', 'Explain bonding, energetics, kinetics, equilibria and organic chemistry.'),
  ], { yearHint: 'Years 13–14', specs: ['aqa-a-level-chemistry'], sources: ['https://ccea.org.uk/chemistry'] }),
  C('ni-post16', 'physics', 'A-Level Physics', 'Post-16 · Years 13–14', 'A-Level Physics in Northern Ireland. CCEA and other boards (for example AQA) are available. Lessons are in development.', 'volt', 'Science and Technology', [
    T('ni-p16-phys', 'Particles, mechanics, electricity and fields', 'Physics', 'Apply mechanics, waves, electricity, fields and nuclear physics.'),
  ], { yearHint: 'Years 13–14', specs: ['aqa-a-level-physics'], sources: ['https://ccea.org.uk/physics'] }),
];
