import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Northern Ireland expansion file N1:
 * KS1 English (3 topics), KS1 The World Around Us (2), KS1 Art (1), KS1 PE (1),
 * and A-Level Biology, Chemistry and Physics (1 topic each).
 */
export const expN1: TopicExpansion[] = [
  {
    courseId: 'ni-ks1-english',
    topic: {
      id: 'ni-ks1-eng-talking',
      title: 'Talking and listening',
      strand: 'Oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Practise listening carefully, following instructions, asking questions and talking about stories, experiences and feelings.',
      objectives: [
        'Listen and respond to stories, instructions and others in the class.',
        'Talk about experiences, thoughts and feelings.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks1-eng-talking',
          title: 'Talking and listening together',
          subtitle: 'Good listeners and clear speakers',
          objective: 'Listen carefully, follow instructions, ask questions and talk about your experiences, thoughts and feelings.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Listen', meaning: 'Give your full attention to sounds and words so you understand them.' },
            { term: 'Instruction', meaning: 'Words that tell you what to do.' },
            { term: 'Feeling', meaning: 'How you feel inside, such as happy, sad, worried or excited.' },
          ],
          flashcards: [
            fc('What should you do while someone is speaking to you?', 'Stop talking, look at the speaker and think about their words.'),
            fc('What can you do if you do not understand an instruction?', 'Ask the speaker a question to check what they mean.'),
          ],
          pages: [
            pg('ni-ks1-eng-talking-1', 'teach', 'How to be a good listener', {
              tutorLine: 'Hello! I am Lex. Let us learn how to listen well and speak clearly.',
              blocks: [
                p('**Listening** means giving your full attention to someone. You stop talking, look at the speaker, and think about what their words mean.'),
                ul(['Listen to the whole instruction before you start.', 'Take turns so everyone gets a chance to speak.', 'Ask a question if you do not understand.', 'Speak clearly so others can hear you.']),
                key('A good listener stops talking, looks at the speaker and thinks about the words.', 'Remember'),
                tip('If you are not sure what to do, ask a question. Asking is a smart thing to do.', 'Tip'),
              ],
            }),
            pg('ni-ks1-eng-talking-2', 'example', 'Following and talking', {
              blocks: [
                eg('Your teacher says: “Put your book on the desk and stand by the door.” What do you do first?', ['Listen to all the words before moving.', 'The first job is to put your book on the desk.', 'Then stand by the door.', 'Doing the steps in order shows you listened carefully.'], 'Put your book on the desk first.'),
                eg('A friend asks: “What did you do at the weekend?” How can you answer?', ['Think about your weekend.', 'Choose one thing you did.', 'Say it in a clear sentence: “I went to the park with my dad.”'], 'I went to the park with my dad.'),
                tip('Thinking for a moment before you speak helps you choose your words.', 'Quick tip'),
              ],
            }),
            pg('ni-ks1-eng-talking-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks1-eng-talking-p1', 'Which is the best way to show you are listening?', ['Look at the speaker and think about their words', 'Look out of the window', 'Talk at the same time', 'Cover your ears'], 0, 'A good listener looks at the speaker and thinks about what they are saying.'),
                tf('xq-ni-ks1-eng-talking-p2', 'A good listener asks a question when they do not understand.', true, 'Asking a question helps you understand and shows you were listening.'),
                fill('xq-ni-ks1-eng-talking-p3', 'When you listen, you stop talking and look at the [[1]].', [['speaker', 'person talking', 'person']], 'You look at the person who is speaking so you can listen carefully.'),
              ],
            }),
            pg('ni-ks1-eng-talking-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks1-eng-talking-q1', 'Your friend says: “I am sad because I lost my book.” What is the best reply?', ['That is not my problem.', 'I am sorry you feel sad. Shall we look for it together?', 'I do not care.', 'You should not be sad.'], 1, 'The kind reply shows you listened and care about your friend’s feelings.'),
                match('xq-ni-ks1-eng-talking-q2', 'Match each skill to how it helps.', ['Listening carefully', 'Taking turns', 'Using a clear voice'], ['Everyone gets a chance to speak', 'You hear the whole instruction', 'People can understand you'], [1, 0, 2], 'Listening carefully helps you hear the whole instruction, taking turns gives everyone a chance, and a clear voice helps people understand you.'),
                fill('xq-ni-ks1-eng-talking-q3', 'If you do not understand an instruction, ask a [[1]].', [['question']], 'Asking a question helps you check what the instruction means.'),
              ],
              blocks: [key('Listen carefully, take turns, ask questions and talk about how you feel.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking and listening',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks1-eng-talking-c1', 'What should you do first when someone gives you an instruction?', ['Start doing something straight away', 'Listen to all the words', 'Walk away', 'Ask a friend to do it'], 1, 'You listen to all the words first so you know exactly what to do.'),
          tf('xq-ni-ks1-eng-talking-c2', 'Talking about your feelings can help other people understand you.', true, 'When you say how you feel, others know how to help and support you.'),
          order('xq-ni-ks1-eng-talking-c3', 'Put the steps in order for answering a question.', ['Think about your answer', 'Listen to the question', 'Say your answer clearly'], [1, 0, 2], 'First listen to the question, then think about your answer, then say it clearly.'),
          fill('xq-ni-ks1-eng-talking-c4', 'While someone is speaking, it is polite not to [[1]].', [['interrupt', 'shout']], 'Interrupting means speaking before the other person has finished. It is polite to wait.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks1-eng-talking-b1', 'Which sentence tells how someone feels?', ['I feel happy today.', 'The table is brown.', 'It is Tuesday.', 'I have a red coat.'], 0, '“Happy” is a feeling. The other sentences tell facts about things.'),
        tf('xq-ni-ks1-eng-talking-b2', 'Listening means saying your own story while someone else is talking.', false, 'Listening means stopping and paying attention to the other person, not talking over them.'),
      ],
    },
  },
  {
    courseId: 'ni-ks1-english',
    topic: {
      id: 'ni-ks1-eng-reading',
      title: 'Reading',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use sounds and clues to read unfamiliar words, and retell what happens in a simple story.',
      objectives: [
        'Read simple texts and understand what has been read.',
        'Use phonics and context to read unfamiliar words.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks1-eng-reading',
          title: 'Reading with sounds and clues',
          subtitle: 'Sound it out and check the meaning',
          objective: 'Use phonics and context to read unfamiliar words, and retell the main events of a short text.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sound', meaning: 'The sound a letter or group of letters makes, such as “m” or “sh”.' },
            { term: 'Blend', meaning: 'Join sounds together smoothly to read a word, such as s–u–n → sun.' },
            { term: 'Retell', meaning: 'Say what happened in a story again in your own words.' },
          ],
          flashcards: [
            fc('Sound out and blend: c–a–t. What word do you get?', 'cat'),
            fc('Why do we read the whole sentence again after reading a new word?', 'To check that the word makes sense in the sentence.'),
          ],
          pages: [
            pg('ni-ks1-eng-reading-1', 'teach', 'Sound it out', {
              tutorLine: 'I am Lex. When a word looks hard, sound it out and blend it together.',
              blocks: [
                p('When you meet a new word, break it into sounds and blend them together: **c–a–t** → **cat**. This is called **phonics**.'),
                ul(['Point to each letter as you say its sound.', 'Blend the sounds smoothly, without stopping between them.', 'Read the whole sentence again to check the word makes sense.']),
                table(['Sounds', 'Blend them', 'Word'], [['d–o–g', 'dogg', 'dog'], ['f–i–sh', 'fish', 'fish'], ['n–igh–t', 'night', 'night']]),
                key('Phonics helps you sound out a word. Context means the words around it; use context to check the word makes sense.', 'Remember'),
              ],
            }),
            pg('ni-ks1-eng-reading-2', 'example', 'Sounding out and checking', {
              blocks: [
                eg('Read the word: map.', ['Say each sound: m, a, p.', 'Blend them: mmm–a–p → map.', 'Check: a map shows places, so this is a real word.'], 'map'),
                eg('Which word fits? “The fish can ___ in the water.”', ['Read the sentence to yourself.', 'Fish move in water by swimming.', 'Sound out the word swim: sw–i–m.', '“The fish can swim in the water” makes sense.'], 'swim'),
                tip('If a word does not make sense, read the sentence again and think about what word would fit.', 'Quick tip'),
              ],
            }),
            pg('ni-ks1-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks1-eng-reading-p1', 'Which word rhymes with “cat”?', ['dog', 'hat', 'cup', 'pen'], 1, '“Hat” ends with the same “at” sound as “cat”, so they rhyme.'),
                tf('xq-ni-ks1-eng-reading-p2', 'Blending sounds helps you read new words.', true, 'Blending means joining the sounds together to say the word.'),
                fill('xq-ni-ks1-eng-reading-p3', 'Blend the sounds: c–a–t makes [[1]].', [['cat']], 'Join the sounds c, a and t together to make the word cat.'),
              ],
            }),
            pg('ni-ks1-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks1-eng-reading-q1', 'A story says: “Tom fed the hen.” Who did Tom feed?', ['The dog', 'The hen', 'The cow', 'The cat'], 1, 'The sentence tells you that Tom fed the hen.'),
                match('xq-ni-ks1-eng-reading-q2', 'Match each letter to an ending that makes a real word.', ['c', 's', 'm'], ['un', 'ap', 'at'], [2, 0, 1], 'c + at = cat, s + un = sun and m + ap = map.'),
                fill('xq-ni-ks1-eng-reading-q3', 'The opposite of “big” is [[1]].', [['small', 'little']], 'Small means not big, so it is the opposite of big.'),
              ],
              blocks: [key('Sound out new words, blend the sounds, and check the sentence makes sense.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks1-eng-reading-c1', 'Read: “The pig is in the mud.” Where is the pig?', ['In the mud', 'On the bed', 'In the tree', 'In the car'], 0, 'The sentence says the pig is in the mud.'),
          tf('xq-ni-ks1-eng-reading-c2', 'You can use phonics to sound out a new word.', true, 'Phonics means saying the sounds of the letters and blending them.'),
          fill('xq-ni-ks1-eng-reading-c3', 'Read this word: b–o–x. The word is [[1]].', [['box']], 'Blend b, o and x to read the word box.'),
          order('xq-ni-ks1-eng-reading-c4', 'Put the parts of a story in the order they usually come.', ['The middle', 'The ending', 'The beginning'], [2, 0, 1], 'A story usually has a beginning first, then a middle, then an ending.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks1-eng-reading-b1', 'Which word starts with the sound “sh”?', ['sun', 'ship', 'tap', 'map'], 1, '“Ship” begins with the letters “sh”, which make the sound “sh”.'),
        fill('xq-ni-ks1-eng-reading-b2', 'Read the word: j–a–m. The word is [[1]].', [['jam']], 'Blend j, a and m to read jam.'),
      ],
    },
  },
  {
    courseId: 'ni-ks1-english',
    topic: {
      id: 'ni-ks1-eng-writing',
      title: 'Writing',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Write clear simple sentences using capital letters, full stops and finger spaces.',
      objectives: ['Write simple sentences and short texts to communicate ideas.'],
      lessons: [
        {
          id: 'xl-ni-ks1-eng-writing',
          title: 'Writing simple sentences',
          subtitle: 'Capital letters, full stops and spaces',
          objective: 'Write a simple sentence that starts with a capital letter, ends with a full stop and uses finger spaces between words.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sentence', meaning: 'A group of words that makes a complete idea.' },
            { term: 'Capital letter', meaning: 'A big letter, like A or T, that starts a sentence or a name.' },
            { term: 'Full stop', meaning: 'The dot (.) you put at the end of a statement sentence.' },
          ],
          flashcards: [
            fc('What goes at the start of every sentence?', 'A capital letter.'),
            fc('What goes at the end of a statement sentence?', 'A full stop (.).'),
          ],
          pages: [
            pg('ni-ks1-eng-writing-1', 'teach', 'Making a sentence', {
              tutorLine: 'I am Lex. A clear sentence has a capital letter, finger spaces and a full stop.',
              blocks: [
                p('A **sentence** is a group of words that makes a complete idea. A sentence starts with a **capital letter** and ends with a **full stop** (.) or a question mark (?).'),
                ul(['Start with a capital letter: **T**he cat is big.', 'Put a finger space between each word.', 'End with a full stop: The cat is big**.**', 'Use a question mark (?) at the end of a question.']),
                table(['Needs fixing', 'Written correctly'], [['i can run', 'I can run.'], ['the cat is big', 'The cat is big.'], ['we play outside', 'We play outside.']]),
                key('Every sentence needs a capital letter at the start, finger spaces between words, and a full stop or question mark at the end.', 'Remember'),
                tip('Say your sentence aloud before you write it. That helps you remember all the words.', 'Tip'),
              ],
            }),
            pg('ni-ks1-eng-writing-2', 'example', 'Writing a clear sentence', {
              blocks: [
                eg('Write a sentence about a cat.', ['Think about what the cat is doing.', 'Say it aloud: “The cat is sleeping.”', 'Start with a capital letter: The…', 'End with a full stop: …sleeping.'], 'The cat is sleeping.'),
                eg('Fix this sentence: “we went to the park”', ['The first word needs a capital letter: We.', 'Put finger spaces between the words.', 'Put a full stop at the end.'], 'We went to the park.'),
                tip('Check your sentence: capital letter, finger spaces, full stop.', 'Quick tip'),
              ],
            }),
            pg('ni-ks1-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks1-eng-writing-p1', 'Which sentence is written correctly?', ['the boy sat down!', 'The boy sat down.', 'the boy sat down?', 'The boy sat down'], 1, '“The boy sat down.” starts with a capital letter, uses finger spaces between words and ends with a full stop.'),
                tf('xq-ni-ks1-eng-writing-p2', 'A sentence starts with a capital letter.', true, 'Every sentence begins with a capital letter.'),
                fill('xq-ni-ks1-eng-writing-p3', 'A statement sentence ends with a full [[1]].', [['stop']], 'A full stop goes at the end of a statement sentence.'),
              ],
            }),
            pg('ni-ks1-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks1-eng-writing-q1', 'Which sentence asks a question?', ['I like toast.', 'Do you like toast?', 'Toast is nice.', 'I eat toast.'], 1, '“Do you like toast?” asks something and ends with a question mark.'),
                match('xq-ni-ks1-eng-writing-q2', 'Match each part to its job.', ['Capital letter', 'Full stop', 'Finger space'], ['Goes at the end', 'Goes at the start', 'Goes between words'], [1, 0, 2], 'A capital letter goes at the start, a full stop goes at the end, and a finger space goes between words.'),
                fill('xq-ni-ks1-eng-writing-q3', 'The sentence “the dog runs” should start with a capital [[1]].', [['letter']], 'A sentence begins with a capital letter, so it becomes “The dog runs.”'),
              ],
              blocks: [key('Write sentences with a capital letter, spaces between words and a full stop at the end.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks1-eng-writing-c1', 'Which sentence is written correctly?', ['i has a pen.', 'I have a pen.', 'I have a pen', 'i have the pen?'], 1, '“I have a pen.” starts with a capital letter and ends with a full stop. The other options have a missing capital letter, a missing full stop or a wrong word.'),
          tf('xq-ni-ks1-eng-writing-c2', 'Finger spaces go between the words in a sentence.', true, 'Finger spaces separate the words so the sentence is easy to read.'),
          fill('xq-ni-ks1-eng-writing-c3', 'A question sentence ends with a question [[1]].', [['mark']], 'A question ends with a question mark (?).'),
          order('xq-ni-ks1-eng-writing-c4', 'Put the words in order to make a sentence.', ['park.', 'We', 'the', 'went', 'to'], [1, 3, 4, 2, 0], 'The sentence is: We went to the park.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks1-eng-writing-b1', 'What is missing from this sentence? “the sun is hot”', ['A capital letter and a full stop', 'A question mark', 'A comma', 'Finger spaces'], 0, 'The sentence needs a capital T at the start and a full stop at the end: “The sun is hot.”'),
        tf('xq-ni-ks1-eng-writing-b2', 'We write words in a sentence from left to right.', true, 'English sentences are written from left to right.'),
      ],
    },
  },
  {
    courseId: 'ni-ks1-world-around-us',
    topic: {
      id: 'ni-ks1-wau-interdependence',
      title: 'Interdependence and place',
      strand: 'Interdependence; Place',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn what living things need, and explore the features of your local area and how people use it.',
      objectives: [
        'Explore living things, their needs and the place where you live.',
        'Identify features of the local area and how people use it.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks1-wau-interdependence',
          title: 'Living things and where we live',
          subtitle: 'Needs, places and people',
          objective: 'Name what living things need to stay alive and describe the main features of your local area and how people use them.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Living thing', meaning: 'Something that is alive, grows and needs food, water and air, such as a plant, an animal or a person.' },
            { term: 'Need', meaning: 'Something a living thing must have to stay alive.' },
            { term: 'Local area', meaning: 'The place around where you live.' },
          ],
          flashcards: [
            fc('Name three things a plant needs to grow.', 'Light, water and air (also soil).'),
            fc('Name two places in a local area and what people do there.', 'For example: a park for play, a shop for buying things.'),
          ],
          pages: [
            pg('ni-ks1-wau-interdependence-1', 'teach', 'Living things and our local area', {
              tutorLine: 'I am Terra. Let us find out what living things need and look around the place where we live.',
              blocks: [
                p('All **living things** need certain things to stay alive. Plants, animals and people are all living things because they grow.'),
                ul(['Plants need light, water, air and soil.', 'Animals need food, water, air and a safe place to live.', 'People need food, water, air, a home, and love and care.']),
                p('Our **local area** is the place around where you live. It has houses, roads, shops, parks and schools. People use these places in different ways: roads for travel, parks for play, shops for buying things and schools for learning.'),
                key('Living things grow and need food, water, air and shelter. A local area has places that people use every day.', 'Remember'),
                tip('On a walk with an adult, name what you see: houses, trees, roads, a park or a shop.', 'Try it'),
              ],
            }),
            pg('ni-ks1-wau-interdependence-2', 'example', 'Needs and places', {
              blocks: [
                eg('What does a plant need to grow well?', ['Plants make their own food using light.', 'They need water and air too.', 'Their roots hold them in soil.'], 'Light, water, air and soil.'),
                eg('Why do people build houses in a local area?', ['A house keeps people dry and warm.', 'It is a safe place to sleep, eat and live with family.'], 'Houses give people a safe, warm place to live.'),
                tip('Think about your own walk to school. What places do you pass?', 'Quick tip'),
              ],
            }),
            pg('ni-ks1-wau-interdependence-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks1-wau-interdependence-p1', 'Which of these is a living thing?', ['A rock', 'A tree', 'A car', 'A cup'], 1, 'A tree is alive: it grows and needs light, water and air. A rock, a car and a cup are not alive.'),
                tf('xq-ni-ks1-wau-interdependence-p2', 'A plant needs water to grow.', true, 'Plants need water, along with light and air, to grow well.'),
                fill('xq-ni-ks1-wau-interdependence-p3', 'A place where children go to learn is called a [[1]].', [['school']], 'Children go to school to learn and play with others.'),
              ],
            }),
            pg('ni-ks1-wau-interdependence-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks1-wau-interdependence-q1', 'Which of these is a need for animals?', ['Water', 'A television', 'A bicycle', 'A kite'], 0, 'Animals must have water to stay alive. Television, a bicycle and a kite are not needs.'),
                match('xq-ni-ks1-wau-interdependence-q2', 'Match each place to what people do there.', ['Park', 'Shop', 'School'], ['Learn', 'Play', 'Buy things'], [1, 2, 0], 'People play in a park, buy things in a shop and learn at school.'),
                order('xq-ni-ks1-wau-interdependence-q3', 'Put these from smallest to largest.', ['A house', 'A town', 'A room', 'A country'], [2, 0, 1, 3], 'A room is smaller than a house, a house is smaller than a town, and a town is smaller than a country.'),
              ],
              blocks: [key('Living things need food, water, air and shelter. A local area has places where people live, learn, shop and play.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Interdependence and place',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks1-wau-interdependence-c1', 'What do all living things need?', ['Air and water', 'A television', 'Toys', 'A car'], 0, 'Every living thing needs air and water to stay alive.'),
          tf('xq-ni-ks1-wau-interdependence-c2', 'A plant is a living thing because it grows.', true, 'Plants grow and need light, water and air, so they are living things.'),
          fill('xq-ni-ks1-wau-interdependence-c3', 'A place in a town where people can play and run is a [[1]].', [['park']], 'A park is an open place with grass and trees where people play and relax.'),
          match('xq-ni-ks1-wau-interdependence-c4', 'Match each living thing to what it needs.', ['Fish', 'Plant', 'Puppy'], ['Water and light', 'Water to swim in', 'Food, water and a warm bed'], [1, 0, 2], 'A fish needs water to swim in, a plant needs water and light, and a puppy needs food, water and a warm bed.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks1-wau-interdependence-b1', 'Which of these is in a local area?', ['A park', 'The Moon', 'Another planet', 'A star'], 0, 'A park is a place on Earth near where people live. The Moon, planets and stars are far away in space.'),
        tf('xq-ni-ks1-wau-interdependence-b2', 'People use roads to travel from place to place.', true, 'Roads carry people and vehicles to different places.'),
      ],
    },
  },
  {
    courseId: 'ni-ks1-world-around-us',
    topic: {
      id: 'ni-ks1-wau-movement',
      title: 'Movement, energy and change',
      strand: 'Movement and energy; Change over time',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore pushes and pulls, everyday materials, weather and the seasons, and talk about how things change over time.',
      objectives: [
        'Explore forces, materials, weather and seasonal changes.',
        'Talk about how things change over time.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks1-wau-movement',
          title: 'Pushes, pulls and the seasons',
          subtitle: 'Forces, materials and change',
          objective: 'Describe pushes and pulls, name everyday materials, and talk about weather and how things change over time.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Force', meaning: 'A push or a pull that can move something.' },
            { term: 'Material', meaning: 'What something is made of, such as wood, metal or plastic.' },
            { term: 'Season', meaning: 'One of the four parts of the year: spring, summer, autumn and winter.' },
          ],
          flashcards: [
            fc('What is a force?', 'A push or a pull.'),
            fc('Name the four seasons in order.', 'Spring, summer, autumn and winter.'),
          ],
          pages: [
            pg('ni-ks1-wau-movement-1', 'teach', 'Pushes, pulls and the seasons', {
              tutorLine: 'I am Terra. Let us find out how things move, what they are made of, and how the seasons change.',
              blocks: [
                p('A **force** is a push or a pull. When you push a door, you move it away from you. When you pull a wagon, you move it towards you.'),
                ul(['**Push:** close a drawer, kick a ball, press a button.', '**Pull:** open a door, drag a bag, pull a rope.', 'Forces can make things start to move, stop, speed up or slow down.']),
                table(['Material', 'Where you see it'], [['Wood', 'Tables, doors, pencils'], ['Metal', 'Spoons, cars, keys'], ['Plastic', 'Bottles, toys, rulers'], ['Glass', 'Windows, drinking glasses']]),
                p('**Weather** changes from day to day: sunny, rainy, windy or snowy. The year has four **seasons**: spring, summer, autumn and winter. In spring plants grow, in summer it is warmer, in autumn leaves fall, and in winter it can be cold and snowy.'),
                key('A push or a pull is a force. Things are made of materials. Weather and seasons show how the world changes.', 'Remember'),
              ],
            }),
            pg('ni-ks1-wau-movement-2', 'example', 'Forces and changes', {
              blocks: [
                eg('How do you move a swing?', ['To start the swing moving, you push it away from you.', 'To stop it, you can hold it or pull it back.', 'A push and a pull are both forces.'], 'Push it to start; hold it to stop.'),
                eg('How does a tree change through the seasons?', ['In spring, new green leaves grow.', 'In summer, the leaves are full and green.', 'In autumn, the leaves turn colour and fall.', 'In winter, the branches are bare.'], 'Leaves grow, turn and fall.'),
                tip('Ask yourself: am I pushing or pulling? Naming the force helps you understand how things move.', 'Quick tip'),
              ],
            }),
            pg('ni-ks1-wau-movement-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks1-wau-movement-p1', 'Which of these is a push?', ['Moving a drawer away from you to close it', 'Dragging a bag behind you', 'Pulling a rope', 'Picking up a cup'], 0, 'Moving a drawer away from you to close it is a push. Dragging and pulling are pulls.'),
                tf('xq-ni-ks1-wau-movement-p2', 'A wooden table is made of wood.', true, 'Wood is the material the table is made from.'),
                fill('xq-ni-ks1-wau-movement-p3', 'Rain, sun, wind and snow are different kinds of [[1]].', [['weather']], 'Weather is what the air and sky are like each day: sunny, rainy, windy or snowy.'),
              ],
            }),
            pg('ni-ks1-wau-movement-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks1-wau-movement-q1', 'Which season comes after winter?', ['Autumn', 'Summer', 'Spring', 'Winter'], 2, 'The seasons go spring, summer, autumn, winter, and then spring again.'),
                match('xq-ni-ks1-wau-movement-q2', 'Match each object to its material.', ['Spoon', 'Window', 'Pencil'], ['Glass', 'Wood', 'Metal'], [2, 0, 1], 'A spoon is metal, a window is glass and a pencil is wood.'),
                order('xq-ni-ks1-wau-movement-q3', 'Put the seasons in order, starting with spring.', ['Autumn', 'Winter', 'Spring', 'Summer'], [2, 3, 0, 1], 'The seasons in order are spring, summer, autumn and winter.'),
              ],
              blocks: [key('Pushes and pulls are forces. Things are made of materials. The seasons bring changes in weather and in plants.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Movement, energy and change',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks1-wau-movement-c1', 'A pull moves something in which direction?', ['Towards you', 'Away from you', 'Only upwards', 'Only downwards'], 0, 'A pull brings something towards you. A push moves it away from you.'),
          tf('xq-ni-ks1-wau-movement-c2', 'Metal is a material.', true, 'Metal is a material used to make spoons, keys and cars.'),
          fill('xq-ni-ks1-wau-movement-c3', 'The season when leaves often fall from the trees is [[1]].', [['autumn', 'fall']], 'Leaves often change colour and fall in autumn.'),
          match('xq-ni-ks1-wau-movement-c4', 'Match each word to its meaning.', ['Push', 'Pull', 'Force'], ['A push or a pull', 'Moves something away from you', 'Moves something towards you'], [1, 2, 0], 'A push moves something away, a pull moves something towards you, and a force is a push or a pull.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks1-wau-movement-b1', 'Which weather is common in winter in many places?', ['Snow and cold', 'Always hot', 'Always sunny', 'No weather at all'], 0, 'In winter it is often cold, and snow can fall when it is cold enough.'),
        tf('xq-ni-ks1-wau-movement-b2', 'Pushing a door closes it.', true, 'A push moves the door away from you, which closes it.'),
      ],
    },
  },
  {
    courseId: 'ni-ks1-art',
    topic: {
      id: 'ni-ks1-art-making',
      title: 'Creating and responding',
      strand: 'Art and design',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore drawing, colour, painting and craft, and talk about artworks and objects you see.',
      objectives: [
        'Explore and use a range of materials and techniques to make artworks.',
        'Look at and respond to artworks and objects.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks1-art-making',
          title: 'Making and looking at art',
          subtitle: 'Drawing, colour, craft and sharing',
          objective: 'Use drawing, colour and craft materials to make artwork, and describe what you see and like in artworks.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Drawing', meaning: 'Making pictures and lines with a pencil, crayon or chalk.' },
            { term: 'Colour', meaning: 'What we see when light bounces off an object, such as red, blue or yellow.' },
            { term: 'Craft', meaning: 'Making things by cutting, sticking, folding or modelling.' },
          ],
          flashcards: [
            fc('Which two colours make green when mixed?', 'Blue and yellow.'),
            fc('Which materials are good for making a 3D model?', 'Clay, card, boxes and modelling material.'),
          ],
          pages: [
            pg('ni-ks1-art-making-1', 'teach', 'Making and looking', {
              tutorLine: 'I am Pixel. Let us make art with different materials and learn how to talk about what we see.',
              blocks: [
                p('Art is a way to share ideas and feelings using materials. You can **draw** with pencils, crayons or chalk, **paint** with brushes, and make **craft** with paper, card, clay or fabric.'),
                ul(['Lines can be straight, curved or wiggly.', 'Warm colours are red, orange and yellow. Cool colours are blue, green and purple.', 'Textures can feel rough or smooth.'],),
                table(['Material', 'What it is good for'], [['Pencil', 'Lines and drawing'], ['Paint', 'Covering large areas with colour'], ['Clay', 'Making 3D models'], ['Paper and card', 'Cutting, folding and collage']]),
                p('When you look at art, say what you see and how it makes you feel. You can like different things from someone else — there is no single right answer.'),
                key('Artists use materials and techniques to make pictures, models and patterns. When we respond to art, we describe what we see and what we think.', 'Remember'),
              ],
            }),
            pg('ni-ks1-art-making-2', 'example', 'Two art ideas', {
              blocks: [
                eg('How would you make a picture of the sea?', ['Draw the waves with blue crayon.', 'Paint the sky in light blue.', 'Add a sun with orange paint.', 'Stick torn yellow paper on the bottom for sand.'], 'Blue waves, a sky, an orange sun and yellow sand.'),
                eg('What can you say about a painting of a red boat?', ['What do you see? A boat.', 'What colour is it? Red.', 'How does it make you feel? Happy or calm.'], 'I see a red boat on blue water. It looks calm.'),
                tip('Try mixing two colours to make a new one. Blue and yellow make green.', 'Quick tip'),
              ],
            }),
            pg('ni-ks1-art-making-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks1-art-making-p1', 'Which tool is best for drawing lines?', ['Pencil', 'Water in a cup', 'Glue', 'A sponge'], 0, 'A pencil makes clear lines on paper.'),
                tf('xq-ni-ks1-art-making-p2', 'Clay is good for making 3D models.', true, 'You can shape and mould clay into models that stand up.'),
                fill('xq-ni-ks1-art-making-p3', 'Blue and yellow paint mixed together make [[1]].', [['green']], 'Mixing blue and yellow paint makes green.'),
              ],
            }),
            pg('ni-ks1-art-making-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks1-art-making-q1', 'Which colour is a warm colour?', ['Blue', 'Green', 'Red', 'Purple'], 2, 'Red is a warm colour along with orange and yellow.'),
                match('xq-ni-ks1-art-making-q2', 'Match each material to what it is good for.', ['Crayons', 'Clay', 'Scissors'], ['Making a 3D model', 'Cutting paper', 'Adding colour quickly'], [2, 0, 1], 'Crayons add colour, clay makes 3D models and scissors cut paper.'),
                fill('xq-ni-ks1-art-making-q3', 'Art made by cutting and sticking pieces of paper is called [[1]].', [['collage']], 'A collage is a picture made by sticking pieces of paper or fabric onto a surface.'),
              ],
              blocks: [key('Use different materials to make art, and describe what you see and how it makes you feel.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating and responding',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks1-art-making-c1', 'Which of these is a painting tool?', ['Brush', 'Ruler', 'Spoon', 'Fork'], 0, 'A brush is used to put paint onto paper.'),
          tf('xq-ni-ks1-art-making-c2', 'Everyone must like the same art.', false, 'People can like different art. There is no single right answer about what is good.'),
          fill('xq-ni-ks1-art-making-c3', 'The colours red, orange and yellow are called warm [[1]].', [['colours', 'colors']], 'Red, orange and yellow are known as warm colours.'),
          match('xq-ni-ks1-art-making-c4', 'Match each art word to what it means.', ['Drawing', 'Painting', 'Sculpture'], ['A 3D artwork made from clay or other materials', 'Making lines with pencils or crayons', 'Using a brush and wet colour'], [1, 2, 0], 'Drawing makes lines, painting uses wet colour and a sculpture is a 3D artwork.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks1-art-making-b1', 'Which group are cool colours?', ['Red, orange and yellow', 'Blue, green and purple', 'Only brown', 'Only black'], 1, 'Blue, green and purple are cool colours.'),
        tf('xq-ni-ks1-art-making-b2', 'You can use paper and card to make a collage.', true, 'Cutting and sticking paper and card is a common way to make a collage.'),
      ],
    },
  },
  {
    courseId: 'ni-ks1-pe',
    topic: {
      id: 'ni-ks1-pe-move',
      title: 'Movement and games',
      strand: 'Physical development',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Practise running, jumping, throwing and balancing through games and dance, and learn how exercise keeps us healthy.',
      objectives: [
        'Develop fundamental movement skills through play, games and dance.',
        'Explore how physical activity keeps us healthy.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks1-pe-move',
          title: 'Moving, playing and staying healthy',
          subtitle: 'Run, jump, throw and balance',
          objective: 'Use running, jumping, throwing and balancing skills in games and dance, and explain how exercise keeps you healthy.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Balance', meaning: 'Keeping your body steady without falling over.' },
            { term: 'Exercise', meaning: 'Moving your body to make it stronger and healthier.' },
            { term: 'Warm up', meaning: 'Gentle movement and stretches to get your body ready for exercise.' },
          ],
          flashcards: [
            fc('What should you do before you run or play a game?', 'Warm up with gentle movement and stretches.'),
            fc('How should you land after a jump?', 'Softly on both feet with your knees bent.'),
          ],
          pages: [
            pg('ni-ks1-pe-move-1', 'teach', 'Moving well and staying healthy', {
              tutorLine: 'I am Dash. Let us move our bodies, play games and find out how exercise helps us.',
              blocks: [
                p('**Exercise** means moving your body so your heart beats faster. It helps your heart, bones and muscles grow strong. It can also make you feel happy.'),
                ul(['**Running:** move your arms and legs and look ahead.', '**Jumping:** bend your knees, push off and land softly on both feet.', '**Throwing:** stand side-on, arm back, step forward and throw.', '**Balancing:** stretch your arms out and keep your body still.']),
                table(['Activity', 'Skill it uses'], [['Running games', 'Speed and dodging'], ['Dancing', 'Rhythm and balance'], ['Throwing beanbags', 'Aiming and coordination'], ['Stretching', 'Flexibility']]),
                key('Exercise makes your heart, muscles and bones stronger and helps you feel good. Always warm up before exercise.', 'Remember'),
                tip('Before you run or play, **warm up** with walking and gentle stretches to get your body ready.', 'Tip'),
              ],
            }),
            pg('ni-ks1-pe-move-2', 'example', 'Moving safely', {
              blocks: [
                eg('How do you land safely after a jump?', ['Bend your knees before you jump.', 'Push off with both feet.', 'Land softly on both feet with your knees bent.', 'Hold your arms out to help your balance.'], 'Land softly on both feet with bent knees.'),
                eg('How does playing football keep you healthy?', ['You run and turn, which exercises your heart and legs.', 'You practise balance and coordination.', 'You play with others, which is fun and lifts your mood.'], 'It strengthens your heart and legs and is fun.'),
                tip('Always keep your head up and look where you are going when you run.', 'Quick tip'),
              ],
            }),
            pg('ni-ks1-pe-move-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks1-pe-move-p1', 'What should you do before you exercise?', ['Warm up', 'Go to sleep', 'Sit still for an hour', 'Eat a big meal'], 0, 'Warming up gets your muscles and heart ready for exercise.'),
                tf('xq-ni-ks1-pe-move-p2', 'Exercise makes your muscles stronger.', true, 'Moving and using your muscles helps them grow stronger.'),
                fill('xq-ni-ks1-pe-move-p3', 'Keeping your body steady without falling over is called [[1]].', [['balance', 'balancing']], 'Balance means staying steady and upright without falling.'),
              ],
            }),
            pg('ni-ks1-pe-move-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks1-pe-move-q1', 'Which activity makes your heart beat faster?', ['Running', 'Sitting on a chair', 'Watching television', 'Sleeping'], 0, 'Running uses lots of energy, so your heart beats faster to send blood to your muscles.'),
                match('xq-ni-ks1-pe-move-q2', 'Match each activity to the skill it uses.', ['Dancing', 'Throwing a beanbag', 'Running in a game'], ['Aiming and coordination', 'Rhythm and balance', 'Speed and dodging'], [1, 0, 2], 'Dancing uses rhythm and balance, throwing uses aiming, and running games use speed and dodging.'),
                order('xq-ni-ks1-pe-move-q3', 'Put these in the right order for a safe PE lesson.', ['Play the game', 'Warm up', 'Cool down and stretch'], [1, 0, 2], 'Warm up first, then play the game, then cool down and stretch.'),
              ],
              blocks: [key('Run, jump, throw and balance in games and dance. Warm up first, and exercise to keep your body healthy.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Movement and games',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks1-pe-move-c1', 'Which activity practises balance?', ['Standing on one leg', 'Running fast', 'Throwing a ball', 'Skipping quickly'], 0, 'Standing on one leg makes you hold your body steady, which is balance.'),
          tf('xq-ni-ks1-pe-move-c2', 'Landing with bent knees is safer than landing with straight legs.', true, 'Bent knees help absorb the landing and protect your joints.'),
          fill('xq-ni-ks1-pe-move-c3', 'Exercise makes your heart and [[1]] stronger.', [['muscles', 'bones']], 'Exercise strengthens your heart, muscles and bones.'),
          match('xq-ni-ks1-pe-move-c4', 'Match each word to its meaning.', ['Balance', 'Warm up', 'Exercise'], ['Moving your body to stay healthy', 'Keeping steady without falling', 'Gentle movement to get ready'], [1, 2, 0], 'Balance means keeping steady, warm up means gentle movement to get ready, and exercise means moving your body to stay healthy.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks1-pe-move-b1', 'What helps your body get ready for exercise?', ['Warming up', 'Going to sleep', 'Sitting down', 'Eating sweets'], 0, 'Warming up gently moves your muscles and raises your heart rate slowly.'),
        tf('xq-ni-ks1-pe-move-b2', 'Exercise can make you feel happier.', true, 'Being active can lift your mood as well as keep your body healthy.'),
      ],
    },
  },
  {
    courseId: 'ni-post16-biology',
    topic: {
      id: 'ni-p16-bio',
      title: 'Cells, genetics, ecosystems and practical skills',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Cell structure, biological molecules, genetics, evolution and ecosystems, with the practical skills A-Level Biology requires.',
      objectives: ['Explain cells, biological molecules, genetics, evolution and ecosystems.'],
      lessons: [
        {
          id: 'xl-ni-p16-bio',
          title: 'Cells, molecules, genetics and ecosystems',
          subtitle: 'A-Level biology essentials',
          objective: 'Describe cell structure and biological molecules, explain inheritance and natural selection, and outline energy flow and practical skills.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Enzyme', meaning: 'A biological catalyst that speeds up a reaction by lowering its activation energy.' },
            { term: 'Allele', meaning: 'A different version of the same gene.' },
            { term: 'Trophic level', meaning: 'A step in a food chain, such as producers or primary consumers.' },
          ],
          flashcards: [
            fc('What is the difference between a eukaryotic and a prokaryotic cell?', 'Eukaryotic cells have a nucleus and membrane-bound organelles; prokaryotic cells have no nucleus and their DNA lies free in the cytoplasm.'),
            fc('Why do enzymes stop working at very high temperature?', 'The enzyme is denatured: its active site changes shape, so the substrate can no longer bind.'),
          ],
          pages: [
            pg('ni-p16-bio-1', 'teach', 'Cells, molecules, genetics and ecosystems', {
              tutorLine: 'I am Ivy. Let us start with the cell, the basic unit of life, and the molecules that build it.',
              blocks: [
                p('All living organisms are made of **cells**. Eukaryotic cells have a nucleus and membrane-bound organelles such as mitochondria and chloroplasts. Prokaryotic cells, such as bacteria, have no nucleus; their DNA is a loop in the cytoplasm.'),
                ul(['**Carbohydrates** are made of sugars and provide energy.', '**Lipids** store energy and form cell membranes.', '**Proteins** are chains of amino acids; they act as enzymes, hormones and structural parts of cells.', '**Nucleic acids** (DNA and RNA) carry genetic information.']),
                key('Enzymes are biological catalysts with a specific active site. They work fastest at an optimum temperature and pH; high temperature denatures them.', 'Enzymes'),
                p('In **protein synthesis**, transcription makes mRNA from a DNA template in the nucleus, and translation joins amino acids at a ribosome. **Meiosis** produces gametes with half the normal chromosome number; fertilisation restores the full number.'),
                p('**Genetics**: alleles are different versions of a gene. In a monohybrid cross, a dominant allele shows even with one copy, while a recessive allele only shows when both copies are present. A Punnett square predicts the expected ratios of offspring.'),
                p('**Evolution by natural selection**: variation comes from mutation and sexual reproduction. Individuals with alleles suited to their environment survive and reproduce more, so those alleles become more common over generations.'),
                p('**Ecosystems**: energy enters from the Sun through producers, which make food by photosynthesis. Energy flows along food chains, and only about 10% passes from one trophic level to the next. Decomposers return nutrients to the soil.'),
                key('A dominant allele masks a recessive one. Energy flows through ecosystems in one direction, while nutrients are recycled.', 'Remember'),
                tip('In practical work, identify the independent variable (what you change), the dependent variable (what you measure) and the variables you control. Take repeat readings and include a control where needed.', 'Practical skills'),
              ],
            }),
            pg('ni-p16-bio-2', 'example', 'Working through genetics and enzymes', {
              blocks: [
                eg('Two heterozygous brown-eyed parents (Bb × Bb) have a child. What is the chance of blue eyes?', ['Each parent can pass on B or b.', 'The possible combinations are BB, Bb, Bb and bb.', 'Only bb gives blue eyes because b is recessive.', 'One of the four outcomes is bb, so the chance is 25%.'], '25% (1 in 4)'),
                eg('Why do enzymes stop working at high temperature?', ['The amino acid chain is held in a specific 3D shape by bonds.', 'High temperature breaks bonds and changes the active site.', 'The substrate can no longer bind, so the enzyme is denatured.'], 'The active site changes shape (denaturation).'),
                tip('Work out the gamete genotypes first, then fill the Punnett square carefully.', 'Quick tip'),
              ],
            }),
            pg('ni-p16-bio-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-p16-bio-p1', 'Which statement about prokaryotic cells is correct?', ['They have a nucleus.', 'They have no nucleus and their DNA lies free in the cytoplasm.', 'They have no DNA.', 'They are always larger than eukaryotic cells.'], 1, 'Prokaryotic cells, such as bacteria, have no nucleus; their DNA is a loop in the cytoplasm.'),
                tf('xq-ni-p16-bio-p2', 'In a cross between two heterozygous parents (Bb × Bb), 25% of the offspring are expected to be bb.', true, 'The Punnett square gives BB, Bb, Bb and bb, so one in four offspring is bb.'),
                fill('xq-ni-p16-bio-p3', 'The process that makes mRNA from a DNA template is called [[1]].', [['transcription']], 'Transcription copies a gene from DNA into mRNA in the nucleus.'),
              ],
            }),
            pg('ni-p16-bio-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-p16-bio-q1', 'Which organelle carries out aerobic respiration?', ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi apparatus'], 2, 'Mitochondria are the site of aerobic respiration and release energy for the cell.'),
                match('xq-ni-p16-bio-q2', 'Match each molecule to its main role.', ['DNA', 'Enzyme', 'Lipid'], ['Lowers activation energy', 'Stores genetic information', 'Stores energy and forms membranes'], [1, 0, 2], 'DNA stores genetic information, enzymes lower activation energy and lipids store energy and form membranes.'),
                fill('xq-ni-p16-bio-q3', 'In a food chain, only about [[1]]% of the energy at one trophic level is passed to the next.', [['10']], 'Roughly 10% of energy passes to the next trophic level; the rest is lost in respiration, movement and heat.'),
              ],
              blocks: [key('Cells build organisms, enzymes control reactions, alleles pass on characteristics, and energy flows through ecosystems.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cells, genetics, ecosystems and practical skills',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-p16-bio-c1', 'What is an allele?', ['A type of cell', 'A different version of the same gene', 'A protein that speeds up reactions', 'A group of tissues'], 1, 'Alleles are different versions of the same gene, such as the alleles for brown and blue eyes.'),
          tf('xq-ni-p16-bio-c2', 'Meiosis produces gametes with half the chromosome number of the parent cell.', true, 'Meiosis halves the chromosome number, and fertilisation restores it.'),
          multi('xq-ni-p16-bio-c3', 'Which two are required for evolution by natural selection?', ['Variation in the population', 'Alleles that help survival and reproduction being passed on', 'All individuals being identical', 'No environmental pressure of any kind'], [0, 1], 'Natural selection needs variation and the inheritance of alleles that give an advantage in survival and reproduction.'),
          fill('xq-ni-p16-bio-c4', 'The process that joins amino acids together at a ribosome is called [[1]].', [['translation']], 'Translation builds a polypeptide from amino acids, following the mRNA codons.'),
        ],
      },
      booster: [
        mcq('xq-ni-p16-bio-b1', 'In a food chain, what is a producer?', ['An organism that makes its own food by photosynthesis', 'An animal that eats other animals', 'A fungus that breaks down dead matter', 'A consumer at the top of the chain'], 0, 'Producers make their own food by photosynthesis and are the starting point of the food chain.'),
        tf('xq-ni-p16-bio-b2', 'A temperature above the optimum denatures an enzyme.', true, 'High temperature breaks bonds holding the enzyme’s shape, so the active site changes and the enzyme is denatured.'),
      ],
    },
  },
  {
    courseId: 'ni-post16-chemistry',
    topic: {
      id: 'ni-p16-chem',
      title: 'Physical, inorganic and organic chemistry',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Bonding, energetics, kinetics, equilibria and organic chemistry, with the calculations and explanations needed at A-Level.',
      objectives: ['Explain bonding, energetics, kinetics, equilibria and organic chemistry.'],
      lessons: [
        {
          id: 'xl-ni-p16-chem',
          title: 'Bonding, energy, rates, equilibria and organic chemistry',
          subtitle: 'A-Level chemistry essentials',
          objective: 'Explain bonding, enthalpy changes, reaction rates and equilibria, and describe organic families and isomerism.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Electronegativity', meaning: 'The power of an atom to attract the pair of electrons in a covalent bond.' },
            { term: 'Dynamic equilibrium', meaning: 'A state in a closed system where the forward and reverse reactions happen at equal rates.' },
            { term: 'Isomer', meaning: 'One of two or more molecules with the same molecular formula but different structures.' },
          ],
          flashcards: [
            fc('What is the general formula of alkenes?', 'CₙH₂ₙ.'),
            fc('What does a negative enthalpy change (ΔH) tell you about a reaction?', 'The reaction is exothermic: it releases heat energy to the surroundings.'),
          ],
          pages: [
            pg('ni-p16-chem-1', 'teach', 'Bonding, energy, rates and organic families', {
              tutorLine: 'I am Newton. Let us begin with how atoms bond and where the energy in reactions comes from.',
              blocks: [
                p('**Bonding**: ionic bonding is the electrostatic attraction between oppositely charged ions in a giant lattice (metal and non-metal). Covalent bonding is a shared pair of electrons. Metallic bonding is a lattice of positive ions in a sea of delocalised electrons.'),
                p('**Electronegativity** is the power of an atom to attract the pair of electrons in a covalent bond. A large difference in electronegativity makes a bond polar.'),
                p('**Energetics**: the enthalpy change (ΔH) of a reaction is the heat energy taken in or released at constant pressure. Exothermic reactions have negative ΔH; endothermic reactions have positive ΔH. Bond breaking absorbs energy and bond making releases energy. **Hess’s law** says the enthalpy change is the same whatever route is taken.'),
                key('ΔH = energy needed to break bonds − energy released when new bonds form. A negative ΔH means the reaction is exothermic.', 'Remember'),
                p('**Kinetics**: reactions happen when particles collide with at least the **activation energy**. Rate increases with higher temperature, higher concentration or pressure, smaller particle size and a catalyst, which lowers the activation energy.'),
                p('**Equilibria**: in a closed system, a reversible reaction reaches **dynamic equilibrium** when the forward and reverse reaction rates are equal. Le Chatelier’s principle: if a change is made, the equilibrium shifts in the direction that opposes the change.'),
                ul(['Higher pressure shifts the equilibrium towards the side with fewer gas molecules.', 'Higher temperature shifts the equilibrium in the endothermic direction.', 'Removing a product shifts the equilibrium towards the products to replace it.', 'A catalyst speeds up both directions equally and does not change the position of equilibrium.']),
                p('**Organic chemistry**: a homologous series is a family with the same general formula and similar reactions. Alkanes (CₙH₂ₙ₊₂) are saturated and react by substitution with halogens in UV light. Alkenes (CₙH₂ₙ) contain a C=C double bond and react by electrophilic addition with hydrogen, halogens and hydrogen halides. **Isomers** have the same molecular formula but different arrangements.'),
                key('A catalyst lowers activation energy and speeds up a reaction without being used up. It does not change the equilibrium yield.', 'Catalysts'),
                tip('In organic mechanisms, curly arrows show the movement of electron pairs from an electron-rich area, such as a C=C double bond, to an electron-poor area.', 'Exam tip'),
              ],
            }),
            pg('ni-p16-chem-2', 'example', 'Working through calculations', {
              blocks: [
                eg('Use bond energies to find ΔH for H₂ + Cl₂ → 2HCl.', ['Bonds broken: H–H (436 kJ/mol) + Cl–Cl (242 kJ/mol) = 678 kJ/mol.', 'Bonds formed: 2 × H–Cl (2 × 431 = 862 kJ/mol).', 'ΔH = bonds broken − bonds formed = 678 − 862 = −184 kJ/mol.', 'The value is negative, so the reaction is exothermic.'], '−184 kJ/mol (exothermic)'),
                eg('Predict the effect of pressure and temperature on N₂(g) + 3H₂(g) ⇌ 2NH₃(g), exothermic forwards.', ['Four gas molecules on the left react to form two on the right.', 'Higher pressure shifts the equilibrium to the right, towards fewer gas molecules, so more ammonia forms.', 'Higher temperature shifts the equilibrium to the left, the endothermic direction, so the yield of ammonia falls.'], 'High pressure favours ammonia; high temperature lowers the yield.'),
                tip('Write the equation first, then substitute values with units, and check the sign of ΔH.', 'Quick tip'),
              ],
            }),
            pg('ni-p16-chem-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-p16-chem-p1', 'Which change increases the rate of a reaction by lowering the activation energy?', ['Adding a catalyst', 'Cooling the mixture', 'Diluting the solution', 'Using larger lumps of solid'], 0, 'A catalyst provides an alternative pathway with lower activation energy.'),
                tf('xq-ni-p16-chem-p2', 'An exothermic reaction has a negative enthalpy change (ΔH).', true, 'Exothermic reactions release heat energy, so ΔH is negative.'),
                fill('xq-ni-p16-chem-p3', 'A reaction that absorbs heat energy from its surroundings is called [[1]].', [['endothermic']], 'Endothermic reactions take in heat energy, so the surroundings get cooler.'),
              ],
            }),
            pg('ni-p16-chem-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-p16-chem-q1', 'What is the general formula of alkenes?', ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₊₁OH', 'CₙHₙ'], 1, 'Alkenes have the general formula CₙH₂ₙ and contain a C=C double bond.'),
                match('xq-ni-p16-chem-q2', 'Match each term to its meaning.', ['Electronegativity', 'Catalyst', 'Isomer'], ['Speeds up a reaction by lowering activation energy', 'The power of an atom to attract a shared pair of electrons', 'Molecules with the same molecular formula but different structures'], [1, 0, 2], 'Electronegativity is the pull on a shared pair of electrons, a catalyst lowers activation energy, and isomers have the same formula but different structures.'),
                multi('xq-ni-p16-chem-q3', 'Which two statements about equilibrium are correct?', ['At dynamic equilibrium the forward and reverse rates are equal', 'A catalyst increases the equilibrium yield of products', 'Increasing pressure shifts the equilibrium towards fewer gas molecules', 'The amounts of reactants and products must be equal'], [0, 2], 'At dynamic equilibrium the rates are equal, and higher pressure shifts the equilibrium towards the side with fewer gas molecules. A catalyst does not change the yield.'),
              ],
              blocks: [key('Bond breaking absorbs energy and bond making releases it. Rates depend on collision frequency and energy. Equilibria shift to oppose change.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical, inorganic and organic chemistry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-p16-chem-c1', 'Which type of bonding involves a sea of delocalised electrons?', ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'], 2, 'Metallic bonding is a lattice of positive ions surrounded by delocalised electrons.'),
          tf('xq-ni-p16-chem-c2', 'Bond breaking releases energy.', false, 'Bond breaking absorbs energy. Bond making releases energy.'),
          fill('xq-ni-p16-chem-c3', 'The enthalpy change when one mole of a compound forms from its elements in their standard states is the standard enthalpy change of [[1]].', [['formation']], 'The standard enthalpy change of formation is the enthalpy change for forming one mole of a compound from its elements.'),
          match('xq-ni-p16-chem-c4', 'Match each organic family to its general formula.', ['Alkanes', 'Alkenes', 'Alcohols'], ['CₙH₂ₙ₊₁OH', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ'], [1, 2, 0], 'Alkanes are CₙH₂ₙ₊₂, alkenes are CₙH₂ₙ and alcohols are CₙH₂ₙ₊₁OH.'),
        ],
      },
      booster: [
        mcq('xq-ni-p16-chem-b1', 'What type of reaction do alkenes typically undergo with hydrogen bromide?', ['Electrophilic addition', 'Substitution in UV light', 'Neutralisation', 'Fermentation'], 0, 'The C=C double bond opens up and hydrogen and bromine add across it: electrophilic addition.'),
        fill('xq-ni-p16-chem-b2', 'Ethene reacts with steam to make ethanol. This type of addition is called [[1]].', [['hydration']], 'Hydration adds water across the double bond to make an alcohol.'),
      ],
    },
  },
  {
    courseId: 'ni-post16-physics',
    topic: {
      id: 'ni-p16-phys',
      title: 'Particles, mechanics, electricity and fields',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Mechanics, waves, electricity, fields, particles and nuclear physics, with the equations and calculations needed at A-Level.',
      objectives: ['Apply mechanics, waves, electricity, fields and nuclear physics.'],
      lessons: [
        {
          id: 'xl-ni-p16-phys',
          title: 'Mechanics, waves, electricity, fields and particles',
          subtitle: 'A-Level physics essentials',
          objective: 'Apply equations of motion and momentum, wave and electricity relationships, field and particle ideas, and nuclear decay equations.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Momentum', meaning: 'The product of mass and velocity (p = mv). It is a vector quantity.' },
            { term: 'Field', meaning: 'A region where a force acts on a suitable object, charge or magnet.' },
            { term: 'Photon', meaning: 'A quantum of electromagnetic energy, with energy E = hf.' },
          ],
          flashcards: [
            fc('What is the equation for the energy of a photon?', 'E = hf, where h is Planck’s constant and f is frequency.'),
            fc('What is the quark composition of a proton and a neutron?', 'Proton: uud. Neutron: udd.'),
          ],
          pages: [
            pg('ni-p16-phys-1', 'teach', 'Mechanics, waves, electricity, fields and particles', {
              tutorLine: 'I am Volt. Let us start with motion, waves and electric circuits, and the equations that link them.',
              blocks: [
                p('**Mechanics**: for constant acceleration, use v = u + at, s = ut + ½at² and v² = u² + 2as. Newton’s second law is F = ma. **Momentum** p = mv is conserved in a closed system. Work done = force × distance, and power = work done ÷ time.'),
                p('**Waves**: waves transfer energy and can be transverse or longitudinal. The wave equation is v = fλ. For a photon, energy E = hf, where h is Planck’s constant. Light refracts when it changes speed at a boundary; total internal reflection occurs when the angle of incidence exceeds the critical angle.'),
                p('**Electricity**: Ohm’s law is V = IR. In a series circuit the current is the same everywhere; in parallel the voltage is the same across each branch. Power P = VI = I²R, and resistivity is given by R = ρL/A.'),
                key('Momentum p = mv. Photon energy E = hf. Wave speed v = fλ. Electrical power P = VI.', 'Remember'),
                p('**Fields**: a field is a region where a force acts. Near a planet, gravitational field strength g = F/m and weight W = mg. Between parallel plates, uniform electric field strength E = V/d. Electric fields act on charges, and magnetic fields act on moving charges and currents.'),
                p('**Particles**: matter is made of quarks and leptons. Quarks combine to form hadrons: a proton is uud (charge +1) and a neutron is udd (charge 0). Leptons include the electron and the neutrino.'),
                ul(['**Alpha decay:** the nucleus emits a helium nucleus (2 protons and 2 neutrons).', '**Beta-minus decay:** a neutron changes into a proton, and an electron and an antineutrino are emitted.', '**Nuclear fission:** a large nucleus splits into smaller nuclei, releasing energy and neutrons.', '**Nuclear fusion:** small nuclei join at very high temperature and release energy.']),
                key('In beta-minus decay: n → p + e⁻ + ν̄. Charge, baryon number and lepton number are conserved.', 'Beta decay'),
                tip('Always write the equation first, rearrange it symbolically, then substitute numbers with units. Give a direction for vector quantities such as momentum and force.', 'Exam tip'),
              ],
            }),
            pg('ni-p16-phys-2', 'example', 'Working through problems', {
              blocks: [
                eg('A 1,200 kg car at 20 m/s collides with a stationary 800 kg car. They move off together. Find their speed.', ['Total momentum before = 1200 × 20 = 24,000 kg m/s.', 'Total momentum after = (1200 + 800) × v = 2000v.', 'Momentum is conserved: 2000v = 24,000.', 'v = 12 m/s.'], '12 m/s'),
                eg('A photon has energy 3.0 × 10⁻¹⁹ J. Find its frequency using E = hf (h = 6.63 × 10⁻³⁴ J s).', ['Rearrange: f = E ÷ h.', 'f = 3.0 × 10⁻¹⁹ ÷ 6.63 × 10⁻³⁴.', 'f ≈ 4.5 × 10¹⁴ Hz.'], 'About 4.5 × 10¹⁴ Hz'),
                tip('Keep powers of ten together when dividing. Check that the frequency looks like a sensible value for light.', 'Quick tip'),
              ],
            }),
            pg('ni-p16-phys-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-p16-phys-p1', 'Which equation gives the energy of a photon?', ['E = hf', 'E = ½mv²', 'E = mgΔh', 'E = IVt'], 0, 'The energy of a photon is its frequency multiplied by Planck’s constant: E = hf.'),
                tf('xq-ni-p16-phys-p2', 'In a parallel circuit, the voltage across each branch is the same.', true, 'Each branch is connected across the same two points, so it has the same voltage.'),
                num('xq-ni-p16-phys-p3', 'A wave has frequency 50 Hz and wavelength 4 m. Find its speed in m/s.', 200, 'Use v = fλ = 50 × 4 = 200 m/s.', { unit: 'm/s', tolerance: 0.01, hint: 'Use the wave equation v = fλ.' }),
              ],
            }),
            pg('ni-p16-phys-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-p16-phys-q1', 'What is emitted in beta-minus decay?', ['A helium nucleus', 'An electron and an antineutrino', 'A proton only', 'A photon only'], 1, 'In beta-minus decay a neutron changes into a proton, emitting an electron and an antineutrino.'),
                match('xq-ni-p16-phys-q2', 'Match each quantity to its equation.', ['Weight', 'Ohm’s law', 'Wave speed'], ['v = fλ', 'W = mg', 'V = IR'], [1, 2, 0], 'Weight is W = mg, Ohm’s law is V = IR, and wave speed is v = fλ.'),
                num('xq-ni-p16-phys-q3', 'A 2 kg object accelerates at 3 m/s². What is the resultant force in newtons?', 6, 'Use F = ma = 2 × 3 = 6 N.', { unit: 'N', tolerance: 0.01, hint: 'Use Newton’s second law, F = ma.' }),
              ],
              blocks: [key('Use F = ma, p = mv, v = fλ, E = hf and V = IR. Momentum is conserved in collisions. Charge and nucleon numbers are conserved in nuclear equations.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Particles, mechanics, electricity and fields',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-p16-phys-c1', 'What is the quark composition of a proton?', ['uud', 'udd', 'uus', 'ddd'], 0, 'A proton is made of two up quarks and one down quark: uud.'),
          tf('xq-ni-p16-phys-c2', 'In alpha decay, the nucleus emits two protons and two neutrons.', true, 'An alpha particle is a helium nucleus: two protons and two neutrons.'),
          fill('xq-ni-p16-phys-c3', 'The unit of electric field strength between parallel plates can be written as volts per [[1]].', [['metre', 'meter']], 'Electric field strength E = V/d, so its unit is volts per metre (V/m).'),
          num('xq-ni-p16-phys-c4', 'A 5 kg mass is lifted 2 m. Taking g = 10 m/s², find the gain in gravitational potential energy in joules.', 100, 'Use ΔE = mgΔh = 5 × 10 × 2 = 100 J.', { unit: 'J', tolerance: 0.01, hint: 'Use ΔE = mgΔh with g = 10 m/s².' }),
        ],
      },
      booster: [
        mcq('xq-ni-p16-phys-b1', 'Which quantity is conserved in every collision in a closed system?', ['Momentum', 'Kinetic energy', 'Speed', 'The mass of each object'], 0, 'Momentum is always conserved in a closed system. Kinetic energy is only conserved in elastic collisions.'),
        fill('xq-ni-p16-phys-b2', 'The speed of light in a vacuum is 3 × 10 to the power of [[1]] m/s.', [['8', 'eight']], 'The speed of light in a vacuum is about 3 × 10⁸ m/s.'),
      ],
    },
  },
];
