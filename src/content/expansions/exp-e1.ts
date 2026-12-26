import { eg, fc, fill, key, match, mcq, order, p, pg, REVIEW_DATE, table, tf, tip, ul, vocab } from '../builders';
import type { TopicExpansion } from './types';

/** England KS1: science, history, geography and art topics with complete single-lesson packs. */
export const expE1: TopicExpansion[] = [
  {
    courseId: 'eng-ks1-science',
    topic: {
      id: 'ks1-plants',
      title: 'Plants',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name common plants and trees, spot deciduous and evergreen trees, and see how plants grow from seeds and bulbs.',
      objectives: [
        'Identify and name common plants, including deciduous and evergreen trees.',
        'Describe how plants grow from seeds and bulbs.',
      ],
      lessons: [
        {
          id: 'xl-ks1-plants',
          title: 'Plants all around us',
          subtitle: 'Living things that grow',
          objective: 'Name common plants and trees, and say what a plant needs to grow.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Plant', meaning: 'A living thing that usually grows in the ground.' },
            { term: 'Deciduous', meaning: 'A tree that loses its leaves in autumn.' },
            { term: 'Evergreen', meaning: 'A tree that keeps its green leaves all year round.' },
          ],
          flashcards: [
            fc('What do deciduous trees do in autumn?', 'They lose their leaves.'),
            fc('Name a plant part that takes in water.', 'The roots.'),
          ],
          pages: [
            pg('ks1-plants-1', 'teach', 'Plants are living things', {
              tutorLine: 'Hello! I am Ivy. Let us look at plants and trees together.',
              blocks: [
                p('Plants are living things. They grow, and they need **water**, **light** and **air** to stay healthy. Most plants have roots, a stem and leaves.'),
                vocab([
                  ['Roots', 'The part of a plant that grows under the ground and takes in water.'],
                  ['Stem', 'The part that holds the plant up.'],
                  ['Flower', 'The part that makes seeds so new plants can grow.'],
                ]),
                ul(['A daisy and a daffodil are common plants.', 'An oak tree is a deciduous tree. It loses its leaves in autumn.', 'A holly tree is an evergreen tree. It keeps its green leaves all year round.']),
                key('A plant grows from a seed or a bulb. A daffodil grows from a bulb.', 'Remember'),
                tip('A common mistake is to think plants do not need air. Plants need air, water and light.', 'Watch out'),
              ],
            }),
            pg('ks1-plants-2', 'example', 'How a sunflower grows', {
              blocks: [
                eg('How does a sunflower grow from a seed?', ['A seed is planted in the soil.', 'The seed gets water and light.', 'A root grows down into the soil.', 'A little shoot grows up above the soil.', 'Leaves open and a yellow flower grows.'], 'A sunflower grows from a seed'),
                eg('Is a holly tree deciduous or evergreen?', ['Holly trees stay green in winter.', 'They keep their leaves all year round.', 'Trees that keep their leaves are called evergreen.'], 'Evergreen'),
                tip('Seeds and bulbs both hold everything a young plant needs to start growing.', 'Quick tip'),
              ],
            }),
            pg('ks1-plants-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-plants-p1', 'Which part of a plant takes in water from the soil?', ['Roots', 'Flower', 'Leaf', 'Petals'], 0, 'The roots grow under the ground and soak up water from the soil.'),
                tf('xq-ks1-plants-p2', 'Deciduous trees lose their leaves in autumn.', true, 'Deciduous trees like oak and apple lose their leaves in autumn, which is why we call them deciduous.'),
                fill('xq-ks1-plants-p3', 'Plants need water, light and [[1]] to grow well.', [['air']], 'Plants need water, light and air to grow well.'),
              ],
            }),
            pg('ks1-plants-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-plants-q1', 'Which of these trees is evergreen?', ['Oak', 'Holly', 'Apple', 'Horse chestnut'], 1, 'A holly tree keeps its green leaves all year round, so it is evergreen. The other trees lose their leaves in autumn.'),
                match('xq-ks1-plants-q2', 'Match each plant part to its job.', ['Roots', 'Stem', 'Flower'], ['Holds the plant up', 'Takes in water', 'Makes seeds'], [1, 0, 2], 'Roots take in water. The stem holds the plant up. The flower makes seeds.'),
                fill('xq-ks1-plants-q3', 'A daffodil grows from a [[1]].', [['bulb']], 'A daffodil grows from a bulb, which is like a tiny store of food under the ground.'),
              ],
              blocks: [key('Plants need water, light and air. Deciduous trees lose their leaves in autumn, and evergreen trees keep theirs all year.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Plants',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-plants-c1', 'Which of these do plants NOT need to grow well?', ['Water', 'Light', 'Air', 'Sweets'], 3, 'Plants need water, light and air. They do not eat sweets.'),
          tf('xq-ks1-plants-c2', 'Evergreen trees keep their leaves all year round.', true, 'Evergreen trees such as holly keep their green leaves all year round.'),
          order('xq-ks1-plants-c3', 'Put the stages of a plant growing in order, from first to last.', ['Flower opens', 'Seed is planted', 'Root grows down'], [1, 2, 0], 'First the seed is planted, then the root grows down, and last the flower opens.'),
          fill('xq-ks1-plants-c4', 'An oak tree loses its leaves in autumn, so it is a [[1]] tree.', [['deciduous']], 'Trees that lose their leaves in autumn are called deciduous.'),
        ],
      },
      booster: [
        mcq('xq-ks1-plants-b1', 'Which part of a plant grows under the ground?', ['Leaf', 'Root', 'Stem', 'Petals'], 1, 'The roots grow under the ground and take in water.'),
        tf('xq-ks1-plants-b2', 'All trees lose their leaves in winter.', false, 'Evergreen trees keep their leaves all year round, so not all trees lose their leaves.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-science',
    topic: {
      id: 'ks1-animals',
      title: 'Animals, including humans',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Meet fish, amphibians, reptiles, birds and mammals, and learn what every animal and human needs to stay alive.',
      objectives: [
        'Identify and name common animals, including fish, amphibians, reptiles, birds and mammals.',
        'Describe the basic needs of animals and humans for survival.',
      ],
      lessons: [
        {
          id: 'xl-ks1-animals',
          title: 'Animal groups',
          subtitle: 'Fish, amphibians, reptiles, birds and mammals',
          objective: 'Name the five animal groups, sort common animals into them, and say what animals need to stay alive.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mammal', meaning: 'An animal with fur or hair that feeds its babies on milk.' },
            { term: 'Amphibian', meaning: 'An animal that can live in water and on land, like a frog.' },
            { term: 'Reptile', meaning: 'An animal with dry, scaly skin, like a snake or lizard.' },
          ],
          flashcards: [
            fc('Which animal group has feathers?', 'Birds.'),
            fc('What do all animals need to stay alive?', 'Food, water and air.'),
          ],
          pages: [
            pg('ks1-animals-1', 'teach', 'The five animal groups', {
              tutorLine: 'Hello! I am Ivy. Let us meet the five big groups of animals.',
              blocks: [
                p('Scientists sort animals into groups. Each group has special features that help us spot it.'),
                table(['Group', 'What it has', 'Examples'], [
                  ['Fish', 'Fins and gills; lives in water', 'Goldfish, shark'],
                  ['Amphibians', 'Moist skin; lives in water and on land', 'Frog, newt'],
                  ['Reptiles', 'Dry, scaly skin', 'Snake, lizard, tortoise'],
                  ['Birds', 'Feathers, a beak and wings', 'Robin, owl, duck'],
                  ['Mammals', 'Fur or hair; feeds babies on milk', 'Cat, dog, human, whale'],
                ]),
                key('All animals, including humans, need food, water and air. They also need shelter to stay safe.', 'Remember'),
                tip('A common mistake is to think all animals with fins are fish or that whales are fish. Whales breathe air and feed their babies on milk, so they are mammals.', 'Watch out'),
              ],
            }),
            pg('ks1-animals-2', 'example', 'Which group does it belong to?', {
              blocks: [
                eg('Is a frog a reptile?', ['Look at the frog’s skin. It is moist, not dry and scaly.', 'A frog lives in water and on land.', 'Animals like this are amphibians.'], 'No, a frog is an amphibian'),
                eg('Why does a pet dog need fresh water every day?', ['A dog is a living thing.', 'All animals need water to stay alive.', 'Without water a dog would become very ill.'], 'Water helps the dog stay alive and healthy'),
                tip('Ask yourself: what covering does it have, and where does it live? That helps you find the group.', 'Quick tip'),
              ],
            }),
            pg('ks1-animals-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-animals-p1', 'Which group of animals has feathers?', ['Fish', 'Birds', 'Mammals', 'Reptiles'], 1, 'Birds are the only animals with feathers. They also have beaks and wings.'),
                tf('xq-ks1-animals-p2', 'A cat is a mammal.', true, 'A cat has fur and feeds its kittens on milk, so it is a mammal.'),
                fill('xq-ks1-animals-p3', 'Fish live in water and swim with [[1]].', [['fins']], 'Fish use fins to swim through the water.'),
              ],
            }),
            pg('ks1-animals-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-animals-q1', 'Which animal is a reptile?', ['Frog', 'Snake', 'Robin', 'Goldfish'], 1, 'A snake has dry, scaly skin, so it is a reptile. A frog is an amphibian, a robin is a bird and a goldfish is a fish.'),
                match('xq-ks1-animals-q2', 'Match each animal group to what it has.', ['Fish', 'Bird', 'Mammal'], ['Feathers', 'Fur or hair', 'Fins and gills'], [2, 0, 1], 'Fish have fins and gills, birds have feathers, and mammals have fur or hair.'),
                mcq('xq-ks1-animals-q3', 'What do all animals and humans need to stay alive?', ['Toys and games', 'Food, water and air', 'Television', 'Books'], 1, 'Every animal and human needs food, water and air to survive.'),
              ],
              blocks: [key('The five groups are fish, amphibians, reptiles, birds and mammals. All animals need food, water and air.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Animals, including humans',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-animals-c1', 'A frog belongs to which animal group?', ['Fish', 'Amphibians', 'Birds', 'Mammals'], 1, 'A frog has moist skin and lives in water and on land, so it is an amphibian.'),
          tf('xq-ks1-animals-c2', 'Reptiles have dry, scaly skin.', true, 'Reptiles such as snakes and lizards have dry, scaly skin.'),
          order('xq-ks1-animals-c3', 'Put these animals in order from smallest to largest.', ['Elephant', 'Mouse', 'Cat'], [1, 2, 0], 'A mouse is smaller than a cat, and a cat is smaller than an elephant.'),
          fill('xq-ks1-animals-c4', 'Birds have feathers and a [[1]] instead of teeth.', [['beak']], 'Birds have a beak for eating instead of teeth.'),
        ],
      },
      booster: [
        mcq('xq-ks1-animals-b1', 'Which group of animals feeds its babies on milk?', ['Fish', 'Mammals', 'Birds', 'Amphibians'], 1, 'Mammals have fur or hair and feed their babies on milk.'),
        tf('xq-ks1-animals-b2', 'All animals need food and water.', true, 'Food and water help every animal stay alive.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-science',
    topic: {
      id: 'ks1-materials',
      title: 'Everyday materials',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Tell objects apart from the materials they are made from, and describe simple properties such as hard, bendy and waterproof.',
      objectives: [
        'Distinguish between objects and the materials they are made from.',
        'Describe simple physical properties of everyday materials.',
      ],
      lessons: [
        {
          id: 'xl-ks1-materials',
          title: 'What things are made of',
          subtitle: 'Objects, materials and their properties',
          objective: 'Name everyday materials, say what an object is made from, and describe how a material looks and feels.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Object', meaning: 'A thing you can see and touch, like a spoon or a chair.' },
            { term: 'Material', meaning: 'What an object is made from, like wood, metal or glass.' },
            { term: 'Waterproof', meaning: 'A material that does not let water through.' },
          ],
          flashcards: [
            fc('What material is a window usually made from?', 'Glass.'),
            fc('Which material comes from trees?', 'Wood.'),
          ],
          pages: [
            pg('ks1-materials-1', 'teach', 'Objects and materials', {
              tutorLine: 'Hello! I am Ivy. Let us find out what everyday things are made from.',
              blocks: [
                p('Everything around you is an **object** made from a **material**. A spoon is an object. It can be made from metal or from wood. Metal and wood are materials.'),
                table(['Material', 'Where you see it', 'How it feels'], [
                  ['Wood', 'Tables, pencils, doors', 'Hard and warm'],
                  ['Metal', 'Keys, spoons, cars', 'Hard and shiny'],
                  ['Glass', 'Windows, bottles', 'Smooth and see-through'],
                  ['Fabric', 'Clothes, curtains', 'Soft and bendy'],
                ]),
                key('We choose a material because of its properties. A raincoat is waterproof so it keeps rain out.', 'Remember'),
                tip('A common mistake is to mix up the object and the material. “Window” is the object. “Glass” is the material.', 'Watch out'),
              ],
            }),
            pg('ks1-materials-2', 'example', 'Why choose this material?', {
              blocks: [
                eg('Why is a window made from glass?', ['A window is an object that lets light into a room.', 'Glass is transparent, which means you can see through it.', 'So glass is a good material for a window.'], 'Glass lets light through'),
                eg('Why is a raincoat made from a waterproof material?', ['Rain falls on the coat.', 'A waterproof material does not let water through.', 'So the person wearing the coat stays dry.'], 'To keep the wearer dry'),
                tip('Think about what the object must do. Then pick the material that does that job best.', 'Quick tip'),
              ],
            }),
            pg('ks1-materials-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-materials-p1', 'Which material is see-through?', ['Wood', 'Glass', 'Metal', 'Fabric'], 1, 'Glass is transparent, so you can see through it. Wood, metal and fabric are not see-through.'),
                tf('xq-ks1-materials-p2', 'A wooden spoon is made of metal.', false, 'A wooden spoon is made of wood. A metal spoon is the one made of metal.'),
                fill('xq-ks1-materials-p3', 'A raincoat is made from a [[1]] material that keeps rain out.', [['waterproof']], 'Waterproof materials do not let water through, so they keep rain out.'),
              ],
            }),
            pg('ks1-materials-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-materials-q1', 'Which object is made of metal?', ['Paper book', 'Metal key', 'Cotton shirt', 'Glass window'], 1, 'A key is an object made from metal. The book is paper, the shirt is cotton fabric and the window is glass.'),
                match('xq-ks1-materials-q2', 'Match each material to an object made from it.', ['Glass', 'Cotton', 'Wood'], ['Window', 'T-shirt', 'Table'], [0, 1, 2], 'Glass is used for windows, cotton fabric for T-shirts and wood for tables.'),
                fill('xq-ks1-materials-q3', 'A material that bends easily is [[1]].', [['bendy', 'flexible']], 'Bendy, or flexible, materials bend without breaking. Fabric is bendy. Metal is usually stiff.'),
              ],
              blocks: [key('An object is a thing. A material is what it is made from. We pick materials for their properties, like waterproof or see-through.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Everyday materials',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-materials-c1', 'Which material comes from trees?', ['Plastic', 'Wood', 'Metal', 'Glass'], 1, 'Wood comes from trees. Plastic, metal and glass do not.'),
          tf('xq-ks1-materials-c2', 'A brick is soft and bendy.', false, 'A brick is hard and stiff. It is not soft or bendy.'),
          match('xq-ks1-materials-c3', 'Match each property to what it means.', ['Shiny', 'Waterproof', 'Transparent'], ['Lets light through', 'Shines in the light', 'Keeps water out'], [1, 2, 0], 'Shiny means it shines in the light, waterproof means it keeps water out, and transparent means it lets light through.'),
          fill('xq-ks1-materials-c4', 'A window is made of [[1]].', [['glass']], 'Windows are made from glass because it is see-through.'),
        ],
      },
      booster: [
        tf('xq-ks1-materials-b1', 'Paper is made from wood.', true, 'Paper is made from wood pulp, which comes from trees.'),
        mcq('xq-ks1-materials-b2', 'Which material is best for a window?', ['Wood', 'Glass', 'Fabric', 'Paper'], 1, 'Glass is see-through, so it is best for a window.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-science',
    topic: {
      id: 'ks1-seasons',
      title: 'Seasonal changes',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name the four seasons, describe typical weather in each one, and spot how plants, animals and clothes change through the year.',
      objectives: ['Observe changes across the four seasons and describe the weather associated with them.'],
      lessons: [
        {
          id: 'xl-ks1-seasons',
          title: 'The four seasons',
          subtitle: 'Spring, summer, autumn and winter',
          objective: 'Name the four seasons in order and describe the weather and changes you see in each one.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Season', meaning: 'One of the four parts of the year: spring, summer, autumn or winter.' },
            { term: 'Frost', meaning: 'A thin layer of ice that forms on cold nights.' },
            { term: 'Blossom', meaning: 'The flowers on fruit trees in spring.' },
          ],
          flashcards: [
            fc('How many seasons are there in a year?', 'Four.'),
            fc('In which season do deciduous trees lose their leaves?', 'Autumn.'),
          ],
          pages: [
            pg('ks1-seasons-1', 'teach', 'Weather through the year', {
              tutorLine: 'Hello! I am Ivy. Let us walk through the four seasons together.',
              blocks: [
                p('Every year has **four seasons**: spring, summer, autumn and winter. Each season brings different weather, and plants and animals change too.'),
                table(['Season', 'Weather', 'What changes'], [
                  ['Spring', 'Showers and warmer days', 'New shoots, blossom and baby animals'],
                  ['Summer', 'Sunny, warm, long days', 'Full green leaves and ripe fruit'],
                  ['Autumn', 'Cooler, wind and rain', 'Leaves change colour and fall'],
                  ['Winter', 'Cold, frost, sometimes snow', 'Short days and bare branches'],
                ]),
                key('In the UK, days are longest in summer and shortest in winter.', 'Remember'),
                tip('A common mistake is to think it always snows in winter. In the UK, winter is often wet and windy, and snow does not fall every year.', 'Watch out'),
              ],
            }),
            pg('ks1-seasons-2', 'example', 'Which season is it?', {
              blocks: [
                eg('The leaves on the oak tree turn brown and fall. Which season is it?', ['Leaves fall from deciduous trees.', 'This happens when the weather turns cooler.', 'That season is autumn.'], 'Autumn'),
                eg('Mia wears a warm coat, a hat and a scarf. Why?', ['Warm clothes keep the cold out.', 'The weather is cold in winter.', 'So Mia is getting ready for winter.'], 'It is winter'),
                tip('Look at the trees and think about the weather. That tells you the season.', 'Quick tip'),
              ],
            }),
            pg('ks1-seasons-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-seasons-p1', 'In which season is it usually coldest?', ['Spring', 'Summer', 'Autumn', 'Winter'], 3, 'Winter is the coldest season, with short days and frosty weather.'),
                tf('xq-ks1-seasons-p2', 'Baby lambs are often born in spring.', true, 'Many farm animals, such as sheep, have their young in spring when the weather is warmer.'),
                fill('xq-ks1-seasons-p3', 'In [[1]], the days are long and the weather is warm and sunny.', [['summer']], 'Summer has the longest, warmest and sunniest days of the year.'),
              ],
            }),
            pg('ks1-seasons-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-seasons-q1', 'When do leaves fall from deciduous trees?', ['Spring', 'Summer', 'Autumn', 'Winter'], 2, 'In autumn the leaves change colour and fall from deciduous trees.'),
                match('xq-ks1-seasons-q2', 'Match each season to what you often see.', ['Spring', 'Summer', 'Winter'], ['Cold and frosty', 'New shoots grow', 'Long sunny days'], [1, 2, 0], 'Spring brings new shoots, summer has long sunny days, and winter is cold and frosty.'),
                order('xq-ks1-seasons-q3', 'Put the seasons in order, starting with spring.', ['Autumn', 'Spring', 'Winter', 'Summer'], [1, 3, 0, 2], 'The order is spring, summer, autumn, winter.'),
              ],
              blocks: [key('There are four seasons: spring, summer, autumn and winter. Each has its own weather and changes.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Seasonal changes',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-seasons-c1', 'How many seasons are there in a year?', ['2', '3', '4', '5'], 2, 'There are four seasons: spring, summer, autumn and winter.'),
          tf('xq-ks1-seasons-c2', 'Days are shorter in winter than in summer.', true, 'In winter the days are short, and in summer they are long.'),
          fill('xq-ks1-seasons-c3', 'New leaves and blossom grow in [[1]].', [['spring']], 'In spring new leaves, shoots and blossom grow after the cold winter.'),
          match('xq-ks1-seasons-c4', 'Match each item to when you would use it.', ['Raincoat', 'Sunhat', 'Warm coat'], ['Summer', 'Winter', 'Rainy spring day'], [2, 0, 1], 'A raincoat is for a rainy spring day, a sunhat for summer and a warm coat for winter.'),
        ],
      },
      booster: [
        mcq('xq-ks1-seasons-b1', 'Which clothes are best for winter?', ['Shorts and sandals', 'Warm coat, hat and scarf', 'Swimming costume', 'Sunglasses'], 1, 'Winter is cold, so a warm coat, hat and scarf help you stay warm.'),
        tf('xq-ks1-seasons-b2', 'Leaves on deciduous trees change colour in autumn.', true, 'In autumn, leaves on deciduous trees turn yellow, orange or brown before they fall.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-history',
    topic: {
      id: 'ks1-living-memory',
      title: 'Changes within living memory',
      strand: 'Chronology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find out how everyday life in the UK has changed in the time that older people alive today can remember.',
      objectives: ['Identify changes in national life within living memory and talk about them.'],
      lessons: [
        {
          id: 'xl-ks1-living-memory',
          title: 'When our grandparents were young',
          subtitle: 'How everyday life has changed',
          objective: 'Say what “within living memory” means and give examples of how home life, shopping and travel have changed.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Living memory', meaning: 'Things that older people alive today can still remember.' },
            { term: 'Then', meaning: 'What life was like in the past.' },
            { term: 'Now', meaning: 'What life is like today.' },
          ],
          flashcards: [
            fc('What does “within living memory” mean?', 'Things that older people alive today remember.'),
            fc('How did people listen to music long ago?', 'On records or cassette tapes.'),
          ],
          pages: [
            pg('ks1-living-memory-1', 'teach', 'Then and now', {
              tutorLine: 'Hello! I am Chronos. Let us find out how life has changed since grandparents were young.',
              blocks: [
                p('**Living memory** means the time that older people alive today can still remember. Your grandparents and great-grandparents can tell you what life was like when they were children.'),
                table(['Then (long ago)', 'Now (today)'], [
                  ['Music on records and cassette tapes', 'Music on phones and tablets'],
                  ['Letters sent by post', 'Messages sent by phone'],
                  ['Paying with coins and paper money', 'Paying by card or phone'],
                  ['Televisions with a few channels', 'Streaming films and programmes'],
                ]),
                key('Life has changed a lot within living memory. We can ask older people about it.', 'Remember'),
                tip('A common mistake is to think living memory means hundreds of years ago. It only goes back to the time older people can remember.', 'Watch out'),
              ],
            }),
            pg('ks1-living-memory-2', 'example', 'Asking questions about the past', {
              blocks: [
                eg('How did your grandparent listen to music when they were ten?', ['Ask them what they used.', 'They may say records or cassette tapes.', 'Today we listen to music on phones.'], 'On records or cassette tapes'),
                eg('How did families send news to relatives far away?', ['Long ago, people wrote letters and posted them.', 'Today many people send messages on a phone.', 'Messages arrive much faster now.'], 'Letters then, messages now'),
                tip('Older relatives are a great source of stories about living memory. Ask them what school was like.', 'Quick tip'),
              ],
            }),
            pg('ks1-living-memory-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-living-memory-p1', 'What does “within living memory” mean?', ['Events from 1,000 years ago', 'Things older people alive today remember', 'Things that have not happened yet', 'Stories about dragons'], 1, 'Living memory is the time that older people alive today can remember.'),
                tf('xq-ks1-living-memory-p2', 'People in living memory used mobile phones and tablets when they were young.', false, 'Mobile phones and tablets came much later. Children in living memory listened to records or tapes.'),
                fill('xq-ks1-living-memory-p3', 'Long ago, people often wrote letters. Today many people send [[1]] on a phone.', [['messages', 'texts', 'emails']], 'Messages and texts arrive in seconds on a phone, but letters took days to arrive.'),
              ],
            }),
            pg('ks1-living-memory-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-living-memory-q1', 'Which of these is a change within living memory?', ['Dinosaurs dying out', 'Romans building roads', 'Watching films on tablets instead of video tapes', 'Making the first stone tools'], 2, 'Watching films on tablets is a recent change that older people alive today have seen happen.'),
                match('xq-ks1-living-memory-q2', 'Match each thing from the past to what we use today.', ['Record player', 'Video tape', 'Mobile phone'], ['Streaming films', 'Music on a disc', 'Recording TV to watch later'], [1, 2, 0], 'A record player played music on a disc. A video tape recorded TV to watch later. Today a mobile phone can stream films.'),
                fill('xq-ks1-living-memory-q3', 'Nowadays most homes have a colour [[1]] with many channels.', [['television', 'tv']], 'Televisions today are usually colour and have many channels.'),
              ],
              blocks: [key('Living memory is the time older people alive today can remember. Homes, shops, travel and toys have all changed in that time.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Changes within living memory',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-living-memory-c1', 'Who can tell us most about living memory?', ['A grandparent or older neighbour', 'A pet', 'A baby', 'A robot'], 0, 'A grandparent or older neighbour remembers life from many years ago.'),
          tf('xq-ks1-living-memory-c2', 'Shopping has changed because many people now pay by card instead of cash.', true, 'Paying by card or phone is now common, while long ago most people paid with coins and notes.'),
          order('xq-ks1-living-memory-c3', 'Put these in order from oldest to newest.', ['Mobile phone', 'Record player', 'Cassette tape'], [1, 2, 0], 'The record player came first, then the cassette tape, then the mobile phone.'),
          fill('xq-ks1-living-memory-c4', 'Older people can tell us what life was like when they were [[1]].', [['young', 'children', 'little']], 'Older people can remember their childhood, so they tell us what life was like when they were young.'),
        ],
      },
      booster: [
        tf('xq-ks1-living-memory-b1', 'Television pictures were once only black and white.', true, 'Early television was in black and white. Colour television came later.'),
        mcq('xq-ks1-living-memory-b2', 'What is one good way to learn about living memory?', ['Ask an older relative', 'Read about dinosaurs', 'Look at a blank page', 'Guess'], 0, 'Older relatives remember living memory, so asking them is a good way to learn.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-history',
    topic: {
      id: 'ks1-events',
      title: 'Events beyond living memory',
      strand: 'Events',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn what happened in the Great Fire of London in 1666, why the fire spread and how London was rebuilt.',
      objectives: ['Learn about significant national or global events, such as the Great Fire of London.'],
      lessons: [
        {
          id: 'xl-ks1-events',
          title: 'The Great Fire of London',
          subtitle: 'London, 1666',
          objective: 'Say when and where the Great Fire of London started, why it spread and how people stopped it.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Firebreak', meaning: 'A gap made by pulling down buildings so a fire cannot spread across it.' },
            { term: 'Diary', meaning: 'A book in which a person writes about what happens each day.' },
            { term: 'Rebuild', meaning: 'To build something again after it has been damaged.' },
          ],
          flashcards: [
            fc('In what year was the Great Fire of London?', '1666.'),
            fc('Where did the Great Fire of London start?', 'In a bakery on Pudding Lane.'),
          ],
          pages: [
            pg('ks1-events-1', 'teach', 'How the fire started', {
              tutorLine: 'Hello! I am Chronos. Let us travel back to London in 1666.',
              blocks: [
                p('The **Great Fire of London** started on 2 September 1666. It began in a bakery on **Pudding Lane**. The fire lasted for about four days and destroyed many homes and buildings.'),
                ul(['Houses in London were mostly made of wood.', 'Houses stood very close together in narrow streets.', 'A strong wind blew the flames from house to house.', 'People used buckets of water and long hooks to try to stop the fire.', 'Samuel Pepys wrote about the fire in his diary.'],),
                key('The fire spread quickly because the houses were wooden, close together and the wind was strong.', 'Remember'),
                tip('A common mistake is to think people had fire engines like we do today. In 1666 people fought the fire with buckets and hooks.', 'Watch out'),
              ],
            }),
            pg('ks1-events-2', 'example', 'Why did the fire spread?', {
              blocks: [
                eg('Why did the fire spread so quickly?', ['The houses were made of wood.', 'The houses were built close together.', 'A strong wind blew the flames onwards.'], 'Wooden houses, close together, with strong wind'),
                eg('How did people try to stop the fire?', ['They threw buckets of water on the flames.', 'They used hooks to pull down houses.', 'Pulling down houses made gaps, called firebreaks.', 'The gaps stopped the fire from crossing.'], 'With water and firebreaks'),
                tip('When you learn about an event, ask: what happened, when, where and why?', 'Quick tip'),
              ],
            }),
            pg('ks1-events-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-events-p1', 'In which year was the Great Fire of London?', ['1066', '1666', '1766', '1966'], 1, 'The Great Fire of London happened in 1666.'),
                tf('xq-ks1-events-p2', 'The fire started in a bakery on Pudding Lane.', true, 'The fire began in a bakery on Pudding Lane in London.'),
                fill('xq-ks1-events-p3', 'The Great Fire of London happened in the year [[1]].', [['1666']], 'The fire began on 2 September 1666.'),
              ],
            }),
            pg('ks1-events-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-events-q1', 'Why did the fire spread so quickly?', ['Houses were made of wood and close together', 'It was raining heavily', 'People had fire engines', 'Houses were made of brick'], 0, 'Wooden houses built close together let the fire spread quickly, helped by a strong wind.'),
                tf('xq-ks1-events-q2', 'After the fire, many new houses in London were built of brick and stone.', true, 'Brick and stone do not burn easily, so many new houses were built from them after the fire.'),
                match('xq-ks1-events-q3', 'Match each item to what it tells us.', ['Samuel Pepys', 'Pudding Lane', 'Fire hook'], ['A diary writer who saw the fire', 'Where the fire started', 'A tool used to pull down houses'], [0, 1, 2], 'Samuel Pepys wrote about the fire in his diary. The fire started on Pudding Lane. Fire hooks were used to pull down houses.'),
              ],
              blocks: [key('The Great Fire of London began in 1666 on Pudding Lane. Wooden houses and wind helped it spread. Afterwards London was rebuilt in brick and stone.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Events beyond living memory',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-events-c1', 'Where did the Great Fire of London start?', ['A bakery on Pudding Lane', 'A castle', 'A ship', 'A school'], 0, 'The fire started in a bakery on Pudding Lane in London.'),
          tf('xq-ks1-events-c2', 'The Great Fire of London happened more than 300 years ago.', true, 'The fire was in 1666, which is more than 300 years before today.'),
          order('xq-ks1-events-c3', 'Put these events in order, from first to last.', ['People pulled down houses to make gaps', 'A fire started in a bakery', 'New brick houses were built'], [1, 2, 0], 'First the fire started, then people pulled down houses to make gaps, and after the fire new brick houses were built.'),
          fill('xq-ks1-events-c4', 'People carried [[1]] in buckets to throw on the fire.', [['water']], 'People passed buckets of water to throw on the flames.'),
        ],
      },
      booster: [
        tf('xq-ks1-events-b1', 'The Great Fire of London happened in 1666.', true, 'Yes, the fire started in September 1666.'),
        mcq('xq-ks1-events-b2', 'What did many new London houses use after the fire?', ['Wood', 'Paper', 'Brick', 'Cloth'], 2, 'After the fire many new houses were built of brick, which does not burn easily.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-history',
    topic: {
      id: 'ks1-people',
      title: 'Lives of significant individuals',
      strand: 'People',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare the lives of Florence Nightingale, Mary Seacole and Queen Victoria, and see how we learn about people from the past.',
      objectives: ['Compare the lives of significant people from different periods.'],
      lessons: [
        {
          id: 'xl-ks1-people',
          title: 'People who made a difference',
          subtitle: 'Nurses and a queen from the past',
          objective: 'Say who Florence Nightingale, Mary Seacole and Queen Victoria were, and compare their lives.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Significant', meaning: 'Important, and remembered for making a difference.' },
            { term: 'Portrait', meaning: 'A painting or drawing of a person.' },
            { term: 'Reign', meaning: 'The time a king or queen rules.' },
          ],
          flashcards: [
            fc('Who was known as “The Lady with the Lamp”?', 'Florence Nightingale.'),
            fc('Which queen reigned for 63 years in the 1800s?', 'Queen Victoria.'),
          ],
          pages: [
            pg('ks1-people-1', 'teach', 'Three people from the past', {
              tutorLine: 'Hello! I am Chronos. Let us meet three people who lived more than 150 years ago.',
              blocks: [
                p('We can learn about people who lived long ago from **portraits**, letters, diaries and books about them. Here are three significant people from the 1800s.'),
                table(['Person', 'When she lived', 'What she is remembered for'], [
                  ['Mary Seacole', '1805–1881', 'A nurse born in Jamaica who cared for soldiers in the Crimean War'],
                  ['Queen Victoria', '1819–1901', 'Queen of the United Kingdom for 63 years'],
                  ['Florence Nightingale', '1820–1910', 'A nurse who made hospitals cleaner; known as “The Lady with the Lamp”'],
                ]),
                key('Florence Nightingale and Mary Seacole both helped sick soldiers during the Crimean War.', 'Remember'),
                tip('A common mistake is to think only one person helped in the Crimean War. Both women went to care for the soldiers, in different ways.', 'Watch out'),
              ],
            }),
            pg('ks1-people-2', 'example', 'Comparing two nurses', {
              blocks: [
                eg('How were Florence Nightingale and Mary Seacole similar?', ['Both were nurses.', 'Both helped soldiers during the Crimean War.', 'Both lived more than 150 years ago.'], 'Both nursed soldiers in the Crimean War'),
                eg('How do we know about people who lived long ago?', ['Artists painted their portraits.', 'Some people wrote letters and diaries.', 'Writers have written books about their lives.'], 'From portraits, diaries, letters and books'),
                tip('To compare two people, look for what is the same and what is different.', 'Quick tip'),
              ],
            }),
            pg('ks1-people-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-people-p1', 'Who was known as “The Lady with the Lamp”?', ['Mary Seacole', 'Florence Nightingale', 'Queen Victoria', 'Queen Elizabeth I'], 1, 'Florence Nightingale checked on wounded soldiers at night with a lamp, so she was called “The Lady with the Lamp”.'),
                tf('xq-ks1-people-p2', 'Mary Seacole was born in Jamaica.', true, 'Mary Seacole was born in Jamaica in 1805.'),
                fill('xq-ks1-people-p3', 'During the Crimean War, Florence Nightingale worked as a [[1]] and helped sick soldiers.', [['nurse']], 'Florence Nightingale was a nurse who cared for sick and wounded soldiers in the Crimean War.'),
              ],
            }),
            pg('ks1-people-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-people-q1', 'Which queen reigned for 63 years in the 1800s?', ['Queen Elizabeth I', 'Queen Victoria', 'Queen Elizabeth II', 'Queen Anne'], 1, 'Queen Victoria became queen in 1837 and reigned for 63 years.'),
                match('xq-ks1-people-q2', 'Match each person to something they are remembered for.', ['Florence Nightingale', 'Mary Seacole', 'Queen Victoria'], ['Opened a nursing school', 'Set up the British Hotel for sick soldiers', 'Married Prince Albert'], [0, 1, 2], 'Florence Nightingale opened a nursing school, Mary Seacole set up the British Hotel, and Queen Victoria married Prince Albert.'),
                tf('xq-ks1-people-q3', 'Florence Nightingale and Mary Seacole both helped soldiers during the Crimean War.', true, 'Both women nursed soldiers during the Crimean War.'),
              ],
              blocks: [key('Florence Nightingale and Mary Seacole were nurses who helped soldiers. Queen Victoria reigned for 63 years. We learn about them from portraits, diaries and books.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Lives of significant individuals',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-people-c1', 'About how long ago was Queen Victoria born?', ['About 30 years ago', 'About 200 years ago', 'About 1,000 years ago', 'About 5 years ago'], 1, 'Queen Victoria was born in 1819, which is more than 200 years ago.'),
          tf('xq-ks1-people-c2', 'Florence Nightingale was a soldier in the Crimean War.', false, 'Florence Nightingale was a nurse, not a soldier. She cared for sick and wounded soldiers in the Crimean War.'),
          order('xq-ks1-people-c3', 'Put these people in order of birth, from earliest to latest.', ['Queen Victoria', 'Mary Seacole', 'Florence Nightingale'], [1, 0, 2], 'Mary Seacole was born in 1805, Queen Victoria in 1819 and Florence Nightingale in 1820.'),
          fill('xq-ks1-people-c4', 'Queen Victoria became queen in [[1]].', [['1837']], 'Queen Victoria became queen in 1837, when she was 18 years old.'),
        ],
      },
      booster: [
        mcq('xq-ks1-people-b1', 'What job did both Florence Nightingale and Mary Seacole do?', ['Teacher', 'Soldier', 'Nurse', 'Farmer'], 2, 'Both women worked as nurses and cared for sick soldiers.'),
        tf('xq-ks1-people-b2', 'We can learn about people from long ago from portraits and diaries.', true, 'Portraits, diaries and letters help us find out about people from the past.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-geography',
    topic: {
      id: 'ks1-local',
      title: 'Our local area',
      strand: 'Place knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Study the school and its grounds with simple fieldwork, and find features on a simple map or plan.',
      objectives: [
        'Use simple fieldwork and observational skills to study the school and its grounds.',
        'Use simple maps and plans to identify features.',
      ],
      lessons: [
        {
          id: 'xl-ks1-local',
          title: 'Looking at our school',
          subtitle: 'Fieldwork and simple plans',
          objective: 'Say how we study our local area, and use a simple plan to find places.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Fieldwork', meaning: 'Going outside to look carefully and find things out for yourself.' },
            { term: 'Plan', meaning: 'A drawing of a place as if you were looking down from above.' },
            { term: 'Symbol', meaning: 'A simple picture or sign that stands for something on a map.' },
          ],
          flashcards: [
            fc('What is a plan?', 'A drawing of a place from above.'),
            fc('What do we call looking carefully around the school grounds?', 'Fieldwork.'),
          ],
          pages: [
            pg('ks1-local-1', 'teach', 'Our local area', {
              tutorLine: 'Hello! I am Terra. Let us look at our school and draw a plan of it.',
              blocks: [
                p('Our **local area** is the place around our home and school. We find out about it by going outside and looking carefully. This is called **fieldwork**.'),
                ul(['Walk around the school and name what you see: the playground, the hall, the field, trees and paths.', 'Look at the size, shape and colour of each feature.', 'Draw a plan of the school from above, like a bird flying over it.', 'Use simple symbols on the plan: a tree, a path, a building or a pond.'],),
                key('A plan shows a place from above. Symbols on a plan help us find features.', 'Remember'),
                tip('A common mistake is to draw a plan as if you are standing in front of the building. A plan is always seen from above.', 'Watch out'),
              ],
            }),
            pg('ks1-local-2', 'example', 'Making a plan of our classroom', {
              blocks: [
                eg('How do we make a plan of our classroom?', ['Stand at the door and look at the room.', 'Draw the outline of the room from above.', 'Draw the door, the windows and the board.', 'Add symbols for desks, tables and shelves.'], 'A drawing seen from above'),
                eg('How do we find the pond on a school plan?', ['Look for the pond symbol on the plan.', 'Read the labels or the key.', 'The pond is next to the trees.'], 'Find its symbol and read the label'),
                tip('Always add a key to your plan so other people understand your symbols.', 'Quick tip'),
              ],
            }),
            pg('ks1-local-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-local-p1', 'What is a plan?', ['A list of names', 'A drawing of a place seen from above', 'A story about a school', 'A photo taken from the ground'], 1, 'A plan is a simple drawing of a place seen from above.'),
                tf('xq-ks1-local-p2', 'A tree can be shown with a symbol on a map.', true, 'Maps use simple symbols, such as a small tree shape, to stand for real things.'),
                fill('xq-ks1-local-p3', 'A map or plan shows a place from [[1]], as if you were a bird flying over it.', [['above']], 'Plans and maps show places from above.'),
              ],
            }),
            pg('ks1-local-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-local-q1', 'What do we call looking carefully around the school grounds to learn about them?', ['Fieldwork', 'Story time', 'Painting', 'Singing'], 0, 'Going outside and observing carefully is called fieldwork.'),
                match('xq-ks1-local-q2', 'Match each feature to its symbol.', ['Path', 'Pond', 'Tree'], ['Symbol for water', 'Symbol for walking', 'Symbol for a plant'], [1, 0, 2], 'A path has a walking symbol, a pond has a water symbol and a tree has a plant symbol.'),
                order('xq-ks1-local-q3', 'Put these steps for making a plan in order.', ['Draw the symbols', 'Look carefully at the area', 'Draw the outline'], [1, 2, 0], 'First look carefully, then draw the outline, then add the symbols.'),
              ],
              blocks: [key('We use fieldwork to study our local area. A plan shows a place from above and uses symbols for features.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Our local area',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-local-c1', 'Which is the best way to study your school grounds?', ['Stay inside and guess', 'Walk around and look carefully', 'Watch television', 'Ask nobody'], 1, 'Walking around and looking carefully is fieldwork, the best way to study a place.'),
          tf('xq-ks1-local-c2', 'A plan is often drawn from a bird’s-eye view.', true, 'A bird’s-eye view means looking down from above, which is how plans are drawn.'),
          fill('xq-ks1-local-c3', 'A [[1]] is a simple drawing of a place seen from above.', [['plan', 'map']], 'A plan is a drawing of a place from above.'),
          mcq('xq-ks1-local-c4', 'What should you always do before crossing a road near school?', ['Run straight across', 'Stop, look and listen', 'Close your eyes', 'Look only at the sky'], 1, 'Stop, look and listen to check the road is clear before you cross.'),
        ],
      },
      booster: [
        tf('xq-ks1-local-b1', 'Simple maps use symbols.', true, 'Maps use symbols to stand for features such as trees, roads and buildings.'),
        mcq('xq-ks1-local-b2', 'Where is the school office likely to be on a school plan?', ['Near the entrance', 'On the roof', 'In the middle of a pond', 'Under the field'], 0, 'Visitors usually come to the office first, so it is likely to be near the entrance.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-geography',
    topic: {
      id: 'ks1-uk',
      title: 'The United Kingdom',
      strand: 'Locational knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name the four countries of the United Kingdom, their capital cities, and the seas that surround them.',
      objectives: [
        'Name and locate the four countries of the UK and their capital cities.',
        'Identify the surrounding seas of the UK.',
      ],
      lessons: [
        {
          id: 'xl-ks1-uk',
          title: 'Four countries, one kingdom',
          subtitle: 'England, Scotland, Wales and Northern Ireland',
          objective: 'Name the four countries of the UK, their capital cities and the seas around them.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Capital city', meaning: 'The main city where a country’s government meets.' },
            { term: 'United Kingdom', meaning: 'The country made of England, Scotland, Wales and Northern Ireland.' },
            { term: 'Sea', meaning: 'A large area of salt water that is smaller than an ocean.' },
          ],
          flashcards: [
            fc('What is the capital of Scotland?', 'Edinburgh.'),
            fc('What is the capital of Wales?', 'Cardiff.'),
          ],
          pages: [
            pg('ks1-uk-1', 'teach', 'The four countries of the UK', {
              tutorLine: 'Hello! I am Terra. Let us explore the United Kingdom together.',
              blocks: [
                p('The **United Kingdom** is made of four countries: **England**, **Scotland**, **Wales** and **Northern Ireland**. Each country has its own capital city.'),
                table(['Country', 'Capital city'], [
                  ['England', 'London'],
                  ['Scotland', 'Edinburgh'],
                  ['Wales', 'Cardiff'],
                  ['Northern Ireland', 'Belfast'],
                ]),
                p('The UK is surrounded by seas. The **North Sea** is to the east. The **English Channel** is to the south, between England and France. The **Irish Sea** lies between Great Britain and Ireland. The **Atlantic Ocean** lies to the north and west.'),
                key('London is the capital of England and also the capital city of the United Kingdom.', 'Remember'),
                tip('A common mistake is to mix up England and the UK. England is one of four countries inside the UK.', 'Watch out'),
              ],
            }),
            pg('ks1-uk-2', 'example', 'Finding countries and seas', {
              blocks: [
                eg('Cardiff is the capital city of which country?', ['Find Cardiff in the table.', 'Cardiff is the capital of Wales.', 'Wales is one of the four countries of the UK.'], 'Wales'),
                eg('Which sea is to the east of the UK?', ['Picture the UK on a map.', 'East is to the right.', 'The North Sea lies to the east of Great Britain.'], 'The North Sea'),
                tip('Use the points of a compass: north is up, south is down, east is right and west is left.', 'Quick tip'),
              ],
            }),
            pg('ks1-uk-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-uk-p1', 'What is the capital city of Scotland?', ['Cardiff', 'Belfast', 'Edinburgh', 'London'], 2, 'The capital city of Scotland is Edinburgh.'),
                tf('xq-ks1-uk-p2', 'The United Kingdom has four countries.', true, 'The four countries are England, Scotland, Wales and Northern Ireland.'),
                fill('xq-ks1-uk-p3', 'The capital of England is [[1]].', [['london']], 'London is the capital of England.'),
              ],
            }),
            pg('ks1-uk-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-uk-q1', 'Belfast is the capital of which country?', ['England', 'Wales', 'Scotland', 'Northern Ireland'], 3, 'Belfast is the capital city of Northern Ireland.'),
                match('xq-ks1-uk-q2', 'Match each country to its capital city.', ['England', 'Scotland', 'Wales', 'Northern Ireland'], ['Cardiff', 'London', 'Belfast', 'Edinburgh'], [1, 3, 0, 2], 'England has London, Scotland has Edinburgh, Wales has Cardiff and Northern Ireland has Belfast.'),
                fill('xq-ks1-uk-q3', 'The sea between Great Britain and Ireland is the [[1]] Sea.', [['irish']], 'The Irish Sea lies between Great Britain and the island of Ireland.'),
              ],
              blocks: [key('The UK has four countries: England, Scotland, Wales and Northern Ireland, each with its own capital. The sea around it includes the North Sea, the English Channel, the Irish Sea and the Atlantic Ocean.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: The United Kingdom',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-uk-c1', 'How many countries make up the United Kingdom?', ['2', '3', '4', '5'], 2, 'There are four: England, Scotland, Wales and Northern Ireland.'),
          tf('xq-ks1-uk-c2', 'Cardiff is the capital of Scotland.', false, 'Cardiff is the capital of Wales. The capital of Scotland is Edinburgh.'),
          match('xq-ks1-uk-c3', 'Match each sea to where it lies.', ['North Sea', 'English Channel', 'Irish Sea'], ['Between Great Britain and Ireland', 'To the east of Great Britain', 'To the south of England'], [1, 2, 0], 'The North Sea is to the east, the English Channel to the south, and the Irish Sea lies between Great Britain and Ireland.'),
          fill('xq-ks1-uk-c4', 'The capital city of the United Kingdom is [[1]].', [['london']], 'London is the capital of England and of the United Kingdom.'),
        ],
      },
      booster: [
        mcq('xq-ks1-uk-b1', 'What is the capital of Wales?', ['Belfast', 'Cardiff', 'Edinburgh', 'London'], 1, 'Cardiff is the capital city of Wales.'),
        tf('xq-ks1-uk-b2', 'Scotland is part of the United Kingdom.', true, 'Scotland is one of the four countries of the UK.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-geography',
    topic: {
      id: 'ks1-world',
      title: 'The wider world',
      strand: 'Locational knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name the seven continents and five oceans, and compare the weather in the UK with a hot place near the equator.',
      objectives: [
        'Name the seven continents and five oceans.',
        'Compare weather and seasons in the UK with a contrasting place.',
      ],
      lessons: [
        {
          id: 'xl-ks1-world',
          title: 'Continent and oceans',
          subtitle: 'The big pieces of our planet',
          objective: 'Name the seven continents and five oceans, and say how the weather in Kenya differs from the UK.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Continent', meaning: 'One of the seven huge areas of land on Earth.' },
            { term: 'Ocean', meaning: 'One of the five huge areas of salt water on Earth.' },
            { term: 'Equator', meaning: 'An imaginary line around the middle of the Earth where places are hot.' },
          ],
          flashcards: [
            fc('How many continents are there?', 'Seven.'),
            fc('Name the largest ocean.', 'The Pacific Ocean.'),
          ],
          pages: [
            pg('ks1-world-1', 'teach', 'Our world', {
              tutorLine: 'Hello! I am Terra. Let us travel around the whole world.',
              blocks: [
                p('Earth has seven **continents** (large areas of land) and five **oceans** (large areas of salt water). The UK is in the continent of **Europe**.'),
                ul(['The seven continents are Africa, Antarctica, Asia, Europe, North America, South America and Oceania.', 'The five oceans are the Pacific, Atlantic, Indian, Southern and Arctic Oceans.', 'Antarctica is the coldest continent, covered in ice.', 'Kenya is a country in Africa, near the equator.'],),
                table(['Place', 'Weather'], [
                  ['UK', 'Four seasons; warm summer, cold winter, rain all year'],
                  ['Kenya (near the equator)', 'Hot all year; wet and dry seasons'],
                ]),
                key('The UK has four seasons, but places near the equator, like Kenya, are hot all year round.', 'Remember'),
                tip('A common mistake is to think Africa is always hot and dry. Kenya has heavy rainy seasons too.', 'Watch out'),
              ],
            }),
            pg('ks1-world-2', 'example', 'Comparing two places', {
              blocks: [
                eg('Which ocean lies between the UK and America?', ['Find the UK on a world map.', 'Look west towards America.', 'The Atlantic Ocean lies between them.'], 'The Atlantic Ocean'),
                eg('How is the weather in Kenya different from the UK?', ['The UK has four seasons, including a cold winter.', 'Kenya is near the equator, so it is hot all year.', 'Kenya has wet and dry seasons instead of a cold winter.'], 'Kenya is hot all year; the UK has four seasons'),
                tip('When you compare two places, say one thing that is the same and one thing that is different.', 'Quick tip'),
              ],
            }),
            pg('ks1-world-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-world-p1', 'How many continents are there?', ['5', '6', '7', '8'], 2, 'There are seven continents: Africa, Antarctica, Asia, Europe, North America, South America and Oceania.'),
                tf('xq-ks1-world-p2', 'The UK is in Europe.', true, 'The United Kingdom is part of the continent of Europe.'),
                fill('xq-ks1-world-p3', 'The largest ocean on Earth is the [[1]] Ocean.', [['pacific']], 'The Pacific Ocean is the largest ocean on Earth.'),
              ],
            }),
            pg('ks1-world-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-world-q1', 'What is Antarctica like?', ['The warmest continent', 'The coldest continent', 'A country in Europe', 'An ocean'], 1, 'Antarctica is the coldest continent, covered in ice and snow.'),
                match('xq-ks1-world-q2', 'Match each place to what it is like.', ['Africa', 'Antarctica', 'Europe'], ['The UK is here', 'Very cold and icy', 'Hot and sunny'], [2, 1, 0], 'Africa is hot and sunny in many places, Antarctica is very cold and icy, and Europe is the continent where the UK is.'),
                order('xq-ks1-world-q3', 'Put these oceans in order from largest to smallest.', ['Indian', 'Pacific', 'Atlantic'], [1, 2, 0], 'The Pacific is the largest ocean, then the Atlantic, then the Indian Ocean.'),
              ],
              blocks: [key('Earth has seven continents and five oceans. The UK is in Europe. Kenya, near the equator, is hot all year, unlike the UK with its four seasons.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: The wider world',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-world-c1', 'On which continent is the UK?', ['Africa', 'Asia', 'Europe', 'South America'], 2, 'The UK is in the continent of Europe.'),
          tf('xq-ks1-world-c2', 'Kenya is near the equator, so it is hot all year.', true, 'Kenya lies near the equator, where places are hot all year round.'),
          fill('xq-ks1-world-c3', 'There are [[1]] oceans on Earth.', [['five', '5']], 'The five oceans are the Pacific, Atlantic, Indian, Southern and Arctic Oceans.'),
          match('xq-ks1-world-c4', 'Match each ocean to where it lies.', ['Pacific', 'Arctic', 'Indian'], ['Around the North Pole', 'Between Africa, Asia and Australia', 'Lies between Asia and the Americas'], [2, 0, 1], 'The Pacific lies between Asia and the Americas, the Arctic is around the North Pole, and the Indian Ocean lies between Africa, Asia and Australia.'),
        ],
      },
      booster: [
        mcq('xq-ks1-world-b1', 'Which continent is covered in ice?', ['Africa', 'Antarctica', 'Europe', 'Asia'], 1, 'Antarctica is covered in ice and is the coldest continent.'),
        tf('xq-ks1-world-b2', 'The UK has four seasons.', true, 'In the UK we have spring, summer, autumn and winter.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-art',
    topic: {
      id: 'ks1-art-making',
      title: 'Creating art',
      strand: 'Creating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore drawing, painting and sculpture, mix primary colours, and use pattern and texture in your own artwork.',
      objectives: [
        'Use a range of materials and techniques to develop and share ideas.',
        'Draw, paint and sculpt using colour, pattern and texture.',
      ],
      lessons: [
        {
          id: 'xl-ks1-art-making',
          title: 'Making art with colour and shape',
          subtitle: 'Drawing, painting, sculpting and pattern',
          objective: 'Name art materials, mix the primary colours, and use pattern and texture in your own artwork.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sculpture', meaning: 'A piece of art that is made in 3D, like a clay pot or model.' },
            { term: 'Pattern', meaning: 'Shapes, lines or colours that repeat in a regular way.' },
            { term: 'Texture', meaning: 'How a surface feels, such as rough, smooth or bumpy.' },
          ],
          flashcards: [
            fc('Which two primary colours make green?', 'Blue and yellow.'),
            fc('What do we call shapes or colours that repeat?', 'A pattern.'),
          ],
          pages: [
            pg('ks1-art-making-1', 'teach', 'Colour, pattern and texture', {
              tutorLine: 'Hello! I am Pixel. Let us make some art together.',
              blocks: [
                p('Artists create pictures and objects using different materials. You can **draw** with pencils and crayons, **paint** with brushes and paint, and **sculpt** by shaping clay into 3D models.'),
                ul(['The three **primary colours** are red, yellow and blue.', 'Mixing blue and yellow paint makes green.', 'Mixing red and yellow makes orange.', 'Mixing red and blue makes purple.', 'A **pattern** repeats shapes, lines or colours, like stripes or spots.', '**Texture** is how a surface feels: rough, smooth or bumpy.'],),
                key('Mixing two primary colours makes a new colour. Patterns repeat, and texture describes how something feels.', 'Remember'),
                tip('A common mistake is to mix too many colours at once. Add a little paint at a time until you get the colour you want.', 'Watch out'),
              ],
            }),
            pg('ks1-art-making-2', 'example', 'Mixing colours and making textures', {
              blocks: [
                eg('You mix red paint and yellow paint. What colour do you get?', ['Start with some red paint on your palette.', 'Add the same amount of yellow paint.', 'Mix them together with your brush.', 'The new colour is orange.'], 'Orange'),
                eg('How can you add texture to a clay tile?', ['Roll the clay flat into a tile.', 'Press a twig, shell or fork into the clay.', 'The marks leave a bumpy pattern on the surface.', 'When the clay dries, the texture stays.'], 'Press objects into the clay to make marks'),
                tip('Before you paint, test your colour on a scrap of paper.', 'Quick tip'),
              ],
            }),
            pg('ks1-art-making-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-art-making-p1', 'Which two colours mix to make green?', ['Red and yellow', 'Blue and yellow', 'Red and blue', 'Black and white'], 1, 'Blue and yellow paint mix to make green.'),
                tf('xq-ks1-art-making-p2', 'Sculpture is art that has a 3D shape you can walk around and touch.', true, 'Sculptures are 3D, such as clay pots, models and statues, so you can see them from all sides.'),
                fill('xq-ks1-art-making-p3', 'Blue and red paint mixed together make [[1]].', [['purple']], 'Blue and red paint mix to make purple.'),
              ],
            }),
            pg('ks1-art-making-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-art-making-q1', 'What do we call shapes or colours that repeat in a regular way?', ['A pattern', 'A sculpture', 'A colour mix', 'A brush'], 0, 'A pattern is a repeated arrangement of shapes, lines or colours, like stripes.'),
                match('xq-ks1-art-making-q2', 'Match each material to what you can do with it.', ['Pencil', 'Clay', 'Paint'], ['Drawing lines', 'Modelling a 3D shape', 'Colour on paper'], [0, 1, 2], 'With a pencil you draw lines, with clay you model a 3D shape, and with paint you add colour to paper.'),
                mcq('xq-ks1-art-making-q3', 'Which of these is a primary colour?', ['Green', 'Orange', 'Purple', 'Yellow'], 3, 'Yellow is a primary colour. Green, orange and purple are made by mixing primary colours.'),
              ],
              blocks: [key('We draw, paint and sculpt. The primary colours are red, yellow and blue. Patterns repeat, and texture is how a surface feels.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating art',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-art-making-c1', 'What are the three primary colours?', ['Red, yellow and blue', 'Green, orange and purple', 'Black, white and grey', 'Pink, brown and gold'], 0, 'The primary colours are red, yellow and blue. You cannot mix them from other colours.'),
          tf('xq-ks1-art-making-c2', 'Texture means how a surface feels, such as rough or smooth.', true, 'Texture describes how a surface feels or looks like it feels, for example rough, smooth or bumpy.'),
          fill('xq-ks1-art-making-c3', 'Red and yellow paint mix to make [[1]].', [['orange']], 'Red and yellow paint mix to make orange.'),
          order('xq-ks1-art-making-c4', 'Put these steps for making a painting in order, from first to last.', ['Paint the shapes', 'Choose your colours', 'Plan your picture'], [2, 1, 0], 'First plan your picture, then choose your colours, then paint the shapes.'),
        ],
      },
      booster: [
        tf('xq-ks1-art-making-b1', 'A clay pot is a sculpture.', true, 'A clay pot is a 3D artwork made from clay, so it is a type of sculpture.'),
        mcq('xq-ks1-art-making-b2', 'Which tool would you use to draw a thin line?', ['Pencil', 'Clay', 'Glue', 'Sponge'], 0, 'A pencil is used to draw lines.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-art',
    topic: {
      id: 'ks1-artists',
      title: 'Great artists and designers',
      strand: 'Evaluating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Look at the work of Leonardo da Vinci, Vincent van Gogh and William Morris, and talk about what you see.',
      objectives: ['Look at and talk about the work of artists, craft makers and designers.'],
      lessons: [
        {
          id: 'xl-ks1-artists',
          title: 'Artists and designers to know',
          subtitle: 'Looking closely at famous artworks',
          objective: 'Name three artists or designers, say what they made, and talk about colours, shapes and patterns in their work.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Artist', meaning: 'A person who creates art, such as paintings, drawings or sculptures.' },
            { term: 'Designer', meaning: 'A person who plans how things will look and work, like wallpaper, chairs or books.' },
            { term: 'Gallery', meaning: 'A place where people go to look at artworks.' },
          ],
          flashcards: [
            fc('Who painted the Mona Lisa?', 'Leonardo da Vinci.'),
            fc('Who painted Sunflowers?', 'Vincent van Gogh.'),
          ],
          pages: [
            pg('ks1-artists-1', 'teach', 'Three artists and designers', {
              tutorLine: 'Hello! I am Pixel. Let us look closely at the work of three famous artists and designers.',
              blocks: [
                p('An **artist** makes art, such as paintings and sculptures. A **designer** plans how things look and work, such as wallpaper, furniture and book covers. We can see art in galleries, museums, books and online.'),
                table(['Artist or designer', 'What they made', 'What to look for'], [
                  ['Leonardo da Vinci', 'Paintings and inventions', 'The Mona Lisa; careful shading and detail'],
                  ['Vincent van Gogh', 'Paintings', 'Sunflowers; bright yellow colours and thick, swirly brush strokes'],
                  ['William Morris', 'Patterns for wallpaper, fabric and stained glass', 'Repeating leaves, flowers and birds from nature'],
                ]),
                key('When we look at art, we can talk about what we see, the colours and shapes, and how it makes us feel.', 'Remember'),
                tip('There is no wrong answer when you say how an artwork makes you feel. Use words like happy, calm, curious or excited.', 'Tip'),
              ],
            }),
            pg('ks1-artists-2', 'example', 'Talking about art', {
              blocks: [
                eg('Look at Sunflowers by Vincent van Gogh. What do you notice?', ['I can see flowers in a vase.', 'The flowers are bright yellow and orange.', 'The brush strokes are thick and you can almost feel the texture.', 'This painting is full of warm colours.'], 'Bright yellow sunflowers with thick brush strokes'),
                eg('Look at a wallpaper design by William Morris. What do you notice?', ['Leaves and flowers repeat across the paper.', 'The shapes come from nature.', 'The colours are mostly greens and yellows.', 'It is a pattern, repeated over and over.'], 'A repeating pattern of leaves and flowers'),
                tip('Look closely, then step back. You may notice something new each time.', 'Quick tip'),
              ],
            }),
            pg('ks1-artists-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-artists-p1', 'Who painted the Mona Lisa?', ['Vincent van Gogh', 'Leonardo da Vinci', 'William Morris', 'Picasso'], 1, 'Leonardo da Vinci painted the Mona Lisa more than 500 years ago.'),
                tf('xq-ks1-artists-p2', 'Vincent van Gogh painted Sunflowers.', true, 'Vincent van Gogh is famous for his painting Sunflowers.'),
                fill('xq-ks1-artists-p3', 'William Morris made repeating [[1]] of leaves and flowers for wallpaper and fabric.', [['patterns', 'designs']], 'William Morris designed repeating patterns of leaves and flowers based on nature.'),
              ],
            }),
            pg('ks1-artists-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-artists-q1', 'What is a designer?', ['Someone who paints only animals', 'Someone who plans how things will look and work', 'Someone who sells food', 'Someone who cleans brushes'], 1, 'A designer plans how things will look and work, such as wallpaper, furniture or books.'),
                match('xq-ks1-artists-q2', 'Match each artist or designer to a famous work.', ['Leonardo da Vinci', 'Vincent van Gogh', 'William Morris'], ['Sunflowers', 'Mona Lisa', 'Leaf and flower patterns'], [1, 0, 2], 'Leonardo da Vinci painted the Mona Lisa, Vincent van Gogh painted Sunflowers, and William Morris made leaf and flower patterns.'),
                tf('xq-ks1-artists-q3', 'We can look at artworks in galleries and museums.', true, 'Galleries and museums are places where people go to see artworks.'),
              ],
              blocks: [key('Leonardo da Vinci painted the Mona Lisa, Vincent van Gogh painted Sunflowers, and William Morris designed patterns from nature.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Great artists and designers',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-artists-c1', 'What kind of artist was Leonardo da Vinci?', ['A painter who also invented things', 'A football player', 'A baker', 'A singer'], 0, 'Leonardo da Vinci was a painter and inventor who filled notebooks with ideas.'),
          tf('xq-ks1-artists-c2', 'Vincent van Gogh used bright colours and thick brush strokes.', true, 'Van Gogh’s paintings, like Sunflowers, are known for bright colours and thick, swirly brush strokes.'),
          fill('xq-ks1-artists-c3', 'The Mona Lisa was painted by Leonardo da [[1]].', [['vinci']], 'Leonardo da Vinci painted the Mona Lisa.'),
          mcq('xq-ks1-artists-c4', 'What is a good way to talk about a painting?', ['Say what you see and how it makes you feel', 'Shout the loudest', 'Say it is bad', 'Ignore it'], 0, 'When we look at art, we describe what we see and how it makes us feel.'),
        ],
      },
      booster: [
        tf('xq-ks1-artists-b1', 'William Morris designed patterns from nature.', true, 'William Morris took ideas from leaves, flowers and birds in nature.'),
        mcq('xq-ks1-artists-b2', 'Which artist painted Sunflowers?', ['Leonardo da Vinci', 'William Morris', 'Vincent van Gogh', 'Queen Victoria'], 2, 'Vincent van Gogh painted Sunflowers.'),
      ],
    },
  },
];
