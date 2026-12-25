import { compare, course, eg, fc, fill, key, match, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip, visual, vocab, written } from './builders';
import type { Course } from './types';

const NC_SCIENCE = 'https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study';

export const engKs3Science: Course = course({
  id: 'eng-ks3-science',
  nation: 'england',
  stageId: 'eng-ks3',
  subjectId: 'science',
  title: 'KS3 Science',
  subtitle: 'Key Stage 3 · Years 7–9',
  description: 'Key ideas in biology, chemistry and physics. Each topic is led by the matching Atlas tutor: Ivy for cells, Newton for particles and Volt for energy.',
  tutorId: 'ivy',
  yearHint: 'Years 7–9',
  sources: [NC_SCIENCE],
  topics: [
    {
      id: 'ks3-cells',
      title: 'Cells',
      strand: 'Biology — cells and organisation',
      yearHint: 'Year 7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Discover the building blocks of living things, how microscopes reveal them, and how specialised cells are shaped for their jobs.',
      objectives: [
        'Explain that living organisms are made of cells and that cells contain organelles with specific jobs.',
        'Use a light microscope and calculate total magnification.',
        'Explain how specialised cells are adapted to carry out a particular function.',
      ],
      skills: ['Using a microscope', 'Relating structure to function', 'Scientific vocabulary'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-cells-intro',
          title: 'Cells: the building blocks of life',
          subtitle: 'Under the microscope',
          objective: 'Describe the main parts of animal and plant cells and calculate the total magnification of a light microscope.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Cell', meaning: 'The smallest unit of a living organism.' },
            { term: 'Organelle', meaning: 'A small structure inside a cell with a specific job.' },
            { term: 'Nucleus', meaning: 'The organelle that controls the cell and contains the genetic material.' },
            { term: 'Mitochondria', meaning: 'Organelles where aerobic respiration releases energy.' },
            { term: 'Chloroplast', meaning: 'Plant cell organelle that absorbs light for photosynthesis.' },
          ],
          flashcards: [fc('What is the job of the nucleus?', 'It controls the cell and contains the genetic material.'), fc('Which two structures are in plant cells but not animal cells?', 'Cell wall and chloroplasts (and a permanent vacuole).'), fc('How do you find total magnification?', 'Eyepiece lens magnification × objective lens magnification.')],
          pages: [
            pg('c1-p1', 'teach', 'Life is made of cells', {
              tutorLine: 'Hello, I’m Ivy! Every living thing, from a beetle to a blue whale, is built from cells. Let’s take a look inside.',
              blocks: [
                p('All living organisms are made of **cells**. Some organisms are just one cell; you are made of trillions. Most cells are far too small to see without a microscope.'),
                p('A **light microscope** lets us see cells. You look through the **eyepiece lens**, which magnifies the image. The slide sits on the **stage** under the **objective lens**. The focusing wheel makes the image sharp.'),
                visual({ widget: 'cell', animal: true, interactive: true }, 'Click each label to find out what that part of an animal cell does.'),
                key('Total magnification = eyepiece lens magnification × objective lens magnification.', 'Microscope maths'),
                table(['Part', 'Job', 'In animal cells?', 'In plant cells?'], [['Nucleus', 'Controls the cell; contains genetic material', 'Yes', 'Yes'], ['Cytoplasm', 'Jelly-like substance where most reactions happen', 'Yes', 'Yes'], ['Cell membrane', 'Controls what enters and leaves the cell', 'Yes', 'Yes'], ['Mitochondria', 'Where respiration releases energy', 'Yes', 'Yes'], ['Cell wall', 'Supports and protects the cell', 'No', 'Yes'], ['Chloroplasts', 'Absorb light for photosynthesis', 'No', 'Yes'], ['Permanent vacuole', 'Contains cell sap', 'No', 'Yes']]),
              ],
            }),
            pg('c1-p2', 'example', 'Animal and plant cells', {
              blocks: [
                compare({ title: 'Animal cell', items: ['Cell membrane', 'Cytoplasm', 'Nucleus', 'Mitochondria', 'Ribosomes'] }, { title: 'Plant cell — also has', items: ['Cell wall (made of cellulose)', 'Chloroplasts', 'Permanent vacuole'] }),
                eg('Working out magnification', ['The eyepiece lens magnifies ×10.', 'The objective lens magnifies ×40.', 'Total magnification = 10 × 40 = 400.'], 'The cell appears 400 times larger than life.'),
                tip('If you change to a ×10 objective lens, the total magnification becomes 10 × 10 = 100. The image looks smaller but you see more of the cell.'),
              ],
            }),
            pg('c1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about cell parts and the microscope.',
              questions: [
                match('c1-p1q', 'Match each part of the cell to its job.', ['Nucleus', 'Mitochondria', 'Chloroplast', 'Cell membrane'], ['Absorbs light for photosynthesis', 'Controls what enters and leaves the cell', 'Controls the cell and holds the genetic material', 'Where respiration releases energy'], [2, 3, 0, 1], 'Nucleus — controls the cell; mitochondria — respiration; chloroplast — photosynthesis; cell membrane — controls entry and exit.'),
                mcq('c1-p2q', 'Which structure is found in plant cells but NOT in animal cells?', ['Chloroplast', 'Nucleus', 'Cell membrane', 'Cytoplasm'], 0, 'Chloroplasts are found in plant cells for photosynthesis. Animal cells do not have them.'),
                num('c1-p3q', 'A microscope has a ×10 eyepiece lens and a ×40 objective lens. What is the total magnification?', 400, 'Total magnification = 10 × 40 = 400.', { hint: 'Multiply the two magnifications.' }),
              ],
            }),
            pg('c1-p4', 'quiz', 'Check and recap', {
              questions: [
                fill('c1-q1', 'The [[1]] controls the cell and contains the genetic material.', [['nucleus']], 'The nucleus controls the cell and holds the genetic material.'),
                mcq('c1-q2', 'Which part of a light microscope holds the slide?', ['The stage', 'The eyepiece lens', 'The focusing wheel', 'The objective lens'], 0, 'The slide rests on the stage, below the objective lens.'),
              ],
              blocks: [key('Cells contain organelles with specific jobs. Plant cells also have a cell wall, chloroplasts and a permanent vacuole.', 'Remember')],
            }),
          ],
        },
        {
          id: 'ks3-cells-specialised',
          title: 'Specialised cells',
          subtitle: 'Shape for the job',
          objective: 'Explain how specialised cells are adapted for their functions and describe the process of differentiation.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Specialised cell', meaning: 'A cell with a shape and features that help it do one particular job.' },
            { term: 'Differentiation', meaning: 'The process by which an unspecialised cell develops features to become specialised.' },
            { term: 'Surface area', meaning: 'The total area of a cell’s outer surface. A larger surface area lets more substances move in or out.' },
          ],
          flashcards: [fc('What is differentiation?', 'The process by which a cell becomes specialised for its job.'), fc('How is a sperm cell adapted to its job?', 'It has a tail for swimming and many mitochondria to release energy.'), fc('How is a root hair cell adapted?', 'It has a long thin extension that increases surface area for absorbing water and minerals.')],
          pages: [
            pg('c2-p1', 'teach', 'One shape, one job', {
              tutorLine: 'Not all cells look the same. Many have a shape that suits a particular job perfectly. We call them specialised cells.',
              blocks: [
                p('Most cells in a plant or animal start out unspecialised. When a cell develops the features it needs for a particular job, we say it has become **specialised**. The process is called **differentiation**.'),
                table(['Cell', 'Job', 'Adaptations'], [['Red blood cell', 'Carries oxygen around the body', 'Biconcave disc shape gives a large surface area; no nucleus leaves more room for haemoglobin'], ['Sperm cell', 'Fertilises an egg cell', 'Long tail to swim; many mitochondria to release energy; enzymes in the head to help it enter the egg'], ['Nerve cell', 'Carries electrical impulses', 'Very long so it reaches far; branched endings connect to other cells'], ['Root hair cell (plant)', 'Absorbs water and mineral ions from the soil', 'Long, thin extension gives a large surface area'], ['Palisade cell (plant)', 'Photosynthesis', 'Packed with chloroplasts near the top of the leaf'], ['Ciliated cell', 'Moves mucus out of the airways', 'Tiny hair-like cilia on the surface beat to move mucus']]),
                key('Structure matches function: a specialised cell’s shape and parts help it do its job efficiently.', 'Big idea'),
              ],
            }),
            pg('c2-p2', 'example', 'Explaining an adaptation', {
              blocks: [
                eg('Why is a sperm cell suited to its job?', ['Job: reach the egg and fertilise it.', 'It has a tail so it can swim.', 'It has many mitochondria to release the energy it needs to swim.', 'Its streamlined head helps it move through fluid.'], 'Its structure helps it carry out its function.'),
                tip('When you explain an adaptation, always link the feature to the job: “It has … so that it can …”.', 'Exam tip'),
              ],
            }),
            pg('c2-p3', 'practice', 'Your turn', {
              questions: [
                match('c2-p1q', 'Match each specialised cell to its job.', ['Red blood cell', 'Nerve cell', 'Root hair cell', 'Palisade cell'], ['Absorbs light energy for photosynthesis', 'Carries oxygen around the body', 'Absorbs water and mineral ions from the soil', 'Carries electrical impulses around the body'], [1, 3, 2, 0], 'Red blood cell — oxygen; nerve cell — electrical impulses; root hair cell — water and minerals; palisade cell — photosynthesis.'),
                mcq('c2-p2q', 'Why does a sperm cell contain many mitochondria?', ['To release energy for swimming', 'To store genetic material', 'To absorb light', 'To make it heavier'], 0, 'Mitochondria release energy. The sperm cell needs energy to swim its tail.'),
                written('c2-p3q', 'Explain how a root hair cell is adapted for its job.', 1, [
                  { text: 'It has a long, thin extension that gives a large surface area for absorbing water and mineral ions.', accepted: ['long', 'surface area', 'thin extension', 'larger surface'] },
                ], 'A root hair cell has a long, thin extension that gives it a large surface area, so it can absorb more water and mineral ions from the soil.', 'Name the adaptation and link it to absorption.', { hint: 'Think about surface area.' }),
              ],
            }),
            pg('c2-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('c2-q1', 'What is differentiation?', ['The process by which a cell becomes specialised for its job', 'The process of cell division', 'The process of a cell dying', 'The process of a cell absorbing water'], 0, 'Differentiation is when an unspecialised cell develops features to become specialised.'),
                tf('c2-q2', 'A red blood cell has no nucleus. This leaves more room to carry oxygen.', true, 'The space that a nucleus would take up is filled with haemoglobin instead.'),
              ],
              blocks: [key('Specialised cells have adaptations that help them do their job. Always link the feature to the function.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Cells checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('kccp-1', 'Which part of a cell controls its activities?', ['Nucleus', 'Cell membrane', 'Cytoplasm', 'Cell wall'], 0, 'The nucleus controls the cell and contains genetic material.'),
          mcq('kccp-2', 'Which of these is found in a plant cell but NOT in an animal cell?', ['Chloroplast', 'Mitochondria', 'Nucleus', 'Cytoplasm'], 0, 'Chloroplasts are only found in plant cells.'),
          fill('kccp-3', 'The [[1]] controls what enters and leaves a cell.', [['cell membrane', 'membrane']], 'The cell membrane is a partially permeable barrier around the cell.'),
          num('kccp-4', 'A microscope has a ×15 eyepiece lens and a ×20 objective lens. What is the total magnification?', 300, 'Total magnification = 15 × 20 = 300.', { hint: 'Multiply the magnifications.' }),
          match('kccp-5', 'Match each cell to its job.', ['Palisade cell', 'Ciliated cell', 'Sperm cell', 'Red blood cell'], ['Moves mucus out of the airways', 'Carries oxygen', 'Fertilises an egg cell', 'Photosynthesis'], [3, 0, 2, 1], 'Palisade cell — photosynthesis; ciliated cell — moves mucus; sperm cell — fertilises an egg; red blood cell — carries oxygen.'),
          mcq('kccp-6', 'Why does a nerve cell have a long fibre?', ['To carry electrical impulses over long distances', 'To absorb light', 'To store starch', 'To produce mucus'], 0, 'A long fibre allows the nerve cell to carry impulses between distant parts of the body.'),
          written('kccp-7', 'Explain how a ciliated cell is adapted to move mucus out of the lungs.', 2, [
            { text: 'It has tiny hair-like cilia on its surface.', accepted: ['cilia', 'hairs', 'hair-like'] },
            { text: 'The cilia beat (waft) to move mucus away from the lungs.', accepted: ['beat', 'waft', 'move the mucus', 'sweep', 'push'] },
          ], 'A ciliated cell has tiny hair-like structures called cilia on its surface. The cilia beat to sweep mucus, with trapped dust and germs, away from the lungs.', 'Name the structure and say what it does.', { hint: 'Think about tiny hairs that beat.' }),
          tf('kccp-8', 'Differentiation is the process by which a cell becomes specialised.', true, 'Differentiation is how an unspecialised cell develops features for a particular job.'),
        ],
      },
      booster: [
        mcq('kcb-1', 'Which part of the cell releases energy during respiration?', ['Mitochondria', 'Nucleus', 'Cell wall', 'Vacuole'], 0, 'Mitochondria are where aerobic respiration happens.'),
        fill('kcb-2', 'Plant cells are supported by a cell [[1]] made of cellulose.', [['wall']], 'The cell wall is made of cellulose and supports the cell.'),
        mcq('kcb-3', 'Which cell carries oxygen around the body?', ['Red blood cell', 'Nerve cell', 'Root hair cell', 'Palisade cell'], 0, 'Red blood cells carry oxygen using haemoglobin.'),
        num('kcb-4', 'A microscope has a ×10 eyepiece and a ×10 objective lens. What is the total magnification?', 100, '10 × 10 = 100.'),
      ],
    },
    {
      id: 'ks3-particles',
      title: 'Particles and states of matter',
      strand: 'Chemistry — matter',
      yearHint: 'Year 7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the particle model to explain solids, liquids and gases, and what happens during melting, freezing, boiling and condensing.',
      objectives: [
        'Describe the arrangement, movement and energy of particles in solids, liquids and gases.',
        'Use the particle model to explain properties such as shape, compressibility and diffusion.',
        'Describe changes of state and explain that mass is conserved.',
      ],
      skills: ['Using the particle model', 'Explaining properties', 'Scientific diagrams'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-particles-states',
          title: 'Particles and the three states',
          subtitle: 'Solid, liquid and gas',
          objective: 'Describe the arrangement and movement of particles in solids, liquids and gases, and use this to explain their properties.',
          minutes: 9,
          tutorId: 'newton',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Particle', meaning: 'A very small piece of matter. All matter is made of particles.' },
            { term: 'Particle model', meaning: 'A model that explains the properties of solids, liquids and gases by thinking about their particles.' },
            { term: 'Diffusion', meaning: 'The spreading of particles from an area of higher concentration to lower concentration.' },
          ],
          flashcards: [fc('How are particles arranged in a solid?', 'Closely packed in a regular arrangement, vibrating on the spot.'), fc('Why can gases be compressed easily?', 'There are large spaces between the particles.'), fc('Why can liquids flow but not solids?', 'Liquid particles can slide past each other; solid particles are fixed in place.')],
          pages: [
            pg('p1-p1', 'teach', 'A model for matter', {
              tutorLine: 'Greetings, I’m Newton. Everything around you is made of tiny particles. Their arrangement explains almost everything about solids, liquids and gases.',
              blocks: [
                p('Everything is made of tiny **particles**. The **particle model** describes how particles are arranged and how they move in each state.'),
                visual({ widget: 'particles', initial: 'solid', interactive: true }, 'Move the temperature slider to see how particles change from solid to liquid to gas.'),
                table(['State', 'Arrangement', 'Movement', 'Shape and volume'], [['Solid', 'Closely packed in a regular pattern', 'Vibrate about fixed positions', 'Fixed shape and fixed volume'], ['Liquid', 'Close together but randomly arranged', 'Move and slide past each other', 'Takes the shape of its container; fixed volume'], ['Gas', 'Far apart and randomly arranged', 'Move quickly in all directions', 'Fills its container; no fixed shape or volume']]),
                key('The three states differ in how closely particles are packed and how freely they can move.', 'Big idea'),
              ],
            }),
            pg('p1-p2', 'example', 'Explaining properties', {
              blocks: [
                eg('Why does a gas spread out to fill a room?', ['Gas particles are far apart and move quickly in all directions.', 'They collide with each other and with the walls of the room.', 'So the gas spreads out until it fills the whole space available.'], 'Particles move freely in all directions.'),
                eg('Why is a gas easy to compress?', ['There are large empty spaces between gas particles.', 'Squashing the gas pushes the particles closer together.'], 'Lots of empty space between particles.'),
                eg('Diffusion', ['Someone sprays perfume at one side of a room.', 'Perfume particles move randomly and collide with air particles.', 'Over time they spread from where there are many to where there are few.'], 'Diffusion: spreading from high to low concentration.'),
                tip('In diagrams, more particles in a box and closer together means a higher pressure or a more dense substance — if the temperature stays the same.'),
              ],
            }),
            pg('p1-p3', 'practice', 'Your turn', {
              questions: [
                mcq('p1-p1q', 'In which state are particles in a fixed, regular arrangement?', ['Solid', 'Liquid', 'Gas', 'It is the same in all states'], 0, 'In a solid, particles are held in a regular pattern and only vibrate.'),
                multi('p1-p2q', 'Select ALL the properties that describe a gas.', ['Easy to compress', 'Has a fixed shape', 'Spreads to fill its container', 'Particles move quickly in all directions'], [0, 2, 3], 'Gases are easy to compress, fill their container and have fast-moving, widely spaced particles. They do not have a fixed shape.'),
                fill('p1-p3q', 'As a substance is heated, its particles gain energy and move [[1]].', [['faster', 'more quickly', 'quicker']], 'Heating transfers energy to the particles, so they move faster.'),
              ],
            }),
            pg('p1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('p1-q1', 'Particles in a liquid can slide past each other.', true, 'In a liquid, particles are close but free to move around and slide past one another.'),
                mcq('p1-q2', 'Why is a gas easy to compress?', ['There are large spaces between the particles', 'The particles are very large', 'The particles are fixed in place', 'The particles have no mass'], 0, 'The empty space between gas particles can be reduced by squashing the gas.'),
              ],
              blocks: [key('Solid: fixed, regular, vibrating. Liquid: close, random, sliding. Gas: far apart, fast, random.', 'Remember')],
            }),
          ],
        },
        {
          id: 'ks3-particles-changes',
          title: 'Changes of state',
          subtitle: 'Melting, freezing and more',
          objective: 'Describe changes of state using the particle model and explain that mass is conserved.',
          minutes: 9,
          tutorId: 'newton',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Melting', meaning: 'The change from solid to liquid.' },
            { term: 'Boiling (evaporation)', meaning: 'The change from liquid to gas.' },
            { term: 'Condensation', meaning: 'The change from gas to liquid.' },
            { term: 'Freezing', meaning: 'The change from liquid to solid.' },
            { term: 'Mass is conserved', meaning: 'The total mass stays the same during a change of state because no particles are gained or lost.' },
          ],
          flashcards: [fc('What is the change from gas to liquid called?', 'Condensation.'), fc('What happens to particles during melting?', 'They gain energy and start to move past each other.'), fc('Is mass lost when ice melts?', 'No. The particles are only rearranged, so mass is conserved.')],
          pages: [
            pg('p2-p1', 'teach', 'Changing state by heating and cooling', {
              tutorLine: 'When you heat a substance, you transfer energy to its particles. That energy can change how the particles are arranged.',
              blocks: [
                p('Energy is transferred to the particles when a substance is **heated**, and transferred away when it is **cooled**. The particles themselves do not change into different particles: only their arrangement and movement change.'),
                table(['Change', 'From → to', 'Energy', 'What happens to particles'], [['Melting', 'Solid → liquid', 'Gains energy', 'Vibrate faster and break free from fixed positions'], ['Freezing', 'Liquid → solid', 'Loses energy', 'Slow down and lock into a regular arrangement'], ['Boiling / evaporating', 'Liquid → gas', 'Gains energy', 'Move fast enough to break away from each other'], ['Condensing', 'Gas → liquid', 'Loses energy', 'Slow down and come close together again']]),
                key('Mass is conserved during a change of state. The particles are only rearranged, so no mass is gained or lost.', 'Conservation of mass'),
              ],
            }),
            pg('p2-p2', 'example', 'Heating ice to steam', {
              blocks: [
                eg('What happens as ice is heated strongly?', ['Ice melts at 0 °C to form liquid water.', 'Water particles gain energy and start to slide past one another.', 'At 100 °C water boils to form steam (a gas).', 'Steam particles move far apart and quickly in all directions.', 'Throughout, the particles are still water particles.'], 'A physical change: no new substance is made.'),
                tip('“Evaporation” happens at the surface at any temperature; “boiling” happens throughout the liquid at a specific boiling point. Both change liquid to gas.', 'Useful words'),
                vocab([['Sublimation', 'solid → gas directly, such as dry ice (solid carbon dioxide)']]),
              ],
            }),
            pg('p2-p3', 'practice', 'Your turn', {
              questions: [
                match('p2-p1q', 'Match each change of state to its meaning.', ['Melting', 'Freezing', 'Condensing', 'Boiling'], ['Gas to liquid', 'Liquid to gas', 'Solid to liquid', 'Liquid to solid'], [2, 3, 0, 1], 'Melting — solid to liquid; freezing — liquid to solid; condensing — gas to liquid; boiling — liquid to gas.'),
                fill('p2-p2q', 'The change from gas to liquid is called [[1]].', [['condensation', 'condensing']], 'When a gas cools and becomes a liquid, we call it condensation.'),
                mcq('p2-p3q', 'What happens to water particles when water freezes?', ['They move less and become fixed in a regular arrangement', 'They disappear', 'They turn into different particles', 'They move faster and further apart'], 0, 'Freezing removes energy. Particles slow down and lock into place.'),
              ],
            }),
            pg('p2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('p2-q1', 'When water boils, the water particles turn into different particles.', false, 'The particles are still water particles. Boiling only changes how they are arranged and how they move.'),
                mcq('p2-q2', 'Which statement about mass is true when ice melts?', ['The mass stays the same because the particles are only rearranged', 'The mass increases as it melts', 'The mass decreases as it melts', 'The mass turns into energy'], 0, 'No particles are added or lost, so mass is conserved.'),
              ],
              blocks: [key('Heating gives particles energy (melting, boiling). Cooling removes energy (freezing, condensing). Mass stays the same.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Particles and states checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('kpcp-1', 'Which state has a fixed volume but takes the shape of its container?', ['Liquid', 'Solid', 'Gas', 'None of them'], 0, 'Liquid particles are close together (fixed volume) but can slide, so a liquid takes the shape of its container.'),
          fill('kpcp-2', 'The change from solid to liquid is called [[1]].', [['melting']], 'Melting is the change from solid to liquid.'),
          tf('kpcp-3', 'Gas particles are very close together.', false, 'Gas particles are far apart with large spaces between them.'),
          mcq('kpcp-4', 'Why does a liquid flow but a solid does not?', ['Liquid particles can slide past each other, but solid particles are fixed in place', 'Liquid particles are heavier', 'Liquid particles do not move at all', 'Solids have no particles'], 0, 'In a liquid, particles are free to move around each other, so the liquid flows.'),
          match('kpcp-5', 'Match each change of state to its name.', ['Liquid → gas', 'Gas → liquid', 'Liquid → solid', 'Solid → liquid'], ['Freezing', 'Boiling', 'Melting', 'Condensing'], [1, 3, 0, 2], 'Liquid to gas is boiling; gas to liquid is condensing; liquid to solid is freezing; solid to liquid is melting.'),
          fill('kpcp-6', 'When steam condenses, its particles [[1]] energy to the surroundings.', [['lose', 'transfer', 'give out', 'release']], 'Condensation happens when particles lose energy and slow down enough to come close together.'),
          written('kpcp-7', 'Explain, using particles, why a gas can be compressed much more easily than a liquid.', 2, [
            { text: 'Gas particles are far apart with large spaces between them.', accepted: ['far apart', 'large spaces', 'spaces between', 'widely spaced'] },
            { text: 'Liquid particles are already close together with little empty space (so cannot be squeezed much).', accepted: ['close together', 'no space', 'little space', 'already close'] },
          ], 'Gas particles are far apart with large spaces between them, so squashing pushes the particles closer together. Liquid particles are already close together with very little empty space, so a liquid is almost incompressible.', 'Compare the spacing of the particles in each state.', { hint: 'Think about the empty space between particles.' }),
          tf('kpcp-8', 'Mass is conserved when a substance changes state.', true, 'The particles are only rearranged, so no mass is gained or lost.'),
        ],
      },
      booster: [
        mcq('kpb-1', 'Which state has particles arranged in a regular pattern?', ['Solid', 'Liquid', 'Gas', 'All three'], 0, 'Particles in a solid form a regular pattern.'),
        fill('kpb-2', 'The change from liquid to gas is called [[1]].', [['boiling', 'evaporating', 'evaporation']], 'Boiling or evaporating changes a liquid to a gas.'),
        tf('kpb-3', 'Particles in a gas move randomly in all directions.', true, 'Gas particles move quickly and randomly.'),
        mcq('kpb-4', 'What happens to particles when they are cooled?', ['They lose energy and move more slowly', 'They gain energy and move faster', 'They turn into different particles', 'They double in size'], 0, 'Cooling removes energy, so particles move more slowly.'),
      ],
    },
    {
      id: 'ks3-energy',
      title: 'Energy stores and transfers',
      strand: 'Physics — energy',
      yearHint: 'Year 7–8',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn the energy stores, the ways energy is transferred between them, and the law of conservation of energy.',
      objectives: [
        'Name the main energy stores and describe the ways energy is transferred between them.',
        'Explain, with examples, that energy is conserved.',
      ],
      skills: ['Using energy diagrams', 'Explaining transfers', 'Scientific reasoning'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-energy-stores',
          title: 'Energy stores and transfers',
          subtitle: 'Nothing is ever lost',
          objective: 'Describe energy stores and transfers, and explain that energy is conserved.',
          minutes: 9,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Energy store', meaning: 'A way energy is held, such as kinetic, chemical or gravitational potential.' },
            { term: 'Energy transfer', meaning: 'The movement of energy from one store to another, for example by heating or electrically.' },
            { term: 'Conservation of energy', meaning: 'Energy cannot be created or destroyed, only transferred or stored.' },
          ],
          flashcards: [fc('Name four energy stores.', 'Kinetic, gravitational potential, chemical, thermal (also elastic, magnetic, electrostatic, nuclear).'), fc('How is energy transferred inside a torch?', 'Electrically, from the chemical store in the battery to the thermal and light around the bulb.'), fc('State the law of conservation of energy.', 'Energy cannot be created or destroyed, only transferred or stored.')],
          pages: [
            pg('e1-p1', 'teach', 'Stores and pathways', {
              tutorLine: 'Hello, I’m Volt. Physics uses simple ideas to explain a lot. Energy is one of the most useful: it is always stored somewhere and always moves somewhere.',
              blocks: [
                p('**Energy** cannot be created or destroyed. It is only **transferred** from one store to another. This idea is called the **conservation of energy**.'),
                table(['Energy store', 'What it means', 'Example'], [['Kinetic', 'Energy of a moving object', 'A running child'], ['Gravitational potential', 'Energy stored by an object raised up', 'A ball on a high shelf'], ['Elastic potential', 'Energy stored in a stretched or squashed object', 'A drawn bow'], ['Chemical', 'Energy stored in fuels and food', 'Chocolate bar, battery'], ['Thermal', 'Energy stored in the vibration of particles', 'A hot cup of tea'], ['Magnetic', 'Energy stored by magnets', 'Two repelling magnets'], ['Electrostatic', 'Energy stored by electric charges', 'A charged balloon near hair'], ['Nuclear', 'Energy stored in the nucleus of atoms', 'Fuel rods in a power station']]),
                p('Energy moves between stores through **pathways**: mechanically (by forces), electrically (by a current), by heating (from hotter to colder), and by radiation (light and sound).'),
                key('Name the store where the energy starts, the store where it ends up, and the pathway between them.', 'How to describe a transfer'),
              ],
            }),
            pg('e1-p2', 'example', 'A dropped ball', {
              blocks: [
                eg('Describe the energy transfer for a dropped ball', ['At the top, the ball has energy in its gravitational potential store.', 'As it falls, energy is transferred mechanically to its kinetic store.', 'The ball speeds up, so the kinetic store increases.', 'When it hits the ground, energy is transferred by sound and by heating to the surroundings.'], 'Energy is conserved at every step.'),
                eg('A torch', ['The battery stores energy in a chemical store.', 'Energy is transferred electrically to the bulb.', 'The bulb transfers energy by radiation (light) to the surroundings and by heating, warming the bulb.'], 'Chemical → electrical → light and thermal.'),
                tip('Say “energy is transferred” rather than “energy is used up”. Energy is never used up: it ends up in another store, often the thermal store of the surroundings.', 'Useful language'),
              ],
            }),
            pg('e1-p3', 'practice', 'Your turn', {
              questions: [
                match('ks3-stores-p1q', 'Match each object to its main energy store.', ['Moving cyclist', 'Stretched rubber band', 'Chocolate bar', 'Ball on a high shelf'], ['Chemical store', 'Gravitational potential store', 'Kinetic store', 'Elastic store'], [2, 3, 0, 1], 'Moving cyclist — kinetic; stretched rubber band — elastic; chocolate bar — chemical; ball on a shelf — gravitational potential.'),
                mcq('ks3-stores-p2q', 'A battery transfers energy to a lamp by an electric current. Which pathway is this?', ['Electrical', 'Mechanical', 'By heating', 'By sound'], 0, 'An electric current transfers energy electrically.'),
                fill('ks3-stores-p3q', 'Energy is never created or destroyed, only transferred or [[1]].', [['stored']], 'The law of conservation of energy: energy is only transferred between stores.'),
              ],
            }),
            pg('e1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3-stores-q1', 'A stretched spring stores energy in its elastic store.', true, 'Stretching or squashing an elastic object stores energy in its elastic store.'),
                mcq('ks3-stores-q2', 'A book sliding along a table slows down. Where does most of the energy go?', ['It is transferred to the surroundings by heating and sound', 'It is destroyed', 'It goes into a chemical store in the table', 'It disappears'], 0, 'Friction transfers energy to the thermal stores of the book, table and air, with some transferred by sound. Energy is conserved.'),
              ],
              blocks: [key('Energy is stored in kinetic, gravitational, elastic, chemical, thermal and other stores, and transferred by forces, electricity, heating or radiation.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Energy checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('kecp-1', 'Which store describes the energy of a moving object?', ['Kinetic', 'Chemical', 'Elastic', 'Nuclear'], 0, 'Kinetic energy is the energy of movement.'),
          tf('kecp-2', 'Energy can be created when a fuel burns.', false, 'Energy cannot be created. Burning transfers energy from the chemical store to thermal and light stores.'),
          fill('kecp-3', 'Energy is transferred by a force through a distance. This pathway is called [[1]].', [['mechanically', 'mechanical', 'mechanically']], 'A force moving an object transfers energy mechanically.'),
          match('kecp-4', 'Match each situation to the main store.', ['A hot drink', 'A compressed spring', 'Food', 'A raised weight'], ['Elastic store', 'Thermal store', 'Gravitational potential store', 'Chemical store'], [1, 0, 3, 2], 'Hot drink — thermal; compressed spring — elastic; food — chemical; raised weight — gravitational potential.'),
          mcq('kecp-5', 'A candle burns and gives out light and heat. Complete the sentence: Energy is transferred from the chemical store of the wax to the …', ['thermal and radiation (light) surroundings', 'kinetic store of the candle only', 'elastic store of the air', 'nuclear store of the wick'], 0, 'Burning transfers energy from the chemical store to thermal stores and by radiation (light).'),
          written('kecp-6', 'Describe the energy transfer when a footballer kicks a ball that is lying on the ground.', 2, [
            { text: 'The footballer transfers energy from a chemical store in their muscles.', accepted: ['chemical', 'muscles'] },
            { text: 'Energy is transferred mechanically to the kinetic store of the ball.', accepted: ['kinetic', 'mechanically', 'moves', 'movement'] },
          ], 'Energy is transferred from the chemical store in the footballer’s muscles. It is transferred mechanically by the force of the kick to the kinetic store of the ball, which moves off.', 'Name the starting store and the final store.'),
        ],
      },
      booster: [
        mcq('keb-1', 'Which store holds energy in food?', ['Chemical', 'Kinetic', 'Thermal', 'Magnetic'], 0, 'Food stores energy chemically.'),
        tf('keb-2', 'Energy is destroyed when a machine stops moving.', false, 'Energy is transferred to other stores, such as the thermal store of the surroundings.'),
        match('keb-3', 'Match object to store.', ['A moving car', 'A stretched spring'], ['Elastic store', 'Kinetic store'], [1, 0], 'Moving car — kinetic; stretched spring — elastic.'),
        fill('keb-4', 'Energy cannot be created or destroyed. It is [[1]] between stores.', [['transferred', 'moved']], 'Energy is only transferred from one store to another.'),
      ],
    },
    {
      id: 'ks3-forces',
      title: 'Forces and motion',
      strand: 'Physics — forces',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn what forces are, how to measure them in newtons, and how balanced and unbalanced forces change the way objects move.',
      objectives: [
        'Describe forces as pushes or pulls and measure them with a force meter.',
        'Explain balanced and unbalanced forces and the effect of forces on motion.',
      ],
      skills: ['Measuring forces', 'Drawing force diagrams', 'Explaining motion'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-forces-intro',
          title: 'Forces: pushes, pulls and balance',
          subtitle: 'What makes things start or stop moving',
          objective: 'Describe forces as pushes or pulls, measure them in newtons, and use balanced and unbalanced forces to explain motion.',
          minutes: 9,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Force', meaning: 'A push or a pull on an object. Forces are measured in newtons (N).' },
            { term: 'Newton meter', meaning: 'A force meter that measures force in newtons.' },
            { term: 'Balanced forces', meaning: 'Forces that cancel out, giving a resultant force of zero.' },
            { term: 'Resultant force', meaning: 'The single force that has the same effect as all the forces acting together.' },
          ],
          flashcards: [
            fc('What unit is used to measure force?', 'The newton (N).'),
            fc('What is the resultant force when forces are balanced?', 'Zero newtons.'),
            fc('Name three contact forces.', 'Friction, air resistance and upthrust (also tension and normal contact force).'),
          ],
          pages: [
            pg('f1-p1', 'teach', 'Pushes and pulls', {
              tutorLine: 'Hello, I’m Volt! A force is simply a push or a pull. Forces explain why things start moving, slow down or stay still.',
              blocks: [
                p('A **force** is a push or a pull on an object. We measure force in **newtons (N)** with a **newton meter** (also called a force meter).'),
                table(['Type of force', 'Examples', 'Contact or non-contact?'], [['Contact forces', 'Friction, air resistance, upthrust, tension', 'Contact — objects must touch'], ['Non-contact forces', 'Gravity, magnetism, electrostatic force', 'Non-contact — objects act at a distance']]),
                p('Forces act in pairs on an object. We can show them with arrows on a **force diagram**. If the forces cancel out, we say they are **balanced** and the resultant force is zero. If they do not cancel out, the resultant force is **unbalanced** and it changes the object’s motion.'),
                key('Balanced forces: no change in motion. Unbalanced forces: a change in speed or direction.', 'Big idea'),
              ],
            }),
            pg('f1-p2', 'example', 'Balanced or unbalanced?', {
              blocks: [
                eg('A game of tug of war', ['Team A pulls left with 300 N.', 'Team B pulls right with 200 N.', 'The forces act in opposite directions, so we subtract: 300 − 200 = 100 N.', 'The resultant force is 100 N to the left, so the rope speeds up to the left.'], 'An unbalanced force of 100 N to the left.'),
                eg('A book resting on a table', ['Gravity pulls the book down with a force equal to its weight.', 'The table pushes up on the book with an equal force.', 'The two forces are the same size and opposite in direction.', 'They cancel out, so the resultant force is zero.'], 'The forces are balanced, so the book stays at rest.'),
                tip('When two forces act in the same direction, add them. When they act in opposite directions, subtract the smaller from the larger.', 'Working out the resultant'),
              ],
            }),
            pg('f1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about forces and resultant force.',
              questions: [
                mcq('ks3s-forces-p1q', 'Which unit is used to measure force?', ['Newton', 'Kilogram', 'Metre', 'Second'], 0, 'Forces are measured in newtons (N) with a newton meter.'),
                multi('ks3s-forces-p2q', 'Select ALL the non-contact forces.', ['Gravity', 'Magnetism', 'Friction', 'Electrostatic force'], [0, 1, 3], 'Gravity, magnetism and electrostatic force act at a distance. Friction only acts when surfaces touch.'),
                num('ks3s-forces-p3q', 'Two teams pull a rope. Team A pulls left with 300 N and Team B pulls right with 200 N. What is the size of the resultant force, in newtons?', 100, 'The forces act in opposite directions, so subtract: 300 − 200 = 100 N. The resultant force acts to the left.', { hint: 'Subtract the smaller force from the larger force.' }),
                tf('ks3s-forces-p4q', 'A force meter measures force in newtons.', true, 'A newton meter (force meter) measures force in newtons.'),
              ],
            }),
            pg('f1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3s-forces-q1', 'If the forces on a moving object are balanced, the object keeps moving at the same speed in the same direction.', true, 'Balanced forces give a resultant force of zero, so the motion does not change.'),
                mcq('ks3s-forces-q2', 'A car is speeding up along a straight road. What can you say about the forces on the car?', ['The driving force is larger than the resistive forces', 'The forces on the car are balanced', 'The resistive forces are larger than the driving force', 'There are no forces acting on the car'], 0, 'To speed up, the resultant force must be in the direction of motion, so the driving force is larger than the resistive forces.'),
              ],
              blocks: [key('Forces are pushes or pulls measured in newtons. Balanced forces give no change in motion; unbalanced forces change speed or direction.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Forces and motion checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks3s-forces-cp1', 'What is a force?', ['A push or a pull on an object', 'A type of energy store', 'A way of measuring mass', 'A kind of particle'], 0, 'A force is a push or a pull on an object.'),
          tf('ks3s-forces-cp2', 'Friction is a non-contact force.', false, 'Friction is a contact force. It acts when two surfaces touch and slide past each other.'),
          fill('ks3s-forces-cp3', 'Forces are measured in [[1]].', [['newtons', 'newton', 'N']], 'The newton (N) is the unit of force.'),
          mcq('ks3s-forces-cp4', 'A book rests on a table. Which statement is correct?', ['The forces on the book are balanced', 'The resultant force on the book acts upwards', 'Gravity does not act on the book', 'The book has no weight'], 0, 'The upward push of the table balances the downward pull of gravity, so the resultant force is zero.'),
          num('ks3s-forces-cp5', 'A box is pushed to the right with 50 N and pulled to the left with 20 N. What is the size of the resultant force, in newtons?', 30, 'Subtract the smaller force from the larger: 50 − 20 = 30 N to the right.', { hint: 'The forces act in opposite directions.' }),
          written('ks3s-forces-cp6', 'A cyclist stops pedalling and slowly comes to a stop. Explain what happens to the forces on the bicycle.', 2, [
            { text: 'The resistive forces (air resistance and friction) are larger than the driving force.', accepted: ['resistive', 'air resistance', 'friction', 'drag', 'larger than the driving'] },
            { text: 'There is an unbalanced resultant force acting backwards, which slows the bicycle down.', accepted: ['unbalanced', 'resultant', 'backwards', 'slows', 'decelerates'] },
          ], 'When the cyclist stops pedalling, there is little or no driving force. Air resistance and friction are larger, so there is an unbalanced resultant force acting backwards. This slows the bicycle down until it stops.', 'Compare the driving force with the resistive forces.', { hint: 'Think about which force is bigger when the cyclist is slowing down.' }),
        ],
      },
      booster: [
        mcq('ks3s-forces-b1', 'Which force opposes the motion of a falling parachute through the air?', ['Air resistance', 'Magnetism', 'Electrostatic force', 'Friction between the parachute and the ground'], 0, 'Air resistance is a contact force that acts against objects moving through the air.'),
        fill('ks3s-forces-b2', 'When the forces on an object are balanced, the resultant force is [[1]] newtons.', [['zero', '0']], 'Balanced forces cancel out, so the resultant force is zero.'),
        tf('ks3s-forces-b3', 'Gravity is a non-contact force that pulls objects towards the Earth.', true, 'Gravity acts at a distance, without objects touching.'),
      ],
    },
    {
      id: 'ks3-reactions',
      title: 'Chemical reactions',
      strand: 'Chemistry — reactions',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Recognise chemical reactions, write word equations, and use the pH scale to describe acids and alkalis.',
      objectives: [
        'Describe chemical reactions using word equations.',
        'Explain acids and alkalis and use the pH scale.',
      ],
      skills: ['Writing word equations', 'Using indicators', 'Explaining neutralisation'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-reactions-equations',
          title: 'Chemical reactions and word equations',
          subtitle: 'New substances are made',
          objective: 'Recognise the signs of a chemical reaction and describe reactions using word equations.',
          minutes: 9,
          tutorId: 'newton',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Chemical reaction', meaning: 'A change in which new substances are made from the starting substances.' },
            { term: 'Reactant', meaning: 'A starting substance in a chemical reaction.' },
            { term: 'Product', meaning: 'A new substance made in a chemical reaction.' },
            { term: 'Word equation', meaning: 'A way of writing a reaction using the names of reactants and products.' },
          ],
          flashcards: [
            fc('What are the starting substances in a reaction called?', 'Reactants.'),
            fc('What are the new substances made in a reaction called?', 'Products.'),
            fc('Name three signs that a chemical reaction has happened.', 'A colour change, a gas forming, a temperature change, or a solid (precipitate) forming in a solution.'),
          ],
          pages: [
            pg('r1-p1', 'teach', 'Making new substances', {
              tutorLine: 'Greetings, I’m Newton. In a chemical reaction, the starting substances change into completely new substances. We show this with a word equation.',
              blocks: [
                p('In a **chemical reaction**, atoms are rearranged to make **new substances**. The starting substances are called **reactants** and the new substances are called **products**.'),
                p('Signs that a chemical reaction has happened include a **colour change**, **gas bubbles** forming, a **change in temperature**, or a **precipitate** (a solid that forms when two solutions react).'),
                table(['Reaction', 'Word equation'], [['Magnesium burning in air', 'magnesium + oxygen → magnesium oxide'], ['A fuel burning', 'fuel + oxygen → carbon dioxide + water'], ['Baking soda reacting with vinegar', 'sodium hydrogencarbonate + ethanoic acid → sodium ethanoate + water + carbon dioxide']]),
                key('Reactants go on the left, products go on the right, and the arrow means “reacts to form”.', 'Word equations'),
              ],
            }),
            pg('r1-p2', 'example', 'Writing a word equation', {
              blocks: [
                eg('Zinc reacting with oxygen', ['The reactants are zinc and oxygen.', 'The product is zinc oxide.', 'Write the reactants on the left, joined with a plus sign.', 'Write the product on the right, after the arrow.'], 'zinc + oxygen → zinc oxide'),
                eg('Thermal decomposition of copper carbonate', ['Copper carbonate is heated and breaks down.', 'The products are copper oxide and carbon dioxide.', 'There is only one reactant: copper carbonate.'], 'copper carbonate → copper oxide + carbon dioxide'),
                tip('Atoms are never lost or gained in a chemical reaction, only rearranged. That is why the total mass stays the same.', 'Conservation of mass'),
              ],
            }),
            pg('r1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on reactants, products and word equations.',
              questions: [
                mcq('ks3s-reactions-p1q', 'In a word equation, what are the starting substances called?', ['Reactants', 'Products', 'Elements', 'Mixtures'], 0, 'The starting substances are the reactants. The new substances made are the products.'),
                fill('ks3s-reactions-p2q', 'Complete the word equation: sodium + chlorine → sodium [[1]]', [['chloride']], 'Sodium reacts with chlorine to make sodium chloride (table salt).'),
                mcq('ks3s-reactions-p3q', 'Which of these is NOT evidence of a chemical reaction?', ['Ice melting to form water', 'A colour change', 'Bubbles of gas forming', 'A temperature rise'], 0, 'Ice melting is a change of state. No new substance is made, so it is a physical change.'),
              ],
            }),
            pg('r1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3s-reactions-q1', 'In a chemical reaction, the products are new substances made from the reactants.', true, 'The reactants are changed into new products.'),
                mcq('ks3s-reactions-q2', 'Which word equation is correct for zinc reacting with oxygen to make zinc oxide?', ['zinc + oxygen → zinc oxide', 'zinc oxide → zinc + oxygen', 'zinc + zinc oxide → oxygen', 'oxygen → zinc + zinc oxide'], 0, 'Reactants (zinc and oxygen) go on the left; the product (zinc oxide) goes on the right.'),
              ],
              blocks: [key('Chemical reactions make new substances. Write reactants → products in a word equation.', 'Remember')],
            }),
          ],
        },
        {
          id: 'ks3-reactions-acids',
          title: 'Acids, alkalis and the pH scale',
          subtitle: 'From red to purple',
          objective: 'Describe acids and alkalis, use the pH scale, and explain neutralisation.',
          minutes: 9,
          tutorId: 'newton',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Acid', meaning: 'A substance with a pH below 7 that turns blue litmus paper red.' },
            { term: 'Alkali', meaning: 'A base that dissolves in water, with a pH above 7. Alkalis turn red litmus paper blue.' },
            { term: 'Indicator', meaning: 'A substance that changes colour to show whether a solution is acidic or alkaline.' },
            { term: 'Neutralisation', meaning: 'The reaction between an acid and an alkali, which makes a salt and water.' },
          ],
          flashcards: [
            fc('What is the pH of a neutral solution at 25 °C?', 'pH 7.'),
            fc('What colour is litmus in an acid?', 'Red. In an alkali it is blue.'),
            fc('What are the products when an acid reacts with an alkali?', 'A salt and water.'),
          ],
          pages: [
            pg('r2-p1', 'teach', 'The pH scale', {
              tutorLine: 'Acids and alkalis are all around us: in lemon juice, soap and even your stomach. The pH scale tells us how acidic or alkaline a solution is.',
              blocks: [
                p('The **pH scale** runs from 0 to 14. Solutions with a pH below 7 are **acidic**. Solutions with a pH above 7 are **alkaline**. A pH of 7 is **neutral** (at 25 °C).'),
                table(['pH range', 'Solution', 'Example'], [['0–3', 'Strongly acidic', 'Stomach acid, lemon juice'], ['4–6', 'Weakly acidic', 'Vinegar, tea'], ['7', 'Neutral', 'Pure water'], ['8–10', 'Weakly alkaline', 'Soap, toothpaste'], ['11–14', 'Strongly alkaline', 'Bleach, oven cleaner']]),
                p('**Indicators** change colour to show the pH. **Litmus** turns red in an acid and blue in an alkali. **Universal indicator** has many colours: red and orange in acids, green when neutral, and blue and purple in alkalis.'),
                key('A lower pH means more acidic. A higher pH means more alkaline. pH 7 is neutral.', 'Big idea'),
              ],
            }),
            pg('r2-p2', 'example', 'Neutralisation', {
              blocks: [
                eg('Hydrochloric acid + sodium hydroxide', ['Hydrochloric acid is an acid.', 'Sodium hydroxide is an alkali.', 'They react in a neutralisation reaction.', 'A salt and water are made.'], 'hydrochloric acid + sodium hydroxide → sodium chloride + water'),
                eg('Adding an alkali to an acid', ['An acid has pH 3.', 'Alkali is added drop by drop and the pH is measured.', 'The pH rises: 3, 5, 7, 9, 12.', 'When the pH reaches 7, the acid has been neutralised.'], 'The pH moves towards 7 until the acid is neutralised.'),
                tip('Neutralisation is useful: toothpaste (alkali) neutralises acids in your mouth, and lime (an alkali) is added to acidic soil on farms.', 'Real life'),
              ],
            }),
            pg('r2-p3', 'practice', 'Your turn', {
              questions: [
                mcq('ks3s-acids-p1q', 'What is the pH of a neutral solution at 25 °C?', ['7', '0', '14', '1'], 0, 'Pure water is neutral and has a pH of 7 at 25 °C.'),
                fill('ks3s-acids-p2q', 'A solution with pH 2 is an [[1]].', [['acid', 'acidic solution']], 'A pH below 7 means the solution is acidic.'),
                mcq('ks3s-acids-p3q', 'Which of these solutions is the most acidic?', ['Lemon juice, pH 2', 'Tea, pH 5', 'Pure water, pH 7', 'Soap, pH 9'], 0, 'The lower the pH, the more acidic the solution. pH 2 is the most acidic of these.'),
                match('ks3s-acids-p4q', 'Match each colour of litmus to what it shows.', ['Red litmus', 'Blue litmus'], ['Solution is acidic', 'Solution is alkaline'], [0, 1], 'Litmus is red in an acid and blue in an alkali.'),
              ],
            }),
            pg('r2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3s-acids-q1', 'When an acid reacts with an alkali, neutralisation makes a salt and water.', true, 'Acid + alkali → salt + water.'),
                mcq('ks3s-acids-q2', 'What happens to the pH when an alkali is added slowly to an acid until the acid is neutralised?', ['It rises towards 7', 'It falls towards 0', 'It stays the same', 'It rises straight to 14'], 0, 'Adding an alkali makes the solution less acidic, so the pH rises towards 7.'),
              ],
              blocks: [key('Acids have pH below 7, alkalis above 7, and neutral solutions have pH 7. Acid + alkali → salt + water.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Chemical reactions checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks3s-reactions-cp1', 'What are the new substances made in a chemical reaction called?', ['Products', 'Reactants', 'Mixtures', 'Indicators'], 0, 'The new substances made are the products.'),
          fill('ks3s-reactions-cp2', 'Complete the word equation: magnesium + oxygen → magnesium [[1]]', [['oxide']], 'Magnesium reacts with oxygen to make magnesium oxide.'),
          tf('ks3s-reactions-cp3', 'A mixture of two solutions turning cloudy because a solid forms is a sign of a chemical reaction.', true, 'The solid that forms is called a precipitate.'),
          mcq('ks3s-reactions-cp4', 'Which statement about the pH scale is correct?', ['A solution with pH 10 is alkaline', 'A solution with pH 10 is acidic', 'A solution with pH 7 is strongly acidic', 'A solution with pH 1 is neutral'], 0, 'A pH above 7 is alkaline; pH 7 is neutral; a pH below 7 is acidic.'),
          fill('ks3s-reactions-cp5', 'Acid + alkali → [[1]] + water.', [['salt']], 'Neutralisation makes a salt and water.'),
          written('ks3s-reactions-cp6', 'Explain why universal indicator turns green when an acid is exactly neutralised by adding an alkali.', 2, [
            { text: 'Green is the colour of universal indicator at pH 7.', accepted: ['green', 'ph 7', 'neutral'] },
            { text: 'At neutralisation all the acid has reacted, so the solution is neutral.', accepted: ['neutral', 'all the acid', 'reacted', 'neutralised'] },
          ], 'Universal indicator is green at pH 7. When the acid is exactly neutralised, no acid or alkali is left over, so the solution is neutral and the indicator turns green.', 'Link the colour to a pH value.', { hint: 'What colour is universal indicator at pH 7?' }),
        ],
      },
      booster: [
        mcq('ks3s-reactions-b1', 'In the word equation “carbon + oxygen → carbon dioxide”, what is carbon dioxide?', ['A product', 'A reactant', 'A catalyst', 'An indicator'], 0, 'Carbon dioxide is made by the reaction, so it is a product.'),
        fill('ks3s-reactions-b2', 'A solution with a pH of 13 is an [[1]].', [['alkali', 'alkaline solution', 'alkaline']], 'A pH above 7 means the solution is alkaline.'),
        mcq('ks3s-reactions-b3', 'Which substances are made when hydrochloric acid reacts with sodium hydroxide?', ['Sodium chloride and water', 'Sodium and chlorine', 'Hydrogen and oxygen', 'Sodium oxide and water'], 0, 'Acid + alkali → salt + water: sodium chloride and water.'),
      ],
    },
    {
      id: 'ks3-waves',
      title: 'Waves, light and sound',
      strand: 'Physics — waves',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Discover how sound and light travel as waves, why light reaches us before thunder, and how our eyes and ears detect them.',
      objectives: [
        'Describe sound and light as waves.',
        'Explain how light and sound travel and how we see and hear.',
      ],
      skills: ['Comparing waves', 'Explaining observations', 'Using scientific models'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-waves-intro',
          title: 'Waves, sound and light',
          subtitle: 'How energy travels to our eyes and ears',
          objective: 'Describe how sound and light travel as waves and explain how we see and hear.',
          minutes: 9,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Wave', meaning: 'A way energy travels from one place to another without transferring matter.' },
            { term: 'Vibration', meaning: 'A rapid back-and-forth movement.' },
            { term: 'Frequency', meaning: 'The number of waves that pass a point each second.' },
            { term: 'Amplitude', meaning: 'The height of a wave from its middle to its peak. A bigger amplitude means more energy.' },
          ],
          flashcards: [
            fc('Can sound travel through a vacuum?', 'No. Sound needs particles to vibrate, so it cannot travel through a vacuum.'),
            fc('Which travels faster in air: light or sound?', 'Light, by a long way. Light travels about 300 million metres per second.'),
            fc('How do we hear a sound?', 'Vibrations in the air make the eardrum vibrate. The vibrations pass through the ear and become electrical signals sent to the brain.'),
          ],
          pages: [
            pg('w1-p1', 'teach', 'Waves carry energy', {
              tutorLine: 'Hello again! Sound and light both travel as waves. Waves carry energy from one place to another, but they do not carry the material with them.',
              blocks: [
                p('A **wave** transfers energy from one place to another without transferring matter. For example, a sound wave travels across a room, but the air itself does not move across the room.'),
                p('**Sound** is made when an object **vibrates**. The vibrations pass through particles in a solid, liquid or gas. When the particles reach your ear, they make your **eardrum** vibrate. These vibrations are turned into electrical signals that go to your brain.'),
                p('**Light** is a wave that can travel through a vacuum (empty space). Light from an object enters your eye, and that is how you see it. **Luminous** objects, such as the Sun or a lamp, give out light. **Non-luminous** objects, such as a book, reflect light from a light source into your eyes.'),
                table(['', 'Sound', 'Light'], [['What it is', 'A wave caused by vibrations of particles', 'A wave that can travel through a vacuum'], ['Needs a medium?', 'Yes: a solid, liquid or gas', 'No'], ['Speed in air', 'About 340 m/s', 'About 300 million m/s'], ['Louder or brighter?', 'Greater amplitude', 'Greater amplitude'], ['Higher pitch or colour?', 'Higher pitch means higher frequency', 'Different frequencies give different colours']]),
                key('Waves transfer energy, not matter. Sound needs particles to travel; light does not.', 'Big idea'),
              ],
            }),
            pg('w1-p2', 'example', 'Why lightning is seen before thunder is heard', {
              blocks: [
                eg('A flash of lightning and a clap of thunder', ['Lightning and thunder happen at the same moment.', 'Light travels to you at about 300 million m/s.', 'Sound travels to you at about 340 m/s in air.', 'Light reaches your eyes almost at once, but the sound arrives later.'], 'You see the lightning first because light travels much faster than sound.'),
                eg('How a guitar makes a sound', ['The string is plucked and vibrates.', 'The vibrating string makes the air particles around it vibrate.', 'The vibrations travel through the air as a sound wave.', 'The waves reach your ear and make your eardrum vibrate.'], 'A vibration becomes a sound wave that travels to your ear.'),
                tip('A short, thick guitar string vibrates more slowly than a thin string of the same length. Fewer vibrations each second means a lower frequency and a lower pitch.', 'Pitch and frequency'),
              ],
            }),
            pg('w1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about sound, light and waves.',
              questions: [
                mcq('ks3s-waves-p1q', 'Which travels faster through the air?', ['Light', 'Sound', 'They travel at the same speed', 'Neither travels through air'], 0, 'Light travels at about 300 million m/s, while sound travels at about 340 m/s.'),
                tf('ks3s-waves-p2q', 'Sound can travel through a vacuum.', false, 'Sound needs particles to vibrate, so it cannot travel through a vacuum.'),
                fill('ks3s-waves-p3q', 'Sound is produced when an object [[1]].', [['vibrates', 'vibrating', 'vibration']], 'A vibrating object makes particles around it vibrate, making a sound wave.'),
                mcq('ks3s-waves-p4q', 'The pitch of a sound depends on its…', ['Frequency', 'Amplitude', 'Colour', 'Temperature'], 0, 'A higher frequency means more vibrations each second, which gives a higher pitch.'),
              ],
            }),
            pg('w1-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks3s-waves-q1', 'Which statement about waves is true?', ['They transfer energy from one place to another', 'They transfer matter from place to place', 'They only travel through solids', 'They cannot travel through air'], 0, 'Waves transfer energy without transferring matter.'),
                tf('ks3s-waves-q2', 'We see a non-luminous object when light reflected from it enters our eyes.', true, 'Non-luminous objects do not give out light. We see them because they reflect light from a source into our eyes.'),
              ],
              blocks: [key('Sound is made by vibrations and needs a medium. Light can travel through a vacuum. Light travels much faster than sound.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Waves, light and sound checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks3s-waves-cp1', 'What is a wave?', ['A way of transferring energy from one place to another', 'A moving object', 'A type of particle', 'A kind of magnet'], 0, 'Waves transfer energy without transferring matter.'),
          tf('ks3s-waves-cp2', 'Light can travel through a vacuum, but sound cannot.', true, 'Light does not need a medium. Sound needs particles to vibrate.'),
          fill('ks3s-waves-cp3', 'The number of waves that pass a point each second is called the [[1]].', [['frequency']], 'Frequency is the number of waves per second.'),
          mcq('ks3s-waves-cp4', 'You hear a drum from across a room. How does the sound reach your ear?', ['Vibrations pass through the air particles to your eardrum', 'Air particles travel across the room into your ear', 'Light carries the sound', 'The drum sends out a vacuum'], 0, 'Sound travels as vibrations passed from particle to particle. The air itself does not travel across the room.'),
          mcq('ks3s-waves-cp5', 'A louder sound has a greater…', ['Amplitude', 'Frequency only', 'Speed of light', 'Wavelength only'], 0, 'A greater amplitude means a louder sound.'),
          written('ks3s-waves-cp6', 'Explain why you see a firework explode before you hear it.', 2, [
            { text: 'Light travels much faster than sound.', accepted: ['light travels faster', 'light is faster', 'light travels much faster', 'speed of light'] },
            { text: 'So the light reaches your eyes first, and the sound arrives later.', accepted: ['light reaches', 'sound arrives later', 'sound reaches later', 'reaches your eyes first', 'sound is slower'] },
          ], 'Light travels at about 300 million m/s and sound travels at only about 340 m/s in air. The light from the firework reaches your eyes almost immediately, while the sound takes longer to reach your ears, so you see the flash before you hear the bang.', 'Compare the speeds of light and sound.', { hint: 'Which travels faster?' }),
        ],
      },
      booster: [
        mcq('ks3s-waves-b1', 'Which sense organ detects sound waves?', ['The ear', 'The eye', 'The nose', 'The skin'], 0, 'Sound waves make the eardrum vibrate, and the ear sends signals to the brain.'),
        fill('ks3s-waves-b2', 'A luminous object, such as the Sun, [[1]] light.', [['emits', 'gives out', 'gives off', 'produces']], 'Luminous objects give out light. Non-luminous objects reflect it.'),
        tf('ks3s-waves-b3', 'A higher frequency sound has a higher pitch.', true, 'More vibrations each second give a higher frequency and a higher pitch.'),
      ],
    },
    {
      id: 'ks3-earth',
      title: 'Earth and atmosphere',
      strand: 'Chemistry — Earth',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore the layers of the Earth, how rocks are recycled, and how the atmosphere changed from volcanic gases to the air we breathe today.',
      objectives: [
        'Describe the structure of the Earth and the rock cycle.',
        'Explain the composition of the atmosphere and how it has changed.',
      ],
      skills: ['Describing Earth’s structure', 'Explaining change over time', 'Classifying rocks'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-earth-intro',
          title: 'Earth, rocks and the atmosphere',
          subtitle: 'A planet that keeps changing',
          objective: 'Describe the layers of the Earth, the three types of rock, and the composition and history of the atmosphere.',
          minutes: 10,
          tutorId: 'newton',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Crust', meaning: 'The thin, rocky outer layer of the Earth.' },
            { term: 'Mantle', meaning: 'The thick layer of hot rock between the crust and the core.' },
            { term: 'Igneous rock', meaning: 'Rock formed when magma or lava cools and solidifies.' },
            { term: 'Sedimentary rock', meaning: 'Rock formed from layers of sediment that are pressed and cemented together.' },
            { term: 'Metamorphic rock', meaning: 'Rock that has been changed by heat and pressure.' },
          ],
          flashcards: [
            fc('Name the layers of the Earth from outside to inside.', 'Crust, mantle, outer core, inner core.'),
            fc('Which gas makes up about 78% of the atmosphere today?', 'Nitrogen.'),
            fc('Which gas made up most of the early atmosphere?', 'Carbon dioxide.'),
          ],
          pages: [
            pg('ea1-p1', 'teach', 'Inside the Earth', {
              tutorLine: 'Greetings! The ground under your feet is part of a thin rocky crust. Beneath it are three more layers, all the way to the centre of the Earth.',
              blocks: [
                table(['Layer', 'What it is like'], [['Crust', 'Thin, rocky outer layer. It is thickest under mountains and thinnest under the oceans.'], ['Mantle', 'Thick layer of hot rock that flows very slowly.'], ['Outer core', 'Made of liquid iron and nickel.'], ['Inner core', 'Made of solid iron and nickel. It is the hottest layer.'],]),
                p('The crust and the top of the mantle are broken into huge pieces called **tectonic plates**. These plates move very slowly, a few centimetres each year. Where plates meet, we find earthquakes, volcanoes and mountain ranges.'),
                p('Rocks are slowly recycled in the **rock cycle**. **Weathering** breaks rock into small pieces called **sediment**. Rivers and ice carry the sediment away (**erosion**) and drop it in layers. Over time the layers are pressed and cemented together.'),
                table(['Rock type', 'How it forms', 'Examples'], [['Igneous', 'Magma or lava cools and solidifies', 'Granite, basalt'], ['Sedimentary', 'Layers of sediment are pressed and cemented together', 'Sandstone, limestone'], ['Metamorphic', 'Existing rock is changed by heat and pressure', 'Marble (from limestone), slate (from shale)']]),
                key('The rock cycle has no start or end: any rock can be melted, weathered, or changed into another type.', 'Big idea'),
              ],
            }),
            pg('ea1-p2', 'example', 'The air we breathe', {
              blocks: [
                table(['Gas', 'Approximate amount in dry air today'], [['Nitrogen', '78%'], ['Oxygen', '21%'], ['Argon', '0.9%'], ['Carbon dioxide', '0.04%'], ['Other gases', 'Traces']]),
                eg('How did the atmosphere change?', ['The early atmosphere came mainly from volcanoes. It was mostly carbon dioxide, with water vapour and nitrogen, and almost no oxygen.', 'As the Earth cooled, water vapour condensed to form oceans.', 'Simple living things that could carry out photosynthesis evolved in the oceans. They took in carbon dioxide and released oxygen.', 'Over billions of years, oxygen built up in the atmosphere to about 21%.', 'Carbon dioxide also became locked away in rocks, shells and fossil fuels.'], 'Photosynthesis by living things raised oxygen levels.'),
                tip('The atmosphere today is mostly nitrogen and oxygen. Carbon dioxide is a very small part (about 0.04%), but even small changes matter for the climate.', 'Numbers to remember'),
              ],
            }),
            pg('ea1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about the Earth, rocks and the atmosphere.',
              questions: [
                match('ks3s-earth-p1q', 'Match each rock type to how it forms.', ['Igneous rock', 'Sedimentary rock', 'Metamorphic rock'], ['Magma or lava cools and solidifies', 'Layers of sediment are pressed and cemented together', 'Existing rock is changed by heat and pressure'], [0, 1, 2], 'Igneous rock forms when magma or lava cools. Sedimentary rock forms from layers of sediment. Metamorphic rock forms when existing rock is changed by heat and pressure.'),
                mcq('ks3s-earth-p2q', 'Which gas makes up about 78% of the dry air in the atmosphere today?', ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'], 0, 'Nitrogen makes up about 78% of dry air; oxygen makes up about 21%.'),
                num('ks3s-earth-p3q', 'Approximately what percentage of dry air is oxygen today?', 21, 'Oxygen makes up about 21% of dry air.', { tolerance: 1, unit: '%', hint: 'It is a little more than one fifth.' }),
                fill('ks3s-earth-p4q', 'The thin, rocky outer layer of the Earth is called the [[1]].', [['crust']], 'The crust is the thin outer layer on which we live.'),
              ],
            }),
            pg('ea1-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks3s-earth-q1', 'Which type of rock forms when magma cools and solidifies?', ['Igneous rock', 'Sedimentary rock', 'Metamorphic rock', 'None of them'], 0, 'Igneous rocks form when magma or lava cools and solidifies.'),
                tf('ks3s-earth-q2', 'The Earth’s atmosphere has always contained about 21% oxygen.', false, 'The early atmosphere had almost no oxygen. Oxygen built up later as living things carried out photosynthesis.'),
              ],
              blocks: [key('Earth: crust, mantle, outer core, inner core. Rocks: igneous, sedimentary and metamorphic. Air today: about 78% nitrogen and 21% oxygen.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Earth and atmosphere checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks3s-earth-cp1', 'Which layer of the Earth is made of liquid iron and nickel?', ['The outer core', 'The crust', 'The mantle', 'The inner core'], 0, 'The outer core is liquid iron and nickel. The inner core is solid.'),
          tf('ks3s-earth-cp2', 'Sedimentary rock forms when existing rock is changed by heat and pressure.', false, 'That describes metamorphic rock. Sedimentary rock forms from layers of sediment pressed and cemented together.'),
          fill('ks3s-earth-cp3', 'The gas that makes up about 21% of dry air is [[1]].', [['oxygen']], 'Oxygen makes up about 21% of dry air.'),
          mcq('ks3s-earth-cp4', 'Which process raised the amount of oxygen in the atmosphere?', ['Photosynthesis by simple living things', 'Volcanic eruptions', 'Burning fossil fuels', 'The formation of the inner core'], 0, 'Photosynthesis takes in carbon dioxide and releases oxygen.'),
          match('ks3s-earth-cp5', 'Match each rock to its type.', ['Granite', 'Sandstone', 'Marble'], ['Igneous', 'Sedimentary', 'Metamorphic'], [0, 1, 2], 'Granite is igneous, sandstone is sedimentary and marble is metamorphic (changed from limestone).'),
          written('ks3s-earth-cp6', 'Explain how the early atmosphere changed to become the atmosphere we have today.', 2, [
            { text: 'The early atmosphere was mostly carbon dioxide, from volcanoes, with little or no oxygen.', accepted: ['carbon dioxide', 'volcano', 'little oxygen', 'no oxygen'] },
            { text: 'Photosynthesis by plants and algae took in carbon dioxide and released oxygen, so oxygen built up.', accepted: ['photosynthesis', 'oxygen', 'plants', 'algae'] },
          ], 'The early atmosphere was mostly carbon dioxide from volcanic eruptions, with almost no oxygen. As plants and algae carried out photosynthesis, they took in carbon dioxide and released oxygen. Over billions of years oxygen built up and carbon dioxide was locked away in rocks.', 'Say what the early atmosphere was like and what changed it.', { hint: 'Think about what living things release when they photosynthesise.' }),
        ],
      },
      booster: [
        mcq('ks3s-earth-b1', 'Which layer of the Earth do we live on?', ['The crust', 'The mantle', 'The outer core', 'The inner core'], 0, 'We live on the thin rocky crust.'),
        fill('ks3s-earth-b2', 'Rock that is changed by heat and pressure is called [[1]] rock.', [['metamorphic']], 'Metamorphic rock forms when existing rock is changed by heat and pressure.'),
        mcq('ks3s-earth-b3', 'What is the main gas in the atmosphere today?', ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'], 0, 'Nitrogen makes up about 78% of dry air.'),
      ],
    },
    {
      id: 'ks3-genes',
      title: 'Genes and variation',
      strand: 'Biology — genes',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find out how genes carry instructions from parents to offspring, why individuals differ, and why biodiversity matters.',
      objectives: [
        'Explain variation between individuals and how characteristics are inherited.',
        'Describe the importance of biodiversity.',
      ],
      skills: ['Classifying variation', 'Explaining inheritance', 'Evaluating evidence'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-genes-intro',
          title: 'Genes, inheritance and variation',
          subtitle: 'Why we are all different',
          objective: 'Explain how genes carry inherited information and describe the difference between inherited and environmental variation.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Variation', meaning: 'The differences between individuals of the same species.' },
            { term: 'DNA', meaning: 'The chemical that carries genetic information in cells.' },
            { term: 'Gene', meaning: 'A short section of DNA that carries instructions for a characteristic.' },
            { term: 'Inherited', meaning: 'Passed from parents to offspring through genes.' },
            { term: 'Biodiversity', meaning: 'The variety of different species and the range of genes within species in an area.' },
          ],
          flashcards: [
            fc('What is a gene?', 'A short section of DNA that carries instructions for a characteristic.'),
            fc('Give two examples of inherited characteristics in humans.', 'Eye colour, natural hair colour, blood group, earlobe shape, some inherited conditions.'),
            fc('What is biodiversity?', 'The variety of different species and genes in an ecosystem.'),
          ],
          pages: [
            pg('g1-p1', 'teach', 'Instructions for life', {
              tutorLine: 'Hello, I’m Ivy! Inside almost every cell in your body is a set of instructions written in a chemical called DNA. These instructions help make you who you are.',
              blocks: [
                p('**DNA** is a long chemical molecule that carries genetic information. In a cell, DNA is found in the **nucleus**, coiled up tightly into structures called **chromosomes**. A **gene** is a short section of DNA that carries the instructions for one characteristic or for making one protein.'),
                p('**Variation** means the differences between individuals of the same species. For example, people differ in height, eye colour, blood group and many other features.'),
                table(['Type of variation', 'Caused by', 'Examples'], [['Inherited variation', 'Genes passed on from parents', 'Eye colour, blood group, natural hair colour'], ['Environmental variation', 'Surroundings, diet, lifestyle and experiences', 'Language spoken, accent, a scar, a skill you have learned'], ['Both', 'Genes and the environment together', 'Height, weight, skin colour']]),
                key('Inherited characteristics come from genes. Environmental characteristics come from the surroundings and lifestyle. Many characteristics are affected by both.', 'Big idea'),
              ],
            }),
            pg('g1-p2', 'example', 'Inheritance and biodiversity', {
              blocks: [
                eg('Why do brothers and sisters look different?', ['Each parent has two copies of every gene.', 'A parent passes on only one copy to each offspring.', 'Sexual reproduction joins a gamete from each parent at fertilisation.', 'Each offspring gets a different mix of genes, so they differ from each other.'], 'Sexual reproduction mixes genes from both parents.'),
                eg('Asexual reproduction', ['A bacterium divides into two identical cells.', 'It needed only one parent.', 'The offspring are genetically identical to the parent: they are clones.'], 'No mixing of genes, so offspring are identical to the parent.'),
                p('**Biodiversity** is the variety of life. It includes the number of different species, the genetic variation within each species, and the range of ecosystems. High biodiversity keeps ecosystems healthy and stable: different species support each other, and a wider range of genes helps populations cope with disease and climate change. Many medicines and foods also come from wild species.'),
                tip('Human activities such as clearing forests, polluting rivers and changing the climate reduce biodiversity. Protecting habitats, planting hedgerows and reducing waste all help to protect it.', 'Protecting biodiversity'),
              ],
            }),
            pg('g1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about genes, variation and biodiversity.',
              questions: [
                mcq('ks3s-genes-p1q', 'What is a gene?', ['A short section of DNA that carries instructions for a characteristic', 'A type of cell', 'A protein in the blood', 'A part of the cell membrane'], 0, 'A gene is a short section of DNA that carries instructions for a characteristic.'),
                mcq('ks3s-genes-p2q', 'Which of these characteristics is inherited from parents?', ['Natural eye colour', 'The language you speak', 'A scar on your knee', 'Your favourite sport'], 0, 'Eye colour is controlled by genes passed on from parents. The others are acquired from the environment.'),
                multi('ks3s-genes-p3q', 'Select ALL the examples of environmental variation.', ['A plant growing taller because it has more light', 'A person having brown eyes', 'A child speaking French because they grew up in France', 'A cat having a scar from a fight'], [0, 2, 3], 'Light, language and a scar all come from the environment. Eye colour is inherited.'),
                fill('ks3s-genes-p4q', 'A characteristic that is passed from parents to offspring is called an [[1]] characteristic.', [['inherited']], 'Inherited characteristics are passed on through genes.'),
              ],
            }),
            pg('g1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3s-genes-q1', 'Offspring produced by sexual reproduction inherit genes from both parents.', true, 'At fertilisation, a gamete from each parent joins, so the offspring gets a mix of genes from both.'),
                mcq('ks3s-genes-q2', 'Why is biodiversity important?', ['It helps ecosystems stay healthy and cope with change', 'It makes all species look the same', 'It stops plants from growing', 'It has no effect on people'], 0, 'High biodiversity supports healthy, stable ecosystems and gives us food and medicines.'),
              ],
              blocks: [key('Genes are sections of DNA that carry inherited instructions. Variation comes from genes, the environment, or both. Biodiversity keeps ecosystems healthy.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Genes and variation checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks3s-genes-cp1', 'Where is most DNA found in an animal cell?', ['In the nucleus', 'In the cell membrane', 'In the cytoplasm only', 'Outside the cell'], 0, 'DNA is found in the nucleus, coiled up into chromosomes.'),
          fill('ks3s-genes-cp2', 'A short section of DNA that carries instructions for a characteristic is called a [[1]].', [['gene']], 'A gene is a section of DNA that carries the instructions for a characteristic.'),
          mcq('ks3s-genes-cp3', 'Which of these is an inherited characteristic?', ['Blood group', 'The language you speak', 'A skill you learn', 'A scar'], 0, 'Blood group is controlled by genes. Language, skills and scars come from the environment.'),
          tf('ks3s-genes-cp4', 'Asexual reproduction produces offspring that are genetically identical to the parent.', true, 'In asexual reproduction there is only one parent, so the offspring are clones.'),
          multi('ks3s-genes-cp5', 'Select ALL the ways that human activity can reduce biodiversity.', ['Destroying habitats', 'Polluting rivers and air', 'Planting wildflower meadows', 'Releasing invasive species'], [0, 1, 3], 'Habitat destruction, pollution and invasive species reduce biodiversity. Planting wildflower meadows helps it.'),
          written('ks3s-genes-cp6', 'Explain the difference between inherited variation and environmental variation. Give one example of each.', 2, [
            { text: 'Inherited variation is caused by genes passed on from parents, for example eye colour or blood group.', accepted: ['genes', 'parents', 'eye colour', 'blood group', 'hair colour'] },
            { text: 'Environmental variation is caused by surroundings, diet or lifestyle, for example language spoken, a scar or a learned skill.', accepted: ['environment', 'surroundings', 'lifestyle', 'diet', 'language', 'scar', 'accent', 'learned', 'skill'] },
          ], 'Inherited variation comes from genes passed on by parents, such as eye colour or blood group. Environmental variation comes from surroundings and lifestyle, such as the language you speak or a scar from an accident.', 'Define each type and give an example.', { hint: 'One type comes from parents; the other comes from the world around you.' }),
        ],
      },
      booster: [
        mcq('ks3s-genes-b1', 'Which chemical carries genetic information in cells?', ['DNA', 'Haemoglobin', 'Starch', 'Water'], 0, 'DNA carries genetic information.'),
        fill('ks3s-genes-b2', 'The variety of different species and genes in an ecosystem is called [[1]].', [['biodiversity']], 'Biodiversity is the variety of life in an area.'),
        tf('ks3s-genes-b3', 'A characteristic can be affected by both genes and the environment.', true, 'Height, for example, is affected by both genes and diet.'),
      ],
    },
    {
      id: 'ks3-electromagnets',
      title: 'Electromagnets and magnetism',
      strand: 'Physics — electromagnets',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Investigate magnetic poles and fields, then find out how electromagnets work and why they are so useful.',
      objectives: [
        'Describe magnetic fields and their effects.',
        'Explain how electromagnets are made and used.',
      ],
      skills: ['Investigating magnets', 'Explaining how devices work', 'Planning fair tests'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks3-electromagnets-intro',
          title: 'Magnetism and electromagnets',
          subtitle: 'Magnets you can switch on and off',
          objective: 'Describe magnetic poles and fields, and explain how electromagnets are made, strengthened and used.',
          minutes: 9,
          tutorId: 'volt',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Magnetic pole', meaning: 'The place on a magnet where the magnetic force is strongest. Every magnet has a north pole and a south pole.' },
            { term: 'Magnetic field', meaning: 'The region around a magnet where a magnetic material or another magnet feels a force.' },
            { term: 'Permanent magnet', meaning: 'A magnet that keeps its magnetism all the time, even with no electric current.' },
            { term: 'Electromagnet', meaning: 'A coil of wire carrying an electric current, usually around an iron core, that acts as a magnet while the current flows.' },
          ],
          flashcards: [
            fc('Which poles of two magnets repel each other?', 'Like poles: north–north and south–south. Unlike poles attract.'),
            fc('How can you make an electromagnet stronger?', 'Increase the current, increase the number of turns of wire, or use an iron core.'),
            fc('Give two uses of electromagnets.', 'Scrapyard cranes, electric bells, relays, loudspeakers, headphones, MRI scanners.'),
          ],
          pages: [
            pg('em1-p1', 'teach', 'Magnets and magnetic fields', {
              tutorLine: 'Hello! You have probably played with magnets before. Every magnet has two poles, and the forces between poles follow simple rules.',
              blocks: [
                p('Every magnet has a **north pole** and a **south pole**. The magnetic force is strongest at the poles. **Like poles repel** (push apart) and **unlike poles attract** (pull together). Magnetic force is a **non-contact force**: it acts even when the magnets are not touching.'),
                p('A **magnetic field** is the region around a magnet where another magnet or a magnetic material feels a force. We draw magnetic fields as lines with arrows pointing from the north pole to the south pole outside the magnet.'),
                p('Only a few materials are magnetic: **iron, steel, cobalt and nickel**. Copper, aluminium, plastic, glass and wood are not attracted by a magnet.'),
                p('A **permanent magnet**, such as a bar magnet or a compass needle, keeps its magnetism all the time. A **compass** is a tiny magnet that turns to line up with the Earth’s magnetic field, so its north pole points roughly north.'),
                key('Like poles repel; unlike poles attract. Magnetic force acts at a distance, through a magnetic field.', 'Big idea'),
              ],
            }),
            pg('em1-p2', 'example', 'Making an electromagnet', {
              blocks: [
                p('An **electromagnet** is made from a coil of wire wrapped around an **iron core**. When a current flows through the wire, the coil becomes magnetic. When the current is switched off, it stops being a magnet.'),
                table(['Change', 'Effect on strength', 'Why'], [['Increase the current', 'Stronger', 'More current makes a stronger magnetic field'], ['More turns of wire in the coil', 'Stronger', 'More turns give a stronger field'], ['Use an iron core', 'Stronger', 'Iron concentrates and boosts the magnetic field'], ['Switch off the current', 'No magnetism', 'Electromagnets only work while current flows']]),
                eg('An electric bell', ['A switch closes and current flows through an electromagnet.', 'The electromagnet attracts an iron hammer towards it.', 'The hammer hits the bell and breaks the circuit.', 'The electromagnet switches off, a spring pulls the hammer back, and the circuit closes again.', 'The hammer strikes the bell again and again.'], 'The electromagnet switches on and off many times each second.'),
                tip('An electromagnet is useful because it can be switched on and off, and its strength can be changed. A scrapyard crane uses this to lift steel scrap and then drop it.', 'Why electromagnets are useful'),
              ],
            }),
            pg('em1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about magnets and electromagnets.',
              questions: [
                mcq('ks3s-em-p1q', 'Which two magnetic poles attract each other?', ['North and south', 'North and north', 'South and south', 'Two north poles'], 0, 'Unlike poles attract: north attracts south.'),
                fill('ks3s-em-p2q', 'An electromagnet only acts as a magnet while an electric [[1]] flows through its coil.', [['current']], 'With no current there is no magnetic field, so the electromagnet switches off.'),
                multi('ks3s-em-p3q', 'Select ALL the ways to make an electromagnet stronger.', ['Increase the current', 'Increase the number of turns of wire in the coil', 'Use an iron core', 'Move the coil away from the iron core'], [0, 1, 2], 'More current, more turns and an iron core all make an electromagnet stronger.'),
                mcq('ks3s-em-p4q', 'Which of these materials is attracted by a magnet?', ['Iron', 'Copper', 'Plastic', 'Glass'], 0, 'Iron is a magnetic material. Copper, plastic and glass are not magnetic.'),
              ],
            }),
            pg('em1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3s-em-q1', 'A permanent magnet keeps its magnetism when there is no electric current.', true, 'A permanent magnet is always magnetic. An electromagnet needs a current.'),
                mcq('ks3s-em-q2', 'Why is an electromagnet useful in a scrapyard crane?', ['It can be switched on to lift steel and off to drop it', 'It works without any electricity', 'It only attracts plastic', 'It cannot be turned off'], 0, 'The crane switches the electromagnet on to pick up steel scrap and off to release it.'),
              ],
              blocks: [key('Magnets have north and south poles: like poles repel, unlike poles attract. An electromagnet is a coil of wire carrying a current, and it can be switched on and off.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Electromagnets checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks3s-em-cp1', 'What are the two poles of a magnet called?', ['North and south', 'Positive and negative', 'Up and down', 'Red and blue'], 0, 'Every magnet has a north pole and a south pole.'),
          tf('ks3s-em-cp2', 'Like poles of two magnets attract each other.', false, 'Like poles repel each other. Unlike poles attract.'),
          fill('ks3s-em-cp3', 'An electromagnet is a coil of wire carrying a current, usually wrapped around an [[1]] core.', [['iron']], 'The iron core concentrates the magnetic field and makes the electromagnet stronger.'),
          mcq('ks3s-em-cp4', 'Which change will make an electromagnet stronger?', ['Increasing the current through the coil', 'Removing the iron core', 'Using fewer turns of wire', 'Switching off the current'], 0, 'More current makes a stronger magnetic field. Removing the iron core, fewer turns or switching off the current all make it weaker or turn it off.'),
          mcq('ks3s-em-cp5', 'Which statement about a permanent magnet is correct?', ['It keeps its magnetism without an electric current', 'It only works when current flows', 'It can be switched off at will', 'It is made of plastic'], 0, 'A permanent magnet is always magnetic. An electromagnet works only while current flows.'),
          written('ks3s-em-cp6', 'Explain one advantage of using an electromagnet instead of a permanent magnet in a scrapyard crane.', 2, [
            { text: 'An electromagnet can be switched on and off.', accepted: ['switch', 'switched', 'on and off', 'turn off', 'turned off', 'switch off'] },
            { text: 'It picks up steel scrap when the current is on and releases it when the current is switched off (and its strength can be changed).', accepted: ['release', 'drop', 'pick up', 'lift', 'strength', 'current'] },
          ], 'An electromagnet can be switched on and off. The crane switches it on to pick up steel scrap and switches it off to drop the scrap. Its strength can also be changed to lift a heavier or lighter load.', 'Think about how the crane lets go of the scrap metal.', { hint: 'What happens when the current is switched off?' }),
        ],
      },
      booster: [
        mcq('ks3s-em-b1', 'Which force acts between two magnets without them touching?', ['Magnetic force', 'Friction', 'Air resistance', 'Upthrust'], 0, 'Magnetic force is a non-contact force.'),
        fill('ks3s-em-b2', 'The region around a magnet where it can attract magnetic materials is called its magnetic [[1]].', [['field']], 'A magnetic field is the region around a magnet where the force acts.'),
        tf('ks3s-em-b3', 'An electromagnet can be made stronger by increasing the number of turns of wire in its coil.', true, 'More turns of wire make a stronger magnetic field.'),
      ],
    },
  ],
});
