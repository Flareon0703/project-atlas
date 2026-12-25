import { course, mt } from './builders';
import type { Course, Topic } from './types';

const KS4_SRC = 'https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives';
const P16_SRC = 'https://www.gov.uk/government/publications/gce-as-and-a-level-subject-content';

const T = (id: string, title: string, strand: string, ...objectives: string[]): Topic => mt(id, title, strand, objectives);

function C(
  stageId: string,
  subjectId: string,
  title: string,
  subtitle: string,
  description: string,
  tutorId: string,
  topics: Topic[],
  extra: { specs?: string[]; yearHint?: string; sources?: string[] },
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
    ...extra,
  });
}

/* ------------------------------- Key Stage 4 ------------------------------- */

export const engKs4SkeletonCourses: Course[] = [
  C('eng-ks4', 'science', 'GCSE Combined Science', 'Key Stage 4 · Years 10–11', 'Combined science (Trilogy / Combined Science) for learners taking two GCSEs in science. Lessons are in development.', 'ivy', [
    T('ks4-combined-biology', 'Biology: cells, organisation and bioenergetics', 'Biology', 'Describe cells, organ systems, photosynthesis and respiration.', 'Explain infection, inheritance and ecology.'),
    T('ks4-combined-chemistry', 'Chemistry: atoms, bonding and reactions', 'Chemistry', 'Describe atomic structure, bonding, quantitative chemistry and chemical changes.', 'Explain energy changes, rates and organic chemistry.'),
    T('ks4-combined-physics', 'Physics: energy, electricity, particles and forces', 'Physics', 'Describe energy, electricity, the particle model and atomic structure.', 'Explain forces, waves and magnetism.'),
    T('ks4-combined-practical', 'Required practicals and maths skills', 'Working scientifically', 'Describe methods and analysis for the required practical activities.', 'Apply mathematical skills in science contexts.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-combined-science', 'edexcel-gcse-combined-science'], sources: ['https://www.gov.uk/government/publications/gcse-combined-science-subject-content-and-assessment-objectives'] }),
  C('eng-ks4', 'english-literature', 'GCSE English Literature', 'Key Stage 4 · Years 10–11', 'Shakespeare, the 19th-century novel, modern texts and poetry. Lessons are in development.', 'lex', [
    T('ks4-lit-shakespeare', 'Shakespeare', 'Shakespeare', 'Analyse a Shakespeare play, its characters, themes and language.', 'Use contextual knowledge and critical interpretations.'),
    T('ks4-lit-novel', 'The 19th-century novel', '19th-century novel', 'Analyse plot, characterisation, themes and setting.', 'Support ideas with judicious quotations.'),
    T('ks4-lit-modern-poetry', 'Modern texts and poetry', 'Modern texts and poetry', 'Analyse a modern play or novel and poetry from different periods.', 'Compare poems and explore unseen poetry.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-english-literature', 'edexcel-gcse-english-literature', 'ocr-gcse-english-literature'], sources: [KS4_SRC] }),
  C('eng-ks4', 'french', 'GCSE French', 'Key Stage 4 · Years 10–11', 'Current AQA (8652) and Pearson Edexcel (1FR1) GCSE French specifications. Lessons are in development.', 'mira', [
    T('ks4-french-identity', 'Identity and culture; free time', 'Themes', 'Talk about family, friends, technology, free time and celebrations.', 'Give and justify opinions.'),
    T('ks4-french-local', 'Local area, school and future plans', 'Themes', 'Describe your home, town, school and future aspirations.'),
    T('ks4-french-grammar', 'Grammar: present, past and future', 'Grammar', 'Use the present, perfect, imperfect and future tenses.', 'Use comparatives, object pronouns and modal verbs.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-french', 'edexcel-gcse-french'], sources: ['https://www.gov.uk/government/publications/gcse-french-subject-content-and-assessment-objectives'] }),
  C('eng-ks4', 'business', 'GCSE Business', 'Key Stage 4 · Years 10–11', 'Enterprise, marketing, finance, operations and the business environment. Lessons are in development.', 'penny', [
    T('ks4-business-enterprise', 'Enterprise and entrepreneurship', 'Business activity', 'Explain the purpose of business and the role of entrepreneurs.', 'Analyse enterprise and business aims.'),
    T('ks4-business-marketing', 'Business operations and marketing', 'Marketing', 'Explain marketing mix decisions and operational processes.'),
    T('ks4-business-finance', 'Finance, human resources and influences', 'Finance and people', 'Interpret financial statements and calculate key ratios.', 'Explain the impact of technology, legislation and the economy.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-business', 'edexcel-gcse-business'], sources: [KS4_SRC] }),
  C('eng-ks4', 'economics', 'GCSE Economics', 'Key Stage 4 · Years 10–11', 'Microeconomics, the national economy and international trade. Lessons are in development.', 'sterling', [
    T('ks4-econ-intro', 'Introduction to economics', 'Economic foundations', 'Explain scarcity, choice and opportunity cost.', 'Use economic models and data.'),
    T('ks4-econ-markets', 'How markets work', 'Microeconomics', 'Explain supply, demand, price determination, competition and market failure.'),
    T('ks4-econ-national', 'The national economy and global trade', 'Macroeconomics', 'Explain inflation, employment, GDP, fiscal and monetary policy.', 'Explore globalisation and international trade.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-economics'], sources: [KS4_SRC] }),
  C('eng-ks4', 'psychology', 'GCSE Psychology', 'Key Stage 4 · Years 10–11', 'Research methods, memory, perception, language, brain and social influence. Lessons are in development.', 'echo', [
    T('ks4-psych-methods', 'Research methods and memory', 'Research methods; memory', 'Describe research methods and ethical considerations.', 'Explain models and theories of memory.'),
    T('ks4-psych-development', 'Perception, language and development', 'Cognitive psychology', 'Explain perceptual processes, language and cognitive development.'),
    T('ks4-psych-social', 'The brain, psychological problems and social influence', 'Biopsychology and social psychology', 'Describe brain structure and ways to treat psychological problems.', 'Explain social influence and its effects.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-psychology', 'edexcel-gcse-psychology'], sources: [KS4_SRC] }),
  C('eng-ks4', 'sociology', 'GCSE Sociology', 'Key Stage 4 · Years 10–11', 'Families, education, research methods, crime and social stratification. Lessons are in development.', 'socrates', [
    T('ks4-soc-families', 'The sociological approach and families', 'Families', 'Explain sociological theories of families and changing family patterns.'),
    T('ks4-soc-education', 'Education and research methods', 'Education; research methods', 'Explain functions of education and factors affecting achievement.', 'Evaluate research methods.'),
    T('ks4-soc-crime', 'Crime, deviance and social stratification', 'Crime and stratification', 'Explain crime, deviance, social class, poverty and life chances.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-sociology'], sources: [KS4_SRC] }),
  C('eng-ks4', 'pe', 'GCSE Physical Education', 'Key Stage 4 · Years 10–11', 'Anatomy, physiology, training, sport psychology and socio-cultural influences. Lessons are in development.', 'dash', [
    T('ks4-pe-body', 'Applied anatomy and physiology', 'The human body', 'Describe the skeletal, muscular and cardiovascular systems and movement analysis.'),
    T('ks4-pe-training', 'Physical training and sport psychology', 'Training and psychology', 'Apply principles of training and sport psychology techniques.'),
    T('ks4-pe-socio', 'Socio-cultural influences and health', 'Socio-cultural', 'Explain the use of data, commercialisation, technology and health in sport.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-pe', 'ocr-gcse-pe'], sources: [KS4_SRC] }),
  C('eng-ks4', 'dt', 'GCSE Design & Technology', 'Key Stage 4 · Years 10–11', 'Core and specialist technical principles, designing and making. Lessons are in development.', 'sketch', [
    T('ks4-dt-core', 'Core technical principles', 'Core principles', 'Explain materials, energy, systems and the environmental impact of design.'),
    T('ks4-dt-specialist', 'Specialist technical principles', 'Specialist principles', 'Develop detailed knowledge of selected materials and processes.'),
    T('ks4-dt-designing', 'Designing and making principles', 'Designing and making', 'Design and make prototypes and evaluate them against requirements.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-dt'], sources: [KS4_SRC] }),
  C('eng-ks4', 'art', 'GCSE Art & Design', 'Key Stage 4 · Years 10–11', 'Develop a portfolio and prepare for the externally set assignment. Lessons are in development.', 'pixel', [
    T('ks4-art-portfolio', 'Portfolio: ideas and techniques', 'Creating art', 'Develop ideas through investigations and skilled use of techniques.', 'Record observations and reflect on work.'),
    T('ks4-art-assignment', 'Externally set assignment', 'Creating art', 'Develop a personal response to an externally set theme.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-art'], sources: [KS4_SRC] }),
  C('eng-ks4', 'music', 'GCSE Music', 'Key Stage 4 · Years 10–11', 'Performing, composing and appraising across musical traditions. Lessons are in development.', 'melody', [
    T('ks4-music-performing', 'Performing', 'Performing', 'Perform a solo and an ensemble piece with accuracy and expression.'),
    T('ks4-music-composing', 'Composing', 'Composing', 'Compose and develop musical ideas in response to briefs.'),
    T('ks4-music-listening', 'Listening and appraising', 'Listening', 'Identify and analyse musical elements in set works and unfamiliar music.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-music'], sources: [KS4_SRC] }),
  C('eng-ks4', 'drama', 'GCSE Drama', 'Key Stage 4 · Years 10–11', 'Understanding drama, devising and performing texts. Lessons are in development.', 'nova', [
    T('ks4-drama-understand', 'Understanding drama', 'Understanding drama', 'Study a set play and live theatre evaluation.'),
    T('ks4-drama-devising', 'Devising drama', 'Devising', 'Devise and perform original drama and evaluate your own work.'),
    T('ks4-drama-texts', 'Texts in practice', 'Performing texts', 'Perform extracts from plays and explore theatrical conventions.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-drama'], sources: [KS4_SRC] }),
  C('eng-ks4', 'media', 'GCSE Media Studies', 'Key Stage 4 · Years 10–11', 'Media language, representation, industries, audiences and close study products. Lessons are in development.', 'nova', [
    T('ks4-media-language', 'Media language and representation', 'Media language', 'Analyse how media language creates meaning.', 'Explain how media represent people, groups and ideas.'),
    T('ks4-media-industries', 'Media industries and audiences', 'Industries and audiences', 'Explain how media industries target and construct audiences.'),
    T('ks4-media-products', 'Close study products and coursework', 'Products', 'Analyse set products across media forms and create a media product.'),
  ], { yearHint: 'Years 10–11', specs: ['eduqas-gcse-media', 'aqa-gcse-media'], sources: [KS4_SRC] }),
  C('eng-ks4', 'citizenship', 'GCSE Citizenship Studies', 'Key Stage 4 · Years 10–11', 'Life in modern Britain, politics, rights, law and active citizenship. Lessons are in development.', 'civic', [
    T('ks4-cit-britain', 'Life in modern Britain', 'Politics and society', 'Explain the UK’s democratic values, institutions and role in the world.'),
    T('ks4-cit-rights', 'Rights and responsibilities', 'Law and rights', 'Explain rights, the legal system and how citizens are protected.'),
    T('ks4-cit-action', 'Active citizenship', 'Citizenship in action', 'Investigate a citizenship issue and plan action to influence it.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-citizenship'], sources: [KS4_SRC] }),
  C('eng-ks4', 're', 'GCSE Religious Studies', 'Key Stage 4 · Years 10–11', 'Beliefs, teachings, practices and philosophical and ethical themes. Lessons are in development.', 'sage', [
    T('ks4-re-religions', 'Study of religions', 'Beliefs and practices', 'Describe and explain beliefs, teachings and practices in two religions.'),
    T('ks4-re-themes', 'Philosophical and ethical themes', 'Themes', 'Discuss religion, relationships, life, peace and crime from different viewpoints.'),
  ], { yearHint: 'Years 10–11', specs: ['aqa-gcse-re'], sources: [KS4_SRC] }),
];

/* --------------------------------- Post-16 --------------------------------- */

export const engPost16Courses: Course[] = [
  C('eng-post16', 'maths', 'A-Level Mathematics', 'Post-16 · Years 12–13', 'Pure mathematics, statistics and mechanics, mapped to AQA and Pearson Edexcel. Lessons are in development.', 'felix', [
    T('p16-maths-pure1', 'Pure mathematics: algebra, functions and graphs', 'Pure', 'Use indices, surds, quadratics, coordinate geometry and graph transformations.', 'Work with sequences, series and the binomial expansion.'),
    T('p16-maths-pure2', 'Pure mathematics: calculus, trigonometry and vectors', 'Pure', 'Differentiate and integrate a range of functions.', 'Use trigonometry, logarithms, exponentials and vectors.'),
    T('p16-maths-applied', 'Statistics and mechanics', 'Applied', 'Analyse data, probability and distributions.', 'Apply kinematics, forces and Newton’s laws.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-maths', 'edexcel-a-level-maths', 'aqa-as-maths', 'edexcel-as-maths'], sources: [P16_SRC] }),
  C('eng-post16', 'biology', 'A-Level Biology', 'Post-16 · Years 12–13', 'Cells, biological molecules, genetics and ecosystems, mapped to AQA (7402). Lessons are in development.', 'ivy', [
    T('p16-bio-cells', 'Cells, biological molecules and exchange', 'Cells and organisms', 'Describe biological molecules, cell structure, transport and exchange surfaces.'),
    T('p16-bio-genetics', 'Genetics, variation and ecosystems', 'Genetics and ecology', 'Explain DNA, gene expression, inheritance, evolution and ecosystems.'),
    T('p16-bio-practical', 'Practical skills and exam preparation', 'Practical skills', 'Apply practical and investigative skills, data analysis and evaluation.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-biology', 'aqa-as-biology'], sources: [P16_SRC] }),
  C('eng-post16', 'chemistry', 'A-Level Chemistry', 'Post-16 · Years 12–13', 'Physical, inorganic and organic chemistry, mapped to AQA (7405). Lessons are in development.', 'newton', [
    T('p16-chem-physical', 'Physical chemistry', 'Physical', 'Explain atomic structure, bonding, energetics, kinetics and equilibria.'),
    T('p16-chem-inorganic', 'Inorganic chemistry', 'Inorganic', 'Describe periodicity, Group 2 and Group 7 chemistry, and transition metals.'),
    T('p16-chem-organic', 'Organic chemistry and practical skills', 'Organic', 'Explain organic mechanisms, reactions and practical techniques.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-chemistry', 'aqa-as-chemistry'], sources: [P16_SRC] }),
  C('eng-post16', 'physics', 'A-Level Physics', 'Post-16 · Years 12–13', 'Particles, mechanics, electricity and further physics, mapped to AQA (7408). Lessons are in development.', 'volt', [
    T('p16-phys-particles', 'Particles, radiation and waves', 'Particles and waves', 'Describe matter, radiation, waves and optics.'),
    T('p16-phys-mechanics', 'Mechanics, electricity and further physics', 'Mechanics and fields', 'Apply mechanics, electric circuits, fields and medical physics.'),
    T('p16-phys-practical', 'Practical skills and exam preparation', 'Practical skills', 'Apply practical and investigative skills, data analysis and evaluation.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-physics', 'aqa-as-physics'], sources: [P16_SRC] }),
  C('eng-post16', 'english', 'A-Level English Language', 'Post-16 · Years 12–13', 'Language, the individual and society; diversity and change; language in action. Lessons are in development.', 'lex', [
    T('p16-englang-individual', 'Language, the individual and society', 'Language analysis', 'Analyse how language is used to create meanings and representations.'),
    T('p16-englang-diversity', 'Language diversity and change', 'Language and society', 'Explore accent, dialect, gender, occupation and social change.'),
    T('p16-englang-action', 'Language in action', 'Independent study', 'Carry out a language investigation and produce original writing with commentary.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-english-language'], sources: [P16_SRC] }),
  C('eng-post16', 'english-literature', 'A-Level English Literature', 'Post-16 · Years 12–13', 'Love through the ages, texts in shared contexts and independent critical study. Lessons are in development.', 'lex', [
    T('p16-englit-love', 'Love through the ages', 'Literary study', 'Analyse Shakespeare, poetry and prose linked by the theme of love.'),
    T('p16-englit-contexts', 'Texts in shared contexts', 'Literary study', 'Explore drama, poetry and prose linked by a theme or period.'),
    T('p16-englit-independent', 'Independent critical study', 'Critical study', 'Compare critical views and write an extended essay.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-english-literature'], sources: [P16_SRC] }),
  C('eng-post16', 'history', 'A-Level History', 'Post-16 · Years 12–13', 'A British study, a non-British study and an historical investigation. Lessons are in development.', 'chronos', [
    T('p16-history-british', 'British history study', 'British history', 'Analyse change and continuity over a defined British period.'),
    T('p16-history-world', 'Non-British history study', 'World history', 'Analyse a non-British period and respond to historical interpretations.'),
    T('p16-history-neasham', 'Historical investigation (NEA)', 'Independent study', 'Research and write an extended essay on a historical question.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-history'], sources: [P16_SRC] }),
  C('eng-post16', 'geography', 'A-Level Geography', 'Post-16 · Years 12–13', 'Physical geography, human geography and a fieldwork investigation. Lessons are in development.', 'terra', [
    T('p16-geog-physical', 'Physical geography', 'Physical', 'Explain water and carbon cycles, coastal systems or hazards.'),
    T('p16-geog-human', 'Human geography', 'Human', 'Explain global systems, governance, changing places and urban environments.'),
    T('p16-geog-fieldwork', 'Geographical fieldwork and investigation', 'Fieldwork', 'Design, carry out and evaluate an independent fieldwork investigation.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-geography'], sources: [P16_SRC] }),
  C('eng-post16', 'french', 'A-Level French', 'Post-16 · Years 12–13', 'Social issues, politics, culture, film and literature, and an individual research project. Lessons are in development.', 'mira', [
    T('p16-french-society', 'Aspects of French-speaking society', 'Social and political culture', 'Discuss family, education, work and political culture in French.'),
    T('p16-french-culture', 'Artistic culture, film and literature', 'Cultural study', 'Analyse a film and a literary text in French.'),
    T('p16-french-project', 'Individual research project', 'Independent research', 'Research and present a topic of personal interest in French.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-french'], sources: [P16_SRC] }),
  C('eng-post16', 'spanish', 'A-Level Spanish', 'Post-16 · Years 12–13', 'Social issues, politics, culture, film and literature, and an individual research project. Lessons are in development.', 'mira', [
    T('p16-spanish-society', 'Aspects of Hispanic society', 'Social and political culture', 'Discuss family, education, work and political culture in Spanish.'),
    T('p16-spanish-culture', 'Artistic culture, film and literature', 'Cultural study', 'Analyse a film and a literary text in Spanish.'),
    T('p16-spanish-project', 'Individual research project', 'Independent research', 'Research and present a topic of personal interest in Spanish.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-spanish'], sources: [P16_SRC] }),
  C('eng-post16', 'psychology', 'A-Level Psychology', 'Post-16 · Years 12–13', 'Social influence, memory, attachment, approaches, biopsychology and options. Lessons are in development.', 'echo', [
    T('p16-psych-intro', 'Introductory topics', 'Introductory psychology', 'Explain social influence, memory and attachment.'),
    T('p16-psych-context', 'Psychology in context', 'Approaches and methods', 'Describe approaches, biopsychology and research methods.'),
    T('p16-psych-options', 'Issues and options in psychology', 'Options', 'Explain issues and debates and selected optional topics.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-psychology'], sources: [P16_SRC] }),
  C('eng-post16', 'sociology', 'A-Level Sociology', 'Post-16 · Years 12–13', 'Education with theory and methods, topics in sociology, crime and deviance. Lessons are in development.', 'socrates', [
    T('p16-soc-education', 'Education with theory and methods', 'Education', 'Explain education and apply research methods and theory.'),
    T('p16-soc-topics', 'Topics in sociology', 'Topics', 'Explore families and households, beliefs in society or the media.'),
    T('p16-soc-crime', 'Crime and deviance with theory and methods', 'Crime and theory', 'Evaluate theories of crime, deviance and society.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-sociology'], sources: [P16_SRC] }),
  C('eng-post16', 'economics', 'A-Level Economics', 'Post-16 · Years 12–13', 'Microeconomics, macroeconomics and economic issues. Lessons are in development.', 'sterling', [
    T('p16-econ-micro', 'Individuals, firms, markets and market failure', 'Microeconomics', 'Explain markets, market failure, competition and government intervention.'),
    T('p16-econ-macro', 'The national and international economy', 'Macroeconomics', 'Explain economic performance, policy and the global economy.'),
    T('p16-econ-issues', 'Economic principles and issues', 'Synoptic study', 'Apply economic models and data to real-world issues.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-economics'], sources: [P16_SRC] }),
  C('eng-post16', 'business', 'A-Level Business', 'Post-16 · Years 12–13', 'Marketing, finance, operations, human resources and strategic change. Lessons are in development.', 'penny', [
    T('p16-bus-functions', 'Business functions', 'Business functions', 'Explain marketing, finance, operations and human resource decisions.'),
    T('p16-bus-strategy', 'Strategic management and change', 'Strategy', 'Analyse business strategy, change and decision-making.'),
    T('p16-bus-exam', 'Decision-making and exam skills', 'Exam preparation', 'Interpret case studies, data and financial information.'),
  ], { yearHint: 'Years 12–13', specs: ['aqa-a-level-business', 'edexcel-a-level-business'], sources: [P16_SRC] }),
  C('eng-post16', 'computing', 'A-Level Computer Science', 'Post-16 · Years 12–13', 'Computer systems, algorithms and programming, plus a programming project. Mapped to OCR (H446) and AQA (7517). Lessons are in development.', 'byte', [
    T('p16-cs-systems', 'Computer systems', 'Computer systems', 'Explain processors, memory, data representation and networks.'),
    T('p16-cs-algorithms', 'Algorithms and programming', 'Algorithms and programming', 'Design algorithms, write programs and use data structures.'),
    T('p16-cs-project', 'Programming project (NEA)', 'Project', 'Analyse, design, develop and evaluate a programming project.'),
  ], { yearHint: 'Years 12–13', specs: ['ocr-a-level-computing', 'aqa-a-level-computing'], sources: [P16_SRC] }),
  C('eng-post16', 'media', 'A-Level Media Studies', 'Post-16 · Years 12–13', 'Media forms, critical perspectives, close study products and cross-media production. Lessons are in development.', 'nova', [
    T('p16-media-language', 'Media language, representation and meaning', 'Media analysis', 'Analyse media language, representation and audience.'),
    T('p16-media-industries', 'Media industries and critical perspectives', 'Media contexts', 'Explain media industries, ownership and global media.'),
    T('p16-media-production', 'Cross-media production', 'Production', 'Create a cross-media production in response to a brief.'),
  ], { yearHint: 'Years 12–13', specs: ['eduqas-a-level-media'], sources: [P16_SRC] }),
];
