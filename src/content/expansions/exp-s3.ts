import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Scotland First, Second and Third Level Literacy and English and Sciences. */
export const expS3: TopicExpansion[] = [
  {
    courseId: 'scotland-first-english',
    topic: {
      id: 'sco-first-eng-reading',
      title: 'Reading',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use letter sounds to blend and read simple words, then read short sentences for meaning.',
      objectives: ['Develop phonic knowledge and read simple texts with understanding.'],
      lessons: [
        {
          id: 'xl-sco-first-eng-reading',
          title: 'Sounding out words',
          subtitle: 'Letters, sounds and simple sentences',
          objective: 'Blend letter sounds to read simple words and check that a sentence makes sense.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sound', meaning: 'The noise a letter or group of letters makes.' },
            { term: 'Blend', meaning: 'Say each sound and push them together to read the word.' },
            { term: 'Retell', meaning: 'Say what happened in a story in your own words.' },
          ],
          flashcards: [
            fc('What do we do when we blend sounds?', 'Say each sound and push them together to read the word.'),
            fc('What does retell mean?', 'Say what happened in the story in your own words.'),
          ],
          pages: [
            pg('sco-first-eng-reading-1', 'teach', 'Letters and sounds', {
              tutorLine: 'Hello, I am Lex! Let us use letter sounds to read words together.',
              blocks: [
                p('Every letter has a **sound**. When we see the letters c-a-t, we say each sound and then **blend** them: c-a-t, cat.'),
                ul(['Say each sound slowly.', 'Push the sounds closer together.', 'Say the whole word and check it makes sense.']),
                key('Blending sounds helps you read new words on your own.', 'Remember'),
                tip('A common mistake is to guess a word from the picture. Look at the letters first, then use the picture to check.', 'Tip'),
              ],
            }),
            pg('sco-first-eng-reading-2', 'example', 'Let us read together', {
              blocks: [
                eg('Read the word: cat', ['Say each sound: c - a - t.', 'Blend the sounds: c-a-t, cat.', 'Picture a cat in your head.'], 'cat'),
                eg('Read the sentence: The dog ran to the park.', ['Find the first word: The.', 'Sound out each word: dog, ran, to, the, park.', 'Put the words together: The dog ran to the park.'], 'A dog ran to the park.'),
                tip('Point to each word as you read it. This helps you keep your place.', 'Quick tip'),
              ],
            }),
            pg('sco-first-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-first-eng-reading-p1', 'Which word starts with the sound "s"?', ['sun', 'bat', 'cup', 'map'], 0, 'Sun starts with the letter s, which makes the sound "s".'),
                tf('xq-sco-first-eng-reading-p2', 'The word "ship" begins with the sounds sh.', true, 'The letters s and h together make the sound "sh", as in ship.'),
                fill('xq-sco-first-eng-reading-p3', 'Sound and blend: c-a-t makes the word [[1]].', [['cat']], 'Blend the sounds c, a and t to make the word cat.'),
              ],
            }),
            pg('sco-first-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-first-eng-reading-q1', 'Which word rhymes with "hat"?', ['dog', 'cat', 'pen', 'bus'], 1, 'Cat ends with the same -at sound as hat, so cat rhymes with hat.'),
                match('xq-sco-first-eng-reading-q2', 'Match each word to its clue.', ['sun', 'pig', 'bed'], ['you sleep in it', 'shines in the sky', 'rolls in the mud'], [1, 2, 0], 'The Sun shines in the sky. A pig rolls in the mud. You sleep in a bed.'),
                fill('xq-sco-first-eng-reading-q3', 'The last sound in the word "map" is [[1]] (one letter).', [['p']], 'In map, the last letter is p, which makes the sound "p".'),
              ],
              blocks: [key('Say each sound, blend it, then check that the word makes sense in the sentence.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-first-eng-reading-c1', 'Which word ends with the sound "t"?', ['cat', 'dog', 'sun', 'pen'], 0, 'Cat ends with the letter t, which makes the sound "t".'),
          tf('xq-sco-first-eng-reading-c2', 'When you read, it helps to check that the sentence makes sense.', true, 'Good readers check meaning as they go. If a word does not make sense, read it again.'),
          order('xq-sco-first-eng-reading-c3', 'Put the sounds in order to read the word "fun".', ['n', 'f', 'u'], [1, 2, 0], 'Blend the sounds in order: f, u, n. Together they make the word fun.'),
          fill('xq-sco-first-eng-reading-c4', 'Blend the sounds m-a-t to read the word [[1]].', [['mat']], 'Say m, a, t and push the sounds together to make mat.'),
        ],
      },
      booster: [
        mcq('xq-sco-first-eng-reading-b1', 'Which word begins with the sounds "sh"?', ['ship', 'top', 'cat', 'bed'], 0, 'Ship begins with the letters s and h, which make the sound "sh".'),
        tf('xq-sco-first-eng-reading-b2', 'Blending sounds helps us read new words.', true, 'When you blend the sounds in a word, you can read words you have not seen before.'),
      ],
    },
  },
  {
    courseId: 'scotland-first-english',
    topic: {
      id: 'sco-first-eng-writing',
      title: 'Writing and talking',
      strand: 'Writing and oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Write simple, correctly punctuated sentences and talk about your ideas with others.',
      objectives: ['Write simple sentences and share ideas and experiences with others.'],
      lessons: [
        {
          id: 'xl-sco-first-eng-writing',
          title: 'Writing a sentence',
          subtitle: 'Capital letters, finger spaces and full stops',
          objective: 'Write a simple sentence with a capital letter, finger spaces and a full stop.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sentence', meaning: 'A group of words that makes complete sense.' },
            { term: 'Capital letter', meaning: 'A big letter, like A or T, used at the start of a sentence and for names.' },
            { term: 'Full stop', meaning: 'The dot at the end of a telling sentence.' },
          ],
          flashcards: [
            fc('What goes at the start of a sentence?', 'A capital letter.'),
            fc('What goes at the end of a telling sentence?', 'A full stop.'),
          ],
          pages: [
            pg('sco-first-eng-writing-1', 'teach', 'How to write a sentence', {
              tutorLine: 'Let us write a great sentence together! First we say it, then we write it.',
              blocks: [
                p('A sentence tells us something complete. It starts with a **capital letter** and ends with a **full stop**.'),
                ul(['Say your idea out loud first.', 'Start with a capital letter.', 'Put a finger space between each word.', 'End with a full stop.']),
                table(['Rule', 'Example'], [['Capital letter at the start', 'The cat sat.'], ['Finger spaces between words', 'The cat sat.'], ['Full stop at the end', 'The cat sat.']]),
                key('A telling sentence always starts with a capital letter and ends with a full stop.', 'Remember'),
                tip('A common mistake is to squash words together. Use a finger space so your reader can see each word.', 'Tip'),
              ],
            }),
            pg('sco-first-eng-writing-2', 'example', 'Let us write one', {
              blocks: [
                eg('Write a sentence about a frog.', ['Say your sentence: the frog jumped in the pond.', 'Start with a capital letter: The.', 'Add finger spaces: The frog jumped in the pond.', 'End with a full stop: The frog jumped in the pond.'], 'The frog jumped in the pond.'),
                eg('Which sentence is correct?', ['Look at the first letter. It should be a capital letter.', 'The first sentence starts with "the", which is not a capital letter.', 'The second sentence starts with a capital T and ends with a full stop.'], 'The cat sat on the mat.'),
                tip('Read your sentence back to yourself. Do you hear where the full stop goes?', 'Quick tip'),
              ],
            }),
            pg('sco-first-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-first-eng-writing-p1', 'Which sentence is written correctly?', ['The sun is hot.', 'the sun is hot.', 'The sun is hot', 'the sun is hot'], 0, 'It starts with a capital T and ends with a full stop.'),
                tf('xq-sco-first-eng-writing-p2', 'A sentence starts with a capital letter.', true, 'Every sentence begins with a capital letter, such as T in The.'),
                fill('xq-sco-first-eng-writing-p3', 'Which letter should be a capital letter at the start of "the dog is big"? [[1]]', [['t', 'the']], 'The first letter of the sentence must be a capital letter: T.'),
              ],
            }),
            pg('sco-first-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-first-eng-writing-q1', 'Which mark goes at the end of a telling sentence?', ['?', '!', ',', '.'], 3, 'A telling sentence ends with a full stop.'),
                order('xq-sco-first-eng-writing-q2', 'Put the words in order to make a sentence.', ['cat.', 'The', 'sat'], [1, 2, 0], 'The sentence is: The cat sat. It starts with a capital T and ends with a full stop.'),
                fill('xq-sco-first-eng-writing-q3', 'Use a [[1]] space between words so your writing is easy to read.', [['finger']], 'A finger space between each word keeps your writing clear.'),
              ],
              blocks: [key('A sentence has a capital letter, finger spaces between words and a full stop.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing and talking',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-first-eng-writing-c1', 'Which sentence ends with the right mark?', ['I can jump.', 'I can jump', 'i can jump.', 'I can jump,'], 0, 'I can jump. starts with a capital letter and ends with a full stop.'),
          tf('xq-sco-first-eng-writing-c2', 'We write a capital letter at the start of a sentence.', true, 'Every sentence begins with a capital letter.'),
          order('xq-sco-first-eng-writing-c3', 'Put the steps for writing a sentence in order, first to last.', ['Put a full stop at the end.', 'Think of your idea and say it.', 'Start with a capital letter.'], [1, 2, 0], 'First think and say your idea. Then start with a capital letter. Finish with a full stop.'),
          fill('xq-sco-first-eng-writing-c4', 'A telling sentence ends with a full [[1]].', [['stop']], 'A full stop is the dot at the end of a telling sentence.'),
        ],
      },
      booster: [
        mcq('xq-sco-first-eng-writing-b1', 'Which one is a capital letter?', ['t', 'b', 'B', 's'], 2, 'B is the capital letter. t, b and s are lower case letters.'),
        tf('xq-sco-first-eng-writing-b2', 'Finger spaces go between the words in a sentence.', true, 'Finger spaces separate the words so the reader can see them clearly.'),
      ],
    },
  },
  {
    courseId: 'scotland-first-science',
    topic: {
      id: 'sco-first-sci-living',
      title: 'Living things',
      strand: 'Biological systems',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Spot living things, name what plants and animals need, and see how young living things grow.',
      objectives: ['Explore plants, animals and their basic needs.'],
      lessons: [
        {
          id: 'xl-sco-first-sci-living',
          title: 'Plants and animals are alive',
          subtitle: 'Living, growing and staying healthy',
          objective: 'Say what makes something living and name the basic needs of plants and animals.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Living', meaning: 'Something that grows, needs food or water, and changes over time.' },
            { term: 'Grow', meaning: 'Get bigger as time passes.' },
            { term: 'Shelter', meaning: 'A safe place to live.' },
          ],
          flashcards: [
            fc('Name two things animals need to stay alive.', 'Food and water. They also need air and shelter.'),
            fc('What do plants need to grow?', 'Water, light, air and nutrients from the soil.'),
          ],
          pages: [
            pg('sco-first-sci-living-1', 'teach', 'Alive or not alive?', {
              tutorLine: 'Hello, I am Ivy! Let us find out what living things need.',
              blocks: [
                p('**Living things** grow and change. Plants and animals are living things. A rock or a toy car is **not** living, even if it moves.'),
                ul(['Animals need food, water and air.', 'Animals also need a safe place to live called shelter.', 'Plants need water, light and air. They take in nutrients from the soil.']),
                key('Living things grow, need food or water, and have young that grow into adults.', 'Remember'),
                tip('A common mistake is to think a toy car is alive because it moves. It moves, but it does not grow or need food.', 'Tip'),
              ],
            }),
            pg('sco-first-sci-living-2', 'example', 'Is it living?', {
              blocks: [
                eg('Is a puppy living?', ['Does it grow? Yes, a puppy grows into a dog.', 'Does it need food, water and air? Yes.', 'So a puppy is living.'], 'Yes, a puppy is living.'),
                eg('What does a sunflower need to grow?', ['Water from the soil.', 'Light from the Sun.', 'Air around it.'], 'Water, light and air.'),
                tip('Ask yourself: does it grow? Does it need food or water? If yes, it is living.', 'Quick tip'),
              ],
            }),
            pg('sco-first-sci-living-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-first-sci-living-p1', 'Which of these is living?', ['a rock', 'a tree', 'a toy car', 'a glass'], 1, 'A tree grows and needs water, light and air, so it is living.'),
                tf('xq-sco-first-sci-living-p2', 'All animals need air to stay alive.', true, 'Animals breathe air. Without air they cannot stay alive.'),
                fill('xq-sco-first-sci-living-p3', 'Plants take in water from the [[1]].', [['soil', 'ground']], 'Plant roots take in water from the soil.'),
              ],
            }),
            pg('sco-first-sci-living-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-first-sci-living-q1', 'What do animals and plants both need?', ['Toys', 'Water', 'Wheels', 'Batteries'], 1, 'Both animals and plants need water to stay alive.'),
                match('xq-sco-first-sci-living-q2', 'Match each young living thing to what it grows into.', ['puppy', 'seed', 'chick'], ['grows into a chicken', 'grows into a dog', 'grows into a plant'], [1, 2, 0], 'A puppy grows into a dog, a seed grows into a plant, and a chick grows into a chicken.'),
                fill('xq-sco-first-sci-living-q3', 'A living thing gets bigger as it [[1]].', [['grows']], 'Living things grow, which means they get bigger over time.'),
              ],
              blocks: [key('Living things grow and need food or water, air and a place to live. Plants also need light.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Living things',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-first-sci-living-c1', 'Which of these is NOT living?', ['a rabbit', 'a flower', 'a stone', 'a bird'], 2, 'A stone does not grow and does not need food, water or air, so it is not living.'),
          tf('xq-sco-first-sci-living-c2', 'A toy robot needs food and water to grow.', false, 'A toy robot is not living, so it does not eat, drink or grow.'),
          order('xq-sco-first-sci-living-c3', 'Put the plant stages in order, first to last.', ['a tall plant with flowers', 'a seed', 'a small green shoot'], [1, 2, 0], 'A seed sprouts into a small shoot, and the shoot grows into a tall plant with flowers.'),
          fill('xq-sco-first-sci-living-c4', 'Animals need a safe place to live called [[1]] (starts with s).', [['shelter']], 'A shelter is a safe place where an animal can live and rest.'),
        ],
      },
      booster: [
        mcq('xq-sco-first-sci-living-b1', 'What do plants get from the Sun?', ['Toys', 'Light', 'Shoes', 'Paper'], 1, 'Plants use light from the Sun to help them make food.'),
        tf('xq-sco-first-sci-living-b2', 'Living things grow and change.', true, 'All living things grow and change as they get older.'),
      ],
    },
  },
  {
    courseId: 'scotland-first-science',
    topic: {
      id: 'sco-first-sci-matter',
      title: 'Materials, forces and space',
      strand: 'Materials and physical systems',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name everyday materials and their properties, spot pushes and pulls, and learn how the Sun, Moon and stars move.',
      objectives: ['Explore everyday materials, forces and the Sun, Moon and stars.'],
      lessons: [
        {
          id: 'xl-sco-first-sci-matter',
          title: 'Materials, pushes and pulls',
          subtitle: 'What things are made of and how they move',
          objective: 'Choose materials for simple jobs, name pushes and pulls, and describe the Sun, Moon and stars.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Material', meaning: 'What something is made of, such as wood, metal or glass.' },
            { term: 'Force', meaning: 'A push or a pull that can move something.' },
            { term: 'Star', meaning: 'A huge ball of burning gas that shines in the sky. The Sun is a star.' },
          ],
          flashcards: [
            fc('What is a push or a pull called?', 'A force.'),
            fc('What is the bright star we see in the daytime sky?', 'The Sun.'),
          ],
          pages: [
            pg('sco-first-sci-matter-1', 'teach', 'What things are made of', {
              tutorLine: 'Let us look at what things are made of and how they move.',
              blocks: [
                p('Everything around us is made from a **material**. A spoon can be made of wood, a window of glass and a can of metal.'),
                table(['Material', 'Where we see it', 'Property'], [['wood', 'a table, a pencil', 'hard and warm to touch'], ['glass', 'a window', 'clear and lets light through'], ['metal', 'a spoon, a car', 'strong and shiny'], ['fabric', 'a coat, a towel', 'soft and bendy']]),
                p('A **push** moves something away from you. A **pull** moves something towards you. Pushes and pulls are called **forces**.'),
                p('In space, the **Sun** is a star that gives us light and heat. The **Moon** is a ball of rock that moves around the Earth. **Stars** are huge and very far away.'),
                key('The Sun is a star. The Moon moves around the Earth.', 'Remember'),
                tip('A common mistake is to think the Moon makes its own light. It shines because the Sun lights it up.', 'Tip'),
              ],
            }),
            pg('sco-first-sci-matter-2', 'example', 'Choosing materials', {
              blocks: [
                eg('Why are windows made of glass?', ['I need a material that lets light through.', 'Glass is clear, so sunlight can pass through it.', 'Glass keeps out the rain too.'], 'Glass lets light in and keeps the rain out.'),
                eg('You kick a football. Is that a push or a pull?', ['Your foot moves towards the ball and hits it.', 'The ball moves away from you.', 'A force that moves something away is a push.'], 'A push'),
                tip('When you open a drawer, you pull it. When you close it, you push it.', 'Quick tip'),
              ],
            }),
            pg('sco-first-sci-matter-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-first-sci-matter-p1', 'Which object is made from wood?', ['a glass window', 'a wooden spoon', 'a plastic bottle', 'a metal can'], 1, 'A wooden spoon is made from wood, just as its name says.'),
                tf('xq-sco-first-sci-matter-p2', 'A pull moves something towards you.', true, 'A pull is a force that brings something closer to you.'),
                fill('xq-sco-first-sci-matter-p3', 'The Sun is a star. The [[1]] moves around the Earth.', [['moon']], 'The Moon is a ball of rock that travels around the Earth.'),
              ],
            }),
            pg('sco-first-sci-matter-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-first-sci-matter-q1', 'Which material lets light through?', ['wood', 'metal', 'glass', 'brick'], 2, 'Glass is clear, so light can pass through it.'),
                match('xq-sco-first-sci-matter-q2', 'Match each word to its meaning.', ['Push', 'Pull', 'Star'], ['shines in the night sky', 'moves something away from you', 'moves something towards you'], [1, 2, 0], 'A push moves something away, a pull moves something towards you, and a star is a huge ball of burning gas.'),
                order('xq-sco-first-sci-matter-q3', 'Put these in order from nearest to Earth to farthest.', ['the Sun', 'the Moon', 'stars far away'], [1, 0, 2], 'The Moon is closest to Earth, then the Sun, and the stars are very far away.'),
              ],
              blocks: [key('Materials are chosen for their properties. Pushes and pulls are forces. The Sun is a star and the Moon goes around the Earth.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Materials, forces and space',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-first-sci-matter-c1', 'Which one is waterproof?', ['paper', 'a raincoat', 'a sponge', 'cardboard'], 1, 'A raincoat is made from a material that keeps rain out.'),
          tf('xq-sco-first-sci-matter-c2', 'The Moon is a planet that goes around the Sun.', false, 'The Moon is a ball of rock that goes around the Earth. It is not a planet.'),
          fill('xq-sco-first-sci-matter-c3', 'A force can be a push or a [[1]].', [['pull']], 'Pushes and pulls are both forces.'),
          multi('xq-sco-first-sci-matter-c4', 'Which materials could a warm coat be made from?', ['wool', 'fabric', 'glass', 'brick'], [0, 1], 'Coats are made from soft materials such as wool or fabric. Glass and brick are hard and are not used for coats.'),
        ],
      },
      booster: [
        mcq('xq-sco-first-sci-matter-b1', 'Opening a drawer is usually a…', ['push', 'pull', 'spin', 'sliding'], 1, 'You pull a drawer towards you to open it.'),
        tf('xq-sco-first-sci-matter-b2', 'Stars are very far away.', true, 'The stars we see at night are huge balls of burning gas that are very far from Earth.'),
      ],
    },
  },
  {
    courseId: 'scotland-second-english',
    topic: {
      id: 'sco-second-eng-reading',
      title: 'Reading for understanding and enjoyment',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find facts, work out clues and back up answers with evidence from a range of texts.',
      objectives: ['Read a range of texts, retrieve information and make inferences.'],
      lessons: [
        {
          id: 'xl-sco-second-eng-reading',
          title: 'Reading between the lines',
          subtitle: 'Retrieving, inferring and finding evidence',
          objective: 'Retrieve facts, infer ideas from clues and support answers with evidence from the text.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Retrieve', meaning: 'Find information that is stated directly in the text.' },
            { term: 'Infer', meaning: 'Work out something that is not said directly, using clues in the text.' },
            { term: 'Evidence', meaning: 'A word or phrase from the text that supports your answer.' },
          ],
          flashcards: [
            fc('What does infer mean?', 'Work out something that is not said directly, using clues in the text.'),
            fc('What is evidence in reading?', 'A word or phrase from the text that supports your answer.'),
          ],
          pages: [
            pg('sco-second-eng-reading-1', 'teach', 'Facts, clues and evidence', {
              tutorLine: 'Hello, I am Lex! Let us look at how good readers find answers and spot clues.',
              blocks: [
                p('Some questions ask for a **fact**. The answer is written right there in the text. This is called **retrieving**. Other questions ask you to **infer** — to work out an idea from clues. For both, you must point to **evidence** in the text.'),
                table(['Skill', 'What you do', 'Question words'], [['Retrieve', 'Find the words that tell you directly', 'Who? Where? When? How many?'], ['Infer', 'Add up the clues to work out an idea', 'Why? How do they feel? What might happen next?']]),
                ul(['Read the question first so you know what to look for.', 'Skim the text to find the right part.', 'Quote or point to the words that prove your answer.']),
                key('An inference is not a guess. It must be backed up by clues in the text.', 'Remember'),
                tip('A common mistake is to answer from your own life instead of the text. Always check the words on the page.', 'Tip'),
              ],
            }),
            pg('sco-second-eng-reading-2', 'example', 'Clues and facts', {
              blocks: [
                eg('Text: "Tom grabbed his umbrella and ran out of the house." Why did Tom take an umbrella?', ['Clue 1: he grabbed an umbrella.', 'Clue 2: umbrellas keep rain off.', 'So it was probably raining or about to rain.'], 'It was probably raining.'),
                eg('Text: "The match starts at 3 p.m. at the park." When does the match start?', ['This is a retrieve question: the answer is stated directly.', 'Find the time in the sentence: 3 p.m.'], 'At 3 p.m.'),
                tip('If your answer is an inference, add the words that gave you the clue: "because the text says…".', 'Quick tip'),
              ],
            }),
            pg('sco-second-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-second-eng-reading-p1', 'Text: "Mei put on her coat because the wind was cold." Why did Mei put on her coat?', ['She was hot.', 'She was cold.', 'She was hungry.', 'She was lost.'], 1, 'The text says the wind was cold, so Mei put on her coat to keep warm.'),
                tf('xq-sco-second-eng-reading-p2', 'Retrieving means finding information that is stated directly in the text.', true, 'When you retrieve, the answer is written in the text, so you find it rather than work it out.'),
                fill('xq-sco-second-eng-reading-p3', 'To support an inference, you use clues from the text as [[1]].', [['evidence']], 'Evidence is a word or phrase from the text that backs up your answer.'),
              ],
            }),
            pg('sco-second-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-second-eng-reading-q1', 'Text: "Ali looked up at the dark clouds and sighed." How does Ali feel?', ['Excited and happy', 'Bored and sleepy', 'Worried or disappointed', 'Proud'], 2, 'Dark clouds suggest rain is coming, and a sigh usually shows disappointment or worry.'),
                order('xq-sco-second-eng-reading-q2', 'Put the reading steps in order.', ['Read the question carefully.', 'Look back at the text for clues.', 'Answer in your own words.'], [0, 1, 2], 'First read the question, then search the text for clues, then write your answer.'),
                fill('xq-sco-second-eng-reading-q3', 'Skimming a text helps you find its main [[1]].', [['idea', 'message']], 'Skimming means reading quickly to get the general idea of a text.'),
              ],
              blocks: [key('Retrieve facts, infer ideas from clues, and always point to evidence in the text.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading for understanding and enjoyment',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-second-eng-reading-c1', 'Which question asks you to infer?', ['What colour was the car?', 'How did the character feel?', 'How many children were there?', 'What time did it start?'], 1, 'How someone feels is often not stated directly, so you must use clues to work it out.'),
          tf('xq-sco-second-eng-reading-c2', 'A good inference is supported by clues in the text.', true, 'An inference must be based on clues from the text, not on a random guess.'),
          match('xq-sco-second-eng-reading-c3', 'Match each word to its meaning.', ['Retrieve', 'Infer', 'Evidence'], ['working out an idea from clues', 'a word or phrase that proves your point', 'a fact stated directly'], [2, 0, 1], 'Retrieve means find a fact stated directly. Infer means work out an idea from clues. Evidence is a word or phrase that proves your point.'),
          fill('xq-sco-second-eng-reading-c4', 'If a text says it rained all day and the children stayed inside, we can [[1]] that it was too wet to play out.', [['infer', 'work out']], 'Using the clues of rain and staying inside, we work out that it was too wet to play out.'),
        ],
      },
      booster: [
        mcq('xq-sco-second-eng-reading-b1', 'Text: "The dog hid under the table when the loud bang came." The dog was…', ['brave', 'scared', 'hungry', 'hot'], 1, 'Hiding under a table after a loud bang is a sign of fear.'),
        tf('xq-sco-second-eng-reading-b2', 'You should look back at the text to find evidence.', true, 'Good readers check the text to find words that support their answers.'),
      ],
    },
  },
  {
    courseId: 'scotland-second-english',
    topic: {
      id: 'sco-second-eng-writing',
      title: 'Writing and speaking',
      strand: 'Writing and oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write for different purposes, and present ideas clearly in a short talk.',
      objectives: ['Write for different purposes and present ideas clearly to others.'],
      lessons: [
        {
          id: 'xl-sco-second-eng-writing',
          title: 'Writing for a purpose, speaking with clarity',
          subtitle: 'Purpose, paragraphs and presentation',
          objective: 'Choose the right style for your purpose and present ideas clearly in speech and writing.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason you are writing or speaking, such as to inform, persuade or entertain.' },
            { term: 'Paragraph', meaning: 'A group of sentences about one idea.' },
            { term: 'Audience', meaning: 'The people who will read or hear your work.' },
          ],
          flashcards: [
            fc('What is the purpose of a set of instructions?', 'To tell someone how to do something, step by step.'),
            fc('What is a topic sentence?', 'The sentence that tells you the main idea of a paragraph.'),
          ],
          pages: [
            pg('sco-second-eng-writing-1', 'teach', 'Purpose and paragraphs', {
              tutorLine: 'Let us make your writing and your speaking clear for your reader.',
              blocks: [
                p('Before you write, ask: **why** am I writing and **who** will read it? That is your **purpose** and **audience**.'),
                table(['Type of writing', 'Purpose', 'Key features'], [['Instructions', 'To tell you how to do something', 'Numbered steps, ordering words, verbs at the start'], ['Story', 'To entertain', 'Characters, setting, a problem and an ending'], ['Report', 'To inform', 'Facts in groups, one idea per paragraph']]),
                p('Start each **paragraph** with a topic sentence that gives its main idea. Then add details and examples.'),
                key('A clear plan saves time and makes writing easier to follow.', 'Remember'),
                tip('A common mistake is to write everything in one long paragraph. Group your ideas: one paragraph for each main point.', 'Tip'),
              ],
            }),
            pg('sco-second-eng-writing-2', 'example', 'Plan it, then write it', {
              blocks: [
                eg('You are writing a recipe. Which text type will you choose?', ['A recipe tells the reader how to cook, step by step.', 'Instructions use numbered steps and starting verbs like "Cut" or "Mix".'], 'Instructions'),
                eg('Plan a short report about your school.', ['Decide your purpose: to inform.', 'Choose three points: size, clubs, timetable.', 'Put each point in its own paragraph with a topic sentence.'], 'Three short paragraphs'),
                tip('When you speak to a group, stand up straight, slow down a little and look at your listeners.', 'Quick tip'),
              ],
            }),
            pg('sco-second-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-second-eng-writing-p1', 'What is the main purpose of a story?', ['to instruct', 'to entertain', 'to persuade', 'to list facts'], 1, 'A story is written to entertain the reader.'),
                tf('xq-sco-second-eng-writing-p2', 'A paragraph usually starts with a topic sentence.', true, 'A topic sentence introduces the main idea of a paragraph.'),
                fill('xq-sco-second-eng-writing-p3', 'When you speak to a group, use a clear [[1]] so everyone can hear.', [['voice']], 'A clear voice helps your audience hear and understand you.'),
              ],
            }),
            pg('sco-second-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-second-eng-writing-q1', 'Which sentence would suit a set of instructions?', ['Once upon a time…', 'First, cut the paper in half.', 'I strongly believe…', 'Cats are mammals.'], 1, 'First, cut the paper in half. uses an ordering word and a verb at the start, which suits instructions.'),
                match('xq-sco-second-eng-writing-q2', 'Match each text type to its purpose.', ['Story', 'Instructions', 'Persuasive letter'], ['gives reasons to win the reader over', 'tells a sequence of events', 'numbered steps that tell you what to do'], [1, 2, 0], 'A story tells events, instructions give numbered steps, and a persuasive letter gives reasons.'),
                fill('xq-sco-second-eng-writing-q3', 'A [[1]] is a group of sentences about one idea.', [['paragraph']], 'A paragraph groups sentences about one idea.'),
              ],
              blocks: [key('Decide your purpose and audience, organise ideas into paragraphs and speak clearly when you present.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing and speaking',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-second-eng-writing-c1', 'You are writing to explain how a bike works. What is your purpose?', ['to entertain', 'to inform', 'to persuade', 'to complain'], 1, 'Explaining how something works gives the reader information, so the purpose is to inform.'),
          tf('xq-sco-second-eng-writing-c2', 'It is useful to change your tone for a different audience.', true, 'You would speak differently to a young child than to a head teacher. The audience shapes your tone.'),
          order('xq-sco-second-eng-writing-c3', 'Put the steps for a good spoken presentation in order.', ['Answer questions.', 'Plan your ideas.', 'Speak clearly with eye contact.'], [1, 2, 0], 'First plan your ideas, then speak clearly, then answer questions at the end.'),
          fill('xq-sco-second-eng-writing-c4', 'Words like "first", "next" and "then" help instructions stay in order. They are [[1]] words.', [['time', 'order', 'sequencing']], 'First, next and then tell the reader the order of steps, so they are time or sequencing words.'),
        ],
      },
      booster: [
        mcq('xq-sco-second-eng-writing-b1', 'Which word can join two ideas together?', ['because', 'chair', 'quickly', 'blue'], 0, 'Because is a joining word that gives a reason.'),
        tf('xq-sco-second-eng-writing-b2', 'It is useful to plan before you write.', true, 'A short plan helps you order your ideas before you write them.'),
      ],
    },
  },
  {
    courseId: 'scotland-second-science',
    topic: {
      id: 'sco-second-sci-living',
      title: 'Biodiversity and interdependence',
      strand: 'Biological systems',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore biodiversity, habitats and food chains, and see how living things depend on each other.',
      objectives: ['Explore how living things depend on each other and their environment.'],
      lessons: [
        {
          id: 'xl-sco-second-sci-living',
          title: 'Webs of life',
          subtitle: 'Habitats, biodiversity and food chains',
          objective: 'Build simple food chains and explain how living things depend on each other and their habitats.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Biodiversity', meaning: 'The variety of living things in an area.' },
            { term: 'Habitat', meaning: 'The place where a living thing lives.' },
            { term: 'Food chain', meaning: 'The order in which living things feed on each other, showing how energy moves.' },
          ],
          flashcards: [
            fc('What is a food chain?', 'The order in which living things feed on each other, showing how energy moves.'),
            fc('What is biodiversity?', 'The variety of living things in an area.'),
          ],
          pages: [
            pg('sco-second-sci-living-1', 'teach', 'Living things need each other', {
              tutorLine: 'Hello, I am Ivy! Let us see how plants and animals depend on each other.',
              blocks: [
                p('A **habitat** is the place where a living thing lives, such as a pond, a wood or a field. The variety of living things in a habitat is called its **biodiversity**.'),
                p('A **food chain** shows who eats whom. It starts with a **producer**, a green plant that makes its own food using sunlight. Animals are **consumers** because they eat other living things. Here is one food chain: grass → rabbit → fox.'),
                ul(['Green plants are producers.', 'Animals that eat plants or other animals are consumers.', 'Arrows in a food chain show the direction the energy travels: from the living thing that is eaten to the one that eats it.']),
                key('Living things are interdependent: if one changes, others are affected.', 'Remember'),
                tip('A common mistake is to put the arrow the wrong way. The arrow points towards the eater, not the food.', 'Tip'),
              ],
            }),
            pg('sco-second-sci-living-2', 'example', 'Building a food chain', {
              blocks: [
                eg('Make a food chain using: blackbird, caterpillar, leaf.', ['Which starts the chain? The leaf, because plants make their own food.', 'The caterpillar eats the leaf.', 'The blackbird eats the caterpillar.'], 'leaf → caterpillar → blackbird'),
                eg('What happens to foxes if the rabbits in a field disappear?', ['Foxes lose their main source of food.', 'Some foxes may move away or struggle to survive.', 'The grass the rabbits ate may grow taller.'], 'The whole food web is affected.'),
                tip('A food web is several food chains joined together. It shows how many living things depend on each other.', 'Quick tip'),
              ],
            }),
            pg('sco-second-sci-living-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-second-sci-living-p1', 'Which of these is a producer?', ['a mushroom', 'grass', 'a rabbit', 'a fox'], 1, 'Grass is a green plant that makes its own food using sunlight, so it is a producer.'),
                tf('xq-sco-second-sci-living-p2', 'A food chain usually starts with a green plant.', true, 'Most food chains start with a green plant because plants make their own food.'),
                fill('xq-sco-second-sci-living-p3', 'The place where an animal lives is called its [[1]].', [['habitat']], 'A habitat is the place where a living thing lives, such as a pond or a wood.'),
              ],
            }),
            pg('sco-second-sci-living-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-second-sci-living-q1', 'Which food chain is in the correct order?', ['fox → rabbit → grass', 'grass → rabbit → fox', 'rabbit → grass → fox', 'fox → grass → rabbit'], 1, 'Grass is eaten by the rabbit, and the rabbit is eaten by the fox.'),
                order('xq-sco-second-sci-living-q2', 'Put this food chain in order, starting with a leaf.', ['blackbird', 'catkin leaf', 'caterpillar'], [1, 2, 0], 'The leaf is eaten by the caterpillar, and the caterpillar is eaten by the blackbird.'),
                fill('xq-sco-second-sci-living-q3', 'Living things that depend on each other are [[1]].', [['interdependent', 'linked', 'connected']], 'Interdependent means each living thing relies on others for food, shelter or other needs.'),
              ],
              blocks: [key('Producers make their own food. Consumers eat other living things. Every living thing depends on others and on its habitat.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Biodiversity and interdependence',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-second-sci-living-c1', 'Which change would most harm a bee population?', ['Planting more flowers', 'Spraying strong poison on crops', 'Warm spring weather', 'A garden with wild plants'], 1, 'Bees need flowers for food. Poison on crops kills bees and other insects.'),
          tf('xq-sco-second-sci-living-c2', 'If one species disappears, other species in the food web can be affected.', true, 'Living things are interconnected, so losing one species can affect the animals and plants around it.'),
          match('xq-sco-second-sci-living-c3', 'Match each word to its meaning.', ['Producer', 'Consumer', 'Habitat'], ['an animal that eats other living things', 'the place where a living thing lives', 'a living thing that makes its own food'], [2, 0, 1], 'A producer makes its own food, a consumer eats other living things, and a habitat is where a living thing lives.'),
          fill('xq-sco-second-sci-living-c4', 'Green plants use energy from sunlight to make their own [[1]].', [['food']], 'Green plants are producers: they use sunlight to make their own food.'),
        ],
      },
      booster: [
        mcq('xq-sco-second-sci-living-b1', 'A wood has many different plants, birds and insects. This shows high…', ['pollution', 'biodiversity', 'temperature', 'noise'], 1, 'Biodiversity is the variety of living things. More different species means higher biodiversity.'),
        tf('xq-sco-second-sci-living-b2', 'All living things in a food chain are connected.', true, 'Each living thing in a food chain depends on the others for food or energy.'),
      ],
    },
  },
  {
    courseId: 'scotland-second-science',
    topic: {
      id: 'sco-second-sci-matter',
      title: 'Materials, forces and energy',
      strand: 'Materials and physical systems',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Investigate materials, friction and gravity, simple electric circuits and energy transfers.',
      objectives: ['Investigate materials, forces, electricity and energy transfers.'],
      lessons: [
        {
          id: 'xl-sco-second-sci-matter',
          title: 'Forces, circuits and energy',
          subtitle: 'Why things move and how energy travels',
          objective: 'Explain how materials are chosen for a job, how forces act, and how a simple circuit works.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Friction', meaning: 'A force that slows moving things down when surfaces rub together.' },
            { term: 'Conductor', meaning: 'A material that lets electricity pass through it easily.' },
            { term: 'Circuit', meaning: 'A complete loop that lets electricity flow.' },
          ],
          flashcards: [
            fc('What force pulls objects towards the Earth?', 'Gravity.'),
            fc('What is a conductor?', 'A material that lets electricity flow through it easily.'),
          ],
          pages: [
            pg('sco-second-sci-matter-1', 'teach', 'Why we choose each material', {
              tutorLine: 'Let us explore forces, electricity and energy in everyday life.',
              blocks: [
                p('We choose a **material** because of its **properties**, which means what it is like and how it behaves. Metal is strong and lets electricity pass through it. Plastic and rubber do not let electricity pass easily, so they are good **insulators**.'),
                table(['Material', 'Property', 'Use'], [['copper', 'good conductor of electricity', 'wires inside cables'], ['plastic', 'light and waterproof', 'bottles and cable coverings'], ['rubber', 'good insulator', 'tyres and gloves']]),
                p('Forces make things start moving, speed up, slow down or change direction. **Gravity** pulls things down towards the Earth. **Friction** happens when two surfaces rub together and it slows moving things down.'),
                p('An electric **circuit** is a loop. For a bulb to light, the loop must be closed and include a power source such as a battery, wires and the bulb.'),
                key('Energy is transferred from the battery to the bulb. The bulb transfers energy as light. Energy is not used up; it moves from place to place.', 'Remember'),
                tip('A common mistake is to think a broken circuit still works. If the loop is open anywhere, no electricity flows.', 'Tip'),
              ],
            }),
            pg('sco-second-sci-matter-2', 'example', 'Forces and circuits in action', {
              blocks: [
                eg('Why are saucepan handles made of plastic or wood?', ['The pan gets hot on the hob.', 'Plastic and wood do not conduct heat well.', 'So the handle stays cooler to hold.'], 'They are good insulators of heat.'),
                eg('A bulb will not light and the switch is open. Why?', ['A circuit needs a closed loop.', 'An open switch breaks the loop.', 'Electricity cannot flow, so the bulb stays off.'], 'Close the switch to complete the circuit.'),
                tip('Rub your hands together. The warmth you feel is energy from friction.', 'Quick tip'),
              ],
            }),
            pg('sco-second-sci-matter-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-second-sci-matter-p1', 'Which material is a good electrical conductor?', ['rubber', 'plastic', 'copper', 'wood'], 2, 'Copper lets electricity pass through it easily, so it is used for wires.'),
                tf('xq-sco-second-sci-matter-p2', 'Friction slows down moving objects.', true, 'Friction acts between surfaces that rub together and slows moving things down.'),
                fill('xq-sco-second-sci-matter-p3', 'A simple circuit needs a battery, wires and a [[1]] to make a closed loop.', [['bulb', 'lamp']], 'A bulb or lamp lights up when electricity flows around the closed circuit.'),
              ],
            }),
            pg('sco-second-sci-matter-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-second-sci-matter-q1', 'A cyclist stops pedalling and the bike slows down. Which force mainly causes this?', ['gravity', 'friction', 'magnetism', 'electricity'], 1, 'Friction between the tyres and the road, and in the moving parts, slows the bike down.'),
                match('xq-sco-second-sci-matter-q2', 'Match each word to its meaning.', ['Gravity', 'Friction', 'Conductor'], ['slows moving things by rubbing', 'pulls things down towards Earth', 'lets electricity pass through'] , [1, 0, 2], 'Gravity pulls things down, friction slows moving things by rubbing, and a conductor lets electricity pass through.'),
                order('xq-sco-second-sci-matter-q3', 'Order the energy story for a torch, first to last.', ['the bulb lights up', 'the battery stores energy', 'wires carry energy to the bulb'], [1, 2, 0], 'The battery stores energy. Wires carry it to the bulb. The bulb transfers it as light.'),
              ],
              blocks: [key('Materials are chosen for their properties. Gravity pulls down, friction slows things. A closed circuit lets electricity flow.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Materials, forces and energy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-second-sci-matter-c1', 'Which is the best insulator for keeping a drink hot?', ['a metal cup', 'a plastic foam cup', 'a copper mug', 'an iron flask'], 1, 'Plastic foam does not conduct heat well, so it keeps the heat inside the drink for longer.'),
          tf('xq-sco-second-sci-matter-c2', 'Gravity pulls a dropped ball down to the floor.', true, 'Gravity is the force that pulls objects towards the Earth.'),
          fill('xq-sco-second-sci-matter-c3', 'A material that does not let electricity pass through easily is called an [[1]].', [['insulator']], 'Insulators, like rubber and plastic, do not let electricity flow easily.'),
          multi('xq-sco-second-sci-matter-c4', 'Which of these are good insulators of heat?', ['a metal spoon', 'a wooden spoon', 'a rubber glove', 'a copper pipe'], [1, 2], 'Wood and rubber do not conduct heat well, so they are good insulators. Metal and copper do conduct heat.'),
        ],
      },
      booster: [
        mcq('xq-sco-second-sci-matter-b1', 'What happens in a closed circuit with a charged battery and a bulb?', ['The bulb lights up.', 'The bulb stays off.', 'The battery melts.', 'Nothing happens.'], 0, 'In a closed circuit, electricity flows from the battery to the bulb, so the bulb lights up.'),
        tf('xq-sco-second-sci-matter-b2', 'A battery stores energy.', true, 'A battery stores energy and transfers it to the circuit when the loop is closed.'),
      ],
    },
  },
  {
    courseId: 'scotland-third-english',
    topic: {
      id: 'sco-third-eng-reading',
      title: 'Reading and analysis',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse word choice, imagery, structure and tone, and explain the effect on the reader.',
      objectives: ['Analyse language and structure in a range of texts.'],
      lessons: [
        {
          id: 'xl-sco-third-eng-reading',
          title: 'How writers craft texts',
          subtitle: 'Imagery, structure and effect',
          objective: 'Identify language techniques and structure, and explain how they affect the reader.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Metaphor', meaning: 'A way of describing something by saying it is something else, without using like or as.' },
            { term: 'Structure', meaning: 'How a text is organised, such as its opening, paragraphs and sentence lengths.' },
            { term: 'Tone', meaning: 'The feeling or attitude in the writing, such as calm, angry or playful.' },
          ],
          flashcards: [
            fc('What is a metaphor?', 'A way of describing something by saying it is something else, without using like or as.'),
            fc('What technique repeats a sound at the start of words, as in "the wild wind"?', 'Alliteration.'),
          ],
          pages: [
            pg('sco-third-eng-reading-1', 'teach', 'Naming the technique and its effect', {
              tutorLine: 'Let us look closely at how writers choose words to make us feel something.',
              blocks: [
                p('Writers choose every word for a reason. To **analyse**, name the technique, quote the words and explain the **effect** on the reader.'),
                table(['Technique', 'What it does', 'Example'], [['Simile', 'Compares using like or as', 'as quiet as a mouse'], ['Metaphor', 'Says one thing is another', 'her smile was sunshine'], ['Personification', 'Gives human qualities to things', 'the wind whispered'], ['Alliteration', 'Repeats the same sound at the start of nearby words', 'the banging drumbeat boomed']]),
                p('**Structure** matters too. A short sentence can make a moment feel tense or fast. Repeating a phrase can make it seem important. A strong opening grabs the reader.'),
                key('Always follow a technique with its effect: not just "the writer uses alliteration" but what it makes the reader think or feel.', 'Remember'),
                tip('A common mistake is to name a technique and stop. The marks come from explaining the effect.', 'Tip'),
              ],
            }),
            pg('sco-third-eng-reading-2', 'example', 'Quoting and explaining', {
              blocks: [
                eg('"The wind whispered through the trees." What technique is used and what effect does it create?', ['The wind cannot whisper, so this is personification.', '"Whispered" suggests a soft, quiet sound.', 'It makes the forest feel calm and secretive.'], 'Personification: it makes the wind seem alive and gentle.'),
                eg('"The old house frowned at the street." How is the house described?', ['A frown is an unhappy human expression.', 'The writer gives the house a human face.', 'It suggests the house looks unfriendly or gloomy.'], 'Personified as unwelcoming.'),
                tip('Use the stem: "This creates a sense of… because…" to push your explanation further.', 'Quick tip'),
              ],
            }),
            pg('sco-third-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-third-eng-reading-p1', '"Her smile was sunshine on a rainy day." Which technique is this?', ['simile', 'metaphor', 'alliteration', 'personification'], 1, 'The sentence says her smile was sunshine, without using like or as, so it is a metaphor.'),
                tf('xq-sco-third-eng-reading-p2', 'A simile compares two things using the words "like" or "as".', true, 'Similes always use like or as to make a comparison.'),
                fill('xq-sco-third-eng-reading-p3', 'Short sentences often make a scene feel fast or [[1]].', [['tense', 'dramatic', 'urgent', 'exciting']], 'Short sentences rush the reader along, which can make a scene feel tense or dramatic.'),
              ],
            }),
            pg('sco-third-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-eng-reading-q1', '"That banging drumbeat boomed across the field." Which technique is used most clearly?', ['simile', 'alliteration', 'metaphor', 'personification'], 1, 'The words banging, drumbeat and boomed all start with the same b sound, which is alliteration.'),
                match('xq-sco-third-eng-reading-q2', 'Match each technique to its example.', ['Simile', 'Personification', 'Onomatopoeia'], ['The tree danced in the wind.', 'The crack of thunder shook the house.', 'The hill stood like a sleeping giant.'], [2, 0, 1], 'The hill stood like a sleeping giant is a simile. The tree danced gives human action to a tree. Crack is a sound word, which is onomatopoeia.'),
                order('xq-sco-third-eng-reading-q3', 'Put the parts of a PEEL paragraph in order.', ['Give the effect on the reader.', 'State your point.', 'Explain and quote the evidence.', 'Link back to the question.'], [1, 2, 0, 3], 'PEEL stands for Point, Evidence and Explain, Effect, Link.'),
              ],
              blocks: [key('Name the technique, quote the words, then explain the effect on the reader. Structure shapes the reader’s experience too.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and analysis',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-eng-reading-c1', '"The words tumbled out like water from a tap." What is the effect of the simile?', ['It shows the words were slow and careful.', 'It shows the words came out in a fast, unstoppable rush.', 'It shows the speaker was silent.', 'It shows the speaker was bored.'], 1, 'Water rushing from a tap suggests words pouring out quickly and without stopping.'),
          tf('xq-sco-third-eng-reading-c2', 'Structure means the order and pattern of a text, such as how it opens and how paragraphs are arranged.', true, 'Structure is how a text is organised and built, from its opening to its paragraphs and ending.'),
          fill('xq-sco-third-eng-reading-c3', 'When a writer describes something as if it is alive and human, the technique is [[1]] (starts with p).', [['personification']], 'Personification gives human qualities to non-human things.'),
          match('xq-sco-third-eng-reading-c4', 'Match each word to its meaning.', ['Tone', 'Imagery', 'Repetition'], ['descriptive language that creates pictures in the mind', 'the writer repeating words or phrases for emphasis', 'the feeling or attitude in the writing'], [2, 0, 1], 'Tone is the feeling in the writing, imagery creates pictures in the mind, and repetition is repeating words or phrases for emphasis.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-eng-reading-b1', 'Which word is onomatopoeia?', ['buzz', 'blue', 'big', 'busy'], 0, 'Buzz imitates a real sound, which is what onomatopoeia means.'),
        tf('xq-sco-third-eng-reading-b2', 'It is good to support a point about a text with a quotation.', true, 'A quotation gives evidence for your point, just like evidence in a court.'),
      ],
    },
  },
  {
    courseId: 'scotland-third-english',
    topic: {
      id: 'sco-third-eng-writing',
      title: 'Writing and oracy',
      strand: 'Writing and oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Write accurate, well-structured texts and present ideas clearly in spoken language.',
      objectives: ['Write accurate, well-structured texts and present ideas in spoken language.'],
      lessons: [
        {
          id: 'xl-sco-third-eng-writing',
          title: 'Writing with accuracy, speaking with confidence',
          subtitle: 'Structure, punctuation and presentation',
          objective: 'Plan and proofread accurate writing, and give a clear, organised short talk.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Proofread', meaning: 'Read your work carefully to spot and fix mistakes in spelling, punctuation and grammar.' },
            { term: 'Topic sentence', meaning: 'The sentence that introduces the main idea of a paragraph.' },
            { term: 'Register', meaning: 'The style of language you use for a particular audience or situation, such as formal or informal.' },
          ],
          flashcards: [
            fc('What is proofreading?', 'Reading your work carefully to spot and fix mistakes in spelling, punctuation and grammar.'),
            fc('What is a topic sentence?', 'The sentence that introduces the main idea of a paragraph.'),
          ],
          pages: [
            pg('sco-third-eng-writing-1', 'teach', 'Accurate, well-structured writing', {
              tutorLine: 'Let us sharpen your writing and your speaking so your ideas land clearly.',
              blocks: [
                p('Good writing is **accurate** and **well structured**. Start each paragraph with a topic sentence, then add evidence or examples. Vary the length of your sentences: a short sentence can grab attention, while a longer one can explain an idea.'),
                ul(['Use a capital letter at the start of every sentence and a full stop, question mark or exclamation mark at the end.', 'Use commas to separate items in a list or to mark off extra information.', 'Apostrophes show missing letters (it’s = it is) or possession (the dog’s tail).', 'Choose a register that suits your audience: formal for a letter to a council, friendly for a school newsletter.']),
                key('Proofreading is part of writing. Read your work aloud in your head to catch mistakes.', 'Remember'),
                tip('A common mistake is confusing its and it’s. It’s always means it is. If you cannot swap in "it is", write its.', 'Tip'),
              ],
            }),
            pg('sco-third-eng-writing-2', 'example', 'Improving and presenting', {
              blocks: [
                eg('Improve this sentence: "the dog barked it was loud and ran away"', ['Add a capital letter at the start and a full stop at the end.', 'Split the run-on idea into two clear parts.', 'Result: "The dog barked. It was loud, and then it ran away."'], 'The dog barked. It was loud, and it ran away.'),
                eg('You have one minute to tell the class about a hobby.', ['Plan three points: what it is, why you enjoy it, how others could start.', 'Practise speaking clearly and looking at your audience.', 'Pause briefly after each point.'], 'A clear, organised short talk'),
                tip('In a talk, it is fine to glance at brief notes, but keep looking up to connect with your listeners.', 'Quick tip'),
              ],
            }),
            pg('sco-third-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-third-eng-writing-p1', 'Which sentence uses the apostrophe correctly?', ['The dog wagged it’s tail.', 'The dog wagged its tail.', 'The dog wagged its’ tail.', 'The dog wagged its tail’'], 1, 'Its shows possession here, so it needs no apostrophe. It’s would mean it is, which does not fit.'),
                tf('xq-sco-third-eng-writing-p2', 'A new paragraph often begins with a topic sentence.', true, 'A topic sentence introduces the main idea of the paragraph that follows.'),
                fill('xq-sco-third-eng-writing-p3', 'Reading your writing to find and fix mistakes is called [[1]].', [['proofreading']], 'Proofreading means checking your work for errors before you finish.'),
              ],
            }),
            pg('sco-third-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-eng-writing-q1', 'Which sentence has the best structure?', ['I ran.', 'I ran to the shop and I bought an apple.', 'Although it was raining, I ran to the shop.', 'I like apples.'], 2, 'Although it was raining, I ran to the shop. joins two ideas with a clear link, which gives it a more developed structure than the others.'),
                order('xq-sco-third-eng-writing-q2', 'Order the stages of writing a text.', ['Proofread and edit.', 'Plan your ideas.', 'Write the first draft.'], [1, 2, 0], 'Plan first, then write a draft, then proofread and edit.'),
                fill('xq-sco-third-eng-writing-q3', 'When a speaker’s exact words are written inside speech marks, this is a [[1]].', [['quotation', 'quote']], 'A quotation is the exact words a person says, shown inside speech marks.'),
              ],
              blocks: [key('Plan, structure your paragraphs, vary sentences, proofread, and present clearly to your audience.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing and oracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-eng-writing-c1', 'What is the best way to make a talk clear to your audience?', ['Speak very quickly and quietly.', 'Read every word from a sheet without looking up.', 'Plan key points and speak clearly with eye contact.', 'Use as many long words as possible.'], 2, 'A clear plan, a steady voice and eye contact help your audience follow your ideas.'),
          tf('xq-sco-third-eng-writing-c2', 'Varying sentence length can make writing more interesting.', true, 'Mixing short and long sentences creates rhythm and keeps the reader interested.'),
          fill('xq-sco-third-eng-writing-c3', 'The first sentence of a paragraph that gives its main idea is the [[1]] sentence.', [['topic']], 'A topic sentence tells the reader the main idea of the paragraph.'),
          multi('xq-sco-third-eng-writing-c4', 'Which of these make writing accurate? (Choose all that apply.)', ['Correct spelling', 'Clear paragraphs', 'Full stops and capital letters', 'Skipping proofreading'], [0, 1, 2], 'Correct spelling, clear paragraphs and correct punctuation all help accuracy. Proofreading is the way to check these, so skipping it does not help.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-eng-writing-b1', 'Choose the correct word: "The children did ___ homework." (there / their / they’re)', ['there', 'their', 'they’re', 'theyre'], 1, 'Their shows that the homework belongs to the children.'),
        tf('xq-sco-third-eng-writing-b2', 'Looking at your audience helps you judge whether they understand your talk.', true, 'Watching your listeners lets you adjust your pace or add detail if they look puzzled.'),
      ],
    },
  },
];
