import { course, eg, fc, fill, key, match, mcq, multi, ol, order, p, pg, quote, REVIEW_DATE, table, tf, tip, ul } from './builders';
import type { Course } from './types';

const NC_ENGLISH = 'https://www.gov.uk/government/publications/national-curriculum-in-england-english-programmes-of-study';

const LING_STORY = 'Ling the lamb lived on a green hill with her mum. One morning, Ling saw a red kite in the sky. The wind blew and the kite came down into a bush. Ling ran to the bush. She pulled the kite out with her teeth. Then she took it to the farmer. “Thank you, Ling!” said the farmer. He gave her a fresh apple.';

/** KS1 English: four short, complete topics for young readers and writers (Years 1–2). */
export const engKs1English: Course = course({
  id: 'eng-ks1-english',
  nation: 'england',
  stageId: 'eng-ks1',
  subjectId: 'english',
  title: 'KS1 English',
  subtitle: 'Key Stage 1 · Years 1–2',
  description: 'First steps in reading and writing: blend sounds to read words, understand a short story, write a super sentence, and join ideas with the right verb tense.',
  tutorId: 'lex',
  yearHint: 'Years 1–2',
  sources: [NC_ENGLISH],
  topics: [
    {
      id: 'ks1-phonics',
      title: 'Phonics and spoken language',
      strand: 'Reading — word reading',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Hear the sounds in words, blend them together and read simple words, including words with two letters that make one sound.',
      objectives: [
        'Apply phonic knowledge to decode words.',
        'Listen and respond to adults and peers; speak clearly.',
      ],
      skills: ['Sound talk', 'Blending', 'Reading digraphs'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks1e-sounds-and-letters',
          title: 'Sounds and letters: blend to read',
          subtitle: 'Say the sounds, then say the word',
          objective: 'Blend the sounds in a word together to read it, including two-letter sounds such as sh, ch and th.',
          minutes: 8,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Phoneme', meaning: 'The smallest sound in a word, like the “c” sound in cat.' },
            { term: 'Blend', meaning: 'To put the sounds in a word together to read it.' },
            { term: 'Digraph', meaning: 'Two letters that make one sound, like “sh” in ship.' },
          ],
          flashcards: [
            fc('What is blending?', 'Putting the sounds in a word together to read it.'),
            fc('What is a digraph?', 'Two letters that make one sound, like sh, ch or th.'),
            fc('Sound out “dog”.', 'd-o-g, dog.'),
          ],
          pages: [
            pg('ks1e-ph-p1', 'teach', 'Hear the sounds', {
              tutorLine: 'Hello, I’m Lex! Let’s listen to the little sounds inside words. Then we will push them together to read the whole word.',
              blocks: [
                p('Every word is made of **sounds**. When we write a sound, we use a **letter** or a group of letters.'),
                table(['Letters', 'Sound', 'Example word'], [['c', 'c', 'cat'], ['a', 'a', 'cat'], ['sh', 'sh', 'ship'], ['ch', 'ch', 'chip'], ['th', 'th', 'thin']]),
                p('To read a word, say each sound: **c - a - t**. Then say them faster and faster: **cat**. This is called **blending**.'),
                key('Say each sound, then blend it: c-a-t, cat. Sound out, then read!', 'Sound talk'),
                key('Some letters hold hands. **s** and **h** make one sound: sh.', 'Two letters, one sound'),
              ],
            }),
            pg('ks1e-ph-p2', 'example', 'Let’s blend together', {
              blocks: [
                eg('Blend the sounds: s - u - n', ['Say each sound slowly: s, u, n.', 'Say them a little faster: s-u-n.', 'Blend them into one word: sun.'], 'sun'),
                eg('Blend the sounds: sh - i - p', ['The letters “sh” make one sound: sh.', 'Add the next sounds: i, p.', 'Blend them: sh-i-p, ship.'], 'ship'),
                eg('Blend the sounds: m - a - p', ['Say each sound: m, a, p.', 'Say them faster: map.'], 'map'),
                tip('Point to each letter as you say its sound. Then slide your finger along the word as you blend.', 'Try this'),
              ],
            }),
            pg('ks1e-ph-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you have a go. Say the sounds in your head, then choose the word.',
              questions: [
                mcq('ks1e-ph-p1q', 'Which word do the sounds c - a - t make?', ['cat', 'car', 'cap', 'cot'], 0, 'Blend the sounds: c-a-t, cat.'),
                fill('ks1e-ph-p2q', 'Blend the sounds: sh - i - p makes the word [[1]].', [['ship']], 'The letters “sh” make one sound. sh-i-p, ship.'),
                mcq('ks1e-ph-p3q', 'Which two letters make ONE sound at the start of “thin”?', ['th', 'ti', 'tn', 't'], 0, 'The letters “th” make one sound, like the start of “thin”.'),
                match('ks1e-ph-p4q', 'Match each set of sounds to the word it makes.', ['c-a-t', 'd-o-g', 'sh-i-p', 'm-a-p'], ['cat', 'ship', 'dog', 'map'], [0, 2, 1, 3], 'Blend each set of sounds: c-a-t is cat, d-o-g is dog, sh-i-p is ship, m-a-p is map.'),
              ],
            }),
            pg('ks1e-ph-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks1e-ph-q1', 'Blending means saying the sounds in a word and putting them together.', true, 'Blending is putting the sounds together to read a word.'),
                mcq('ks1e-ph-q2', 'Which word do the sounds m - a - p make?', ['map', 'mop', 'mat', 'tap'], 0, 'Blend the sounds: m-a-p, map.'),
              ],
              blocks: [key('Say each sound, then blend: c-a-t, cat.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Phonics checkpoint',
        passMark: 0.7,
        minutes: 5,
        questions: [
          mcq('ks1e-ph-c1', 'Which word do the sounds b - e - d make?', ['bed', 'bad', 'bid', 'bet'], 0, 'Blend the sounds: b-e-d, bed.'),
          mcq('ks1e-ph-c2', 'Which word starts with the sound “sh”?', ['ship', 'sip', 'tip', 'chip'], 0, 'Ship starts with the letters “sh”, which make one sound.'),
          fill('ks1e-ph-c3', 'Blend the sounds: f - i - sh makes the word [[1]].', [['fish']], 'Blend the sounds: f-i-sh, fish.'),
          tf('ks1e-ph-c4', 'The letters “ch” make two separate sounds in “chip”.', false, 'The letters “ch” work together to make one sound.'),
          match('ks1e-ph-c5', 'Match the sounds to the word they make.', ['c-a-t', 'd-o-g', 's-u-n'], ['sun', 'cat', 'dog'], [1, 2, 0], 'c-a-t is cat, d-o-g is dog, s-u-n is sun.'),
        ],
      },
      booster: [
        mcq('ks1e-ph-b1', 'Which word do the sounds p - e - n make?', ['pen', 'pan', 'pin', 'pet'], 0, 'Blend the sounds: p-e-n, pen.'),
        fill('ks1e-ph-b2', 'Blend the sounds: sh - e - d makes the word [[1]].', [['shed']], 'sh-e-d, shed.'),
        mcq('ks1e-ph-b3', 'How many sounds are in the word “cat” (c - a - t)?', ['3', '2', '1', '4'], 0, 'Cat has three sounds: c, a and t.'),
      ],
    },
    {
      id: 'ks1-reading',
      title: 'Reading comprehension',
      strand: 'Reading — comprehension',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read a short story about Ling the lamb, find the answers in the text, retell what happened and talk about how a character feels.',
      objectives: [
        'Understand what is read and discuss events in simple texts.',
        'Retell familiar stories and join in with predictable phrases.',
      ],
      skills: ['Finding answers in a text', 'Retelling in order', 'Talking about feelings'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks1e-reading-clues',
          title: 'Read and understand: Ling the lamb',
          subtitle: 'Find the answer in the story',
          objective: 'Answer simple questions about a short story by finding the words in the text.',
          minutes: 8,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Understand', meaning: 'To know what the words in a story mean.' },
            { term: 'Retell', meaning: 'To say what happened in a story again, in the right order.' },
            { term: 'Character', meaning: 'A person or animal in a story.' },
          ],
          flashcards: [
            fc('What should you do first to answer a question about a story?', 'Read the question and look for key words.'),
            fc('Who is Ling?', 'A lamb who finds a red kite.'),
            fc('What did the farmer give Ling?', 'A fresh apple.'),
          ],
          pages: [
            pg('ks1e-rd-p1', 'teach', 'Read the story', {
              tutorLine: 'I’m Lex. Let’s read a little story together. Listen carefully and follow the words with your finger.',
              blocks: [
                quote(LING_STORY, 'Ling and the Kite — an original Atlas story'),
                p('Good readers think about the story as they read. Ask yourself: **Who** is in the story? **What** happens? **Where** does it happen?'),
                ul(['Who is the story about? Ling the lamb.', 'What does she find? A red kite.', 'Where does she live? On a green hill.']),
                key('Read the question first. Then look for the words that tell you the answer.', 'Be a reading detective'),
              ],
            }),
            pg('ks1e-rd-p2', 'example', 'Find the answer', {
              blocks: [
                eg('Question: Where did Ling live?', ['Look for the word “lived” in the story.', 'Read: “Ling the lamb lived on a green hill with her mum.”', 'Answer: She lived on a green hill.'], 'On a green hill.'),
                eg('Question: Why did the kite come down?', ['Look for the word “kite”.', 'Read: “The wind blew and the kite came down into a bush.”', 'Answer: The wind blew it down.'], 'The wind blew it down.'),
                eg('Question: How did the farmer feel?', ['Read what the farmer said and did: “Thank you, Ling!” He gave her a fresh apple.', 'People say thank you and give presents when they are thankful.', 'Answer: He felt thankful.'], 'Thankful.'),
                tip('Some answers are written in the story. Some answers need you to think about what the words tell you.', 'Good to know'),
              ],
            }),
            pg('ks1e-rd-p3', 'practice', 'Your turn', {
              tutorLine: 'Look back at the story to find each answer.',
              questions: [
                mcq('ks1e-rd-p1q', 'Where did Ling live?', ['On a green hill with her mum', 'In a red kite', 'On a farm with cows', 'In a big city'], 0, 'The story says: “Ling the lamb lived on a green hill with her mum.”'),
                mcq('ks1e-rd-p2q', 'What did Ling see in the sky?', ['A red kite', 'A yellow bus', 'A black cat', 'A blue bird'], 0, 'The story says: “Ling saw a red kite in the sky.”'),
                fill('ks1e-rd-p3q', 'The kite came down into a [[1]].', [['bush']], 'The story says: “the kite came down into a bush.”'),
                tf('ks1e-rd-p4q', 'Ling pulled the kite out with her teeth.', true, 'The story says: “She pulled the kite out with her teeth.”'),
              ],
            }),
            pg('ks1e-rd-p4', 'quiz', 'Check and recap', {
              questions: [
                order('ks1e-rd-q1', 'Put the story in the right order.', ['The wind blew the kite into a bush.', 'Ling saw a red kite in the sky.', 'The farmer gave Ling an apple.', 'Ling pulled the kite out.'], [1, 0, 3, 2], 'First Ling saw the kite. Then the wind blew it into a bush. Ling pulled it out. Last, the farmer gave her an apple.'),
                mcq('ks1e-rd-q2', 'How did the farmer feel? Choose the best answer.', ['Thankful, because he said thank you and gave Ling a present', 'Cross, because he shouted at Ling', 'Sad, because he cried', 'Bored, because he walked away'], 0, 'The farmer said “Thank you” and gave Ling an apple. This shows he was thankful.'),
              ],
              blocks: [key('Read the question, look for key words in the story, then answer.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Reading checkpoint',
        passMark: 0.7,
        minutes: 5,
        questions: [
          mcq('ks1e-rd-c1', 'Who is Ling?', ['A lamb', 'A farmer', 'A kite', 'A bush'], 0, 'The story says: “Ling the lamb lived on a green hill”.'),
          fill('ks1e-rd-c2', 'Ling lived on a green [[1]].', [['hill']], 'The story says: “Ling the lamb lived on a green hill with her mum.”'),
          mcq('ks1e-rd-c3', 'What did Ling do with the kite?', ['She took it out of the bush and gave it to the farmer', 'She hid it under her mum', 'She ate it', 'She flew it away'], 0, 'Ling pulled the kite out of the bush and took it to the farmer.'),
          tf('ks1e-rd-c4', 'The farmer said thank you to Ling.', true, 'The story says: “Thank you, Ling!” said the farmer.'),
          multi('ks1e-rd-c5', 'Select ALL the things that happened in the story.', ['Ling saw a red kite', 'The wind blew', 'Ling found an apple in the bush', 'Ling took the kite to the farmer'], [0, 1, 3], 'Ling saw a red kite and the wind blew. Ling took the kite to the farmer. She did not find an apple in the bush; the farmer gave her an apple.'),
        ],
      },
      booster: [
        mcq('ks1e-rd-b1', 'What kind of animal is Ling?', ['A lamb', 'A pig', 'A cat', 'A dog'], 0, 'Ling is a lamb.'),
        fill('ks1e-rd-b2', 'The kite in the story is [[1]].', [['red']], 'The story says: “Ling saw a red kite in the sky.”'),
        tf('ks1e-rd-b3', 'The story happens on a hill.', true, 'Ling lived on a green hill, where the story happens.'),
      ],
    },
    {
      id: 'ks1-writing',
      title: 'Writing: transcription and composition',
      strand: 'Writing',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Say a sentence out loud, then write it with a capital letter, finger spaces and a full stop. Spot mistakes and fix them.',
      objectives: [
        'Write sentences by saying out loud what you are going to write.',
        'Use a capital letter and full stop; spell common words correctly.',
      ],
      skills: ['Saying a sentence before writing', 'Capital letters and full stops', 'Checking and fixing writing'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks1e-writing-sentences',
          title: 'Write a super sentence',
          subtitle: 'Capital letter, finger spaces, full stop',
          objective: 'Write a simple sentence with a capital letter at the start and a full stop at the end.',
          minutes: 8,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Capital letter', meaning: 'A big letter used at the start of a sentence or a name.' },
            { term: 'Full stop', meaning: 'The dot (.) at the end of a telling sentence.' },
            { term: 'Sentence', meaning: 'Words that go together to tell a complete idea.' },
          ],
          flashcards: [
            fc('What goes at the start of a sentence?', 'A capital letter.'),
            fc('What goes at the end of a telling sentence?', 'A full stop.'),
            fc('Fix this sentence: sam can run', 'Sam can run.'),
          ],
          pages: [
            pg('ks1e-wr-p1', 'teach', 'Say it, then write it', {
              tutorLine: 'I’m Lex! Good writers say their sentence out loud first. Let’s learn how to write a super sentence.',
              blocks: [
                ol(['Say your sentence out loud.', 'Count the words on your fingers.', 'Start with a capital letter.', 'Put a finger space between each word.', 'End with a full stop.']),
                key('A sentence starts with a capital letter and ends with a full stop.', 'Super sentence rule'),
                table(['Small letter', 'Capital letter'], [['a', 'A'], ['m', 'M'], ['s', 'S'], ['t', 'T']]),
                p('We also use a capital letter for the names of people, pets and places: **Sam**, **Bouncer**, **Leeds**.'),
                tip('Say the sentence three times before you write it: “The cat sat on the mat.” Now write it word by word.', 'Try this'),
              ],
            }),
            pg('ks1e-wr-p2', 'example', 'Fix it', {
              blocks: [
                eg('Make this sentence correct: the cat sat on the mat', ['Start with a capital letter: The.', 'Put finger spaces between the words.', 'End with a full stop.', 'The cat sat on the mat.'], 'The cat sat on the mat.'),
                eg('Make this sentence correct: i like jam', ['The word “i” on its own is always a capital I.', 'Add a full stop at the end.', 'I like jam.'], 'I like jam.'),
                eg('Make this sentence correct: sam has a red hat', ['“Sam” is a name, so it needs a capital letter.', 'Add a full stop.', 'Sam has a red hat.'], 'Sam has a red hat.'),
              ],
            }),
            pg('ks1e-wr-p3', 'practice', 'Your turn', {
              tutorLine: 'Read each sentence carefully. Which one is written the right way?',
              questions: [
                mcq('ks1e-wr-p1q', 'Which sentence is written correctly?', ['The dog can run.', 'the dog can run.', 'The dog can run', 'the dog can run'], 0, '“The dog can run.” starts with a capital letter and ends with a full stop.'),
                mcq('ks1e-wr-p2q', 'Which punctuation mark goes at the end of a telling sentence?', ['A full stop (.)', 'A question mark (?)', 'A comma (,)', 'No mark'], 0, 'A telling sentence ends with a full stop.'),
                fill('ks1e-wr-p3q', 'Write the capital letter for “sam”: [[1]]', [['S']], 'The name Sam starts with a capital S.'),
                tf('ks1e-wr-p4q', 'Every sentence starts with a capital letter.', true, 'A sentence always starts with a capital letter.'),
              ],
            }),
            pg('ks1e-wr-p4', 'quiz', 'Check and recap', {
              questions: [
                order('ks1e-wr-q1', 'Put the steps in order to write a sentence.', ['End with a full stop.', 'Say your sentence out loud.', 'Write the words.', 'Start with a capital letter.'], [1, 3, 2, 0], 'Say it first. Then start with a capital letter, write the words and end with a full stop.'),
                mcq('ks1e-wr-q2', 'Which sentence is correct?', ['I can hop.', 'i can hop.', 'I can hop', 'i can hop'], 0, '“I can hop.” has a capital I and a full stop.'),
              ],
              blocks: [key('Say it. Capital letter. Finger spaces. Full stop.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Writing checkpoint',
        passMark: 0.7,
        minutes: 5,
        questions: [
          mcq('ks1e-wr-c1', 'Which sentence is correct?', ['The sun is hot.', 'the sun is hot.', 'The sun is hot', 'the sun is hot'], 0, 'It starts with a capital letter and ends with a full stop.'),
          fill('ks1e-wr-c2', 'A sentence starts with a [[1]] letter.', [['capital', 'big']], 'Every sentence starts with a capital letter.'),
          tf('ks1e-wr-c3', 'A full stop goes at the end of a telling sentence.', true, 'A telling sentence ends with a full stop.'),
          mcq('ks1e-wr-c4', 'What is wrong with “i like cats”?', ['The “i” should be a capital “I” and it needs a full stop.', 'Nothing is wrong.', 'It needs more full stops.', 'It has too many capital letters.'], 0, '“I” on its own is always a capital letter, and the sentence needs a full stop.'),
          order('ks1e-wr-c5', 'Put the words in order to make a sentence.', ['can', 'The', 'jump.', 'frog'], [1, 3, 0, 2], 'The frog can jump.'),
        ],
      },
      booster: [
        mcq('ks1e-wr-b1', 'Which sentence is correct?', ['My dog is brown.', 'my dog is brown.', 'My dog is brown', 'my dog is brown'], 0, 'It starts with a capital letter and ends with a full stop.'),
        fill('ks1e-wr-b2', 'End a telling sentence with a full [[1]].', [['stop']], 'A telling sentence ends with a full stop.'),
        tf('ks1e-wr-b3', 'Capital letters are used for the names of people.', true, 'Names of people start with a capital letter, like Sam or Mia.'),
      ],
    },
    {
      id: 'ks1-vocab',
      title: 'Vocabulary and grammar',
      strand: 'Writing — vocabulary, grammar and punctuation',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Join ideas with words such as “and” and “because”, and show whether something happens now or happened in the past.',
      objectives: [
        'Use joining words such as “and” and use the past and present tense.',
      ],
      skills: ['Joining words', 'Past and present tense', 'Choosing the best word'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks1e-joining-words',
          title: 'Joining words and verb time',
          subtitle: 'And, because, now and yesterday',
          objective: 'Join two ideas with a joining word, and choose the past or present tense to show when something happens.',
          minutes: 8,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Joining word', meaning: 'A word such as “and” or “because” that joins ideas together.' },
            { term: 'Past tense', meaning: 'Words that tell us something has already happened, like “walked”.' },
            { term: 'Present tense', meaning: 'Words that tell us something is happening now, like “walk”.' },
          ],
          flashcards: [
            fc('Which word joins “I like cats” and “I like dogs”?', 'and: I like cats and dogs.'),
            fc('How do we show something happened yesterday?', 'Use the past tense, like “played” or “walked”.'),
            fc('Give a sentence in the present tense.', 'I play in the park.'),
          ],
          pages: [
            pg('ks1e-vg-p1', 'teach', 'Join ideas and show time', {
              tutorLine: 'Hi, I’m Lex! Joining words help us put two ideas together. Verbs also tell us WHEN something happens.',
              blocks: [
                p('A **joining word** links two ideas. **And** adds an idea. **Because** tells us why. **But** shows a change. **So** tells us what happened next.'),
                table(['Joining word', 'Example'], [['and', 'I like cats and dogs.'], ['because', 'I wore my coat because it was cold.'], ['but', 'I like tea but I do not like coffee.'], ['so', 'It was raining, so I took my umbrella.']]),
                p('Verbs tell us **when** something happens. Use the **present tense** for now: “I play in the park.” Use the **past tense** for something that has already happened: “I played in the park.” For many verbs we add **-ed** to make the past tense.'),
                key('Now: I walk. Yesterday: I walked. Look for time words like “now”, “today”, “yesterday” and “last week”.', 'Past or present?'),
              ],
            }),
            pg('ks1e-vg-p2', 'example', 'Join it and sort it', {
              blocks: [
                eg('Join the ideas: I like apples. I like pears.', ['Use “and” to add an idea.', 'I like apples and pears.'], 'I like apples and pears.'),
                eg('Choose the joining word: I am wearing a coat ___ it is cold.', ['The second idea tells us WHY.', 'Use “because”.', 'I am wearing a coat because it is cold.'], 'because'),
                eg('Past or present? Ben walks to school. Yesterday he ___ to school.', ['“Yesterday” tells us it is in the past.', 'Add -ed to walk: walked.', 'Yesterday Ben walked to school.'], 'walked'),
                tip('Read the whole sentence. Ask: do the ideas go together, or does one tell us why?', 'Good to know'),
              ],
            }),
            pg('ks1e-vg-p3', 'practice', 'Your turn', {
              tutorLine: 'Choose the word that fits best.',
              questions: [
                mcq('ks1e-vg-p1q', 'Which joining word fits best? “I like tea ___ I do not like coffee.”', ['but', 'and', 'because', 'so'], 0, '“But” shows a change from liking one thing to not liking another.'),
                mcq('ks1e-vg-p2q', 'Which sentence tells about YESTERDAY?', ['I walked to the park.', 'I walk to the park.', 'I am walking to the park.', 'I will walk to the park.'], 0, '“Walked” is the past tense, so it tells us it already happened.'),
                fill('ks1e-vg-p3q', 'Join with “and”: I have a cat. I have a dog. → I have a cat [[1]] a dog.', [['and']], '“And” joins the two ideas: I have a cat and a dog.'),
                mcq('ks1e-vg-p4q', 'Choose the joining word: “I am wearing a coat ___ it is cold.”', ['because', 'and', 'but', 'or'], 0, '“Because” tells us why I am wearing a coat.'),
              ],
            }),
            pg('ks1e-vg-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks1e-vg-q1', 'Which sentence is in the past tense?', ['We played in the snow.', 'We play in the snow.', 'We are playing in the snow.', 'We will play in the snow.'], 0, '“Played” is the past tense: it has already happened.'),
                tf('ks1e-vg-q2', 'The word “and” can join two ideas together.', true, '“And” joins ideas: I like milk and cake.'),
              ],
              blocks: [key('Joining words link ideas. Past tense verbs tell us something has already happened.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Vocabulary and grammar checkpoint',
        passMark: 0.7,
        minutes: 5,
        questions: [
          fill('ks1e-vg-c1', 'Join the ideas: I like milk [[1]] I like cake.', [['and']], '“And” joins the two ideas.'),
          mcq('ks1e-vg-c2', 'Which sentence tells about something that already happened?', ['Sam jumped.', 'Sam jumps.', 'Sam is jumping.', 'Sam will jump.'], 0, '“Jumped” is the past tense.'),
          tf('ks1e-vg-c3', '“She plays” is in the past tense.', false, '“Plays” is the present tense. “She played” would be the past tense.'),
          mcq('ks1e-vg-c4', 'Which joining word tells us WHY?', ['because', 'and', 'but', 'the'], 0, '“Because” tells us why something happens.'),
          mcq('ks1e-vg-c5', 'Choose the best joining word: “It was raining, ___ I took my umbrella.”', ['so', 'and', 'but', 'because'], 0, '“So” tells us what happened next because of the rain.'),
        ],
      },
      booster: [
        mcq('ks1e-vg-b1', 'Which word joins these ideas? “I have a pen. I have a book.”', ['and', 'but', 'because', 'so'], 0, 'I have a pen and a book.'),
        fill('ks1e-vg-b2', 'Yesterday I [[1]] to school. (walk)', [['walked']], 'Add -ed to make the past tense: walked.'),
        tf('ks1e-vg-b3', '“I sing” is in the present tense.', true, '“I sing” tells us what happens now, so it is in the present tense.'),
      ],
    },
  ],
});
