import { course, mt } from './builders';
import type { Course, Topic } from './types';

const NC = 'https://www.gov.uk/government/publications/national-curriculum-in-england-framework-for-key-stages-1-to-4';

const T = (id: string, title: string, strand: string, ...objectives: string[]): Topic => mt(id, title, strand, objectives);

function C(
  stageId: string,
  subjectId: string,
  title: string,
  subtitle: string,
  description: string,
  tutorId: string,
  topics: Topic[],
  extra: { specs?: string[]; group?: string; yearHint?: string } = {},
): Course {
  const stage = stageId.replace(/^eng-/, '');
  return course({
    id: `eng-${stage}-${subjectId}`,
    nation: 'england',
    stageId,
    subjectId,
    title,
    subtitle,
    description,
    tutorId,
    topics,
    sources: [NC],
    ...extra,
  });
}

/* ------------------------------- Key Stage 1 ------------------------------- */

export const engKs1Courses: Course[] = [
  C('eng-ks1', 'maths', 'KS1 Mathematics', 'Key Stage 1 · Years 1–2', 'Early number, shape and measure mapped to the Key Stage 1 National Curriculum.', 'felix', [
    T('ks1-number', 'Number and place value', 'Number', 'Count to and across 100, forwards and backwards.', 'Count in steps of 2, 5 and 10; read and write numbers to 100.'),
    T('ks1-add-sub', 'Addition and subtraction', 'Number', 'Represent and use number bonds and related subtraction facts within 20.', 'Add and subtract one-digit and two-digit numbers to 20.'),
    T('ks1-mult-div', 'Multiplication and division', 'Number', 'Count in twos, fives and tens.', 'Understand multiplication as equal groups and simple sharing.'),
    T('ks1-fractions', 'Fractions', 'Number', 'Recognise, find and name a half and a quarter of objects, shapes and quantities.'),
    T('ks1-measure', 'Measurement', 'Measurement', 'Compare, describe and measure lengths, heights, mass, capacity, time and money.'),
    T('ks1-geometry', 'Properties of shapes', 'Geometry', 'Recognise, name and describe common 2D and 3D shapes.', 'Describe position, direction and movement.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'english', 'KS1 English', 'Key Stage 1 · Years 1–2', 'Reading, writing, speaking and listening for the first years of school.', 'lex', [
    T('ks1-phonics', 'Phonics and spoken language', 'Reading — word reading', 'Apply phonic knowledge to decode words.', 'Listen and respond to adults and peers; speak clearly.'),
    T('ks1-reading', 'Reading comprehension', 'Reading — comprehension', 'Understand what is read and discuss events in simple texts.', 'Retell familiar stories and join in with predictable phrases.'),
    T('ks1-writing', 'Writing: transcription and composition', 'Writing', 'Write sentences by saying out loud what you are going to write.', 'Use a capital letter and full stop; spell common words correctly.'),
    T('ks1-vocab', 'Vocabulary and grammar', 'Writing — vocabulary, grammar and punctuation', 'Use joining words such as “and” and use the past and present tense.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'science', 'KS1 Science', 'Key Stage 1 · Years 1–2', 'Exploring plants, animals, materials and the seasons.', 'ivy', [
    T('ks1-plants', 'Plants', 'Biology', 'Identify and name common plants, including deciduous and evergreen trees.', 'Describe how plants grow from seeds and bulbs.'),
    T('ks1-animals', 'Animals, including humans', 'Biology', 'Identify and name common animals, including fish, amphibians, reptiles, birds and mammals.', 'Describe the basic needs of animals and humans for survival.'),
    T('ks1-materials', 'Everyday materials', 'Chemistry', 'Distinguish between objects and the materials they are made from.', 'Describe simple physical properties of everyday materials.'),
    T('ks1-seasons', 'Seasonal changes', 'Physics', 'Observe changes across the four seasons and describe the weather associated with them.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'history', 'KS1 History', 'Key Stage 1 · Years 1–2', 'Learning about change, significant people and events in the past.', 'chronos', [
    T('ks1-living-memory', 'Changes within living memory', 'Chronology', 'Identify changes in national life within living memory and talk about them.'),
    T('ks1-events', 'Events beyond living memory', 'Events', 'Learn about significant national or global events, such as the Great Fire of London.'),
    T('ks1-people', 'Lives of significant individuals', 'People', 'Compare the lives of significant people from different periods.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'geography', 'KS1 Geography', 'Key Stage 1 · Years 1–2', 'Local places, the UK and the wider world.', 'terra', [
    T('ks1-local', 'Our local area', 'Place knowledge', 'Use simple fieldwork and observational skills to study the school and its grounds.', 'Use simple maps and plans to identify features.'),
    T('ks1-uk', 'The United Kingdom', 'Locational knowledge', 'Name and locate the four countries of the UK and their capital cities.', 'Identify the surrounding seas of the UK.'),
    T('ks1-world', 'The wider world', 'Locational knowledge', 'Name the seven continents and five oceans.', 'Compare weather and seasons in the UK with a contrasting place.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'computing', 'KS1 Computing', 'Key Stage 1 · Years 1–2', 'First steps with algorithms and using technology safely.', 'byte', [
    T('ks1-algorithms', 'Algorithms', 'Computational thinking', 'Understand what an algorithm is and follow simple instructions.', 'Create and follow a simple sequence of steps.'),
    T('ks1-programs', 'Creating and debugging simple programs', 'Programming', 'Create and debug a simple program using blocks or a floor robot.'),
    T('ks1-online-safety', 'Using technology safely and respectfully', 'Online safety', 'Keep personal information private and identify where to go for help.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'art', 'KS1 Art & Design', 'Key Stage 1 · Years 1–2', 'Exploring ideas through drawing, painting, sculpture and craft.', 'pixel', [
    T('ks1-art-making', 'Creating art', 'Creating', 'Use a range of materials and techniques to develop and share ideas.', 'Draw, paint and sculpt using colour, pattern and texture.'),
    T('ks1-artists', 'Great artists and designers', 'Evaluating', 'Look at and talk about the work of artists, craft makers and designers.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'dt', 'KS1 Design & Technology', 'Key Stage 1 · Years 1–2', 'Designing, making and evaluating simple products.', 'sketch', [
    T('ks1-dt-design', 'Design and make', 'Design', 'Design purposeful, functional products based on simple design criteria.', 'Make a product using tools and materials safely.'),
    T('ks1-dt-evaluate', 'Evaluate and explore', 'Evaluate', 'Evaluate a product against its design criteria.', 'Explore structures, mechanisms and simple food preparation.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'music', 'KS1 Music', 'Key Stage 1 · Years 1–2', 'Singing, playing, listening and creating music.', 'melody', [
    T('ks1-music-perform', 'Performing', 'Performing', 'Use voices expressively and creatively by singing songs and speaking chants.', 'Play tuned and untuned instruments musically.'),
    T('ks1-music-listen', 'Listening and exploring', 'Listening', 'Listen to and understand a range of live and recorded music.', 'Experiment with sounds and create simple musical patterns.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 'pe', 'KS1 Physical Education', 'Key Stage 1 · Years 1–2', 'Movement skills, games, dance and gymnastics.', 'dash', [
    T('ks1-pe-movement', 'Fundamental movement skills', 'Movement', 'Master basic movements including running, jumping, throwing and catching.', 'Develop balance, agility and coordination.'),
    T('ks1-pe-sport', 'Games, dance and gymnastics', 'Physical activity', 'Participate in team games and perform simple dance and gymnastic sequences.'),
  ], { yearHint: 'Years 1–2' }),
  C('eng-ks1', 're', 'KS1 Religious Education', 'Key Stage 1 · Years 1–2', 'Early RE mapped to the areas commonly covered by locally agreed syllabuses in England.', 'sage', [
    T('ks1-re-belonging', 'Belonging and communities', 'Beliefs and practices', 'Explore how people belong to families, communities and faith groups.'),
    T('ks1-re-stories', 'Stories and celebrations', 'Beliefs and practices', 'Listen to stories from religions and explore festivals and celebrations.'),
    T('ks1-re-values', 'Values and behaviour', 'Ethics', 'Explore ideas of right and wrong, kindness and caring for others.'),
  ], { yearHint: 'Years 1–2' }),
];

/* ------------------------------- Key Stage 2 ------------------------------- */

export const engKs2Courses: Course[] = [
  C('eng-ks2', 'science', 'KS2 Science', 'Key Stage 2 · Years 3–6', 'Working scientifically across biology, chemistry and physics topics.', 'ivy', [
    T('ks2-working-scientifically', 'Working scientifically', 'Working scientifically', 'Use different types of scientific enquiries to answer questions.', 'Record findings and report conclusions using simple tables, charts and keys.'),
    T('ks2-plants', 'Plants', 'Biology', 'Identify and describe the functions of different parts of flowering plants.', 'Explore the requirements of plants for life and growth.'),
    T('ks2-animals', 'Animals, including humans', 'Biology', 'Describe the simple functions of the basic parts of the digestive system and the circulatory system.', 'Identify how living things are classified into broad groups.'),
    T('ks2-materials', 'Properties and changes of materials', 'Chemistry', 'Compare and group materials based on their properties.', 'Explain reversible and irreversible changes, including dissolving and burning.'),
    T('ks2-earth-space', 'Earth and space', 'Physics', 'Describe the movement of the Earth and other planets relative to the Sun.', 'Describe the Sun, Earth and Moon as approximately spherical bodies.'),
    T('ks2-forces', 'Forces', 'Physics', 'Explain that unsupported objects fall towards the Earth because of gravity.', 'Identify the effects of air resistance, water resistance and friction.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'history', 'KS2 History', 'Key Stage 2 · Years 3–6', 'From the Stone Age to 1066, ancient civilisations and a local study.', 'chronos', [
    T('ks2-britain', 'Britain from the Stone Age to 1066', 'British history', 'Changes in Britain from the Stone Age to the Iron Age.', 'The Roman Empire and its impact on Britain, Anglo-Saxons and Vikings.'),
    T('ks2-civilisations', 'Ancient civilisations', 'World history', 'Study the achievements of an ancient civilisation, such as Ancient Egypt, Sumer or the Indus Valley.'),
    T('ks2-local-history', 'A local history study', 'Local history', 'Study a local site, event or person and how it changed over time.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'geography', 'KS2 Geography', 'Key Stage 2 · Years 3–6', 'Locating the world, UK regions, physical geography and fieldwork.', 'terra', [
    T('ks2-world-locational', 'Locating the world', 'Locational knowledge', 'Locate the world’s countries, focusing on Europe and North and South America.', 'Identify latitude, longitude, hemispheres and the Equator.'),
    T('ks2-uk-regions', 'UK regions and counties', 'Place knowledge', 'Name and locate counties, cities and regions of the UK and their characteristics.'),
    T('ks2-physical', 'Physical geography', 'Physical geography', 'Describe and understand rivers, mountains, the water cycle and climate zones.', 'Describe how mountains, volcanoes and earthquakes are formed.'),
    T('ks2-human-fieldwork', 'Human geography and fieldwork', 'Human geography', 'Describe types of settlement, land use and economic activity.', 'Use maps, atlases and fieldwork to observe and record features.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'computing', 'KS2 Computing', 'Key Stage 2 · Years 3–6', 'Programming, data, networks and staying safe online.', 'byte', [
    T('ks2-programming', 'Algorithms and programming', 'Programming', 'Design, write and debug programs that accomplish specific goals.', 'Use sequence, selection and repetition in programs.'),
    T('ks2-data', 'Data and information', 'Data', 'Collect, organise and present data using tables, charts and databases.'),
    T('ks2-networks', 'Computer networks and the internet', 'Networks', 'Understand how networks work and how the internet provides services such as the web.'),
    T('ks2-safety', 'Online safety', 'Online safety', 'Use technology safely, respectfully and responsibly.', 'Recognise acceptable and unacceptable online behaviour.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'art', 'KS2 Art & Design', 'Key Stage 2 · Years 3–6', 'Developing techniques in drawing, painting, sculpture and design.', 'pixel', [
    T('ks2-art-techniques', 'Creating and techniques', 'Creating', 'Create sketch books to record observations and develop ideas.', 'Improve mastery of drawing, painting and sculpture techniques.'),
    T('ks2-art-greats', 'Great artists and designers', 'Evaluating', 'Learn about great artists, architects and designers in history and evaluate their work.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'dt', 'KS2 Design & Technology', 'Key Stage 2 · Years 3–6', 'Design, make, evaluate and build technical knowledge.', 'sketch', [
    T('ks2-dt-design-make', 'Design, make and evaluate', 'Design and make', 'Use research and design criteria to design functional products.', 'Select and use tools, materials and techniques safely.'),
    T('ks2-dt-knowledge', 'Technical knowledge and cooking', 'Technical knowledge', 'Apply understanding of structures, mechanical systems and electrical systems.', 'Prepare and cook a variety of mainly savoury dishes.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'music', 'KS2 Music', 'Key Stage 2 · Years 3–6', 'Performing, composing, listening and musical history.', 'melody', [
    T('ks2-music-perform', 'Performing and composing', 'Performing', 'Play and perform in solo and ensemble contexts using voices and instruments.', 'Improvise and compose music for a range of purposes.'),
    T('ks2-music-listen', 'Listening and history', 'Listening', 'Listen with attention to detail and recall sounds.', 'Develop an understanding of the history of music.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'pe', 'KS2 Physical Education', 'Key Stage 2 · Years 3–6', 'Competitive games, athletics, dance, gymnastics and outdoor activity.', 'dash', [
    T('ks2-pe-games', 'Games and athletics', 'Physical activity', 'Play competitive games, applying principles of attacking and defending.', 'Develop flexibility, strength, technique and stamina in athletics.'),
    T('ks2-pe-other', 'Dance, gymnastics and outdoor adventure', 'Physical activity', 'Perform dances and gymnastic sequences.', 'Take part in outdoor and adventurous activity challenges.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 're', 'KS2 Religious Education', 'Key Stage 2 · Years 3–6', 'RE mapped to commonly taught areas of locally agreed syllabuses in England.', 'sage', [
    T('ks2-re-beliefs', 'Beliefs and practices', 'Beliefs and practices', 'Describe and compare beliefs and practices in a range of religions.'),
    T('ks2-re-festivals', 'Festivals, stories and symbols', 'Beliefs and practices', 'Explore festivals, stories and symbols and what they mean to believers.'),
    T('ks2-re-ethics', 'Ethics and values', 'Ethics', 'Discuss questions of right and wrong and the values that guide people.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'french', 'KS2 French', 'Key Stage 2 · Years 3–6', 'A first foreign language: speaking, listening and simple writing in French.', 'mira', [
    T('ks2-french-basics', 'Greetings and the basics', 'Speaking and listening', 'Greet others, introduce yourself and say numbers to 31.', 'Name colours and family members.'),
    T('ks2-french-everyday', 'Everyday language', 'Speaking and listening', 'Talk about school, food and hobbies using simple phrases.', 'Appreciate songs and rhymes in French and explore French culture.'),
  ], { yearHint: 'Years 3–6' }),
  C('eng-ks2', 'spanish', 'KS2 Spanish', 'Key Stage 2 · Years 3–6', 'A first foreign language: speaking, listening and simple writing in Spanish.', 'mira', [
    T('ks2-spanish-basics', 'Greetings and the basics', 'Speaking and listening', 'Greet others, introduce yourself and say numbers to 31.', 'Name colours and family members.'),
    T('ks2-spanish-everyday', 'Everyday language', 'Speaking and listening', 'Talk about school, food and hobbies using simple phrases.', 'Appreciate songs and rhymes in Spanish and explore Spanish-speaking cultures.'),
  ], { yearHint: 'Years 3–6' }),
];

/* ------------------------------- Key Stage 3 ------------------------------- */

export const engKs3Courses: Course[] = [
  C('eng-ks3', 'english', 'KS3 English', 'Key Stage 3 · Years 7–9', 'Reading, writing, grammar and spoken English for lower secondary school.', 'lex', [
    T('ks3-english-reading', 'Reading', 'Reading', 'Read a wide range of fiction, non-fiction, poetry and plays.', 'Understand and analyse how writers use language, structure and form.'),
    T('ks3-english-writing', 'Writing', 'Writing', 'Write accurately, fluently and at length for a range of purposes and audiences.', 'Plan, draft, edit and proofread writing.'),
    T('ks3-english-gps', 'Grammar, punctuation and spelling', 'Writing — transcription', 'Consolidate and apply spelling rules, grammar and punctuation.', 'Use complex sentences and a wide range of punctuation.'),
    T('ks3-english-spoken', 'Spoken English', 'Spoken language', 'Speak confidently in different contexts, including presentations and debate.', 'Listen and respond appropriately to others.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'history', 'KS3 History', 'Key Stage 3 · Years 7–9', 'Chronological British and world history from 1066 to the modern world.', 'chronos', [
    T('ks3-history-medieval', 'Britain 1066–1509', 'British history', 'The Norman Conquest, medieval society, the Church and the Black Death.', 'Magna Carta and the development of Parliament.'),
    T('ks3-history-early-modern', 'Britain 1509–1745', 'British history', 'The Reformation, Tudor and Stuart monarchs, civil war and revolution.'),
    T('ks3-history-industrial', 'Britain 1745–1901', 'British history', 'The Industrial Revolution, the British Empire and social reform.'),
    T('ks3-history-world', 'The twentieth century world', 'World history', 'The First and Second World Wars and the Holocaust.', 'The Cold War and decolonisation.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'geography', 'KS3 Geography', 'Key Stage 3 · Years 7–9', 'UK and world geography, physical and human processes, and fieldwork.', 'terra', [
    T('ks3-geog-uk', 'UK geography and fieldwork', 'Place knowledge', 'Describe and understand key aspects of the UK’s physical and human geography.', 'Undertake geographical fieldwork in the local area.'),
    T('ks3-geog-physical', 'Physical geography', 'Physical geography', 'Weather and climate, rivers, coasts, glaciation and ecosystems.', 'Understand the processes that shape landscapes.'),
    T('ks3-geog-human', 'Human geography', 'Human geography', 'Population, urbanisation, economic activity and development.'),
    T('ks3-geog-world', 'World regions', 'Locational knowledge', 'Study regions of Africa, Asia, the Middle East and Russia.', 'Understand globalisation and its impacts.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'computing', 'KS3 Computing', 'Key Stage 3 · Years 7–9', 'Computational thinking, programming, systems and online safety.', 'byte', [
    T('ks3-comp-algorithms', 'Computational thinking and algorithms', 'Algorithms', 'Use abstraction, decomposition and logic to design algorithms.', 'Represent algorithms with flowcharts and pseudocode.'),
    T('ks3-comp-programming', 'Programming and debugging', 'Programming', 'Write programs using sequence, selection and iteration.', 'Test, debug and refine programs.'),
    T('ks3-comp-systems', 'Computer systems and networks', 'Computer systems', 'Understand hardware, software, data representation and networks.'),
    T('ks3-comp-safety', 'Safe and responsible use', 'Online safety', 'Use technology safely and responsibly, protecting data and wellbeing.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'french', 'KS3 French', 'Key Stage 3 · Years 7–9', 'Building confidence in speaking, listening, reading and writing French.', 'mira', [
    T('ks3-french-id', 'Talking about yourself', 'Speaking and writing', 'Introduce yourself, talk about family, friends and hobbies.', 'Use the present tense of common regular and irregular verbs.'),
    T('ks3-french-daily', 'School and daily life', 'Speaking and reading', 'Talk about school subjects, food, free time and where you live.', 'Give opinions with reasons.'),
    T('ks3-french-grammar', 'Grammar foundations', 'Grammar', 'Use the present tense, negatives, adjectives and question forms.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'spanish', 'KS3 Spanish', 'Key Stage 3 · Years 7–9', 'Building confidence in speaking, listening, reading and writing Spanish.', 'mira', [
    T('ks3-spanish-id', 'Talking about yourself', 'Speaking and writing', 'Introduce yourself, talk about family, friends and hobbies.', 'Use the present tense of common regular and irregular verbs.'),
    T('ks3-spanish-daily', 'School and daily life', 'Speaking and reading', 'Talk about school subjects, food, free time and where you live.', 'Give opinions with reasons.'),
    T('ks3-spanish-grammar', 'Grammar foundations', 'Grammar', 'Use the present tense, negatives, adjectives and question forms.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'art', 'KS3 Art & Design', 'Key Stage 3 · Years 7–9', 'Developing skills and ideas through art, craft and design.', 'pixel', [
    T('ks3-art-skills', 'Creating: techniques and ideas', 'Creating', 'Use a range of techniques to record observations and develop ideas.', 'Increase control and mastery of drawing, painting and sculpture.'),
    T('ks3-art-contexts', 'Artists, movements and evaluation', 'Evaluating', 'Analyse the work of artists and designers from different periods and cultures.', 'Evaluate your own work and make improvements.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'music', 'KS3 Music', 'Key Stage 3 · Years 7–9', 'Performing, composing, listening and musical traditions.', 'melody', [
    T('ks3-music-perform', 'Performing and composing', 'Performing', 'Perform confidently in solo and ensemble contexts.', 'Compose and improvise music using a range of techniques.'),
    T('ks3-music-listen', 'Listening and musical traditions', 'Listening', 'Listen to a wide range of music with increasing understanding.', 'Explore the Western classical tradition and music from around the world.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'drama', 'KS3 Drama', 'Key Stage 3 · Years 7–9', 'Devising, performing and responding to drama.', 'nova', [
    T('ks3-drama-devise', 'Devising and performing', 'Performing', 'Devise and perform drama using a range of techniques.', 'Create and sustain a character.'),
    T('ks3-drama-script', 'Scripted drama and theatre', 'Performing', 'Perform scripted drama and understand stagecraft roles.', 'Evaluate live and recorded theatre.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'pe', 'KS3 Physical Education', 'Key Stage 3 · Years 7–9', 'Health, fitness, team and individual sports, and outdoor activity.', 'dash', [
    T('ks3-pe-health', 'Physical health and fitness', 'Health and fitness', 'Understand and apply the principles of training and healthy active living.', 'Develop components of fitness.'),
    T('ks3-pe-sports', 'Sports and outdoor activity', 'Physical activity', 'Develop techniques and tactics in team and individual sports.', 'Take part in outdoor and adventurous activities.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'dt', 'KS3 Design & Technology', 'Key Stage 3 · Years 7–9', 'Designing, making and evaluating products, materials and systems.', 'sketch', [
    T('ks3-dt-design', 'Designing and making', 'Design', 'Identify and solve design problems, developing design criteria.', 'Select and use materials, tools and processes safely.'),
    T('ks3-dt-knowledge', 'Materials, systems and food', 'Technical knowledge', 'Understand materials, mechanical systems and electronics.', 'Cook a repertoire of savoury and sweet dishes.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 'citizenship', 'KS3 Citizenship', 'Key Stage 3 · Years 7–9', 'Rights, democracy, law, justice and taking action.', 'civic', [
    T('ks3-cit-duties', 'Rights, responsibilities and democracy', 'Politics and democracy', 'Understand the operation of parliamentary democracy and the functions of elections.', 'Understand rights and responsibilities of citizens.'),
    T('ks3-cit-law', 'Law and justice', 'Politics and law', 'Understand how the law is made and enforced, and the justice system.', 'Understand the role of police, courts and sentencing.'),
    T('ks3-cit-action', 'Community and taking action', 'Citizenship in action', 'Explore identities, communities and how citizens can influence change.'),
  ], { yearHint: 'Years 7–9' }),
  C('eng-ks3', 're', 'KS3 Religious Education', 'Key Stage 3 · Years 7–9', 'Beliefs, teachings, practices and ethical questions across religions and worldviews.', 'sage', [
    T('ks3-re-beliefs', 'Beliefs and teachings', 'Beliefs and practices', 'Examine beliefs and teachings of principal religions and worldviews.'),
    T('ks3-re-practices', 'Practices and ethics', 'Ethics', 'Explore how beliefs shape practices, values and ethical decisions.'),
    T('ks3-re-questions', 'Big questions and comparing worldviews', 'Philosophy', 'Compare responses to ultimate and ethical questions.', 'Discuss questions of truth, meaning and purpose.'),
  ], { yearHint: 'Years 7–9' }),
];
