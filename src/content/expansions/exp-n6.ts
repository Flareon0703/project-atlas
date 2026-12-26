import { code, eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Northern Ireland GCSE History, Geography and Digital Technology (CCEA). */
export const expN6: TopicExpansion[] = [
  {
    courseId: 'ni-ks4-history',
    topic: {
      id: 'ni-gcse-hist-studies',
      title: 'Historical studies and source enquiry',
      strand: 'History',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Judge sources by origin and purpose, explain causes and consequences, and write extended answers with evidence.',
      objectives: [
        'Investigate key periods in Northern Ireland, Irish, British and European history.',
        'Evaluate sources and write extended explanations.',
      ],
      lessons: [
        {
          id: 'xl-ni-gcse-hist-studies',
          title: 'Sources, causes and extended answers',
          subtitle: 'Working like a historian at GCSE',
          objective: 'Judge the usefulness of sources by origin and purpose, explain how causes link together, and write extended answers with evidence.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Origin', meaning: 'Who made a source, and when and where.' },
            { term: 'Purpose', meaning: 'The reason a source was made.' },
            { term: 'Judgement', meaning: 'A reasoned conclusion that weighs the evidence.' },
          ],
          flashcards: [
            fc('What two things should you check first when judging a source?', 'Its origin (who, when, where) and its purpose (why it was made).'),
            fc('What is the difference between a cause and a consequence?', 'A cause makes something happen; a consequence is what happens as a result.'),
          ],
          pages: [
            pg('ni-gcse-hist-studies-1', 'teach', 'Working like a historian', {
              tutorLine: 'I am Chronos. In GCSE History, you are judged on how well you use evidence and explain change.',
              blocks: [
                p('GCSE History asks you to investigate events in Northern Ireland, Irish, British and European history, and to explain why they happened. Strong answers use **evidence**, explain **causes** and **consequences**, and reach a clear **judgement**.'),
                table(['Skill', 'What you must do'], [
                  ['Source utility', 'Judge how useful a source is for a question, using origin, purpose and content'],
                  ['Causation', 'Explain how causes link together instead of just listing them'],
                  ['Consequence', 'Explain what changed, and for whom'],
                  ['Extended writing', 'Keep a clear line of argument and use precise evidence'],
                ]),
                p('Sources include letters, newspapers, photographs, speeches, government papers and memoirs. Each has an **origin** (who made it, when and where) and a **purpose** (why it was made). A source can be useful even when it is one-sided: it still shows what someone believed at the time.'),
                key('Say “useful for this question because…” rather than just “useful”. A source is useful for a specific enquiry because of its content and its origin.', 'Remember'),
                tip('A common mistake is to describe what a source says and stop. Always link its content back to the question you were set.', 'Common mistake'),
              ],
            }),
            pg('ni-gcse-hist-studies-2', 'example', 'Judging a source and weighing causes', {
              blocks: [
                eg('A factory owner writes a letter in 1912 praising conditions in his mill. How useful is it for a study of working conditions?', [
                  'Content: it gives the owner’s view of conditions in the mill.',
                  'Origin and purpose: the owner wants the mill to look good to customers and workers.',
                  'It is useful as evidence of the owner’s attitude, but not as a full picture of daily life for workers.',
                  'A workers’ account, an inspection report or a photograph would give other views.',
                ], 'Limited usefulness: it shows the owner’s viewpoint, so compare it with other evidence.'),
                eg('Why did so many people leave Ireland in the 1840s?', [
                  'Long-term cause: many families depended on one crop, the potato.',
                  'Trigger: potato blight destroyed the crop in the 1840s.',
                  'Consequence: famine, death and mass emigration, especially to Britain and North America.',
                  'Judgement: the blight was the trigger, but poverty and dependence on the potato made the disaster far worse.',
                ], 'The blight was the trigger; dependence on the potato and poor relief made the crisis far worse.'),
                tip('Use connectives to show links between causes: because, therefore, as a result, consequently.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-hist-studies-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-hist-studies-p1', 'Which word describes the reason why a source was made?', ['Origin', 'Purpose', 'Bias', 'Content'], 1, 'The purpose of a source is the reason it was created, such as to persuade, inform or record.'),
                tf('xq-ni-gcse-hist-studies-p2', 'A biased source can still be useful to a historian.', true, 'A biased source shows what someone believed or wanted others to believe, which is useful evidence when it is compared with other sources.'),
                fill('xq-ni-gcse-hist-studies-p3', 'A long-term factor that helps to bring about an event is called a [[1]].', [['cause']], 'A cause is a factor that helps make an event happen. Long-term causes build up over many years.'),
              ],
            }),
            pg('ni-gcse-hist-studies-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-hist-studies-q1', 'A historian wants to judge the usefulness of a speech by a politician. Which question matters most?', ['How long is the speech?', 'Who gave it, when and why?', 'What colour is the paper?', 'Was it printed in a book?'], 1, 'Origin and purpose are the key questions: who gave the speech, when, and what they wanted to achieve.'),
                match('xq-ni-gcse-hist-studies-q2', 'Match each term to its meaning.', ['Origin', 'Purpose', 'Judgement'], ['A reasoned conclusion at the end of an enquiry', 'Who made the source, when and where', 'The reason the source was made'], [1, 2, 0], 'Origin is who made the source, when and where. Purpose is why it was made. A judgement is a reasoned conclusion that weighs the evidence.'),
                order('xq-ni-gcse-hist-studies-q3', 'Put the steps of a strong extended answer in order.', ['Explain how the causes link together', 'State a clear argument', 'Reach a supported judgement', 'Give precise evidence'], [1, 3, 0, 2], 'Start with a clear argument, support it with precise evidence, explain how the points link together, and finish with a supported judgement.'),
              ],
              blocks: [key('Judge sources by origin, purpose and content for the question. Explain causes and their links, and finish with a supported judgement.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Historical studies and source enquiry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-hist-studies-c1', 'Which is the best example of a primary source for a study of a 1916 battle?', ['A textbook published in 2020', 'A letter written by a soldier in 1916', 'An encyclopaedia article', 'A film made in 2010'], 1, 'A primary source comes from the time being studied, so the soldier’s letter written in 1916 is a primary source.'),
          tf('xq-ni-gcse-hist-studies-c2', 'Bias always makes a source useless to a historian.', false, 'Bias limits a source for some questions, but it can be useful evidence of the writer’s attitudes and aims.'),
          fill('xq-ni-gcse-hist-studies-c3', 'The result or effect of an event or decision is called its [[1]].', [['consequence', 'effect', 'result']], 'A consequence is an outcome or result that follows from an event or decision.'),
          match('xq-ni-gcse-hist-studies-c4', 'Match each term to its meaning.', ['Cause', 'Consequence', 'Evidence'], ['Proof or information used to support a claim', 'What happens as a result of an event', 'A factor that makes something happen'], [2, 1, 0], 'A cause makes something happen, a consequence is what happens as a result, and evidence is the information that supports a claim.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-hist-studies-b1', 'Which phrase shows good historical judgement?', ['It happened because it did.', 'The main cause was… because the evidence shows…', 'I think so.', 'Everyone agrees it happened.'], 1, 'A judgement gives a clear view and backs it with evidence and reasoning.'),
        fill('xq-ni-gcse-hist-studies-b2', 'A source’s [[1]] means who made it, when and where.', [['origin']], 'Origin is the person, time and place behind a source.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-geography',
    topic: {
      id: 'ni-gcse-geog-physical',
      title: 'Physical geography',
      strand: 'Geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain rivers, coasts, weather and ecosystems, and name the processes and landforms they create.',
      objectives: ['Explain landscapes, weather, rivers and ecosystems.'],
      lessons: [
        {
          id: 'xl-ni-gcse-geog-physical',
          title: 'Rivers, coasts, weather and ecosystems',
          subtitle: 'Processes and landforms of the physical world',
          objective: 'Explain how rivers, coasts, weather and ecosystems work, and name the main processes and landforms they create.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Erosion', meaning: 'The wearing away and removal of rock and soil by water, ice, wind or waves.' },
            { term: 'Deposition', meaning: 'The laying down of material when water or wind slows down and loses energy.' },
            { term: 'Ecosystem', meaning: 'A community of living things and the non-living environment they depend on.' },
          ],
          flashcards: [
            fc('How does a waterfall form?', 'Hard rock lies above soft rock. Water undercuts the soft rock to form a plunge pool, the overhang collapses, and the waterfall retreats upstream to leave a gorge.'),
            fc('What is longshore drift?', 'The zigzag movement of sand and pebbles along a coast, moved up the beach by swash and back down by gravity.'),
          ],
          pages: [
            pg('ni-gcse-geog-physical-1', 'teach', 'Rivers, coasts, weather and ecosystems', {
              tutorLine: 'I am Terra. Let us look at how water, waves and weather shape the land, and how living things depend on each other.',
              blocks: [
                p('**Rivers** wear away rock and carry material downstream. In the upper course, vertical erosion cuts steep, V-shaped valleys. In the middle and lower course, the river bends from side to side. Erosion happens on the **outer bend**, where the water flows fastest, and **deposition** happens on the inner bend. This builds meanders and, over time, floodplains.'),
                p('Along a **coast**, waves erode rock by hydraulic action (air and water forced into cracks), corrasion (the load scrapes the cliff), attrition (rocks knock together and wear smaller) and solution. **Longshore drift** carries sand and pebbles along the shore in a zigzag. Where the coast changes direction, sheltered water slows and drops its load to form a **spit**.'),
                p('**Weather** in Northern Ireland is influenced by the Atlantic Ocean. Low-pressure **depressions** bring wind and rain. High-pressure **anticyclones** usually bring calm, dry weather. Air masses arriving from the Atlantic are mild and moist, which helps grass grow well.'),
                p('In an **ecosystem**, green plants (producers) make food using sunlight. Animals (consumers) eat plants or other animals. Decomposers such as fungi and bacteria break down dead material and return nutrients to the soil. **Interdependence** means the living things depend on each other and on their habitat, such as a woodland, a lake or an upland bog.'),
                key('Erosion happens where water moves fastest; deposition happens where it slows. On a meander, the outer bend erodes and the inner bend deposits.', 'Remember'),
              ],
            }),
            pg('ni-gcse-geog-physical-2', 'example', 'Working it out', {
              blocks: [
                eg('Explain how a waterfall forms.', ['Hard rock lies above a layer of soft rock.', 'Flowing water undercuts the soft rock, creating a plunge pool.', 'The hard rock above is left overhanging and eventually collapses.', 'The waterfall moves upstream, leaving a steep gorge behind it.'], 'Undercutting, collapse and retreat leave a waterfall and gorge.'),
                eg('Why does a meander bend get wider over time?', ['The fastest flow is on the outer bend, so erosion is strongest there.', 'An undercut river cliff forms on the outer bend.', 'On the inner bend the water is slower, so material is deposited as a slip-off slope.', 'Repeated erosion and deposition make the bend more curved.'], 'Erosion on the outer bend and deposition on the inner bend widen the meander.'),
                tip('Use process words in answers: erosion, transportation, deposition. Then name the landform they create.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-geog-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-geog-physical-p1', 'On which part of a meander does erosion happen most?', ['The inner bend', 'The outer bend', 'The floodplain', 'The river mouth'], 1, 'Water flows fastest on the outer bend of a meander, so erosion is strongest there.'),
                tf('xq-ni-gcse-geog-physical-p2', 'A high-pressure anticyclone usually brings dry, calm weather.', true, 'High pressure pushes air downwards, which discourages clouds and rain, so weather is usually calm and dry.'),
                fill('xq-ni-gcse-geog-physical-p3', 'The zigzag movement of pebbles along a beach is called longshore [[1]].', [['drift']], 'Longshore drift moves material up the beach with the swash and back down the beach with gravity.'),
              ],
            }),
            pg('ni-gcse-geog-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-geog-physical-q1', 'Which process forms a V-shaped valley in a river’s upper course?', ['Deposition', 'Vertical erosion', 'Longshore drift', 'Attrition only'], 1, 'In the upper course, the river cuts downwards by vertical erosion, forming a steep V-shaped valley.'),
                match('xq-ni-gcse-geog-physical-q2', 'Match each process to its description.', ['Hydraulic action', 'Attrition', 'Deposition'], ['Rocks knock together and wear smaller', 'The river drops its load as it slows', 'Air and water forced into cracks break up the rock'], [2, 0, 1], 'Hydraulic action breaks rock with air and water forced into cracks. Attrition wears rocks smaller as they knock together. Deposition happens when water slows and drops its load.'),
                order('xq-ni-gcse-geog-physical-q3', 'Put the stages of a meander’s slow flow and fast flow in order from the inner bend process to the landform.', ['Erosion cuts into the outer bank', 'Water slows on the inner bend', 'A curved meander develops', 'Deposition builds a slip-off slope'], [1, 3, 0, 2], 'On the inner bend water slows and deposits a slip-off slope; erosion on the outer bend cuts the bank, and the meander curves more.'),
              ],
              blocks: [key('Rivers and coasts erode, transport and deposit material. Weather depends on air pressure and air masses, and ecosystems depend on producers, consumers and decomposers.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical geography',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-geog-physical-c1', 'Which landform is formed by deposition along a coast?', ['A stack', 'A spit', 'A gorge', 'An arch'], 1, 'A spit is built from material deposited by longshore drift in sheltered water. Stacks, arches and gorges are formed mainly by erosion.'),
          tf('xq-ni-gcse-geog-physical-c2', 'In a food chain, producers make their own food using energy from sunlight.', true, 'Green plants are producers. They use sunlight in photosynthesis to make their own food.'),
          fill('xq-ni-gcse-geog-physical-c3', 'Fungi and bacteria that break down dead material are called [[1]].', [['decomposers']], 'Decomposers break down dead plants and animals and return nutrients to the soil.'),
          match('xq-ni-gcse-geog-physical-c4', 'Match each term to its meaning.', ['Depression', 'Anticyclone', 'Ecosystem'], ['A community of living things and their environment', 'A low-pressure weather system that often brings wind and rain', 'A high-pressure weather system that often brings calm, dry weather'], [1, 2, 0], 'A depression is low pressure with unsettled weather. An anticyclone is high pressure with calm, dry weather. An ecosystem is the living community and its environment.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-geog-physical-b1', 'Which wave process forces air and water into cracks in a cliff?', ['Hydraulic action', 'Deposition', 'Transportation', 'Condensation'], 0, 'Hydraulic action is the force of air and water squeezed into cracks by waves, which breaks up the rock.'),
        fill('xq-ni-gcse-geog-physical-b2', 'Air masses coming from the Atlantic bring mild, [[1]] weather to Northern Ireland.', [['moist', 'wet']], 'The Atlantic air mass is mild and moist, which gives plenty of rain and helps grass grow well.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-geography',
    topic: {
      id: 'ni-gcse-geog-human',
      title: 'Human geography and fieldwork',
      strand: 'Geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain population change, settlement patterns, development indicators and the steps of a geographical fieldwork enquiry.',
      objectives: ['Explain population, settlement, development and carry out fieldwork.'],
      lessons: [
        {
          id: 'xl-ni-gcse-geog-human',
          title: 'Population, settlement, development and fieldwork',
          subtitle: 'People, places and geographical enquiry',
          objective: 'Explain population change, settlement patterns and development indicators, and describe the steps of a fieldwork enquiry.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Natural increase', meaning: 'The birth rate minus the death rate of a population.' },
            { term: 'Push factor', meaning: 'A reason that makes people leave a place, such as war or a lack of jobs.' },
            { term: 'Primary data', meaning: 'Information collected first-hand by the geographer, such as a survey or a measurement.' },
          ],
          flashcards: [
            fc('How do you calculate natural increase?', 'Birth rate minus death rate.'),
            fc('What three things does the Human Development Index combine?', 'Income, education and life expectancy.'),
          ],
          pages: [
            pg('ni-gcse-geog-human-1', 'teach', 'People, places and development', {
              tutorLine: 'I am Terra. Human geography looks at where people live, why they move, and how countries develop.',
              blocks: [
                p('**Population** changes through births, deaths and migration. **Natural increase** is the birth rate minus the death rate. A **population pyramid** shows the age and sex structure of a country. People **migrate** when push factors (war, poverty, few jobs) drive them away and pull factors (work, safety, family, education) attract them.'),
                ul(['Settlement patterns: **nucleated** (houses clustered around a centre), **linear** (along a road or river) and **dispersed** (scattered farms).', 'Towns have land use zones: the Central Business District (CBD), the inner city, the suburbs and the rural–urban fringe.', '**Counter-urbanisation** is the movement of people from towns to the countryside, often for more space.']),
                p('**Development** is measured with indicators such as GDP per capita and the **Human Development Index (HDI)**. The HDI combines income, education and life expectancy because money alone does not show how well people live. The **development gap** has many causes, including trade, debt, conflict, health, education and natural hazards.'),
                key('Development is more than income. The HDI combines income, education and life expectancy.', 'Remember'),
                tip('A common mistake is to treat one indicator as the whole story. A country can have a high income from oil and still have a lower HDI, or a modest income with high life expectancy.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-geog-human-2', 'example', 'Working it out', {
              blocks: [
                eg('A country has a birth rate of 30 per 1,000 and a death rate of 10 per 1,000. What is its natural increase?', ['Natural increase = birth rate − death rate.', '= 30 − 10.', '= 20 per 1,000 people each year.'], '20 per 1,000 per year'),
                eg('How would you plan a fieldwork enquiry into how a river’s velocity changes downstream?', ['Start with an enquiry question or hypothesis, such as “Velocity increases downstream”.', 'Choose several sites along the river and measure velocity at each site, for example with a float and a tape measure.', 'Use the same method and sampling at every site, and note risks such as slippery banks.', 'Record the results, present them in a graph, conclude whether the hypothesis was supported, and evaluate the limits of the enquiry.'], 'Plan sites and methods, collect data safely, present results, then conclude and evaluate.'),
                tip('A good evaluation names real limits, such as limited time, few sites or weather affecting results, and suggests how to improve the enquiry.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-geog-human-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-geog-human-p1', 'Which factor is a pull factor for migration?', ['War in the home country', 'Better-paid jobs in the new country', 'Famine', 'A natural disaster'], 1, 'Better-paid jobs attract people to a new place, so this is a pull factor. War, famine and disasters push people away.'),
                tf('xq-ni-gcse-geog-human-p2', 'The Human Development Index combines income, education and life expectancy.', true, 'The HDI brings together income, education and life expectancy to give a broader picture of development than income alone.'),
                fill('xq-ni-gcse-geog-human-p3', 'Houses clustered around a village centre show a [[1]] settlement pattern.', [['nucleated', 'clustered']], 'A nucleated settlement has houses grouped closely together, often around a centre such as a church or crossroads.'),
              ],
            }),
            pg('ni-gcse-geog-human-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-geog-human-q1', 'Which is the best example of primary data in a geography fieldwork enquiry?', ['A textbook table of rainfall totals', 'Counts of pedestrians you recorded in the town centre', 'A website summary of census data', 'A newspaper article'], 1, 'Primary data is collected first-hand by the geographer, so your own pedestrian counts are primary data. The other sources are secondary data.'),
                match('xq-ni-gcse-geog-human-q2', 'Match each term to its meaning.', ['Natural increase', 'Push factor', 'HDI'], ['A measure of development combining income, education and life expectancy', 'Birth rate minus death rate', 'A reason that makes people leave a place'], [1, 2, 0], 'Natural increase is birth rate minus death rate. A push factor makes people leave a place. The HDI combines income, education and life expectancy.'),
                order('xq-ni-gcse-geog-human-q3', 'Put the stages of a fieldwork enquiry in order.', ['Draw conclusions and evaluate the enquiry', 'Ask an enquiry question or set a hypothesis', 'Present the data in graphs or maps', 'Collect data using a sampling method'], [1, 3, 2, 0], 'First set the enquiry question or hypothesis, then collect data, present it, and finally conclude and evaluate.'),
              ],
              blocks: [key('Population change depends on births, deaths and migration. Development is measured with several indicators, and fieldwork follows a clear enquiry cycle.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Human geography and fieldwork',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-geog-human-c1', 'A country has a birth rate of 12 and a death rate of 9 per 1,000. What is its natural increase?', ['3 per 1,000', '21 per 1,000', '1.3 per 1,000', '108 per 1,000'], 0, 'Natural increase = birth rate − death rate = 12 − 9 = 3 per 1,000 people each year.'),
          tf('xq-ni-gcse-geog-human-c2', 'A nucleated settlement has houses clustered together around a centre.', true, 'Nucleated settlements are clustered, often around a church, crossroads or market place.'),
          fill('xq-ni-gcse-geog-human-c3', 'A factor that makes people want to move to a new place is called a [[1]] factor.', [['pull']], 'A pull factor attracts people to a new place, such as work, safety or family.'),
          match('xq-ni-gcse-geog-human-c4', 'Match each land use zone to its description.', ['Central Business District (CBD)', 'Suburbs', 'Rural–urban fringe'], ['Housing on the edge of a town, near open countryside', 'The centre of a town, with shops, offices and high land values', 'The outer edge where town meets countryside'], [1, 0, 2], 'The CBD is the town centre with shops and offices. The suburbs are mainly residential areas. The rural–urban fringe is the outer edge where the town meets the countryside.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-geog-human-b1', 'Which of these is a push factor?', ['High wages', 'Good schools', 'Unemployment with no work', 'Family already living there'], 2, 'Unemployment pushes people away from a place because they cannot find work.'),
        fill('xq-ni-gcse-geog-human-b2', 'The measure that combines income, education and life expectancy is the Human [[1]] Index.', [['development']], 'The Human Development Index, or HDI, combines income, education and life expectancy.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-computing',
    topic: {
      id: 'ni-gcse-dt-systems',
      title: 'Digital systems and data',
      strand: 'Digital technology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe computer hardware, binary data, networks and common cyber threats, and explain how to defend against them.',
      objectives: ['Describe digital systems, data representation, networks and cybersecurity.'],
      lessons: [
        {
          id: 'xl-ni-gcse-dt-systems',
          title: 'Digital systems, data and cybersecurity',
          subtitle: 'Hardware, binary, networks and staying safe online',
          objective: 'Describe computer systems, convert between binary and denary, explain how networks work, and identify common cyber threats and defences.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'CPU', meaning: 'The central processing unit, which fetches, decodes and executes instructions.' },
            { term: 'Pixel', meaning: 'A small dot of colour in a digital image.' },
            { term: 'Encryption', meaning: 'Scrambling data so that only someone with the key can read it.' },
          ],
          flashcards: [
            fc('How many bits are in one byte?', '8 bits.'),
            fc('What is the difference between RAM and ROM?', 'RAM is temporary memory that clears when the power is off; ROM keeps its data without power.'),
          ],
          pages: [
            pg('ni-gcse-dt-systems-1', 'teach', 'How digital systems work', {
              tutorLine: 'I am Byte. Let us look inside a computer, see how it stores data, and find out how networks and cyber attacks work.',
              blocks: [
                p('A **digital system** takes inputs, processes them and gives outputs. The **CPU** (central processing unit) carries out instructions in a cycle: fetch, decode, execute. **RAM** holds the programs and data in use, but loses them when the power is off. **ROM** and flash storage keep their data without power.'),
                p('Computers store all data as **binary** digits, 0 and 1. In denary (base 10) each place is worth ten times the one before; in binary (base 2) each place is worth twice the one before: 128, 64, 32, 16, 8, 4, 2, 1. Data sizes grow in steps of 1,000: 8 bits = 1 byte, 1,000 bytes = 1 kilobyte (KB), 1,000 KB = 1 megabyte (MB), and so on. Text uses codes such as **ASCII** or **Unicode**; images are grids of **pixels**; sound is stored as samples.'),
                p('A **network** connects devices so that they can share data and resources. A **LAN** covers a small area, such as one school. A **WAN** covers a large area, such as a country. Devices follow agreed rules called **protocols**. Data is split into **packets** that travel across the internet and are put back together at the destination. A **router** sends packets between networks, and a **switch** sends them to the right device inside a LAN.'),
                ul(['**Malware** is harmful software, such as viruses, worms, ransomware and spyware.', '**Phishing** tricks people into giving away passwords or bank details through fake messages.', '**Defences**: strong unique passwords and two-factor authentication, software updates, firewalls, antivirus software, encryption and regular backups.', '**Common mistake**: calling all storage “memory”. RAM is temporary and clears when the power is off; a hard drive or flash drive keeps its data.']),
                key('Keep data safe: use strong passwords, install updates, avoid suspicious links, and back up important files.', 'Remember'),
              ],
            }),
            pg('ni-gcse-dt-systems-2', 'example', 'Working with binary and data', {
              blocks: [
                eg('Convert the binary number 00101010 to denary.', ['Write the place values of the 1 bits: 32, 8 and 2.', 'Add them: 32 + 8 + 2 = 42.', 'So 00101010 in binary equals 42 in denary.'], '42'),
                eg('How many bytes are in 3 kilobytes (using 1 KB = 1,000 bytes)?', ['1 KB = 1,000 bytes.', '3 KB = 3 × 1,000 = 3,000 bytes.'], '3,000 bytes'),
                tip('For binary conversion, list the place values from 128 down to 1 and add the values where there is a 1. Check by adding the values back.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-dt-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-dt-systems-p1', 'Which part of a computer carries out instructions?', ['RAM', 'CPU', 'Hard drive', 'Monitor'], 1, 'The CPU, or central processing unit, fetches, decodes and executes instructions.'),
                tf('xq-ni-gcse-dt-systems-p2', 'RAM keeps its data when the computer is switched off.', false, 'RAM is volatile memory, so it loses its data when the power is switched off.'),
                num('xq-ni-gcse-dt-systems-p3', 'What is the denary value of the binary number 00001010?', 10, 'The 8 and 2 columns contain a 1, so 8 + 2 = 10.', { hint: 'The 8 and 2 columns are on.' }),
              ],
            }),
            pg('ni-gcse-dt-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-dt-systems-q1', 'Which protocol is used to send web pages securely?', ['HTTP', 'HTTPS', 'FTP', 'SMTP'], 1, 'HTTPS is HTTP with encryption, so web pages are sent securely.'),
                match('xq-ni-gcse-dt-systems-q2', 'Match each device or threat to its description.', ['Router', 'Switch', 'Phishing'], ['A fake message that tricks you into giving personal details', 'Sends data between different networks', 'Sends data to the correct device inside a local network'], [1, 2, 0], 'A router joins networks together. A switch directs data inside a LAN. Phishing is a fake message used to steal personal details.'),
                fill('xq-ni-gcse-dt-systems-q3', 'The process of scrambling data so that only someone with the key can read it is called [[1]].', [['encryption']], 'Encryption scrambles data so that it can only be read by someone who has the key.'),
              ],
              blocks: [key('Digital systems store data as binary, send it in packets across networks, and need layers of defence to stay safe from cyber threats.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Digital systems and data',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-dt-systems-c1', 'How many bits are there in one byte?', ['4', '8', '16', '32'], 1, 'One byte is made of 8 bits.'),
          tf('xq-ni-gcse-dt-systems-c2', 'A LAN covers a small area such as a single school.', true, 'A Local Area Network covers a small area such as a school, office or home.'),
          num('xq-ni-gcse-dt-systems-c3', 'What is the denary value of the binary number 00001101?', 13, 'The 8, 4 and 1 columns contain a 1, so 8 + 4 + 1 = 13.'),
          match('xq-ni-gcse-dt-systems-c4', 'Match each term to its meaning.', ['Malware', 'Firewall', 'Backup'], ['A copy of data kept separately in case the original is lost', 'Software designed to harm or steal from a computer system', 'Software or hardware that filters harmful network traffic'], [1, 2, 0], 'Malware is harmful software. A firewall filters network traffic. A backup is a separate copy of data kept in case the original is lost.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-dt-systems-b1', 'Which is the strongest password?', ['password123', 'Flareon', 'T7#kQ!9vLm2@', '123456'], 2, 'A long password with a mix of upper-case and lower-case letters, numbers and symbols is much harder to guess than a common word or a number pattern.'),
        fill('xq-ni-gcse-dt-systems-b2', 'Binary digits are either 0 or [[1]].', [['1']], 'Binary uses only two digits, 0 and 1.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-computing',
    topic: {
      id: 'ni-gcse-dt-programming',
      title: 'Programming and development',
      strand: 'Digital technology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan programs with algorithms, use variables, selection and loops, and test and debug solutions with different types of data.',
      objectives: ['Design, develop and test programs and digital solutions.'],
      lessons: [
        {
          id: 'xl-ni-gcse-dt-programming',
          title: 'Designing, writing and testing programs',
          subtitle: 'From algorithms to tested code',
          objective: 'Plan a program with an algorithm, use variables, selection and loops, and test and debug it with normal, boundary and erroneous data.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A step-by-step set of instructions for solving a problem.' },
            { term: 'Selection', meaning: 'A control structure that chooses between paths using a condition, such as if and else.' },
            { term: 'Logic error', meaning: 'A mistake where the program runs but gives the wrong result.' },
          ],
          flashcards: [
            fc('What are the three control structures in programming?', 'Sequence, selection and iteration.'),
            fc('What is boundary data?', 'Data at the edge of the valid range, such as the lowest or highest allowed value.'),
          ],
          pages: [
            pg('ni-gcse-dt-programming-1', 'teach', 'From problem to program', {
              tutorLine: 'I am Byte. Every good program starts with a plan. Let us design, write and test one together.',
              blocks: [
                p('**Programming** starts with a problem. Break it into steps called an **algorithm**, planned with **pseudocode** or a **flowchart**. Then write the code, test it and fix any errors. Programs use **variables** to store values: **integer** (whole numbers), **real** (decimals), **string** (text), **character** (one character) and **Boolean** (true or false). Give each variable a meaningful name.'),
                ul(['**Sequence**: instructions run in order, one after another.', '**Selection**: a condition chooses which path to take, using if…else.', '**Iteration**: a loop repeats instructions, either a fixed number of times or until a condition changes.']),
                code('total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)', 'This loop repeats for i = 1, 2, 3 and 4, so the program adds 1 + 2 + 3 + 4 and prints 10.', 'python'),
                p('**Testing** compares what a program does with what it should do. Use **normal** data (typical, valid), **boundary** data (at the edge of the valid range) and **erroneous** data (invalid, which should be rejected). There are three kinds of error: **syntax** errors break the rules of the language, so the program will not run; **logic** errors let it run but give the wrong result; **runtime** errors crash the program while it is running. A common mistake is to test only with valid data: boundary and erroneous data often find the bugs that normal data misses.'),
                key('Every program should be tested with normal, boundary and erroneous data.', 'Remember'),
              ],
            }),
            pg('ni-gcse-dt-programming-2', 'example', 'Working it out', {
              blocks: [
                eg('A program checks whether a test score is a pass (40 or more). Which test data would you choose?', ['Normal data for a pass: 60, a typical score.', 'Boundary data: 39 (the highest fail) and 40 (the lowest pass).', 'Erroneous data: −5 or “abc”, which are outside the valid range.', 'All three kinds check that the condition works correctly.'], 'Normal: 60. Boundary: 39 and 40. Erroneous: −5.'),
                eg('A program should print the average of 4 and 6, which is 5, but it prints 24. What kind of error is this?', ['The program ran to the end without crashing, so it is not a runtime error.', 'The language rules were not broken, so it is not a syntax error.', 'It multiplied the numbers instead of adding and dividing, so the output is wrong.', 'This is a logic error.'], 'A logic error: the program runs but gives the wrong answer.'),
                tip('Read pseudocode aloud step by step using simple numbers to check an algorithm before you code it.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-dt-programming-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-dt-programming-p1', 'Which control structure chooses between two paths using a condition?', ['Sequence', 'Selection', 'Iteration', 'Assignment'], 1, 'Selection, such as an if…else statement, chooses between paths using a condition.'),
                tf('xq-ni-gcse-dt-programming-p2', 'A syntax error stops a program from running.', true, 'A syntax error breaks the rules of the programming language, so the program cannot run until the error is fixed.'),
                fill('xq-ni-gcse-dt-programming-p3', 'A loop that repeats instructions is an example of [[1]].', [['iteration', 'repetition', 'looping']], 'Iteration means repeating instructions, usually with a loop.'),
              ],
            }),
            pg('ni-gcse-dt-programming-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-dt-programming-q1', 'Which data type is best for storing whether a light is on or off?', ['Integer', 'String', 'Boolean', 'Real'], 2, 'A Boolean variable stores only true or false, which fits a light that is either on or off.'),
                order('xq-ni-gcse-dt-programming-q2', 'Put the stages of program development in order.', ['Write the code', 'Analyse the problem', 'Test and evaluate the solution', 'Design the algorithm'], [1, 3, 0, 2], 'First analyse the problem, then design the algorithm, then write the code, and finally test and evaluate the solution.'),
                fill('xq-ni-gcse-dt-programming-q3', 'A value at the edge of the valid range, such as 40 for the lowest pass mark, is called [[1]] data.', [['boundary']], 'Boundary data sits exactly at the edge of the valid range and helps find off-by-one errors.'),
              ],
              blocks: [key('Plan with algorithms, use sequence, selection and iteration, and test with normal, boundary and erroneous data to catch syntax, logic and runtime errors.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Programming and development',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-dt-programming-c1', 'What is a runtime error?', ['An error where the program fails to run because a language rule is broken', 'An error that crashes the program while it is running', 'An error where the program runs but gives the wrong answer', 'A mistake in the user guide'], 1, 'A runtime error happens while the program is running and usually crashes it, for example dividing by zero.'),
          tf('xq-ni-gcse-dt-programming-c2', 'A logic error means the program runs but gives the wrong answer.', true, 'A logic error lets the program run to the end, but the result is not what was intended.'),
          multi('xq-ni-gcse-dt-programming-c3', 'Which two are good pieces of test data for a program that accepts ages from 5 to 16?', ['10', '5', '25', '−3'], [0, 1], '10 is normal data and 5 is boundary data. 25 and −3 are outside the valid range, so they are erroneous data.'),
          fill('xq-ni-gcse-dt-programming-c4', 'Plan a program using pseudocode or a [[1]].', [['flowchart', 'flow chart']], 'A flowchart or pseudocode helps you plan the steps of an algorithm before writing code.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-dt-programming-b1', 'Which loop repeats a fixed number of times?', ['A counted loop', 'A conditional loop', 'An if statement', 'A variable'], 0, 'A counted loop, such as a for loop, repeats a set number of times. A conditional loop repeats until a condition changes.'),
        fill('xq-ni-gcse-dt-programming-b2', 'A variable that stores text such as “hello” has the data type [[1]].', [['string', 'text']], 'A string stores text, which can be letters, numbers or symbols.'),
      ],
    },
  },
];
