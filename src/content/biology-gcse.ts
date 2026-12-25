import { course, eg, fc, fill, key, mcq, multi, num, ol, order, p, pg, REVIEW_DATE, table, tf, tip, visual, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-biology', 'edexcel-gcse-biology', 'ocr-gcse-biology'];
const SPEC_REFS = (aqa: string, edexcel: string, ocr: string) => ({ 'aqa-gcse-biology': aqa, 'edexcel-gcse-biology': edexcel, 'ocr-gcse-biology': ocr });

export const engKs4Biology: Course = course({
  id: 'eng-ks4-biology',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'biology',
  title: 'GCSE Biology',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'GCSE Biology, mapped to AQA, Pearson Edexcel and OCR Gateway specifications. Learn about cells, organisation and digestion, infection and response, bioenergetics, homeostasis, inheritance and ecology.',
  tutorId: 'ivy',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-biology-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'gcse-cell-biology',
      title: 'Cell biology',
      strand: 'Biology — cells',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare eukaryotic and prokaryotic cells, explain differentiation and specialisation, and describe how mitosis produces identical cells.',
      objectives: [
        'Describe the differences between eukaryotic and prokaryotic cells.',
        'Explain how specialised cells are adapted for their functions and how cells differentiate.',
        'Describe the stages of the cell cycle and mitosis, and explain why mitosis is important.',
      ],
      skills: ['Comparing cell structures', 'Explaining adaptations', 'Describing processes in order'],
      specRefs: SPEC_REFS('Cell biology (4.1)', 'Key concepts in biology; Cells and control', 'Cell level systems'),
      lessons: [
        {
          id: 'gcse-eukaryotic-prokaryotic',
          title: 'Eukaryotic and prokaryotic cells',
          subtitle: 'Two kinds of cell',
          objective: 'Describe the structures of eukaryotic and prokaryotic cells and explain their differences.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Eukaryotic cell', meaning: 'A cell with a nucleus and membrane-bound organelles, such as animal, plant and fungal cells.' },
            { term: 'Prokaryotic cell', meaning: 'A smaller cell with no nucleus, such as a bacterium. Its DNA is a single loop.' },
            { term: 'Plasmid', meaning: 'A small ring of DNA found in some prokaryotic cells.' },
          ],
          flashcards: [fc('State two differences between eukaryotic and prokaryotic cells.', 'Eukaryotic cells have a nucleus and membrane-bound organelles; prokaryotic cells do not. Prokaryotic cells are much smaller and have circular DNA and plasmids.'), fc('What are plasmids?', 'Small rings of DNA found in some prokaryotic cells.'), fc('Give the approximate size of a bacterial cell.', 'About 1–5 µm (much smaller than most eukaryotic cells).')],
          pages: [
            pg('b1-p1', 'teach', 'Eukaryotes and prokaryotes', {
              tutorLine: 'Hello again! Cells come in two main types. Let’s compare them carefully, because exams love these differences.',
              blocks: [
                p('**Eukaryotic cells** have a nucleus and other membrane-bound organelles. They are found in animals, plants and fungi. They are usually 10–100 µm across.'),
                p('**Prokaryotic cells** are much smaller (about 1–5 µm). They have **no nucleus**: their DNA is a single circular loop. They may also contain small rings of DNA called **plasmids**. Bacteria are prokaryotic cells.'),
                visual({ widget: 'cell', animal: true, interactive: true }, 'An animal cell (eukaryotic). Click the parts to see their jobs.'),
                table(['Structure', 'Eukaryotic (animal / plant)', 'Prokaryotic (bacterium)'], [['Nucleus', 'Present', 'Absent: circular DNA instead'], ['Plasmids', 'Absent', 'Often present'], ['Mitochondria', 'Present', 'Absent'], ['Cell wall', 'Plant cells only (cellulose)', 'Present, but not made of cellulose'], ['Ribosomes', 'Present', 'Present'], ['Size', 'Usually 10–100 µm', 'Usually 1–5 µm']]),
                key('Prokaryotes are much smaller, have no nucleus, no mitochondria, and have circular DNA and sometimes plasmids.', 'The key differences'),
              ],
            }),
            pg('b1-p2', 'example', 'Identifying a cell', {
              blocks: [
                eg('Identify this cell', ['A cell has a cell wall, a cell membrane, ribosomes and circular DNA, but no nucleus.', 'No nucleus → it must be prokaryotic.', 'It is a bacterium.'], 'A prokaryotic cell (bacterium).'),
                eg('Animal or plant cell?', ['A cell has a cell wall, a permanent vacuole and chloroplasts.', 'These structures are found in plant cells, not animal cells.', 'It is a plant cell.'], 'A plant cell (eukaryotic).'),
                tip('If a question asks for a difference, give both sides: “Eukaryotic cells have a nucleus, whereas prokaryotic cells do not.”', 'Exam tip'),
              ],
            }),
            pg('b1-p3', 'practice', 'Your turn', {
              questions: [
                mcq('b1-p1q', 'Which structure is found in a prokaryotic cell?', ['Plasmids', 'A nucleus', 'Mitochondria', 'Chloroplasts'], 0, 'Prokaryotic cells have plasmids (small rings of DNA). They do not have a nucleus, mitochondria or chloroplasts.'),
                multi('b1-p2q', 'Select ALL the structures found in a typical plant cell.', ['Cell wall', 'Chloroplasts', 'A permanent vacuole', 'Plasmids'], [0, 1, 2], 'Plant cells have a cell wall, chloroplasts and a permanent vacuole. Plasmids are found in prokaryotic cells, not plant cells.'),
                fill('b1-p3q', 'Eukaryotic cells have their DNA enclosed in a [[1]].', [['nucleus']], 'In eukaryotic cells the DNA is contained in a nucleus.'),
              ],
            }),
            pg('b1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('b1-q1', 'Bacteria are prokaryotic cells.', true, 'Bacteria have no nucleus and are prokaryotic.'),
                mcq('b1-q2', 'Which statement about a bacterial cell is correct?', ['Its DNA is a single loop not enclosed in a nucleus', 'It has many mitochondria', 'It contains chloroplasts', 'It is much larger than a plant cell'], 0, 'Prokaryotic cells such as bacteria have circular DNA free in the cytoplasm.'),
              ],
              blocks: [key('Eukaryotic: nucleus, membrane-bound organelles, larger. Prokaryotic: no nucleus, circular DNA, plasmids, smaller.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-specialisation',
          title: 'Specialisation and differentiation',
          subtitle: 'Cells with a purpose',
          objective: 'Explain how specialised cells are adapted for their functions, and describe differentiation in animals and plants.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Differentiation', meaning: 'The process by which a stem cell becomes specialised for a particular job.' },
            { term: 'Stem cell', meaning: 'An unspecialised cell that can divide and differentiate into other types of cell.' },
            { term: 'Meristem', meaning: 'A region of a plant containing stem cells that can differentiate throughout the plant’s life.' },
          ],
          flashcards: [fc('What is a stem cell?', 'An unspecialised cell that can divide and differentiate into specialised cells.'), fc('How are sperm cells adapted for fertilisation?', 'A tail to swim, many mitochondria for energy, and enzymes in the head to enter the egg.'), fc('Why can plants differentiate throughout their lives?', 'They keep stem cells in meristems.')],
          pages: [
            pg('b2-p1', 'teach', 'From stem cell to specialist', {
              tutorLine: 'Every specialised cell in your body came from a less specialised cell. Let’s see how cells change and why their shape matters.',
              blocks: [
                p('**Differentiation** is the process by which a cell develops the features it needs for a specific job. Unspecialised cells that can still differentiate are called **stem cells**.'),
                p('In animals, most differentiation happens in the early embryo. Adults keep some stem cells, for example in the bone marrow, which can form different blood cells. In plants, stem cells remain in **meristems** at the tips of roots and shoots, so plants can differentiate throughout their lives.'),
                table(['Specialised cell', 'Function', 'Adaptations'], [['Sperm cell', 'Fertilises the egg cell', 'Tail to swim; many mitochondria to release energy; enzymes in the head to digest into the egg'], ['Nerve cell', 'Carries electrical impulses', 'Long fibre to carry impulses long distances; branched endings to connect with other cells'], ['Muscle cell', 'Contracts to move parts of the body', 'Long protein fibres that slide past each other; many mitochondria for energy'], ['Root hair cell (plant)', 'Absorbs water and mineral ions', 'Long, thin extension gives a large surface area'], ['Xylem cell (plant)', 'Transports water up the plant', 'Dead, hollow cells joined end to end; strengthened by lignin'], ['Phloem cell (plant)', 'Transports dissolved sugars', 'Cells joined end to end with pores in their end walls']]),
                key('A specialised cell’s structure is adapted to its function. Explain adaptations by linking the feature to the job.', 'Big idea'),
              ],
            }),
            pg('b2-p2', 'example', 'Explaining adaptations', {
              blocks: [
                eg('Why is a sperm cell adapted to fertilise an egg?', ['It needs to travel to the egg and release its DNA.', 'It has a tail so it can swim.', 'It has many mitochondria to release the energy needed for swimming.', 'It has enzymes in its head to digest a path into the egg cell.'], 'Each feature helps the sperm cell reach and enter the egg.'),
                eg('Why does an egg cell contain a large amount of cytoplasm and nutrients?', ['After fertilisation, the egg cell divides to form an embryo.', 'It needs nutrients and energy for these early divisions.', 'It also contains organelles such as mitochondria.'], 'Structure and contents support early development.'),
                tip('In written answers, name the feature, then explain how it helps the function. Two clear points score better than a long vague answer.', 'Exam tip'),
              ],
            }),
            pg('b2-p3', 'practice', 'Your turn', {
              questions: [
                mcq('b2-p1q', 'Why do nerve cells have long fibres?', ['To carry electrical impulses over long distances', 'To absorb light', 'To store starch', 'To produce sperm'], 0, 'The long fibre lets a nerve cell carry impulses between distant parts of the body.'),
                written('b2-p2q', 'Explain how a ciliated cell is adapted to move mucus out of the lungs.', 2, [
                  { text: 'It has tiny hair-like cilia on its surface.', accepted: ['cilia', 'hair-like', 'hairs'] },
                  { text: 'The cilia beat (waft) to move mucus away from the lungs.', accepted: ['beat', 'waft', 'move the mucus', 'sweep', 'push'] },
                ], 'A ciliated cell has tiny hair-like structures called cilia on its surface. The cilia beat to sweep mucus, which traps dust and germs, out of the lungs.', 'Name the feature and say what it does.', { hint: 'Think about what the surface structures do.' }),
                multi('b2-p3q', 'Select ALL the true statements about differentiation in plants.', ['Plants keep stem cells in meristems', 'Plants can differentiate throughout their lives', 'Plants stop producing new cells after germination', 'New cells are made in root and shoot tips'], [0, 1, 3], 'Plants keep stem cells in meristems at root and shoot tips, so they can differentiate and produce new cells throughout their lives.'),
              ],
            }),
            pg('b2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('b2-q1', 'Plants can differentiate throughout their lives.', true, 'Meristems contain stem cells that can differentiate throughout a plant’s life.'),
                mcq('b2-q2', 'Where are stem cells found in adult humans?', ['Bone marrow', 'Blood plasma', 'Red blood cells', 'Nerve fibres'], 0, 'Adult stem cells are found in bone marrow, where they can differentiate into different blood cells.'),
              ],
              blocks: [key('Differentiation turns stem cells into specialised cells. Specialised cells have structures adapted to their functions.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-mitosis',
          title: 'Cell division: mitosis',
          subtitle: 'Two identical cells',
          objective: 'Describe the cell cycle and mitosis, and explain why mitosis is important.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mitosis', meaning: 'Cell division that produces two genetically identical diploid cells.' },
            { term: 'Chromosome', meaning: 'A coiled molecule of DNA that carries genes.' },
            { term: 'Diploid', meaning: 'Having two copies of each chromosome (46 in human body cells).' },
            { term: 'Cell cycle', meaning: 'The stages a cell goes through: growing, copying its DNA, dividing by mitosis and dividing its cytoplasm.' },
          ],
          flashcards: [fc('Why is mitosis important?', 'For growth, repair and asexual reproduction, because it produces genetically identical cells.'), fc('How many chromosomes does a human body cell have?', '46 (23 pairs)'), fc('What happens during interphase?', 'The cell grows and its DNA is copied.')],
          pages: [
            pg('b3-p1', 'teach', 'Growing, copying and dividing', {
              tutorLine: 'Your body makes billions of new cells every day. Mitosis is the carefully controlled way it does it.',
              blocks: [
                p('Human body cells contain **46 chromosomes** (23 pairs). Before a cell divides, it must copy all of its DNA so that each new cell gets a full set.'),
                p('Before mitosis, the cell grows and copies its DNA. During **mitosis**, the chromosomes line up in the centre of the cell and are pulled apart to opposite ends, forming two new nuclei. Then the cytoplasm divides. The result is **two genetically identical daughter cells**.'),
                table(['Stage', 'What happens'], [['Interphase', 'The cell grows and copies its DNA. Organelles are made.'], ['Mitosis', 'Chromosomes line up, are pulled apart to opposite ends, and two nuclei form.'], ['Cytokinesis', 'The cytoplasm and cell membrane divide to form two separate cells.']]),
                key('Mitosis produces two genetically identical diploid cells. It is needed for growth and repair, and for asexual reproduction.', 'Why mitosis matters'),
              ],
            }),
            pg('b3-p2', 'example', 'Chromosomes during mitosis', {
              blocks: [
                eg('A human cell divides by mitosis', ['Before division the cell has 46 chromosomes.', 'Interphase: every chromosome is copied, so there are 92 chromatids.', 'Mitosis: chromatids are separated into two new nuclei, each with 46 chromosomes.', 'Cytokinesis: two cells form, each with 46 chromosomes.'], 'Each new cell has 46 chromosomes and identical DNA.'),
                tip('Mitosis is for body cells and growth. Making gametes (sperm and egg cells) uses a different type of division, called meiosis, which halves the chromosome number.', 'Did you know?'),
              ],
            }),
            pg('b3-p3', 'practice', 'Your turn', {
              questions: [
                num('b3-p1q', 'A human body cell has 46 chromosomes. How many chromosomes are in each new cell after mitosis?', 46, 'Mitosis produces two genetically identical cells, so each has 46 chromosomes.', { hint: 'Mitosis makes identical copies.' }),
                mcq('b3-p2q', 'What is the main purpose of mitosis in a growing child?', ['Growth and repair of tissues', 'Making gametes', 'Producing genetic variation', 'Making proteins'], 0, 'Mitosis provides new, identical cells for growth and repair.'),
                fill('b3-p3q', 'Before mitosis, the cell copies its [[1]].', [['DNA', 'chromosomes', 'chromosome', 'genetic material']], 'The DNA is copied in interphase so each new cell gets a full set of chromosomes.'),
                order('b3-p4q', 'Put these stages of the cell cycle in the correct order.', ['Two new nuclei form', 'The cell grows and copies its DNA (interphase)', 'The cytoplasm divides (cytokinesis)', 'Chromosomes line up in the centre of the cell', 'Chromatids are pulled to opposite ends'], [1, 3, 4, 0, 2], 'Interphase (grow and copy DNA) → chromosomes line up → chromatids pulled apart → two nuclei form → cytokinesis (cytoplasm divides).'),
              ],
            }),
            pg('b3-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('b3-q1', 'Mitosis produces two genetically identical cells.', true, 'Mitosis separates the copied chromosomes equally, so both cells are identical.'),
                mcq('b3-q2', 'During which part of the cell cycle does the cell grow and copy its DNA?', ['Interphase', 'Anaphase', 'Cytokinesis', 'Telophase'], 0, 'Interphase is the growth and DNA-copying stage before mitosis.'),
              ],
              blocks: [key('Interphase (growth and DNA copy) → mitosis (nucleus divides) → cytokinesis (cytoplasm divides) → two identical cells.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Cell biology checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('bbcp-1', 'Which statement describes a prokaryotic cell?', ['It has circular DNA and no nucleus', 'It has a nucleus and mitochondria', 'It has chloroplasts and a permanent vacuole', 'Its DNA is always found in plasmids'], 0, 'Prokaryotic cells have circular DNA free in the cytoplasm and no nucleus.'),
          fill('bbcp-2', 'Small rings of DNA found in bacteria are called [[1]].', [['plasmids', 'plasmid']], 'Plasmids are small extra rings of DNA in prokaryotic cells.'),
          multi('bbcp-3', 'Select ALL the structures found in both animal and plant cells.', ['Cell membrane', 'Cytoplasm', 'Ribosomes', 'Chloroplasts'], [0, 1, 2], 'Animal and plant cells both have a cell membrane, cytoplasm and ribosomes. Chloroplasts are only in plant cells.'),
          tf('bbcp-4', 'Prokaryotic cells are usually much larger than eukaryotic cells.', false, 'Prokaryotic cells are much smaller (about 1–5 µm) than eukaryotic cells.'),
          mcq('bbcp-5', 'Which specialised cell has a large surface area created by a long, thin extension?', ['Root hair cell', 'Red blood cell', 'Sperm cell', 'Phloem cell'], 0, 'The root hair cell’s long extension gives it a large surface area for absorbing water and mineral ions.'),
          fill('bbcp-6', 'The process by which a stem cell becomes specialised is called [[1]].', [['differentiation']], 'Differentiation is the process of a cell developing features for a particular job.'),
          num('bbcp-7', 'A human body cell has 46 chromosomes. How many chromosomes are in each daughter cell after mitosis?', 46, 'Mitosis produces two genetically identical diploid cells, each with 46 chromosomes.', { hint: 'Mitosis keeps the chromosome number the same.' }),
          order('bbcp-8', 'Put the stages of the cell cycle in the correct order.', ['The cytoplasm divides', 'The cell grows and copies its DNA', 'The chromatids are pulled to opposite ends', 'Chromosomes line up in the centre'], [1, 3, 2, 0], 'Interphase → chromosomes line up → chromatids pulled apart → cytoplasm divides.'),
          written('bbcp-9', 'Explain two ways a sperm cell is adapted for fertilisation.', 2, [
            { text: 'It has a tail (flagellum) so it can swim to the egg.', accepted: ['tail', 'swim'] },
            { text: 'It has many mitochondria to release energy (or enzymes in the head to enter the egg).', accepted: ['mitochondria', 'energy', 'enzymes'] },
          ], 'A sperm cell has a tail so it can swim towards the egg cell. It also has many mitochondria to release the energy needed for swimming. It has enzymes in its head to digest a path into the egg.', 'Give two features, each linked to how it helps fertilisation.', { hint: 'Think about swimming and energy.' }),
        ],
      },
      booster: [
        mcq('bbb-1', 'Which type of cell has a nucleus?', ['Eukaryotic cell', 'Prokaryotic cell', 'Bacterial cell', 'None'], 0, 'Eukaryotic cells have a nucleus.'),
        fill('bbb-2', 'Bacteria are [[1]] cells because they have no nucleus.', [['prokaryotic', 'prokaryotes']], 'Prokaryotic cells have no nucleus.'),
        mcq('bbb-3', 'Why does a muscle cell contain many mitochondria?', ['To release energy for contraction', 'To store water', 'To absorb light', 'To make plasmids'], 0, 'Mitochondria release the energy needed for muscle contraction.'),
        tf('bbb-4', 'Mitosis produces genetically identical cells.', true, 'The chromosomes are copied and divided equally, so the cells are identical.'),
      ],
    },
    {
      id: 'gcse-organisation',
      title: 'Organisation and the digestive system',
      strand: 'Biology — organisation',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain how cells build up into tissues, organs and organ systems, and how enzymes and the digestive system break food down into small pieces that can be absorbed.',
      objectives: [
        'Explain how organs work together in organ systems.',
        'Describe enzymes and the structure of the digestive system.',
      ],
      skills: ['Describing levels of organisation', 'Explaining enzyme action', 'Linking structure to function'],
      specRefs: SPEC_REFS('Organisation (4.2)', 'Key concepts; Cells and control; Genetics; Natural selection and genetic modification (Topics 1, 2, 3, 4)', 'Scaling up (B2)'),
      lessons: [
        {
          id: 'bio-organisation-digestion',
          title: 'Enzymes and the digestive system',
          subtitle: 'Breaking food into pieces the body can use',
          objective: 'Describe how enzymes work and how the organs of the digestive system break down food.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Tissue', meaning: 'A group of similar cells working together to do the same job, such as muscle tissue.' },
            { term: 'Organ', meaning: 'A group of tissues working together, such as the stomach.' },
            { term: 'Enzyme', meaning: 'A biological catalyst that speeds up a reaction without being used up. Enzymes are proteins.' },
            { term: 'Active site', meaning: 'The part of an enzyme that the substrate fits into.' },
          ],
          flashcards: [
            fc('Name the three main digestive enzymes and what each breaks down.', 'Carbohydrases (e.g. amylase) break down carbohydrates; proteases break down proteins; lipases break down fats.'),
            fc('What is the lock-and-key idea?', 'The substrate fits the active site of the enzyme, like a key in a lock.'),
            fc('Give two ways the small intestine is adapted for absorption.', 'Villi and microvilli give a large surface area; thin walls and a good blood supply speed up absorption.'),
          ],
          pages: [
            pg('biog-p1', 'teach', 'From cells to organ systems', {
              tutorLine: 'Your body is organised in levels, from tiny cells up to whole organ systems. The digestive system is a great example.',
              blocks: [
                p('Cells with the same job group together to form **tissues**. Different tissues work together in an **organ**. Several organs work together as an **organ system**. For example, muscle tissue and lining tissue form the stomach (an organ), which is part of the digestive system.'),
                p('**Enzymes** are biological catalysts. They are proteins made in cells and they speed up reactions without being used up. Each enzyme has an **active site** with a shape that fits its substrate: the **lock-and-key** idea. Temperature and pH that are too high or too low can change the shape of the active site, so the enzyme stops working. This is called denaturation.'),
                table(['Organ', 'Job in digestion'], [['Mouth', 'Teeth break food into smaller pieces; salivary glands add amylase to start digesting starch.'], ['Oesophagus', 'Carries food from the mouth to the stomach using muscular contractions.'], ['Stomach', 'Churns food and adds protease and hydrochloric acid.'], ['Small intestine', 'Adds more enzymes and absorbs digested food into the blood.'], ['Pancreas', 'Produces amylase, protease and lipase, which are released into the small intestine.'], ['Liver', 'Produces bile, which is stored in the gall bladder.'], ['Large intestine', 'Absorbs water from the remaining food.'], ['Rectum and anus', 'Store and remove undigested food as faeces.']]),
                key('Carbohydrases break carbohydrates into simple sugars; proteases break proteins into amino acids; lipases break fats into fatty acids and glycerol.', 'The three digestive enzymes'),
              ],
            }),
            pg('biog-p2', 'example', 'The journey of a meal', {
              blocks: [
                eg('How is starch digested?', ['Amylase is made in the salivary glands and the pancreas.', 'Amylase breaks starch down into simple sugars such as glucose.', 'The sugars are absorbed through the walls of the small intestine into the blood.'], 'Starch → simple sugars, by amylase.'),
                eg('Why does bile help lipase?', ['Fats form large droplets in water, so there is little surface for enzymes to work on.', 'Bile is made in the liver and emulsifies fats: it breaks them into smaller droplets.', 'Smaller droplets give a larger surface area, so lipase digests the fat faster.'], 'Bile emulsifies fats and neutralises stomach acid.'),
                tip('Bile is not an enzyme. It breaks fat into smaller droplets (a physical change), which speeds up the chemical digestion by lipase.', 'Exam tip'),
              ],
            }),
            pg('biog-p3', 'practice', 'Your turn', {
              questions: [
                mcq('bio-org-p1q', 'Which enzyme breaks down starch?', ['Amylase', 'Protease', 'Lipase', 'Bile'], 0, 'Amylase is a carbohydrase. It breaks down starch into simple sugars.'),
                multi('bio-org-p2q', 'Select ALL the organs that add digestive juices or enzymes to food.', ['Salivary glands', 'Pancreas', 'Stomach', 'Large intestine'], [0, 1, 2], 'The salivary glands, pancreas and stomach all add juices that help digestion. The large intestine absorbs water and does not add digestive enzymes.'),
                fill('bio-org-p3q', 'Digested food is absorbed into the blood mainly in the [[1]].', [['small intestine']], 'The small intestine is adapted for absorption, with villi and a rich blood supply.'),
                mcq('bio-org-p4q', 'What is the job of bile in digestion?', ['It emulsifies fats into small droplets to increase their surface area', 'It breaks proteins down into amino acids', 'It absorbs water from food', 'It produces hydrochloric acid'], 0, 'Bile emulsifies fats: it breaks large droplets into smaller ones, giving a larger surface area for lipase.'),
              ],
            }),
            pg('biog-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('bio-org-q1', 'Enzymes are biological catalysts that speed up reactions.', true, 'Enzymes speed up chemical reactions without being used up in the reaction.'),
                mcq('bio-org-q2', 'Which statement best describes the lock-and-key idea of enzyme action?', ['The substrate fits the shape of the enzyme’s active site', 'One enzyme works on every type of substance', 'Enzymes are used up in the reaction', 'Enzymes work best at very high temperatures'], 0, 'The substrate fits the active site, like a key fitting a lock. Enzymes are specific and are not used up.'),
                fill('bio-org-q3', 'Lipase breaks down fats into fatty acids and [[1]].', [['glycerol']], 'Lipase breaks fats down into fatty acids and glycerol.'),
              ],
              blocks: [key('Enzymes are specific catalysts: carbohydrases, proteases and lipases. Bile emulsifies fats and neutralises stomach acid.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Organisation and digestion checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          order('bio-org-cp1', 'Put the organs in the order that food passes through them.', ['Small intestine', 'Oesophagus', 'Large intestine', 'Stomach', 'Mouth'], [4, 1, 3, 0, 2], 'Mouth → oesophagus → stomach → small intestine → large intestine.'),
          mcq('bio-org-cp2', 'Which enzyme breaks proteins down into amino acids?', ['Protease', 'Amylase', 'Lipase', 'Carbohydrase'], 0, 'Proteases break proteins down into amino acids.'),
          fill('bio-org-cp3', 'The part of an enzyme where the substrate fits is called the active [[1]].', [['site']], 'The substrate fits into the active site of the enzyme.'),
          tf('bio-org-cp4', 'Villi in the small intestine increase the surface area for absorption.', true, 'Villi and microvilli give the small intestine a very large surface area for absorbing digested food.'),
          written('bio-org-cp5', 'Explain two ways the small intestine is adapted for absorbing digested food.', 2, [
            { text: 'Villi (or microvilli) give a large surface area.', accepted: ['villi', 'microvilli', 'surface area'] },
            { text: 'Thin walls (short diffusion path), or a good blood supply (or capillaries) to carry food away.', accepted: ['thin', 'blood supply', 'capillaries', 'capillary'] },
          ], 'The small intestine has villi and microvilli that give a large surface area for absorption. Its walls are thin, so digested food has a short distance to diffuse, and it has a good blood supply to carry the absorbed food away.', 'Name each feature and say how it helps absorption.', { hint: 'Think about surface area, distance and blood.' }),
        ],
      },
      booster: [
        mcq('bio-org-b1', 'What is a tissue?', ['A group of similar cells working together', 'A group of organs working together', 'A single specialised cell', 'A type of enzyme'], 0, 'A tissue is a group of similar cells that work together to do the same job.'),
        fill('bio-org-b2', 'Starch is broken down by the enzyme [[1]].', [['amylase']], 'Amylase is a carbohydrase that breaks starch into simple sugars.'),
        tf('bio-org-b3', 'The pancreas produces amylase, protease and lipase.', true, 'The pancreas produces all three digestive enzymes and releases them into the small intestine.'),
      ],
    },
    {
      id: 'gcse-infection',
      title: 'Infection and response',
      strand: 'Biology — infection and response',
      yearHint: 'Year 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe the pathogens that cause communicable diseases, how the body defends itself, and how vaccines, antibiotics and new medicines work.',
      objectives: [
        'Describe pathogens, communicable diseases and the body’s defences.',
        'Explain how medicines and the immune system treat and prevent disease.',
      ],
      skills: ['Classifying pathogens', 'Explaining immune responses', 'Describing how medicines are developed'],
      specRefs: SPEC_REFS('Infection and response (4.3)', 'Health, disease and the development of medicines (Topic 5)', 'Scaling up; global challenges (B2, B6)'),
      lessons: [
        {
          id: 'bio-infection-defences',
          title: 'Pathogens and the body’s defences',
          subtitle: 'How germs make us ill, and how we fight back',
          objective: 'Describe how pathogens cause disease and explain how the immune system, vaccines and medicines protect us.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pathogen', meaning: 'A microorganism that causes disease, such as some bacteria, viruses, fungi and protists.' },
            { term: 'Communicable disease', meaning: 'A disease that can spread from one person to another.' },
            { term: 'Antibody', meaning: 'A protein made by white blood cells that binds to a specific antigen on a pathogen.' },
            { term: 'Vaccination', meaning: 'Giving a small, harmless part of a pathogen so the body makes antibodies and memory cells without becoming ill.' },
          ],
          flashcards: [
            fc('How do white blood cells defend the body?', 'They engulf pathogens (phagocytosis), make antibodies, and make antitoxins.'),
            fc('Why do antibiotics not cure a cold?', 'Colds are caused by viruses. Antibiotics only kill bacteria, not viruses.'),
            fc('Why are placebos and double-blind trials used?', 'To make sure the effect of a new medicine is real and not caused by expectation or bias.'),
          ],
          pages: [
            pg('bioi-p1', 'teach', 'Pathogens and how they spread', {
              tutorLine: 'Some microorganisms cause disease. Let’s see what they are, how they get in, and how your body stops them.',
              blocks: [
                p('A **pathogen** is a microorganism that causes a **communicable disease**. Pathogens include some **bacteria** (which make toxins or damage cells), **viruses** (which reproduce inside cells and burst them), **fungi** and **protists**. Pathogens spread by droplets in the air, contaminated food or water, direct contact, and through cuts in the skin.'),
                p('Your first line of defence stops pathogens getting in: the **skin**, **tears**, **stomach acid** and **cilia** in the airways, which sweep mucus out. If a pathogen gets inside, **white blood cells** respond in three ways: they **engulf** pathogens (phagocytosis), make **antibodies** that lock onto antigens, and make **antitoxins** that stop bacterial toxins.'),
                table(['Medicine or treatment', 'How it works'], [['Vaccination', 'A dead or weakened pathogen (or part of it) is given. White blood cells make antibodies, and memory cells remember it. Later, the real pathogen is destroyed quickly.'], ['Antibiotics', 'Kill bacteria inside the body without harming human cells, for example penicillin. They do not work on viruses.'], ['Painkillers', 'Relieve symptoms such as pain, but do not kill pathogens or cure the disease.']]),
                key('White blood cells defend us with phagocytosis, antibodies and antitoxins. Vaccination gives memory cells so the body responds fast next time.', 'Defences'),
              ],
            }),
            pg('bioi-p2', 'example', 'Why do antibiotics not cure a cold?', {
              blocks: [
                eg('A patient has a cold caused by a virus', ['Antibiotics such as penicillin kill bacteria by damaging their cells.', 'Viruses live and reproduce inside human cells, and they do not have the bacterial structures that antibiotics target.', 'An antibiotic would not kill the virus and could help antibiotic-resistant bacteria to spread.'], 'Antibiotics do not work on viruses. Rest and fluids help the body recover.'),
                eg('How are new medicines tested?', ['Preclinical testing: in the laboratory, on cells, tissues and animals, to check safety and how well the medicine works.', 'Clinical trials: first on a small number of healthy volunteers, then on patients, to find a safe dose and show it works.', 'Some patients receive a placebo while others receive the medicine. In a double-blind trial, neither the patients nor the doctors know who got which. Results are checked by peer review.'], 'Preclinical testing → clinical trials → peer review.'),
                tip('Antibiotic resistance happens when bacteria change so that antibiotics no longer kill them. Good practice is to finish a course of antibiotics and to use them only when needed.', 'Exam tip'),
              ],
            }),
            pg('bioi-p3', 'practice', 'Your turn', {
              questions: [
                mcq('bio-inf-p1q', 'Which type of pathogen can only reproduce inside living cells?', ['A virus', 'A bacterium', 'A fungus', 'A protist'], 0, 'Viruses reproduce inside host cells, which they damage and eventually burst.'),
                mcq('bio-inf-p2q', 'What do white blood cells make to lock onto antigens on a pathogen?', ['Antibodies', 'Antibiotics', 'Insulin', 'Bile'], 0, 'Antibodies are proteins made by white blood cells. Each antibody is specific to an antigen.'),
                fill('bio-inf-p3q', 'When a white blood cell engulfs a pathogen, the process is called [[1]].', [['phagocytosis']], 'Phagocytosis is when a white blood cell surrounds and digests a pathogen.'),
                multi('bio-inf-p4q', 'Select ALL the ways a communicable disease can spread.', ['Droplets in the air from a sneeze', 'Eating contaminated food', 'Direct contact with an infected person', 'Inheriting a faulty gene'], [0, 1, 2], 'Droplets, contaminated food and direct contact spread pathogens. Inheriting a faulty gene causes inherited (non-communicable) conditions, not communicable diseases.'),
              ],
            }),
            pg('bioi-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('bio-inf-q1', 'Antibiotics can kill viruses as well as bacteria.', false, 'Antibiotics only kill bacteria. They do not work on viruses.'),
                mcq('bio-inf-q2', 'How does a vaccination protect against a disease?', ['It makes white blood cells produce antibodies and memory cells without the person becoming ill', 'It gives the person antibiotics for life', 'It replaces the person’s white blood cells', 'It raises the body temperature to kill all pathogens'], 0, 'A vaccination gives a harmless form of the pathogen so the body makes antibodies and memory cells, giving protection without illness.'),
                fill('bio-inf-q3', 'A medicine that is given to stop bacterial toxins is called an [[1]].', [['antitoxin']], 'Antitoxins made by white blood cells neutralise the toxins produced by bacteria.'),
              ],
              blocks: [key('Pathogens: bacteria, viruses, fungi and protists. Defences: skin, stomach acid, cilia and white blood cells. Antibiotics only kill bacteria.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Infection and response checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('bio-inf-cp1', 'Which of these is a communicable disease?', ['Measles', 'Type 2 diabetes', 'Cancer', 'Coronary heart disease'], 0, 'Measles is caused by a virus and spreads between people. The others are not spread from person to person.'),
          fill('bio-inf-cp2', 'The proteins on the surface of a pathogen that antibodies bind to are called [[1]].', [['antigens', 'antigen']], 'Antibodies are specific to the antigens on the surface of a pathogen.'),
          multi('bio-inf-cp3', 'Select ALL the ways white blood cells defend the body against pathogens.', ['Engulfing pathogens (phagocytosis)', 'Producing antibodies', 'Producing antitoxins', 'Producing antibiotics'], [0, 1, 2], 'White blood cells engulf pathogens, make antibodies and make antitoxins. Antibiotics are made by fungi and bacteria, not by human white blood cells.'),
          tf('bio-inf-cp4', 'In a double-blind trial, neither the patients nor the doctors know which patients received the placebo.', true, 'In a double-blind trial both the patients and the doctors are unaware of who received the placebo, which prevents bias.'),
          written('bio-inf-cp5', 'Describe how a new medicine is tested before it can be used by patients.', 3, [
            { text: 'Preclinical testing in the laboratory on cells, tissues or animals to check safety and effectiveness.', accepted: ['preclinical', 'laboratory', 'cells', 'animals', 'safety'] },
            { text: 'Clinical trials: healthy volunteers first, then patients, to find a safe dose and test how well it works.', accepted: ['clinical trial', 'healthy volunteers', 'patients', 'dose'] },
            { text: 'Some patients get a placebo, and a double-blind design avoids bias; results are peer reviewed.', accepted: ['placebo', 'double-blind', 'double blind', 'peer review', 'bias'] },
          ], 'First the medicine is tested in the laboratory on cells, tissues and animals (preclinical testing) to check that it is safe and effective. Then clinical trials test it on healthy volunteers and then patients to find a safe dose and see how well it works. Some patients receive a placebo, and double-blind trials avoid bias. Finally, the results are checked by peer review before the medicine is licensed.', 'Describe the stages in order, and say what each stage tests.', { hint: 'Think about laboratory tests, then trials on people, then checking results.' }),
        ],
      },
      booster: [
        mcq('bio-inf-b1', 'What is a pathogen?', ['A microorganism that causes disease', 'A white blood cell', 'A type of medicine', 'A part of the immune system'], 0, 'A pathogen is a microorganism that causes disease.'),
        fill('bio-inf-b2', 'Antibiotics only kill [[1]], not viruses.', [['bacteria']], 'Antibiotics target bacteria and do not work on viruses.'),
        tf('bio-inf-b3', 'Vaccination creates memory cells so the body can respond quickly to a real infection.', true, 'Vaccination makes white blood cells produce antibodies and memory cells.'),
      ],
    },
    {
      id: 'gcse-bioenergetics',
      title: 'Bioenergetics',
      strand: 'Biology — bioenergetics',
      yearHint: 'Year 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare photosynthesis with aerobic and anaerobic respiration, and explain how limiting factors affect the rate of photosynthesis.',
      objectives: [
        'Describe photosynthesis and aerobic and anaerobic respiration.',
        'Explain how factors affect the rate of photosynthesis.',
      ],
      skills: ['Writing word and symbol equations', 'Explaining limiting factors', 'Comparing energy release'],
      specRefs: SPEC_REFS('Bioenergetics (4.4)', 'Plant structures and their functions (Topic 6)', 'Cell level systems; scaling up (B1, B2)'),
      lessons: [
        {
          id: 'bio-bioenergetics-energy',
          title: 'Photosynthesis and respiration',
          subtitle: 'Energy in and energy out',
          objective: 'Describe photosynthesis and aerobic and anaerobic respiration, and explain how limiting factors affect the rate of photosynthesis.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Photosynthesis', meaning: 'The process plants use to make glucose from carbon dioxide and water using light energy.' },
            { term: 'Chlorophyll', meaning: 'The green pigment in chloroplasts that absorbs light energy for photosynthesis.' },
            { term: 'Aerobic respiration', meaning: 'Respiration using oxygen, which releases a lot of energy in cells.' },
            { term: 'Anaerobic respiration', meaning: 'Respiration without oxygen, which releases less energy and produces lactic acid in muscle cells.' },
            { term: 'Oxygen debt', meaning: 'The extra oxygen needed after exercise to break down the lactic acid built up by anaerobic respiration.' },
          ],
          flashcards: [
            fc('Give the word equation for photosynthesis.', 'Carbon dioxide + water → glucose + oxygen (using light energy and chlorophyll).'),
            fc('Give the word equation for aerobic respiration.', 'Glucose + oxygen → carbon dioxide + water (releases energy).'),
            fc('What are the products of anaerobic respiration in muscle cells?', 'Lactic acid.'),
            fc('Name three limiting factors of photosynthesis.', 'Light intensity, carbon dioxide concentration and temperature.'),
          ],
          pages: [
            pg('biob-p1', 'teach', 'Two opposite reactions', {
              tutorLine: 'Photosynthesis stores energy in glucose, and respiration releases it. Let’s compare the two reactions and see where each one happens.',
              blocks: [
                p('**Photosynthesis** happens in the chloroplasts of plant cells. Chlorophyll absorbs light energy. Carbon dioxide from the air and water from the soil are joined to make glucose, and oxygen is released. Energy is taken in, so photosynthesis is **endothermic**.'),
                p('**Aerobic respiration** happens in the mitochondria of every living cell, all the time. Glucose and oxygen are broken down to release energy for life processes. Energy is released, so respiration is **exothermic**.'),
                table(['', 'Photosynthesis', 'Aerobic respiration'], [
                  ['Word equation', 'Carbon dioxide + water → glucose + oxygen', 'Glucose + oxygen → carbon dioxide + water'],
                  ['Energy', 'Energy taken in (endothermic)', 'Energy released (exothermic)'],
                  ['Where', 'Chloroplasts in plant cells', 'Mitochondria in all cells'],
                  ['When', 'Only in the light', 'All the time'],
                ]),
                p('When oxygen is in short supply, cells use **anaerobic respiration**. In muscle cells, glucose is converted to **lactic acid**, releasing much less energy. After exercise, the extra oxygen needed to break down lactic acid is called the **oxygen debt**. In plants and yeast, anaerobic respiration produces **ethanol and carbon dioxide**.'),
                key('Photosynthesis: carbon dioxide + water → glucose + oxygen (needs light energy). Respiration: glucose + oxygen → carbon dioxide + water (releases energy).', 'Remember these equations'),
              ],
            }),
            pg('biob-p2', 'example', 'Limiting factors and oxygen debt', {
              blocks: [
                p('The rate of photosynthesis is affected by **light intensity**, **carbon dioxide concentration** and **temperature**. At any moment, the factor in shortest supply is the **limiting factor**.'),
                eg('Reading a rate graph', ['As light intensity increases, the rate of photosynthesis increases, because more light energy reaches the chloroplasts.', 'At higher light intensity the graph levels off. Light is no longer the limiting factor.', 'Now carbon dioxide concentration or temperature is limiting, so adding more light has no effect.'], 'The rate levels off when another factor becomes limiting.'),
                eg('Why do you keep breathing hard after exercise?', ['During hard exercise, muscles respire anaerobically and build up lactic acid.', 'Lactic acid must be broken down, which needs oxygen.', 'Deep, fast breathing supplies the extra oxygen to repay the oxygen debt.'], 'Oxygen debt is repaid by breathing deeply and quickly after exercise.'),
                tip('If temperature rises above about 40 °C, enzymes are denatured and the rate of photosynthesis falls sharply.', 'Exam tip'),
              ],
            }),
            pg('biob-p3', 'practice', 'Your turn', {
              questions: [
                mcq('bio-bio-p1q', 'Which gas is released as a product of photosynthesis?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], 0, 'Photosynthesis makes glucose and releases oxygen.'),
                fill('bio-bio-p2q', 'Complete the word equation for aerobic respiration: glucose + oxygen → carbon dioxide + [[1]]', [['water']], 'Glucose + oxygen → carbon dioxide + water.'),
                multi('bio-bio-p3q', 'Select ALL the factors that can limit the rate of photosynthesis.', ['Light intensity', 'Carbon dioxide concentration', 'Temperature', 'The colour of the soil'], [0, 1, 2], 'Light intensity, carbon dioxide concentration and temperature can all limit photosynthesis. Soil colour does not.'),
                mcq('bio-bio-p4q', 'What is produced by anaerobic respiration in human muscle cells?', ['Lactic acid', 'Ethanol and carbon dioxide', 'Glucose and oxygen', 'Water and oxygen'], 0, 'In muscles, anaerobic respiration converts glucose to lactic acid.'),
              ],
            }),
            pg('biob-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('bio-bio-q1', 'Photosynthesis stores energy, and respiration releases it.', true, 'Photosynthesis takes in energy to make glucose; respiration breaks down glucose and releases energy.'),
                mcq('bio-bio-q2', 'Which statement describes anaerobic respiration in yeast?', ['Glucose is converted to ethanol and carbon dioxide', 'Glucose is converted to lactic acid only', 'Glucose and oxygen are converted to water', 'Carbon dioxide and water are converted to glucose'], 0, 'Yeast respires anaerobically to make ethanol and carbon dioxide. This is used in brewing and bread making.'),
                fill('bio-bio-q3', 'The green pigment that absorbs light energy for photosynthesis is [[1]].', [['chlorophyll']], 'Chlorophyll, found in chloroplasts, absorbs light energy.'),
              ],
              blocks: [key('Photosynthesis uses light energy to make glucose and oxygen. Respiration releases energy from glucose; without oxygen it makes lactic acid in muscles.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Bioenergetics checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('bio-bio-cp1', 'Which word equation describes photosynthesis?', ['Carbon dioxide + water → glucose + oxygen', 'Glucose + oxygen → carbon dioxide + water', 'Glucose → lactic acid', 'Glucose → ethanol + carbon dioxide'], 0, 'Photosynthesis joins carbon dioxide and water to make glucose and oxygen, using light energy.'),
          fill('bio-bio-cp2', 'Anaerobic respiration in muscle cells produces [[1]] acid.', [['lactic']], 'Muscle cells respire anaerobically to make lactic acid.'),
          tf('bio-bio-cp3', 'Respiration is an exothermic reaction because it releases energy.', true, 'Respiration transfers energy to the cell, so it is exothermic.'),
          multi('bio-bio-cp4', 'Select ALL the true statements about the rate of photosynthesis.', ['It increases as light intensity rises, until another factor becomes limiting', 'It can fall at very high temperatures because enzymes are denatured', 'It always increases when the temperature rises', 'Adding more carbon dioxide can increase the rate when carbon dioxide is limiting'], [0, 1, 3], 'The rate rises with light until another factor limits it. Very high temperatures denature enzymes and slow the rate. More carbon dioxide increases the rate when carbon dioxide is the limiting factor.'),
          written('bio-bio-cp5', 'Explain what happens to the rate of photosynthesis as light intensity increases.', 2, [
            { text: 'The rate increases because more light energy reaches the chloroplasts.', accepted: ['increases', 'more light', 'light energy', 'chloroplast'] },
            { text: 'The rate levels off when light is no longer limiting and carbon dioxide or temperature becomes the limiting factor.', accepted: ['levels off', 'stops increasing', 'plateaus', 'limiting factor', 'carbon dioxide', 'temperature'] },
          ], 'As light intensity increases, the rate of photosynthesis increases because more light energy is absorbed by chlorophyll. The rate then levels off because light is no longer the limiting factor; carbon dioxide concentration or temperature is now limiting.', 'Describe the rising part of the graph, then what happens when it levels off.'),
        ],
      },
      booster: [
        mcq('bio-bio-b1', 'In which part of a plant cell does photosynthesis happen?', ['Chloroplast', 'Mitochondrion', 'Nucleus', 'Vacuole'], 0, 'Photosynthesis happens in the chloroplasts, which contain chlorophyll.'),
        fill('bio-bio-b2', 'Aerobic respiration happens in the [[1]] of cells.', [['mitochondria', 'mitochondrion']], 'Mitochondria are the site of aerobic respiration.'),
        tf('bio-bio-b3', 'Anaerobic respiration releases less energy than aerobic respiration.', true, 'Anaerobic respiration releases much less energy because glucose is not completely broken down.'),
      ],
    },
    {
      id: 'gcse-homeostasis',
      title: 'Homeostasis and response',
      strand: 'Biology — homeostasis',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain how the nervous and hormonal systems keep the body’s internal conditions steady, including blood glucose and water balance.',
      objectives: [
        'Describe nervous and hormonal control.',
        'Explain how the body controls blood glucose and water balance.',
      ],
      skills: ['Ordering reflex steps', 'Explaining negative feedback', 'Comparing nervous and hormonal control'],
      specRefs: SPEC_REFS('Homeostasis and response (4.5)', 'Animal coordination, control and homeostasis (Topic 7)', 'Scaling up; organism level systems (B2, B3)'),
      lessons: [
        {
          id: 'bio-homeostasis-control',
          title: 'The nervous system and blood glucose',
          subtitle: 'Keeping the body’s inside steady',
          objective: 'Describe how the nervous system coordinates reflexes and how hormones control blood glucose and water balance.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Homeostasis', meaning: 'The regulation of the internal conditions of a cell or organism to keep them steady, for example body temperature and blood glucose.' },
            { term: 'Stimulus', meaning: 'A change in the environment that a receptor detects.' },
            { term: 'Reflex', meaning: 'A rapid, automatic response that does not need conscious thought, such as pulling your hand from a hot object.' },
            { term: 'Synapse', meaning: 'The small gap between two neurones. A chemical diffuses across it to pass on the impulse.' },
            { term: 'Insulin', meaning: 'A hormone released by the pancreas when blood glucose is too high. It makes liver and muscle cells take up glucose and store it as glycogen.' },
            { term: 'Glucagon', meaning: 'A hormone released by the pancreas when blood glucose is too low. It makes the liver convert glycogen back to glucose.' },
          ],
          flashcards: [
            fc('Put the parts of a reflex arc in order.', 'Stimulus → receptor → sensory neurone → relay neurone (spinal cord) → motor neurone → effector → response.'),
            fc('What does insulin do?', 'It lowers blood glucose by making liver and muscle cells take glucose from the blood and store it as glycogen.'),
            fc('What does glucagon do?', 'It raises blood glucose by making the liver break glycogen down into glucose.'),
            fc('What is the job of ADH?', 'ADH makes the kidneys reabsorb more water, so less water is lost in a small volume of concentrated urine.'),
          ],
          pages: [
            pg('bioh-p1', 'teach', 'Homeostasis and the nervous system', {
              tutorLine: 'Your body keeps its internal conditions steady all the time. The nervous and hormonal systems are the two control systems that do this.',
              blocks: [
                p('**Homeostasis** keeps conditions inside the body steady, such as body temperature, blood glucose and water content. The **nervous system** controls fast responses, and the **endocrine system** uses hormones for slower, longer-lasting control.'),
                p('The nervous system works in a sequence: a **stimulus** is detected by a **receptor**; a **coordinator** (the brain or spinal cord) processes the information; an **effector** (a muscle or gland) carries out the **response**. Information travels as electrical impulses along **sensory neurones** (to the coordinator), **relay neurones** (inside the coordinator) and **motor neurones** (to the effector).'),
                p('Neurones do not touch. Between them is a tiny gap called a **synapse**. A chemical diffuses across the synapse, which lets the impulse pass from one neurone to the next.'),
                p('A **reflex action** is fast and automatic, and it protects the body. In a reflex arc the impulse passes through the spinal cord and does **not** wait for a decision from the brain.'),
                key('Stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response. A reflex is automatic and rapid.', 'The reflex arc'),
              ],
            }),
            pg('bioh-p2', 'teach', 'Hormones, blood glucose and water balance', {
              tutorLine: 'Hormones are chemical messengers carried in the blood. Two good examples are the control of blood glucose and the control of water balance.',
              blocks: [
                p('The **pancreas** monitors blood glucose. If it is **too high** (for example after a meal), the pancreas releases **insulin**. Insulin makes liver and muscle cells take glucose out of the blood and store it as **glycogen**. If blood glucose is **too low** (for example after exercise), the pancreas releases **glucagon**. Glucagon makes the liver break glycogen down into glucose, which is released into the blood. This is **negative feedback**: the response reverses the original change.'),
                table(['Hormone', 'When it is released', 'Effect'], [['Insulin', 'Blood glucose too high', 'Liver and muscle cells take up glucose and store it as glycogen'], ['Glucagon', 'Blood glucose too low', 'Liver breaks glycogen down into glucose'], ['ADH', 'Blood too concentrated (too little water)', 'Kidneys reabsorb more water, so urine is small in volume and concentrated']]),
                p('**Diabetes** is a condition where blood glucose is not controlled well. In **type 1 diabetes** the pancreas makes little or no insulin, so insulin must be injected. In **type 2 diabetes** the body’s cells no longer respond well to insulin. Being overweight is a risk factor, and it is managed with a healthy diet and regular exercise.'),
                key('Insulin lowers blood glucose and glucagon raises it. ADH makes the kidneys reabsorb more water. These responses are examples of negative feedback.', 'Remember'),
              ],
            }),
            pg('bioh-p3', 'example', 'Following the pathway', {
              blocks: [
                eg('You touch a hot pan', ['A thermoreceptor in your skin detects the heat (the stimulus).', 'An impulse travels along the sensory neurone to the spinal cord.', 'A relay neurone passes the impulse to a motor neurone.', 'The motor neurone carries the impulse to the arm muscle (the effector), which contracts. Your hand pulls away.'], 'The reflex is fast because the spinal cord coordinates it without waiting for the brain.'),
                eg('Blood glucose after a meal', ['You eat a meal, so blood glucose rises.', 'The pancreas detects the rise and releases insulin into the blood.', 'Liver and muscle cells take up glucose and store it as glycogen.', 'Blood glucose falls back towards normal.'], 'The response lowers the blood glucose back to normal (negative feedback).'),
                tip('Link hormone questions to negative feedback: “Blood glucose rises → insulin is released → cells take up glucose → blood glucose falls back to normal.”', 'Exam tip'),
              ],
            }),
            pg('bioh-p4', 'practice', 'Your turn', {
              questions: [
                order('bio-hom-p1q', 'Put the parts of a reflex arc in the correct order.', ['Motor neurone', 'Receptor', 'Effector', 'Relay neurone', 'Sensory neurone'], [1, 4, 3, 0, 2], 'Receptor → sensory neurone → relay neurone → motor neurone → effector.'),
                fill('bio-hom-p2q', 'The hormone released by the pancreas when blood glucose is too high is [[1]].', [['insulin']], 'Insulin lowers blood glucose by making cells take it up and store it as glycogen.'),
                mcq('bio-hom-p3q', 'Which statement best describes a reflex action?', ['A rapid, automatic response that does not need conscious thought', 'A slow response controlled by hormones', 'A movement that you decide to make after thinking', 'A response that only happens in the brain'], 0, 'Reflex actions are rapid and automatic, coordinated by the spinal cord or brain stem without conscious thought.'),
                mcq('bio-hom-p4q', 'What is the role of glucagon?', ['It makes the liver break down glycogen into glucose', 'It makes cells store glucose as glycogen', 'It makes the kidneys reabsorb water', 'It lowers blood glucose'], 0, 'Glucagon is released when blood glucose is low. It makes the liver convert stored glycogen back to glucose.'),
              ],
            }),
            pg('bioh-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('bio-hom-q1', 'Type 1 diabetes is treated with insulin injections.', true, 'In type 1 diabetes the pancreas makes little or no insulin, so it must be injected.'),
                mcq('bio-hom-q2', 'Which gland releases ADH?', ['The pituitary gland', 'The pancreas', 'The liver', 'The adrenal glands'], 0, 'ADH is released by the pituitary gland. It makes the kidneys reabsorb more water.'),
                fill('bio-hom-q3', 'When blood glucose is too low, the liver converts glycogen into [[1]].', [['glucose']], 'Glucagon makes the liver break glycogen down into glucose.'),
              ],
              blocks: [key('Nervous control is fast and electrical; hormonal control is slower and uses the blood. Insulin lowers blood glucose, glucagon raises it, and ADH conserves water.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Homeostasis and response checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('bio-hom-cp1', 'Which part of the nervous system coordinates a reflex action?', ['The spinal cord', 'The pancreas', 'The liver', 'The heart'], 0, 'Relay neurones in the spinal cord coordinate reflex actions quickly, without waiting for the brain.'),
          fill('bio-hom-cp2', 'The small gap between two neurones is called a [[1]].', [['synapse']], 'A chemical diffuses across the synapse to pass the impulse to the next neurone.'),
          multi('bio-hom-cp3', 'Select ALL the true statements about insulin.', ['It is a hormone made by the pancreas', 'It makes liver and muscle cells store glucose as glycogen', 'It is released when blood glucose is too high', 'It raises blood glucose'], [0, 1, 2], 'Insulin is released by the pancreas when blood glucose is too high. It lowers blood glucose by making cells store glucose as glycogen.'),
          tf('bio-hom-cp4', 'Type 2 diabetes is linked to obesity and is often managed with diet and exercise.', true, 'Type 2 diabetes is linked to obesity. A healthy diet and regular exercise help the body respond to insulin again.'),
          written('bio-hom-cp5', 'Explain how the body responds when blood glucose rises after a meal.', 3, [
            { text: 'The pancreas detects the rise in blood glucose.', accepted: ['pancreas', 'detects', 'detect'] },
            { text: 'The pancreas releases insulin into the blood.', accepted: ['insulin'] },
            { text: 'Liver and muscle cells take up glucose and store it as glycogen, so blood glucose falls.', accepted: ['glycogen', 'store', 'liver', 'muscle', 'falls', 'take up', 'take in'] },
          ], 'After a meal, blood glucose rises. The pancreas detects this and releases insulin. Liver and muscle cells take glucose out of the blood and store it as glycogen. Blood glucose falls back to normal. This is an example of negative feedback.', 'Name the gland, the hormone and the effect on the body’s cells.'),
        ],
      },
      booster: [
        mcq('bio-hom-b1', 'What is homeostasis?', ['The regulation of steady internal conditions', 'The release of energy from glucose', 'The passing of impulses along neurones', 'The breakdown of food in the stomach'], 0, 'Homeostasis keeps internal conditions, such as temperature and blood glucose, steady.'),
        fill('bio-hom-b2', 'The hormone that makes the liver release glucose from glycogen is [[1]].', [['glucagon']], 'Glucagon raises blood glucose by making the liver convert glycogen to glucose.'),
        tf('bio-hom-b3', 'ADH makes the kidneys reabsorb more water.', true, 'ADH reduces water loss by making the kidneys reabsorb more water.'),
      ],
    },
    {
      id: 'gcse-inheritance',
      title: 'Inheritance, variation and evolution',
      strand: 'Biology — genetics',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use genetic crosses to predict inherited characteristics, and explain variation, natural selection and the evidence for evolution.',
      objectives: [
        'Use genetic crosses to predict inherited characteristics.',
        'Explain natural selection and evidence for evolution.',
      ],
      skills: ['Using Punnett squares', 'Explaining natural selection', 'Distinguishing genetic and environmental variation'],
      specRefs: SPEC_REFS('Inheritance, variation and evolution (4.6)', 'Genetics; natural selection and genetic modification (Topics 3–4)', 'Global challenges (B6)'),
      lessons: [
        {
          id: 'bio-inheritance-genetics',
          title: 'Genetic crosses and natural selection',
          subtitle: 'How characteristics are inherited, and how species change',
          objective: 'Predict the outcomes of genetic crosses and explain how natural selection leads to evolution.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Gene', meaning: 'A short section of DNA that codes for a protein and controls a characteristic.' },
            { term: 'Allele', meaning: 'A different version of the same gene, for example the allele for brown eyes or for blue eyes.' },
            { term: 'Genotype', meaning: 'The alleles an organism has for a characteristic, such as Bb.' },
            { term: 'Phenotype', meaning: 'The characteristics an organism shows, such as brown eyes.' },
            { term: 'Natural selection', meaning: 'The process where organisms with advantageous alleles survive and reproduce, so those alleles become more common.' },
          ],
          flashcards: [
            fc('What is the difference between a genotype and a phenotype?', 'Genotype: the alleles an organism has. Phenotype: the characteristics it shows.'),
            fc('In a cross Bb × Bb (B dominant), what fraction of offspring show the recessive phenotype?', 'One quarter (25%): BB, Bb, Bb, bb.'),
            fc('Put natural selection in order.', 'Variation exists → some organisms have advantageous alleles → they survive and reproduce → they pass on the alleles → the alleles become more common over generations.'),
            fc('Give two sources of evidence for evolution.', 'Fossils, and antibiotic resistance in bacteria (DNA evidence is also used).'),
          ],
          pages: [
            pg('biog2-p1', 'teach', 'Genes, alleles and genetic crosses', {
              tutorLine: 'Your characteristics come from the alleles you inherited from your parents. Let’s see how we can predict the chance of each characteristic.',
              blocks: [
                p('The nucleus of a cell contains **chromosomes** made of **DNA**. A **gene** is a short section of DNA that codes for a protein. Humans have 23 pairs of chromosomes. Different versions of the same gene are called **alleles**.'),
                p('We describe the alleles an organism has as its **genotype**, and the characteristics it shows as its **phenotype**. If the two alleles are the same, the organism is **homozygous** (for example BB or bb). If they are different, it is **heterozygous** (Bb). A **dominant** allele (capital letter) is shown even when there is only one copy. A **recessive** allele (lowercase letter) is only shown when both alleles are recessive.'),
                eg('Cross two heterozygous parents (Bb × Bb)', ['Each parent can pass on B or b.', 'Offspring genotypes: BB, Bb, Bb, bb.', 'Phenotypes: three show the dominant characteristic, one shows the recessive characteristic.', 'So the expected ratio is 3 : 1 (75% to 25%).'], 'BB, Bb, Bb, bb → 3 dominant : 1 recessive'),
                p('In humans, females have **XX** and males have **XY** sex chromosomes. A baby has a 50% chance of being female and a 50% chance of being male.'),
                key('Dominant alleles are shown with a capital letter, recessive with a lowercase letter. Use a Punnett square to list the possible combinations.', 'Genetics'),
              ],
            }),
            pg('biog2-p2', 'teach', 'Variation and natural selection', {
              tutorLine: 'Individuals of a species are never exactly the same. Natural selection explains how this variation can lead to evolution over many generations.',
              blocks: [
                p('**Variation** is the difference between individuals of the same species. **Genetic variation** comes from genes: different alleles, mutation and the mixing of parent genes in sexual reproduction. **Environmental variation** comes from the environment, such as diet, exercise or climate. Many characteristics are affected by both, for example height and body mass.'),
                p('**Natural selection** happens like this:'),
                ol(['There is variation within a population, because of mutations in alleles.', 'A change in the environment creates a struggle for survival, for example a new predator, a drought or an antibiotic.', 'Individuals with advantageous alleles survive and reproduce. The others die or have fewer offspring.', 'The survivors pass on the advantageous alleles to their offspring.', 'Over many generations, the advantageous allele becomes more common in the population, and the species evolves.']),
                p('**Evidence for evolution** includes **fossils** that show how species changed over time, and **antibiotic resistance** in bacteria, which we can observe happening. Selective breeding and genetic engineering are ways humans change organisms, but only natural selection happens without human choice.'),
                key('Natural selection needs variation, a struggle for survival, and inheritance of advantageous alleles. It explains antibiotic resistance and evolution.', 'Natural selection'),
              ],
            }),
            pg('biog2-p3', 'example', 'How antibiotic resistance develops', {
              blocks: [
                eg('A patient takes an antibiotic for a bacterial infection', ['Within the bacteria there is variation: a random mutation gives a few bacteria a resistance allele.', 'The antibiotic kills the bacteria that are not resistant.', 'The resistant bacteria survive and reproduce, passing on the resistance allele.', 'Soon most of the bacteria in the patient are resistant, so the antibiotic no longer works.'], 'Resistant bacteria are selected by the antibiotic and multiply.'),
                eg('A Punnett square for Bb × Bb', ['Write the alleles of one parent across the top: B and b.', 'Write the alleles of the other parent down the side: B and b.', 'Fill the four boxes: BB, Bb, Bb, bb.', 'Each box is a 1 in 4 chance. Three boxes show the dominant phenotype.'], '75% dominant phenotype, 25% recessive phenotype.'),
                tip('In exam answers, always use the words “variation”, “survive”, “reproduce” and “pass on the allele” in the right order.', 'Exam tip'),
              ],
            }),
            pg('biog2-p4', 'practice', 'Your turn', {
              questions: [
                mcq('bio-inh-p1q', 'An organism has genotype Bb. What is this called?', ['Heterozygous', 'Homozygous dominant', 'Homozygous recessive', 'A phenotype'], 0, 'Bb has two different alleles, so it is heterozygous.'),
                num('bio-inh-p2q', 'In a cross between two heterozygous parents (Bb × Bb), each offspring has a 1 in how many chance of being bb?', 4, 'The possible genotypes are BB, Bb, Bb and bb. One of the four is bb, so the chance is 1 in 4.', { hint: 'List the four outcomes in a Punnett square.' }),
                mcq('bio-inh-p3q', 'Which of these is an example of genetic variation?', ['Eye colour', 'A scar from an accident', 'Speaking with a local accent', 'Learning to ride a bike'], 0, 'Eye colour is controlled by alleles, so it is genetic variation. The others are caused by the environment or by learning.'),
                order('bio-inh-p4q', 'Put the steps of natural selection in the correct order.', ['The survivors pass on their advantageous alleles to their offspring', 'There is variation within a population', 'Over many generations, the advantageous allele becomes more common', 'Individuals with an advantageous allele survive and reproduce'], [1, 3, 0, 2], 'Variation exists → individuals with advantageous alleles survive and reproduce → they pass on the alleles → the advantageous allele becomes more common over generations.'),
              ],
            }),
            pg('biog2-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('bio-inh-q1', 'A recessive allele is only shown in the phenotype when two copies are present.', true, 'A recessive characteristic only appears when both alleles are recessive, for example bb.'),
                mcq('bio-inh-q2', 'Which sex chromosomes does a human male have?', ['XY', 'XX', 'YY', 'XO'], 0, 'Human males have XY sex chromosomes and females have XX.'),
                fill('bio-inh-q3', 'The observable characteristics of an organism are called its [[1]].', [['phenotype']], 'The phenotype is the set of characteristics an organism shows.'),
              ],
              blocks: [key('Genotype = alleles; phenotype = characteristics shown. Natural selection makes advantageous alleles more common over generations.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Inheritance and evolution checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('bio-inh-cp1', 'In a cross between two heterozygous parents (Bb × Bb), what fraction of the offspring are expected to show the dominant phenotype?', ['3/4', '1/4', '1/2', 'All of them'], 0, 'The genotypes are BB, Bb, Bb and bb. Three of the four show the dominant phenotype, so the expected fraction is 3/4.'),
          fill('bio-inh-cp2', 'Different versions of the same gene are called [[1]].', [['alleles', 'allele']], 'Alleles are different versions of a gene, such as the allele for brown eyes and the allele for blue eyes.'),
          mcq('bio-inh-cp3', 'Which of these provides evidence for evolution?', ['Fossils that show gradual change in species over time', 'A person learning a new skill', 'A plant growing towards the light', 'A change in diet improving health'], 0, 'Fossils show how species changed over long periods of time, which is evidence for evolution.'),
          tf('bio-inh-cp4', 'Antibiotic resistance in bacteria can develop by natural selection.', true, 'Bacteria with resistance alleles survive when an antibiotic is used, reproduce, and pass on the resistance allele.'),
          written('bio-inh-cp5', 'Explain how a population of bacteria can become resistant to an antibiotic.', 3, [
            { text: 'Random mutation creates variation, so some bacteria already have an allele for resistance.', accepted: ['mutation', 'variation', 'resistant allele', 'resistance allele', 'some bacteria'] },
            { text: 'The antibiotic kills the bacteria that are not resistant (the selection pressure).', accepted: ['kills', 'die', 'killed', 'not resistant', 'non-resistant'] },
            { text: 'The resistant bacteria survive, reproduce and pass on the resistance allele, so resistance becomes more common.', accepted: ['survive', 'reproduce', 'pass on', 'more common', 'multiply', 'offspring'] },
          ], 'Random mutations create variation, so some bacteria already have an allele for resistance. The antibiotic kills the bacteria that are not resistant. The resistant bacteria survive, reproduce, and pass on the resistance allele to their offspring. Over generations, most of the population is resistant.', 'Use the words variation, survive, reproduce and pass on.'),
        ],
      },
      booster: [
        mcq('bio-inh-b1', 'What is a gene?', ['A short section of DNA that codes for a protein', 'A whole chromosome', 'A type of cell', 'A hormone'], 0, 'A gene is a short section of DNA that codes for a protein.'),
        fill('bio-inh-b2', 'In humans, females have the sex chromosomes XX and males have [[1]].', [['XY']], 'Males have X and Y sex chromosomes; females have two X chromosomes.'),
        tf('bio-inh-b3', 'Genetic variation can come from mutations.', true, 'Mutations create new alleles, which are a source of genetic variation.'),
      ],
    },
    {
      id: 'gcse-ecology',
      title: 'Ecology and biodiversity',
      strand: 'Biology — ecology',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe ecosystems, food chains and the carbon cycle, and explain how human activity affects biodiversity and how we can protect it.',
      objectives: [
        'Describe ecosystems, food chains and the carbon cycle.',
        'Explain the impact of human activity on biodiversity.',
      ],
      skills: ['Interpreting food chains', 'Explaining energy loss', 'Evaluating human impacts on ecosystems'],
      specRefs: SPEC_REFS('Ecology (4.7)', 'Ecosystems; exchange and transport (Topics 9 and 8)', 'Global challenges (B6)'),
      lessons: [
        {
          id: 'bio-ecology-ecosystems',
          title: 'Ecosystems, food chains and biodiversity',
          subtitle: 'How energy moves through living things',
          objective: 'Describe ecosystems, food chains and the carbon cycle, and explain how human activity affects biodiversity.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ecosystem', meaning: 'All the living organisms in an area together with the non-living parts of their environment.' },
            { term: 'Producer', meaning: 'An organism that makes its own food by photosynthesis, such as a plant or alga.' },
            { term: 'Trophic level', meaning: 'A feeding level in a food chain, such as producer or primary consumer.' },
            { term: 'Biodiversity', meaning: 'The variety of all the different species and the genetic variation within them in an ecosystem.' },
            { term: 'Decomposer', meaning: 'A microorganism or fungus that breaks down dead organisms and waste, releasing nutrients back to the soil.' },
          ],
          flashcards: [
            fc('Why are food chains usually short?', 'Only about 10% of the energy passes to the next trophic level. Most energy is lost as heat, through movement and in waste.'),
            fc('Name two processes that release carbon dioxide into the atmosphere.', 'Respiration and combustion (burning). Decomposition also releases carbon dioxide.'),
            fc('What is biodiversity?', 'The variety of different species and the genetic variation within them in an ecosystem.'),
            fc('Give two ways to protect biodiversity.', 'Breeding programmes and reintroducing species; protecting hedgerows, nature reserves and seed banks.'),
          ],
          pages: [
            pg('bioec-p1', 'teach', 'Ecosystems and food chains', {
              tutorLine: 'An ecosystem is more than a list of animals and plants. It is all the living things in an area and the non-living conditions they depend on.',
              blocks: [
                p('An **ecosystem** includes all the organisms living in an area and the non-living parts of their environment. Conditions are affected by **abiotic (non-living) factors** such as light intensity, temperature, water and soil pH, and by **biotic (living) factors** such as food, predators and disease.'),
                p('A **food chain** shows how energy passes from one organism to the next: **producer → primary consumer → secondary consumer → tertiary consumer**. Producers, such as green plants, make their own food by photosynthesis. Consumers eat other organisms. **Decomposers** break down dead organisms and waste, returning nutrients to the soil.'),
                p('Only about **10%** of the energy at one trophic level passes to the next. The rest is lost as **heat** during respiration, used for movement, or lost in waste and uneaten parts. This is why food chains are short and why there are fewer predators than prey.'),
                key('Food chain: producer → primary consumer → secondary consumer. About 90% of energy is lost at each step, mostly as heat.', 'Energy in food chains'),
              ],
            }),
            pg('bioec-p2', 'teach', 'The carbon cycle and biodiversity', {
              tutorLine: 'Carbon is recycled through the air, plants, animals and the ground all the time. Humans can also change ecosystems, and that affects biodiversity.',
              blocks: [
                p('In the **carbon cycle**, **photosynthesis** removes carbon dioxide from the air and turns it into carbon compounds in plants. Animals eat plants, so carbon passes along food chains. **Respiration** in plants, animals and decomposers releases carbon dioxide back into the air. **Decomposition** breaks down dead organisms. Burning fossil fuels (**combustion**) and **fossilisation** also form part of the cycle.'),
                p('**Biodiversity** is the variety of different species and the genetic variation within them. Ecosystems with high biodiversity are more stable, because species depend on each other for food, shelter and pollination.'),
                p('Human activities that **reduce biodiversity** include cutting down forests (deforestation), destroying peat bogs, pollution of water, air and land, and releasing greenhouse gases that cause climate change. Ways to **protect biodiversity** include breeding programmes in zoos, reintroduction programmes, protecting hedgerows and nature reserves, and seed banks.'),
                key('The carbon cycle: photosynthesis removes carbon dioxide from the air; respiration, decomposition and combustion release it. Protecting biodiversity means protecting habitats and species.', 'Carbon and biodiversity'),
              ],
            }),
            pg('bioec-p3', 'example', 'Energy and carbon in action', {
              blocks: [
                eg('Energy in a food chain', ['Grass contains 10 000 kJ of energy.', 'Only about 10% passes to the rabbits that eat it: 10% of 10 000 = 1 000 kJ.', 'The foxes that eat the rabbits receive about 10% of 1 000 = 100 kJ.', 'Most of the missing energy was lost as heat, used for movement, or passed out in waste.'], 'Food chains are short because each level receives only about 10% of the energy.'),
                eg('Why does deforestation reduce biodiversity?', ['Trees provide food and habitats for many species.', 'Cutting them down removes those habitats and food sources, so the species die or move away.', 'Fewer trees also means less carbon dioxide is removed from the air by photosynthesis.'], 'Less habitat means fewer species can survive in the area.'),
                tip('A food chain always starts with a producer and the arrows show the direction energy travels: grass → rabbit → fox.', 'Exam tip'),
              ],
            }),
            pg('bioec-p4', 'practice', 'Your turn', {
              questions: [
                mcq('bio-eco-p1q', 'In a food chain, which organism is the producer?', ['Grass', 'Rabbit', 'Fox', 'Mushroom'], 0, 'Grass makes its own food by photosynthesis, so it is the producer.'),
                num('bio-eco-p2q', 'A food chain starts with 5 000 kJ of energy in grass. Roughly how many kJ pass to the primary consumers?', 500, 'About 10% of energy passes to the next trophic level: 10% of 5 000 = 500 kJ.', { unit: 'kJ', hint: 'Find 10% of 5 000.' }),
                multi('bio-eco-p3q', 'Select ALL the abiotic factors.', ['Light intensity', 'Soil pH', 'Number of predators', 'Temperature'], [0, 1, 3], 'Abiotic factors are non-living, such as light intensity, soil pH and temperature. A number of predators is a biotic factor.'),
                mcq('bio-eco-p4q', 'Which gas is removed from the air by photosynthesis in the carbon cycle?', ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Methane'], 0, 'Photosynthesis takes in carbon dioxide to make glucose.'),
              ],
            }),
            pg('bioec-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('bio-eco-q1', 'Decomposers release carbon dioxide into the air as they break down dead matter.', true, 'Decomposers carry out respiration and release carbon dioxide.'),
                mcq('bio-eco-q2', 'Which human activity reduces biodiversity?', ['Destroying hedgerows to make fields larger', 'Planting wildflower meadows', 'Setting up a seed bank', 'Creating a nature reserve'], 0, 'Destroying hedgerows removes habitats and food for many species, which reduces biodiversity. The other activities help to protect it.'),
                fill('bio-eco-q3', 'Energy enters most food chains from the [[1]].', [['Sun', 'sun']], 'Light energy from the Sun is used by producers in photosynthesis.'),
              ],
              blocks: [key('Energy flows from the Sun through producers to consumers, with about 90% lost at each level. Photosynthesis removes carbon dioxide; respiration, decomposition and combustion release it.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Ecology and biodiversity checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('bio-eco-cp1', 'In the food chain grass → rabbit → fox, what is the fox?', ['A secondary consumer', 'A primary consumer', 'A producer', 'A decomposer'], 0, 'Grass is the producer, the rabbit is the primary consumer and the fox is the secondary consumer.'),
          multi('bio-eco-cp2', 'Select ALL the processes that release carbon dioxide into the atmosphere.', ['Respiration', 'Combustion of fossil fuels', 'Decomposition', 'Photosynthesis'], [0, 1, 2], 'Respiration, combustion and decomposition release carbon dioxide. Photosynthesis removes it from the atmosphere.'),
          tf('bio-eco-cp3', 'Energy is lost at each trophic level as heat, through movement and in waste.', true, 'Most energy is lost at each level, mostly as heat released during respiration.'),
          fill('bio-eco-cp4', 'The variety of different species in an ecosystem is called [[1]].', [['biodiversity']], 'Biodiversity is the variety of species and the genetic variation within them.'),
          written('bio-eco-cp5', 'Explain two ways human activities can reduce biodiversity.', 2, [
            { text: 'Deforestation or peat destruction removes habitats and food sources, so species die or move away.', accepted: ['deforestation', 'cutting down trees', 'peat', 'habitat', 'trees'] },
            { text: 'Pollution (in water, air or land) kills organisms, or greenhouse gases change the climate and the conditions species are adapted to.', accepted: ['pollution', 'greenhouse', 'climate', 'global warming', 'acid rain', 'sewage', 'fertiliser'] },
          ], 'Cutting down forests destroys habitats and food sources, so many species cannot survive there. Pollution, such as sewage or fertiliser in rivers, can kill organisms by reducing oxygen levels. Releasing greenhouse gases causes climate change, which changes the conditions species are adapted to.', 'Name each activity and say how it harms living things.', { hint: 'Think about habitats, pollution and climate.' }),
        ],
      },
      booster: [
        mcq('bio-eco-b1', 'What is a decomposer?', ['An organism that breaks down dead matter and releases nutrients', 'An organism that makes its own food by photosynthesis', 'An animal that hunts other animals', 'A non-living part of an ecosystem'], 0, 'Decomposers, such as some fungi and bacteria, break down dead organisms and waste.'),
        fill('bio-eco-b2', 'In a food chain, arrows point in the direction that [[1]] travels.', [['energy']], 'Food chain arrows show the direction in which energy passes from one organism to the next.'),
        mcq('bio-eco-b3', 'Which of these helps to protect biodiversity?', ['Seed banks', 'Draining peat bogs', 'Releasing untreated sewage', 'Burning rainforests'], 0, 'Seed banks store seeds of many plant species so they can be grown again in the future.'),
      ],
    },
  ],
});
