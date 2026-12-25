import { course, eg, fc, fill, key, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-combined-science', 'edexcel-gcse-combined-science'];
const SPEC_REFS = (aqa: string, edexcel: string) => ({
  'aqa-gcse-combined-science': aqa,
  'edexcel-gcse-combined-science': edexcel,
});

export const engKs4CombinedScience: Course = course({
  id: 'eng-ks4-science',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'science',
  title: 'GCSE Combined Science',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Combined science (Trilogy / Combined Science) for learners taking two GCSEs in science. Cover cells and organisation, atoms and bonding, energy and electricity, and the required practicals and maths skills.',
  tutorId: 'ivy',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-combined-science-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'ks4-combined-biology',
      title: 'Biology: cells, organisation and bioenergetics',
      strand: 'Biology',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Cell structures, diffusion and osmosis, the levels of organisation, and how plants and animals release energy through photosynthesis and respiration.',
      objectives: [
        'Describe cells, organ systems, photosynthesis and respiration.',
        'Explain how substances move into and out of cells by diffusion and osmosis.',
        'Explain infection, inheritance and ecology in later study.',
      ],
      skills: ['Describing cell structures', 'Explaining exchange surfaces', 'Comparing photosynthesis and respiration'],
      specRefs: SPEC_REFS('Cell biology; Organisation; Bioenergetics (4.1–4.4)', 'Key concepts in biology; Cells and control; Plant structures and their functions'),
      lessons: [
        {
          id: 'g4sc-biology-cells',
          title: 'Cells, organisation and bioenergetics',
          subtitle: 'From cells to energy',
          objective: 'Describe cell structures, explain diffusion and osmosis, and compare photosynthesis with respiration.',
          minutes: 12,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Eukaryotic cell', meaning: 'A cell with a nucleus and membrane-bound organelles, such as an animal or plant cell.' },
            { term: 'Diffusion', meaning: 'The net movement of particles from a higher to a lower concentration.' },
            { term: 'Osmosis', meaning: 'The diffusion of water through a partially permeable membrane, from a dilute solution to a concentrated one.' },
            { term: 'Chlorophyll', meaning: 'The green pigment in chloroplasts that absorbs light energy for photosynthesis.' },
          ],
          flashcards: [
            fc('What is the job of the mitochondria?', 'They are the site of aerobic respiration, releasing energy from glucose.'),
            fc('State the word equation for photosynthesis.', 'Carbon dioxide + water → glucose + oxygen (using light energy and chlorophyll).'),
            fc('What are the products of anaerobic respiration in yeast?', 'Ethanol and carbon dioxide.'),
          ],
          pages: [
            pg('g4sc-b-p1', 'teach', 'Cells and levels of organisation', {
              tutorLine: 'Hi, I’m Ivy! Let’s look at how living things are built, from a single cell up to whole organ systems.',
              blocks: [
                p('All living organisms are made of **cells**. Animal and plant cells are **eukaryotic**: they have a nucleus, cytoplasm, a cell membrane, mitochondria and ribosomes. Plant cells also have a **cell wall** made of cellulose, a permanent **vacuole** and **chloroplasts** for photosynthesis.'),
                table(['Structure', 'Job'], [
                  ['Nucleus', 'Controls the cell and stores the genetic material'],
                  ['Cytoplasm', 'Where most chemical reactions happen'],
                  ['Cell membrane', 'Controls what enters and leaves the cell'],
                  ['Mitochondria', 'Where aerobic respiration takes place'],
                  ['Ribosomes', 'Where proteins are made'],
                  ['Chloroplasts (plant cells)', 'Contain chlorophyll and carry out photosynthesis'],
                  ['Cell wall (plant cells)', 'Made of cellulose; gives the cell shape and support'],
                ]),
                p('Cells with the same job group together as **tissues**. Tissues work together as **organs**, and organs form **organ systems**, such as the digestive system.'),
                eg('Put the levels of organisation in order', ['Cell → tissue → organ → organ system → organism.', 'Example: muscle cell → muscle tissue → heart → circulatory system → human.'], 'Cell → tissue → organ → organ system → organism'),
                key('Cells carry out life processes. Similar cells form tissues, tissues form organs, and organs form organ systems.', 'Big idea'),
              ],
            }),
            pg('g4sc-b-p2', 'example', 'Moving substances in and out of cells', {
              blocks: [
                p('**Diffusion** is the net movement of particles from an area of higher concentration to an area of lower concentration. It is a passive process: it does not need energy from respiration.'),
                p('In the lungs, oxygen diffuses from the air in the alveoli into the blood. Carbon dioxide diffuses from the blood into the alveoli to be breathed out. The alveoli have a large surface area, thin walls and a good blood supply, so exchange is fast.'),
                p('**Osmosis** is the diffusion of water through a partially permeable membrane, from a dilute solution to a more concentrated solution. Water enters a potato cylinder placed in pure water, so the cylinder gets heavier.'),
                eg('Explain why alveoli are good for gas exchange', ['They have millions of tiny air sacs, giving a very large surface area.', 'Their walls and the capillary walls are one cell thick, so gases diffuse a short distance.', 'A constant blood supply carries oxygen away and brings more carbon dioxide, keeping a steep concentration gradient.'], 'Large surface area, thin walls and a steep concentration gradient make diffusion fast.'),
                tip('When explaining exchange surfaces, link each feature to faster diffusion: surface area, thin membrane and concentration gradient.', 'Exam tip'),
              ],
            }),
            pg('g4sc-b-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on cells and exchange. Read each one twice before you answer.',
              questions: [
                mcq('g4sc-b-p1q', 'Which structure is found in a plant cell but NOT in an animal cell?', ['Chloroplast', 'Nucleus', 'Mitochondrion', 'Cell membrane'], 0, 'Chloroplasts are found in plant cells for photosynthesis. Both animal and plant cells have a nucleus, mitochondria and a cell membrane.'),
                multi('g4sc-b-p2q', 'Select ALL the features that help gas exchange in the lungs.', ['A large surface area from many alveoli', 'Very thin walls', 'A good blood supply', 'Thick, muscular walls'], [0, 1, 2], 'Many alveoli give a large surface area, the walls are thin, and the blood supply keeps a steep concentration gradient. Alveolar walls are thin, not thick and muscular.'),
                fill('g4sc-b-p3q', 'The net movement of particles from a higher concentration to a lower concentration is called [[1]].', [['diffusion']], 'Diffusion is the spreading of particles from high to low concentration.'),
                tf('g4sc-b-p4q', 'Diffusion requires energy released by respiration.', false, 'Diffusion is a passive process. Particles move because of their random motion.'),
              ],
            }),
            pg('g4sc-b-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('g4sc-b-q1', 'Which sequence shows the levels of organisation from smallest to largest?', ['Cell → tissue → organ → organ system', 'Tissue → cell → organ → organism', 'Organ → organ system → tissue → cell', 'Cell → organ → tissue → organ system'], 0, 'Cells form tissues, tissues form organs, and organs form organ systems.'),
                mcq('g4sc-b-q2', 'Which part of a plant cell carries out photosynthesis?', ['Chloroplast', 'Vacuole', 'Cell wall', 'Nucleus'], 0, 'Chloroplasts contain chlorophyll, which absorbs light energy for photosynthesis.'),
                tf('g4sc-b-q3', 'Osmosis is the movement of water through a partially permeable membrane.', true, 'Osmosis is the diffusion of water from a dilute solution to a concentrated one through a partially permeable membrane.'),
              ],
              blocks: [key('Diffusion: high to low concentration, no energy needed. Osmosis: water only, through a partially permeable membrane.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Combined biology checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4sc-b-cp1', 'Which organelle releases energy by aerobic respiration?', ['Mitochondrion', 'Nucleus', 'Ribosome', 'Vacuole'], 0, 'Mitochondria are the site of aerobic respiration.'),
          fill('g4sc-b-cp2', 'Plant cells have a cell wall made of [[1]].', [['cellulose']], 'Plant cell walls are made of cellulose.'),
          mcq('g4sc-b-cp3', 'A student puts a potato cylinder in pure water. What happens to its mass?', ['It increases because water enters by osmosis', 'It decreases because water leaves', 'It stays the same because the solutions are equal', 'It increases because salt enters the cells'], 0, 'Pure water is more dilute than the solution inside the potato cells, so water enters by osmosis and the mass increases.'),
          multi('g4sc-b-cp4', 'Select ALL the products of aerobic respiration.', ['Carbon dioxide', 'Water', 'Oxygen', 'Glucose'], [0, 1], 'Aerobic respiration is: glucose + oxygen → carbon dioxide + water. Oxygen and glucose are the reactants.'),
          tf('g4sc-b-cp5', 'Anaerobic respiration in yeast produces ethanol and carbon dioxide.', true, 'Yeast respires anaerobically to make ethanol and carbon dioxide. This is fermentation.'),
          mcq('g4sc-b-cp6', 'Which factor is NOT a limiting factor of photosynthesis?', ['Oxygen concentration', 'Light intensity', 'Carbon dioxide concentration', 'Temperature'], 0, 'Photosynthesis produces oxygen, so oxygen concentration does not limit it. Light, carbon dioxide and temperature all affect the rate.'),
        ],
      },
      booster: [
        mcq('g4sc-b-b1', 'Which gas do plants take in for photosynthesis?', ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], 0, 'Plants take in carbon dioxide and water to make glucose and oxygen.'),
        tf('g4sc-b-b2', 'Muscle cells can respire anaerobically to release energy.', true, 'When oxygen is short, muscle cells respire anaerobically and produce lactic acid.'),
        fill('g4sc-b-b3', 'The green pigment in chloroplasts that absorbs light is called [[1]].', [['chlorophyll']], 'Chlorophyll absorbs light energy for photosynthesis.'),
      ],
    },
    {
      id: 'ks4-combined-chemistry',
      title: 'Chemistry: atoms, bonding and reactions',
      strand: 'Chemistry',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Atomic structure, ionic, covalent and metallic bonding, balanced equations, energy changes and the factors that affect the rate of a reaction.',
      objectives: [
        'Describe atomic structure, bonding, quantitative chemistry and chemical changes.',
        'Balance chemical equations and carry out simple mass calculations.',
        'Explain energy changes, rates and organic chemistry.',
      ],
      skills: ['Balancing equations', 'Explaining bonding', 'Calculating relative formula mass'],
      specRefs: SPEC_REFS('Atomic structure and the periodic table; Bonding; Chemical changes; Energy changes; Rate of reaction (4.1–4.6)', 'Atomic structure and the periodic table; Bonding and structure; Chemical changes; Rates and energy changes'),
      lessons: [
        {
          id: 'g4sc-chemistry-atoms',
          title: 'Atoms, bonding and chemical reactions',
          subtitle: 'How atoms join and react',
          objective: 'Describe atomic structure and the three types of bonding, balance equations, and explain energy changes and rates.',
          minutes: 12,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Atomic number', meaning: 'The number of protons in an atom. It also equals the number of electrons in a neutral atom.' },
            { term: 'Ionic bond', meaning: 'A strong attraction between oppositely charged ions, formed when electrons are transferred from a metal to a non-metal.' },
            { term: 'Covalent bond', meaning: 'A shared pair of electrons between two non-metal atoms.' },
            { term: 'Catalyst', meaning: 'A substance that speeds up a reaction without being used up.' },
          ],
          flashcards: [
            fc('What is the mass number of an atom?', 'The number of protons plus the number of neutrons.'),
            fc('What happens to energy in an exothermic reaction?', 'Energy is transferred to the surroundings, so the temperature rises.'),
            fc('Give three ways to increase the rate of a reaction.', 'Raise the temperature, increase the concentration (or pressure), increase the surface area, or add a catalyst.'),
          ],
          pages: [
            pg('g4sc-c-p1', 'teach', 'Atoms and bonding', {
              tutorLine: 'Hello again! Let’s start with the atom and see how atoms join together in different ways.',
              blocks: [
                p('Every atom has a central **nucleus** containing **protons** (charge +1) and **neutrons** (no charge). **Electrons** (charge −1) move around the nucleus in shells.'),
                p('The **atomic number** is the number of protons. The **mass number** is the number of protons plus neutrons. For example, a sodium atom (Na) has atomic number 11 and mass number 23, so it has 11 protons, 11 electrons and 12 neutrons.'),
                p('**Ionic bonding** happens between metals and non-metals: electrons are transferred to form charged ions. **Covalent bonding** happens between non-metals: atoms share electrons. **Metallic bonding** happens in metals: positive ions sit in a sea of delocalised electrons.'),
                table(['Bond', 'Between', 'What happens', 'Example'], [
                  ['Ionic', 'Metal and non-metal', 'Electrons transferred; strong attraction between oppositely charged ions', 'Sodium chloride, magnesium oxide'],
                  ['Covalent', 'Non-metals', 'Electrons shared in pairs', 'Water, carbon dioxide, methane'],
                  ['Metallic', 'Metal atoms', 'Positive ions in a sea of delocalised electrons', 'Copper, iron, aluminium'],
                ]),
                key('Ionic bonds transfer electrons. Covalent bonds share electrons. Metallic bonds have delocalised electrons.', 'Three types of bonding'),
              ],
            }),
            pg('g4sc-c-p2', 'example', 'Equations and energy', {
              blocks: [
                eg('Balance the equation: H₂ + O₂ → H₂O', ['Count atoms on each side: left has 2 H and 2 O; right has 2 H and 1 O.', 'Put a 2 in front of H₂O: H₂ + O₂ → 2H₂O. Now there are 2 O atoms on the right.', 'Put a 2 in front of H₂: 2H₂ + O₂ → 2H₂O. Left: 4 H, 2 O. Right: 4 H, 2 O.', 'The equation is balanced: 2H₂ + O₂ → 2H₂O.'], '2H₂ + O₂ → 2H₂O'),
                p('**Exothermic** reactions transfer energy to the surroundings, so the temperature rises (for example combustion and neutralisation). **Endothermic** reactions take in energy, so the temperature falls (for example thermal decomposition).'),
                p('Reaction rate increases when temperature rises, concentration increases, surface area increases, or a catalyst is added. A **catalyst** speeds up a reaction without being used up.'),
                tip('Never change a formula to balance an equation. Only change the large numbers in front of the formulae.', 'Exam tip'),
              ],
            }),
            pg('g4sc-c-p3', 'practice', 'Your turn', {
              tutorLine: 'Use what you have learned about atoms, equations and rates.',
              questions: [
                mcq('g4sc-c-p1q', 'An atom has 11 protons and 12 neutrons. What is its mass number?', ['23', '11', '12', '1'], 0, 'Mass number = protons + neutrons = 11 + 12 = 23.'),
                mcq('g4sc-c-p2q', 'Which type of bonding involves sharing pairs of electrons?', ['Covalent', 'Ionic', 'Metallic', 'Electrostatic'], 0, 'In covalent bonding, non-metal atoms share pairs of electrons.'),
                fill('g4sc-c-p3q', 'Balance the equation.', '[[1]]H₂ + O₂ → [[2]]H₂O', [['2'], ['2']], 'The balanced equation is 2H₂ + O₂ → 2H₂O: 4 hydrogen atoms and 2 oxygen atoms on each side.'),
                mcq('g4sc-c-p4q', 'Which change will NOT increase the rate of a reaction between marble chips and hydrochloric acid?', ['Cooling the mixture', 'Using smaller marble chips', 'Increasing the acid concentration', 'Stirring the mixture'], 0, 'Cooling lowers the rate because particles collide less often and with less energy. Smaller chips increase surface area, higher concentration increases collision frequency, and stirring keeps fresh acid in contact with the chips.'),
                num('g4sc-c-p5q', 'Calculate the relative formula mass (Mr) of carbon dioxide, CO₂. (Ar: C = 12, O = 16)', 44, 'Mr = 12 + (2 × 16) = 44.', { unit: 'g/mol' }),
              ],
            }),
            pg('g4sc-c-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4sc-c-q1', 'In an exothermic reaction, the temperature of the surroundings increases.', true, 'Exothermic reactions release energy to the surroundings, so the temperature rises.'),
                mcq('g4sc-c-q2', 'A substance conducts electricity when dissolved in water and has a high melting point. Which type of bonding does it most likely have?', ['Ionic', 'Covalent molecular', 'Metallic', 'None'], 0, 'Ionic compounds form giant lattices with high melting points and conduct when molten or dissolved because the ions are free to move.'),
                fill('g4sc-c-q3', 'An acid reacts with a base to form a salt and [[1]].', [['water']], 'Neutralisation: acid + base → salt + water.'),
              ],
              blocks: [key('Balance equations by counting atoms. Exothermic warms the surroundings; endothermic cools them.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Combined chemistry checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4sc-c-cp1', 'How many electrons does an atom with atomic number 17 have?', ['17', '35', '18', '7'], 0, 'A neutral atom has the same number of electrons as protons. Atomic number 17 means 17 protons and 17 electrons.'),
          mcq('g4sc-c-cp2', 'Which particles are found in the nucleus of an atom?', ['Protons and neutrons', 'Protons and electrons', 'Electrons only', 'Neutrons and electrons'], 0, 'The nucleus contains protons and neutrons. Electrons orbit the nucleus in shells.'),
          fill('g4sc-c-cp3', 'In the reaction 2Mg + O₂ → 2MgO, the magnesium is [[1]] (oxidised or reduced).', [['oxidised', 'oxidized']], 'Magnesium gains oxygen in this reaction, so it is oxidised.'),
          num('g4sc-c-cp4', 'What mass of carbon dioxide is produced when 12 g of carbon burns completely? (C + O₂ → CO₂; Ar: C = 12, O = 16)', 44, '1 mole of carbon (12 g) forms 1 mole of CO₂ (44 g).', { unit: 'g' }),
          tf('g4sc-c-cp5', 'Adding a catalyst increases the rate of a reaction and is used up during the reaction.', false, 'A catalyst speeds up a reaction but is not used up.'),
          mcq('g4sc-c-cp6', 'A reaction fizzes and the test tube becomes colder. Which statement is correct?', ['The reaction is endothermic', 'The reaction is exothermic', 'No energy is transferred', 'It cannot be a chemical reaction'], 0, 'The temperature falls because the reaction takes in energy from the surroundings, so it is endothermic.'),
        ],
      },
      booster: [
        tf('g4sc-c-b1', 'Ionic compounds conduct electricity when molten.', true, 'When molten, the ions are free to move and carry charge.'),
        fill('g4sc-c-b2', 'The pH of a neutral solution at 25 °C is [[1]].', [['7']], 'A neutral solution has a pH of 7.'),
        mcq('g4sc-c-b3', 'Which of these is a covalent compound?', ['Methane (CH₄)', 'Sodium chloride (NaCl)', 'Magnesium oxide (MgO)', 'Potassium bromide (KBr)'], 0, 'Methane is made of non-metal atoms sharing electrons. The other compounds are ionic, made from a metal and a non-metal.'),
      ],
    },
    {
      id: 'ks4-combined-physics',
      title: 'Physics: energy, electricity, particles and forces',
      strand: 'Physics',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Energy stores and equations, series and parallel circuits, the particle model and atomic structure, with a first look at forces, waves and magnetism.',
      objectives: [
        'Describe energy, electricity, the particle model and atomic structure.',
        'Apply equations for energy, power, charge and potential difference.',
        'Explain forces, waves and magnetism.',
      ],
      skills: ['Rearranging equations', 'Explaining circuit rules', 'Describing the particle model'],
      specRefs: SPEC_REFS('Energy; Electricity; Particle model of matter; Atomic structure (4.1–4.4)', 'Conservation of energy; Electricity and circuits; Particle model; Atomic structure'),
      lessons: [
        {
          id: 'g4sc-physics-energy',
          title: 'Energy, electricity, particles and forces',
          subtitle: 'Rules that link physics ideas',
          objective: 'Apply energy and electricity equations, and describe the particle model, atomic structure, forces, waves and magnetism.',
          minutes: 12,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Kinetic energy', meaning: 'The energy stored in a moving object, calculated using Ek = ½ × m × v².' },
            { term: 'Potential difference', meaning: 'The energy transferred per coulomb of charge, measured in volts (V).' },
            { term: 'Density', meaning: 'Mass per unit volume, calculated as mass ÷ volume.' },
            { term: 'Ionising radiation', meaning: 'Radiation that can knock electrons out of atoms, such as alpha, beta and gamma radiation.' },
          ],
          flashcards: [
            fc('Give the equation for kinetic energy.', 'Ek = ½ × mass × speed² (J = kg × (m/s)²).'),
            fc('What is the rule for current and potential difference in a series circuit?', 'The current is the same everywhere. The potential difference is shared between the components.'),
            fc('What is an alpha particle?', 'Two protons and two neutrons: a helium nucleus.'),
          ],
          pages: [
            pg('g4sc-p-p1', 'teach', 'Energy, electricity and particles', {
              tutorLine: 'Hello, I’m Ivy! In combined physics we learn the rules that link energy, electricity and particles. Let’s connect them.',
              blocks: [
                p('Energy is stored in different ways: **kinetic**, **gravitational potential**, **elastic**, **chemical**, **thermal**, **nuclear**, **magnetic** and **electrostatic** stores. Energy is transferred by **forces** (mechanically), **electrically**, by **heating** and by **radiation**. Energy is always conserved: the total amount stays the same.'),
                table(['Quantity', 'Equation', 'Units'], [
                  ['Kinetic energy', 'Ek = ½ × m × v²', 'J (mass in kg, speed in m/s)'],
                  ['Gravitational potential energy', 'Ep = m × g × h', 'J (g = 9.8 N/kg)'],
                  ['Efficiency', 'efficiency = useful output energy ÷ total input energy', 'a fraction or a percentage'],
                  ['Power', 'P = E ÷ t', 'W (1 W = 1 J/s)'],
                  ['Electrical power', 'P = V × I', 'W (V in volts, I in amps)'],
                  ['Charge', 'Q = I × t', 'C (I in A, t in s)'],
                  ['Potential difference', 'V = E ÷ Q', 'V (E in J, Q in C)'],
                ]),
                p('In **series** circuits the current is the same everywhere and the potential difference is shared. In **parallel** circuits each branch has the full potential difference and the current splits between branches. The UK mains supply is about **230 V** at **50 Hz**.'),
                p('The **particle model** explains the three states of matter. In a **solid**, particles vibrate in fixed positions. In a **liquid**, they move past each other. In a **gas**, they move quickly and randomly. **Density = mass ÷ volume**.'),
                key('Energy is conserved. In series circuits the current is the same; in parallel circuits the potential difference is the same.', 'Big idea'),
              ],
            }),
            pg('g4sc-p-p2', 'example', 'Calculations you will meet', {
              blocks: [
                eg('A 2 kg ball moves at 5 m/s. Calculate its kinetic energy.', ['Use Ek = ½ × m × v².', 'Ek = ½ × 2 × 5² = 0.5 × 2 × 25.', 'Ek = 25 J.'], '25 J'),
                eg('A 12 V battery pushes a current of 2 A through a lamp. Calculate the power.', ['Use P = V × I.', 'P = 12 × 2 = 24.', 'Power = 24 W.'], '24 W'),
                eg('A machine takes in 500 J of energy and transfers 150 J usefully. Calculate its efficiency.', ['efficiency = useful output ÷ total input.', 'efficiency = 150 ÷ 500 = 0.3.', 'As a percentage this is 30%.'], '0.3 or 30%'),
                tip('Always write the equation, substitute numbers with units, then give the answer with its unit. Check that the units match.', 'Exam tip'),
              ],
            }),
            pg('g4sc-p-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on energy, circuits and particles.',
              questions: [
                mcq('g4sc-p-p1q', 'What is the unit of power?', ['Watt (W)', 'Joule (J)', 'Newton (N)', 'Volt (V)'], 0, 'Power is measured in watts: 1 W = 1 J/s.'),
                num('g4sc-p-p2q', 'Calculate the gravitational potential energy gained by a 3 kg box lifted 2 m. Use g = 9.8 N/kg.', 58.8, 'Ep = m × g × h = 3 × 9.8 × 2 = 58.8 J.', { unit: 'J', tolerance: 0.1 }),
                mcq('g4sc-p-p3q', 'Two bulbs are connected in parallel to a 6 V cell. What is the potential difference across each bulb?', ['6 V', '3 V', '12 V', '0 V'], 0, 'In parallel, each branch receives the full cell potential difference.'),
                fill('g4sc-p-p4q', 'Density is calculated by dividing mass by [[1]].', [['volume']], 'Density = mass ÷ volume, usually measured in kg/m³ or g/cm³.'),
                mcq('g4sc-p-p5q', 'Which radiation is the most ionising?', ['Alpha particles', 'Beta particles', 'Gamma rays', 'Radio waves'], 0, 'Alpha particles have the highest ionising power. Gamma rays are the most penetrating.'),
              ],
            }),
            pg('g4sc-p-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4sc-p-q1', 'In a series circuit, the current is the same at every point.', true, 'The same current flows through every component in a series circuit.'),
                mcq('g4sc-p-q2', 'Which particle has a relative charge of −1 and a very small mass?', ['Electron', 'Proton', 'Neutron', 'Alpha particle'], 0, 'Electrons are negative and have a mass about 1/1836 that of a proton.'),
                num('g4sc-p-q3', 'A 60 W lamp is switched on for 10 s. Calculate the energy transferred.', 600, 'E = P × t = 60 × 10 = 600 J.', { unit: 'J' }),
              ],
              blocks: [key('Write the equation, substitute, then answer with units.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Combined physics checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          num('g4sc-p-cp1', 'Calculate the kinetic energy of a 4 kg object moving at 3 m/s.', 18, 'Ek = ½ × 4 × 3² = 2 × 9 = 18 J.', { unit: 'J' }),
          mcq('g4sc-p-cp2', 'Which statement about a gas is correct?', ['Its particles are far apart and move randomly', 'Its particles vibrate in fixed positions', 'It has a fixed shape and volume', 'Its particles cannot move'], 0, 'Gas particles are far apart, move quickly and randomly, and are not held in fixed positions.'),
          fill('g4sc-p-cp3', 'The resistance of a component is found by dividing potential difference by [[1]].', [['current']], 'Resistance = potential difference ÷ current (R = V ÷ I).'),
          mcq('g4sc-p-cp4', 'Which type of wave is sound travelling through air?', ['Longitudinal', 'Transverse', 'Electromagnetic', 'Radio'], 0, 'Sound in air is a longitudinal wave made of compressions and rarefactions.'),
          tf('g4sc-p-cp5', 'An alpha particle is made of two protons and two neutrons.', true, 'An alpha particle is a helium nucleus: two protons and two neutrons.'),
          mcq('g4sc-p-cp6', 'What happens to the current through a fixed resistor if the potential difference across it doubles?', ['It doubles', 'It halves', 'It stays the same', 'It becomes zero'], 0, 'I = V ÷ R, so current is proportional to potential difference when resistance is constant.'),
        ],
      },
      booster: [
        fill('g4sc-p-b1', 'Power equals energy transferred divided by [[1]].', [['time']], 'P = E ÷ t, so power is energy transferred each second.'),
        mcq('g4sc-p-b2', 'Which energy store increases when you stretch an elastic band?', ['Elastic potential', 'Nuclear', 'Chemical', 'Magnetic'], 0, 'Stretching or squashing an elastic object stores energy in its elastic potential store.'),
        tf('g4sc-p-b3', 'Like magnetic poles repel each other.', true, 'Like poles (north–north or south–south) repel; opposite poles attract.'),
      ],
    },
    {
      id: 'ks4-combined-practical',
      title: 'Required practicals and maths skills',
      strand: 'Working scientifically',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan fair investigations, learn the key required practical methods, and use the maths skills that exam questions test: percentages, gradients, Rf values and equations.',
      objectives: [
        'Describe methods and analysis for the required practical activities.',
        'Apply mathematical skills in science contexts.',
        'Plan fair tests and evaluate data for reliability and accuracy.',
      ],
      skills: ['Planning fair tests', 'Using tables and graphs', 'Calculating percentages and Rf values'],
      specRefs: SPEC_REFS('Required practicals; Working scientifically; Mathematical skills', 'Investigation skills; Core practicals; Mathematical skills'),
      lessons: [
        {
          id: 'g4sc-working-scientifically',
          title: 'Required practicals and maths skills',
          subtitle: 'Working like a scientist',
          objective: 'Plan fair investigations, describe key practical methods, and apply mathematical skills to data.',
          minutes: 11,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Independent variable', meaning: 'The variable you choose to change in an investigation.' },
            { term: 'Control variable', meaning: 'A variable that is kept the same so the test is fair.' },
            { term: 'Anomaly', meaning: 'A result that does not fit the pattern of the other results.' },
            { term: 'Rf value', meaning: 'In chromatography, the distance moved by a substance divided by the distance moved by the solvent.' },
          ],
          flashcards: [
            fc('What is the dependent variable?', 'The variable you measure in an investigation.'),
            fc('Why repeat readings and calculate a mean?', 'To reduce the effect of random errors and make the result more reliable.'),
            fc('How do you test a food sample for starch?', 'Add iodine solution. It turns blue-black if starch is present.'),
          ],
          pages: [
            pg('g4sc-w-p1', 'teach', 'Investigations and key practicals', {
              tutorLine: 'Hello, I’m Ivy! Practicals are where science gets real. Let’s make your methods, data and maths exam-ready.',
              blocks: [
                p('In every investigation, decide what you will change (the **independent variable**), what you will measure (the **dependent variable**) and what you will keep the same (the **control variables**). Repeat readings and calculate a **mean** to improve reliability. Read values from graphs and identify **anomalies** — results that do not fit the pattern.'),
                table(['Practical', 'What to measure', 'Key science'], [
                  ['Microscopy', 'Cell sizes using a graticule or stage micrometer', 'Magnification = image size ÷ actual size'],
                  ['Osmosis', 'Mass change of potato cylinders in sugar solutions', 'Water moves from dilute to concentrated solutions through a partially permeable membrane'],
                  ['Enzymes: amylase', 'Time for starch to disappear', 'Iodine solution turns blue-black with starch; orange at the end point'],
                  ['Food tests', 'Colour changes', 'Benedict’s for reducing sugars, Biuret for protein, iodine for starch, ethanol emulsion for lipids'],
                  ['Chromatography', 'Distance moved by spots and solvent', 'Rf = distance moved by substance ÷ distance moved by solvent'],
                  ['Rates of reaction', 'Time for a cross to disappear, or volume of gas', 'Smaller particles and higher temperature increase the rate'],
                  ['Specific heat capacity', 'Temperature rise of a metal block', 'ΔE = m × c × Δθ'],
                ]),
                key('Fair test: change one thing, measure one thing, keep everything else the same. Reliable data: repeat and take a mean.', 'Practical habits'),
              ],
            }),
            pg('g4sc-w-p2', 'example', 'Using data and maths', {
              blocks: [
                eg('Read the data: a potato cylinder has a mass of 2.60 g at the start and 2.99 g at the end. Calculate the percentage change.', ['Change in mass = 2.99 − 2.60 = 0.39 g.', 'Percentage change = (change ÷ original) × 100 = (0.39 ÷ 2.60) × 100.', 'Percentage change = 15%.'], '15% increase'),
                eg('A student records the time for a cross to disappear at four temperatures: 40 s, 32 s, 25 s and 19 s. Describe the pattern.', ['As temperature rises, the time taken decreases.', 'This means the rate of reaction increases.', 'A possible reason: particles move faster and collide more often and with more energy.'], 'Higher temperature means a faster reaction (shorter time).'),
                eg('Chromatography: a spot moves 3.0 cm and the solvent moves 6.0 cm. Calculate Rf.', ['Rf = distance moved by substance ÷ distance moved by solvent = 3.0 ÷ 6.0.', 'Rf = 0.5.'], '0.5'),
                tip('Record data in a table with headings and units. Draw a line graph with the independent variable on the x-axis and the dependent variable on the y-axis. Label the axes and use a sensible scale.', 'Exam tip'),
              ],
            }),
            pg('g4sc-w-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about practical work and data.',
              questions: [
                mcq('g4sc-w-p1q', 'In an investigation into how temperature affects enzyme activity, which is the independent variable?', ['Temperature', 'The time taken for starch to disappear', 'The volume of amylase solution', 'The concentration of starch'], 0, 'The independent variable is the one you choose to change: temperature. Time taken is the dependent variable; the other factors are control variables.'),
                mcq('g4sc-w-p2q', 'A student tests a food sample with iodine solution. It turns blue-black. What does this show?', ['Starch is present', 'Sugar is present', 'Protein is present', 'A lipid is present'], 0, 'Iodine solution turns blue-black in the presence of starch.'),
                fill('g4sc-w-p3q', 'Magnification = image size ÷ [[1]] size.', [['actual']], 'Magnification = image size ÷ actual size.'),
                num('g4sc-w-p4q', 'A substance moves 4.2 cm and the solvent moves 7.0 cm on a chromatogram. Calculate Rf.', 0.6, 'Rf = 4.2 ÷ 7.0 = 0.6.', { tolerance: 0.01 }),
                mcq('g4sc-w-p5q', 'Why do students repeat a reading and calculate a mean?', ['To reduce the effect of random errors', 'To change the independent variable', 'To make the experiment finish faster', 'To remove the need for control variables'], 0, 'Repeating measurements and taking a mean reduces the effect of random errors and makes the result more reliable.'),
              ],
            }),
            pg('g4sc-w-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4sc-w-q1', 'Control variables are kept the same in a fair test.', true, 'Control variables are kept constant so that only the independent variable affects the outcome.'),
                mcq('g4sc-w-q2', 'Benedict’s solution turns from blue to brick-red when heated with which food type?', ['Reducing sugars', 'Starch', 'Protein', 'Fat'], 0, 'Benedict’s solution turns brick-red with reducing sugars such as glucose.'),
                num('g4sc-w-q3', 'A metal block of mass 1.0 kg rises in temperature by 10 °C. Given c = 900 J/(kg °C), calculate the energy gained.', 9000, 'ΔE = m × c × Δθ = 1.0 × 900 × 10 = 9000 J.', { unit: 'J' }),
              ],
              blocks: [key('Change one variable, measure one variable, keep the rest the same. Repeat readings to improve reliability.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Working scientifically checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4sc-w-cp1', 'In an osmosis experiment with potato cylinders, which of these is a control variable?', ['The size of the potato cylinders', 'The sugar concentration of the solution', 'The final mass of each cylinder', 'The percentage change in mass'], 0, 'The size of the cylinders must be kept the same so the test is fair. Sugar concentration is the independent variable; mass and percentage change are dependent variables.'),
          mcq('g4sc-w-cp2', 'Biuret solution turns from blue to purple. Which food molecule is present?', ['Protein', 'Starch', 'Glucose', 'Lipid'], 0, 'Biuret solution turns purple when protein is present.'),
          tf('g4sc-w-cp3', 'An anomalous result is one that does not fit the pattern of the other results.', true, 'An anomaly is a result that does not fit the pattern. It should be checked and usually repeated.'),
          num('g4sc-w-cp4', 'A cell is 0.05 mm in real life and 2.5 mm in a drawing. Calculate the magnification.', 50, 'Magnification = image size ÷ actual size = 2.5 ÷ 0.05 = 50.', { unit: 'times' }),
          fill('g4sc-w-cp5', 'In a chromatogram, Rf = distance moved by substance ÷ distance moved by [[1]].', [['solvent']], 'Rf = distance moved by the substance ÷ distance moved by the solvent.'),
          mcq('g4sc-w-cp6', 'A student records times of 20 s, 21 s, 22 s and 65 s. What should the student do with the 65 s result?', ['Treat it as an anomaly and repeat the reading', 'Include it in the mean without comment', 'Change it to 23 s', 'Remove all the results'], 0, 'The 65 s result does not fit the pattern, so it is likely to be an anomaly. It should be checked and the reading repeated.'),
        ],
      },
      booster: [
        fill('g4sc-w-b1', 'The variable you measure in an experiment is called the [[1]] variable.', [['dependent']], 'The dependent variable is the one you measure.'),
        tf('g4sc-w-b2', 'Iodine solution is used to test for starch.', true, 'Iodine solution turns blue-black when starch is present.'),
        mcq('g4sc-w-b3', 'Which piece of equipment measures temperature most precisely in a school laboratory?', ['Digital thermometer', 'Measuring cylinder', 'Balance', 'Stopwatch'], 0, 'A digital thermometer measures temperature. A measuring cylinder measures volume, a balance measures mass and a stopwatch measures time.'),
      ],
    },
  ],
});
