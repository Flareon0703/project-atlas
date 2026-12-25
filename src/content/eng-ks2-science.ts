import { course, eg, fc, fill, key, match, mcq, multi, ol, order, p, pg, REVIEW_DATE, table, tf, tip, ul, vocab, warn, written } from './builders';
import type { Course } from './types';

const NC_SCIENCE = 'https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study';

export const engKs2Science: Course = course({
  id: 'eng-ks2-science',
  nation: 'england',
  stageId: 'eng-ks2',
  subjectId: 'science',
  title: 'KS2 Science',
  subtitle: 'Key Stage 2 · Years 3–6',
  description: 'Working scientifically across biology, chemistry and physics: plants, animals, materials, Earth and space, and forces. Six complete topics with original Atlas lessons.',
  tutorId: 'ivy',
  yearHint: 'Years 3–6',
  sources: [NC_SCIENCE],
  topics: [
    {
      id: 'ks2-working-scientifically',
      title: 'Working scientifically',
      strand: 'Working scientifically',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How scientists ask questions, plan fair tests, record results and explain what the evidence shows.',
      objectives: [
        'Use different types of scientific enquiries to answer questions.',
        'Record findings and report conclusions using simple tables, charts and keys.',
      ],
      skills: ['Planning a fair test', 'Recording data', 'Drawing conclusions'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks2s-working-scientifically',
          title: 'Working scientifically: ask, test, record',
          subtitle: 'Think like a scientist',
          objective: 'Use different types of scientific enquiry, plan a fair test and record findings so that others can understand them.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Enquiry', meaning: 'A careful way of finding the answer to a question.' },
            { term: 'Fair test', meaning: 'An investigation where only one thing is changed and everything else is kept the same.' },
            { term: 'Variable', meaning: 'Something in an investigation that can change.' },
            { term: 'Data', meaning: 'The information or results that you collect.' },
          ],
          flashcards: [
            fc('What is a fair test?', 'An investigation where you change only one thing and keep everything else the same.'),
            fc('What is a variable?', 'Anything in an investigation that can change.'),
            fc('Which graph is best for showing change over time?', 'A line graph.'),
          ],
          pages: [
            pg('ks2s-ws-p1', 'teach', 'Ask a question, plan an answer', {
              tutorLine: 'Hi, I’m Ivy! Scientists do not guess. They ask a question, plan a fair test and look carefully at the results. Let’s see how.',
              blocks: [
                p('Scientists use **different types of enquiry**. Each type suits a different kind of question.'),
                ul([
                  '**Observing over time:** watching something change, such as a plant growing each week.',
                  '**Identifying and classifying:** sorting things into groups by their features.',
                  '**Pattern seeking:** looking for links, such as whether shadows are longer at different times of day.',
                  '**Comparative and fair testing:** changing one thing to see what happens.',
                  '**Research:** using books and reliable websites to find facts that scientists already know.',
                ]),
                key('In a fair test, change only one thing. Keep every other thing the same. Then any change in the result is caused by the one thing you changed.', 'Fair test'),
                vocab([['Variable', 'Something that can change in an investigation.'], ['Fair test', 'A test where only one variable is changed on purpose.']]),
                tip('Before you start, write down what you will change, what you will measure and what you will keep the same.', 'Plan first'),
              ],
            }),
            pg('ks2s-ws-p2', 'example', 'A fair test in action', {
              blocks: [
                eg('Question: Does the size of a parachute change how long it takes to fall?', [
                  'Change on purpose: the size of the parachute.',
                  'Measure: the time taken to fall to the floor.',
                  'Keep the same: the same toy figure, the same drop height, the same material, and the same person timing.',
                  'Repeat each size three times and find the mean.',
                ], 'A fair test changes one variable at a time and repeats the measurements.'),
                p('Scientists record results in **tables**. Each row is one test, and clear headings tell the reader what each number means.'),
                table(['Size of parachute (cm)', 'Fall 1 (s)', 'Fall 2 (s)', 'Fall 3 (s)'], [
                  ['10', '1.1', '1.2', '1.1'],
                  ['20', '1.8', '1.9', '1.8'],
                  ['30', '2.6', '2.5', '2.6'],
                ]),
                p('A **bar chart** is a good way to compare the mean results for each size. A **line graph** is better for showing a pattern over time.'),
                warn('An anomalous result does not fit the pattern. Do not hide it. Check it and repeat the measurement if you can.', 'Odd results'),
              ],
            }),
            pg('ks2s-ws-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you are the scientist. Use what you have learned about fair tests and data.',
              questions: [
                mcq('ks2s-ws-p1q', 'A class wants to find out if light helps bean seeds germinate. Which is the ONLY thing they should change?', [
                  'The amount of light each seed gets',
                  'The amount of water each seed gets',
                  'The type of seed',
                  'The temperature of the room',
                ], 0, 'In a fair test you change only one thing. Here the class is testing light, so light is the variable they change.'),
                multi('ks2s-ws-p2q', 'Select ALL the things the class must keep the same to make the bean test fair.', [
                  'The number of seeds in each pot',
                  'The amount of water',
                  'The type of seed',
                  'The amount of light',
                ], [0, 1, 2], 'Everything except the variable being tested (light) must stay the same.'),
                fill('ks2s-ws-p3q', 'A test where only one thing is changed is called a [[1]] test.', [['fair']], 'A fair test changes only one variable.'),
                match('ks2s-ws-p4q', 'Match each type of enquiry to the best question for it.', [
                  'Observing over time',
                  'Identifying and classifying',
                  'Pattern seeking',
                  'Research',
                ], [
                  'Do longer shadows appear earlier or later in the day?',
                  'How does the height of a sunflower change each week?',
                  'What do scientists already know about volcanoes?',
                  'Which of these leaves comes from a deciduous tree?',
                ], [1, 3, 0, 2], 'Each type of enquiry suits a particular kind of question.'),
                order('ks2s-ws-p5q', 'Put the steps of a fair test in the right order.', [
                  'Plan what to change and what to measure',
                  'Draw a conclusion',
                  'Ask a question',
                  'Repeat and check odd results',
                  'Carry out the test and record results',
                ], [2, 0, 4, 3, 1], 'Scientists ask a question first, then plan, test, check and finally draw a conclusion.'),
              ],
            }),
            pg('ks2s-ws-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks2s-ws-q1', 'A bar chart is usually the best choice for showing how one thing changes over time.', false, 'A line graph is usually best for change over time. A bar chart is used to compare groups.'),
                mcq('ks2s-ws-q2', 'Eva repeats a measurement three times and gets 4.2 s, 4.3 s and 9.8 s. What should she do about 9.8 s?', [
                  'Check the measurement and repeat it, because it looks anomalous',
                  'Ignore it and never mention it',
                  'Change the other results to match it',
                  'Stop doing repeats',
                ], 0, 'An anomalous result does not fit the pattern. Check it and repeat the measurement. Report all your results honestly.'),
              ],
              blocks: [key('Ask a question, plan a fair test, record results in tables and charts, then explain what the evidence shows.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Working scientifically checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks2s-ws-c1', 'A pupil tests how the length of a spring changes when different masses are hung from it. What should she keep the same?', [
            'The same spring and the same ruler',
            'The mass she hangs from the spring',
            'The length of the spring',
            'The number of repeats',
          ], 0, 'The mass is changed on purpose. The spring, the ruler and the way of measuring must stay the same.'),
          fill('ks2s-ws-c2', 'Results that do not fit the pattern are called [[1]] results.', [['anomalous', 'outlier']], 'Anomalous results do not fit the pattern. Check them and repeat them.'),
          tf('ks2s-ws-c3', 'A conclusion should say what the results show and whether they answer the question.', true, 'A conclusion explains what the evidence shows and links back to the question.'),
          multi('ks2s-ws-c4', 'Select ALL the good ways to present scientific results.', ['A table with clear headings', 'A bar chart comparing groups', 'A line graph showing change over time', 'A guess written without data'], [0, 1, 2], 'Tables, bar charts and line graphs present data clearly. A guess without data is not evidence.'),
          written('ks2s-ws-c5', 'A pupil says, “If I add more fertiliser, my plant will always grow taller.” Describe how the pupil could test this fairly.', 2, [
            { text: 'Change only the amount of fertiliser and keep everything else the same (same plant type, pot, soil, water, light).', accepted: ['amount of fertiliser', 'only one thing', 'keep the same', 'same plant', 'same water', 'same light'] },
            { text: 'Measure plant height (or number of leaves) and repeat the test or compare several plants for each amount.', accepted: ['measure', 'height', 'repeat', 'several plants', 'compare'] },
          ], 'Use several plants of the same type. Give them different amounts of fertiliser, keep water, light, pot size and soil the same, and measure their height after the same number of weeks.', 'Give your idea about the variable first, then say what to keep the same and what to measure.', { hint: 'Think about variables: one to change, one to measure, the rest to keep the same.' }),
        ],
      },
      booster: [
        mcq('ks2s-ws-b1', 'What is the variable that you change on purpose called?', ['The thing you are testing', 'The thing you measure', 'The thing you keep the same', 'The conclusion'], 0, 'The variable you change on purpose is the one you are testing.'),
        tf('ks2s-ws-b2', 'Another name for the information you collect in an investigation is data.', true, 'Data are the results or information you collect.'),
        fill('ks2s-ws-b3', 'Scientists repeat measurements to check that their data are [[1]].', [['reliable', 'accurate']], 'Repeating measurements helps to check that data are reliable.'),
      ],
    },
    {
      id: 'ks2-plants',
      title: 'Plants',
      strand: 'Biology',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The parts of flowering plants, what plants need to grow, how water moves through a plant and how seeds are made and spread.',
      objectives: [
        'Identify and describe the functions of different parts of flowering plants.',
        'Explore the requirements of plants for life and growth.',
      ],
      skills: ['Naming plant parts', 'Explaining how water travels', 'Describing a plant life cycle'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks2s-plant-parts',
          title: 'Plant parts and what they do',
          subtitle: 'Roots, stems, leaves and flowers',
          objective: 'Describe the job of each main part of a flowering plant and explain what plants need to grow well.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Nutrients', meaning: 'Substances in the soil that plants need in small amounts to grow well.' },
            { term: 'Pollination', meaning: 'When pollen is moved from one flower to another so that seeds can form.' },
            { term: 'Seed dispersal', meaning: 'The way seeds are spread away from the parent plant.' },
          ],
          flashcards: [
            fc('What do roots do?', 'They anchor the plant and take in water and nutrients from the soil.'),
            fc('What do leaves do?', 'They make food for the plant using light, water and carbon dioxide.'),
            fc('What happens inside a flower after pollination?', 'Pollen joins the female part and seeds begin to form.'),
          ],
          pages: [
            pg('ks2s-pl-p1', 'teach', 'Four parts, four jobs', {
              tutorLine: 'Hello, I’m Ivy. I know a lot about plants! Every flowering plant has parts that work together. Let’s look at what each part does.',
              blocks: [
                p('**Flowering plants** have four main parts. Each part has a job that helps the plant survive and make new plants.'),
                table(['Plant part', 'What it does'], [
                  ['Roots', 'Anchor the plant in the soil and take in water and nutrients.'],
                  ['Stem', 'Supports the plant and carries water and nutrients to the leaves.'],
                  ['Leaves', 'Make food for the plant using light, water and carbon dioxide from the air.'],
                  ['Flowers', 'Make seeds so that new plants can grow.'],
                ]),
                key('Plants need air, light, water, nutrients from the soil and room to grow. If any one of these is missing, the plant will not grow well.', 'What plants need'),
                p('Water travels up the stem in tiny tubes. You can see this if you stand a white flower or a stick of celery in water coloured with food dye. After a few hours, the petals or leaves change colour.'),
                tip('Plants make their own food in their leaves. They do not take food from the soil. Roots take in water and nutrients (minerals).', 'Common mistake'),
              ],
            }),
            pg('ks2s-pl-p2', 'example', 'Water on the move', {
              blocks: [
                eg('Investigation: How does water reach the leaves?', [
                  'Put a stick of celery into a cup of water with a few drops of red food dye.',
                  'Leave it in a bright, warm place for a few hours.',
                  'Cut the celery across the stem and look at the coloured dots.',
                  'The dots are the tiny tubes that carry water up the stem to the leaves.',
                ], 'The coloured water moves up the stem through tiny tubes.'),
                eg('Question: Why do plants grown in a dark cupboard turn pale and yellow?', [
                  'Leaves make food using light.',
                  'In the dark, the leaves cannot make food well.',
                  'The plant grows slowly and the leaves lose their green colour.',
                ], 'Without light, leaves cannot make food for the plant.'),
                p('When a flower is **pollinated**, pollen is moved from one flower to another. Seeds form inside the flower. Later, the seeds are **dispersed** by wind, water or animals.'),
              ],
            }),
            pg('ks2s-pl-p3', 'practice', 'Your turn', {
              tutorLine: 'Now test your knowledge of plant parts and what plants need.',
              questions: [
                mcq('ks2s-pl-p1q', 'Which part of a plant takes in water and nutrients from the soil?', ['Roots', 'Leaves', 'Flowers', 'Petals'], 0, 'Roots anchor the plant and take in water and nutrients from the soil.'),
                match('ks2s-pl-p2q', 'Match each plant part to its job.', ['Roots', 'Stem', 'Leaves', 'Flower'], [
                  'Makes seeds for new plants',
                  'Takes in water and nutrients',
                  'Carries water up the plant and supports it',
                  'Makes food using light',
                ], [1, 2, 3, 0], 'Roots take in water, the stem carries it, leaves make food and flowers make seeds.'),
                fill('ks2s-pl-p3q', 'Plants make their own food in their [[1]] using light.', [['leaves']], 'Leaves make food using light, water and carbon dioxide.'),
                multi('ks2s-pl-p4q', 'Select ALL the things a healthy plant needs to grow well.', ['Light', 'Water', 'Air', 'Nutrients from the soil', 'Room to grow', 'Sugar from the soil'], [0, 1, 2, 3, 4], 'Plants need light, water, air, nutrients and room to grow. They make their own sugar and do not take it from the soil.'),
              ],
            }),
            pg('ks2s-pl-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks2s-pl-q1', 'Water travels up the stem to the leaves.', true, 'The stem carries water from the roots to the leaves.'),
                mcq('ks2s-pl-q2', 'A plant is kept in a dark cupboard for a week. What will most likely happen?', [
                  'Its leaves will turn pale and it will grow poorly',
                  'It will grow faster and greener',
                  'Its roots will turn into flowers',
                  'Nothing will be different',
                ], 0, 'Leaves need light to make food. In the dark the plant grows poorly and leaves turn pale.'),
              ],
              blocks: [key('Roots take in water and nutrients, the stem carries them, leaves make food, and flowers make seeds.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Plants checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks2s-pl-c1', 'Which part of a flowering plant makes seeds?', ['Flower', 'Root', 'Stem', 'Leaf'], 0, 'Flowers make seeds so that new plants can grow.'),
          fill('ks2s-pl-c2', 'The movement of pollen from one flower to another is called [[1]].', [['pollination']], 'Pollination leads to seeds forming.'),
          tf('ks2s-pl-c3', 'Roots make food for the plant using light.', false, 'Leaves make food using light. Roots take in water and nutrients and anchor the plant.'),
          order('ks2s-pl-c4', 'Put the life cycle of a flowering plant in order.', [
            'The plant makes flowers',
            'A seed starts to grow',
            'Seeds form and are dispersed',
            'The young plant grows roots, a stem and leaves',
            'Pollen pollinates the flower',
          ], [1, 3, 0, 4, 2], 'A seed grows into a plant with roots, a stem and leaves. The plant flowers, pollination happens, and then new seeds form and are dispersed.'),
          mcq('ks2s-pl-c5', 'Why do gardeners move young plants into bigger pots?', [
            'So the plants have more room for their roots to grow',
            'So the plants get less light',
            'So the plants need no water',
            'So the plants stop making food',
          ], 0, 'Plants need room to grow. Bigger pots give roots more space for water and nutrients.'),
        ],
      },
      booster: [
        mcq('ks2s-pl-b1', 'Which plant part supports the plant and carries water to the leaves?', ['Stem', 'Flower', 'Seed', 'Petal'], 0, 'The stem supports the plant and carries water to the leaves.'),
        tf('ks2s-pl-b2', 'A plant kept in the dark grows as well as one kept in the light.', false, 'Plants need light to make food in their leaves.'),
        mcq('ks2s-pl-b3', 'Which of these is NOT needed by a green plant to grow well?', ['Sugar from the soil', 'Water', 'Light', 'Air'], 0, 'Plants make their own sugar. They need water, light, air, nutrients and room to grow.'),
      ],
    },
    {
      id: 'ks2-animals',
      title: 'Animals, including humans',
      strand: 'Biology',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The digestive and circulatory systems, and how living things are sorted into groups using keys.',
      objectives: [
        'Describe the simple functions of the basic parts of the digestive system and the circulatory system.',
        'Identify how living things are classified into broad groups.',
      ],
      skills: ['Naming organs', 'Explaining how blood carries substances', 'Using a classification key'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks2s-animals-digestion',
          title: 'Digestion, circulation and classification',
          subtitle: 'How the body uses food and how we sort living things',
          objective: 'Describe the journey of food through the digestive system, explain what the heart and blood do, and classify animals into groups.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Digestion', meaning: 'Breaking food down into small pieces that the body can use.' },
            { term: 'Vertebrate', meaning: 'An animal with a backbone, such as a fish, frog, reptile, bird or mammal.' },
            { term: 'Invertebrate', meaning: 'An animal without a backbone, such as an insect, spider, snail or worm.' },
            { term: 'Circulatory system', meaning: 'The heart, blood and blood vessels that carry substances around the body.' },
          ],
          flashcards: [
            fc('What does the small intestine do?', 'It absorbs most of the digested food into the blood.'),
            fc('Name the five groups of vertebrates.', 'Fish, amphibians, reptiles, birds and mammals.'),
            fc('What is the main job of the heart?', 'It pumps blood around the body.'),
          ],
          pages: [
            pg('ks2s-an-p1', 'teach', 'From food to blood', {
              tutorLine: 'I’m Ivy! Today we follow a piece of food through the body. Then we find out how the heart and blood deliver it to every cell.',
              blocks: [
                p('Your body needs fuel and building materials from food. The **digestive system** breaks food down into small pieces that can pass into the blood.'),
                ol([
                  '**Mouth:** teeth chew food and saliva begins to break it down.',
                  '**Oesophagus (food pipe):** muscles squeeze food down to the stomach.',
                  '**Stomach:** strong muscles churn food and acid helps break it down.',
                  '**Small intestine:** most of the digested food is absorbed into the blood here.',
                  '**Large intestine:** water is absorbed back into the body, leaving solid waste.',
                ]),
                p('The **circulatory system** moves substances around the body. The heart is a pump. It pushes blood through tubes called blood vessels. Blood carries oxygen from the lungs and nutrients from the small intestine to every part of the body.'),
                key('Digestion breaks food into small pieces. The small intestine absorbs the useful parts into the blood. The blood then carries them around the body.', 'Digestion and blood'),
                tip('The stomach does not absorb most of the food. Most digestion and absorption happens in the small intestine.', 'Common mistake'),
              ],
            }),
            pg('ks2s-an-p2', 'example', 'Sorting animals into groups', {
              blocks: [
                p('Animals with a backbone are called **vertebrates**. Animals without a backbone are called **invertebrates**, such as insects, spiders, snails and worms.'),
                table(['Group', 'Main features', 'Examples'], [
                  ['Fish', 'Scales and fins; breathe with gills', 'Salmon, goldfish'],
                  ['Amphibians', 'Moist skin; live in water and on land', 'Frog, newt'],
                  ['Reptiles', 'Dry scaly skin; lay eggs with leathery shells', 'Snake, tortoise'],
                  ['Birds', 'Feathers, wings and a beak', 'Robin, penguin'],
                  ['Mammals', 'Fur or hair; feed their young with milk', 'Cat, whale'],
                ]),
                eg('Question: Which group does a frog belong to?', [
                  'Does it have a backbone? Yes, so it is a vertebrate.',
                  'Does it have feathers, fur or dry scales? No.',
                  'Does it have moist skin and live partly in water and partly on land? Yes.',
                  'It is an amphibian.',
                ], 'Amphibian.'),
                tip('A classification key gives two choices at each step. Each answer leads to the next question until the living thing is identified.', 'Using a key'),
              ],
            }),
            pg('ks2s-an-p3', 'practice', 'Your turn', {
              tutorLine: 'Test what you know about digestion, the heart and animal groups.',
              questions: [
                order('ks2s-an-p1q', 'Put the parts of the digestive system in the order food passes through them.', [
                  'Stomach', 'Mouth', 'Large intestine', 'Oesophagus', 'Small intestine',
                ], [1, 3, 0, 4, 2], 'Food goes mouth, oesophagus, stomach, small intestine, then large intestine.'),
                mcq('ks2s-an-p2q', 'What is the main job of the heart?', ['To pump blood around the body', 'To absorb food', 'To take in air', 'To break down food with acid'], 0, 'The heart is a pump that pushes blood through blood vessels.'),
                match('ks2s-an-p3q', 'Match each organ to its job.', ['Small intestine', 'Lungs', 'Stomach', 'Large intestine'], [
                  'Churns food with acid',
                  'Absorbs water from leftover food',
                  'Absorbs most digested food into the blood',
                  'Takes oxygen from the air into the blood',
                ], [2, 3, 0, 1], 'Each organ has a different job in digestion or circulation.'),
                multi('ks2s-an-p4q', 'Select ALL the groups of vertebrates.', ['Fish', 'Amphibians', 'Reptiles', 'Birds', 'Mammals', 'Insects'], [0, 1, 2, 3, 4], 'Insects are invertebrates because they have no backbone.'),
                fill('ks2s-an-p5q', 'Animals with a backbone are called [[1]].', [['vertebrates']], 'Vertebrates have a backbone. Invertebrates do not.'),
              ],
            }),
            pg('ks2s-an-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks2s-an-q1', 'Most digested food is absorbed into the blood in the stomach.', false, 'Most digested food is absorbed in the small intestine.'),
                mcq('ks2s-an-q2', 'Which group of vertebrates has feathers and a beak?', ['Birds', 'Mammals', 'Reptiles', 'Fish'], 0, 'Birds have feathers, wings and a beak.'),
              ],
              blocks: [key('Food is broken down in the digestive system, useful parts pass into the blood in the small intestine, and the heart pumps blood around the body.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Animals, including humans checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks2s-an-c1', 'Which organ absorbs most of the digested food?', ['Small intestine', 'Stomach', 'Large intestine', 'Oesophagus'], 0, 'Most digested food is absorbed into the blood in the small intestine.'),
          fill('ks2s-an-c2', 'Blood carries [[1]] from the lungs to all parts of the body.', [['oxygen']], 'The lungs take oxygen into the blood, and the heart pumps it around the body.'),
          tf('ks2s-an-c3', 'A whale is a mammal because it has hair and feeds its young with milk.', true, 'Whales are mammals even though they live in the sea.'),
          mcq('ks2s-an-c4', 'Which of these animals is an invertebrate?', ['Snail', 'Frog', 'Robin', 'Salmon'], 0, 'A snail has no backbone, so it is an invertebrate.'),
          written('ks2s-an-c5', 'Explain why the digestive system is important for the rest of the body.', 2, [
            { text: 'It breaks food down into small pieces that can be absorbed into the blood.', accepted: ['break', 'small pieces', 'digest', 'absorb', 'blood'] },
            { text: 'The blood then carries the nutrients to cells for energy and growth.', accepted: ['carries', 'nutrients', 'energy', 'growth', 'cells'] },
          ], 'The digestive system breaks food down into small pieces. These are absorbed into the blood in the small intestine. The blood carries them to every cell for energy and growth.', 'Say what the digestive system does to food, then how the blood uses it.', { hint: 'Think about breaking food down, absorbing it, and carrying it to cells.' }),
        ],
      },
      booster: [
        mcq('ks2s-an-b1', 'Which system carries oxygen and nutrients around the body?', ['Circulatory system', 'Digestive system', 'Skeletal system', 'Nervous system'], 0, 'The circulatory system is the heart, blood and blood vessels.'),
        tf('ks2s-an-b2', 'A tortoise is a reptile.', true, 'Tortoises have dry scaly skin and are reptiles.'),
        fill('ks2s-an-b3', 'The food pipe is also called the [[1]].', [['oesophagus']], 'The oesophagus squeezes food from the mouth to the stomach.'),
      ],
    },
    {
      id: 'ks2-materials',
      title: 'Properties and changes of materials',
      strand: 'Chemistry',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Grouping materials by their properties, and telling reversible changes apart from irreversible changes.',
      objectives: [
        'Compare and group materials based on their properties.',
        'Explain reversible and irreversible changes, including dissolving and burning.',
      ],
      skills: ['Comparing properties', 'Separating mixtures', 'Classifying changes'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks2s-materials-changes',
          title: 'Materials: properties and changes',
          subtitle: 'Reversible or irreversible?',
          objective: 'Group materials by their properties and explain how reversible changes differ from irreversible changes.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Soluble', meaning: 'Able to dissolve in water, like salt.' },
            { term: 'Insoluble', meaning: 'Not able to dissolve in water, like sand.' },
            { term: 'Reversible change', meaning: 'A change that can be undone, such as melting or dissolving.' },
            { term: 'Irreversible change', meaning: 'A change that cannot be undone, such as burning, because new materials are formed.' },
          ],
          flashcards: [
            fc('What is a reversible change?', 'A change that can be undone, such as melting, freezing or dissolving.'),
            fc('What is an irreversible change?', 'A change where new materials form and the change cannot easily be undone, such as burning or rusting.'),
            fc('How can you get salt back from salt water?', 'Evaporate the water; the salt is left behind.'),
          ],
          pages: [
            pg('ks2s-ma-p1', 'teach', 'Grouping materials', {
              tutorLine: 'I’m Ivy! Materials are all around us. Let’s see how we can group them, and what happens when we mix, heat or burn them.',
              blocks: [
                p('Every material has **properties**. We can compare and group materials by what they are like.'),
                table(['Property', 'What it means', 'Example'], [
                  ['Hardness', 'How hard it is to scratch or dent', 'Diamond is very hard'],
                  ['Transparency', 'Whether light passes through', 'Glass is transparent'],
                  ['Electrical conductivity', 'Whether electricity passes through', 'Copper conducts electricity'],
                  ['Magnetism', 'Whether a magnet attracts it', 'Iron is magnetic'],
                  ['Solubility', 'Whether it dissolves in water', 'Salt is soluble, sand is insoluble'],
                ]),
                p('Some changes can be reversed. When salt dissolves in water, you can get the salt back by evaporating the water. Melting and freezing can also be reversed. These are **reversible changes**.'),
                p('Some changes cannot be reversed. When wood burns, ash and smoke are made, and you cannot turn them back into wood. Rusting and baking are also **irreversible changes**. In an irreversible change, new materials are formed.'),
                key('Reversible change: no new material is made, and you can get the original materials back. Irreversible change: new materials are formed, and the change cannot easily be undone.', 'Two kinds of change'),
                tip('Dissolving is not the same as melting. Sugar dissolves in water to make a solution. Chocolate melts when it is warmed. Both changes can be reversed.', 'Dissolving and melting'),
              ],
            }),
            pg('ks2s-ma-p2', 'example', 'Separating and changing', {
              blocks: [
                eg('How can you separate salt from salt water?', [
                  'Pour the salt water into a shallow dish.',
                  'Leave the dish in a warm place for several days.',
                  'The water evaporates into the air.',
                  'Salt crystals are left behind in the dish.',
                ], 'Evaporating the water reverses dissolving.'),
                p('A mixture of sand and water can be separated by **filtering**. The sand stays in the filter paper and the water passes through. A mixture of sand and stones can be separated with a **sieve**.'),
                eg('Which change is irreversible? A. Melting butter  B. Burning a candle  C. Freezing water  D. Dissolving sugar', [
                  'Melting, freezing and dissolving can usually be reversed.',
                  'When a candle burns, new materials such as smoke and soot are made.',
                  'Burning cannot be reversed.',
                ], 'B. Burning a candle.'),
              ],
            }),
            pg('ks2s-ma-p3', 'practice', 'Your turn', {
              tutorLine: 'Test your knowledge of properties and changes.',
              questions: [
                match('ks2s-ma-p1q', 'Match each property to the material that shows it best.', ['Transparent', 'Magnetic', 'Good conductor of electricity', 'Insoluble in water'], [
                  'Copper', 'Glass', 'Sand', 'Iron',
                ], [1, 3, 0, 2], 'Glass is transparent, iron is magnetic, copper conducts electricity and sand does not dissolve.'),
                mcq('ks2s-ma-p2q', 'Which of these changes can be reversed?', ['Melting chocolate', 'Burning wood', 'Rusting iron', 'Baking a cake'], 0, 'Melted chocolate can be set again by cooling it.'),
                multi('ks2s-ma-p3q', 'Select ALL the irreversible changes.', ['Burning paper', 'Rusting a nail', 'Melting ice', 'Evaporating salt water', 'Frying an egg'], [0, 1, 4], 'Burning, rusting and frying form new materials. Melting and evaporating can be reversed.'),
                fill('ks2s-ma-p4q', 'A material that dissolves in water is called [[1]].', [['soluble']], 'Soluble materials dissolve in water.'),
                tf('ks2s-ma-p5q', 'A mixture of sand and water can be separated by filtering.', true, 'The sand stays in the filter paper and the water passes through.'),
              ],
            }),
            pg('ks2s-ma-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks2s-ma-q1', 'How could you get salt back from salt water?', ['Evaporate the water', 'Burn the salt water', 'Freeze the salt water in a sealed pot', 'Filter the salt water'], 0, 'When the water evaporates, the salt is left behind.'),
                tf('ks2s-ma-q2', 'Dissolving sugar in water is the same as melting sugar.', false, 'Dissolving happens in water. Melting happens when a solid is warmed. They are different changes.'),
              ],
              blocks: [key('Group materials by properties such as hardness, solubility and conductivity. Reversible changes can be undone; irreversible changes make new materials.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Properties and changes of materials checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks2s-ma-c1', 'Which change is reversible?', ['Freezing water into ice', 'Burning coal', 'Rusting iron', 'Toasting bread'], 0, 'Ice can be melted back into water.'),
          fill('ks2s-ma-c2', 'When a liquid turns into a gas, the change is called [[1]].', [['evaporation']], 'Evaporation is a reversible change from liquid to gas.'),
          multi('ks2s-ma-c3', 'Select ALL the properties scientists use to compare materials.', ['Hardness', 'Solubility', 'Transparency', 'Conductivity', 'Price in the shop'], [0, 1, 2, 3], 'Hardness, solubility, transparency and conductivity are properties of the material. Price is not.'),
          tf('ks2s-ma-c4', 'New materials are formed in an irreversible change.', true, 'Burning wood makes ash and smoke, which are new materials.'),
          mcq('ks2s-ma-c5', 'A magnet picks up steel cans from a mixture of steel and aluminium cans. Why does this work?', ['Steel is magnetic but aluminium is not', 'Aluminium is heavier than steel', 'Steel dissolves in air', 'Aluminium is transparent'], 0, 'Only magnetic materials, such as iron and steel, are attracted to a magnet.'),
        ],
      },
      booster: [
        mcq('ks2s-ma-b1', 'Which property describes whether a material lets light through?', ['Transparency', 'Hardness', 'Magnetism', 'Solubility'], 0, 'Transparent materials let light through.'),
        fill('ks2s-ma-b2', 'Rusting iron is an [[1]] change because it cannot easily be reversed.', [['irreversible']], 'Rusting forms a new material, so it is irreversible.'),
        tf('ks2s-ma-b3', 'Evaporating water from salt water leaves the salt behind.', true, 'The water turns into a gas and the salt stays in the dish.'),
      ],
    },
    {
      id: 'ks2-earth-space',
      title: 'Earth and space',
      strand: 'Physics',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How the Earth, Sun and Moon move, why we have day, night and years, and the planets in our Solar System.',
      objectives: [
        'Describe the movement of the Earth and other planets relative to the Sun.',
        'Describe the Sun, Earth and Moon as approximately spherical bodies.',
      ],
      skills: ['Explaining day and night', 'Ordering the planets', 'Using a model to explain science'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks2s-earth-sun-moon',
          title: 'Earth, Sun and Moon',
          subtitle: 'Spin, orbit and the Solar System',
          objective: 'Describe how the Earth, Sun and Moon move and use this to explain day, night and the length of a year.',
          minutes: 9,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Orbit', meaning: 'The path one object takes as it travels around another object in space.' },
            { term: 'Axis', meaning: 'The imaginary line through the centre of a spinning object.' },
            { term: 'Satellite', meaning: 'An object that orbits a planet. The Moon is a natural satellite of the Earth.' },
            { term: 'Solar System', meaning: 'The Sun and everything that orbits it, including the eight planets.' },
          ],
          flashcards: [
            fc('What causes day and night?', 'The Earth spins on its axis once every 24 hours, so one side faces the Sun and the other faces away.'),
            fc('How long does the Earth take to orbit the Sun?', 'About 365¼ days, which is one year.'),
            fc('How long does the Moon take to orbit the Earth?', 'About 28 days.'),
          ],
          pages: [
            pg('ks2s-es-p1', 'teach', 'Moving through space', {
              tutorLine: 'I’m Ivy! Look up at the sky tonight. The Sun, the Earth and the Moon are always moving, and that is why we have day, night and years.',
              blocks: [
                p('The **Sun** is a star. It is a huge ball of hot gas that gives out light and heat. The **Earth** and the **Moon** are approximately spherical bodies. The Moon is a natural satellite that travels around the Earth.'),
                p('The Earth **spins** on its axis once every 24 hours. This is why we have **day and night**: the side of the Earth facing the Sun has day, and the side facing away has night.'),
                p('The Earth also **orbits** the Sun. One orbit takes about 365¼ days, which we call a year. Every four years we add an extra day, 29 February, to make a leap year.'),
                p('The Moon orbits the Earth. It takes about 28 days, roughly four weeks, to go around once. We always see the same side of the Moon from Earth.'),
                key('The Sun does not move around the Earth. The Sun seems to rise in the east and set in the west because the Earth spins from west to east.', 'Day and night'),
                p('The Sun is much larger than the Earth, and the Earth is much larger than the Moon. The Sun looks similar in size to the Moon only because it is much further away.'),
              ],
            }),
            pg('ks2s-es-p2', 'example', 'Planets and models', {
              blocks: [
                p('Eight planets orbit the Sun. In order from the Sun they are **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune**. Pluto is now classed as a dwarf planet.'),
                ul(['The four inner planets (Mercury, Venus, Earth and Mars) are small and rocky.', 'The four outer planets (Jupiter, Saturn, Uranus and Neptune) are much larger. Jupiter and Saturn are gas giants.']),
                eg('Question: Why does the Sun seem to move across the sky during the day?', [
                  'The Earth is spinning on its axis.',
                  'The Earth spins from west to east.',
                  'So the Sun appears to rise in the east and set in the west.',
                  'The Sun only seems to move. It is the Earth that is turning.',
                ], 'The Earth spins from west to east, so the Sun appears to move from east to west.'),
                eg('How to make a model of day and night', [
                  'Put a lamp (the Sun) on a table in a dark room.',
                  'Hold a ball (the Earth) on a stick. Mark a dot on one side for your home.',
                  'Turn the ball slowly from west to east in front of the lamp.',
                  'When the dot faces the lamp it is day. When the dot faces away it is night.',
                ], 'A model helps us explain something that is too big to see all at once.'),
                warn('The Moon does not make its own light. The Moon looks bright because it reflects light from the Sun.', 'Watch out'),
              ],
            }),
            pg('ks2s-es-p3', 'practice', 'Your turn', {
              tutorLine: 'Test your knowledge of the Earth, Sun and Moon.',
              questions: [
                mcq('ks2s-es-p1q', 'How long does it take the Earth to orbit the Sun once?', ['About 365¼ days', 'About 24 hours', 'About 28 days', 'About 10 years'], 0, 'One orbit of the Earth around the Sun takes about 365¼ days, which is one year.'),
                tf('ks2s-es-p2q', 'Day and night happen because the Earth spins on its axis.', true, 'The Earth spins once every 24 hours, so each side takes turns facing the Sun.'),
                fill('ks2s-es-p3q', 'The Moon orbits the Earth in about [[1]] days.', [['28', '27', 'twenty-eight', 'twenty eight']], 'The Moon takes about 28 days to orbit the Earth once.'),
                order('ks2s-es-p4q', 'Put the planets in order from the Sun.', ['Earth', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Uranus', 'Neptune'], [2, 4, 0, 1, 3, 5, 6, 7], 'The order from the Sun is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'),
                multi('ks2s-es-p5q', 'Select ALL the statements that are true about the Sun, Earth and Moon.', ['The Sun is a star.', 'The Earth and the Moon are approximately spherical.', 'The Moon is a natural satellite of the Earth.', 'The Sun orbits the Earth once a year.', 'The Moon makes its own light.'], [0, 1, 2], 'The Sun is a star, the Earth and Moon are approximately spherical, and the Moon is a natural satellite. The Earth orbits the Sun, and the Moon reflects light from the Sun.'),
              ],
            }),
            pg('ks2s-es-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks2s-es-q1', 'Why does the Sun seem to rise in the east?', ['The Earth spins from west to east', 'The Sun moves around the Earth from east to west', 'The Moon pushes the Sun', 'The Earth orbits the Sun once every 24 hours'], 0, 'The Earth spins from west to east, so the Sun appears to rise in the east and move west.'),
                mcq('ks2s-es-q2', 'Why do we add an extra day to February every four years?', ['Because one orbit of the Earth takes about 365¼ days, not a whole number of days', 'Because the Moon orbits the Earth every four years', 'Because the Earth spins faster every four years', 'Because the Sun is closer in February'], 0, 'Four quarter-days make one extra day, which gives a leap year every four years.'),
              ],
              blocks: [key('The Earth spins on its axis once a day (day and night) and orbits the Sun once a year. The Moon orbits the Earth about every 28 days.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Earth and space checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks2s-es-c1', 'Which planet is closest to the Sun?', ['Mercury', 'Venus', 'Earth', 'Mars'], 0, 'Mercury is the first planet from the Sun.'),
          fill('ks2s-es-c2', 'The Earth spins on its [[1]] once every 24 hours.', [['axis']], 'The Earth spins on its axis once a day.'),
          tf('ks2s-es-c3', 'The Moon gives out its own light.', false, 'The Moon reflects light from the Sun.'),
          mcq('ks2s-es-c4', 'What is a year?', ['The time it takes the Earth to orbit the Sun once', 'The time it takes the Earth to spin once', 'The time it takes the Moon to orbit the Earth once', 'The time it takes the Sun to spin once'], 0, 'A year is one orbit of the Earth around the Sun, about 365¼ days.'),
          mcq('ks2s-es-c5', 'Which is the best model to show day and night?', ['Spinning a ball in front of a lamp', 'Shining a torch on a still ball for a week', 'Putting a ball and a lamp side by side without moving them', 'Drawing a picture of the Moon'], 0, 'Spinning a ball in front of a lamp models the Earth turning in the light of the Sun.'),
        ],
      },
      booster: [
        mcq('ks2s-es-b1', 'How many planets orbit the Sun?', ['8', '7', '9', '12'], 0, 'There are eight planets. Pluto is now classed as a dwarf planet.'),
        tf('ks2s-es-b2', 'The Earth takes about 24 hours to spin once on its axis.', true, 'One spin of the Earth takes about 24 hours.'),
        fill('ks2s-es-b3', 'The Moon is a natural [[1]] of the Earth.', [['satellite']], 'The Moon orbits the Earth, so it is a natural satellite.'),
      ],
    },
    {
      id: 'ks2-forces',
      title: 'Forces',
      strand: 'Physics',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Gravity, friction, air resistance and water resistance, and how simple mechanisms such as levers and pulleys help us.',
      objectives: [
        'Explain that unsupported objects fall towards the Earth because of gravity.',
        'Identify the effects of air resistance, water resistance and friction.',
      ],
      skills: ['Naming forces', 'Explaining resistance', 'Describing how mechanisms help'],
      sources: [NC_SCIENCE],
      lessons: [
        {
          id: 'ks2s-forces-explained',
          title: 'Forces: gravity, friction and resistance',
          subtitle: 'Why things fall, slow down and speed up',
          objective: 'Describe gravity, friction, air resistance and water resistance, and explain how mechanisms make lifting easier.',
          minutes: 10,
          tutorId: 'ivy',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Force', meaning: 'A push or a pull. Forces can change how an object moves.' },
            { term: 'Weight', meaning: 'The force of gravity pulling an object down, measured in newtons.' },
            { term: 'Friction', meaning: 'A force between two surfaces that rub together and slow movement.' },
            { term: 'Drag', meaning: 'Resistance from air or water that pushes against a moving object.' },
          ],
          flashcards: [
            fc('What is gravity?', 'A force that pulls objects towards the centre of the Earth.'),
            fc('Which force slows a bicycle when the brakes are pressed?', 'Friction between the brake pads and the wheel.'),
            fc('Name three simple mechanisms that make lifting easier.', 'Levers, pulleys and gears.'),
          ],
          pages: [
            pg('ks2s-fo-p1', 'teach', 'Pushes, pulls and resistance', {
              tutorLine: 'I’m Ivy! Every push and every pull is a force. Today we find out how gravity, friction and resistance affect moving objects.',
              blocks: [
                p('A **force** is a push or a pull. Forces can make an object start moving, speed up, slow down, change direction or change shape.'),
                p('**Gravity** is a force that pulls objects towards the Earth. It makes unsupported objects fall to the ground. Gravity also keeps the Moon in orbit around the Earth and the planets in orbit around the Sun.'),
                p('The **weight** of an object is the force of gravity pulling it down. Weight is measured in newtons (N) using a force meter. **Mass**, measured in kilograms, is the amount of material in an object. Mass stays the same wherever you are.'),
                p('**Friction** is a force between two surfaces that rub together. It acts in the opposite direction to movement. **Air resistance** is resistance between a moving object and the air. **Water resistance** is resistance between a moving object and water. Both are types of **drag**.'),
                table(['Force', 'Direction', 'Example'], [
                  ['Gravity', 'Pulls towards the centre of the Earth', 'An apple falls from a tree'],
                  ['Friction', 'Acts against the movement', 'Bike brakes slow the wheel'],
                  ['Air resistance', 'Acts against movement through air', 'A parachute slows a skydiver'],
                  ['Water resistance', 'Acts against movement through water', 'A swimmer moves more slowly than a runner'],
                ]),
                key('Drag pushes against a moving object. Streamlined shapes reduce air resistance and water resistance.', 'Resistance'),
                p('Simple mechanisms such as **levers, pulleys and gears** make it easier to move or lift something. They let a small force do the job of a large one.'),
              ],
            }),
            pg('ks2s-fo-p2', 'example', 'Forces at work', {
              blocks: [
                eg('Why does a parachute slow a skydiver down?', [
                  'A skydiver falls because gravity pulls them down.',
                  'The open parachute has a large area, so it pushes against a lot of air.',
                  'Air resistance acts upwards, against the movement.',
                  'This slows the skydiver down to a safe speed.',
                ], 'A large surface area increases air resistance.'),
                eg('How do bike brakes use friction?', [
                  'When you squeeze the brake lever, the brake pads press against the wheel rim.',
                  'Friction between the pads and the rim acts against the turning wheel.',
                  'The wheel slows down and the bike stops.',
                ], 'Friction acts against motion and slows the wheel.'),
                eg('Lifting with a pulley', [
                  'A pulley is a wheel with a rope around it.',
                  'Pulling down on the rope lifts the load up.',
                  'A single pulley changes the direction of the force, which makes lifting easier.',
                ], 'A pulley lets you pull down to lift something up.'),
                tip('Smooth, streamlined shapes, such as a fish or an aeroplane, reduce water resistance and air resistance. This lets objects move faster for the same push.', 'Streamlining'),
              ],
            }),
            pg('ks2s-fo-p3', 'practice', 'Your turn', {
              tutorLine: 'Test your knowledge of forces.',
              questions: [
                mcq('ks2s-fo-p1q', 'In which direction does gravity pull an unsupported object?', ['Towards the centre of the Earth', 'Towards the sky', 'In the direction it is moving', 'Away from the ground'], 0, 'Gravity always pulls objects towards the centre of the Earth.'),
                multi('ks2s-fo-p2q', 'Select ALL the ways to reduce water resistance on a boat.', ['A streamlined hull', 'A smooth surface', 'A taller mast', 'A wide, flat bow'], [0, 1], 'A streamlined, smooth hull passes through water more easily. A taller mast and a wide bow increase resistance.'),
                fill('ks2s-fo-p3q', 'The force that slows a moving bicycle when the brakes press on the wheels is [[1]].', [['friction']], 'Friction between the brake pads and the wheel slows the bike.'),
                match('ks2s-fo-p4q', 'Match each force to its example.', ['Gravity', 'Friction', 'Air resistance', 'Water resistance'], [
                  'A boat slowing as it pushes through a river',
                  'A ball falling to the ground',
                  'A skydiver slowing down with a parachute open',
                  'Rubbing your hands together to warm them',
                ], [1, 3, 2, 0], 'Each force acts in a different situation.'),
                tf('ks2s-fo-p5q', 'Friction is always a nuisance and is never useful.', false, 'Friction is useful. It helps shoes grip the ground, brakes stop a bike and matches light.'),
              ],
            }),
            pg('ks2s-fo-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks2s-fo-q1', 'A shoe has a grooved rubber sole. Why?', ['To increase friction so the wearer does not slip', 'To reduce weight so the wearer can jump higher', 'To increase air resistance while walking', 'To make the shoe magnetic'], 0, 'Grooves and rubber increase friction between the shoe and the ground.'),
                mcq('ks2s-fo-q2', 'What is weight measured with, and in which unit?', ['A force meter, in newtons', 'A ruler, in centimetres', 'A thermometer, in degrees Celsius', 'A measuring jug, in millilitres'], 0, 'Weight is a force, so it is measured with a force meter in newtons.'),
              ],
              blocks: [key('Gravity pulls things down. Friction, air resistance and water resistance slow moving objects. Levers, pulleys and gears make lifting easier.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Forces checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks2s-fo-c1', 'What is gravity?', ['A force that pulls objects towards the Earth', 'A force that pushes objects sideways', 'A type of friction', 'A machine for lifting'], 0, 'Gravity pulls objects towards the centre of the Earth.'),
          fill('ks2s-fo-c2', 'Air resistance and water resistance are both types of [[1]].', [['drag', 'resistance']], 'Drag is the name for resistance from air or water.'),
          tf('ks2s-fo-c3', 'A parachute slows a skydiver because it increases air resistance.', true, 'The large area of the parachute pushes against a lot of air.'),
          mcq('ks2s-fo-c4', 'A toy car rolls across a carpet and slows down. Which force mainly causes this?', ['Friction', 'Gravity', 'Air resistance from the room', 'Magnetism'], 0, 'Friction between the wheels and the carpet slows the car.'),
          written('ks2s-fo-c5', 'A streamlined racing car is faster than a boxy car with the same engine. Explain why.', 2, [
            { text: 'The streamlined shape has less air resistance (drag).', accepted: ['streamlined', 'air resistance', 'drag', 'less resistance'] },
            { text: 'So less force pushes against the car and it can move faster.', accepted: ['pushes against', 'faster', 'slows down less', 'same engine', 'less force'] },
          ], 'A streamlined car has less air resistance acting against it. Less force pushes against the car, so it can go faster with the same engine.', 'Think about the force that acts against a car moving through air.', { hint: 'Use the words streamlined and air resistance.' }),
        ],
      },
      booster: [
        mcq('ks2s-fo-b1', 'Which force pulls a dropped stone to the ground?', ['Gravity', 'Friction', 'Air resistance', 'Magnetism'], 0, 'Gravity pulls the stone towards the Earth.'),
        tf('ks2s-fo-b2', 'Weight is measured in newtons with a force meter.', true, 'Weight is a force, so it is measured in newtons.'),
        fill('ks2s-fo-b3', 'A smooth, streamlined shape reduces air and water [[1]].', [['resistance', 'drag']], 'Streamlined shapes reduce resistance.'),
      ],
    },
  ],
});

export default engKs2Science;
