import { course, eg, fc, fill, key, match, mcq, multi, ol, order, p, pg, REVIEW_DATE, table, tf, tip, warn, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-geography', 'edexcel-gcse-geography', 'ocr-gcse-geography'];
const SPEC_REFS = (aqa: string, edexcel: string, ocr: string) => ({ 'aqa-gcse-geography': aqa, 'edexcel-gcse-geography': edexcel, 'ocr-gcse-geography': ocr });

export const engKs4Geography: Course = course({
  id: 'eng-ks4-geography',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'geography',
  title: 'GCSE Geography',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'GCSE physical and human geography: river landscapes, ecosystems, a changing urban world and geographical fieldwork skills. Mapped to AQA, Pearson Edexcel and OCR.',
  tutorId: 'terra',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-geography-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'gcse-river-landscapes',
      title: 'River landscapes',
      strand: 'Physical geography — UK landscapes',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on how rivers shape the land: drainage basins, erosion and transportation, and the landforms they create.',
      objectives: [
        'Describe the key features of a drainage basin and the long profile of a river.',
        'Explain the four processes of erosion and the four processes of transportation.',
        'Explain the formation of waterfalls, gorges, meanders, oxbow lakes and floodplains.',
      ],
      skills: ['Explaining processes in sequence', 'Using geographical vocabulary', 'Interpreting landforms'],
      specRefs: SPEC_REFS('Paper 1: UK physical landscapes — river landscapes in the UK', 'Paper 1: UK physical landscapes — river landscapes', 'Landscapes of the UK — river landscapes'),
      lessons: [
        {
          id: 'gcse-river-processes',
          title: 'Drainage basins and river processes',
          subtitle: 'How rivers shape the land',
          objective: 'Describe the features of a drainage basin and explain the processes of erosion and transportation.',
          minutes: 9,
          tutorId: 'terra',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Drainage basin', meaning: 'The area of land drained by a river and its tributaries.' },
            { term: 'Watershed', meaning: 'The boundary of a drainage basin, usually a ridge of higher land.' },
            { term: 'Hydraulic action', meaning: 'Erosion caused by the force of moving water forcing air into cracks in the rock.' },
            { term: 'Abrasion', meaning: 'Erosion caused by rocks and sediment scraping against the river bed and banks.' },
            { term: 'Attrition', meaning: 'Erosion caused by rocks colliding with each other and becoming smaller and rounder.' },
          ],
          flashcards: [fc('Name the four processes of erosion.', 'Hydraulic action, abrasion, attrition and solution.'), fc('Name the four processes of transportation.', 'Traction, saltation, suspension and solution.'), fc('What is a watershed?', 'The boundary of a drainage basin, usually a ridge of higher land.')],
          pages: [
            pg('ge1-p1', 'teach', 'The drainage basin', {
              tutorLine: 'Hello, I’m Terra! Rivers are constantly reshaping the land. First let’s map out where a river begins, where it ends and what it carries.',
              blocks: [
                p('A river flows through a **drainage basin**: the area of land drained by the river and all its tributaries. The boundary of the basin is the **watershed**, usually a ridge of high land.'),
                table(['Feature', 'Meaning'], [['Source', 'Where the river begins, often in upland areas'], ['Course', 'The path of the river from source to mouth'], ['Tributary', 'A smaller river or stream that joins the main river'], ['Confluence', 'The point where two rivers meet'], ['Mouth', 'Where the river enters the sea or a lake'], ['Watershed', 'The boundary of the drainage basin']]),
                p('The **long profile** of a river shows its height above sea level along its course. It is steep and narrow near the source (upper course) and becomes flatter and wider towards the mouth (lower course).'),
                key('Water flows downhill from the source to the mouth, collecting water from tributaries along the way.', 'The big picture'),
              ],
            }),
            pg('ge1-p2', 'teach', 'Erosion and transportation', {
              tutorLine: 'A river wears away rock and carries the pieces away. Geographers have careful names for each process.',
              blocks: [
                table(['Erosion process', 'How it works'], [['Hydraulic action', 'The force of moving water forces air into cracks in the river bed and banks; the air is compressed and eventually shatters the rock'], ['Abrasion', 'Rocks and sediment carried by the river scrape and grind against the bed and banks, wearing them away'], ['Attrition', 'Rocks collide with each other, breaking into smaller, rounder pieces'], ['Solution', 'Soluble rocks, such as limestone and chalk, are dissolved in the water']]),
                table(['Transportation process', 'How sediment moves'], [['Traction', 'Large rocks are rolled along the river bed'], ['Saltation', 'Small stones bounce along the river bed'], ['Suspension', 'Fine particles such as silt are carried within the water'], ['Solution', 'Dissolved minerals are carried unseen in the water']]),
                tip('To remember transportation in order of particle size: Traction (biggest, rolling) → Saltation (bouncing) → Suspension (floating) → Solution (dissolved).', 'Memory helper'),
                eg('Example: waterfall erosion', ['The river falls over hard rock onto softer rock below.', 'Hydraulic action and abrasion wear away the soft rock, creating a plunge pool.', 'Smaller rocks in the plunge pool abrade the rock, while attrition makes them rounder.'], 'Erosion is strongest where the water has most energy.'),
              ],
            }),
            pg('ge1-p3', 'practice', 'Your turn', {
              questions: [
                match('ge1-p1q', 'Match each erosion process to its description.', ['Hydraulic action', 'Abrasion', 'Attrition', 'Solution'], ['Rocks scrape against the river bed and banks', 'Moving water forces air into cracks and shatters rock', 'Soluble rocks are dissolved in the water', 'Rocks collide and break into smaller, rounder pieces'], [1, 0, 3, 2], 'Hydraulic action — air forced into cracks; abrasion — scraping; attrition — rocks colliding; solution — dissolving.'),
                mcq('ge1-p2q', 'Which erosion process wears away the river bed when stones scrape along it?', ['Abrasion', 'Hydraulic action', 'Attrition', 'Solution'], 0, 'Abrasion is the grinding effect of rocks scraping against the bed and banks.'),
                fill('ge1-p3q', 'The boundary of a drainage basin is called the [[1]].', [['watershed', 'divide']], 'The watershed is the boundary of a drainage basin, usually high land.'),
              ],
            }),
            pg('ge1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ge1-q1', 'A tributary is a smaller river that joins a larger river.', true, 'A tributary is a smaller river or stream that joins the main river.'),
                mcq('ge1-q2', 'Which transportation process describes small stones bouncing along the river bed?', ['Saltation', 'Traction', 'Suspension', 'Solution'], 0, 'Saltation is when small stones bounce along the river bed.'),
              ],
              blocks: [key('Erosion: hydraulic action, abrasion, attrition, solution. Transportation: traction, saltation, suspension, solution.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-river-landforms',
          title: 'River landforms: erosion and deposition',
          subtitle: 'Waterfalls, meanders and floodplains',
          objective: 'Explain how waterfalls, gorges, meanders, oxbow lakes, floodplains and levees are formed by erosion and deposition.',
          minutes: 10,
          tutorId: 'terra',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Plunge pool', meaning: 'A deep pool at the base of a waterfall, formed by erosion.' },
            { term: 'Gorge', meaning: 'A narrow, steep-sided valley formed as a waterfall retreats upstream.' },
            { term: 'Meander', meaning: 'A bend or loop in a river’s course.' },
            { term: 'Oxbow lake', meaning: 'A curved lake formed when a river cuts through the neck of a meander.' },
            { term: 'Floodplain', meaning: 'The flat area of land beside a river that floods regularly and is built up by deposited sediment.' },
            { term: 'Levee', meaning: 'A raised bank of sediment along the edge of a river.' },
          ],
          flashcards: [fc('How does a waterfall form?', 'Hard rock lies over soft rock. Soft rock is eroded by hydraulic action and abrasion, creating a plunge pool and undercutting the hard rock. The overhang collapses and the waterfall retreats, forming a gorge.'), fc('Where does erosion and deposition happen on a meander?', 'Erosion on the outer bend where the water is fastest; deposition on the inner bend where the water is slower.'), fc('What is an oxbow lake?', 'A lake formed when a river cuts through the narrow neck of a meander, leaving the loop cut off.')],
          pages: [
            pg('ge2-p1', 'teach', 'Waterfalls and gorges', {
              tutorLine: 'Now let’s follow the river downhill and see what erosion builds — and destroys. First, waterfalls.',
              blocks: [
                eg('How a waterfall forms', ['A band of hard rock lies above a layer of softer rock.', 'The river flows over the hard rock and falls onto the soft rock below.', 'Hydraulic action and abrasion erode the soft rock, creating a deep plunge pool.', 'This undercuts the hard rock so that it is left overhanging.', 'The unsupported overhang eventually collapses.', 'The waterfall moves upstream (retreats), leaving a steep-sided gorge in its place.'], 'Plunge pool → undercutting → collapse → retreat → gorge'),
                key('A waterfall forms where hard rock overlies soft rock. Undercutting and collapse make the waterfall retreat, leaving a gorge.', 'Waterfall formation'),
                tip('In exam answers, use the phrase “this process repeats” to explain how the waterfall retreats and the gorge forms.', 'Exam tip'),
              ],
            }),
            pg('ge2-p2', 'teach', 'Meanders, oxbow lakes and floodplains', {
              blocks: [
                p('In the middle and lower course, the river bends from side to side. Each bend is a **meander**. The fastest flow is on the **outside** of the bend, where lateral erosion makes the river bank steeper. On the **inside** of the bend the water is slower, so deposition builds up a gentle slip-off slope.'),
                eg('How an oxbow lake forms', ['Erosion on the outside bends makes the neck of a meander narrower and narrower.', 'During a flood, the river cuts through the narrow neck.', 'The river now takes the shorter, straighter route.', 'The old loop is left behind as an oxbow lake, which eventually silts up.'], 'Meander neck cut through → oxbow lake'),
                p('When a river floods, it spreads over the surrounding land and loses energy, so it deposits sediment. Over many floods this builds a flat **floodplain**. Coarse sediment is dropped first, close to the channel, building up raised banks called **levees**.'),
                key('Erosion dominates the outer bend and the waterfall; deposition dominates the inner bend, the floodplain and levees.', 'Erosion vs deposition'),
              ],
            }),
            pg('ge2-p3', 'practice', 'Your turn', {
              questions: [
                order('ge2-p1q', 'Put these stages of waterfall formation in the correct order.', ['The overhanging hard rock collapses', 'Hard rock overlies soft rock', 'A deep plunge pool is eroded into the soft rock', 'The waterfall retreats upstream, forming a gorge', 'The soft rock is undercut'], [1, 4, 2, 0, 3], 'Hard rock over soft rock → soft rock eroded into a plunge pool → undercutting → collapse → retreat upstream, leaving a gorge.'),
                mcq('ge2-p2q', 'On a meander, where does deposition mainly happen?', ['On the inside of the bend where the water is slower', 'On the outside of the bend where the water is fastest', 'In the middle of the channel', 'At the source of the river'], 0, 'Water is slower on the inside of the bend, so it drops its sediment there.'),
                written('ge2-p3q', 'Explain how a waterfall forms.', 4, [
                  { text: 'Hard rock overlies softer rock.', accepted: ['hard rock', 'soft rock', 'harder rock', 'softer rock'] },
                  { text: 'Hydraulic action and/or abrasion erode the soft rock, forming a plunge pool.', accepted: ['plunge pool', 'hydraulic', 'abrasion', 'eroded', 'erosion'] },
                  { text: 'The soft rock is undercut and the hard rock overhangs.', accepted: ['undercut', 'overhang', 'unsupported'] },
                  { text: 'The overhang collapses, the waterfall retreats and a gorge forms.', accepted: ['collapse', 'retreat', 'gorge'] },
                ], 'A waterfall forms where a band of hard rock lies over softer rock. The river falls over the hard rock onto the soft rock below, where hydraulic action and abrasion erode the softer rock to create a deep plunge pool. This undercuts the hard rock, leaving an overhang. The unsupported hard rock eventually collapses, and the waterfall retreats upstream. Repeated collapse leaves a steep-sided gorge.', 'Describe the process in order: rock layers, erosion, plunge pool, undercutting, collapse, retreat and gorge.', { hint: 'Think about what happens at the base of the waterfall.' }),
              ],
            }),
            pg('ge2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ge2-q1', 'Oxbow lakes form when a river cuts through the neck of a meander.', true, 'During a flood the river cuts through the narrow neck, leaving the old loop as an oxbow lake.'),
                mcq('ge2-q2', 'What is an area of flat land beside a river, built up from deposited sediment, called?', ['A floodplain', 'A gorge', 'A watershed', 'A source'], 0, 'A floodplain is the flat land beside a river where sediment is deposited during floods.'),
              ],
              blocks: [key('Waterfalls: hard over soft rock, plunge pool, undercutting, collapse, retreat, gorge. Meanders: erosion on the outside bend, deposition on the inside. Oxbow lake: neck cut through.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'River landscapes checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('gtcp-1', 'Where does a river begin?', ['At its source', 'At its mouth', 'At a confluence', 'At the watershed'], 0, 'The source is where a river begins, often in an upland area.'),
          fill('gtcp-2', 'The point where two rivers meet is called a [[1]].', [['confluence']], 'A confluence is where two rivers meet, often where a tributary joins the main river.'),
          match('gtcp-3', 'Match each transportation process to its description.', ['Traction', 'Saltation', 'Suspension', 'Solution'], ['Dissolved minerals carried in the water', 'Large rocks rolled along the river bed', 'Fine particles carried within the water', 'Small stones bouncing along the river bed'], [1, 3, 2, 0], 'Traction — rolling; saltation — bouncing; suspension — fine particles floating; solution — dissolved minerals.'),
          mcq('gtcp-4', 'Which erosion process involves rocks colliding with each other and becoming smaller and rounder?', ['Attrition', 'Abrasion', 'Hydraulic action', 'Solution'], 0, 'Attrition is the breaking of rocks as they collide with one another.'),
          mcq('gtcp-5', 'Where is erosion greatest on a meander?', ['On the outside of the bend where the water is fastest', 'On the inside of the bend where the water is slower', 'In the middle of the river', 'On the floodplain'], 0, 'Faster water on the outside of the bend erodes the bank, making it steep.'),
          tf('gtcp-6', 'Levees are raised banks of sediment deposited close to the river channel.', true, 'Coarse sediment is dropped first, close to the channel, building up natural levees over repeated floods.'),
          fill('gtcp-7', 'As a waterfall retreats, it leaves a steep-sided valley called a [[1]].', [['gorge']], 'Repeated collapse as the waterfall retreats leaves a gorge.'),
          written('gtcp-8', 'Explain how an oxbow lake is formed.', 3, [
            { text: 'Erosion on the outside bends narrows the neck of a meander.', accepted: ['erosion', 'outside bend', 'narrows', 'neck'] },
            { text: 'During a flood the river cuts through the neck, taking the straighter route.', accepted: ['flood', 'cuts through', 'cut through', 'straight'] },
            { text: 'The old loop is left behind as an oxbow lake (which may silt up).', accepted: ['loop', 'oxbow', 'left behind', 'cut off', 'silt'] },
          ], 'Erosion on the outside bends of a meander makes the neck between the bends narrower and narrower. During a flood, the river cuts through the narrow neck and takes the shorter, straighter route. The old loop of the meander is cut off and left behind as an oxbow lake, which eventually silts up.', 'Describe the sequence: erosion narrows the neck, the river cuts through, the loop is left behind.'),
        ],
      },
      booster: [
        mcq('gtb-1', 'What is a tributary?', ['A smaller river that joins a larger river', 'The place where a river meets the sea', 'The boundary of a drainage basin', 'A bend in a river'], 0, 'A tributary is a smaller river or stream that joins the main river.'),
        fill('gtb-2', 'The boundary of a drainage basin is the [[1]].', [['watershed']], 'The watershed is the high land forming the boundary of the basin.'),
        mcq('gtb-3', 'Fine particles carried within the water are transported by…', ['suspension', 'traction', 'saltation', 'solution'], 0, 'Suspension carries fine particles such as silt in the water.'),
        tf('gtb-4', 'Deposition happens on the inside bend of a meander.', true, 'Water is slower on the inside bend, so sediment is deposited there.'),
      ],
    },
    {
      id: 'gcse-geography-other',
      title: 'Physical and human geography themes',
      strand: 'Geography — other themes',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on themes that appear across GCSE geography: ecosystems and biomes, and the changing economic world and urban growth.',
      objectives: [
        'Describe the characteristics of ecosystems and biomes and explain how plants and animals are adapted to them.',
        'Explain how urbanisation and economic change affect people and places.',
        'Evaluate ideas for sustainable cities in the UK and in lower-income countries.',
      ],
      skills: ['Describing distributions', 'Explaining interdependence', 'Evaluating sustainability'],
      specRefs: SPEC_REFS('The living world; the changing economic world; urban issues and challenges', 'Ecosystems and biodiversity; the changing economic world; urban issues and challenges', 'Ecosystems; urban futures; sustaining ecosystems'),
      lessons: [
        {
          id: 'gcse-geog-ecosystems',
          title: 'Ecosystems and biomes',
          subtitle: 'How living things depend on each other and their environment',
          objective: 'Describe the structure of ecosystems and the characteristics and adaptations of tropical rainforests and hot deserts.',
          minutes: 10,
          tutorId: 'terra',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ecosystem', meaning: 'A community of plants and animals that interact with each other and with their non-living environment.' },
            { term: 'Biome', meaning: 'A global-scale ecosystem, such as a tropical rainforest or a hot desert, defined by its climate and vegetation.' },
            { term: 'Producer', meaning: 'An organism such as a plant that makes its own food using energy from the Sun.' },
            { term: 'Consumer', meaning: 'An organism that eats other organisms to get energy.' },
            { term: 'Decomposer', meaning: 'An organism such as a bacterium or fungus that breaks down dead material and returns nutrients to the soil.' },
            { term: 'Adaptation', meaning: 'A feature of a plant or animal that helps it survive in its environment.' },
          ],
          flashcards: [
            fc('What is the difference between an ecosystem and a biome?', 'An ecosystem is a community of living things interacting with their environment at any scale. A biome is a global-scale ecosystem, such as a tropical rainforest, defined by climate and vegetation.'),
            fc('Give two adaptations of plants to the tropical rainforest.', 'Buttress roots for support in shallow soil; drip-tip leaves that shed heavy rain quickly; epiphytes growing on branches to reach light.'),
            fc('Give two adaptations of plants to hot deserts.', 'Deep or wide-spreading roots to reach water; spines instead of leaves to reduce water loss; thick waxy stems that store water.'),
          ],
          pages: [
            pg('gg-eco-p1', 'teach', 'What is an ecosystem?', {
              tutorLine: 'Hello, I’m Terra! Every place on Earth is part of an ecosystem, where living things and their surroundings depend on each other. Let’s see how they fit together.',
              blocks: [
                p('An **ecosystem** is a community of plants and animals that interact with each other and with the non-living parts of their environment, such as climate, soil, water and rock. Ecosystems can be as small as a pond or as large as a whole rainforest.'),
                p('The living parts of an ecosystem are **producers**, **consumers** and **decomposers**. Producers, such as plants and algae, make their own food using energy from the Sun. Consumers eat other organisms. Decomposers break down dead plants and animals and release nutrients back into the soil.'),
                key('Producers → consumers → decomposers → nutrients in the soil → producers again. This is the nutrient cycle.', 'Interdependence'),
                p('A **biome** is a global-scale ecosystem. Its climate decides which plants and animals can live there. The main biomes include tropical rainforests, hot deserts, savannas, temperate deciduous forests, coniferous forests (taiga) and tundra.'),
                eg('Food chain in a UK woodland', ['Oak tree (producer) → caterpillar (primary consumer) → blue tit (secondary consumer) → sparrowhawk (tertiary consumer).', 'When these organisms die, decomposers such as fungi and bacteria break them down.', 'The nutrients they release are taken up by the oak tree again.'], 'Energy flows in one direction through the food chain; nutrients are recycled.'),
              ],
            }),
            pg('gg-eco-p2', 'teach', 'Tropical rainforests', {
              tutorLine: 'Rainforests are hot, wet and crowded with life. Every plant is in a race to reach the light.',
              blocks: [
                p('Tropical rainforests lie near the Equator, for example in the Amazon Basin, the Congo Basin and South-East Asia. They have high temperatures all year (about 26–27°C), heavy rainfall (often over 2,000 mm a year) and very high humidity.'),
                p('Rainforests are **stratified**: they have layers. The tallest trees stick out in the **emergent** layer. Below them is the dense **canopy**, then the darker **understorey**, and finally the **forest floor**, where little light reaches.'),
                table(['Plant adaptation', 'How it helps'], [['Buttress roots', 'Wide roots spread out at the base hold tall, shallow-rooted trees upright'], ['Drip-tip leaves', 'Smooth, pointed tips let heavy rain run off quickly'], ['Lianas and epiphytes', 'Climbing vines and plants that grow on branches reach light without building tall trunks'], ['Waxy leaves', 'A shiny surface sheds water and reduces damage from heavy rain']]),
                p('Animals are adapted too. Many live in the canopy and feed on fruit, leaves or insects. Camouflage helps animals hide from predators, and some species are active only at night to avoid the heat and competition.'),
                warn('Despite the lush growth, rainforest soils are usually thin and poor in nutrients. Most nutrients are stored in the living plants, not in the soil. When trees are cleared, heavy rain quickly washes the soil away.'),
              ],
            }),
            pg('gg-eco-p3', 'practice', 'Your turn', {
              questions: [
                match('g4g-eco-p1q', 'Match each ecological term to its meaning.', ['Producer', 'Consumer', 'Decomposer', 'Biome'], ['Breaks down dead material and returns nutrients to the soil', 'Makes its own food using energy from the Sun', 'A global-scale ecosystem defined by climate and vegetation', 'Eats other organisms to get energy'], [1, 3, 0, 2], 'Producers make food, consumers eat other organisms, decomposers recycle nutrients and a biome is a global-scale ecosystem.'),
                mcq('g4g-eco-p2q', 'Which layer of a tropical rainforest receives the most sunlight?', ['The emergent layer', 'The forest floor', 'The understorey', 'The soil'], 0, 'The emergent layer is the highest layer, so its trees receive the most sunlight.'),
                multi('g4g-eco-p3q', 'Select ALL the adaptations that help plants survive in a hot desert.', ['Spines instead of leaves to reduce water loss', 'Thick stems that store water', 'Broad leaves that lose water quickly', 'Deep roots that reach underground water'], [0, 1, 3], 'Desert plants reduce water loss and store or find water. Broad leaves would lose too much water.'),
                fill('g4g-eco-p4q', 'Rainforest trees often have wide [[1]] roots to support them in shallow soil.', [['buttress']], 'Buttress roots spread out widely near the surface and hold tall trees upright.'),
              ],
            }),
            pg('gg-eco-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4g-eco-q1', 'Tropical rainforest soils are usually rich in nutrients.', false, 'Rainforest soils are often thin and poor in nutrients. Most nutrients are stored in the living plants and recycled quickly.'),
                mcq('g4g-eco-q2', 'Hot deserts are best described as places with…', ['very low rainfall and extreme temperatures', 'heavy rainfall all year and high humidity', 'mild winters and constant rain', 'frozen ground all year'], 0, 'A hot desert receives very little rainfall, usually under 250 mm a year, and has very hot days and cold nights.'),
              ],
              blocks: [key('Ecosystems link living things with their environment. Rainforest plants compete for light; desert plants and animals conserve water.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-geog-urban-world',
          title: 'A changing urban world',
          subtitle: 'Development, urbanisation and sustainable cities',
          objective: 'Explain how development is measured, why cities grow, and how urban growth can be managed sustainably.',
          minutes: 10,
          tutorId: 'terra',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Development gap', meaning: 'The difference in wealth and quality of life between the world’s richest and poorest countries and regions.' },
            { term: 'GNI per capita', meaning: 'Gross national income per person: the total income of a country divided by its population.' },
            { term: 'HDI', meaning: 'Human Development Index: a measure of development that combines income, education and life expectancy.' },
            { term: 'Urbanisation', meaning: 'The increasing share of a country’s population that lives in towns and cities.' },
            { term: 'Rural-urban migration', meaning: 'The movement of people from the countryside to towns and cities.' },
            { term: 'Sustainable', meaning: 'Able to continue for a long time without harming people or the environment.' },
          ],
          flashcards: [
            fc('Name three ways to measure development.', 'GNI per capita, the Human Development Index (HDI), life expectancy and literacy rate are all used to measure development.'),
            fc('What is a push factor? Give an example.', 'A push factor is something that makes people want to leave an area, such as poor job prospects, low wages or drought in the countryside.'),
            fc('Give two ways cities can become more sustainable.', 'Improve public transport and cycle routes; create green spaces; use renewable energy and energy-efficient buildings; recycle waste; build flood defences.'),
          ],
          pages: [
            pg('gg-urb-p1', 'teach', 'The development gap', {
              tutorLine: 'Geographers measure how people’s lives differ around the world. These measures show a big gap between rich and poor places.',
              blocks: [
                p('The **development gap** is the difference in wealth and quality of life between richer and poorer countries and regions. Countries are often grouped by income: high-income countries (HICs), middle-income countries and low-income countries (LICs).'),
                table(['Measure', 'What it tells us'], [['GNI per capita', 'The average income per person in a country, in US dollars. It is an economic measure of development'], ['Life expectancy', 'The average number of years a person is expected to live. It is a social measure'], ['Literacy rate', 'The percentage of adults who can read and write. It is a social measure'], ['Infant mortality', 'The number of babies who die before their first birthday per 1,000 live births'], ['HDI', 'The Human Development Index combines income, life expectancy and years of education into a score from 0 to 1']]),
                key('Economic measures such as GNI per capita show income. Social measures such as life expectancy, literacy and HDI show quality of life. Use several measures together for a fair comparison.', 'Comparing development'),
                tip('A country can have a high GNI per capita but a low HDI if the wealth is shared unequally. Always explain what each measure shows.', 'Exam tip'),
              ],
            }),
            pg('gg-urb-p2', 'teach', 'Why cities grow', {
              tutorLine: 'People move to cities for work, school and services. When cities grow very fast, they face big challenges.',
              blocks: [
                p('**Urbanisation** is the increasing share of a country’s population that lives in towns and cities. In HICs, most people already live in urban areas, and some cities have grown slowly. In many LICs and newly emerging economies (NEEs), cities are growing very quickly.'),
                p('People move from the countryside to cities because of **push factors** and **pull factors**. Push factors make people want to leave a place. Pull factors attract people to a new place.'),
                table(['Push factors (rural areas)', 'Pull factors (cities)'], [['Low farm incomes and few jobs', 'More jobs in factories, offices and services'], ['Drought or poor harvests', 'Better schools, hospitals and universities'], ['Poor services such as clinics and roads', 'Higher wages and chances to start a business']]),
                p('Fast urban growth can cause **urban challenges**: a shortage of housing leads to informal settlements (squatter settlements) without secure services, clean water and sanitation may be limited, and roads become crowded and polluted. Many cities also face pressure on schools, hospitals and waste collection.'),
                key('Push factors drive people away from the countryside. Pull factors attract people to the city. Rapid urban growth creates housing, service and pollution challenges.', 'Migration to cities'),
              ],
            }),
            pg('gg-urb-p3', 'teach', 'Sustainable cities', {
              tutorLine: 'Cities can grow in ways that are better for people and the planet. Geographers call this sustainable urban living.',
              blocks: [
                p('A **sustainable** city meets the needs of its people today without damaging the chances of people in the future. Sustainable urban living includes several ideas working together.'),
                table(['Approach', 'How it helps'], [['Public transport, walking and cycling', 'Reduces traffic congestion, air pollution and carbon emissions'], ['Green spaces and green roofs', 'Cools the city, absorbs rainwater, supports wildlife and improves wellbeing'], ['Energy-efficient buildings and renewable energy', 'Uses less energy and reduces greenhouse gas emissions'], ['Recycling and waste management', 'Reduces landfill and keeps resources in use for longer'], ['Flood defences and permeable surfaces', 'Protect homes from flooding and recharge groundwater']]),
                eg('Sustainable urban planning in practice', ['A city builds a bus rapid transit network so people can travel without cars.', 'New buildings must have solar panels and green roofs.', 'Rain gardens and parks are created along streets to absorb heavy rainfall.', 'The city sets targets to recycle most of its household waste.'], 'Together these actions make a city cleaner, safer and more resilient.'),
                warn('Cities in LICs face the greatest challenges, such as providing water, sanitation and secure housing for fast-growing populations. Sustainable solutions must be affordable and designed with local people.'),
              ],
            }),
            pg('gg-urb-p4', 'practice', 'Your turn', {
              questions: [
                mcq('g4g-urb-p1q', 'Which measure combines income, life expectancy and education into a single score?', ['The Human Development Index (HDI)', 'GNI per capita', 'The literacy rate', 'Infant mortality'], 0, 'HDI combines GNI per capita, life expectancy and years of education into a score from 0 to 1.'),
                mcq('g4g-urb-p2q', 'Which of these is a push factor?', ['Low farm incomes and few jobs in the countryside', 'Better schools in the city', 'Higher wages in the city', 'More hospitals in the city'], 0, 'Low farm incomes and few jobs make people want to leave the countryside, so this is a push factor.'),
                multi('g4g-urb-p3q', 'Select ALL the features of a sustainable city.', ['A bus rapid transit network', 'Green roofs on new buildings', 'More roads for private cars', 'Recycling schemes for household waste'], [0, 1, 3], 'Public transport, green roofs and recycling are sustainable. More roads for private cars increase congestion and pollution.'),
                fill('g4g-urb-p4q', 'The movement of people from the countryside to towns and cities is called rural-urban [[1]].', [['migration']], 'Rural-urban migration is the movement of people from rural areas to cities.'),
              ],
            }),
            pg('gg-urb-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('g4g-urb-q1', 'GNI per capita is a social measure of development.', false, 'GNI per capita is an economic measure: it shows average income. Life expectancy and literacy are social measures.'),
                mcq('g4g-urb-q2', 'What is urbanisation?', ['The increasing share of a country’s population living in towns and cities', 'The movement of people from cities to the countryside', 'The growth of farming in rural areas', 'The decrease in a country’s population'], 0, 'Urbanisation means a growing share of the population lives in urban areas.'),
              ],
              blocks: [key('Use economic and social measures together to compare development. Cities grow because of push and pull factors. Sustainable cities plan transport, green space, energy and waste together.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Geography themes checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('g4g-ecocp-1', 'Which biome is found near the Equator and has high temperatures and heavy rainfall all year?', ['Tropical rainforest', 'Tundra', 'Hot desert', 'Coniferous forest'], 0, 'Tropical rainforests lie near the Equator and are hot and very wet all year.'),
          fill('g4g-ecocp-2', 'Organisms such as fungi and bacteria that break down dead material are called [[1]].', [['decomposers', 'decomposer']], 'Decomposers break down dead material and return nutrients to the soil.'),
          mcq('g4g-ecocp-3', 'Why are rainforest soils often poor in nutrients?', ['Most nutrients are stored in the living plants and recycled quickly', 'There are no decomposers in rainforests', 'It never rains in rainforests', 'The soil is frozen all year'], 0, 'Nutrients are quickly taken up by plants or washed away, so most nutrients are held in the living vegetation.'),
          mcq('g4g-ecocp-4', 'Which of these is an economic measure of development?', ['GNI per capita', 'Life expectancy', 'Literacy rate', 'Infant mortality'], 0, 'GNI per capita measures average income, so it is an economic measure.'),
          tf('g4g-ecocp-5', 'A pull factor attracts people to move to a new place.', true, 'Pull factors are positive features, such as jobs and schools, that attract people to a place.'),
          multi('g4g-ecocp-6', 'Select ALL the challenges caused by rapid urban growth.', ['Shortages of housing leading to informal settlements', 'Pressure on water and sanitation', 'More green spaces and parks', 'Traffic congestion and air pollution'], [0, 1, 3], 'Rapid urban growth causes housing shortages, service pressures, congestion and pollution. It does not create more green spaces.'),
          written('g4g-ecocp-7', 'Explain two ways a city can become more sustainable.', 4, [
            { text: 'Improving public transport, walking or cycling reduces traffic and pollution.', accepted: ['public transport', 'bus', 'cycling', 'walking', 'traffic', 'congestion', 'pollution'] },
            { text: 'Creating green spaces or green roofs cools the city, absorbs rain and supports wildlife.', accepted: ['green space', 'park', 'green roof', 'trees', 'absorb', 'wildlife'] },
            { text: 'Using energy-efficient buildings or renewable energy reduces emissions.', accepted: ['energy', 'solar', 'renewable', 'insulation', 'efficient'] },
            { text: 'Recycling or better waste management reduces landfill and keeps resources in use.', accepted: ['recycl', 'waste', 'landfill'] },
          ], 'One way is to improve public transport and cycle routes, which reduces congestion and air pollution. Another way is to create green spaces and green roofs, which cool the city, absorb rainwater and support wildlife.', 'Give two different approaches and explain how each one helps.'),
        ],
      },
      booster: [
        mcq('g4g-ecob-1', 'What is a biome?', ['A global-scale ecosystem defined by climate and vegetation', 'A small pond ecosystem', 'The non-living part of an ecosystem', 'A type of soil'], 0, 'A biome is a global-scale ecosystem, such as a tropical rainforest or hot desert.'),
        tf('g4g-ecob-2', 'Buttress roots help tall rainforest trees stay upright.', true, 'Wide buttress roots support tall trees in shallow soils.'),
        fill('g4g-ecob-3', 'The measure of development that combines income, education and life expectancy is the [[1]].', [['HDI', 'Human Development Index']], 'The Human Development Index combines income, education and life expectancy.'),
      ],
    },
    {
      id: 'gcse-geography-fieldwork',
      title: 'Geographical skills and fieldwork',
      strand: 'Geography skills',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'One lesson on how geographers plan fieldwork, collect reliable data, present results and evaluate their enquiries.',
      objectives: [
        'Describe the stages of a geographical enquiry.',
        'Explain how to collect reliable data using sampling and appropriate methods.',
        'Present, analyse and evaluate fieldwork data and identify limitations.'
      ],
      skills: ['Planning an enquiry', 'Sampling', 'Data presentation', 'Evaluation'],
      specRefs: SPEC_REFS('Geographical skills and fieldwork', 'Geographical skills and fieldwork', 'Geographical skills and fieldwork'),
      lessons: [
        {
          id: 'gcse-geog-fieldwork-skills',
          title: 'Fieldwork and geographical skills',
          subtitle: 'From question to conclusion',
          objective: 'Plan a fieldwork enquiry, choose suitable sampling and data methods, and evaluate the results.',
          minutes: 10,
          tutorId: 'terra',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Enquiry', meaning: 'A geographical investigation that starts with a question and collects evidence to answer it.' },
            { term: 'Hypothesis', meaning: 'A testable statement that a fieldwork enquiry tries to prove or disprove.' },
            { term: 'Primary data', meaning: 'Data that you collect yourself, for example by counting, measuring or asking questions.' },
            { term: 'Secondary data', meaning: 'Data that someone else has already collected, such as census figures, maps or official statistics.' },
            { term: 'Sampling', meaning: 'Choosing a small number of sites or people to represent a larger whole.' },
            { term: 'Reliability', meaning: 'How consistent the results are: reliable results would be similar if the enquiry were repeated.' },
          ],
          flashcards: [
            fc('What is the difference between primary and secondary data?', 'Primary data is collected first-hand by you, for example a traffic count. Secondary data was collected by someone else, for example census statistics or a map.'),
            fc('Describe systematic sampling.', 'Systematic sampling collects data at regular intervals, for example every 100 metres along a river or every fifth house along a street.'),
            fc('Why is a risk assessment needed before fieldwork?', 'A risk assessment identifies hazards, such as traffic, water or weather, and explains how the risks will be reduced before going into the field.'),
          ],
          pages: [
            pg('gg-fw-p1', 'teach', 'Planning an enquiry', {
              tutorLine: 'Hello, I’m Terra! Real geographers answer questions by going into the field. A good enquiry is planned carefully before any data is collected.',
              blocks: [
                p('Geographers investigate places using an **enquiry**. Every enquiry follows the same sequence: ask a question, plan the method, collect the data, present and analyse it, then reach a conclusion and evaluate the enquiry.'),
                ol(['Set an aim or a testable **hypothesis**, for example: “The river gets deeper and wider downstream.”', 'Choose the sites and sampling method, and complete a risk assessment.', 'Collect primary data using a clear method; add secondary data for context.', 'Present the data in tables, graphs and maps, and describe the patterns.', 'Draw a conclusion linked to the hypothesis, then evaluate the strengths and weaknesses.']),
                p('**Primary data** is collected first-hand by you, such as a traffic count or a river measurement. **Secondary data** is collected by someone else, such as census statistics, maps or official climate records.'),
                table(['Sampling method', 'How it works'], [['Random', 'Every site has an equal chance of being chosen, for example picking grid references with a random number generator'], ['Systematic', 'Sites are chosen at regular intervals, for example every 100 metres along a river'], ['Stratified', 'The sample is divided into groups in proportion to their size, for example sampling land-use types in proportion to their area']]),
                tip('A larger sample usually gives more reliable results, but fieldwork is limited by time, cost and safety.', 'Sampling matters'),
              ],
            }),
            pg('gg-fw-p2', 'teach', 'Collecting and presenting data', {
              tutorLine: 'The right method depends on the question. Then the data must be shown clearly so that patterns stand out.',
              blocks: [
                table(['Method', 'What it measures', 'Data type'], [['River width, depth and velocity', 'How a river channel changes downstream', 'Quantitative'], ['Traffic count and noise survey', 'Traffic volume, type and noise levels', 'Quantitative'], ['Environmental quality survey', 'A score for how pleasant a place is, for example litter, noise and greenery', 'Ordinal (ranked)'], ['Questionnaire or interview', 'People’s opinions and experiences', 'Qualitative or quantitative'], ['Field sketch, photo and land-use map', 'What a place looks like and how land is used', 'Qualitative or categorical']]),
                p('To reduce error, use equipment correctly, take repeat readings and record results in a table on the same day. For river velocity, measure over a set distance (for example 5 metres) several times and calculate a mean.'),
                table(['Presentation method', 'Best used for'], [['Bar chart', 'Comparing categories, such as traffic type at different sites'], ['Scatter graph', 'Showing the relationship between two sets of numerical data, such as distance downstream and river depth'], ['Pie chart', 'Showing parts of a whole, such as land-use types'], ['Choropleth map', 'Showing how a value varies from place to place using colour shades'], ['Isoline map', 'Joining places with equal values, such as rainfall or height']]),
                key('Quantitative data is numerical and needs graphs and statistics. Qualitative data describes qualities, such as opinions or descriptions, and is analysed by identifying themes or scores.', 'Data types'),
              ],
            }),
            pg('gg-fw-p3', 'practice', 'Your turn', {
              questions: [
                mcq('g4g-fw-p1q', 'A student measures river depth every 100 metres downstream. Which sampling method is this?', ['Systematic sampling', 'Random sampling', 'Stratified sampling', 'Opportunity sampling'], 0, 'Sampling at regular intervals along a line is systematic sampling.'),
                mcq('g4g-fw-p2q', 'Which graph is best for showing the relationship between distance downstream and river velocity?', ['A scatter graph', 'A pie chart', 'A pictogram', 'A field sketch'], 0, 'A scatter graph shows the relationship between two sets of numerical data.'),
                multi('g4g-fw-p3q', 'Select ALL the examples of primary data.', ['A traffic count carried out by your class', 'River velocity measured with a float', 'Census population figures from a website', 'An environmental quality score recorded on a field trip'], [0, 1, 3], 'Primary data is collected first-hand. Census figures were collected by someone else, so they are secondary data.'),
                fill('g4g-fw-p4q', 'Data already collected by someone else, such as census figures, is called [[1]] data.', [['secondary']], 'Secondary data has been collected by another person or organisation.'),
              ],
            }),
            pg('gg-fw-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4g-fw-q1', 'Repeating a measurement helps to improve the reliability of the data.', true, 'Repeat readings help detect errors and give a more reliable mean.'),
                mcq('g4g-fw-q2', 'Which statement is the best conclusion for a fieldwork enquiry?', ['The hypothesis is mostly supported: river depth increased at every site downstream.', 'The river was nice.', 'We collected data on Tuesday.', 'The river was 12 metres wide at site 3.'], 0, 'A conclusion states whether the hypothesis is supported by the evidence and refers to the patterns found.'),
              ],
              blocks: [key('Enquiry: question → method → collect → present → analyse → conclude → evaluate. Repeat readings for reliability and check methods for accuracy.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Fieldwork skills checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4g-fwcp-1', 'What is a hypothesis?', ['A testable statement that an enquiry tries to prove or disprove', 'A type of graph', 'A piece of equipment for measuring rivers', 'The final conclusion of an enquiry'], 0, 'A hypothesis is a testable statement, such as “the river gets deeper downstream”.'),
          fill('g4g-fwcp-2', 'Data that you collect yourself is called [[1]] data.', [['primary']], 'Primary data is collected first-hand by the geographer.'),
          mcq('g4g-fwcp-3', 'Which presentation method shows values for different areas using colour shades?', ['A choropleth map', 'A scatter graph', 'A bar chart', 'An isoline map'], 0, 'A choropleth map uses colour shades for areas with different values.'),
          tf('g4g-fwcp-4', 'An isoline map joins places with equal values, such as rainfall.', true, 'Isolines join points of equal value.'),
          mcq('g4g-fwcp-5', 'Which of these is secondary data?', ['Census population figures published by the government', 'A noise reading you took in the town centre', 'A land-use map your class drew on a field trip', 'A questionnaire you carried out with shoppers'], 0, 'Census figures were collected by someone else, so they are secondary data.'),
          written('g4g-fwcp-6', 'A student collected river depth downstream. Explain one way the student could improve the reliability of the data and one limitation of the enquiry.', 3, [
            { text: 'Take repeat readings at each site and calculate a mean.', accepted: ['repeat', 'mean', 'average', 'several readings'] },
            { text: 'Limitation: only one day of data, few sites or bad weather affected results.', accepted: ['one day', 'few sites', 'small sample', 'weather', 'time', 'equipment'] },
            { text: 'Explains why the improvement helps or why the limitation reduces confidence.', accepted: ['reliable', 'reduce error', 'mistake', 'accurate', 'represent', 'typical'] },
          ], 'The student could take three readings of depth at each site and calculate the mean, which reduces the effect of random errors and makes the result more reliable. A limitation is that data was collected on one day at only a few sites, so the results may not represent the whole river.', 'Give one improvement with a reason and one clear limitation.'),
        ],
      },
      booster: [
        mcq('g4g-fwb-1', 'Sampling every fifth house along a street is an example of…', ['systematic sampling', 'random sampling', 'stratified sampling', 'secondary data'], 0, 'Choosing every fifth house uses a regular interval, so it is systematic sampling.'),
        tf('g4g-fwb-2', 'Qualitative data includes people’s opinions and descriptions.', true, 'Qualitative data describes qualities such as opinions, rather than numbers.'),
        fill('g4g-fwb-3', 'A graph that shows the relationship between two numerical variables is a [[1]] graph.', [['scatter']], 'Scatter graphs show the relationship between two sets of numerical data.'),
      ],
    },
  ],
});
