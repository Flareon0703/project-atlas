import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Scotland National 5: biology, chemistry, physics, English, computing science, history and geography. */
export const expS5: TopicExpansion[] = [
  {
    courseId: 'scotland-n5-biology',
    topic: {
      id: 'n5-bio-cells',
      title: 'Cell biology and body systems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn cell structures and their jobs, how substances move into cells, and how DNA codes for proteins.',
      objectives: [
        'Describe cell structure, transport, DNA and protein synthesis.',
        'Explain body systems and homeostasis.',
      ],
      lessons: [
        {
          id: 'xl-n5-bio-cells',
          title: 'Cells, transport and proteins',
          subtitle: 'Cell structures, DNA and keeping the body steady',
          objective: 'Describe the parts of plant and animal cells, explain transport across membranes, and outline how DNA codes for proteins.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Cell membrane', meaning: 'The thin outer layer that controls what enters and leaves the cell.' },
            { term: 'Mitochondrion', meaning: 'The organelle where aerobic respiration releases energy.' },
            { term: 'Homeostasis', meaning: 'Keeping the internal conditions of the body steady, such as temperature and blood glucose.' },
          ],
          flashcards: [
            fc('Which organelle controls the cell and holds the DNA?', 'The nucleus.'),
            fc('What does a plant cell wall do?', 'It is made of cellulose and gives the cell support and shape.'),
          ],
          pages: [
            pg('n5-bio-cells-1', 'teach', 'Inside the cell', {
              tutorLine: 'I am Ivy. Let us look inside cells and see how each part does a special job.',
              blocks: [
                p('Cells are the building blocks of living things. Animal and plant cells share a **nucleus**, **cytoplasm**, **cell membrane**, **mitochondria** and **ribosomes**. Plant cells also have a **cell wall**, a **permanent vacuole** and **chloroplasts**.'),
                table(['Structure', 'Job'], [
                  ['Nucleus', 'Controls cell activities and holds the DNA'],
                  ['Cytoplasm', 'Where chemical reactions take place'],
                  ['Cell membrane', 'Controls what enters and leaves the cell'],
                  ['Mitochondria', 'Site of aerobic respiration, which releases energy'],
                  ['Ribosomes', 'Site of protein synthesis'],
                  ['Cell wall (plants)', 'Made of cellulose; gives support and shape'],
                  ['Chloroplasts (plants)', 'Contain chlorophyll for photosynthesis'],
                ]),
                table(['Transport', 'How it works', 'Energy needed?'], [
                  ['Diffusion', 'Particles move from high to low concentration', 'No'],
                  ['Osmosis', 'Water moves across a selectively permeable membrane from a dilute to a concentrated solution', 'No'],
                  ['Active transport', 'Substances move from low to high concentration', 'Yes, from respiration'],
                ]),
                p('DNA is a double helix. A **gene** is a section of DNA that codes for a protein. Proteins are made at the ribosomes. Body systems, such as the circulatory and digestive systems, work together, while **homeostasis** keeps conditions steady. For example, insulin lowers blood glucose when it is too high.'),
                key('Diffusion and osmosis are passive and need no energy. Active transport moves substances against the concentration gradient and needs energy from respiration.', 'Remember'),
                tip('A common mistake is thinking plant cells have no mitochondria. Plant cells respire too, so they need mitochondria as well as chloroplasts.', 'Common mistake'),
              ],
            }),
            pg('n5-bio-cells-2', 'example', 'Worked examples', {
              blocks: [
                eg('A potato chip is placed in pure water. Explain what happens to it.', ['Water outside the chip is more dilute than the solution inside the cells.', 'Water moves into the cells by osmosis across the selectively permeable membranes.', 'The cells gain water and become firm, so the chip gets heavier and firmer.'], 'Water enters by osmosis, so the chip swells and becomes firm.'),
                eg('Explain how a gene makes a protein.', ['The gene is a section of DNA in the nucleus that holds the code for the protein.', 'The code is copied and carried to a ribosome in the cytoplasm.', 'The ribosome joins amino acids in the coded order to build the protein.'], 'The gene codes for the protein, which is built at a ribosome.'),
                tip('When a question says explain, give the process and then the result.', 'Exam tip'),
              ],
            }),
            pg('n5-bio-cells-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions about cells and transport.',
              questions: [
                mcq('xq-n5-bio-cells-p1', 'Which organelle releases energy by aerobic respiration?', ['Nucleus', 'Mitochondrion', 'Ribosome', 'Cell wall'], 1, 'Mitochondria are the site of aerobic respiration, which releases energy for the cell.'),
                tf('xq-n5-bio-cells-p2', 'A plant cell wall is made of cellulose.', true, 'Plant cell walls are made of cellulose, which gives the cell support and shape.'),
                fill('xq-n5-bio-cells-p3', 'Water moves into a cell by [[1]] from a dilute solution to a concentrated one.', [['osmosis']], 'Osmosis is the movement of water across a selectively permeable membrane from a dilute to a concentrated solution.'),
              ],
            }),
            pg('n5-bio-cells-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-bio-cells-q1', 'Which process moves substances from low to high concentration and needs energy from respiration?', ['Diffusion', 'Osmosis', 'Active transport', 'Evaporation'], 2, 'Active transport moves substances against the concentration gradient and needs energy from respiration.'),
                match('xq-n5-bio-cells-q2', 'Match each cell structure to its job.', ['Nucleus', 'Ribosome', 'Chloroplast'], ['Site of protein synthesis', 'Contains chlorophyll for photosynthesis', 'Controls cell activities and holds DNA'], [2, 0, 1], 'The nucleus controls the cell and holds DNA. Ribosomes make proteins. Chloroplasts contain chlorophyll for photosynthesis.'),
                fill('xq-n5-bio-cells-q3', 'A section of DNA that codes for one protein is called a [[1]].', [['gene']], 'A gene is a section of DNA that codes for a protein.'),
              ],
              blocks: [key('Cells share core structures; plant cells add a cell wall, vacuole and chloroplasts. Transport can be passive (diffusion, osmosis) or active. Genes code for proteins, and homeostasis keeps internal conditions steady.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cell biology and body systems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-bio-cells-c1', 'Which structure is found in plant cells but NOT in animal cells?', ['Cell membrane', 'Cytoplasm', 'Chloroplast', 'Mitochondrion'], 2, 'Chloroplasts are found in plant cells for photosynthesis. Animal cells have no chloroplasts.'),
          tf('xq-n5-bio-cells-c2', 'Insulin helps lower blood glucose when it is too high.', true, 'Insulin is released when blood glucose rises and helps cells take in glucose, lowering the level in the blood.'),
          order('xq-n5-bio-cells-c3', 'Put the stages of protein synthesis in order.', ['Ribosome makes the protein', 'Gene in DNA codes for the protein', 'Protein folds and carries out its job'], [1, 0, 2], 'The gene codes for the protein first, the ribosome builds it, and then it folds to do its job.'),
          fill('xq-n5-bio-cells-c4', 'The maintenance of a steady internal environment is called [[1]].', [['homeostasis']], 'Homeostasis is the regulation of internal conditions such as body temperature and blood glucose.'),
        ],
      },
      booster: [
        mcq('xq-n5-bio-cells-b1', 'Which part of the cell controls what enters and leaves?', ['Nucleus', 'Cell membrane', 'Cytoplasm', 'Vacuole'], 1, 'The cell membrane controls what enters and leaves the cell.'),
        tf('xq-n5-bio-cells-b2', 'Osmosis is the movement of water across a selectively permeable membrane.', true, 'Osmosis is the movement of water from a dilute to a concentrated solution across a selectively permeable membrane.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-biology',
    topic: {
      id: 'n5-bio-ecosystems',
      title: 'Life on Earth: genetics, evolution and ecosystems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how genes are inherited, how natural selection causes evolution, and how energy and nutrients move through ecosystems.',
      objectives: [
        'Explain reproduction, genetics, evolution and ecosystems.',
        'Apply problem-solving and experimental skills.',
      ],
      lessons: [
        {
          id: 'xl-n5-bio-ecosystems',
          title: 'Genetics, evolution and ecosystems',
          subtitle: 'Inheritance, natural selection and food chains',
          objective: 'Explain how alleles are inherited, how natural selection leads to evolution, and how energy and nutrients move through ecosystems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Allele', meaning: 'A different version of the same gene.' },
            { term: 'Natural selection', meaning: 'Organisms with useful characteristics survive and pass on their alleles.' },
            { term: 'Decomposer', meaning: 'An organism that breaks down dead material and returns nutrients to the soil.' },
          ],
          flashcards: [
            fc('Why do offspring from sexual reproduction vary?', 'They inherit a mix of alleles from two parents.'),
            fc('What is the main source of energy for most ecosystems?', 'The Sun.'),
          ],
          pages: [
            pg('n5-bio-ecosystems-1', 'teach', 'Genes, selection and ecosystems', {
              tutorLine: 'I am Ivy. Let us see how living things pass on features and how they depend on each other.',
              blocks: [
                p('DNA carries genes, and **alleles** are different versions of a gene. **Sexual reproduction** mixes alleles from two parents, so offspring vary. **Asexual reproduction** makes offspring that are genetically identical to the parent, called clones.'),
                ul(['Variation exists in a population.', 'The environment selects individuals with advantageous characteristics.', 'These individuals survive and reproduce, passing on their alleles.', 'Over many generations, the population changes. This is evolution by natural selection.']),
                p('In an ecosystem, a **food chain** shows how energy flows from producers to consumers. Producers make their own food by photosynthesis. Energy is lost as heat at each stage, so fewer organisms can be supported at each level.'),
                key('Nutrients are recycled, but energy is not. Energy flows through an ecosystem and is lost as heat.', 'Remember'),
                tip('A common mistake is saying energy is recycled. It is nutrients, such as nitrogen, that decomposers return to the soil.', 'Common mistake'),
              ],
            }),
            pg('n5-bio-ecosystems-2', 'example', 'Worked examples', {
              blocks: [
                eg('Explain how antibiotic resistance develops in a population of bacteria.', ['Some bacteria have an allele that gives resistance to the antibiotic.', 'When the antibiotic is used, non-resistant bacteria die while resistant ones survive.', 'The resistant bacteria reproduce and pass on the resistance allele.', 'Over generations, most bacteria in the population are resistant.'], 'Antibiotic resistance spreads by natural selection.'),
                eg('A food chain is grass → rabbit → fox. Explain why there are fewer foxes than rabbits.', ['Energy is lost as heat and in waste at each step of the food chain.', 'Only a small share of the energy in grass passes to rabbits, and again to foxes.', 'Fewer foxes can be supported because less energy reaches them.'], 'Less energy reaches the top of the chain.'),
                tip('Link each natural selection answer to variation, survival and passing on alleles.', 'Exam tip'),
              ],
            }),
            pg('n5-bio-ecosystems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on genetics and ecosystems.',
              questions: [
                mcq('xq-n5-bio-ecosystems-p1', 'What is the main source of energy for most ecosystems?', ['The Sun', 'The soil', 'Decomposers', 'The Moon'], 0, 'Most ecosystems get their energy from the Sun, which producers use for photosynthesis.'),
                tf('xq-n5-bio-ecosystems-p2', 'Asexual reproduction produces offspring that are genetically identical to the parent.', true, 'Asexual reproduction uses only one parent, so the offspring are clones with the same alleles.'),
                fill('xq-n5-bio-ecosystems-p3', 'Bacteria and fungi that break down dead material are called [[1]].', [['decomposers']], 'Decomposers break down dead material and return nutrients such as nitrates to the soil.'),
              ],
            }),
            pg('n5-bio-ecosystems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-bio-ecosystems-q1', 'Bacteria survive an antibiotic because of a resistance allele. What is this an example of?', ['Natural selection', 'Osmosis', 'Photosynthesis', 'Homeostasis'], 0, 'The environment selects bacteria with the useful allele, which is natural selection.'),
                order('xq-n5-bio-ecosystems-q2', 'Put the stages of natural selection in order.', ['The survivors pass on their alleles to their offspring', 'Some individuals have an advantage', 'The population changes over generations', 'Those individuals survive and reproduce'], [1, 3, 0, 2], 'First some individuals have an advantage, then they survive and reproduce, pass on their alleles, and the population changes over generations.'),
                fill('xq-n5-bio-ecosystems-q3', 'Plants absorb nitrates from the soil through their [[1]].', [['roots']], 'Roots take in nitrates from the soil, which plants use to make proteins.'),
              ],
              blocks: [key('Sexual reproduction creates variation. Natural selection acts on that variation to cause evolution. In ecosystems, energy flows and is lost as heat while nutrients are recycled.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Life on Earth — genetics, evolution and ecosystems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-bio-ecosystems-c1', 'Why do two siblings look different even though they have the same parents?', ['They inherit a different mix of alleles', 'They have no DNA', 'They are clones', 'They have identical alleles'], 0, 'Each child inherits a different combination of alleles from the two parents, which causes variation.'),
          tf('xq-n5-bio-ecosystems-c2', 'Energy is recycled in an ecosystem instead of being lost.', false, 'Energy is lost as heat at each stage of a food chain. It is nutrients that are recycled.'),
          match('xq-n5-bio-ecosystems-c3', 'Match each type of organism to its role.', ['Producer', 'Consumer', 'Decomposer'], ['Breaks down dead material and returns nutrients', 'Makes its own food by photosynthesis', 'Eats other organisms'], [1, 2, 0], 'Producers make their own food, consumers eat other organisms, and decomposers break down dead material.'),
          fill('xq-n5-bio-ecosystems-c4', 'Different versions of the same gene are called [[1]].', [['alleles']], 'Alleles are different versions of a gene, and they cause variation.'),
        ],
      },
      booster: [
        mcq('xq-n5-bio-ecosystems-b1', 'In a food chain, which organism is the producer?', ['Fox', 'Grass', 'Rabbit', 'Hawk'], 1, 'Grass makes its own food by photosynthesis, so it is the producer.'),
        tf('xq-n5-bio-ecosystems-b2', 'Natural selection can lead to evolution over many generations.', true, 'Natural selection changes the inherited features of a population over many generations, which is evolution.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-chemistry',
    topic: {
      id: 'n5-chem-structure',
      title: 'Chemical changes and structure',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn what speeds up reactions, how atoms and ions are arranged, how bonds form, and how acids are neutralised.',
      objectives: ['Explain rates, atomic structure, bonding and acids and bases.'],
      lessons: [
        {
          id: 'xl-n5-chem-structure',
          title: 'Rates, atoms, bonding and acids',
          subtitle: 'Collision theory, atomic structure and neutralisation',
          objective: 'Describe how reaction rate changes, how atoms and ions are arranged, how bonds form, and how acids react with bases and carbonates.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Isotope', meaning: 'Atoms of the same element with the same number of protons but different numbers of neutrons.' },
            { term: 'Ion', meaning: 'A charged particle formed when an atom gains or loses electrons.' },
            { term: 'Neutralisation', meaning: 'The reaction between an acid and a base or alkali, forming a salt and water.' },
          ],
          flashcards: [
            fc('What is the atomic number of an atom?', 'The number of protons in its nucleus.'),
            fc('What is the pH of a neutral solution?', '7.'),
          ],
          pages: [
            pg('n5-chem-structure-1', 'teach', 'Rates, atoms and acids', {
              tutorLine: 'I am Newton. Let us see how reactions are controlled and how atoms join together.',
              blocks: [
                p('Reactions happen when particles collide with enough energy. The rate increases if the temperature rises, the concentration increases, the particles are smaller, or a **catalyst** is added. A catalyst speeds up a reaction and is not used up.'),
                table(['Particle', 'Charge', 'Mass', 'Where it is found'], [
                  ['Proton', '+1', '1', 'Nucleus'],
                  ['Neutron', '0', '1', 'Nucleus'],
                  ['Electron', '−1', 'Almost 0', 'Shells around the nucleus'],
                ]),
                p('The **atomic number** is the number of protons. The **mass number** is protons plus neutrons. **Isotopes** have the same number of protons but different numbers of neutrons. Atoms form **ions** by losing or gaining electrons.'),
                p('**Ionic bonds** form when electrons are transferred between a metal and a non-metal, making oppositely charged ions that attract. **Covalent bonds** form when non-metal atoms share pairs of electrons, as in water and carbon dioxide. Acids have a pH below 7 and contain H⁺(aq) ions. An acid plus a base or alkali makes a salt and water. An acid plus a metal carbonate makes a salt, water and carbon dioxide.'),
                key('Name the salt from the metal and the acid: hydrochloric acid makes chlorides, sulfuric acid makes sulfates and nitric acid makes nitrates.', 'Remember'),
                tip('A common mistake is saying a catalyst is used up. A catalyst is not used up, so it can be reused.', 'Common mistake'),
              ],
            }),
            pg('n5-chem-structure-2', 'example', 'Worked examples', {
              blocks: [
                eg('Magnesium reacts with hydrochloric acid. Name the salt formed and write the word equation.', ['Magnesium is a metal and hydrochloric acid makes chloride salts.', 'The salt is magnesium chloride.', 'Hydrogen gas is also released.', 'Magnesium + hydrochloric acid → magnesium chloride + hydrogen.'], 'Magnesium chloride; magnesium + hydrochloric acid → magnesium chloride + hydrogen'),
                eg('Chlorine has isotopes chlorine-35 and chlorine-37. How do they differ?', ['Both isotopes have atomic number 17, so both have 17 protons.', 'Chlorine-35 has 35 − 17 = 18 neutrons.', 'Chlorine-37 has 37 − 17 = 20 neutrons.'], 'They have different numbers of neutrons: 18 and 20.'),
                tip('Check the metal first to name the salt, then balance the equation.', 'Exam tip'),
              ],
            }),
            pg('n5-chem-structure-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on rates, atoms and acids.',
              questions: [
                mcq('xq-n5-chem-structure-p1', 'Which change increases the rate of reaction between marble chips and acid?', ['Using larger chips', 'Heating the acid', 'Adding water', 'Cooling the mixture'], 1, 'Heating the acid makes particles move faster and collide with more energy, so the rate increases.'),
                tf('xq-n5-chem-structure-p2', 'An acid has a pH below 7.', true, 'Acids have a pH below 7. A pH of 7 is neutral and above 7 is alkaline.'),
                fill('xq-n5-chem-structure-p3', 'Acid + metal carbonate → salt + water + [[1]].', [['carbon dioxide', 'co2']], 'Acids react with metal carbonates to make a salt, water and carbon dioxide gas.'),
              ],
            }),
            pg('n5-chem-structure-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-chem-structure-q1', 'Which type of bond involves sharing a pair of electrons?', ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'], 1, 'Covalent bonds form when non-metal atoms share pairs of electrons.'),
                match('xq-n5-chem-structure-q2', 'Match each acid to the salt it forms.', ['Hydrochloric acid', 'Sulfuric acid', 'Nitric acid'], ['Nitrate salts', 'Chloride salts', 'Sulfate salts'], [1, 2, 0], 'Hydrochloric acid makes chloride salts, sulfuric acid makes sulfate salts and nitric acid makes nitrate salts.'),
                num('xq-n5-chem-structure-q3', 'A sodium atom has 11 protons. What is its atomic number?', 11, 'The atomic number is the number of protons, which is 11.'),
              ],
              blocks: [key('Reaction rate rises with temperature, concentration, smaller particle size and catalysts. Bonding is ionic (electron transfer) or covalent (electron sharing). Acids are neutralised by bases, alkalis and carbonates.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Chemical changes and structure',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-chem-structure-c1', 'What is the charge of an electron?', ['+1', '0', '−1', '+2'], 2, 'An electron has a charge of −1.'),
          tf('xq-n5-chem-structure-c2', 'A catalyst is used up during a reaction.', false, 'A catalyst speeds up a reaction but is not used up, so it can be reused.'),
          fill('xq-n5-chem-structure-c3', 'The reaction between an acid and an alkali is called [[1]].', [['neutralisation', 'neutralization']], 'In neutralisation, an acid and an alkali react to form a salt and water.'),
          multi('xq-n5-chem-structure-c4', 'Which two changes increase the rate of a reaction?', ['Increase in temperature', 'Increase in particle size', 'Addition of a catalyst', 'Dilution with water'], [0, 2], 'Higher temperature and adding a catalyst both increase the rate. Larger particles and dilution slow the reaction down.'),
        ],
      },
      booster: [
        mcq('xq-n5-chem-structure-b1', 'What is the pH of a neutral solution?', ['0', '7', '14', '3'], 1, 'A neutral solution has a pH of 7.'),
        tf('xq-n5-chem-structure-b2', 'Isotopes of an element have the same number of protons but different numbers of neutrons.', true, 'Isotopes have the same atomic number but different mass numbers, so their neutron numbers differ.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-chemistry',
    topic: {
      id: 'n5-chem-nature',
      title: 'Nature’s chemistry and chemistry in society',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn about fossil fuels and their effects, hydrocarbons and alcohols, metal extraction and the chemicals used in farming.',
      objectives: ['Describe fuels, organic chemistry, metals and fertilisers.'],
      lessons: [
        {
          id: 'xl-n5-chem-nature',
          title: 'Fuels, organic chemistry and metals',
          subtitle: 'Hydrocarbons, alcohols, electrolysis and fertilisers',
          objective: 'Describe fossil fuels and their effects, name simple hydrocarbons and alcohols, explain metal extraction via electrolysis, and name the nutrients in fertilisers.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hydrocarbon', meaning: 'A compound made of hydrogen and carbon only.' },
            { term: 'Electrolysis', meaning: 'Breaking down a compound using electricity.' },
            { term: 'Homologous series', meaning: 'A family of compounds with the same general formula and similar chemical properties.' },
          ],
          flashcards: [
            fc('What is the general formula of the alkanes?', 'CₙH₂ₙ₊₂.'),
            fc('How is aluminium extracted from its ore?', 'By electrolysis of molten aluminium oxide.'),
          ],
          pages: [
            pg('n5-chem-nature-1', 'teach', 'Fuels, hydrocarbons and metals', {
              tutorLine: 'I am Newton. Let us see how fuels and metals are used in modern life and what effects they have.',
              blocks: [
                p('Fossil fuels such as coal, oil and natural gas formed from the remains of living things over millions of years. Burning them releases **carbon dioxide**, a greenhouse gas linked to climate change. Burning coal and some oils also releases **sulfur dioxide**, which causes acid rain.'),
                p('**Hydrocarbons** contain hydrogen and carbon only. **Alkanes** are saturated, with single bonds and the general formula CₙH₂ₙ₊₂. The first four are methane (CH4), ethane (C2H6), propane (C3H8) and butane (C4H10). **Alkenes** are unsaturated, with a carbon–carbon double bond and the general formula CₙH₂ₙ. Ethene is C2H4. Alkanes and alkenes are **homologous series**. **Cracking** breaks long-chain hydrocarbons into smaller, more useful molecules.'),
                p('Ethanol is an alcohol. It can be made by fermenting glucose with yeast. Ethanoic acid is the carboxylic acid found in vinegar, and carboxylic acids react with carbonates to make a salt, water and carbon dioxide.'),
                table(['Metal', 'Reactivity', 'How it is extracted'], [
                  ['Aluminium', 'Very reactive', 'Electrolysis of molten aluminium oxide'],
                  ['Iron', 'Moderately reactive', 'Reduction with carbon'],
                  ['Gold', 'Unreactive', 'Found uncombined in the Earth’s crust'],
                ]),
                p('**Fertilisers** supply plants with the three main nutrients: nitrogen, phosphorus and potassium. The Haber process makes ammonia from nitrogen and hydrogen, and ammonia is used to make nitrogen fertilisers.'),
                key('Alkanes are saturated and alkenes are unsaturated. Reactive metals are extracted by electrolysis; unreactive metals are found native.', 'Remember'),
                tip('A common mistake is mixing up the formulas: alkanes are CₙH₂ₙ₊₂ and alkenes are CₙH₂ₙ.', 'Common mistake'),
              ],
            }),
            pg('n5-chem-nature-2', 'example', 'Worked examples', {
              blocks: [
                eg('Name the alkene with three carbon atoms and give its formula.', ['The prefix prop- means three carbon atoms.', 'The ending -ene means it is an alkene with a double bond.', 'Alkenes have the general formula CₙH₂ₙ, so with n = 3 the formula is C3H6.'], 'Propene, C3H6'),
                eg('Explain why aluminium is extracted by electrolysis rather than by heating with carbon.', ['Aluminium is very reactive, high in the reactivity series.', 'Carbon is not reactive enough to remove oxygen from aluminium oxide.', 'Electrolysis of molten aluminium oxide uses electricity to separate the aluminium from the oxygen.'], 'Aluminium is too reactive to be reduced by carbon, so electrolysis is needed.'),
                tip('For organic names, the prefix tells you the number of carbon atoms: meth- 1, eth- 2, prop- 3, but- 4.', 'Exam tip'),
              ],
            }),
            pg('n5-chem-nature-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on fuels, organic chemistry and metals.',
              questions: [
                mcq('xq-n5-chem-nature-p1', 'What is the general formula of the alkanes?', ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'], 1, 'Alkanes are saturated hydrocarbons with the general formula CₙH₂ₙ₊₂.'),
                tf('xq-n5-chem-nature-p2', 'Ethanol can be made by fermenting glucose with yeast.', true, 'Yeast ferments glucose to make ethanol and carbon dioxide.'),
                fill('xq-n5-chem-nature-p3', 'The process that uses electricity to extract reactive metals from molten compounds is [[1]].', [['electrolysis']], 'Electrolysis uses electricity to break down molten compounds such as aluminium oxide into their elements.'),
              ],
            }),
            pg('n5-chem-nature-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-chem-nature-q1', 'Which gas released by burning some fossil fuels causes acid rain?', ['Oxygen', 'Sulfur dioxide', 'Helium', 'Neon'], 1, 'Sulfur dioxide released by burning coal and some oils reacts with water in the air to form acid rain.'),
                match('xq-n5-chem-nature-q2', 'Match each compound to its formula.', ['Methane', 'Ethene', 'Ethanol'], ['C2H5OH', 'C2H4', 'CH4'], [2, 1, 0], 'Methane is CH4, ethene is C2H4 and ethanol is C2H5OH.'),
                num('xq-n5-chem-nature-q3', 'How many carbon atoms are in one molecule of propane, C3H8?', 3, 'The formula C3H8 shows three carbon atoms and eight hydrogen atoms.'),
              ],
              blocks: [key('Fossil fuels release carbon dioxide and sulfur dioxide. Alkanes are saturated and alkenes are unsaturated. Reactive metals need electrolysis, and fertilisers supply nitrogen, phosphorus and potassium.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Nature’s chemistry and chemistry in society',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-chem-nature-c1', 'Which of these is an alkene?', ['Methane', 'Ethane', 'Ethene', 'Propane'], 2, 'Ethene is an alkene, with a carbon–carbon double bond and formula C2H4.'),
          tf('xq-n5-chem-nature-c2', 'Gold is found uncombined in the Earth’s crust because it is unreactive.', true, 'Gold is unreactive, so it is found native in the Earth’s crust rather than as a compound.'),
          fill('xq-n5-chem-nature-c3', 'Fertilisers supply plants with nitrogen, phosphorus and [[1]].', [['potassium']], 'The three main fertiliser nutrients are nitrogen, phosphorus and potassium.'),
          multi('xq-n5-chem-nature-c4', 'Which two statements about cracking are correct?', ['It breaks long-chain hydrocarbons into smaller molecules', 'It uses electrolysis', 'The smaller molecules are useful as fuels and raw materials', 'It removes all the carbon from the fuel'], [0, 2], 'Cracking breaks long-chain hydrocarbons into smaller, more useful molecules such as fuels and raw materials for plastics.'),
        ],
      },
      booster: [
        mcq('xq-n5-chem-nature-b1', 'Which hydrocarbon has the formula CH4?', ['Ethene', 'Methane', 'Propane', 'Ethane'], 1, 'Methane has one carbon atom and four hydrogen atoms, CH4.'),
        tf('xq-n5-chem-nature-b2', 'Alkenes contain a carbon–carbon double bond.', true, 'Alkenes are unsaturated because they contain a carbon–carbon double bond.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-physics',
    topic: {
      id: 'n5-phys-dynamics',
      title: 'Dynamics and waves',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use speed–time graphs and equations to describe motion, apply Newton’s laws, and explain waves and light.',
      objectives: ['Apply velocity, acceleration, Newton’s laws, waves and light.'],
      lessons: [
        {
          id: 'xl-n5-phys-dynamics',
          title: 'Motion, forces and waves',
          subtitle: 'Acceleration, Newton’s laws, waves and light',
          objective: 'Use motion equations and graphs, apply Newton’s laws, and use the wave equation to describe waves and light.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Acceleration', meaning: 'The change in velocity each second, measured in metres per second squared (m/s²).' },
            { term: 'Frequency', meaning: 'The number of waves that pass a point each second, measured in hertz (Hz).' },
            { term: 'Refraction', meaning: 'The bending of a wave when it changes speed on entering a new material.' },
          ],
          flashcards: [
            fc('What does the gradient of a speed–time graph show?', 'Acceleration.'),
            fc('What does the area under a speed–time graph show?', 'The distance travelled.'),
          ],
          pages: [
            pg('n5-phys-dynamics-1', 'teach', 'Motion, forces and waves', {
              tutorLine: 'I am Volt. Let us look at how things move, why they speed up, and how waves travel.',
              blocks: [
                p('**Speed** is distance ÷ time. **Acceleration** is the change in velocity ÷ time: a = (v − u) ÷ t. On a speed–time graph, the **gradient** gives the acceleration and the **area under the line** gives the distance travelled.'),
                table(['Newton’s law', 'What it says'], [
                  ['First', 'An object stays at rest or moves at constant velocity unless a resultant force acts on it'],
                  ['Second', 'Resultant force = mass × acceleration (F = ma)'],
                  ['Third', 'Every action has an equal and opposite reaction'],
                ]),
                p('Weight is the force of gravity on a mass: W = mg, where g is about 9.8 N/kg on Earth. A car going round a bend at constant speed is still accelerating, because its direction is changing.'),
                p('In a **transverse wave**, vibrations are perpendicular to the wave direction, as in light and water waves. In a **longitudinal wave**, vibrations are parallel to the wave direction, as in sound. The wave equation is v = fλ, where v is speed, f is frequency in hertz and λ is wavelength.'),
                p('Light reflects so that the angle of incidence equals the angle of reflection. It **refracts** when it changes speed at a boundary, bending towards the normal when entering a denser material. A prism disperses white light into the visible spectrum because each colour refracts by a different amount.'),
                key('Only transverse waves such as light can travel through a vacuum. Sound needs a material to travel through.', 'Remember'),
                tip('A common mistake is saying constant speed means no acceleration. Round a bend, the direction changes, so velocity changes and the object accelerates.', 'Common mistake'),
              ],
            }),
            pg('n5-phys-dynamics-2', 'example', 'Worked examples', {
              blocks: [
                eg('A car speeds up from 0 m/s to 20 m/s in 4 s. Find its acceleration.', ['Use a = (v − u) ÷ t.', 'a = (20 − 0) ÷ 4.', 'a = 5 m/s².'], '5 m/s²'),
                eg('A wave has a frequency of 50 Hz and a wavelength of 0.2 m. Find its speed.', ['Use v = fλ.', 'v = 50 × 0.2.', 'v = 10 m/s.'], '10 m/s'),
                tip('Always write the equation, substitute the values and then give the unit.', 'Exam tip'),
              ],
            }),
            pg('n5-phys-dynamics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on motion and waves.',
              questions: [
                mcq('xq-n5-phys-dynamics-p1', 'What does the gradient of a speed–time graph show?', ['Distance', 'Acceleration', 'Mass', 'Force'], 1, 'The gradient of a speed–time graph is the change in speed divided by the time, which is acceleration.'),
                num('xq-n5-phys-dynamics-p2', 'A 2 kg object accelerates at 3 m/s². What resultant force acts on it?', 6, 'Use F = ma, so F = 2 × 3 = 6 N.', { unit: 'N' }),
                tf('xq-n5-phys-dynamics-p3', 'Sound waves are longitudinal waves.', true, 'In sound waves the air particles vibrate parallel to the direction the wave travels, so sound is longitudinal.'),
              ],
            }),
            pg('n5-phys-dynamics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-phys-dynamics-q1', 'Which quantity is given by the area under a speed–time graph?', ['Acceleration', 'Force', 'Distance travelled', 'Mass'], 2, 'Area under a speed–time graph equals speed × time, which is the distance travelled.'),
                match('xq-n5-phys-dynamics-q2', 'Match each term to its meaning.', ['Transverse wave', 'Longitudinal wave', 'Refraction'], ['Bending of light as it changes speed at a boundary', 'Vibrations are parallel to the wave direction', 'Vibrations are perpendicular to the wave direction'], [2, 1, 0], 'Transverse vibrations are perpendicular to the wave direction, longitudinal vibrations are parallel, and refraction is bending at a boundary.'),
                fill('xq-n5-phys-dynamics-q3', 'The wave equation is speed = frequency × [[1]].', [['wavelength']], 'The wave equation is v = fλ: speed equals frequency multiplied by wavelength.'),
              ],
              blocks: [key('Acceleration is the gradient of a speed–time graph and distance is the area under it. F = ma. Waves obey v = fλ, and light refracts and disperses when its speed changes.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Dynamics and waves',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-phys-dynamics-c1', 'According to Newton’s second law, which equation is correct?', ['F = ma', 'F = m ÷ a', 'a = Fm', 'F = m + a'], 0, 'Newton’s second law says resultant force equals mass multiplied by acceleration: F = ma.'),
          num('xq-n5-phys-dynamics-c2', 'A wave has a frequency of 4 Hz and a wavelength of 3 m. What is its speed in m/s?', 12, 'Use v = fλ = 4 × 3 = 12 m/s.', { unit: 'm/s' }),
          tf('xq-n5-phys-dynamics-c3', 'An object can move at constant speed in a circle without accelerating.', false, 'The direction of motion is changing, so the velocity is changing, which means the object is accelerating.'),
          order('xq-n5-phys-dynamics-c4', 'Put the steps of light passing through a prism in order.', ['Different colours refract by different amounts', 'White light enters the prism', 'The colours spread out on the screen', 'Light slows and bends at the first surface'], [1, 3, 0, 2], 'White light enters, slows and bends at the surface, different colours refract by different amounts, and the colours spread out on the screen.'),
        ],
      },
      booster: [
        mcq('xq-n5-phys-dynamics-b1', 'Which wave can travel through a vacuum?', ['Sound', 'Water wave', 'Light', 'A wave on a string'], 2, 'Light is an electromagnetic wave, so it can travel through a vacuum. Sound needs a material to travel through.'),
        fill('xq-n5-phys-dynamics-b2', 'Acceleration = change in velocity ÷ [[1]].', [['time']], 'Acceleration is the change in velocity divided by the time taken.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-physics',
    topic: {
      id: 'n5-phys-electricity',
      title: 'Electricity, radiation and space',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use Ohm’s law in circuits, compare alpha, beta and gamma radiation and half-life, and describe the Solar System and satellites.',
      objectives: ['Explain electric circuits, nuclear radiation and space physics.'],
      lessons: [
        {
          id: 'xl-n5-phys-electricity',
          title: 'Circuits, radiation and space',
          subtitle: 'Ohm’s law, half-life and the Solar System',
          objective: 'Calculate using V = IR and P = VI, compare alpha, beta and gamma radiation, and describe orbits and satellites.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Current', meaning: 'The rate of flow of electric charge, measured in amperes (A).' },
            { term: 'Half-life', meaning: 'The time taken for half the nuclei in a radioactive sample to decay.' },
            { term: 'Satellite', meaning: 'An object that orbits a planet, such as the Moon or a communication satellite.' },
          ],
          flashcards: [
            fc('What is the same at every point in a series circuit?', 'The current.'),
            fc('Which type of nuclear radiation is stopped by a sheet of paper?', 'Alpha radiation.'),
          ],
          pages: [
            pg('n5-phys-electricity-1', 'teach', 'Circuits, radiation and space', {
              tutorLine: 'I am Volt. Let us look at electric circuits, radioactive atoms and the Solar System.',
              blocks: [
                p('**Current** (I, in amperes) is the flow of electric charge. **Voltage** (V, in volts) is the energy carried per unit of charge. **Resistance** (R, in ohms, Ω) opposes the current. **Ohm’s law** is V = IR. Electric power is P = VI.'),
                ul(['Series circuit: the same current flows everywhere, voltages add and total resistance increases.', 'Parallel circuit: the voltage is the same across each branch, current splits and total resistance decreases.', 'A filament lamp’s resistance rises as it heats up.']),
                table(['Radiation', 'What it is', 'Stopped by', 'Ionising power'], [
                  ['Alpha', 'Helium nucleus (2 protons, 2 neutrons)', 'A sheet of paper', 'Strongest'],
                  ['Beta', 'Fast-moving electron', 'A few millimetres of aluminium', 'Moderate'],
                  ['Gamma', 'Electromagnetic wave', 'Thick lead or concrete', 'Weakest'],
                ]),
                p('**Half-life** is the time for half of the nuclei in a sample to decay. It does not change with temperature or pressure. Radioactive isotopes are used in medicine as tracers and in archaeology for dating. The **Solar System** has eight planets orbiting the Sun. Gravity keeps the planets and satellites in orbit. Artificial satellites are used for communication, weather forecasting and navigation. A spacecraft heats up on re-entry because it compresses and rubs against the air.'),
                key('Current is not used up in a circuit. In series, the current is the same at every point.', 'Remember'),
                tip('A common mistake is thinking alpha, beta and gamma are equally dangerous. Alpha is stopped by skin or paper, so it is most harmful only if taken inside the body.', 'Common mistake'),
              ],
            }),
            pg('n5-phys-electricity-2', 'example', 'Worked examples', {
              blocks: [
                eg('A 6 V battery is connected across a 3 Ω resistor. Find the current.', ['Use V = IR.', 'Rearrange: I = V ÷ R.', 'I = 6 ÷ 3 = 2 A.'], '2 A'),
                eg('A 40 g sample has a half-life of 5 years. How much remains after 15 years?', ['15 years is 15 ÷ 5 = 3 half-lives.', 'After one half-life: 40 ÷ 2 = 20 g.', 'After two: 10 g. After three: 5 g.'], '5 g'),
                tip('For half-life questions, count the number of half-lives first, then halve that many times.', 'Exam tip'),
              ],
            }),
            pg('n5-phys-electricity-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on circuits and radiation.',
              questions: [
                mcq('xq-n5-phys-electricity-p1', 'Which radiation is stopped by a sheet of paper?', ['Alpha', 'Beta', 'Gamma', 'X-rays'], 0, 'Alpha radiation is stopped by a sheet of paper because alpha particles are large and strongly ionising.'),
                num('xq-n5-phys-electricity-p2', 'A resistor of 4 Ω carries a current of 2 A. What voltage is across it? Use V = IR.', 8, 'V = IR = 2 × 4 = 8 V.', { unit: 'V' }),
                tf('xq-n5-phys-electricity-p3', 'Adding resistors in parallel decreases the total resistance.', true, 'In parallel there are extra paths for the current, so the total resistance is lower than the smallest single resistor.'),
              ],
            }),
            pg('n5-phys-electricity-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-phys-electricity-q1', 'Which particles are emitted in beta radiation?', ['Helium nuclei', 'Fast-moving electrons', 'Neutrons', 'Protons'], 1, 'Beta radiation is made of fast-moving electrons released when a neutron changes into a proton in the nucleus.'),
                match('xq-n5-phys-electricity-q2', 'Match each radiation to what stops it.', ['Alpha', 'Beta', 'Gamma'], ['Stopped by thick lead', 'Stopped by a sheet of paper', 'Stopped by a few millimetres of aluminium'], [1, 2, 0], 'Alpha is stopped by paper, beta by a few millimetres of aluminium and gamma by thick lead.'),
                fill('xq-n5-phys-electricity-q3', 'The time taken for half the nuclei in a sample to decay is called its [[1]].', [['half-life', 'half life']], 'Half-life is the time for half of the radioactive nuclei in a sample to decay.'),
              ],
              blocks: [key('V = IR and P = VI describe circuits. Alpha, beta and gamma differ in ionising power and what stops them. Half-life is constant, and gravity keeps planets and satellites in orbit.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Electricity, radiation and space',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-phys-electricity-c1', 'In a series circuit, which quantity is the same at every point?', ['Voltage', 'Resistance', 'Current', 'Power'], 2, 'In a series circuit there is only one path, so the current is the same at every point.'),
          num('xq-n5-phys-electricity-c2', 'A lamp has power 12 W when the voltage across it is 6 V. What current flows? Use P = VI.', 2, 'Rearrange P = VI to I = P ÷ V = 12 ÷ 6 = 2 A.', { unit: 'A' }),
          tf('xq-n5-phys-electricity-c3', 'Gravity keeps the planets in orbit around the Sun.', true, 'The Sun’s gravity pulls the planets towards it and keeps them in orbit.'),
          multi('xq-n5-phys-electricity-c4', 'Which two are uses of artificial satellites?', ['Weather forecasting', 'Making gravity', 'Communication signals', 'Removing carbon dioxide from the air'], [0, 2], 'Satellites are used for weather forecasting and communication signals, as well as navigation and Earth observation.'),
        ],
      },
      booster: [
        mcq('xq-n5-phys-electricity-b1', 'Which type of radiation is the most ionising?', ['Alpha', 'Beta', 'Gamma', 'All the same'], 0, 'Alpha radiation is the most strongly ionising, which is why it is dangerous inside the body but stopped by paper.'),
        fill('xq-n5-phys-electricity-b2', 'Ohm’s law states that voltage = current × [[1]].', [['resistance']], 'Ohm’s law is V = IR: voltage equals current multiplied by resistance.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-english',
    topic: {
      id: 'n5-eng-reading',
      title: 'Reading and textual analysis',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn to explain how writers use language, structure and theme, and how to compare texts using evidence.',
      objectives: [
        'Analyse language, structure and theme in literary and non-fiction texts.',
        'Compare texts and evaluate the writer’s craft.',
      ],
      lessons: [
        {
          id: 'xl-n5-eng-reading',
          title: 'Analysing language, structure and theme',
          subtitle: 'Techniques, effects and comparison',
          objective: 'Identify techniques and explain their effect on the reader, link analysis to theme, and compare two texts with evidence.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Theme', meaning: 'A main idea or message that runs through a text.' },
            { term: 'Connotation', meaning: 'The feelings and ideas a word suggests beyond its dictionary meaning.' },
            { term: 'Structure', meaning: 'How a text is organised, from its opening to its ending.' },
          ],
          flashcards: [
            fc('What four steps make a strong analysis point?', 'Quote, technique, effect, link to theme.'),
            fc('What is a simile?', 'A comparison that uses like or as.'),
          ],
          pages: [
            pg('n5-eng-reading-1', 'teach', 'Reading between the lines', {
              tutorLine: 'I am Lex. Good analysis explains how a writer makes you think and feel by the words they choose.',
              blocks: [
                p('In National 5 English, reading analysis asks you to explain how a writer uses **language** and **structure** to create effects and develop **themes**. Always connect your point to the writer’s purpose and audience.'),
                table(['Technique', 'What to look for'], [
                  ['Simile', 'A comparison that uses like or as'],
                  ['Metaphor', 'A direct comparison, saying one thing is another'],
                  ['Personification', 'Giving a non-human thing human qualities'],
                  ['Repetition', 'A word or phrase repeated for emphasis'],
                  ['Short sentence', 'Creates tension, impact or a change of pace'],
                ]),
                key('Strong analysis follows a pattern: quote → technique → effect → link to theme. Choose a short, precise quotation.', 'Remember'),
                p('**Structure** means how the text is built: its opening, turning point and ending, as well as shifts in time, place or perspective. When you compare texts, compare purpose, audience, language and structure, and use connectives such as whereas, similarly and in contrast.'),
                tip('A common mistake is naming a technique without explaining its effect. Naming a metaphor alone earns few marks; you must say what picture or feeling it creates.', 'Common mistake'),
              ],
            }),
            pg('n5-eng-reading-2', 'example', 'Worked examples', {
              blocks: [
                eg('Analyse “The wind clawed at the shutters.”', ['Quote: “clawed at the shutters”.', 'Technique: personification. The wind is given claws.', 'Effect: “clawed” suggests a violent, animal-like force, which makes the storm feel threatening.', 'Link to theme: it builds tension and links to the theme of survival in a harsh place.'], 'Personification makes the wind seem like a dangerous animal, creating tension and linking to survival.'),
                eg('Compare two opening sentences: one short and one long.', ['Sentence A is a short sentence: “Silence.”', 'Its effect is instant impact and tension.', 'Sentence B is a long, descriptive sentence that builds a calm, detailed setting.', 'Where sentence A creates shock, sentence B slows the reader down. In contrast to B, A tells the reader that something is about to happen.'], 'The short opening creates tension, whereas the long opening builds a calm, detailed atmosphere.'),
                tip('Use only the best one or two quotations. A short, well-explained quotation is stronger than a long one with no analysis.', 'Exam tip'),
              ],
            }),
            pg('n5-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on language and analysis.',
              questions: [
                mcq('xq-n5-eng-reading-p1', 'Which technique is used in “the old house groaned like a tired animal”?', ['Simile', 'Onomatopoeia', 'Rhetorical question', 'Alliteration'], 0, 'The comparison uses the word “like”, so it is a simile. It suggests the house is old and weary.'),
                match('xq-n5-eng-reading-p2', 'Match each technique to its meaning.', ['Metaphor', 'Personification', 'Repetition'], ['A human quality is given to something non-human', 'A word or phrase is repeated for emphasis', 'Something is described as if it were something else without using like or as'], [2, 0, 1], 'A metaphor compares something directly without like or as. Personification gives human qualities to non-human things. Repetition emphasises a word or phrase.'),
                tf('xq-n5-eng-reading-p3', 'Quoting a technique without explaining its effect is usually enough for full marks.', false, 'Marks depend on explaining the effect of the technique and linking it to the question, not just naming it.'),
              ],
            }),
            pg('n5-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-eng-reading-q1', 'Why might a writer use a very short sentence in a tense scene?', ['To slow the pace and add detail', 'To create impact and tension', 'To explain the setting fully', 'To make the text longer'], 1, 'A short sentence speeds up the pace and creates impact or tension in a tense scene.'),
                fill('xq-n5-eng-reading-q2', 'The main idea or message that runs through a text is called its [[1]].', [['theme', 'themes']], 'A theme is a central idea or message explored in a text.'),
                multi('xq-n5-eng-reading-q3', 'Which two are good points to compare between two texts?', ['The purpose and audience', 'The font used in the classroom display', 'How language and structure create effects', 'The number of pages in the book'], [0, 2], 'Comparing purpose, audience, language and structure shows understanding of how writers make meaning.'),
              ],
              blocks: [key('Analyse with quote, technique, effect and link to theme. Compare texts by purpose, audience, language and structure, using evidence every time.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and textual analysis',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-eng-reading-c1', 'What does connotation mean?', ['The dictionary meaning of a word', 'The feelings and ideas a word suggests', 'The number of syllables in a word', 'The order of words in a sentence'], 1, 'Connotation is the set of feelings and ideas that a word suggests, beyond its literal meaning.'),
          match('xq-n5-eng-reading-c2', 'Match each term to its meaning.', ['Rhetorical question', 'Short sentence', 'Turning point'], ['A moment where the direction of the text changes', 'A question asked for effect rather than an answer', 'A brief sentence used for impact or tension'], [1, 2, 0], 'A rhetorical question is asked for effect, a short sentence creates impact or tension, and a turning point is where the text changes direction.'),
          tf('xq-n5-eng-reading-c3', 'A comparison paragraph should use connectives such as “whereas” and “similarly”.', true, 'Comparative connectives such as “whereas”, “similarly” and “in contrast” make comparisons clear.'),
          fill('xq-n5-eng-reading-c4', 'The pattern for a strong analysis point is: quote, technique, [[1]], link to theme.', [['effect']], 'After naming the technique you must explain its effect on the reader.'),
        ],
      },
      booster: [
        mcq('xq-n5-eng-reading-b1', 'Which is the best example of personification?', ['The stars sparkled like diamonds', 'The sea whispered to the shore', 'The sun is a star', 'The rain fell heavily'], 1, '“The sea whispered” gives the sea a human action, so it is personification.'),
        tf('xq-n5-eng-reading-b2', 'Evidence from the text should support every point in an analysis.', true, 'Points about a text should be backed with quotations or details from the text.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-english',
    topic: {
      id: 'n5-eng-writing',
      title: 'Writing and portfolio',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write creative and discursive pieces, structure them for effect, and proofread technical accuracy for the portfolio.',
      objectives: ['Write creatively and discursively with technical accuracy.'],
      lessons: [
        {
          id: 'xl-n5-eng-writing',
          title: 'Creative and discursive writing',
          subtitle: 'Planning, structure and technical accuracy',
          objective: 'Plan and write engaging creative and discursive pieces, and proofread spelling, punctuation and grammar accurately.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Discursive', meaning: 'Writing that explores a topic by looking at different sides and viewpoints.' },
            { term: 'Register', meaning: 'The style of language chosen to suit the audience and purpose.' },
            { term: 'Technical accuracy', meaning: 'Correct spelling, punctuation and grammar.' },
          ],
          flashcards: [
            fc('What is the purpose of discursive writing?', 'To explore a topic from different sides.'),
            fc('Which apostrophe rule covers “the dog’s bone”?', 'Possession: the bone belongs to the dog.'),
          ],
          pages: [
            pg('n5-eng-writing-1', 'teach', 'Writing for purpose and effect', {
              tutorLine: 'I am Lex. Good writing starts with a clear purpose and audience, then uses structure and language to make it work.',
              blocks: [
                p('The National 5 portfolio has two pieces, broadly **creative** and **discursive**. Creative writing entertains and engages through plot, character, setting and **sensory detail**. Discursive writing explores a topic by presenting and weighing different viewpoints.'),
                p('**Structure** matters in both: a strong opening, paragraphs organised by idea with clear topic sentences, varied sentence length, linking words and a conclusion that satisfies the purpose. Creative writing uses “show, don’t tell”. Discursive writing uses examples, evidence and a fair look at other views.'),
                table(['Skill', 'What to check'], [
                  ['Spelling', 'Homophones such as their, there and they’re'],
                  ['Apostrophes', 'Possession (the dog’s bone) and contractions (don’t)'],
                  ['Punctuation', 'Full stops, commas, question marks and speech marks'],
                  ['Paragraphs', 'New paragraph for a new idea, speaker or place'],
                ]),
                key('Proofreading is part of writing. Leave time at the end to check tenses, apostrophes and punctuation.', 'Remember'),
                tip('A common mistake in a discursive essay is giving only one side. Weigh the different viewpoints before you reach a conclusion.', 'Common mistake'),
              ],
            }),
            pg('n5-eng-writing-2', 'example', 'Worked examples', {
              blocks: [
                eg('Write an engaging opening for a piece about a storm.', ['Start in the middle of the action instead of explaining background.', 'Add a sensory detail: the sound, smell or feel of the storm.', 'Use a short sentence to hint at danger.'], 'Example: “The latch rattled once, then gave way. Salt spray hit my face and the dark rushed in.”'),
                eg('Improve this sentence: “The beach was busy.”', ['Show, don’t tell: describe what you could see and hear.', 'Vary sentence length for effect.', 'Add a rhetorical question to bring the reader in.'], 'Example: “Deckchairs jostled shoulder to shoulder. Children shouted, gulls screamed, and the ice-cream van sang its tune. Could anywhere be busier?”'),
                tip('Read your writing aloud to catch missing full stops, repeated words and sentences that run on.', 'Exam tip'),
              ],
            }),
            pg('n5-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on purpose, structure and accuracy.',
              questions: [
                mcq('xq-n5-eng-writing-p1', 'What does a discursive essay aim to do?', ['Tell a fictional story', 'Explore different sides of a topic', 'Provide instructions', 'Describe only one opinion'], 1, 'Discursive writing explores a topic by looking at more than one side and weighing viewpoints.'),
                tf('xq-n5-eng-writing-p2', 'The sentence “They showed their work” uses “their” correctly.', true, '“Their” shows possession: the work belongs to them, so it is correct.'),
                fill('xq-n5-eng-writing-p3', 'A group of sentences about one idea in a piece of writing is called a [[1]].', [['paragraph']], 'A paragraph groups sentences about one main idea.'),
              ],
            }),
            pg('n5-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-eng-writing-q1', 'Which sentence uses an apostrophe correctly?', ['The dogs bones were buried.', 'The dog’s bone was buried.', 'The dogs’ were barking.', 'The dog’s bones was buried.'], 1, '“The dog’s bone” uses an apostrophe to show that the bone belongs to one dog.'),
                fill('xq-n5-eng-writing-q2', 'Choosing language that suits the reader and purpose is called using the right [[1]].', [['register', 'tone']], 'Register is the style of language chosen to suit the audience and purpose, such as formal for a letter to a council.'),
                tf('xq-n5-eng-writing-q3', '“I will finish it,” said Ben uses speech marks correctly.', true, 'The spoken words are inside speech marks, with the comma inside them before the reporting clause.'),
              ],
              blocks: [key('Plan for purpose and audience. Creative writing shows rather than tells; discursive writing weighs different viewpoints. Always proofread for spelling, punctuation, apostrophes and paragraphs.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing and portfolio',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-eng-writing-c1', 'Why is a strong opening sentence important?', ['It proves the word count', 'It tells the reader the font', 'It engages the reader and sets the scene or topic', 'It replaces the need to proofread'], 2, 'A strong opening grabs attention and sets up the scene, topic or voice.'),
          match('xq-n5-eng-writing-c2', 'Match each term to its meaning.', ['Metaphor', 'Sensory detail', 'Discursive writing'], ['Writing that explores a topic from more than one side', 'A comparison that does not use like or as', 'Language that appeals to the five senses'], [1, 2, 0], 'A metaphor compares without like or as, sensory detail appeals to the senses, and discursive writing explores different sides.'),
          tf('xq-n5-eng-writing-c3', 'Proofreading includes checking punctuation and spelling.', true, 'Proofreading means checking spelling, punctuation, grammar and paragraphing before finishing.'),
          fill('xq-n5-eng-writing-c4', 'An apostrophe can show possession or a [[1]].', [['contraction']], 'As well as possession, an apostrophe can mark a contraction, such as don’t for do not.'),
        ],
      },
      booster: [
        mcq('xq-n5-eng-writing-b1', 'Which is the best example of “show, don’t tell”?', ['She was sad.', 'Her shoulders dropped and her voice wobbled.', 'She felt sad about it.', 'Sadness is bad.'], 1, '“Her shoulders dropped and her voice wobbled” shows the feeling through actions and senses instead of naming it.'),
        tf('xq-n5-eng-writing-b2', 'A new paragraph should start when a different character begins speaking.', true, 'Each new speaker starts a new paragraph so the reader can follow the dialogue.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-computing',
    topic: {
      id: 'n5-cs-software',
      title: 'Software design and development',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan, write, test and evaluate programs using data types, selection, loops and different types of test data.',
      objectives: [
        'Design, implement and test programs using data types and constructs.',
        'Explain how programs work and evaluate solutions.',
      ],
      lessons: [
        {
          id: 'xl-n5-cs-software',
          title: 'Designing, writing and testing programs',
          subtitle: 'Data types, control structures and test data',
          objective: 'Choose suitable data types, use sequence, selection and iteration, and test a program with normal, boundary and erroneous data.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Variable', meaning: 'A named store that holds a value which can change while the program runs.' },
            { term: 'Iteration', meaning: 'Repeating a section of code, using a loop.' },
            { term: 'Debugging', meaning: 'Finding and fixing errors in a program.' },
          ],
          flashcards: [
            fc('Which data type stores only true or false?', 'Boolean.'),
            fc('What is a logic error?', 'The program runs but gives the wrong answer.'),
          ],
          pages: [
            pg('n5-cs-software-1', 'teach', 'How programs are built', {
              tutorLine: 'I am Byte. Every program turns inputs into outputs. Let us see how to plan, write and test one.',
              blocks: [
                p('A program turns a problem into **input → process → output**. Plan it first with **pseudocode** or a flowchart. The three control structures are **sequence** (steps in order), **selection** (making a choice) and **iteration** (repeating steps).'),
                table(['Data type', 'Stores', 'Example'], [
                  ['Integer', 'Whole numbers', '42'],
                  ['Real', 'Decimal numbers', '3.5'],
                  ['Character', 'One character', '“A”'],
                  ['String', 'Text', '“hello”'],
                  ['Boolean', 'True or false', 'true'],
                ]),
                p('**Selection** uses if/else or case to choose between paths. **Iteration** repeats code: a counted loop repeats a fixed number of times, while a conditional loop repeats until a condition changes. A **variable** stores one value, and an **array** stores a list of values under one name.'),
                p('**Testing** uses three kinds of data: normal data (typical, valid), boundary data (at the edge of the valid range) and erroneous data (invalid, which should be rejected). There are three kinds of error. A **syntax error** breaks the rules of the language, so the program will not run. A **logic error** lets the program run but gives the wrong answer. A **runtime error** makes the program crash while running, such as dividing by zero. **Evaluation** judges fitness for purpose, readability and efficiency.'),
                key('Plan first, then write, then test. Use normal, boundary and erroneous test data to find different faults.', 'Remember'),
                tip('A common mistake is thinking a logic error stops the program. The program runs, but the result is wrong.', 'Common mistake'),
              ],
            }),
            pg('n5-cs-software-2', 'example', 'Worked examples', {
              blocks: [
                eg('Design a program that finds the average of three numbers.', ['INPUT a, b, c (real numbers).', 'SET total = a + b + c.', 'SET average = total ÷ 3.', 'OUTPUT average.'], 'Pseudocode: INPUT a, b, c → total = a + b + c → average = total ÷ 3 → OUTPUT average'),
                eg('Dry run a counted loop that outputs each number from 1 to 3.', ['First pass: i = 1, output 1.', 'Second pass: i = 2, output 2.', 'Third pass: i = 3, output 3.', 'The loop ends after three passes.'], 'The output is 1, 2, 3.'),
                tip('A dry run is a trace table you fill in by hand to check a loop or condition.', 'Exam tip'),
              ],
            }),
            pg('n5-cs-software-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on data types and errors.',
              questions: [
                mcq('xq-n5-cs-software-p1', 'Which data type stores only True or False?', ['Integer', 'String', 'Boolean', 'Real'], 2, 'A Boolean variable stores only one of two values: true or false.'),
                tf('xq-n5-cs-software-p2', 'A logic error stops the program from running at all.', false, 'A logic error lets the program run, but the output is wrong. It is a syntax error that stops the program running.'),
                fill('xq-n5-cs-software-p3', 'Repeating a section of code is called [[1]].', [['iteration', 'a loop', 'looping', 'repetition', 'an iteration']], 'Iteration means repeating a section of code, usually with a loop.'),
              ],
            }),
            pg('n5-cs-software-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-cs-software-q1', 'Which type of test data sits exactly at the edge of a valid range?', ['Normal', 'Boundary', 'Erroneous', 'Random'], 1, 'Boundary data sits exactly at the edge of the valid range and helps find off-by-one errors.'),
                order('xq-n5-cs-software-q2', 'Put the stages of program development in order.', ['Write the code', 'Analyse the problem', 'Test and evaluate', 'Design the algorithm'], [1, 3, 0, 2], 'First analyse the problem, then design the algorithm, then write the code, and finally test and evaluate it.'),
                fill('xq-n5-cs-software-q3', 'A mistake where the program runs but gives an incorrect answer is a [[1]] error.', [['logic', 'logical']], 'A logic error runs but produces the wrong output.'),
              ],
              blocks: [key('Plan with pseudocode, choose suitable data types, and use sequence, selection and iteration. Normal, boundary and erroneous data help you find syntax, logic and runtime errors.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Software design and development',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-cs-software-c1', 'Which control structure repeats code?', ['Sequence', 'Selection', 'Iteration', 'Assignment'], 2, 'Iteration repeats a section of code using a loop.'),
          tf('xq-n5-cs-software-c2', 'Testing with boundary data helps find off-by-one errors.', true, 'Boundary data sits at the edge of the valid range, where off-by-one errors usually appear.'),
          match('xq-n5-cs-software-c3', 'Match each error type to its description.', ['Syntax error', 'Logic error', 'Runtime error'], ['Program runs but produces the wrong result', 'Program crashes while running', 'Program fails to run because language rules are broken'], [2, 0, 1], 'A syntax error stops the program running, a logic error gives a wrong answer, and a runtime error crashes the program while it runs.'),
          fill('xq-n5-cs-software-c4', 'An [[1]] stores a list of values under one name.', [['array', 'list']], 'An array stores several values under one variable name.'),
        ],
      },
      booster: [
        mcq('xq-n5-cs-software-b1', 'What is pseudocode?', ['A programming language used by browsers', 'A plain-language plan for an algorithm', 'A type of error', 'A test data table'], 1, 'Pseudocode is a plain-language plan that describes the steps of an algorithm before coding.'),
        tf('xq-n5-cs-software-b2', 'An integer variable can store the value 3.5.', false, 'Integer variables store whole numbers only. A decimal like 3.5 needs a real variable.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-computing',
    topic: {
      id: 'n5-cs-systems',
      title: 'Computer systems',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Represent numbers and text in binary, describe computer structure and performance, and explain local and wide area networks.',
      objectives: ['Describe data representation, computer structure and networking.'],
      lessons: [
        {
          id: 'xl-n5-cs-systems',
          title: 'Data, computer structure and networks',
          subtitle: 'Binary, CPU, memory and networking',
          objective: 'Convert between denary and binary, explain how text, images and sound are stored, describe computer structure and network hardware.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Binary', meaning: 'A number system that uses only the digits 0 and 1.' },
            { term: 'Processor', meaning: 'The CPU, which carries out instructions in the fetch–execute cycle.' },
            { term: 'Protocol', meaning: 'A set of rules that lets devices communicate over a network.' },
          ],
          flashcards: [
            fc('How many bits are in one byte?', 'Eight bits.'),
            fc('What is the difference between RAM and ROM?', 'RAM is volatile and holds running programs; ROM is non-volatile and keeps its contents.'),
          ],
          pages: [
            pg('n5-cs-systems-1', 'teach', 'Binary, hardware and networks', {
              tutorLine: 'I am Byte. Computers store everything as 0s and 1s. Let us see how data, hardware and networks fit together.',
              blocks: [
                p('Computers store data in **binary**, using only 0 and 1. To convert denary to binary, use place values. For 8 bits they are 128, 64, 32, 16, 8, 4, 2 and 1. For example, 13 = 8 + 4 + 1, so 13 in 8-bit binary is 00001101.'),
                table(['Unit', 'Size'], [
                  ['Nibble', '4 bits'],
                  ['Byte', '8 bits'],
                  ['Kilobyte (KB)', '1024 bytes'],
                  ['Megabyte (MB)', '1024 KB'],
                  ['Gigabyte (GB)', '1024 MB'],
                ]),
                p('Text is stored with character codes. **ASCII** uses 7 bits per character; **Unicode** uses more bits so it can represent almost every language and symbol. Images are stored as **pixels**; higher resolution and greater colour depth mean larger files. Sound is stored as samples taken at regular intervals.'),
                p('The **CPU** carries out instructions in the **fetch–execute cycle**: fetch, decode, execute. It contains the arithmetic logic unit (ALU), the control unit and registers. **RAM** is volatile working memory that holds running programs. **ROM** is non-volatile and keeps its contents. Backing storage keeps data permanently. Performance depends on clock speed, number of cores and cache size.'),
                p('A **LAN** covers a small area such as a school; a **WAN** covers a large area such as the internet. A **router** joins networks together, a **switch** connects devices inside a LAN, and a network interface card (NIC) connects a device to a network. **Protocols** are rules for communication, such as TCP/IP. IP addresses identify devices. Networks can be client–server or peer-to-peer. Basic security includes strong passwords, encryption, firewalls and anti-malware software.'),
                key('RAM is volatile and loses its data when the power goes off. ROM is non-volatile and keeps its data.', 'Remember'),
                tip('A common mistake is mixing up bits and bytes. Eight bits make one byte, so divide bits by 8 to get bytes.', 'Common mistake'),
              ],
            }),
            pg('n5-cs-systems-2', 'example', 'Worked examples', {
              blocks: [
                eg('Convert 13 to 8-bit binary.', ['Place values: 128, 64, 32, 16, 8, 4, 2, 1.', '13 = 8 + 4 + 1.', 'Put a 1 in the 8, 4 and 1 columns and 0 in the rest.'], '00001101'),
                eg('An image is 100 × 100 pixels with a colour depth of 8 bits per pixel. Find its size in bytes.', ['Number of pixels = 100 × 100 = 10 000.', 'Size in bits = 10 000 × 8 = 80 000 bits.', 'Divide by 8 to change bits to bytes: 80 000 ÷ 8 = 10 000 bytes.'], '10 000 bytes'),
                tip('Learn the place values 128, 64, 32, 16, 8, 4, 2, 1. They make binary conversion quick.', 'Exam tip'),
              ],
            }),
            pg('n5-cs-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on binary and computer systems.',
              questions: [
                mcq('xq-n5-cs-systems-p1', 'What is the denary number 13 in binary?', ['00001011', '00001101', '00010110', '00001110'], 1, '13 = 8 + 4 + 1, so the 8, 4 and 1 columns are 1: 00001101.'),
                tf('xq-n5-cs-systems-p2', 'RAM is volatile, so it loses its contents when the computer is switched off.', true, 'RAM is volatile working memory, so its contents are lost when the power is removed.'),
                fill('xq-n5-cs-systems-p3', 'Rules that let computers exchange data over a network are called [[1]].', [['protocols', 'protocol']], 'Protocols are agreed rules for communication, such as TCP/IP.'),
              ],
            }),
            pg('n5-cs-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-cs-systems-q1', 'Which character coding system uses more bits to cover almost all of the world’s languages?', ['ASCII', 'Unicode', 'Binary', 'Denary'], 1, 'Unicode uses more bits than ASCII, so it can represent almost every language and many symbols.'),
                match('xq-n5-cs-systems-q2', 'Match each component to its job.', ['CPU', 'RAM', 'Router'], ['Volatile temporary memory for running programs', 'Sends data between networks and to the internet', 'Carries out instructions in the fetch–execute cycle'], [2, 0, 1], 'The CPU carries out instructions, RAM holds running programs temporarily, and a router joins networks together.'),
                num('xq-n5-cs-systems-q3', 'What is the binary number 1010 in denary?', 10, '1010 = 8 + 2 = 10 in denary.'),
              ],
              blocks: [key('Binary uses 0 and 1. Text, images and sound are stored as binary data. The CPU runs the fetch–execute cycle with RAM and ROM, and networks use hardware and protocols to communicate.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Computer systems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-cs-systems-c1', 'Which memory is non-volatile and keeps its data when the power is off?', ['RAM', 'ROM', 'CPU registers', 'Cache'], 1, 'ROM is non-volatile, so it keeps its data when the computer is switched off.'),
          tf('xq-n5-cs-systems-c2', 'Increasing the resolution of an image usually increases its file size.', true, 'More pixels means more data to store, so the file size increases.'),
          fill('xq-n5-cs-systems-c3', 'A network that covers a small area such as one school is called a [[1]].', [['lan', 'local area network']], 'A LAN, or local area network, covers a small area such as a school or home.'),
          order('xq-n5-cs-systems-c4', 'Put these binary place values in order from largest to smallest.', ['4', '64', '16', '1'], [1, 2, 0, 3], 'From largest to smallest the place values are 64, 16, 4 and 1.'),
        ],
      },
      booster: [
        mcq('xq-n5-cs-systems-b1', 'How many bits are in one byte?', ['4', '8', '16', '32'], 1, 'One byte is made of 8 bits.'),
        tf('xq-n5-cs-systems-b2', 'A switch connects devices together inside a local network.', true, 'A switch sends data to the correct device inside a LAN.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-history',
    topic: {
      id: 'n5-hist-units',
      title: 'Historical studies',
      strand: 'History',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how to explain causes and consequences, judge the usefulness of sources, and plan an extended essay with evidence.',
      objectives: [
        'Explain causes and impacts of historical developments.',
        'Evaluate sources and write extended essays.',
      ],
      lessons: [
        {
          id: 'xl-n5-hist-units',
          title: 'Causes, consequences and sources',
          subtitle: 'Explaining change and using evidence',
          objective: 'Explain long-term and short-term causes and their consequences, evaluate sources by origin and purpose, and plan an extended essay with evidence.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Cause', meaning: 'A factor that makes something happen.' },
            { term: 'Consequence', meaning: 'A result or effect of an event or development.' },
            { term: 'Corroboration', meaning: 'Checking one source against other sources to see whether they agree.' },
          ],
          flashcards: [
            fc('What is the difference between a cause and a consequence?', 'A cause makes something happen; a consequence is what happens as a result.'),
            fc('What two things should you check first when evaluating a source?', 'Its origin (who made it, when and where) and its purpose (why it was made).'),
          ],
          pages: [
            pg('n5-hist-units-1', 'teach', 'Explaining change', {
              tutorLine: 'I am Chronos. Historians do not just list events. They explain why things happened and how we know.',
              blocks: [
                p('Historians explain change by studying **causes** and **consequences**. Causes can be **long-term** (conditions that build up over years) or **short-term triggers** (an event that sets things off). For example, the Industrial Revolution in Britain had long-term causes such as plentiful coal and iron, overseas trade and changes in farming. Its consequences included the rapid growth of towns and factories.'),
                ul(['Economic causes: trade, money, resources and jobs.', 'Political causes: power, laws, war and leadership.', 'Social causes: population, living conditions and new ideas.', 'Religious and technological causes: beliefs and inventions.']),
                table(['Source type', 'Useful for', 'Limits'], [
                  ['Diary or memoir', 'Personal experience and attitudes', 'One viewpoint; may be biased or selective'],
                  ['Newspaper', 'Public opinion and events of the day', 'May be censored or exaggerated'],
                  ['Official record', 'Facts, dates and decisions', 'Shows only the official view'],
                  ['Photograph or artefact', 'Everyday life and material evidence', 'Needs context to understand'],
                ]),
                key('Judge a source by origin (who made it, when and where), purpose (why), context and corroboration with other sources.', 'Remember'),
                p('An **extended essay** needs a clear line of argument. Each paragraph should make a point, give evidence, explain why the evidence answers the question, and link to the next point. The conclusion should weigh the factors and reach a judgement.'),
                tip('A common mistake is describing what happened without explaining why it matters. Always link your evidence back to the question.', 'Common mistake'),
              ],
            }),
            pg('n5-hist-units-2', 'example', 'Worked examples', {
              blocks: [
                eg('How useful is a factory owner’s diary for learning about child labour in the 1800s?', ['Origin: written by a factory owner, who had an interest in making his business look good.', 'Purpose: to record his work or justify his decisions.', 'Useful for: details of hours, wages and rules from an employer’s point of view.', 'Limits: he may play down dangers for children.', 'Corroborate with factory inspectors’ reports or workers’ memoirs.'], 'Partially useful: it gives an employer’s view, but it must be checked against other sources.'),
                eg('Why did Britain industrialise first?', ['Coal and iron were plentiful in Britain.', 'Overseas trade and the empire provided markets and raw materials.', 'Changes in farming freed workers to move to towns.', 'No single cause was enough: economic factors worked together.'], 'A combination of natural resources, trade and agricultural change.'),
                tip('For usefulness questions, write two points of usefulness and two limits, then a short judgement.', 'Exam tip'),
              ],
            }),
            pg('n5-hist-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on causes and sources.',
              questions: [
                mcq('xq-n5-hist-units-p1', 'What is a long-term cause?', ['A factor that builds up over many years and creates the conditions for change', 'A sudden event on the day of a revolution', 'A historian’s personal opinion', 'A type of historical source'], 0, 'A long-term cause builds up over time and creates the conditions for change.'),
                tf('xq-n5-hist-units-p2', 'A diary can be useful to a historian even though it may be biased.', true, 'A biased source can still be useful because it shows the writer’s viewpoint, as long as its limits are recognised.'),
                fill('xq-n5-hist-units-p3', 'A short-term event that starts a big change is often called a [[1]].', [['trigger', 'spark']], 'A trigger is a short-term cause that sets an event in motion.'),
              ],
            }),
            pg('n5-hist-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-hist-units-q1', 'Which question helps most in judging the usefulness of a source?', ['How many pages does it have?', 'Who made it, when and why?', 'What colour is the cover?', 'How big is the museum?'], 1, 'Origin and purpose help you judge whether a source is reliable and useful for a question.'),
                match('xq-n5-hist-units-q2', 'Match each term to its meaning.', ['Origin', 'Purpose', 'Corroboration'], ['Checking a source against other evidence', 'Who made it, when and where', 'Why it was created'], [1, 2, 0], 'Origin is who made the source, when and where; purpose is why it was made; corroboration is checking it against other sources.'),
                fill('xq-n5-hist-units-q3', 'An essay that weighs different factors should finish with a balanced [[1]].', [['conclusion']], 'A conclusion weighs the factors and gives a clear judgement.'),
              ],
              blocks: [key('Explain change with causes and consequences. Evaluate sources by origin, purpose and corroboration. Support every point in an essay with evidence and a link to the question.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Historical studies',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-hist-units-c1', 'Which is an example of a short-term trigger?', ['A law passed long ago', 'A declaration of war after an attack', 'Slow population growth over centuries', 'A changing climate over thousands of years'], 1, 'A declaration of war straight after an attack is a sudden event that triggers change.'),
          tf('xq-n5-hist-units-c2', 'Statistics are always completely neutral and need no checking.', false, 'Statistics show what was measured and how it was collected. They should be checked for accuracy and bias.'),
          order('xq-n5-hist-units-c3', 'Order the steps of a strong essay paragraph.', ['Explain why the evidence answers the question', 'Give evidence from the source or facts', 'Make a point linked to the question', 'Link to the next paragraph'], [2, 1, 0, 3], 'Start with a point, give evidence, explain it, then link to the next paragraph.'),
          fill('xq-n5-hist-units-c4', 'When a historian checks a source against other evidence, this is called [[1]].', [['corroboration', 'corroborating']], 'Corroboration is checking whether other sources support a source.'),
        ],
      },
      booster: [
        mcq('xq-n5-hist-units-b1', 'Which of these is a consequence of the Industrial Revolution in Britain?', ['Rapid growth of towns and factories', 'The end of the Roman Empire', 'The invention of writing', 'The start of the Stone Age'], 0, 'Industrialisation pulled workers into towns, where factories and housing grew quickly.'),
        tf('xq-n5-hist-units-b2', 'A trigger is a short-term cause that starts an event.', true, 'A trigger is a short-term event that sets a longer-term development in motion.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-geography',
    topic: {
      id: 'n5-geog-physical',
      title: 'Physical environments',
      strand: 'Geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain Scotland’s weather, how rivers, coasts and glaciers erode rock and deposit land, and how landforms are made.',
      objectives: ['Explain weather, rivers, coast and glaciated landscapes.'],
      lessons: [
        {
          id: 'xl-n5-geog-physical',
          title: 'Weather, rivers, coasts and glaciers',
          subtitle: 'Processes and landforms in Scotland',
          objective: 'Describe weather patterns, explain how rivers, coasts and glaciers shape the land, and name the main landforms they create.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Rain shadow', meaning: 'The drier area on the sheltered side of mountains where air has already lost its rain.' },
            { term: 'Erosion', meaning: 'The wearing away and removal of rock and soil by water, ice or wind.' },
            { term: 'Deposition', meaning: 'The laying down of sediment when water, ice or wind slows down.' },
          ],
          flashcards: [
            fc('What is a corrie?', 'A bowl-shaped hollow carved by a glacier, often holding a tarn.'),
            fc('On which river bend does erosion happen?', 'The outer bend, where the water flows fastest.'),
          ],
          pages: [
            pg('n5-geog-physical-1', 'teach', 'Weather, rivers, coasts and glaciers', {
              tutorLine: 'I am Terra. Scotland’s landscapes were carved by water, ice and weather. Let us see how.',
              blocks: [
                p('Scotland’s **weather** is shaped by Atlantic depressions (low-pressure systems that bring wind and rain), high pressure (calm, clear conditions) and the prevailing south-westerly winds. The North Atlantic Drift brings warm water and keeps winters milder. Mountains create a **rain shadow**: air rises and cools on the windward side, so rain falls there, while the sheltered side is drier.'),
                p('**Rivers** erode and deposit material. In the upper course, vertical erosion cuts V-shaped valleys. A waterfall forms where hard rock lies above soft rock: the soft rock is undercut and a plunge pool forms, the overhang collapses, and the waterfall retreats upstream leaving a gorge. In the middle and lower course, meanders form: erosion happens on the **outer bend** where water is fastest, and deposition happens on the inner bend. A floodplain is built from deposited sediment.'),
                p('**Coasts** are shaped by hydraulic action (waves force air and water into cracks), corrasion (the load scrapes the cliff), attrition (rocks knock together and become smaller and rounder) and solution. **Longshore drift** moves material along the coast in a zigzag. A spit forms where the coastline changes direction and sheltered water causes deposition.'),
                p('**Glaciers** erode by plucking and abrasion. A **corrie** is a bowl-shaped hollow carved where ice rotates; when the ice melts it can leave a **tarn**. An **arête** is a narrow ridge between two corries. A **U-shaped valley** is carved by a glacier, and **moraine** is the material a glacier deposits.'),
                key('Erosion happens where water moves fastest. On a meander the outer bend erodes and the inner bend deposits.', 'Remember'),
                tip('A common mistake is saying a river made a tarn. A tarn is a lake left in a corrie carved by a glacier.', 'Common mistake'),
              ],
            }),
            pg('n5-geog-physical-2', 'example', 'Worked examples', {
              blocks: [
                eg('Explain how a waterfall forms and retreats.', ['Hard rock lies on top of soft rock.', 'Water falls over the edge and erodes the soft rock, undercutting it and forming a plunge pool.', 'The overhang of hard rock loses support and collapses.', 'The waterfall retreats upstream and leaves a steep gorge.'], 'Undercutting of soft rock and collapse of the overhang make the waterfall retreat and form a gorge.'),
                eg('Explain how a spit forms.', ['Longshore drift carries sand and stones along the coast in a zigzag.', 'The coastline changes direction.', 'The sheltered water behind the change slows and deposits its load.', 'The deposited material builds into a ridge called a spit.'], 'Longshore drift deposits material where the coast changes direction, building a spit.'),
                tip('Use process words in order for formation questions: process, landform, result. For example: erosion, undercutting, collapse, gorge.', 'Exam tip'),
              ],
            }),
            pg('n5-geog-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on rivers, coasts and glaciers.',
              questions: [
                mcq('xq-n5-geog-physical-p1', 'Which process describes waves forcing air and water into cracks in a cliff?', ['Hydraulic action', 'Deposition', 'Glacial plucking', 'Weathering'], 0, 'Hydraulic action is the force of waves pushing air and water into cracks, which weakens the rock.'),
                tf('xq-n5-geog-physical-p2', 'A meander erodes the river bank on its inner bend.', false, 'The water flows fastest on the outer bend, so erosion happens there. The inner bend is slower, so deposition happens there.'),
                fill('xq-n5-geog-physical-p3', 'A bowl-shaped hollow carved by a glacier is called a [[1]].', [['corrie', 'cirque', 'cwm']], 'A corrie is a bowl-shaped hollow carved by ice, often holding a tarn.'),
              ],
            }),
            pg('n5-geog-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-geog-physical-q1', 'Which process carries sand and stones along a beach in a zigzag pattern?', ['Longshore drift', 'Freeze–thaw', 'Rain shadow', 'Hydraulic action'], 0, 'Longshore drift moves material along the coast in a zigzag with the waves.'),
                match('xq-n5-geog-physical-q2', 'Match each landform to its description.', ['Arête', 'U-shaped valley', 'Tarn'], ['Lake formed in a corrie after ice melts', 'A broad valley with steep sides carved by a glacier', 'A narrow sharp ridge between two corries'], [2, 1, 0], 'An arête is a narrow ridge between two corries, a U-shaped valley is carved by a glacier, and a tarn is a lake left in a corrie.'),
                order('xq-n5-geog-physical-q3', 'Put the stages of waterfall formation in order.', ['Soft rock is undercut and a plunge pool forms', 'The waterfall retreats upstream leaving a gorge', 'Hard resistant rock lies above softer rock', 'Water falls over the hard rock and erodes it'], [2, 3, 0, 1], 'Hard rock above soft rock is eroded by falling water, undercutting forms a plunge pool, and the waterfall retreats leaving a gorge.'),
              ],
              blocks: [key('Weather depends on pressure, winds and relief. Rivers erode and deposit to make landforms such as waterfalls and meanders. Coastal processes make spits, and glaciers make corries, arêtes and U-shaped valleys.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical environments',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-geog-physical-c1', 'Which wind direction brings mild, wet weather to much of Scotland?', ['South-westerly', 'North-easterly', 'Due north', 'South-easterly from the Arctic'], 0, 'Prevailing south-westerly winds bring mild, moist air from the Atlantic.'),
          tf('xq-n5-geog-physical-c2', 'A rain shadow makes the land on the sheltered side of mountains drier.', true, 'Air loses rain on the windward side, so the sheltered side is drier.'),
          fill('xq-n5-geog-physical-c3', 'The laying down of sediment when water slows is called [[1]].', [['deposition']], 'Deposition happens when water loses energy and drops its load.'),
          match('xq-n5-geog-physical-c4', 'Match each erosion process to its meaning.', ['Hydraulic action', 'Corrasion', 'Attrition'], ['Rocks knock against each other and wear down', 'Waves force air and water into cracks', 'Rocks carried by water scrape the bed and banks'], [1, 2, 0], 'Hydraulic action forces air and water into cracks, corrasion scrapes the rock, and attrition wears rocks down as they collide.'),
        ],
      },
      booster: [
        mcq('xq-n5-geog-physical-b1', 'What builds up at the mouth of a river where it slows down?', ['A floodplain of deposited sediment', 'A corrie', 'An arête', 'A waterfall gorge'], 0, 'When a river slows near its mouth, it deposits sediment and builds a floodplain.'),
        tf('xq-n5-geog-physical-b2', 'Glaciers erode by plucking and abrasion.', true, 'Plucking pulls blocks of rock out of the bed, and abrasion scrapes the rock as debris is dragged along.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-geography',
    topic: {
      id: 'n5-geog-human',
      title: 'Human environments and global issues',
      strand: 'Geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain population change, urban land use, the causes and impacts of climate change, and how development is measured.',
      objectives: ['Explain population, urban areas, climate change and development.'],
      lessons: [
        {
          id: 'xl-n5-geog-human',
          title: 'Population, cities, climate and development',
          subtitle: 'People, urban areas and global issues',
          objective: 'Explain population change, describe urban land use, distinguish mitigation from adaptation to climate change, and compare measures of development.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Urbanisation', meaning: 'The growing share of people living in towns and cities.' },
            { term: 'Mitigation', meaning: 'Action that reduces the causes of climate change, such as cutting emissions.' },
            { term: 'Human Development Index', meaning: 'A measure of development that combines income, education and life expectancy.' },
          ],
          flashcards: [
            fc('How do you calculate natural increase?', 'Birth rate minus death rate.'),
            fc('Which three things does the Human Development Index combine?', 'Income, education and life expectancy.'),
          ],
          pages: [
            pg('n5-geog-human-1', 'teach', 'People, cities and global issues', {
              tutorLine: 'I am Terra. Let us look at how people live together in cities and how countries face global challenges.',
              blocks: [
                p('Population changes through births, deaths and migration. **Natural increase** = birth rate − death rate. **Population pyramids** show the age and sex structure of a population. High-income countries often have ageing populations, while many low-income countries have youthful populations.'),
                p('Cities have **land use zones**: the **Central Business District (CBD)** in the centre with shops, offices and high land values; the inner city; the suburbs; and the rural–urban fringe. **Urbanisation** happens as people move to towns for work and services. Rapid urbanisation can cause housing shortages, informal settlements and pressure on water and services. Older industrial cities use regeneration to renew their inner areas.'),
                p('**Climate change**: burning fossil fuels and cutting down forests increase greenhouse gases such as carbon dioxide and methane. The enhanced greenhouse effect raises global temperatures, melts ice, raises sea levels and makes some extreme weather more likely. **Mitigation** reduces the causes: renewable energy, cutting emissions and planting trees. **Adaptation** helps people live with the effects: flood defences, drought-resistant crops and careful water management.'),
                p('**Development** is measured with indicators such as GDP per capita and the **Human Development Index (HDI)**, which combines income, education and life expectancy. The development gap has many causes, including trade, debt, conflict, health and education. **Sustainable development** meets the needs of today without stopping future generations from meeting their own.'),
                key('Mitigation tackles the causes of climate change. Adaptation tackles its effects. The HDI combines income, education and life expectancy.', 'Remember'),
                tip('A common mistake is thinking development is only about money. The HDI also counts education and how long people live.', 'Common mistake'),
              ],
            }),
            pg('n5-geog-human-2', 'example', 'Worked examples', {
              blocks: [
                eg('In one year a country has a birth rate of 34 and a death rate of 11 per 1000 people. Find the natural increase.', ['Natural increase = birth rate − death rate.', 'Natural increase = 34 − 11.', 'Natural increase = 23 per 1000 people.'], '23 per 1000 per year'),
                eg('Suggest one mitigation and one adaptation for a low-lying coastal city.', ['Mitigation must cut greenhouse gas emissions, for example building renewable energy such as offshore wind.', 'Adaptation must reduce harm from flooding, for example building sea walls or restoring coastal wetlands.', 'Mitigation acts on the cause; adaptation acts on the effect.'], 'Mitigation: offshore wind power. Adaptation: sea walls and flood warning systems.'),
                tip('In exam answers, name the strategy, say whether it is mitigation or adaptation, and explain how it works.', 'Exam tip'),
              ],
            }),
            pg('n5-geog-human-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions on population and development.',
              questions: [
                mcq('xq-n5-geog-human-p1', 'What does natural increase of population equal?', ['Birth rate + death rate', 'Birth rate − death rate', 'Birth rate × death rate', 'Death rate − birth rate'], 1, 'Natural increase is the birth rate minus the death rate.'),
                tf('xq-n5-geog-human-p2', 'The Human Development Index includes education and life expectancy as well as income.', true, 'The HDI combines income, education and life expectancy.'),
                fill('xq-n5-geog-human-p3', 'When a growing share of people move to live in towns and cities, this is called [[1]].', [['urbanisation', 'urbanization']], 'Urbanisation is the increase in the share of people living in urban areas.'),
              ],
            }),
            pg('n5-geog-human-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-geog-human-q1', 'Which activity increases the amount of carbon dioxide in the atmosphere?', ['Planting trees', 'Burning fossil fuels', 'Building flood defences', 'Using solar panels'], 1, 'Burning fossil fuels releases carbon dioxide that was stored underground for millions of years.'),
                match('xq-n5-geog-human-q2', 'Match each term to its meaning.', ['Mitigation', 'Adaptation', 'Human Development Index'], ['A measure of development using income, education and life expectancy', 'Actions that reduce greenhouse gas emissions', 'Actions that help people live with the effects of climate change'], [1, 2, 0], 'Mitigation reduces emissions, adaptation helps people live with the effects, and the HDI measures income, education and life expectancy.'),
                fill('xq-n5-geog-human-q3', 'Development that meets present needs without spoiling the future for others is called [[1]] development.', [['sustainable']], 'Sustainable development meets today’s needs without stopping future generations from meeting theirs.'),
              ],
              blocks: [key('Population change depends on births, deaths and migration. Cities have distinct land use zones. Mitigation cuts the causes of climate change, adaptation limits the harm, and the HDI measures development beyond income.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Human environments and global issues',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-geog-human-c1', 'Which part of a city usually has the highest land values?', ['The rural–urban fringe', 'The Central Business District (CBD)', 'The outer suburbs', 'The ring road'], 1, 'The CBD is in the centre, where shops and offices compete for space, so land values are highest.'),
          tf('xq-n5-geog-human-c2', 'Deforestation contributes to climate change by adding carbon dioxide to the atmosphere.', true, 'Trees take in carbon dioxide, so cutting them down removes that store and releases carbon dioxide.'),
          num('xq-n5-geog-human-c3', 'In one year a country has a birth rate of 28 and a death rate of 9 per 1000. What is the natural increase per 1000?', 19, 'Natural increase = birth rate − death rate = 28 − 9 = 19 per 1000.'),
          multi('xq-n5-geog-human-c4', 'Which two are adaptations to climate change?', ['Building flood defences', 'Reducing car use', 'Developing drought-resistant crops', 'Planting more forests to take in carbon dioxide'], [0, 2], 'Flood defences and drought-resistant crops help people live with the effects. Reducing car use and planting forests reduce emissions, so they are mitigation.'),
        ],
      },
      booster: [
        mcq('xq-n5-geog-human-b1', 'Which gas is a greenhouse gas?', ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'], 0, 'Carbon dioxide traps heat in the atmosphere, so it is a greenhouse gas.'),
        tf('xq-n5-geog-human-b2', 'An ageing population means a rising share of older people.', true, 'An ageing population means the proportion of older people is increasing.'),
      ],
    },
  },
];
