import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Scotland Third Level Sciences and Fourth Level English, Biology, Chemistry and Physics. */
export const expS4: TopicExpansion[] = [
  {
    courseId: 'scotland-third-science',
    topic: {
      id: 'sco-third-sci-biology',
      title: 'Biological systems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How cells build tissues, organs and body systems, and how parents pass on inherited characteristics.',
      objectives: ['Describe cells, body systems and inheritance.'],
      lessons: [
        {
          id: 'xl-sco-third-sci-biology',
          title: 'Cells, systems and inheritance',
          subtitle: 'From cells to body systems, and how genes pass on traits',
          objective: 'Describe how cells build tissues, organs and body systems, and explain how characteristics are inherited from parents.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Cell', meaning: 'The basic building block of living things.' },
            { term: 'Organ', meaning: 'A group of tissues working together to do a job.' },
            { term: 'Inherited', meaning: 'A characteristic passed from parents to offspring through genes.' },
          ],
          flashcards: [
            fc('Which parts of a plant cell are not found in an animal cell?', 'Chloroplasts, a cell wall and a large vacuole.'),
            fc('Name three human body systems.', 'For example: the circulatory, digestive and respiratory systems.'),
          ],
          pages: [
            pg('sco-third-sci-biology-1', 'teach', 'From cells to systems', {
              tutorLine: 'I am Ivy. Let us see how living things are built, from one tiny cell to a whole body.',
              blocks: [
                p('Living things are made of **cells**. Most cells are so small that you need a microscope to see them. A cell is the basic building block of every living organism.'),
                ul(['Similar cells work together to form a tissue, such as muscle tissue.', 'Different tissues work together in an organ, such as the stomach.', 'Organs work together as an organ system, such as the digestive system.', 'Organ systems work together to keep the whole organism alive.']),
                table(['Cell part', 'Animal cell?', 'Plant cell?'], [
                  ['Nucleus', 'Yes', 'Yes'],
                  ['Cell membrane', 'Yes', 'Yes'],
                  ['Chloroplast', 'No', 'Yes'],
                  ['Cell wall', 'No', 'Yes'],
                ]),
                key('Cells build tissues, tissues build organs, and organs work together in organ systems. Genes are passed from parents to their offspring.', 'Remember'),
                tip('An animal cell does not have a cell wall or chloroplasts. Only plant cells have those parts.', 'Watch out'),
              ],
            }),
            pg('sco-third-sci-biology-2', 'example', 'Working it out', {
              blocks: [
                eg('Put the levels of organisation in order from smallest to largest.', ['Start with the smallest unit of life: a cell.', 'A group of similar cells is a tissue.', 'Different tissues work together in an organ, such as the stomach.', 'Organs work together in an organ system, such as the digestive system.'], 'cell → tissue → organ → organ system → organism'),
                eg('Why does a child often look like their parents?', ['Parents pass on genes to their children.', 'Genes carry instructions for characteristics such as eye colour.', 'These inherited characteristics help make each child unique.'], 'Genes are passed from parents to offspring.'),
                tip('Use the word “inherited” only for features passed on through genes, not for things you learn.', 'Words to use'),
              ],
            }),
            pg('sco-third-sci-biology-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-third-sci-biology-p1', 'Which part of a cell controls its activities and contains the genetic material?', ['Cell membrane', 'Cytoplasm', 'Nucleus', 'Cell wall'], 2, 'The nucleus controls the cell’s activities and stores the genetic material in the form of DNA.'),
                tf('xq-sco-third-sci-biology-p2', 'Chloroplasts are found in animal cells.', false, 'Chloroplasts are found in plant cells, where they trap light for photosynthesis. Animal cells do not have chloroplasts.'),
                fill('xq-sco-third-sci-biology-p3', 'Red blood cells carry [[1]] around the body.', [['oxygen']], 'Red blood cells contain haemoglobin, which carries oxygen from the lungs to the rest of the body.'),
              ],
            }),
            pg('sco-third-sci-biology-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-sci-biology-q1', 'Which organ system carries oxygen and nutrients around the body?', ['Digestive system', 'Circulatory system', 'Respiratory system', 'Nervous system'], 1, 'The circulatory system, made up of the heart and blood vessels, transports oxygen and nutrients around the body.'),
                match('xq-sco-third-sci-biology-q2', 'Match each organ to the body system it belongs to.', ['Lungs', 'Stomach', 'Heart'], ['Circulatory system', 'Respiratory system', 'Digestive system'], [1, 2, 0], 'The lungs are part of the respiratory system, the stomach is part of the digestive system, and the heart is part of the circulatory system.'),
                fill('xq-sco-third-sci-biology-q3', 'A characteristic passed from parents to offspring through genes is described as [[1]].', [['inherited']], 'Inherited characteristics, such as eye colour, are passed from parents to children through genes.'),
              ],
              blocks: [key('Cells build tissues, tissues build organs, and organs work together in body systems. Genes pass inherited characteristics from parents to children.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Biological systems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-sci-biology-c1', 'Which of these is an organ system?', ['Stomach', 'Heart', 'Digestive system', 'Muscle tissue'], 2, 'The digestive system is an organ system: several organs, such as the stomach and intestines, work together to digest food.'),
          tf('xq-sco-third-sci-biology-c2', 'A group of similar cells working together is called a tissue.', true, 'Tissues are groups of similar cells carrying out the same job, such as muscle tissue.'),
          multi('xq-sco-third-sci-biology-c3', 'Select all the structures found in a typical plant cell.', ['Cell wall', 'Chloroplast', 'Large vacuole', 'Haemoglobin'], [0, 1, 2], 'Plant cells have a cell wall, chloroplasts and a large vacuole. Haemoglobin is a substance inside red blood cells, not a cell structure.'),
          fill('xq-sco-third-sci-biology-c4', 'The basic building block of all living things is the [[1]].', [['cell']], 'All living things are made of cells, so the cell is called the basic building block of life.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-sci-biology-b1', 'Which body system takes oxygen into the body?', ['Respiratory system', 'Digestive system', 'Circulatory system', 'Skeletal system'], 0, 'The respiratory system brings air into the lungs, where oxygen passes into the blood.'),
        tf('xq-sco-third-sci-biology-b2', 'Eye colour can be inherited from parents.', true, 'Eye colour is controlled by genes passed from parents to their children, so it is an inherited characteristic.'),
      ],
    },
  },
  {
    courseId: 'scotland-third-science',
    topic: {
      id: 'sco-third-sci-chemistry',
      title: 'Materials and chemical changes',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How particles are arranged in solids, liquids and gases, and how to tell physical changes from chemical reactions.',
      objectives: ['Explain particles, atoms and chemical reactions.'],
      lessons: [
        {
          id: 'xl-sco-third-sci-chemistry',
          title: 'Particles, atoms and chemical reactions',
          subtitle: 'States of matter, word equations and signs of change',
          objective: 'Describe particle arrangements in solids, liquids and gases, and explain how to recognise a chemical reaction.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Particle', meaning: 'A very small piece of matter that makes up all materials.' },
            { term: 'Compound', meaning: 'A substance made when atoms of two or more elements are chemically joined.' },
            { term: 'Reactant', meaning: 'A starting substance in a chemical reaction.' },
          ],
          flashcards: [
            fc('What happens to particles when a solid melts?', 'They gain energy, move out of their fixed positions and slide past each other as a liquid.'),
            fc('Give one sign that a chemical reaction has happened.', 'For example: a gas is made, the colour changes, heat or light is released, or a precipitate forms.'),
          ],
          pages: [
            pg('sco-third-sci-chemistry-1', 'teach', 'Particles and reactions', {
              tutorLine: 'I am Newton. Let us look at matter up close, at the particles that make up everything.',
              blocks: [
                p('All materials are made of tiny **particles**, which are always moving. How the particles are arranged explains whether a substance is a solid, a liquid or a gas.'),
                table(['State', 'Arrangement of particles', 'Properties'], [
                  ['Solid', 'Closely packed in fixed positions', 'Fixed shape and volume'],
                  ['Liquid', 'Close together but can slide past each other', 'Fixed volume, takes the shape of its container'],
                  ['Gas', 'Far apart and moving fast', 'No fixed shape or volume'],
                ]),
                p('When a substance melts, freezes or boils, its particles change arrangement, but no new substance forms. These changes of state are **physical** changes and can usually be reversed.'),
                key('In a chemical reaction, atoms join in new ways and form new substances. A word equation shows the reactants on the left and the products on the right.', 'Remember'),
                tip('Boiling and dissolving are physical changes, not chemical reactions, because no new substance is made.', 'Watch out'),
              ],
            }),
            pg('sco-third-sci-chemistry-2', 'example', 'Working it out', {
              blocks: [
                eg('Is melting ice a physical change or a chemical change?', ['Ice is solid water.', 'When it melts, it becomes liquid water.', 'No new substance has formed: it is still water, H2O.', 'The change can be reversed by freezing.'], 'A physical change'),
                eg('Magnesium burns in oxygen to make magnesium oxide. What are the reactants?', ['Reactants are the starting substances.', 'In the word equation magnesium + oxygen → magnesium oxide, the reactants are on the left.', 'The product, magnesium oxide, is on the right.'], 'Magnesium and oxygen'),
                tip('The arrow in a word equation means “reacts to form”.', 'Quick tip'),
              ],
            }),
            pg('sco-third-sci-chemistry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-third-sci-chemistry-p1', 'Which state of matter has a fixed volume but takes the shape of its container?', ['Solid', 'Liquid', 'Gas', 'It is not possible'], 1, 'Particles in a liquid are close together, so its volume stays the same, but they slide past each other so it flows to fit the container.'),
                tf('xq-sco-third-sci-chemistry-p2', 'A chemical reaction always makes at least one new substance.', true, 'In a chemical reaction, atoms rearrange to form new substances with different properties from the reactants.'),
                fill('xq-sco-third-sci-chemistry-p3', 'A substance made of atoms of two or more elements chemically joined together is called a [[1]].', [['compound']], 'A compound contains atoms of different elements chemically joined, such as water (H2O) or carbon dioxide (CO2).'),
              ],
            }),
            pg('sco-third-sci-chemistry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-sci-chemistry-q1', 'Which of these is a sign that a chemical reaction has taken place?', ['Ice melting into water', 'Sugar dissolving in water', 'A gas being produced with a colour change', 'Water boiling into steam'], 2, 'A new gas forming, especially with a colour change, is a sign of a chemical reaction. Melting, dissolving and boiling are physical changes.'),
                order('xq-sco-third-sci-chemistry-q2', 'Put these states in order, from particles closest together to particles furthest apart.', ['Gas', 'Liquid', 'Solid'], [2, 1, 0], 'Solid particles are packed closest, liquid particles are close but can move, and gas particles are far apart.'),
                mcq('xq-sco-third-sci-chemistry-q3', 'When a gas is cooled and condenses into a liquid, what happens to its particles?', ['They turn into different atoms', 'They join to form a compound', 'They move closer together', 'They disappear'], 2, 'Condensing is a change of state. The particles lose energy and move closer together to form a liquid; no new substance is made.'),
              ],
              blocks: [key('Particle arrangement explains solids, liquids and gases. Melting, boiling and dissolving are physical changes; a chemical reaction makes new substances.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Materials and chemical changes',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-sci-chemistry-c1', 'Which phrase describes the particles of a solid?', ['Far apart and moving fast', 'Close together in fixed positions', 'Close together and sliding past each other', 'Spread out across the container'], 1, 'In a solid, particles are closely packed in fixed positions and only vibrate. This gives a solid its fixed shape and volume.'),
          tf('xq-sco-third-sci-chemistry-c2', 'Dissolving sugar in water is a chemical reaction.', false, 'Dissolving is a physical change. The sugar can be recovered by evaporating the water, so no new substance has formed.'),
          multi('xq-sco-third-sci-chemistry-c3', 'Select all the physical changes.', ['Ice melting', 'Wood burning', 'Water boiling', 'Iron rusting'], [0, 2], 'Melting and boiling are changes of state: no new substance forms. Burning wood and rusting iron are chemical reactions that make new substances.'),
          fill('xq-sco-third-sci-chemistry-c4', 'In a word equation, the starting substances are called the [[1]].', [['reactants']], 'The reactants are the starting substances. They react to form the products on the other side of the arrow.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-sci-chemistry-b1', 'Which state of matter spreads out to fill any container?', ['Solid', 'Liquid', 'Gas', 'All of them'], 2, 'Gas particles are far apart and move quickly in all directions, so a gas fills the whole container.'),
        tf('xq-sco-third-sci-chemistry-b2', 'In a solid, the particles are fixed in position and only vibrate.', true, 'Solid particles cannot move past each other. They stay in fixed positions and vibrate on the spot.'),
      ],
    },
  },  {
    courseId: 'scotland-third-science',
    topic: {
      id: 'sco-third-sci-physics',
      title: 'Forces, energy and waves',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Energy stores and transfers, balanced and unbalanced forces, and how waves and simple electric circuits work.',
      objectives: ['Apply ideas about energy, forces, waves and electricity.'],
      lessons: [
        {
          id: 'xl-sco-third-sci-physics',
          title: 'Energy, forces, waves and circuits',
          subtitle: 'How energy moves and how forces change motion',
          objective: 'Describe energy stores and transfers, explain balanced and unbalanced forces, and outline waves and simple circuits.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Force', meaning: 'A push or a pull, measured in newtons (N).' },
            { term: 'Energy store', meaning: 'A way of keeping energy, such as a kinetic or chemical store.' },
            { term: 'Conductor', meaning: 'A material that lets electric charge flow through it easily.' },
          ],
          flashcards: [
            fc('What happens when the forces on a moving object are balanced?', 'It keeps moving at a constant speed in a straight line.'),
            fc('Why can sound not travel through space?', 'Sound needs particles in a material to travel through, and space is a vacuum.'),
          ],
          pages: [
            pg('sco-third-sci-physics-1', 'teach', 'Energy, forces and circuits', {
              tutorLine: 'I am Volt. Let us see how energy moves, how forces change motion, and how a circuit lights a bulb.',
              blocks: [
                p('**Energy** cannot be created or destroyed. It is stored in different ways and transferred from one store to another. For example, a falling ball transfers energy from its gravitational store to its kinetic store.'),
                ul(['Kinetic store: anything that moves.', 'Chemical store: food, fuels and batteries.', 'Gravitational store: anything raised above the ground.', 'Thermal store: anything that is warm.']),
                p('A **force** is a push or a pull. When the forces on an object are balanced, its motion does not change. When the forces are unbalanced, the object speeds up, slows down or changes direction.'),
                key('Waves transfer energy from one place to another without transferring matter. Sound needs a material to travel through; light can travel through a vacuum.', 'Remember'),
                p('A simple circuit needs a cell, wires and a component such as a bulb. Metals are **conductors** because they let charge flow easily. Plastic is an **insulator**.'),
                tip('Friction always acts against motion and transfers useful energy to the thermal store of the surroundings.', 'Useful to know'),
              ],
            }),
            pg('sco-third-sci-physics-2', 'example', 'Working it out', {
              blocks: [
                eg('A book is pushed with 10 N to the right and 4 N of friction acts to the left. What is the unbalanced force?', ['The two forces act in opposite directions.', 'Subtract the smaller force from the larger one: 10 N − 4 N = 6 N.', 'The resultant force is 6 N to the right, so the book speeds up to the right.'], '6 N to the right'),
                eg('A torch is switched on. Describe the energy transfer.', ['The battery has a chemical energy store.', 'It transfers energy electrically to the bulb.', 'The bulb transfers energy to the surroundings by light and heating.'], 'Chemical store → electrical → light and thermal stores'),
                tip('Say “energy is transferred”, not “energy is used up”, because energy is never lost.', 'Words to use'),
              ],
            }),
            pg('sco-third-sci-physics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-third-sci-physics-p1', 'Which energy store increases when a ball is lifted higher above the ground?', ['Kinetic store', 'Thermal store', 'Gravitational store', 'Chemical store'], 2, 'Lifting an object higher increases its gravitational potential energy store.'),
                tf('xq-sco-third-sci-physics-p2', 'Sound waves can travel through a vacuum.', false, 'Sound needs particles to vibrate, so it cannot travel through a vacuum such as space. Light can.'),
                fill('xq-sco-third-sci-physics-p3', 'A material that lets charge flow easily is called a [[1]].', [['conductor', 'conductors', 'electrical conductor']], 'Metals such as copper are conductors: they let electric charge flow through them easily. Plastic is an insulator.'),
              ],
            }),
            pg('sco-third-sci-physics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-sci-physics-q1', 'A car is moving at a steady speed along a straight road. What can you say about the forces on it?', ['They are balanced', 'They are unbalanced', 'There are no forces on it', 'Only gravity acts on it'], 0, 'At a steady speed in a straight line, the driving force equals the drag, so the forces are balanced. If the forces were unbalanced, the car would speed up or slow down.'),
                match('xq-sco-third-sci-physics-q2', 'Match each example to the energy transfer it shows.', ['A moving bicycle', 'A warm radiator', 'A ringing bell'], ['Sound waves', 'Kinetic store (movement)', 'Thermal store (heating)'], [1, 2, 0], 'A moving bicycle has energy in its kinetic store, a warm radiator transfers energy by heating, and a ringing bell transfers energy as sound waves.'),
                mcq('xq-sco-third-sci-physics-q3', 'Which of these is a non-contact force?', ['Friction', 'Air resistance', 'Gravity', 'Tension in a rope'], 2, 'Gravity pulls objects from a distance without touching them, so it is a non-contact force. Friction, air resistance and tension need contact.'),
              ],
              blocks: [key('Energy is transferred between stores and never lost. Balanced forces keep motion the same; unbalanced forces change it. Waves carry energy, and conductors let charge flow.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Forces, energy and waves',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-sci-physics-c1', 'A 2 kg object is pushed with 8 N to the right and 3 N of friction acts to the left. What is the resultant force?', ['5 N to the right', '11 N to the right', '5 N to the left', '3 N to the right'], 0, 'Subtract the smaller force from the larger one: 8 N − 3 N = 5 N. The larger force is to the right, so the resultant force is 5 N to the right.'),
          tf('xq-sco-third-sci-physics-c2', 'Energy can be destroyed when it is transferred by heating.', false, 'Energy is never created or destroyed. It is only transferred between stores; wasted energy spreads out into the surroundings.'),
          multi('xq-sco-third-sci-physics-c3', 'Select all the conductors.', ['Copper wire', 'Rubber glove', 'Aluminium foil', 'Plastic ruler'], [0, 2], 'Copper and aluminium are metals, so they conduct charge well. Rubber and plastic are insulators.'),
          fill('xq-sco-third-sci-physics-c4', 'A wave can transfer [[1]] without transferring matter.', [['energy']], 'Waves move energy from place to place, but the particles of the material only vibrate and do not travel with the wave.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-sci-physics-b1', 'Which energy store does food give your body?', ['Chemical store', 'Sound store', 'Magnetic store', 'Light store'], 0, 'Food stores energy chemically; your body transfers it to kinetic and thermal stores when you exercise.'),
        tf('xq-sco-third-sci-physics-b2', 'Air resistance is a contact force that acts against motion.', true, 'Air resistance is a type of friction: the air touches the moving object and pushes against its motion.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-english',
    topic: {
      id: 'sco-fourth-eng-reading',
      title: 'Reading and evaluation',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Inference, analysis of language and structure, and evidence-based evaluation of how well a text meets its purpose.',
      objectives: ['Evaluate texts, analysing language, structure and ideas.'],
      lessons: [
        {
          id: 'xl-sco-fourth-eng-reading',
          title: 'Reading closely and evaluating texts',
          subtitle: 'Inference, analysis and evidence-based judgement',
          objective: 'Infer ideas from clues, analyse how language and structure create effects, and evaluate a text using evidence.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Inference', meaning: 'An idea worked out from clues in the text rather than stated directly.' },
            { term: 'Tone', meaning: 'The writer’s attitude, suggested by their choice of words.' },
            { term: 'Evaluate', meaning: 'Judge how well a text achieves its purpose, using evidence.' },
          ],
          flashcards: [
            fc('What are the three steps of Point, Evidence, Explain?', 'State your point, give a quotation as evidence, then explain the effect.'),
            fc('What is the difference between retrieval and inference?', 'Retrieval finds information stated directly; inference works out ideas suggested by clues.'),
          ],
          pages: [
            pg('sco-fourth-eng-reading-1', 'teach', 'Reading closely', {
              tutorLine: 'I am Lex. Close reading is like detective work: you look for clues and explain what they show.',
              blocks: [
                p('When you read closely, you do more than find facts. You **analyse** how a writer uses words and structure to create meaning, and you **evaluate** how well the text achieves its purpose.'),
                ul(['Retrieval: find information stated directly in the text.', 'Inference: work out ideas that are suggested but not stated.', 'Analysis: explain how a technique creates an effect.', 'Evaluation: judge how effective the text is, using evidence.']),
                table(['Technique', 'What it does'], [
                  ['Word choice', 'Chooses words with particular meanings and feelings.'],
                  ['Imagery', 'Creates pictures in the reader’s mind, such as simile and metaphor.'],
                  ['Tone', 'Shows the writer’s attitude, for example angry, calm or humorous.'],
                  ['Structure', 'Organises ideas with openings, topic sentences and endings.'],
                ]),
                key('To evaluate a text, state your point, give a quotation as evidence, then explain the effect on the reader.', 'Point, Evidence, Explain'),
                tip('Spotting a technique is not analysis. You must explain the effect it has on the reader.', 'Watch out'),
              ],
            }),
            pg('sco-fourth-eng-reading-2', 'example', 'Working it out', {
              blocks: [
                eg('How does the writer make the house sound alive and threatening? “The wind clawed at the shutters and the house groaned like an old ship.”', ['Find the words that create the effect: “clawed” and “groaned”.', '“Clawed” makes the wind sound like a wild animal attacking the house.', '“Groaned” suggests the house is old and suffering, like a living thing.', 'The simile “like an old ship” makes the house seem weak and at the mercy of the wind.'], 'Personification and a simile create a threatening, eerie mood.'),
                eg('Evaluate how convincing this sentence is as the opening of a ghost story.', ['Point: the sentence is an effective opening because it creates unease at once.', 'Evidence: the writer uses “clawed” and “groaned”.', 'Explain: these words make the setting seem dangerous and unsettled.', 'Evaluate: the opening is convincing because it hints at danger before any character appears.'], 'An effective opening that builds a threatening mood.'),
                tip('Keep quotations short. Choose only the few words that prove your point.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-eng-reading-p1', 'Read: “Maya stared at the unopened envelope on the table. Her hand hovered over it, then dropped to her side. Outside, a car door slammed.” What can you infer about Maya’s feelings?', ['She is excited to open the envelope.', 'She is nervous or reluctant to open it.', 'She does not know where the envelope is.', 'She has already read the letter inside.'], 1, 'Her hovering hand and the way she drops it suggest she hesitates. The writer never says she is nervous, so this is an inference from the clues.'),
                tf('xq-sco-fourth-eng-reading-p2', 'Analysing a text means finding information stated directly in it.', false, 'Finding stated information is retrieval. Analysis explains how a writer’s language and structure create effects and ideas.'),
                fill('xq-sco-fourth-eng-reading-p3', 'A comparison using the words “like” or “as”, such as “groaned like an old ship”, is called a [[1]].', [['simile']], 'A simile makes a comparison using “like” or “as”. A metaphor would say the house was an old ship, without “like” or “as”.'),
              ],
            }),
            pg('sco-fourth-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-eng-reading-q1', 'Read: “The crowd was a storm of noise, and the players ran into it.” Which technique does the writer use in “The crowd was a storm of noise”?', ['Simile', 'Metaphor', 'Rhetorical question', 'Alliteration'], 1, 'A metaphor directly describes one thing as another, without “like” or “as”. Here the crowd is compared to a storm.'),
                match('xq-sco-fourth-eng-reading-q2', 'Match each term to its meaning.', ['Tone', 'Inference', 'Evaluation'], ['Judging how well a text meets its purpose', 'The writer’s attitude towards the subject', 'An idea worked out from clues in the text'], [1, 2, 0], 'Tone is the writer’s attitude, inference is an idea worked out from clues, and evaluation is a judgement about how well the text achieves its purpose.'),
                order('xq-sco-fourth-eng-reading-q3', 'Put the steps of a Point, Evidence, Explain response in the correct order.', ['Explain the effect of the evidence', 'State your point', 'Give a quotation as evidence'], [1, 2, 0], 'A strong response starts with a clear point, supports it with a short quotation, and then explains the effect of the writer’s choice.'),
              ],
              blocks: [key('Close reading moves from what the text says to how it works: infer ideas, analyse techniques with evidence, and evaluate the whole text against its purpose.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and evaluation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-eng-reading-c1', 'Read: “Every morning, ordinary commuters choose between the slow train and the crowded bus. Our new cycle lane offers a third route — one that costs nothing and keeps you fit.” What is the writer’s main purpose?', ['To entertain with a story', 'To persuade readers to try the cycle lane', 'To criticise people who cycle', 'To describe how trains are built'], 1, 'The writer contrasts the slow train and crowded bus with a free, healthy cycle lane. The words “offers” and “keeps you fit” try to persuade readers to use it.'),
          tf('xq-sco-fourth-eng-reading-c2', 'The tone of a text shows the writer’s attitude.', true, 'Tone is the writer’s attitude towards the subject or reader, shown through word choice. For example, a review can be angry, amused or admiring.'),
          multi('xq-sco-fourth-eng-reading-c3', 'Select two questions that help you evaluate a text.', ['How well has the writer achieved the purpose?', 'How many pages are in the book?', 'How does the writer use evidence and language to persuade?', 'What is the writer’s shoe size?'], [0, 2], 'Evaluation judges how effectively a writer achieves their purpose, using evidence about language, structure and ideas.'),
          fill('xq-sco-fourth-eng-reading-c4', 'The writer’s attitude towards the subject, shown by their choice of words, is called [[1]].', [['tone']], 'Tone is the writer’s attitude. A writer can, for example, describe the same event in a calm, angry or humorous tone.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-eng-reading-b1', 'Read: “Sam checked his watch for the fifth time.” What does this suggest about Sam?', ['He is impatient or worried about the time.', 'He is fast asleep.', 'He is happy that time is passing slowly.', 'He has lost his watch.'], 0, 'Checking a watch repeatedly suggests Sam is impatient or anxious about the time. The writer shows this through behaviour, not by stating it.'),
        fill('xq-sco-fourth-eng-reading-b2', 'A comparison that says one thing is another, without using “like” or “as”, is called a [[1]].', [['metaphor']], 'A metaphor, such as “the crowd was a storm”, describes one thing as if it were another.'),
      ],
    },
  },  {
    courseId: 'scotland-fourth-english',
    topic: {
      id: 'sco-fourth-eng-writing',
      title: 'Writing and oracy',
      strand: 'Writing and oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Matching writing and talk to purpose and audience, with clear paragraphs, persuasive techniques and confident speaking.',
      objectives: ['Write extended texts for a range of purposes and audiences.'],
      lessons: [
        {
          id: 'xl-sco-fourth-eng-writing',
          title: 'Writing with purpose, and talking with confidence',
          subtitle: 'Purpose, audience, paragraphs and persuasive techniques',
          objective: 'Choose language to suit purpose and audience, structure paragraphs around topic sentences, use persuasive techniques and speak clearly with signposting.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason a writer writes, such as to persuade or to inform.' },
            { term: 'Audience', meaning: 'The person or group the writer is writing for.' },
            { term: 'Register', meaning: 'The style of language used, from formal to informal.' },
          ],
          flashcards: [
            fc('Name three persuasive techniques.', 'For example: rule of three, a rhetorical question and direct address.'),
            fc('What is a topic sentence?', 'The sentence that states the main idea of a paragraph, usually near its start.'),
          ],
          pages: [
            pg('sco-fourth-eng-writing-1', 'teach', 'Purpose, audience and structure', {
              tutorLine: 'I am Lex. Good writers and speakers always know why they are communicating and who is listening.',
              blocks: [
                p('Before you write, decide on your **purpose** and your **audience**. The purpose is what you want to achieve; the audience is who will read or hear it. Both shape the language you choose.'),
                table(['Purpose', 'What the writer tries to do'], [
                  ['Describe', 'Create a vivid picture of a person, place or moment.'],
                  ['Argue', 'Put forward a clear point of view with reasons and evidence.'],
                  ['Inform', 'Explain facts clearly to the reader.'],
                  ['Entertain', 'Engage the reader with story, character or humour.'],
                ]),
                ul(['A formal letter or report uses a formal register: no slang or contractions.', 'A speech for young people may use a lively, direct tone.', 'Persuasive techniques include rule of three, rhetorical questions, direct address and emotive language.']),
                key('Every paragraph should have a topic sentence that states its main idea, then evidence or explanation, then a link to the next point.', 'Paragraphs'),
                p('**Oracy** is spoken language. In a talk or discussion, signpost what is coming (“First…”, “Another point…”), give your main points clearly, and finish with a short summary of your point of view.'),
              ],
            }),
            pg('sco-fourth-eng-writing-2', 'example', 'Working it out', {
              blocks: [
                eg('Why is “Reduce, reuse, recycle” an effective persuasive phrase?', ['It uses the rule of three: three short items in a row.', 'The three words begin with the same sound, which sticks in the memory.', 'Each word is a command, so it tells the reader exactly what to do.', 'It is simple and easy to repeat.'], 'Rule of three and repetition make the message memorable and direct.'),
                eg('How would you open a talk about recycling for a primary school assembly?', ['Greet the audience and name the topic clearly.', 'Ask a question to interest them, such as “Do you know what happens to your plastic bottle?”', 'Signpost the main points so the audience knows what is coming.'], '“Hello everyone. Do you know what happens to your plastic bottle after you throw it away? Today I will explain…”'),
                tip('Read your writing aloud. If it is hard to say, your sentences may be too long.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-eng-writing-p1', 'You are writing a formal complaint to the council about a broken streetlight. Which opening matches the audience and purpose?', ['Hey, sort out the light near my house, it’s dead.', 'I am writing to report that the streetlight on Mill Road has not worked for three weeks.', 'One time, a streetlight totally saved my life.', 'The council is a place where people work.'], 1, 'A formal complaint needs a polite, formal register and a clear statement of the problem. Only the opening that begins “I am writing to report…” does both.'),
                tf('xq-sco-fourth-eng-writing-p2', 'A rhetorical question is used to make the reader think about the writer’s point of view.', true, 'A rhetorical question is asked for effect, not to get an answer. It guides the reader to agree with the writer’s point.'),
                fill('xq-sco-fourth-eng-writing-p3', 'A sentence that states the main idea of a paragraph is called a [[1]] sentence.', [['topic']], 'A topic sentence states the main idea of a paragraph. The rest of the paragraph explains or supports it.'),
              ],
            }),
            pg('sco-fourth-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-eng-writing-q1', 'Which technique is used in “The streets are unsafe, the council is asleep, and the people deserve better”?', ['Simile', 'Rule of three', 'Rhetorical question', 'Direct address'], 1, 'The sentence lists three parallel phrases in a row, which is the rule of three. It gives the argument rhythm and emphasis.'),
                match('xq-sco-fourth-eng-writing-q2', 'Match each public-speaking technique to its purpose.', ['Signposting', 'Eye contact', 'Summarising'], ['To remind the audience of your main point at the end', 'To show the audience what is coming next', 'To connect with listeners as you speak'], [1, 2, 0], 'Signposting tells listeners what is coming next, eye contact helps you connect with them, and summarising reminds them of your main point.'),
                fill('xq-sco-fourth-eng-writing-q3', 'A writer who asks “Why should anyone pay more for less?” is using a [[1]] question.', [['rhetorical']], 'A rhetorical question is used for persuasive effect. The writer does not expect an answer; they want the reader to agree with the implied point.'),
              ],
              blocks: [key('Great writing matches its language to the purpose and audience, organises ideas into clear paragraphs with topic sentences, and, in speaking, uses signposting and a clear summary.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing and oracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-eng-writing-c1', 'What is the most appropriate purpose for a leaflet that explains how to recycle at home?', ['To persuade readers to buy a bin', 'To inform readers clearly', 'To entertain readers with a story', 'To describe a fictional planet'], 1, 'The leaflet needs to give clear facts and instructions, so its main purpose is to inform.'),
          tf('xq-sco-fourth-eng-writing-c2', 'Using slang is appropriate in a formal report to a head teacher.', false, 'A formal report needs a formal register. Slang is informal and does not suit that audience or purpose.'),
          multi('xq-sco-fourth-eng-writing-c3', 'Select two features of a well-written persuasive opening.', ['A clear statement of your point of view', 'A list of unrelated jokes', 'A direct question or strong claim that hooks the reader', 'A long description of the weather'], [0, 2], 'A persuasive opening hooks the reader and makes the writer’s position clear, so reasons can follow.'),
          order('xq-sco-fourth-eng-writing-c4', 'Put the parts of a well-structured paragraph in order.', ['Supporting evidence or explanation', 'Topic sentence', 'Link to the next paragraph'], [1, 0, 2], 'A paragraph opens with its topic sentence, supports the idea with evidence or explanation, and ends with a link to what comes next.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-eng-writing-b1', 'Which sentence uses direct address to the reader?', ['Studies show that sleep helps memory.', 'Thousands of students manage their time well.', 'You can improve your focus with one simple change.', 'Some people prefer studying in the morning.'], 2, 'Direct address uses “you” to speak straight to the reader, which makes the message feel personal.'),
        tf('xq-sco-fourth-eng-writing-b2', 'Contractions such as “don’t” and “can’t” are part of a formal register.', false, 'Contractions are informal. Formal writing usually uses the full forms, such as “do not” and “cannot”.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-biology',
    topic: {
      id: 'sco-fourth-bio-cells',
      title: 'Cells and body systems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Cell organelles and their jobs, diffusion and active transport, mitosis, and how the digestive, circulatory and respiratory systems work.',
      objectives: ['Explain cell structure, division and the functions of body systems.'],
      lessons: [
        {
          id: 'xl-sco-fourth-bio-cells',
          title: 'Cells, division and body systems',
          subtitle: 'Organelles, transport and how systems work together',
          objective: 'Describe cell structures and their functions, explain diffusion and mitosis, and outline the jobs of the digestive, circulatory and respiratory systems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Organelle', meaning: 'A small structure inside a cell with a specific job.' },
            { term: 'Diffusion', meaning: 'The movement of particles from an area of high concentration to low concentration.' },
            { term: 'Mitosis', meaning: 'Cell division that makes two identical cells for growth and repair.' },
          ],
          flashcards: [
            fc('Which organelle releases energy from food by respiration?', 'The mitochondria.'),
            fc('What is the job of the small intestine?', 'It absorbs digested food into the blood; its villi increase the surface area.'),
          ],
          pages: [
            pg('sco-fourth-bio-cells-1', 'teach', 'Cells and body systems', {
              tutorLine: 'I am Ivy. Let us look inside cells and then see how whole systems keep the body working.',
              blocks: [
                p('Cells are the basic units of life. Inside each cell, **organelles** do specific jobs. The **nucleus** holds DNA and controls the cell; **mitochondria** release energy by respiration; **ribosomes** build proteins.'),
                table(['Cell part', 'Job'], [
                  ['Cell membrane', 'Controls what enters and leaves the cell.'],
                  ['Cytoplasm', 'Jelly-like fluid where most chemical reactions happen.'],
                  ['Nucleus', 'Contains DNA and controls cell activities.'],
                  ['Mitochondria', 'Where aerobic respiration releases energy.'],
                ]),
                p('Substances move into and out of cells in three ways. **Diffusion** is the movement of particles from high to low concentration. **Osmosis** is the movement of water through a partially permeable membrane. **Active transport** moves particles from low to high concentration using energy from respiration.'),
                p('Body systems work together. The **digestive system** breaks food into small molecules that are absorbed in the small intestine. The **circulatory system** carries oxygen and nutrients: arteries take blood away from the heart, veins bring it back, and capillaries are tiny vessels where exchange with cells happens. The **respiratory system** exchanges gases in the alveoli of the lungs.'),
                key('Mitosis makes two genetically identical cells for growth and repair. Before dividing, the cell copies its DNA.', 'Cell division'),
                tip('Diffusion needs no energy from the cell, but active transport does.', 'Watch out'),
              ],
            }),
            pg('sco-fourth-bio-cells-2', 'example', 'Working it out', {
              blocks: [
                eg('A drop of food colouring is placed in water and spreads without stirring. Explain why.', ['The colouring particles move randomly.', 'They start at high concentration where the drop was placed.', 'They spread to areas of lower concentration until evenly mixed.', 'This is diffusion. It needs no energy from outside.'], 'Diffusion: particles move from high to low concentration.'),
                eg('How does the structure of a sperm cell help it do its job?', ['A sperm cell is a specialised cell that carries genetic information to an egg cell.', 'It has a tail that allows it to swim towards the egg.', 'It contains mitochondria to supply energy for swimming.', 'It has a nucleus carrying half the parent’s genetic material.'], 'A tail and mitochondria help it swim; its nucleus carries genetic information for fertilisation.'),
                tip('Specialised cells have structures shaped for their job, such as the tail of a sperm cell or the villi of the small intestine.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-bio-cells-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-bio-cells-p1', 'Which cell structure controls what enters and leaves the cell?', ['Nucleus', 'Cell membrane', 'Mitochondria', 'Ribosome'], 1, 'The cell membrane is a partially permeable barrier that controls which substances enter and leave the cell.'),
                tf('xq-sco-fourth-bio-cells-p2', 'Mitosis produces two cells with half the number of chromosomes.', false, 'Mitosis produces two genetically identical cells, each with the same number of chromosomes as the parent cell.'),
                fill('xq-sco-fourth-bio-cells-p3', 'The movement of particles from high to low concentration is called [[1]].', [['diffusion']], 'Diffusion is the spreading of particles from an area of high concentration to an area of lower concentration. It is passive and needs no energy.'),
              ],
            }),
            pg('sco-fourth-bio-cells-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-bio-cells-q1', 'Where does most absorption of digested food happen?', ['Stomach', 'Small intestine', 'Large intestine', 'Oesophagus'], 1, 'The small intestine is the main place where digested food is absorbed into the blood. Its walls have villi to increase surface area.'),
                match('xq-sco-fourth-bio-cells-q2', 'Match each blood vessel to its job.', ['Artery', 'Vein', 'Capillary'], ['Carries blood back to the heart', 'Carries blood away from the heart', 'Tiny vessel where materials exchange with cells'], [1, 0, 2], 'Arteries carry blood away from the heart, veins return blood to the heart, and capillaries are thin-walled vessels where substances are exchanged with cells.'),
                mcq('xq-sco-fourth-bio-cells-q3', 'Which process requires energy from respiration?', ['Diffusion', 'Osmosis', 'Active transport', 'Evaporation'], 2, 'Active transport moves particles from low to high concentration, against the gradient, so it requires energy from respiration. Diffusion and osmosis are passive.'),
              ],
              blocks: [key('Organelles do specific jobs, substances move by diffusion, osmosis or active transport, mitosis makes identical cells, and body systems work together to keep cells supplied.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cells and body systems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-bio-cells-c1', 'Which part of the cell contains the genetic material?', ['Cytoplasm', 'Nucleus', 'Cell membrane', 'Mitochondria'], 1, 'The nucleus contains DNA, the genetic material that controls the cell’s activities.'),
          tf('xq-sco-fourth-bio-cells-c2', 'Osmosis is the movement of water through a partially permeable membrane.', true, 'Osmosis is the movement of water from a dilute solution to a more concentrated one through a partially permeable membrane.'),
          order('xq-sco-fourth-bio-cells-c3', 'Put these organs in the order food travels through them.', ['Small intestine', 'Mouth', 'Stomach', 'Large intestine'], [1, 2, 0, 3], 'Food is taken in at the mouth, passes to the stomach, then the small intestine, and finally the large intestine.'),
          fill('xq-sco-fourth-bio-cells-c4', 'Cell division that makes two identical cells for growth and repair is called [[1]].', [['mitosis']], 'Mitosis makes two genetically identical daughter cells. It is used for growth and to repair damaged tissues.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-bio-cells-b1', 'Which organelle builds proteins?', ['Ribosome', 'Mitochondria', 'Vacuole', 'Cell wall'], 0, 'Ribosomes are the site of protein synthesis in the cell.'),
        fill('xq-sco-fourth-bio-cells-b2', 'The tiny air sacs in the lungs where gases are exchanged are called [[1]].', [['alveoli', 'alveolus']], 'Alveoli are tiny air sacs with thin walls and a rich blood supply, which makes gas exchange efficient.'),
      ],
    },
  },  {
    courseId: 'scotland-fourth-biology',
    topic: {
      id: 'sco-fourth-bio-genetics',
      title: 'Genetics and ecosystems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'DNA, genes and alleles, how characteristics are inherited and vary, and how organisms depend on each other in ecosystems.',
      objectives: ['Explain inheritance, variation and interdependence in ecosystems.'],
      lessons: [
        {
          id: 'xl-sco-fourth-bio-genetics',
          title: 'Inheritance, variation and ecosystems',
          subtitle: 'Genes, alleles, food chains and interdependence',
          objective: 'Explain how genes and alleles control inherited characteristics, describe variation, and explain feeding relationships and interdependence in ecosystems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Gene', meaning: 'A section of DNA that codes for a characteristic or protein.' },
            { term: 'Allele', meaning: 'Different versions of the same gene.' },
            { term: 'Interdependence', meaning: 'When organisms in an ecosystem depend on each other for survival.' },
          ],
          flashcards: [
            fc('If B is dominant for brown eyes and b is recessive for blue eyes, what eye colour does a Bb person have?', 'Brown eyes, because the dominant B allele masks b.'),
            fc('Why do food chains always start with a producer?', 'Producers make their own food using energy from sunlight, so they are the source of energy for the other organisms in the chain.'),
          ],
          pages: [
            pg('sco-fourth-bio-genetics-1', 'teach', 'Genes and ecosystems', {
              tutorLine: 'I am Ivy. Today we follow instructions from DNA, and then step outside to see how living things depend on each other.',
              blocks: [
                p('**DNA** is a long molecule shaped like a double helix. It carries the instructions for building and running an organism. A **gene** is a short section of DNA that codes for a characteristic or a protein.'),
                ul(['Chromosomes are long coils of DNA found in the nucleus. Humans have 46 chromosomes in body cells.', 'Gametes (sperm and egg cells) carry half this number.', 'Body cells divide by mitosis. Gametes are made by meiosis, which halves the chromosome number.', 'At fertilisation, a sperm and egg fuse to restore the full number.'],),
                p('Different versions of the same gene are called **alleles**. Some alleles are **dominant** and show up even if only one copy is present. Others are **recessive** and only show when two copies are present. For eye colour, BB and Bb give brown eyes, while bb gives blue eyes.'),
                p('**Variation** between individuals comes from inherited factors (genes) and environmental factors (diet, exercise, where you live). In **ecosystems**, living things depend on each other: food chains show how energy passes from producers to consumers, and decomposers return nutrients to the soil.'),
                key('Organisms compete for resources such as light, water and food. Removing one species can affect many others.', 'Interdependence'),
                tip('Acquired characteristics, such as a scar or a learned skill, are not inherited. Only genes pass from parents to offspring.', 'Watch out'),
              ],
            }),
            pg('sco-fourth-bio-genetics-2', 'example', 'Working it out', {
              blocks: [
                eg('Two brown-eyed parents are both Bb. What is the chance that their child has blue eyes?', ['Each parent has one B allele and one b allele.', 'The possible combinations for the child are BB, Bb, Bb and bb.', 'Only bb gives blue eyes, because b is recessive.', 'One combination out of four is bb, so the chance is 1 in 4, or 25%.'], '1 in 4 (25%)'),
                eg('In the food chain grass → rabbit → fox, what happens to the rabbits if all the foxes are removed?', ['Rabbits are prey for foxes.', 'With fewer foxes, fewer rabbits are eaten.', 'The rabbit population may grow quickly at first.', 'More rabbits eat more grass, so eventually food runs short and the rabbit population may fall again.'], 'The rabbit population rises at first, then may fall as food becomes scarce.'),
                tip('Draw a quick table of combinations for genetics questions. It keeps all the possibilities clear.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-bio-genetics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-bio-genetics-p1', 'What is a gene?', ['A whole chromosome', 'A section of DNA that codes for a characteristic', 'A type of cell', 'An organ that makes proteins'], 1, 'A gene is a short section of DNA that carries the instructions for one characteristic or protein.'),
                tf('xq-sco-fourth-bio-genetics-p2', 'A scar gained during childhood can be passed on to a person’s children through their genes.', false, 'A scar is an acquired characteristic caused by the environment, not by genes, so it is not inherited.'),
                fill('xq-sco-fourth-bio-genetics-p3', 'Different versions of the same gene are called [[1]].', [['alleles', 'allele']], 'Alleles are different versions of a gene, such as the B and b alleles for eye colour.'),
              ],
            }),
            pg('sco-fourth-bio-genetics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-bio-genetics-q1', 'In a food chain, what does the arrow show?', ['The direction the animals move', 'The direction in which energy is passed', 'Which animal is the biggest', 'The path of sunlight'], 1, 'The arrow in a food chain points from the organism being eaten to the organism that eats it. It shows the direction in which energy passes.'),
                match('xq-sco-fourth-bio-genetics-q2', 'Match each term to its meaning.', ['Producer', 'Consumer', 'Decomposer'], ['Breaks down dead material and returns nutrients to the soil', 'Makes its own food using sunlight', 'Gets energy by eating other organisms'], [1, 2, 0], 'Producers make their own food, consumers get energy by eating other organisms, and decomposers break down dead material.'),
                mcq('xq-sco-fourth-bio-genetics-q3', 'A person with genotype bb has blue eyes. Why?', ['The b allele is dominant.', 'The b allele is recessive, so blue eyes only show when both alleles are b.', 'Eye colour is not controlled by genes.', 'The person has no alleles for eye colour.'], 1, 'b is the recessive allele. A recessive characteristic only shows when both copies of the gene are the recessive allele, so bb gives blue eyes.'),
              ],
              blocks: [key('Genes and alleles carry inherited instructions, environment also causes variation, and food chains show how energy and nutrients pass between interdependent organisms.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Genetics and ecosystems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-bio-genetics-c1', 'How many chromosomes are in a normal human body cell?', ['23', '46', '92', '12'], 1, 'Human body cells contain 46 chromosomes, arranged in 23 pairs. Gametes contain 23 chromosomes, half the number.'),
          tf('xq-sco-fourth-bio-genetics-c2', 'Only inherited factors cause variation between individuals.', false, 'Variation comes from both genes and the environment. Diet, exercise and lifestyle can change characteristics such as weight and fitness, as well as inherited factors.'),
          multi('xq-sco-fourth-bio-genetics-c3', 'Select two inherited characteristics.', ['Eye colour', 'A scar on the knee', 'Natural hair colour', 'A language you learned'], [0, 2], 'Eye colour and natural hair colour are controlled by genes passed from parents. Scars and learned languages come from the environment.'),
          fill('xq-sco-fourth-bio-genetics-c4', 'The type of cell division that produces gametes with half the normal number of chromosomes is called [[1]].', [['meiosis']], 'Meiosis produces gametes (sperm and egg cells) with half the number of chromosomes, so that fertilisation restores the full number.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-bio-genetics-b1', 'Which genotype gives blue eyes when B is dominant for brown and b is recessive for blue?', ['BB', 'Bb', 'bb', 'bB'], 2, 'bb has two recessive alleles, so blue eyes show. BB and Bb both contain the dominant B allele and give brown eyes.'),
        fill('xq-sco-fourth-bio-genetics-b2', 'An organism that breaks down dead plants and animals is called a [[1]].', [['decomposer']], 'Decomposers, such as fungi and bacteria, break down dead material and return nutrients to the soil.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-chemistry',
    topic: {
      id: 'sco-fourth-chem-atoms',
      title: 'Atoms and the periodic table',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Protons, neutrons and electrons, atomic and mass numbers, electron shells and how the periodic table is arranged.',
      objectives: ['Describe atomic structure, elements and the periodic table.'],
      lessons: [
        {
          id: 'xl-sco-fourth-chem-atoms',
          title: 'Atoms, elements and the periodic table',
          subtitle: 'Inside the atom and how elements are arranged',
          objective: 'Describe the particles in an atom, use atomic and mass numbers, and explain how groups and periods organise the periodic table.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Atom', meaning: 'The smallest particle of an element.' },
            { term: 'Atomic number', meaning: 'The number of protons in an atom.' },
            { term: 'Group', meaning: 'A vertical column of the periodic table; elements in a group have similar properties.' },
          ],
          flashcards: [
            fc('What is the charge and location of a neutron?', 'Charge 0; it is found in the nucleus.'),
            fc('Why do elements in the same group react in similar ways?', 'They have the same number of electrons in their outer shell.'),
          ],
          pages: [
            pg('sco-fourth-chem-atoms-1', 'teach', 'Inside the atom', {
              tutorLine: 'I am Newton. Let us shrink down to the size of an atom and see what is inside it.',
              blocks: [
                p('Everything is made of atoms. An **atom** is the smallest particle of an element that still has the properties of that element. Atoms are incredibly small: about 100 million atoms side by side would measure about 1 cm.'),
                table(['Particle', 'Charge', 'Where it is'], [
                  ['Proton', '+1', 'In the nucleus'],
                  ['Neutron', '0', 'In the nucleus'],
                  ['Electron', '−1', 'In shells around the nucleus'],
                ]),
                p('The **atomic number** is the number of protons in an atom. It also equals the number of electrons in a neutral atom. The **mass number** is the number of protons plus neutrons.'),
                ul(['Electrons fill shells: the first shell holds up to 2, the second up to 8.', 'An element contains only one type of atom, such as oxygen (O) or iron (Fe).', 'A compound contains atoms of different elements chemically joined, such as water (H2O).', 'The formula H2O shows 2 hydrogen atoms and 1 oxygen atom.'],),
                p('The **periodic table** lists elements in order of increasing atomic number. Elements in the same **group** (column) have the same number of electrons in their outer shell, so they have similar properties. Elements in the same **period** (row) have the same number of shells. Group 1 metals are very reactive, Group 7 halogens are reactive non-metals, and Group 0 noble gases are unreactive because their outer shells are full.'),
                key('Protons and neutrons make up nearly all the mass of an atom; electrons have almost no mass.', 'Remember'),
                tip('An element cannot be broken down into simpler substances by chemical means, but a compound can.', 'Watch out'),
              ],
            }),
            pg('sco-fourth-chem-atoms-2', 'example', 'Working it out', {
              blocks: [
                eg('A carbon atom has atomic number 6 and mass number 12. How many protons, neutrons and electrons does it have?', ['Atomic number = number of protons = 6.', 'Mass number = protons + neutrons, so neutrons = 12 − 6 = 6.', 'In a neutral atom, electrons = protons = 6.', 'The electrons fill shells: 2 in the first shell and 4 in the second.'], '6 protons, 6 neutrons, 6 electrons (shells 2,4)'),
                eg('Why are sodium and potassium placed in Group 1?', ['Both are metals that react vigorously with water.', 'They both have 1 electron in their outer shell.', 'Elements in the same group have the same outer-shell electrons, which gives them similar properties.'], 'Both have 1 outer electron, so they have similar chemical properties.'),
                tip('Use the group number for outer electrons and the period number for the number of shells. Hydrogen and helium are the exceptions in the first period.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-chem-atoms-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-chem-atoms-p1', 'Which particles are found in the nucleus of an atom?', ['Protons and electrons', 'Neutrons and electrons', 'Protons and neutrons', 'Only protons'], 2, 'The nucleus contains protons and neutrons. Electrons orbit the nucleus in shells.'),
                tf('xq-sco-fourth-chem-atoms-p2', 'An atom with atomic number 11 has 11 electrons when it is neutral.', true, 'In a neutral atom, the number of electrons equals the number of protons. Atomic number 11 means 11 protons and 11 electrons.'),
                fill('xq-sco-fourth-chem-atoms-p3', 'The number of protons in an atom is called its [[1]] number.', [['atomic']], 'The atomic number tells you how many protons an atom has. In a neutral atom, it also equals the number of electrons.'),
              ],
            }),
            pg('sco-fourth-chem-atoms-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-chem-atoms-q1', 'An atom has 8 protons and 8 neutrons. What is its mass number?', ['8', '16', '24', '0'], 1, 'Mass number = protons + neutrons = 8 + 8 = 16.'),
                match('xq-sco-fourth-chem-atoms-q2', 'Match each particle to its charge.', ['Proton', 'Neutron', 'Electron'], ['−1', '+1', '0'], [1, 2, 0], 'A proton has a charge of +1, a neutron has no charge (0), and an electron has a charge of −1.'),
                mcq('xq-sco-fourth-chem-atoms-q3', 'Why are Group 0 noble gases unreactive?', ['They have full outer shells of electrons.', 'They have no electrons.', 'They are all metals.', 'They have only one shell.'], 0, 'Noble gases have complete outer shells or, for helium, a full first shell. They do not need to gain or lose electrons, so they hardly react.'),
              ],
              blocks: [key('Atoms have a nucleus of protons and neutrons with electrons in shells. Atomic number counts protons; the periodic table is arranged by atomic number in groups and periods.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Atoms and the periodic table',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-chem-atoms-c1', 'How many electrons are in the second shell of a neutral oxygen atom (atomic number 8)?', ['2', '4', '6', '8'], 2, 'Oxygen has 8 electrons: 2 fill the first shell and the remaining 6 go in the second shell.'),
          tf('xq-sco-fourth-chem-atoms-c2', 'The chemical formula CO2 shows that carbon dioxide has 2 carbon atoms and 1 oxygen atom.', false, 'In CO2, the number 2 applies to the oxygen that comes before it: there is 1 carbon atom and 2 oxygen atoms.'),
          multi('xq-sco-fourth-chem-atoms-c3', 'Select two statements about elements.', ['An element contains only one type of atom.', 'An element can be split into two new substances by filtering.', 'Copper is an example of an element.', 'Elements are mixtures of different compounds.'], [0, 2], 'An element is made of one type of atom only. Copper is an element; filtering is a physical method used to separate mixtures, not to split elements.'),
          fill('xq-sco-fourth-chem-atoms-c4', 'Elements in the same vertical column of the periodic table form a [[1]].', [['group']], 'Vertical columns are called groups. Elements in the same group have the same number of outer-shell electrons and similar properties.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-chem-atoms-b1', 'Which particle has almost no mass?', ['Proton', 'Neutron', 'Electron', 'Nucleus'], 2, 'Electrons have a mass about 1800 times smaller than a proton or neutron, so their mass is negligible.'),
        fill('xq-sco-fourth-chem-atoms-b2', 'Mass number = protons + [[1]].', [['neutrons']], 'The mass number is the total number of protons and neutrons in the nucleus.'),
      ],
    },
  },  {
    courseId: 'scotland-fourth-chemistry',
    topic: {
      id: 'sco-fourth-chem-reactions',
      title: 'Reactions and energy',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Word equations, acids, alkalis and the pH scale, neutralisation, and exothermic and endothermic reactions.',
      objectives: ['Explain chemical reactions, acids and alkalis and energy changes.'],
      lessons: [
        {
          id: 'xl-sco-fourth-chem-reactions',
          title: 'Reactions, acids, alkalis and energy',
          subtitle: 'Word equations, the pH scale and energy changes',
          objective: 'Write word equations for common reactions, describe acids and alkalis using the pH scale, and classify reactions as exothermic or endothermic.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Reactant', meaning: 'A starting substance in a chemical reaction.' },
            { term: 'Product', meaning: 'A new substance formed in a chemical reaction.' },
            { term: 'Neutralisation', meaning: 'The reaction between an acid and an alkali that forms a salt and water.' },
          ],
          flashcards: [
            fc('What is the word equation for the reaction of an acid with an alkali?', 'Acid + alkali → salt + water.'),
            fc('What colour does litmus turn in an acid?', 'Red. It turns blue in an alkali.'),
          ],
          pages: [
            pg('sco-fourth-chem-reactions-1', 'teach', 'Reactions, acids and energy', {
              tutorLine: 'I am Newton. Let us see how substances change in reactions, how we measure acids and alkalis, and where the energy goes.',
              blocks: [
                p('In a **chemical reaction**, atoms rearrange to form new substances. The starting substances are the **reactants** and the new substances are the **products**. Mass is always conserved: the total mass of the reactants equals the total mass of the products.'),
                ul(['Combustion: a fuel reacts with oxygen, releasing energy as heat and light.', 'Neutralisation: an acid reacts with an alkali to make a salt and water.', 'Acid + metal → salt + hydrogen.', 'Acid + carbonate → salt + water + carbon dioxide.'],),
                p('Acids and alkalis are measured with the **pH scale**. pH 7 is neutral (pure water, at typical laboratory conditions). Acids have pH below 7; alkalis have pH above 7. **Litmus** turns red in acid and blue in alkali. **Universal indicator** gives a colour range from red (strong acid) through green (neutral) to purple (strong alkali).'),
                p('Reactions also involve energy changes. **Exothermic** reactions release energy to the surroundings, so the temperature rises (for example combustion and neutralisation). **Endothermic** reactions absorb energy, so the temperature falls (for example thermal decomposition and some sports injury packs).'),
                key('Acid + alkali → salt + water. This reaction is called neutralisation.', 'Remember'),
                tip('A change of 1 on the pH scale means a tenfold change in acidity: pH 2 is ten times more acidic than pH 3.', 'Watch out'),
              ],
            }),
            pg('sco-fourth-chem-reactions-2', 'example', 'Working it out', {
              blocks: [
                eg('Hydrochloric acid reacts with sodium hydroxide solution. What products form?', ['Hydrochloric acid is an acid; sodium hydroxide is an alkali.', 'Acid + alkali → salt + water.', 'The salt formed from hydrochloric acid is a chloride, so it is sodium chloride.', 'The other product is water.'], 'Sodium chloride and water'),
                eg('A student adds magnesium ribbon to hydrochloric acid. Gas bubbles fizz off. Name the gas and give a test for it.', ['Acid + metal → salt + hydrogen.', 'The gas produced is hydrogen.', 'Test: hold a lit splint near the mouth of the test tube.', 'Hydrogen burns with a squeaky pop sound.'], 'Hydrogen; it gives a squeaky pop with a lit splint.'),
                tip('Name the salt from the acid: hydrochloric acid makes chlorides, sulfuric acid makes sulfates, and nitric acid makes nitrates.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-chem-reactions-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-chem-reactions-p1', 'Which reaction is exothermic?', ['Thermal decomposition of limestone', 'Burning methane gas', 'Dissolving ammonium nitrate in water', 'Melting ice'], 1, 'Combustion releases energy to the surroundings, so the temperature rises. It is exothermic.'),
                tf('xq-sco-fourth-chem-reactions-p2', 'A solution with pH 9 is an acid.', false, 'pH 9 is above 7, so the solution is an alkali. Acids have a pH below 7; neutral solutions have pH 7.'),
                fill('xq-sco-fourth-chem-reactions-p3', 'The reaction between an acid and an alkali makes a salt and [[1]].', [['water']], 'Acid + alkali → salt + water. This reaction is called neutralisation.'),
              ],
            }),
            pg('sco-fourth-chem-reactions-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-chem-reactions-q1', 'What is the pH of pure water?', ['0', '7', '10', '14'], 1, 'Pure water is neutral and has a pH of 7 at typical laboratory conditions. Acids are below 7 and alkalis are above 7.'),
                match('xq-sco-fourth-chem-reactions-q2', 'Match each reaction to its products.', ['Acid + carbonate', 'Acid + metal', 'Acid + alkali'], ['Salt + hydrogen', 'Salt + water + carbon dioxide', 'Salt + water'], [1, 0, 2], 'Acid + carbonate makes a salt, water and carbon dioxide. Acid + metal makes a salt and hydrogen. Acid + alkali makes a salt and water.'),
                mcq('xq-sco-fourth-chem-reactions-q3', 'A reaction mixture becomes colder as it reacts. What type of reaction is it?', ['Exothermic', 'Endothermic', 'Neutralisation', 'Combustion'], 1, 'An endothermic reaction absorbs energy from the surroundings, so the temperature of the mixture falls.'),
              ],
              blocks: [key('Word equations show reactants forming products. Acids have pH below 7 and alkalis above 7; acids neutralise alkalis. Exothermic reactions release energy and endothermic reactions absorb it.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reactions and energy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-chem-reactions-c1', 'Which products form when a metal reacts with an acid?', ['A salt and water', 'A salt and hydrogen', 'A salt and carbon dioxide', 'Water and oxygen'], 1, 'Acid + metal → salt + hydrogen. For example, magnesium + hydrochloric acid → magnesium chloride + hydrogen.'),
          tf('xq-sco-fourth-chem-reactions-c2', 'Universal indicator turns green in a neutral solution.', true, 'Universal indicator is green at pH 7, which is neutral. It turns red or orange in acids and blue or purple in alkalis.'),
          multi('xq-sco-fourth-chem-reactions-c3', 'Select two endothermic processes.', ['Burning wood', 'Thermal decomposition of calcium carbonate', 'Neutralising an acid with an alkali', 'A sports injury pack that becomes cold when squeezed'], [1, 3], 'Endothermic reactions absorb heat from the surroundings, so the temperature drops. Thermal decomposition needs heating and cold packs take in heat; combustion and neutralisation both release heat.'),
          fill('xq-sco-fourth-chem-reactions-c4', 'In a chemical reaction, the total mass of the reactants equals the total mass of the [[1]].', [['products']], 'Mass is conserved in chemical reactions: atoms are only rearranged, not created or destroyed, so the total mass stays the same.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-chem-reactions-b1', 'What colour does litmus go in an alkali?', ['Red', 'Blue', 'Green', 'Colourless'], 1, 'Litmus turns red in acid and blue in alkali.'),
        fill('xq-sco-fourth-chem-reactions-b2', 'A reaction that releases energy to the surroundings is called [[1]].', [['exothermic']], 'Exothermic reactions transfer energy to the surroundings, so the temperature rises. Combustion is an example.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-physics',
    topic: {
      id: 'sco-fourth-phys-energy',
      title: 'Energy and forces',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Conservation of energy and efficiency, contact and non-contact forces, weight, speed and distance–time graphs.',
      objectives: ['Apply conservation of energy, forces and motion.'],
      lessons: [
        {
          id: 'xl-sco-fourth-phys-energy',
          title: 'Energy conservation, forces and motion',
          subtitle: 'Stores, transfers, weight, speed and graphs',
          objective: 'Apply conservation of energy and efficiency, identify forces and resultant forces, calculate weight and speed, and read distance–time graphs.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Kinetic store', meaning: 'The energy store of a moving object.' },
            { term: 'Resultant force', meaning: 'The single force that has the same effect as all the forces acting on an object combined.' },
            { term: 'Efficiency', meaning: 'The fraction of energy input that is transferred usefully.' },
          ],
          flashcards: [
            fc('What is the weight of a 20 kg object on Earth, where g is about 10 N/kg?', '200 N (20 kg × 10 N/kg).'),
            fc('What does a straight horizontal line on a distance–time graph show?', 'The object is not moving: its distance from the start stays the same.'),
          ],
          pages: [
            pg('sco-fourth-phys-energy-1', 'teach', 'Energy and forces', {
              tutorLine: 'I am Volt. Today we track where energy goes, what forces do to motion, and how to calculate weight and speed.',
              blocks: [
                p('The law of **conservation of energy** says that energy cannot be created or destroyed. It is only transferred between stores, or from one object to another.'),
                ul(['Energy stores include kinetic (moving), gravitational (raised), chemical (food, fuel, batteries), thermal (warm) and elastic (stretched or squashed).', 'Useful energy does the job we want; wasted energy spreads out into the surroundings, often as heat from friction.', 'Efficiency = useful energy output ÷ total energy input. Efficiency is never more than 100%.']),
                table(['Contact forces', 'Non-contact forces'], [
                  ['Friction', 'Gravity'],
                  ['Air resistance', 'Magnetism'],
                  ['Tension in a rope', 'Electrostatic force'],
                ]),
                p('A **force** is a push or a pull, measured in newtons (N). When forces on an object are balanced, the object stays still or moves at a steady speed in a straight line. When forces are unbalanced, the object speeds up, slows down or changes direction.'),
                p('**Weight** is the force of gravity on an object. Mass is the amount of matter in an object, measured in kilograms (kg). On Earth, each kilogram has a weight of about 10 N (9.8 N/kg more precisely), so a 50 kg pupil has a weight of about 500 N. **Speed** = distance ÷ time. On a distance–time graph, a steeper line means a faster speed.'),
                key('Resultant force: add forces acting in the same direction and subtract forces acting in opposite directions.', 'Remember'),
              ],
            }),
            pg('sco-fourth-phys-energy-2', 'example', 'Working it out', {
              blocks: [
                eg('A 50 kg pupil climbs stairs and gains 2,000 J of gravitational energy. She uses 8,000 J of chemical energy from food. What is the efficiency of the transfer?', ['Efficiency = useful output ÷ total input.', 'Useful output = 2,000 J. Total input = 8,000 J.', 'Efficiency = 2,000 ÷ 8,000 = 0.25.', 'As a percentage: 0.25 × 100 = 25%. The rest is wasted, mainly as heat.'], '25%'),
                eg('A cyclist travels 120 m in 20 s. Calculate her speed.', ['Speed = distance ÷ time.', 'Speed = 120 m ÷ 20 s.', 'Speed = 6 m/s.'], '6 m/s'),
                tip('On a distance–time graph, a horizontal line means the object is stationary and a steeper line means a faster speed.', 'Graph tip'),
              ],
            }),
            pg('sco-fourth-phys-energy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-phys-energy-p1', 'Which of these is a non-contact force?', ['Friction', 'Air resistance', 'Magnetism', 'Tension'], 2, 'Magnetism acts at a distance without objects touching, so it is a non-contact force. Friction, air resistance and tension need contact.'),
                tf('xq-sco-fourth-phys-energy-p2', 'Energy is destroyed when it is transferred to the surroundings as heat.', false, 'Energy is never destroyed. Wasted energy is transferred to the thermal store of the surroundings and spreads out, where it is hard to use again.'),
                num('xq-sco-fourth-phys-energy-p3', 'What is the weight of a 4 kg bag on Earth? Use g = 10 N/kg.', 40, 'Weight = mass × gravitational field strength = 4 kg × 10 N/kg = 40 N.', { unit: 'N', hint: 'Multiply the mass by 10.' }),
              ],
            }),
            pg('sco-fourth-phys-energy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-phys-energy-q1', 'A ball is rolling on a smooth floor at a steady speed. What happens if a push acts in the same direction as its motion?', ['It slows down', 'It keeps the same speed', 'It speeds up', 'It stops at once'], 2, 'The push is an unbalanced force in the direction of motion, so the ball speeds up.'),
                mcq('xq-sco-fourth-phys-energy-q2', 'On a distance–time graph, what does a horizontal line show?', ['The object is moving fast', 'The object is moving at a steady speed', 'The object is not moving', 'The object is accelerating'], 2, 'A horizontal line means the distance is not changing as time passes, so the object is stationary.'),
                fill('xq-sco-fourth-phys-energy-q3', 'A device transfers 100 J of energy in and 30 J usefully out. Its efficiency as a percentage is [[1]]%.', [['30']], 'Efficiency = useful output ÷ total input = 30 J ÷ 100 J = 0.3, which is 30%. The remaining 70 J is wasted, mostly as heat.'),
              ],
              blocks: [key('Energy is always conserved. Forces change motion only when they are unbalanced, weight is mass × g, speed is distance ÷ time, and efficiency is useful output ÷ total input.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Energy and forces',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-phys-energy-c1', 'A 3 kg cat is lifted into the air. What is the cat’s weight on Earth? Use g = 10 N/kg.', ['3 N', '13 N', '30 N', '0.3 N'], 2, 'Weight = mass × g = 3 kg × 10 N/kg = 30 N.'),
          tf('xq-sco-fourth-phys-energy-c2', 'Mass and weight are the same quantity.', false, 'Mass is the amount of matter, measured in kilograms. Weight is the force of gravity, measured in newtons. A 1 kg mass weighs about 10 N on Earth.'),
          multi('xq-sco-fourth-phys-energy-c3', 'Select all the ways energy is wasted in a moving petrol car.', ['Heat from friction in the brakes when slowing down', 'Light from the headlights on the road ahead', 'Sound from the engine', 'Air resistance heating the bodywork'], [0, 2, 3], 'Heat in the brakes, sound from the engine and heating from air resistance all spread energy into the surroundings that is not used to move the car. Headlights do a useful job: they light the road.'),
          fill('xq-sco-fourth-phys-energy-c4', 'Energy cannot be created or destroyed, only [[1]] between stores.', [['transferred']], 'The law of conservation of energy says energy is never used up. It is transferred between stores.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-phys-energy-b1', 'Which energy store increases when a cyclist pedals faster on level ground?', ['Gravitational store', 'Kinetic store', 'Chemical store', 'Elastic store'], 1, 'A faster moving cyclist has more kinetic energy in the kinetic store.'),
        tf('xq-sco-fourth-phys-energy-b2', 'A distance–time graph with a steeper line shows a faster object.', true, 'A steeper line means more distance is covered in the same time, so the speed is greater.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-physics',
    topic: {
      id: 'sco-fourth-phys-waves',
      title: 'Waves, electricity and space',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Wave properties and the electromagnetic spectrum, reflection and refraction, series and parallel circuits, and the Solar System.',
      objectives: ['Describe waves, electric circuits and the universe.'],
      lessons: [
        {
          id: 'xl-sco-fourth-phys-waves',
          title: 'Waves, circuits and the universe',
          subtitle: 'Wave properties, electric circuits and space',
          objective: 'Describe wave properties and the electromagnetic spectrum, explain reflection and refraction, compare series and parallel circuits, and outline the Solar System, day and night and the seasons.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Amplitude', meaning: 'The height of a wave from the middle to a peak; it shows how much energy the wave carries.' },
            { term: 'Refraction', meaning: 'The bending of light as it passes from one material to another at a different speed.' },
            { term: 'Potential difference', meaning: 'The energy transferred per unit charge, measured in volts (V).' },
          ],
          flashcards: [
            fc('What is the difference between transverse and longitudinal waves?', 'In transverse waves the vibrations are at right angles to the direction of travel; in longitudinal waves they are along it.'),
            fc('Put the first four planets from the Sun in order.', 'Mercury, Venus, Earth, Mars.'),
          ],
          pages: [
            pg('sco-fourth-phys-waves-1', 'teach', 'Waves, circuits and space', {
              tutorLine: 'I am Volt. Today we ride waves of sound and light, follow charge round a circuit, and travel out to the planets.',
              blocks: [
                p('A **wave** transfers energy from one place to another without transferring matter. In a **transverse** wave the vibrations are at right angles to the direction of travel (for example light and water waves). In a **longitudinal** wave the vibrations are along the direction of travel (for example sound).'),
                ul(['Amplitude tells you how much energy a wave carries. A bigger amplitude makes a sound louder or a light brighter.', 'Frequency is the number of waves per second, measured in hertz (Hz). A higher frequency makes a sound higher in pitch.', 'The electromagnetic spectrum includes radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. All travel at the speed of light in a vacuum.'],),
                p('Light travels in straight lines. When light hits a mirror it is **reflected**: the angle of incidence equals the angle of reflection. When light passes from air into glass or water it is **refracted**: it bends because its speed changes. White light can be split into a spectrum by a prism.'),
                p('In an **electric circuit**, current (measured in amperes, A) is the flow of charge. Potential difference (voltage, measured in volts, V) supplies energy to the charges. Components such as bulbs and resistors oppose the current: this is **resistance**. In a series circuit the current is the same everywhere and the voltage is shared. In a parallel circuit each branch gets the full cell voltage.'),
                p('The **Solar System** has the Sun at its centre, with eight planets in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Earth orbits the Sun once every 365.25 days. Day and night are caused by Earth rotating on its axis once every 24 hours. The seasons are caused by Earth’s axis being tilted, not by distance from the Sun.'),
                key('A light year is a distance, not a time: it is the distance light travels in one year.', 'Remember'),
              ],
            }),
            pg('sco-fourth-phys-waves-2', 'example', 'Working it out', {
              blocks: [
                eg('A light ray hits a mirror at an angle of 30° to the normal. At what angle does it reflect?', ['The normal is an imaginary line at right angles to the mirror surface.', 'The law of reflection says angle of incidence = angle of reflection.', 'The angle of incidence is 30°, so the angle of reflection is also 30°.', 'The ray leaves the mirror on the other side of the normal.'], '30°'),
                eg('A series circuit has a 3 V battery and two identical bulbs. What voltage does each bulb get?', ['In a series circuit, the cell voltage is shared between the components.', 'The bulbs are identical, so the voltage is shared equally.', '3 V ÷ 2 = 1.5 V per bulb.', 'The current is the same through both bulbs.'], '1.5 V each'),
                tip('In a parallel circuit, each branch gets the full voltage of the cell, so bulbs share the current and stay bright.', 'Circuit tip'),
              ],
            }),
            pg('sco-fourth-phys-waves-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-sco-fourth-phys-waves-p1', 'Which type of wave is sound?', ['Transverse, because it vibrates at right angles to travel', 'Longitudinal, because it vibrates along the direction of travel', 'Electromagnetic, because it travels through space', 'A wave that needs no particles'], 1, 'Sound is a longitudinal wave: its particles vibrate back and forth along the direction the wave travels.'),
                tf('xq-sco-fourth-phys-waves-p2', 'Light can travel through a vacuum, but sound cannot.', true, 'Light is an electromagnetic wave and needs no material to travel. Sound needs particles to vibrate, so it cannot cross the vacuum of space.'),
                fill('xq-sco-fourth-phys-waves-p3', 'The unit of potential difference (voltage) is the [[1]].', [['volt', 'volts']], 'Potential difference is measured in volts (V). Current is measured in amperes (A).'),
              ],
            }),
            pg('sco-fourth-phys-waves-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-phys-waves-q1', 'What causes the seasons on Earth?', ['Earth moving closer to the Sun in summer', 'The tilt of Earth’s axis as it orbits the Sun', 'The Moon blocking sunlight', 'Earth rotating once every 24 hours'], 1, 'Earth’s axis is tilted, so each hemisphere gets more direct sunlight at different times of the orbit. This causes the seasons; day and night come from Earth’s rotation.'),
                match('xq-sco-fourth-phys-waves-q2', 'Match each electrical quantity to its unit.', ['Current', 'Potential difference', 'Resistance'], ['Volts (V)', 'Ohms (Ω)', 'Amperes (A)'], [2, 0, 1], 'Current is measured in amperes (A), potential difference in volts (V), and resistance in ohms (Ω).'),
                order('xq-sco-fourth-phys-waves-q3', 'Put these planets in order of distance from the Sun, from closest to furthest.', ['Earth', 'Jupiter', 'Mercury', 'Mars'], [2, 0, 3, 1], 'The planets in order from the Sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.'),
              ],
              blocks: [key('Waves carry energy; the electromagnetic spectrum includes light; light reflects and refracts; circuits can be series or parallel; and Earth’s rotation and tilted orbit explain day, night and the seasons.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Waves, electricity and space',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-phys-waves-c1', 'A sound wave has a higher frequency. What does this change?', ['It becomes louder.', 'Its pitch becomes higher.', 'It stops travelling.', 'Its colour changes to white.'], 1, 'Frequency is the number of waves per second. A higher frequency sound wave has a higher pitch; amplitude controls loudness.'),
          tf('xq-sco-fourth-phys-waves-c2', 'A light year is a unit of time.', false, 'A light year is a distance: the distance light travels in one year. It is used to measure distances in space.'),
          multi('xq-sco-fourth-phys-waves-c3', 'Select two true statements about series circuits.', ['The current is the same at every point in the circuit.', 'The voltage is shared between the components.', 'Each branch gets the full voltage of the cell.', 'Adding more bulbs in series makes each bulb brighter.'], [0, 1], 'In a series circuit there is only one path, so the current is the same everywhere and the cell voltage is shared between components. Adding bulbs in series makes each one dimmer.'),
          fill('xq-sco-fourth-phys-waves-c4', 'The bending of light when it passes from air into glass is called [[1]].', [['refraction']], 'Refraction is the change in direction of light when it enters a material where its speed is different. Reflection is when light bounces off a surface.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-phys-waves-b1', 'Which planet is closest to the Sun?', ['Venus', 'Mercury', 'Earth', 'Mars'], 1, 'Mercury is the closest planet to the Sun, followed by Venus, Earth and Mars.'),
        fill('xq-sco-fourth-phys-waves-b2', 'The number of waves that pass a point each second is called the [[1]].', [['frequency']], 'Frequency is measured in hertz (Hz) and is the number of complete waves per second.'),
      ],
    },
  },
];
