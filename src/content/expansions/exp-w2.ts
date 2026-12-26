import { eg, fc, fill, key, match, mcq, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Wales Progression Steps 1 and 2 (W2): Early English and Science.
 * Courses: wales-ps1-english, wales-ps1-science, wales-ps1-art, wales-ps2-english, wales-ps2-science.
 */
export const expW2: TopicExpansion[] = [
  {
    courseId: 'wales-ps1-english',
    topic: {
      id: 'ps1-llc-listening',
      title: 'Listening and speaking',
      strand: 'Oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Listen carefully, join in with rhymes, songs and stories, and talk about ideas and feelings through play.',
      objectives: [
        'Listen to and join in with rhymes, songs and stories.',
        'Communicate ideas and feelings through words and play.',
      ],
      lessons: [
        {
          id: 'xl-ps1-llc-listening',
          title: 'Listening, joining in and talking',
          subtitle: 'Rhymes, stories and sharing ideas',
          objective: 'Listen carefully, join in with rhymes and stories, and talk about ideas and feelings.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Listen', meaning: 'To pay attention with your ears to sounds and words.' },
            { term: 'Rhyme', meaning: 'Words that sound the same at the end, like cat and hat.' },
            { term: 'Turn', meaning: 'A time when it is your chance to speak or play.' },
          ],
          flashcards: [
            fc('What is a rhyme?', 'Words that sound the same at the end, like cat and hat.'),
            fc('What should you do while someone else is talking?', 'Listen quietly and wait for your turn.'),
          ],
          pages: [
            pg('ps1-llc-listening-1', 'teach', 'Listening and joining in', {
              tutorLine: 'Hello, I am Lex! Let us listen carefully, join in with rhymes and share our ideas.',
              blocks: [
                p('**Listening** means paying attention with your ears. When you listen, you hear the words and you understand what someone is telling you.'),
                ul(['Look at the person who is speaking.', 'Keep your voice quiet while they talk.', 'Wait for your turn, then say what you think.']),
                key('Rhymes are words that sound the same at the end. Songs and nursery rhymes use lots of rhymes, so they are easy to remember and fun to join in with.', 'Remember'),
                tip('When you join in with a rhyme, say the ending words together with everyone else: cat, hat, mat!', 'Try it'),
              ],
            }),
            pg('ps1-llc-listening-2', 'example', 'Joining in together', {
              blocks: [
                eg('A friend tells you about their new puppy. What do you do?', ['Stop what you are doing and look at your friend.', 'Listen to all of their words.', 'When they finish, ask a question: "What is your puppy called?"'], 'Listen, then ask a question about the puppy'),
                eg('What word rhymes with "sun"?', ['Say the word slowly: s-u-n.', 'Think of words that end with the same sound: -un.', 'Fun ends with -un, so fun rhymes with sun.'], 'Fun'),
                tip('Talking about how you feel, such as "I feel happy" or "I feel sad", helps other people understand you.', 'Sharing feelings'),
              ],
            }),
            pg('ps1-llc-listening-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps1-llc-listening-p1', 'Which of these is the best way to listen to a story?', ['Talk over the reader', 'Look at the pictures and listen quietly', 'Walk around the room', 'Play with a noisy toy'], 1, 'Looking at the pictures and listening quietly shows you are paying attention to the story.'),
                tf('xq-ps1-llc-listening-p2', 'Words that sound the same at the end, like cat and hat, are called rhymes.', true, 'Cat and hat end with the same sound, so they rhyme.'),
                fill('xq-ps1-llc-listening-p3', 'It is polite to take [[1]] when you talk with a friend.', [['turns']], 'Taking turns lets each person speak and be heard.'),
              ],
            }),
            pg('ps1-llc-listening-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps1-llc-listening-q1', 'A friend is telling you about their pet. What should you do?', ['Change the subject to your own pet at once', 'Listen, then ask a question about their pet', 'Talk louder so they stop', 'Cover your ears'], 1, 'Listening first and then asking a question shows your friend that you are interested.'),
                match('xq-ps1-llc-listening-q2', 'Match each thing to how it helps us.', ['Listening', 'Taking turns', 'Rhyming words'], ['Lets everyone have a chance to speak', 'Sound the same at the end, like cat and hat', 'Helps us understand what someone says'], [2, 0, 1], 'Listening helps us understand. Taking turns lets everyone speak. Rhyming words sound the same at the end.'),
                fill('xq-ps1-llc-listening-q3', 'Words that sound the same at the end, like cat and hat, are called [[1]].', [['rhymes', 'rhyme', 'rhyming words']], 'Cat and hat rhyme because they end with the same sound.'),
              ],
              blocks: [key('Listen with your ears, wait for your turn, and join in with rhymes and songs. Then share your ideas and feelings with words and play.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Listening and speaking',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps1-llc-listening-c1', 'Which word rhymes with "star"?', ['Cup', 'Far', 'Sun', 'Tree'], 1, 'Far ends with the same sound as star: -ar.'),
          tf('xq-ps1-llc-listening-c2', 'When you talk to a friend, it is polite to listen without interrupting.', true, 'Listening without interrupting shows respect and helps your friend finish their idea.'),
          order('xq-ps1-llc-listening-c3', 'Put these rhyme-time steps in order.', ['Clap and join in with the rhyme', 'Listen to the adult say the rhyme', 'Say the rhyme together'], [1, 2, 0], 'First listen to the rhyme, then say it together, and finally clap and join in.'),
          fill('xq-ps1-llc-listening-c4', 'When a story ends, you can share how it made you feel using a feelings [[1]].', [['word']], 'A feelings word, such as happy or sad, tells others how you feel.'),
        ],
      },
      booster: [
        mcq('xq-ps1-llc-listening-b1', 'Which of these shows good listening?', ['Looking at the speaker', 'Talking at the same time', 'Looking out of the window', 'Ignoring them'], 0, 'Looking at the speaker helps you pay attention to their words.'),
        tf('xq-ps1-llc-listening-b2', 'Joining in with a rhyme means you must stay completely silent.', false, 'Joining in means saying the words and sounds along with everyone else.'),
      ],
    },
  },
  {
    courseId: 'wales-ps1-english',
    topic: {
      id: 'ps1-llc-reading',
      title: 'Early reading and writing',
      strand: 'Reading and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Hold a book the right way up, follow print on a page, and make marks to share ideas and tell a story.',
      objectives: ['Explore books and print, and make marks to communicate meaning.'],
      lessons: [
        {
          id: 'xl-ps1-llc-reading',
          title: 'Books, print and marks',
          subtitle: 'Holding a book, finding print and making marks',
          objective: 'Hold a book the right way up, follow words on a page from left to right, and make marks that carry meaning.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Print', meaning: 'The printed letters and words on a page.' },
            { term: 'Cover', meaning: 'The front of a book that shows the title and protects the pages.' },
            { term: 'Story', meaning: 'What happens in a book, from the beginning to the end.' },
          ],
          flashcards: [
            fc('Where do we start reading a book in English?', 'At the top of the left-hand page, then left to right.'),
            fc('What is print?', 'The printed letters and words on a page.'),
          ],
          pages: [
            pg('ps1-llc-reading-1', 'teach', 'Books and print', {
              tutorLine: 'Hello, I am Lex! Let us look inside a book and see how words and pictures tell a story.',
              blocks: [
                p('A book is full of **print**. Print is the printed words on a page. A book also has pictures, and together the print and the pictures tell a **story**.'),
                ul(['Hold the book the right way up, with the cover at the front.', 'Turn the pages from the front to the back.', 'Follow the words on each page from left to right.']),
                key('Pictures and print work together to tell the story.', 'Remember'),
                tip('Ask an adult to read the same book again and again. Hearing it many times helps you remember the words.', 'Tip'),
              ],
            }),
            pg('ps1-llc-reading-2', 'example', 'Finding your way around a book', {
              blocks: [
                eg('Which part of a book tells you what the book is called?', ['Look at the outside of the book.', 'The title is printed on the front cover.', 'The cover also protects the pages inside.'], 'The cover'),
                eg('What can you do if you cannot read the words yet?', ['Look at the pictures.', 'Tell a story from the pictures.', 'Make marks to show your ideas.'], 'Use the pictures and tell a story'),
                tip('Scribbles and marks are the first step to writing. They show that you know marks can carry meaning.', 'Mark making'),
              ],
            }),
            pg('ps1-llc-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps1-llc-reading-p1', 'Which part of a book tells you what the book is called?', ['Back page', 'Cover', 'Spine only', 'Bookmark'], 1, 'The title of the book is printed on the front cover.'),
                tf('xq-ps1-llc-reading-p2', 'We turn the pages of a book from the back to the front.', false, 'We turn the pages from the front to the back, one page at a time.'),
                fill('xq-ps1-llc-reading-p3', 'The printed words on a page are called [[1]].', [['print', 'text']], 'Print is the name for the printed words on a page.'),
              ],
            }),
            pg('ps1-llc-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps1-llc-reading-q1', 'How do we follow words on a page in English?', ['Right to left', 'Left to right', 'Bottom to top', 'Any way we like'], 1, 'In English we read words from left to right and from the top of the page to the bottom.'),
                match('xq-ps1-llc-reading-q2', 'Match each part of a book to what it does.', ['Cover', 'Page', 'Picture'], ['A drawing that helps tell the story', 'Protects the pages and shows the title', 'A sheet in the book with words or pictures'], [1, 2, 0], 'The cover shows the title and protects the pages, a page holds words or pictures, and a picture helps tell the story.'),
                fill('xq-ps1-llc-reading-q3', 'Drawing and making marks on paper is a way to share your [[1]].', [['ideas', 'idea', 'feelings']], 'Making marks is a way to share ideas, thoughts and feelings before you can write words.'),
              ],
              blocks: [key('Hold a book the right way up, turn pages from the front, and follow print from left to right. Pictures and marks help tell stories too.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Early reading and writing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps1-llc-reading-c1', 'What do we call the front of a book that shows the title?', ['Page', 'Cover', 'Spine', 'Bookmark'], 1, 'The title is printed on the cover at the front of the book.'),
          tf('xq-ps1-llc-reading-c2', 'Pictures in a story book can help you work out what is happening.', true, 'Pictures show the characters and events, which helps you understand the story.'),
          order('xq-ps1-llc-reading-c3', 'Put these steps in order for using a book.', ['Turn the page', 'Open the front cover', 'Find the words to read'], [1, 0, 2], 'First open the front cover, then turn to a page, and then find the words to read.'),
          fill('xq-ps1-llc-reading-c4', 'Stories have a beginning, a middle and an [[1]].', [['end', 'ending']], 'Every story has a beginning, a middle and an end.'),
        ],
      },
      booster: [
        mcq('xq-ps1-llc-reading-b1', 'Which way up should a book be?', ['Upside down', 'The right way up', 'Back to front', 'Closed tight'], 1, 'Holding a book the right way up lets you read the words and enjoy the pictures properly.'),
        tf('xq-ps1-llc-reading-b2', 'You can tell a story using pictures and marks before you can read words.', true, 'Pictures and marks can carry meaning, so you can tell a story even before you can read.'),
      ],
    },
  },
  {
    courseId: 'wales-ps1-science',
    topic: {
      id: 'ps1-sci-curious',
      title: 'Curiosity and the living world',
      strand: 'Being curious',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use your senses to explore living things outside and notice how they grow and change over time.',
      objectives: [
        'Explore the natural world and living things using the senses.',
        'Notice and talk about changes in the world around us.',
      ],
      lessons: [
        {
          id: 'xl-ps1-sci-curious',
          title: 'Looking closely at living things',
          subtitle: 'Using our senses to notice living things and how they change',
          objective: 'Use your senses to explore living things and talk about how they grow and change.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Senses', meaning: 'Sight, hearing, smell, touch and taste: the ways your body notices the world.' },
            { term: 'Living', meaning: 'Something that grows, needs food or water, and changes over time.' },
            { term: 'Grow', meaning: 'To get bigger and change as time passes.' },
          ],
          flashcards: [
            fc('Name three living things you might see outside.', 'For example: a tree, a bird and a worm.'),
            fc('What do all living things need?', 'Food or nutrients, water and air.'),
          ],
          pages: [
            pg('ps1-sci-curious-1', 'teach', 'Using our senses outside', {
              tutorLine: 'Hello, I am Ivy! Let us look closely at plants and animals and notice how they grow and change.',
              blocks: [
                p('Living things are all around you: plants, animals and people. You can explore them with your **senses**: sight, hearing, smell, touch and taste. Only taste food when a grown-up says it is safe!'),
                ul(['**Look** at the shape and colour of leaves.', '**Listen** for birds singing.', '**Feel** the bark of a tree carefully.', '**Smell** a flower from a safe distance.']),
                table(['Living thing', 'How it changes', 'What it needs'], [
                  ['A seed', 'Grows into a seedling, then a plant', 'Water, air, light and warmth'],
                  ['A puppy', 'Grows into a dog', 'Food, water, air, warmth and care'],
                  ['You', 'Grow taller and learn new things', 'Food, water, air, warmth and care'],
                ]),
                key('Living things grow, need food and water, and change over time. Non-living things, like a stone, do not.', 'Remember'),
                tip('Watch a tree or a plant over the weeks. What changes do you notice?', 'Try it'),
              ],
            }),
            pg('ps1-sci-curious-2', 'example', 'Noticing changes', {
              blocks: [
                eg('Which of these is a living thing: a stone, a tree or a toy car?', ['A stone does not eat, drink or grow.', 'A toy car does not grow or need water.', 'A tree grows, needs water and light, and changes with the seasons.'], 'A tree'),
                eg('How do we notice that a caterpillar has changed?', ['Look at it carefully one day and tell someone what you see.', 'Wait some days and look again.', 'Compare what you saw before with what you see now.'], 'We watch it over time and compare'),
                tip('You can say "I notice...". Noticing is the first step to being a scientist.', 'Words to use'),
              ],
            }),
            pg('ps1-sci-curious-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps1-sci-curious-p1', 'Which sense do you use to smell a flower?', ['Sight', 'Hearing', 'Smell', 'Touch'], 2, 'Your nose lets you smell things such as flowers.'),
                tf('xq-ps1-sci-curious-p2', 'A stone grows like a plant.', false, 'A stone is not living, so it does not grow or need water and food.'),
                fill('xq-ps1-sci-curious-p3', 'We explore the world using our five [[1]].', [['senses']], 'Sight, hearing, smell, touch and taste are the five senses.'),
              ],
            }),
            pg('ps1-sci-curious-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps1-sci-curious-q1', 'A seed is given water, air and light. What happens to it?', ['It grows into a plant', 'It turns into a stone', 'It stays the same for ever', 'It disappears'], 0, 'A seed needs water, air, light and warmth to start growing into a plant.'),
                order('xq-ps1-sci-curious-q2', 'Put these steps for growing a sunflower in order.', ['Watch it grow taller', 'Plant the seed in soil', 'Water it and give it light'], [1, 2, 0], 'First plant the seed, then water it and give it light, and then watch it grow taller.'),
                fill('xq-ps1-sci-curious-q3', 'Living things need food, water and [[1]].', [['air', 'warmth']], 'Living things need air to breathe or to make food, and warmth to stay healthy.'),
              ],
              blocks: [key('Living things grow, need food and water, and change over time. Use your senses to notice them.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Curiosity and the living world',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps1-sci-curious-c1', 'Which of these is a living thing?', ['A rock', 'A cloud', 'A bird', 'A cup'], 2, 'A bird is a living thing: it grows, eats and breathes.'),
          tf('xq-ps1-sci-curious-c2', 'Living things grow and change over time.', true, 'Growing and changing is one of the ways we know something is alive.'),
          match('xq-ps1-sci-curious-c3', 'Match each sense to something it helps you notice.', ['Eyes (sight)', 'Ears (hearing)', 'Nose (smell)'], ['A bird singing', 'A flower’s sweet scent', 'The colour of a leaf'], [2, 0, 1], 'Eyes notice colours, ears notice sounds, and the nose notices scents.'),
          fill('xq-ps1-sci-curious-c4', 'A young plant that has just started to grow is called a [[1]].', [['seedling', 'shoot', 'sprout']], 'A seedling is a young plant that has just begun to grow from a seed.'),
        ],
      },
      booster: [
        mcq('xq-ps1-sci-curious-b1', 'Which of these do living things need to stay alive?', ['Water', 'A television', 'A toy', 'A car'], 0, 'All living things need water.'),
        tf('xq-ps1-sci-curious-b2', 'A toy car grows taller over time.', false, 'A toy car is not living, so it does not grow.'),
      ],
    },
  },
  {
    courseId: 'wales-ps1-science',
    topic: {
      id: 'ps1-sci-materials',
      title: 'Materials and how things work',
      strand: 'Matter and design',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name common materials, describe how they feel, and explore pushes, pulls and wheels through play.',
      objectives: ['Explore materials and simple mechanisms through hands-on play.'],
      lessons: [
        {
          id: 'xl-ps1-sci-materials',
          title: 'Materials and simple machines',
          subtitle: 'What things are made of, and how pushes, pulls and wheels help',
          objective: 'Name common materials, describe how they feel, and explore simple pushes, pulls and wheels.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Material', meaning: 'What something is made from, such as wood, metal or plastic.' },
            { term: 'Push', meaning: 'A force that moves something away from you.' },
            { term: 'Pull', meaning: 'A force that moves something closer to you.' },
          ],
          flashcards: [
            fc('Name three materials you can find in a kitchen.', 'For example: wood, metal and plastic.'),
            fc('What does a wheel help you do?', 'Move heavy things more easily.'),
          ],
          pages: [
            pg('ps1-sci-materials-1', 'teach', 'Materials and how things move', {
              tutorLine: 'Hello, I am Ivy! Let us find out what things are made from and how pushes, pulls and wheels move them.',
              blocks: [
                p('Everything around you is made from a **material**. A material is what a thing is made from: wood, metal, plastic, glass, fabric or paper.'),
                table(['Material', 'How it feels or looks', 'Something made from it'], [
                  ['Wood', 'Hard, can be cut', 'A table'],
                  ['Metal', 'Strong and shiny', 'A spoon'],
                  ['Plastic', 'Light and bendy or hard', 'A bottle'],
                  ['Fabric', 'Soft and bendy', 'A T-shirt'],
                  ['Glass', 'Smooth and see-through', 'A window'],
                ]),
                p('To make things move you **push** or **pull** them. A push moves something away from you. A pull brings something closer. A **wheel** rolls, so it makes heavy things easier to move.'),
                key('A push and a pull are both forces. They can make things start moving, stop or change shape.', 'Remember'),
                tip('Tap a spoon and a wooden table. Do they make the same sound? Different materials can make different sounds.', 'Try it'),
              ],
            }),
            pg('ps1-sci-materials-2', 'example', 'Choosing materials and moving things', {
              blocks: [
                eg('How do you move a toy car forwards?', ['Put your hand behind the car.', 'Push it gently away from you.', 'The wheels turn and the car rolls forward.'], 'With a push'),
                eg('Which material is best for making a raincoat?', ['Paper tears easily and lets water through.', 'Waterproof fabric keeps rain out.', 'So waterproof fabric is the best choice.'], 'Waterproof fabric'),
                tip('When you test materials, ask: is it strong? Is it bendy? Is it waterproof? This helps you choose the right one.', 'Testing tip'),
              ],
            }),
            pg('ps1-sci-materials-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps1-sci-materials-p1', 'Which material is used to make a window?', ['Glass', 'Wood', 'Fabric', 'Paper'], 0, 'Windows are made of glass because you can see through it and it keeps out wind and rain.'),
                tf('xq-ps1-sci-materials-p2', 'A pull moves something closer to you.', true, 'A pull is a force that brings an object towards you.'),
                fill('xq-ps1-sci-materials-p3', 'A round part that rolls and makes heavy things easier to move is called a [[1]].', [['wheel']], 'Wheels roll, so less force is needed to move heavy things.'),
              ],
            }),
            pg('ps1-sci-materials-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps1-sci-materials-q1', 'You want to move a box across the floor. Which action is a push?', ['Pulling it towards you', 'Pushing it away from you', 'Lifting it up', 'Sitting on it'], 1, 'A push moves something away from you.'),
                match('xq-ps1-sci-materials-q2', 'Match each material to something made from it.', ['Wood', 'Metal', 'Fabric'], ['A spoon', 'A scarf', 'A chair'], [2, 0, 1], 'A chair is often made of wood, a spoon of metal and a scarf of fabric.'),
                fill('xq-ps1-sci-materials-q3', 'Everything around us is made from a [[1]].', [['material']], 'A material is what something is made from, such as wood, metal or plastic.'),
              ],
              blocks: [key('Things are made from materials. Pushes, pulls and wheels help us move them.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Materials and how things work',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps1-sci-materials-c1', 'Which material is soft and bendy?', ['Glass', 'Metal', 'Fabric', 'Stone'], 2, 'Fabric is soft and bendy, which is why we use it for clothes.'),
          tf('xq-ps1-sci-materials-c2', 'A wheel makes a heavy box easier to move.', true, 'A wheel rolls along the ground, so it takes less force to move the box.'),
          order('xq-ps1-sci-materials-c3', 'Put these in order for moving a toy car with a push.', ['The car rolls across the floor', 'Your hand pushes the car', 'The car starts to move'], [1, 2, 0], 'First your hand pushes the car, then the car starts to move, and then it rolls across the floor.'),
          fill('xq-ps1-sci-materials-c4', 'A force that moves something away from you is called a [[1]].', [['push']], 'A push moves an object away from you.'),
        ],
      },
      booster: [
        mcq('xq-ps1-sci-materials-b1', 'Which material do we get from trees?', ['Wood', 'Glass', 'Metal', 'Plastic'], 0, 'Wood comes from trees.'),
        tf('xq-ps1-sci-materials-b2', 'Glass is always soft and bendy.', false, 'Glass is hard and can break if it is dropped.'),
      ],
    },
  },
  {
    courseId: 'wales-ps1-art',
    topic: {
      id: 'ps1-art-explore',
      title: 'Exploring and creating',
      strand: 'Creating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Try out paints, crayons, clay, sounds and movement to share ideas, and talk about creative work.',
      objectives: [
        'Experiment with a range of media, sounds and movement to express ideas.',
        'Share and respond to creative work.',
      ],
      lessons: [
        {
          id: 'xl-ps1-art-explore',
          title: 'Exploring art, sound and movement',
          subtitle: 'Trying out materials, sounds and movements to share ideas',
          objective: 'Try out paints, crayons, clay, sounds and movements, and talk about creative work.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Media', meaning: 'The materials we use to create art, such as paint, crayons and clay.' },
            { term: 'Movement', meaning: 'Moving your body in different ways, such as jumping, swaying or stretching.' },
            { term: 'Create', meaning: 'To make something new, like a picture, a model or a sound.' },
          ],
          flashcards: [
            fc('Name two media you can use to make a picture.', 'For example: paint and crayons.'),
            fc('What happens when you mix blue and yellow paint?', 'It turns green.'),
          ],
          pages: [
            pg('ps1-art-explore-1', 'teach', 'Trying out art, sound and movement', {
              tutorLine: 'Hello, I am Pixel! Let us try out paints, sounds and movements and create something new.',
              blocks: [
                p('**Media** are the materials we use to create art. Paint, crayons, chalk, paper and clay are all media. You can also create with sound and with **movement**.'),
                ul(['**Paint** with a brush or your fingers.', '**Crayons and chalk** make strong lines and patterns.', '**Clay** can be squeezed, rolled and shaped.', '**Sound and movement** can tell a story or show a feeling.']),
                key('There is no wrong way to explore art. Try things out and see what happens.', 'Remember'),
                tip('Colours can be mixed. Blue and yellow paint make green. Red and yellow make orange.', 'Colour mixing'),
              ],
            }),
            pg('ps1-art-explore-2', 'example', 'Mixing and imagining', {
              blocks: [
                eg('What happens when you mix blue and yellow paint?', ['Put a small blob of blue on a palette.', 'Add a small blob of yellow.', 'Mix them together with a brush.', 'The paint turns green.'], 'Green'),
                eg('How could you show a storm using sound and movement?', ['Shake a sheet of paper for the rain.', 'Stomp your feet for the thunder.', 'Move your arms like the wind.', 'Put them together to show a storm.'], 'Use sounds and movements together'),
                tip('When you share your work, say what you like: "I like the bright colours." Then listen to what others notice.', 'Sharing your work'),
              ],
            }),
            pg('ps1-art-explore-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps1-art-explore-p1', 'Which two colours make green when mixed?', ['Red and blue', 'Blue and yellow', 'Red and yellow', 'Black and white'], 1, 'Blue and yellow paint mix to make green.'),
                tf('xq-ps1-art-explore-p2', 'Clay can be squeezed and rolled into shapes.', true, 'Clay is soft enough to squeeze, roll and shape with your hands.'),
                fill('xq-ps1-art-explore-p3', 'Moving your body to show an idea is called [[1]].', [['movement', 'dance']], 'Movement, such as dance, uses the body to share ideas and feelings.'),
              ],
            }),
            pg('ps1-art-explore-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps1-art-explore-q1', 'Which of these is a medium you can use to make art?', ['Crayons', 'A shoe', 'A spoon', 'A window'], 0, 'Crayons are a material made for drawing and creating art.'),
                match('xq-ps1-art-explore-q2', 'Match each art material to what you can do with it.', ['Paint', 'Clay', 'Chalk'], ['Makes strong lines on a dark board', 'Can be mixed to make new colours', 'Can be squeezed and shaped'], [1, 2, 0], 'Paint can be mixed to make new colours, clay can be squeezed and shaped, and chalk makes strong lines.'),
                fill('xq-ps1-art-explore-q3', 'When you look at a friend’s artwork, you can say what you [[1]] about it.', [['like', 'notice', 'see']], 'Saying what you like or notice is a kind way to respond to creative work.'),
              ],
              blocks: [key('Try out different media, sounds and movements. Then share your work and say what you notice.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Exploring and creating',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps1-art-explore-c1', 'Red and yellow paint mix to make which colour?', ['Green', 'Purple', 'Orange', 'Blue'], 2, 'Mixing red and yellow paint makes orange.'),
          tf('xq-ps1-art-explore-c2', 'You can use sounds and movement to share ideas.', true, 'Sounds and movements can show feelings and tell stories, just like pictures.'),
          order('xq-ps1-art-explore-c3', 'Put these steps in order for making a clay model.', ['Let your model dry', 'Take a lump of clay', 'Roll and shape it'], [1, 2, 0], 'First take a lump of clay, then roll and shape it, and then let it dry.'),
          fill('xq-ps1-art-explore-c4', 'The materials we use to make art, such as paint and clay, are called [[1]].', [['media', 'medium']], 'Paint, clay, chalk and paper are all examples of art media.'),
        ],
      },
      booster: [
        mcq('xq-ps1-art-explore-b1', 'What do we call the materials we use to make art?', ['Media', 'Numbers', 'Weather', 'Sounds only'], 0, 'The materials used to create art are called media.'),
        tf('xq-ps1-art-explore-b2', 'There is only one right way to make art.', false, 'Art can be made in many different ways, and exploring is part of the fun.'),
      ],
    },
  },
  {
    courseId: 'wales-ps2-english',
    topic: {
      id: 'ps2-llc-reading',
      title: 'Reading with understanding',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use phonics and context to work out new words, and retell what happens in a text in order.',
      objectives: [
        'Read a range of simple texts and retell what happens.',
        'Use phonics and context to work out unfamiliar words.',
      ],
      lessons: [
        {
          id: 'xl-ps2-llc-reading',
          title: 'Reading and retelling',
          subtitle: 'Sounding out words, using context and retelling a story',
          objective: 'Work out new words using phonics and context, and retell what happens in a text.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Phonics', meaning: 'Using the sounds that letters make to read and spell words.' },
            { term: 'Context', meaning: 'The words and pictures around a new word that help you understand it.' },
            { term: 'Retell', meaning: 'Say what happened in a story again, in your own words and in order.' },
          ],
          flashcards: [
            fc('What is phonics?', 'Using the sounds that letters make to read and spell words.'),
            fc('What are the three parts of a retell?', 'The beginning, the middle and the end.'),
          ],
          pages: [
            pg('ps2-llc-reading-1', 'teach', 'Working out words and retelling', {
              tutorLine: 'Hello, I am Lex! Let us work out new words and retell stories in our own words.',
              blocks: [
                p('Reading with understanding means you know what the words say and what they mean. When you meet a new word, use **phonics** and **context**.'),
                ul(['**Phonics:** say each letter sound and blend them together: c-a-t → cat.', '**Context:** look at the words and pictures around the new word. They give you clues about its meaning.', '**Retell:** say what happened in the text, in your own words, in the right order.']),
                table(['Clue', 'How it helps', 'Example'], [
                  ['Sounds (phonics)', 'Blend the sounds to read the word', 'sh + o + p → shop'],
                  ['Picture clues', 'Show what the text is about', 'A picture of a boat on a river'],
                  ['Word clues', 'The words around a new word give a clue', 'He sailed in a boat on the …… → sea'],
                ]),
                key('When you retell a story, use your own words and keep the events in the right order: beginning, middle and end.', 'Remember'),
                tip('Point to the words as you read. It helps you not to skip or repeat a line.', 'Tip'),
              ],
            }),
            pg('ps2-llc-reading-2', 'example', 'Sounding out and retelling', {
              blocks: [
                eg('Read the word "frog". How do you blend the sounds?', ['Say each sound: f - r - o - g.', 'Blend them slowly: fr - o - g.', 'Say the whole word: frog.'], 'frog'),
                eg('Retell the story of the three little pigs in three sentences.', ['Beginning: three little pigs build houses of straw, sticks and bricks.', 'Middle: a wolf blows down the straw and stick houses.', 'End: the wolf cannot blow down the brick house.'], 'Three pigs build houses; a wolf blows two down; the brick house is safe.'),
                tip('If a word does not make sense, read the whole sentence again. Does the word fit now?', 'Quick tip'),
              ],
            }),
            pg('ps2-llc-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-llc-reading-p1', 'Blend the sounds sh - i - p. Which word do you make?', ['Ship', 'Shop', 'Chip', 'Sheep'], 0, 'Sh - i - p blends to make the word ship.'),
                tf('xq-ps2-llc-reading-p2', 'Retelling means copying every word from the book exactly.', false, 'A retell uses your own words to say what happened, in the right order.'),
                fill('xq-ps2-llc-reading-p3', 'To work out a new word, you can look at the words and [[1]] around it.', [['pictures']], 'The words and pictures around a new word give clues about its meaning.'),
              ],
            }),
            pg('ps2-llc-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-llc-reading-q1', 'Ben saw a goat eating grass. What is the goat doing?', ['Sleeping', 'Eating', 'Running', 'Singing'], 1, 'The sentence says the goat was eating grass.'),
                order('xq-ps2-llc-reading-q2', 'Put the parts of a retell in order.', ['End', 'Beginning', 'Middle'], [1, 2, 0], 'A retell goes in story order: beginning, middle, then end.'),
                fill('xq-ps2-llc-reading-q3', 'Using letter sounds to blend a word is called [[1]].', [['phonics']], 'Phonics is blending the sounds that letters make to read words.'),
              ],
              blocks: [key('Blend sounds to read new words, use the words and pictures for clues, and retell stories in order.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading with understanding',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-llc-reading-c1', 'Blend c - a - t. What word do you make?', ['Cat', 'Car', 'Cap', 'Can'], 0, 'The sounds c - a - t blend to make the word cat.'),
          tf('xq-ps2-llc-reading-c2', 'Using the pictures can help you work out a new word.', true, 'Pictures show what the text is about, which gives clues about new words.'),
          match('xq-ps2-llc-reading-c3', 'Match each sentence to the clue it gives you.', ['Mia put on her coat because it was cold.', 'Tom heard a loud rumble, so he looked up at the sky.', 'The shop was closed, so we could not buy any bread.'], ['It might be about to rain', 'Mia is going outside', 'No bread was bought'], [1, 0, 2], 'A coat suggests Mia is going outside, a rumble in the sky suggests rain, and a closed shop means no bread was bought.'),
          fill('xq-ps2-llc-reading-c4', 'A retell should keep the events in the right [[1]].', [['order', 'sequence']], 'A good retell gives the events in the order they happened.'),
        ],
      },
      booster: [
        mcq('xq-ps2-llc-reading-b1', 'Which part of a story comes first?', ['Beginning', 'Middle', 'End', 'Cover'], 0, 'A story starts with the beginning.'),
        tf('xq-ps2-llc-reading-b2', 'If a word does not make sense, it helps to read the sentence again.', true, 'Reading the sentence again helps you use context to check the word.'),
      ],
    },
  },
  {
    courseId: 'wales-ps2-english',
    topic: {
      id: 'ps2-llc-writing',
      title: 'Writing for different purposes',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Write simple, clear sentences with capital letters and full stops, and choose the right form for a story, list or invitation.',
      objectives: ['Write simple sentences and short texts to share ideas and information.'],
      lessons: [
        {
          id: 'xl-ps2-llc-writing',
          title: 'Writing clear sentences',
          subtitle: 'Capital letters, full stops and writing for different purposes',
          objective: 'Write simple, clear sentences for different purposes, with capital letters, finger spaces and full stops.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sentence', meaning: 'A group of words that shares a complete idea.' },
            { term: 'Capital letter', meaning: 'A large letter such as A, B or C, used at the start of a sentence and for names.' },
            { term: 'Full stop', meaning: 'The dot (.) that goes at the end of a telling sentence.' },
          ],
          flashcards: [
            fc('What goes at the start of a sentence?', 'A capital letter.'),
            fc('What goes at the end of a telling sentence?', 'A full stop.'),
          ],
          pages: [
            pg('ps2-llc-writing-1', 'teach', 'Writing clear sentences', {
              tutorLine: 'Hello, I am Lex! Let us write clear sentences for different purposes.',
              blocks: [
                p('A **sentence** shares a complete idea. In English, a sentence starts with a **capital letter** and ends with a **full stop** (or a question mark or exclamation mark).'),
                ul(['Leave a finger space between words.', 'Use a capital letter for the first word and for names of people and places: Sam, Cardiff, Wales.', 'A full stop ends a telling sentence: The cat sat on the mat.']),
                table(['Purpose', 'Example text', 'What it does'], [
                  ['To tell a story', 'One sunny day, a fox found a red ball.', 'Shares what happened'],
                  ['To give information', 'Dogs need food and water.', 'Gives facts'],
                  ['To list', 'apples, bread, milk', 'Names things you need'],
                  ['To invite or ask', 'Come to my party on Friday!', 'Asks or tells someone to do something'],
                ]),
                key('Every sentence needs a capital letter at the start and a full stop at the end. Check every sentence before you finish.', 'Remember'),
                tip('Say your sentence out loud before you write it. If it sounds finished, it probably needs a full stop.', 'Writing tip'),
              ],
            }),
            pg('ps2-llc-writing-2', 'example', 'Checking and fixing sentences', {
              blocks: [
                eg('Fix the sentence: "the dog ran in the park"', ['Start with a capital letter: The.', 'Leave finger spaces between the words.', 'End with a full stop: The dog ran in the park.'], 'The dog ran in the park.'),
                eg('Which sentence is best for a shopping list reminder?', ['I went to the shop and bought some things.', 'Buy milk, eggs and bananas.', 'Milk is nice.'], 'Buy milk, eggs and bananas.'),
                tip('Use words such as "and" or "because" to join ideas, but keep your sentences short and clear.', 'Quick tip'),
              ],
            }),
            pg('ps2-llc-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-llc-writing-p1', 'Which sentence is written correctly?', ['the sun is hot.', 'The sun is hot', 'The sun is hot.', 'the Sun is hot'], 2, 'A correct sentence starts with a capital letter and ends with a full stop.'),
                tf('xq-ps2-llc-writing-p2', 'A full stop goes at the end of a telling sentence.', true, 'A full stop marks the end of a sentence that tells or describes something.'),
                fill('xq-ps2-llc-writing-p3', 'A sentence starts with a [[1]] letter.', [['capital']], 'The first letter of a sentence is always a capital letter.'),
              ],
            }),
            pg('ps2-llc-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-llc-writing-q1', 'Which of these is a list?', ['Cats can run and jump.', 'Buy bread, cheese and apples.', 'The rain fell on the roof.', 'We went to the beach yesterday.'], 1, 'A list names things you need, such as bread, cheese and apples.'),
                match('xq-ps2-llc-writing-q2', 'Match each type of writing to its purpose.', ['A story', 'A list', 'An invitation'], ['Asks someone to come to an event', 'Tells what happened', 'Names things you need'], [1, 2, 0], 'A story tells what happened, a list names things you need, and an invitation asks someone to come.'),
                fill('xq-ps2-llc-writing-q3', 'A telling sentence ends with a [[1]] stop.', [['full']], 'A telling sentence ends with a full stop.'),
              ],
              blocks: [key('Start sentences with a capital letter and end them with a full stop. Choose the right form for your purpose.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing for different purposes',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-llc-writing-c1', 'Which word in this sentence should start with a capital letter: "we went to see sam"?', ['went', 'to', 'see', 'we'], 3, 'The first word of a sentence, "we", must start with a capital letter.'),
          tf('xq-ps2-llc-writing-c2', 'Names of people and places start with a capital letter.', true, 'Proper nouns such as Sam, Cardiff and Wales always start with a capital letter.'),
          order('xq-ps2-llc-writing-c3', 'Put the steps in order for writing a sentence.', ['Add a full stop at the end', 'Say the idea out loud', 'Start with a capital letter'], [1, 2, 0], 'First say your idea, then start with a capital letter, and finally add a full stop at the end.'),
          fill('xq-ps2-llc-writing-c4', 'A group of words that tells a complete idea is called a [[1]].', [['sentence']], 'A sentence is a group of words that gives a complete idea.'),
        ],
      },
      booster: [
        mcq('xq-ps2-llc-writing-b1', 'Which of these is a capital letter?', ['b', 'D', 'g', 'm'], 1, 'D is the capital form of the letter d.'),
        tf('xq-ps2-llc-writing-b2', 'Words in a sentence should be joined together with no spaces.', false, 'Leave a finger space between words so the sentence is easy to read.'),
      ],
    },
  },
  {
    courseId: 'wales-ps2-english',
    topic: {
      id: 'ps2-llc-oracy',
      title: 'Speaking and listening',
      strand: 'Oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Speak clearly, listen to others, wait for your turn and ask polite questions in a conversation.',
      objectives: ['Speak clearly and listen to others, taking turns in conversation.'],
      lessons: [
        {
          id: 'xl-ps2-llc-oracy',
          title: 'Taking turns and speaking clearly',
          subtitle: 'Listening, waiting, speaking clearly and asking questions',
          objective: 'Speak clearly, listen to others, take turns and ask questions in a conversation.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Conversation', meaning: 'A talk between two or more people who listen and take turns.' },
            { term: 'Turn', meaning: 'Your chance to speak in a conversation.' },
            { term: 'Question', meaning: 'Words you say to ask for information.' },
          ],
          flashcards: [
            fc('What should you do if you do not understand something someone said?', 'Ask a polite question about it.'),
            fc('What is a conversation?', 'A talk between two or more people who listen and take turns.'),
          ],
          pages: [
            pg('ps2-llc-oracy-1', 'teach', 'Good talking and listening', {
              tutorLine: 'Hello, I am Lex! Let us practise taking turns and speaking clearly.',
              blocks: [
                p('A **conversation** is a talk between people. In a good conversation, each person listens, waits for their **turn** and then speaks clearly.'),
                ul(['Look at the person who is speaking.', 'Wait until they have finished before you speak.', 'Speak slowly and clearly so everyone can hear.', 'Ask a question if you do not understand.']),
                key('Taking turns and listening are just as important as talking.', 'Remember'),
                tip('If you want to join in while someone is talking, wait for a pause or say, "Excuse me, can I add something?"', 'Joining in'),
              ],
            }),
            pg('ps2-llc-oracy-2', 'example', 'Speaking and asking', {
              blocks: [
                eg('You are telling the class about your holiday. What should you do?', ['Stand up and look at the class.', 'Take a breath and speak slowly and clearly.', 'Say what you did in order: first, then, last.'], 'Speak slowly and clearly, in order'),
                eg('Your friend says something you did not hear. What can you say?', ['Wait for a pause.', 'Say politely: "Sorry, could you say that again?"', 'Listen carefully to their answer.'], '"Sorry, could you say that again?"'),
                tip('A clear speaker uses short sentences and looks at the people listening.', 'Quick tip'),
              ],
            }),
            pg('ps2-llc-oracy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-llc-oracy-p1', 'Which of these shows good listening?', ['Talking over the speaker', 'Nodding and looking at the speaker', 'Looking at your shoes', 'Walking away'], 1, 'Looking at the speaker and nodding shows you are listening carefully.'),
                tf('xq-ps2-llc-oracy-p2', 'It is polite to wait for your turn before speaking.', true, 'Waiting for your turn lets others finish and shows respect.'),
                fill('xq-ps2-llc-oracy-p3', 'A talk between two or more people is called a [[1]].', [['conversation', 'chat', 'discussion']], 'A conversation is a talk where people listen and take turns.'),
              ],
            }),
            pg('ps2-llc-oracy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-llc-oracy-q1', 'You do not understand a word your teacher used. What should you do?', ['Pretend you understand', 'Put your hand up and ask politely', 'Walk out of the room', 'Talk to your neighbour'], 1, 'Putting your hand up and asking politely helps you understand the word.'),
                order('xq-ps2-llc-oracy-q2', 'Put the steps of taking turns in a conversation in order.', ['Then speak clearly', 'Listen to the other person', 'Wait for your turn'], [1, 2, 0], 'First listen to the other person, then wait for your turn, and then speak clearly.'),
                fill('xq-ps2-llc-oracy-q3', 'Speaking so that everyone can hear you means speaking [[1]].', [['clearly', 'loudly']], 'Speaking clearly, at a good volume, helps everyone hear and understand you.'),
              ],
              blocks: [key('Listen carefully, wait for your turn, speak clearly and ask polite questions.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Speaking and listening',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-llc-oracy-c1', 'Which is the best way to join in a conversation politely?', ['Shout over everyone', 'Say "Excuse me" and wait for a pause', 'Pull the speaker’s arm', 'Repeat your own name'], 1, 'Saying "Excuse me" and waiting for a pause is polite and lets others finish.'),
          tf('xq-ps2-llc-oracy-c2', 'In a conversation, only the speaker matters and the listener does nothing.', false, 'A conversation needs both speakers and listeners to take turns.'),
          match('xq-ps2-llc-oracy-c3', 'Match each speaking habit to what it helps with.', ['Speaking clearly', 'Listening', 'Asking a question'], ['Helps you understand the other person', 'Helps others hear what you say', 'Clears up what you do not understand'], [1, 0, 2], 'Speaking clearly helps others hear you, listening helps you understand, and asking a question clears up confusion.'),
          fill('xq-ps2-llc-oracy-c4', 'When you listen to someone, it helps to look at their [[1]].', [['face', 'eyes']], 'Looking at the speaker’s face or eyes helps you focus on their words.'),
        ],
      },
      booster: [
        mcq('xq-ps2-llc-oracy-b1', 'Which sentence asks a polite question?', ['Give me that.', 'Could you pass me the pencil, please?', 'I do not care.', 'Look at me now.'], 1, '"Could you … please?" is a polite way to ask for something.'),
        tf('xq-ps2-llc-oracy-b2', 'Speaking slowly can help people understand you better.', true, 'Speaking slowly and clearly makes it easier for listeners to follow your words.'),
      ],
    },
  },
  {
    courseId: 'wales-ps2-science',
    topic: {
      id: 'ps2-sci-living',
      title: 'Living things',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe what animals and plants need to stay alive, and how living things grow and change through their life cycles.',
      objectives: ['Observe and describe the needs of living things and how they grow.'],
      lessons: [
        {
          id: 'xl-ps2-sci-living',
          title: 'What living things need to grow',
          subtitle: 'Air, water, food, warmth and life cycles',
          objective: 'Describe what animals, plants and humans need to stay alive, and how living things grow and change.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Nutrients', meaning: 'Substances in food or soil that living things need to grow and stay healthy.' },
            { term: 'Life cycle', meaning: 'The stages a living thing goes through as it grows from young to adult.' },
            { term: 'Offspring', meaning: 'The young animals or plants produced by parents.' },
          ],
          flashcards: [
            fc('What do plants need to make their own food?', 'Water, air, light and nutrients from the soil.'),
            fc('What is a life cycle?', 'The stages a living thing goes through as it grows, from young to adult.'),
          ],
          pages: [
            pg('ps2-sci-living-1', 'teach', 'What living things need', {
              tutorLine: 'Hello, I am Ivy! Let us find out what animals and plants need to stay alive and grow.',
              blocks: [
                p('All living things need certain things to stay alive and grow. Animals, including humans, need air to breathe, water to drink, food to eat, warmth to stay warm and shelter to keep safe. Plants make their own food using light, and they need water, air and nutrients from the soil.'),
                ul(['**Air:** animals breathe oxygen; plants take in carbon dioxide and release oxygen.', '**Water:** every living thing needs water; plants take it in through their roots.', '**Food:** gives energy and nutrients to build and repair the body.', '**Warmth:** living things grow best at the right temperature.']),
                table(['Living thing', 'Young', 'Adult', 'How it changes'], [
                  ['Frog', 'Tadpole', 'Frog', 'Grows legs and lives on land'],
                  ['Butterfly', 'Caterpillar', 'Butterfly', 'Forms a chrysalis and emerges with wings'],
                  ['Sunflower', 'Seedling', 'Tall plant with a flower', 'Grows taller and opens a flower'],
                ]),
                key('Living things grow, reproduce and respond to the world around them. They need air, water, food or nutrients and warmth.', 'Remember'),
                tip('A common mistake is thinking plants do not need air. Plants need carbon dioxide from the air to make their food.', 'Watch out'),
              ],
            }),
            pg('ps2-sci-living-2', 'example', 'How living things change', {
              blocks: [
                eg('A sunflower is kept in a dark cupboard with no light. What happens?', ['It cannot make food without light.', 'It turns yellow and weak and may die.', 'Plants need light from the Sun.'], 'It cannot make food and will not grow well'),
                eg('How does a frog change as it grows into an adult?', ['A frog starts life as a tadpole in water.', 'It grows back legs, then front legs.', 'Its tail shrinks and it moves onto land as an adult frog.'], 'Tadpole → froglet with legs → adult frog'),
                tip('When you observe a living thing, draw and label what you see. Then look again later to see what has changed.', 'Observing'),
              ],
            }),
            pg('ps2-sci-living-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-sci-living-p1', 'What do plants take in from the soil through their roots?', ['Water and nutrients', 'Oxygen only', 'Sugars', 'Sunlight'], 0, 'Roots take in water and nutrients from the soil, and plants use light to make food.'),
                tf('xq-ps2-sci-living-p2', 'All animals need food and water to stay alive.', true, 'Animals need food for energy and water to stay healthy.'),
                fill('xq-ps2-sci-living-p3', 'Animals breathe air to get the gas called [[1]].', [['oxygen']], 'Animals take oxygen from the air when they breathe.'),
              ],
            }),
            pg('ps2-sci-living-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-sci-living-q1', 'Which of these do humans NOT need to stay alive?', ['Air', 'Water', 'Food', 'A television'], 3, 'Humans need air, water, food and warmth, but not a television.'),
                order('xq-ps2-sci-living-q2', 'Put the stages of a butterfly life cycle in order.', ['Adult butterfly', 'Egg', 'Chrysalis', 'Caterpillar'], [1, 3, 2, 0], 'A butterfly starts as an egg, hatches as a caterpillar, forms a chrysalis and comes out as an adult butterfly.'),
                fill('xq-ps2-sci-living-q3', 'Young animals and plants that come from parents are called their [[1]].', [['offspring', 'young', 'babies']], 'Offspring are the young produced by parents.'),
              ],
              blocks: [key('Living things need air, water, food or nutrients, and warmth. They grow and change through life cycles.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Living things',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-sci-living-c1', 'What do plants need to make their own food?', ['Light', 'Darkness', 'Plastic', 'Music'], 0, 'Plants use energy from light to make their food.'),
          tf('xq-ps2-sci-living-c2', 'A caterpillar and a butterfly are the same animal at different stages of its life cycle.', true, 'A caterpillar changes into a butterfly through the stages of its life cycle.'),
          match('xq-ps2-sci-living-c3', 'Match each living thing to what it needs to grow well.', ['A puppy', 'A sunflower', 'A fish'], ['Water, light and nutrients from the soil', 'Food, water, exercise and care', 'Clean water, food and oxygen from the water'], [1, 0, 2], 'A puppy is an animal that needs care, a sunflower needs light and soil, and a fish needs water with oxygen in it.'),
          fill('xq-ps2-sci-living-c4', 'The stages a living thing goes through as it grows are called its life [[1]].', [['cycle']], 'A life cycle describes the stages from young to adult and back to offspring.'),
        ],
      },
      booster: [
        mcq('xq-ps2-sci-living-b1', 'What do animals need to breathe?', ['Water', 'Air', 'Sweets', 'Sand'], 1, 'Animals take in air, which contains the oxygen they need.'),
        tf('xq-ps2-sci-living-b2', 'A seedling grows into a young plant.', true, 'A seedling is a young plant that keeps growing into a bigger plant.'),
      ],
    },
  },
  {
    courseId: 'wales-ps2-science',
    topic: {
      id: 'ps2-sci-matter',
      title: 'Matter and forces',
      strand: 'Chemistry and physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Test materials by their properties, explain pushes, pulls and friction, and recognise changes caused by heating and cooling.',
      objectives: ['Explore materials, forces and simple changes through practical investigations.'],
      lessons: [
        {
          id: 'xl-ps2-sci-matter',
          title: 'Materials, forces and changes',
          subtitle: 'Testing materials, pushes and pulls, and heating and cooling',
          objective: 'Describe materials by their properties, explain pushes, pulls and friction, and recognise changes caused by heating and cooling.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Property', meaning: 'Something about a material, such as being hard, soft, bendy or waterproof.' },
            { term: 'Force', meaning: 'A push or a pull that can make things move or change shape.' },
            { term: 'Friction', meaning: 'A force that rubs when two surfaces touch and slows moving things down.' },
          ],
          flashcards: [
            fc('What is friction?', 'A force that rubs against moving things and slows them down.'),
            fc('What happens to water when it freezes?', 'It turns into solid ice.'),
          ],
          pages: [
            pg('ps2-sci-matter-1', 'teach', 'Materials, forces and changes', {
              tutorLine: 'Hello, I am Ivy! Let us test materials, explore pushes and pulls, and see how heating and cooling change things.',
              blocks: [
                p('We choose materials because of their **properties**: how they look, feel and behave. A property is something about a material, such as hard, soft, bendy, strong, waterproof or transparent.'),
                table(['Material', 'Useful property', 'What it is used for'], [
                  ['Metal', 'Strong and conducts heat', 'Saucepans'],
                  ['Glass', 'Transparent (lets light through)', 'Windows'],
                  ['Rubber', 'Waterproof and bendy', 'Wellies and erasers'],
                  ['Wool', 'Warm and soft', 'Jumpers'],
                ]),
                p('A **force** is a push or a pull. Forces can make things start moving, speed up, slow down, stop or change shape. **Friction** is a force that rubs when two surfaces touch. It slows things down, which is why we use oil on a squeaky door.'),
                p('Some changes happen when things are heated or cooled. Water **freezes** to make ice when it is cooled below 0 °C and **melts** back to water when it is heated. Chocolate melts when it gets warm and goes hard again when it cools. These changes can be reversed: the material can change back.'),
                key('Pushes and pulls are forces. Friction acts against movement. Heating and cooling can change a material from one state to another.', 'Remember'),
                tip('To test whether a material is waterproof, put a drop of water on it. If the water does not soak in, the material is waterproof.', 'Fair test'),
              ],
            }),
            pg('ps2-sci-matter-2', 'example', 'Choosing materials and explaining motion', {
              blocks: [
                eg('Why are windows made from glass?', ['We need light to pass through a window.', 'Glass is a transparent material, so light passes through it.', 'Glass is also strong enough to keep out wind and rain.'], 'Glass is transparent and strong'),
                eg('A ball rolls across the grass and slows down. Why?', ['The grass touches the ball as it rolls.', 'Friction between the grass and the ball acts against the motion.', 'The friction slows the ball down until it stops.'], 'Friction slows it down'),
                tip('When you test materials, say what you changed and what you kept the same. This is called a fair test.', 'Fair testing'),
              ],
            }),
            pg('ps2-sci-matter-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-sci-matter-p1', 'Which material lets light through?', ['Wood', 'Glass', 'Metal', 'Brick'], 1, 'Glass is transparent, so light passes through it.'),
                tf('xq-ps2-sci-matter-p2', 'Friction slows a moving object down.', true, 'Friction rubs against a moving object and acts in the opposite direction to its motion.'),
                fill('xq-ps2-sci-matter-p3', 'When water gets very cold, it freezes and becomes [[1]].', [['ice']], 'Water freezes into solid ice when it is cooled below 0 °C.'),
              ],
            }),
            pg('ps2-sci-matter-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-sci-matter-q1', 'What causes a rolling ball to slow down on a carpet?', ['Gravity only', 'Friction', 'Magnetism', 'Light'], 1, 'The carpet rubs against the ball and friction slows it down.'),
                match('xq-ps2-sci-matter-q2', 'Match each material to its useful property.', ['Rubber', 'Metal', 'Glass'], ['Transparent', 'Waterproof and bendy', 'Strong and conducts heat'], [1, 2, 0], 'Rubber is waterproof and bendy, metal is strong and conducts heat, and glass is transparent.'),
                fill('xq-ps2-sci-matter-q3', 'A push or a pull is called a [[1]].', [['force']], 'A force is a push or a pull.'),
              ],
              blocks: [key('Materials are chosen for their properties. Pushes, pulls and friction are forces. Heating and cooling can change materials.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Matter and forces',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-sci-matter-c1', 'Which sentence about pushes and pulls is true?', ['They are both forces', 'They only happen in water', 'They only affect people', 'They cannot move objects'], 0, 'A push and a pull are both types of force.'),
          tf('xq-ps2-sci-matter-c2', 'Ice melts into water when it is warmed up.', true, 'Heating ice gives it enough energy to melt into liquid water.'),
          order('xq-ps2-sci-matter-c3', 'Put these steps for changing water into ice and back in order.', ['The ice melts', 'Water is put in the freezer', 'The water freezes into ice'], [1, 2, 0], 'First the water is put in the freezer, then it freezes into ice, and then the ice melts when it warms up.'),
          fill('xq-ps2-sci-matter-c4', 'A material that lets light through is called [[1]].', [['transparent', 'clear', 'see-through']], 'Transparent materials, such as glass, let light pass through them.'),
        ],
      },
      booster: [
        mcq('xq-ps2-sci-matter-b1', 'Which force makes it harder to slide a heavy box across a carpet?', ['Friction', 'Magnetism', 'Sunlight', 'Sound'], 0, 'Friction between the box and the carpet acts against the sliding motion.'),
        tf('xq-ps2-sci-matter-b2', 'Chocolate that melts when it is warm can go hard again when it cools.', true, 'Melting and freezing are reversible changes.'),
      ],
    },
  },
  {
    courseId: 'wales-ps2-science',
    topic: {
      id: 'ps2-sci-design',
      title: 'Design and digital creativity',
      strand: 'Design and technology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan, make, test and improve a simple product, and use digital tools to create content safely.',
      objectives: ['Design and make simple products and use digital tools to create content.'],
      lessons: [
        {
          id: 'xl-ps2-sci-design',
          title: 'Designing, making and creating digitally',
          subtitle: 'Plan, make, test and improve, and create safely with digital tools',
          objective: 'Follow steps to design and make a simple product, and use digital tools to create and share content safely.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Design', meaning: 'A plan for what you are going to make and how it will work.' },
            { term: 'Test', meaning: 'To try something out to see if it works well.' },
            { term: 'Digital', meaning: 'Using a computer, tablet or other electronic device.' },
          ],
          flashcards: [
            fc('What are the steps of design and make?', 'Think, plan, make, test and improve.'),
            fc('What should you do if a website asks for your name and address?', 'Do not type it in. Tell a trusted adult.'),
          ],
          pages: [
            pg('ps2-sci-design-1', 'teach', 'Design, make, test and improve', {
              tutorLine: 'Hello, I am Ivy! Let us plan and make something, and create safely with digital tools.',
              blocks: [
                p('**Design** means planning what you are going to make before you make it. Makers follow the same steps: think of an idea, plan it, make it, test it and improve it.'),
                ul(['**Think:** What is the problem? Who is it for?', '**Plan:** Draw and label your idea. List the materials you need.', '**Make:** Build it carefully and use tools safely with an adult.', '**Test and improve:** Try it out. What works? What could be better?']),
                p('Digital tools can help you create content. You can type a story, draw a picture, take a photo, record a sound or make a short film on a computer or tablet. Save your work so you can find it again.'),
                table(['Digital tool', 'What you can do with it', 'Safety rule'], [
                  ['Drawing app', 'Paint and edit pictures', 'Ask before downloading anything'],
                  ['Word processor', 'Type and edit a story', 'Keep personal details private'],
                  ['Camera', 'Take photos and record video', 'Ask people before you photograph them'],
                ]),
                key('Keep yourself safe online: never share your name, address or school with people you do not know, and tell a trusted adult if something worries you.', 'Online safety'),
                tip('Improving is part of designing. A first try does not need to be perfect. Test it, then make it better.', 'Tip'),
              ],
            }),
            pg('ps2-sci-design-2', 'example', 'Solving design problems', {
              blocks: [
                eg('Design a waterproof bag for carrying a drink. Which material should you choose and why?', ['The bag needs to keep water in if the bottle leaks.', 'A waterproof fabric stops water soaking through.', 'So choose a waterproof fabric and stitch it well.'], 'A waterproof fabric'),
                eg('You type a story and you want to add a picture of a cat. What could you do?', ['Open a drawing app.', 'Draw or paint a cat.', 'Save the picture and add it to your story.'], 'Draw a picture in a drawing app and add it'),
                tip('Always test a product with the person who will use it. Ask: does it do the job?', 'Testing'),
              ],
            }),
            pg('ps2-sci-design-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-sci-design-p1', 'What is the first step when you design and make something?', ['Test it', 'Think of an idea', 'Buy it', 'Throw it away'], 1, 'Every design starts with thinking of an idea and the problem it solves.'),
                tf('xq-ps2-sci-design-p2', 'Testing something you made helps you improve it.', true, 'Testing shows what works and what needs to change.'),
                fill('xq-ps2-sci-design-p3', 'A plan for what you are going to make is called a [[1]].', [['design', 'plan']], 'A design is a plan for what you will make and how it will work.'),
              ],
            }),
            pg('ps2-sci-design-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-sci-design-q1', 'You are making a kite that must be light. Which material is best?', ['Thick wood', 'Light paper and thin sticks', 'Heavy metal', 'Bricks'], 1, 'Light paper and thin sticks keep the kite light enough to fly.'),
                order('xq-ps2-sci-design-q2', 'Put the design and make steps in order.', ['Improve it', 'Make it', 'Plan it', 'Think of an idea'], [3, 2, 1, 0], 'First think of an idea, then plan it, then make it, and finally test and improve it.'),
                fill('xq-ps2-sci-design-q3', 'If someone online asks for your home address, you should tell a trusted [[1]].', [['adult', 'grown-up', 'grownup']], 'Never share personal details online. Tell a trusted adult if someone asks.'),
              ],
              blocks: [key('Think, plan, make, test and improve. Use digital tools to create, and keep your personal details safe online.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Design and digital creativity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-sci-design-c1', 'Which step comes straight after making your product?', ['Throwing it away', 'Testing it', 'Forgetting it', 'Hiding it'], 1, 'After making a product, you test it to see if it works.'),
          tf('xq-ps2-sci-design-c2', 'You should never share your personal details with strangers online.', true, 'Personal details such as your name, address or school should stay private.'),
          match('xq-ps2-sci-design-c3', 'Match each digital tool to what it helps you do.', ['Drawing app', 'Camera', 'Word processor'], ['Write and edit text', 'Paint and edit pictures', 'Take photos and video'], [1, 2, 0], 'A drawing app paints pictures, a camera takes photos and video, and a word processor writes and edits text.'),
          fill('xq-ps2-sci-design-c4', 'Testing and improving your work are part of the [[1]] process.', [['design', 'making', 'design and make']], 'Testing and improving are the last steps of the design and make process.'),
        ],
      },
      booster: [
        mcq('xq-ps2-sci-design-b1', 'Why is it useful to plan before you make something?', ['So you know what materials you need and what to do', 'So you do not have to test it', 'So you never make a mistake', 'It is not useful'], 0, 'A plan helps you gather the right materials and know the steps to follow.'),
        tf('xq-ps2-sci-design-b2', 'A first try at a design should already be perfect.', false, 'First tries often need testing and improving, and that is part of designing.'),
      ],
    },
  },
];
