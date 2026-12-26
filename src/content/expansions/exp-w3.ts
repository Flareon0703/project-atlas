import { compare, eg, fc, fill, key, match, mcq, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Wales Progression Steps 2 and 3 expansion file W3:
 * Expressive Arts (PS2), Health and Well-being (PS2), English (PS3), Science and Technology (PS3),
 * History (PS3) and Geography (PS3).
 */
export const expW3: TopicExpansion[] = [
  {
    courseId: 'wales-ps2-art',
    topic: {
      id: 'ps2-art-create',
      title: 'Creating and performing',
      strand: 'Creating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore drawing, painting, sculpture, collage and print, and describe creative work with simple art words.',
      objectives: [
        'Use a range of techniques and media to create and perform artistic work.',
        'Respond to and describe creative work using simple vocabulary.',
      ],
      lessons: [
        {
          id: 'xl-ps2-art-create',
          title: 'Making art with different materials',
          subtitle: 'Explore, create and describe',
          objective: 'Use different materials and techniques to make art, and describe your own and others’ artwork with simple words.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Media', meaning: 'The materials an artist uses, such as paint, clay, pencil or paper.' },
            { term: 'Technique', meaning: 'The way an artist uses a material, such as shading with a pencil or pinching clay.' },
            { term: 'Collage', meaning: 'A picture made by gluing pieces of paper, cloth or other flat materials onto a surface.' },
          ],
          flashcards: [
            fc('What are “media” in art?', 'The materials used to make art, such as paint, clay and paper.'),
            fc('What is a sculpture?', 'A three-dimensional artwork made from materials such as clay, card or stone.'),
          ],
          pages: [
            pg('ps2-art-create-1', 'teach', 'Materials and techniques', {
              tutorLine: 'Hello, I am Pixel! Let us explore what artists use to make pictures, models and prints.',
              blocks: [
                p('Artists choose **materials** and **techniques** to share ideas and feelings. The materials an artist uses are called **media**. Common media include pencil, paint, clay, paper, fabric and ink.'),
                table(['Art form', 'Media you might use', 'What you make'], [
                  ['Drawing', 'Pencil, charcoal, crayon', 'Lines, shapes and shading'],
                  ['Painting', 'Watercolour, poster paint', 'Pictures full of colour'],
                  ['Sculpture', 'Clay, card, modelling material', 'A three-dimensional model'],
                  ['Collage', 'Cut paper, cloth, card', 'A picture made from stuck-down pieces'],
                  ['Print', 'Sponge, potato, printing block, ink', 'A picture pressed onto paper'],
                ]),
                ul(['A **technique** is the way you use a material. Shading with a pencil is a technique.', 'Layering paint from light to dark is a technique.', 'Rolling, pinching and joining clay are techniques for sculpture.']),
                key('Artists plan, make, look and improve. Trying a material in different ways helps you find a technique that works.', 'Remember'),
                tip('Keep your work area tidy and cover your clothes when you paint. Clean brushes straight away so they last longer.', 'Tip'),
              ],
            }),
            pg('ps2-art-create-2', 'example', 'Talking about art', {
              blocks: [
                eg('How would you make a collage of a tree?', ['Sketch the trunk and branches on a sheet of paper.', 'Cut out leaf shapes from green paper or cloth.', 'Glue the leaves in layers from the bottom of the crown upwards.', 'Add a strip of brown paper for the trunk.'], 'A layered collage tree made from cut paper and glue.'),
                eg('How can you describe a painting using art words?', ['Say what you see: “a stormy sea under a dark sky”.', 'Name the colours: “deep blue and grey”.', 'Say how it makes you feel: “it feels calm” or “it feels exciting”.', 'Name a technique you notice: “the artist used thick, layered paint”.'], 'It shows a stormy sea in deep blue and grey, painted with thick layers that make it feel exciting.'),
                tip('When you describe art, say what you see, what it is made from and how it makes you feel.', 'Tip'),
              ],
            }),
            pg('ps2-art-create-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-art-create-p1', 'Which material is best for making a three-dimensional model?', ['Watercolour paint', 'Clay', 'A pencil', 'A ruler'], 1, 'Clay can be shaped and joined, so it is used to make three-dimensional sculptures and models.'),
                tf('xq-ps2-art-create-p2', 'A collage is made by sticking pieces of paper or cloth onto a surface.', true, 'A collage is built up by gluing flat pieces of paper, cloth or card onto a background.'),
                fill('xq-ps2-art-create-p3', 'The materials an artist uses to make a picture or sculpture are called the artist’s [[1]].', [['media', 'materials']], 'Paint, clay, paper and pencil are all examples of art media.'),
              ],
            }),
            pg('ps2-art-create-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-art-create-q1', 'What is a sculpture?', ['A picture drawn on a screen', 'A three-dimensional artwork made from materials', 'A type of poem', 'A musical instrument'], 1, 'A sculpture is a three-dimensional artwork you can see from all sides, made from materials such as clay or card.'),
                match('xq-ps2-art-create-q2', 'Match each material to the art activity it suits.', ['Watercolour paint', 'Clay', 'Cut paper and glue'], ['Sculpting', 'Making a collage', 'Painting'], [2, 0, 1], 'Watercolour paint is for painting, clay is for sculpting, and cut paper with glue is for making a collage.'),
                fill('xq-ps2-art-create-q3', 'A picture made by gluing pieces of paper, cloth or card onto a surface is called a [[1]].', [['collage']], 'A collage is made by sticking flat pieces of material onto a surface.'),
              ],
              blocks: [key('Artists use media and techniques to create drawings, paintings, sculptures, collages and prints. You can describe art by saying what you see and how it makes you feel.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating and performing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-art-create-c1', 'Which technique gives part of a drawing a darker area for shadow?', ['Shading', 'Tracing', 'Cutting', 'Sewing'], 0, 'Shading means adding darker marks or tones so part of a drawing looks darker.'),
          tf('xq-ps2-art-create-c2', 'A print is made by pressing an inked or painted surface onto paper.', true, 'In printmaking, ink or paint is put on a surface and pressed onto paper to make a picture.'),
          order('xq-ps2-art-create-c3', 'Put the steps for making a collage in the right order.', ['Stick the pieces onto the background', 'Sketch your plan', 'Cut out the paper pieces'], [1, 2, 0], 'Plan first, then cut out the pieces, and finally stick them onto the background.'),
          fill('xq-ps2-art-create-c4', 'Cool colours include blue, green and [[1]], while red and orange are warm colours.', [['purple', 'violet']], 'Blue, green, purple and violet are cool colours. Red, orange and yellow are warm colours.'),
        ],
      },
      booster: [
        mcq('xq-ps2-art-create-b1', 'Which of these is a three-dimensional artwork?', ['A drawing', 'A sculpture', 'A photograph', 'A print'], 1, 'A sculpture has height, width and depth, so it is a three-dimensional artwork.'),
        tf('xq-ps2-art-create-b2', 'You can describe art by saying what you see and how it makes you feel.', true, 'Describing what you see and how it makes you feel is a simple way to respond to art.'),
      ],
    },
  },
  {
    courseId: 'wales-ps2-pe',
    topic: {
      id: 'ps2-pe-move',
      title: 'Movement and physical health',
      strand: 'Physical health',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Practise running, jumping, throwing, balance and coordination, and learn simple ways to stay healthy and safe.',
      objectives: [
        'Develop basic movement skills and enjoy being physically active.',
        'Understand simple ways to stay healthy and safe.',
      ],
      lessons: [
        {
          id: 'xl-ps2-pe-move',
          title: 'Moving well and staying healthy',
          subtitle: 'Balance, coordination and healthy habits',
          objective: 'Use basic movement skills such as running, jumping, throwing and balancing, and explain how to stay healthy and safe.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Balance', meaning: 'The ability to keep your body steady, standing still or on the move.' },
            { term: 'Coordination', meaning: 'Using different parts of your body together smoothly, such as eyes and hands.' },
            { term: 'Warm-up', meaning: 'Light activity that prepares your body for exercise.' },
          ],
          flashcards: [
            fc('Why should you warm up before exercise?', 'A warm-up gently raises your heart rate and gets your muscles and joints ready, which helps prevent injury.'),
            fc('What is balance?', 'Keeping your body steady and in control.'),
          ],
          pages: [
            pg('ps2-pe-move-1', 'teach', 'Skills for moving', {
              tutorLine: 'Hello, I am Dash! Let us get moving and learn how to look after our bodies.',
              blocks: [
                p('Being active keeps your heart, lungs, muscles and bones healthy. It also helps you feel happy and sleep well. Children should aim to move for about 60 minutes every day.'),
                ul(['**Running:** move quickly with short, light steps and swing your arms.', '**Jumping:** bend your knees, swing your arms and land softly with bent knees.', '**Throwing and catching:** watch the object closely and move your hands to meet it.', '**Balance:** keep your body steady, for example by standing on one foot.', '**Coordination:** use both sides of your body together, such as dribbling a ball.']),
                key('Always warm up before exercise and cool down afterwards. Warm-ups prepare your muscles; cool-downs help your body return to rest.', 'Remember'),
                tip('Drink water before, during and after exercise. Stop and tell an adult if you feel dizzy or in pain.', 'Stay safe'),
              ],
            }),
            pg('ps2-pe-move-2', 'example', 'Moving safely', {
              blocks: [
                eg('How do you land safely after a jump?', ['Bend your knees and swing your arms to build up the jump.', 'Push off the ground and jump upward.', 'Land on both feet with your knees bent.', 'Hold your balance for a moment, then stand up.'], 'Land softly on two feet with bent knees.'),
                eg('Why does a runner warm up first?', ['A warm-up is light activity such as brisk walking or gentle skipping.', 'It raises your heart rate and warms your muscles.', 'Warmer muscles move more easily and are less likely to be hurt.', 'Then the body is ready for faster running.'], 'A warm-up prepares the muscles and joints for exercise.'),
                tip('When you throw, step forward with the foot opposite your throwing arm to keep your balance.', 'Quick tip'),
              ],
            }),
            pg('ps2-pe-move-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps2-pe-move-p1', 'Which skill helps you keep your body steady while standing on one foot?', ['Balance', 'Sprinting', 'Throwing', 'Stretching'], 0, 'Balance is the ability to keep your body steady and in control, such as when standing on one foot.'),
                tf('xq-ps2-pe-move-p2', 'A warm-up helps prepare your muscles and joints for exercise.', true, 'A warm-up raises your heart rate and makes your muscles ready for activity.'),
                fill('xq-ps2-pe-move-p3', 'Using different parts of your body together smoothly, such as your hands and eyes, is called [[1]].', [['coordination', 'co-ordination']], 'Coordination is the smooth working together of different body parts.'),
              ],
            }),
            pg('ps2-pe-move-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps2-pe-move-q1', 'Which is the safest way to land after a jump?', ['On stiff, straight legs', 'On two feet with bent knees', 'On one foot on tiptoe', 'On your back'], 1, 'Landing on two feet with bent knees spreads the force and keeps you steady.'),
                match('xq-ps2-pe-move-q2', 'Match each skill to an activity that uses it.', ['Throwing', 'Balancing', 'Sprinting'], ['Standing on one foot', 'Running fast over a short distance', 'Pitching a ball'], [2, 0, 1], 'Throwing a ball uses throwing, standing on one foot uses balance, and sprinting is running fast over a short distance.'),
                fill('xq-ps2-pe-move-q3', 'Before exercise, you should do a [[1]] to get your body ready.', [['warm-up', 'warm up', 'warmup']], 'A warm-up is light activity that prepares your muscles and joints for exercise.'),
              ],
              blocks: [key('Balance, coordination, running, jumping and throwing are basic movement skills. Warm up, cool down and drink water to stay healthy and safe.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Movement and physical health',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps2-pe-move-c1', 'About how long should children aim to be active each day?', ['5 minutes', 'About 60 minutes', '24 hours', 'No time at all'], 1, 'Children should aim for about 60 minutes of activity every day to keep their bodies healthy.'),
          tf('xq-ps2-pe-move-c2', 'Drinking water helps your body stay healthy during and after exercise.', true, 'Exercise makes you sweat and lose water, so drinking water replaces it and helps your body work well.'),
          order('xq-ps2-pe-move-c3', 'Put the steps of a safe jump in order.', ['Land softly with bent knees', 'Bend your knees and swing your arms', 'Push off the ground and jump up'], [1, 2, 0], 'First bend your knees and swing your arms, then push off and jump, and finally land softly with bent knees.'),
          fill('xq-ps2-pe-move-c4', 'Exercise that makes your heart beat faster and your lungs work harder helps to build your [[1]].', [['fitness', 'stamina', 'endurance']], 'Activity that makes you breathe harder and faster improves your fitness.'),
        ],
      },
      booster: [
        mcq('xq-ps2-pe-move-b1', 'Which activity helps improve your balance?', ['Standing on one foot', 'Sitting still', 'Sleeping', 'Watching television'], 0, 'Standing on one foot makes you practise keeping your body steady, which improves balance.'),
        tf('xq-ps2-pe-move-b2', 'A cool-down helps your body return to rest after exercise.', true, 'Gentle movement after exercise, such as walking and stretching, helps your body slow down and return to rest.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-english',
    topic: {
      id: 'ps3-llc-reading',
      title: 'Reading: comprehension and inference',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Retrieve facts, make inferences from clues and compare texts, giving evidence to support every answer.',
      objectives: [
        'Retrieve information and make inferences from a range of texts.',
        'Compare texts and express opinions about them.',
      ],
      lessons: [
        {
          id: 'xl-ps3-llc-reading',
          title: 'Reading for clues: retrieval and inference',
          subtitle: 'Finding facts and reading between the lines',
          objective: 'Retrieve facts, make inferences supported by clues, and compare texts with reasons.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Retrieve', meaning: 'Find and quote information that is stated directly in the text.' },
            { term: 'Inference', meaning: 'Work out something the text does not say directly, using clues and what you already know.' },
            { term: 'Evidence', meaning: 'A word, phrase or detail from the text that supports your answer.' },
          ],
          flashcards: [
            fc('What is the difference between retrieval and inference?', 'Retrieval finds facts stated directly in the text. Inference works out ideas that are hinted at by clues.'),
            fc('What must every good inference include?', 'Evidence from the text that supports it.'),
          ],
          pages: [
            pg('ps3-llc-reading-1', 'teach', 'Finding facts and reading clues', {
              tutorLine: 'I am Lex. Good readers find facts and also read between the lines.',
              blocks: [
                p('**Retrieval** means finding information that is written in the text. The answer is there in words, so you can point to it. **Inference** means working something out that is not stated directly. You use clues in the text plus what you already know.'),
                eg('Read this sentence: “Amina pulled her coat tight and ran towards the warm kitchen.”', ['Retrieval question: Where was Amina going? The text says “the warm kitchen”.', 'Inference question: How was the weather? The text does not say, but Amina pulled her coat tight and hurried to a warm kitchen.', 'Inference answer: It was cold.'], 'Retrieval: to the kitchen. Inference: it was cold.'),
                table(['Question type', 'What to do'], [
                  ['Retrieval', 'Find the key words in the question, scan the text and copy the fact from the text.'],
                  ['Inference', 'Find the clues, then answer using: “The text says …, which suggests …”.'],
                  ['Comparison', 'Say how two texts are alike and different: purpose, audience, language and structure.'],
                ]),
                key('Always give evidence for an inference. Quote or point to the words that gave you the clue.', 'Remember'),
                tip('A common mistake is guessing with no evidence. An inference must come from clues the writer has left in the text.', 'Watch out'),
              ],
            }),
            pg('ps3-llc-reading-2', 'example', 'Working it out', {
              blocks: [
                eg('“The bus was late again, and Tom stamped his feet in the cold.” How does Tom probably feel?', ['Look for the clues: the bus was late again.', 'He stamped his feet in the cold.', 'Stamping feet in the cold and waiting for a late bus suggest he is tired of waiting.', 'Answer with evidence: the text says he stamped his feet and the bus was late again, which suggests he is impatient.'], 'Impatient.'),
                eg('Compare two texts about a school sports day', ['Text A is a school newsletter: its purpose is to inform parents of the date and events.', 'Text B is a pupil’s diary: its purpose is to entertain and record personal feelings.', 'They are alike because both are about the school sports day.', 'They are different in purpose, audience and tone.'], 'Alike: same topic. Different: purpose, audience and tone.'),
                tip('Use the stem “The text says …, which suggests …” to join your evidence to your inference.', 'Quick tip'),
              ],
            }),
            pg('ps3-llc-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-llc-reading-p1', 'Read: “The bus was late again, and Tom stamped his feet in the cold.” How does Tom probably feel?', ['Excited', 'Impatient', 'Sleepy', 'Pleased'], 1, 'A bus that is late again and stamping cold feet are clues that Tom is losing patience.'),
                tf('xq-ps3-llc-reading-p2', 'Read: “The stadium roared as the ball hit the net.” This tells us that a goal was probably scored.', true, 'A roaring crowd and the ball hitting the net are strong clues that a goal was scored.'),
                fill('xq-ps3-llc-reading-p3', 'Read: “Ravi checked his speech cards three times and practised his opening line again.” The clues show that Ravi is feeling [[1]] about his presentation.', [['nervous', 'anxious', 'worried']], 'Checking the cards and practising again and again suggest Ravi is nervous.'),
              ],
            }),
            pg('ps3-llc-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-llc-reading-q1', 'Which question is a retrieval question?', ['Why does the writer feel sad?', 'What colour was the boat in the story?', 'What might happen next?', 'How does the writer make the reader feel scared?'], 1, 'The colour of the boat is a fact written in the text, so it is a retrieval question. The others need inference or analysis.'),
                match('xq-ps3-llc-reading-q2', 'Match each word to its meaning.', ['Retrieve', 'Infer', 'Evidence'], ['A detail from the text that supports an answer', 'Work out something that is not stated directly', 'Find and quote information stated directly in the text'], [2, 1, 0], 'Retrieving is finding stated information, inferring is working out hidden meaning, and evidence supports an answer.'),
                fill('xq-ps3-llc-reading-q3', 'An inference uses clues in the text plus what you already [[1]].', [['know']], 'To infer, you combine clues from the text with your own knowledge and experience.'),
              ],
              blocks: [key('Retrieval answers are stated directly in the text. Inference answers are worked out from clues and must be supported by evidence.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading: comprehension and inference',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-llc-reading-c1', 'Read: “The shop door was locked and the lights were off.” Which inference is best?', ['The shop was open.', 'The shop was closed.', 'The shop was on fire.', 'The shop was brand new.'], 1, 'A locked door and lights that are off are clues that the shop is closed.'),
          tf('xq-ps3-llc-reading-c2', 'A good inference is supported by evidence from the text.', true, 'Inferences should be based on clues in the text, not on guesses.'),
          order('xq-ps3-llc-reading-c3', 'Put the steps for answering an inference question in order.', ['Say what the clues suggest', 'Read the question and find clues in the text', 'Quote evidence from the text'], [1, 0, 2], 'First find the clues, then say what they suggest, and finally support your answer with evidence.'),
          fill('xq-ps3-llc-reading-c4', 'When you compare two texts, you explain how they are alike and how they are [[1]].', [['different', 'unlike']], 'Comparing means saying how texts are similar and how they differ.'),
        ],
      },
      booster: [
        mcq('xq-ps3-llc-reading-b1', 'Read: “Lena emptied the bowl in seconds.” What can we infer?', ['Lena was hungry.', 'Lena dropped the bowl.', 'Lena was asleep.', 'Lena did not like the food.'], 0, 'Eating very quickly suggests Lena was hungry.'),
        tf('xq-ps3-llc-reading-b2', 'Retrieval answers are stated directly in the text.', true, 'With retrieval, the answer can be found in the words of the text.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-english',
    topic: {
      id: 'ps3-llc-writing',
      title: 'Writing: purpose and audience',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write clear texts for different purposes and readers, using paragraphs, varied sentences and accurate punctuation.',
      objectives: [
        'Write clear, organised texts for different purposes and audiences.',
        'Use paragraphs, varied sentences and accurate punctuation.',
      ],
      lessons: [
        {
          id: 'xl-ps3-llc-writing',
          title: 'Writing for a purpose and a reader',
          subtitle: 'Plan, paragraphs and punctuation',
          objective: 'Plan and write a clear text for a chosen purpose and reader, using paragraphs, varied sentences and accurate punctuation.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason a writer writes, such as to inform, persuade or entertain.' },
            { term: 'Audience', meaning: 'The person or group the writer is writing for.' },
            { term: 'Paragraph', meaning: 'A group of sentences about one main idea.' },
          ],
          flashcards: [
            fc('What are the three common purposes for writing?', 'To inform, to persuade and to entertain.'),
            fc('What is a topic sentence?', 'The sentence that tells the reader the main idea of a paragraph, usually near its start.'),
          ],
          pages: [
            pg('ps3-llc-writing-1', 'teach', 'Purpose, audience and structure', {
              tutorLine: 'I am Lex. Good writers always know why they are writing and who will read it.',
              blocks: [
                p('Before you write, ask two questions. What is my **purpose** (why am I writing)? Who is my **audience** (who will read it)? Your answers change the words you choose.'),
                table(['Purpose', 'What the writer tries to do', 'Example'], [
                  ['Inform', 'Give clear facts and details in a sensible order', 'A school newsletter'],
                  ['Persuade', 'Make the reader agree or act, using reasons', 'A poster asking people to recycle'],
                  ['Entertain', 'Tell a story or describe something in an interesting way', 'A story about a lost dog'],
                ]),
                ul(['Use a **formal tone** for letters to adults you do not know well, such as a head teacher.', 'Use a **friendly tone** for a letter to a friend or a class blog.', 'Start each **paragraph** with a topic sentence that gives the main idea, then add details.']),
                key('Vary your sentences: mix short sentences for impact with longer sentences that add detail and connect ideas.', 'Remember'),
                tip('A common mistake is using the same small word to start every sentence. Read your work aloud to hear where a sentence is too long or unclear.', 'Watch out'),
              ],
            }),
            pg('ps3-llc-writing-2', 'example', 'Planning and drafting', {
              blocks: [
                eg('You are writing a letter to persuade the head teacher to add more recycling bins. How do you start?', ['Decide the purpose (persuade) and audience (the head teacher, so use a formal tone).', 'Plan two or three reasons with evidence, such as too much paper goes in the general waste.', 'Write a clear opening: “I am writing to ask whether our school could add more recycling bins.”', 'Give each reason its own paragraph and end with a clear request.'], 'A formal letter with a clear opening, one reason per paragraph and a final request.'),
                eg('Turn these notes into a paragraph: “school fair – Saturday – 11 am – stalls – cakes – games”', ['Start with a topic sentence: “Our school fair will be held on Saturday at 11 am.”', 'Add details in a sensible order: “There will be cake stalls, games and a raffle.”', 'Check each sentence has a capital letter and a full stop.'], 'Our school fair will be held on Saturday at 11 am. There will be cake stalls, games and a raffle.'),
                tip('Use the same tense throughout a piece of writing unless you deliberately change time.', 'Quick tip'),
              ],
            }),
            pg('ps3-llc-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-llc-writing-p1', 'A leaflet telling families about a school fair is written mainly to...', ['entertain', 'inform', 'frighten', 'sell cars'], 1, 'A leaflet gives people clear facts about an event, so its purpose is to inform.'),
                tf('xq-ps3-llc-writing-p2', 'A new paragraph often starts with a topic sentence that introduces the main idea.', true, 'The topic sentence tells the reader what the paragraph is about.'),
                fill('xq-ps3-llc-writing-p3', 'The person or group a writer is writing for is called the [[1]].', [['audience', 'reader', 'readers']], 'The audience is the reader or group of readers the writer has in mind.'),
              ],
            }),
            pg('ps3-llc-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-llc-writing-q1', 'Which sentence is written in a formal tone for a letter to a head teacher?', ['Hey, can we get more bins?', 'I am writing to ask whether the school could provide more recycling bins.', 'Bins! Get bins now!', 'Loads of us think the bins are rubbish.'], 1, 'The sentence is polite, complete and formal, which suits a letter to a head teacher.'),
                match('xq-ps3-llc-writing-q2', 'Match each text to its main purpose.', ['A recipe', 'A lost dog poster', 'A funny short story'], ['To entertain', 'To give instructions', 'To persuade people to look for the dog'], [1, 2, 0], 'A recipe gives instructions, a lost dog poster persuades people to help, and a funny story entertains.'),
                fill('xq-ps3-llc-writing-q3', 'A group of sentences about one main idea is called a [[1]].', [['paragraph']], 'A paragraph groups sentences about one main idea.'),
              ],
              blocks: [key('Know your purpose and audience, plan before you write, start each paragraph with a topic sentence and edit your draft.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing: purpose and audience',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-llc-writing-c1', 'Which punctuation mark goes at the end of a question?', ['Full stop', 'Comma', 'Question mark', 'Exclamation mark'], 2, 'A question ends with a question mark.'),
          tf('xq-ps3-llc-writing-c2', 'Adverts and campaign letters are examples of persuasive writing.', true, 'Both try to make the reader agree or take action, so they are persuasive.'),
          order('xq-ps3-llc-writing-c3', 'Put the stages of writing in the usual order.', ['Check and edit your work', 'Plan your ideas', 'Write a first draft'], [1, 2, 0], 'First plan your ideas, then write a first draft, and finally check and edit your work.'),
          fill('xq-ps3-llc-writing-c4', 'In the phrase “the dog’s bowl”, the apostrophe shows [[1]].', [['possession', 'belonging', 'ownership']], 'The apostrophe shows that the bowl belongs to the dog.'),
        ],
      },
      booster: [
        mcq('xq-ps3-llc-writing-b1', 'Which of these is a persuasive technique?', ['Rule of three', 'Using full stops', 'Writing in paragraphs', 'Checking spelling'], 0, 'The rule of three repeats three points or words for emphasis, which helps persuade the reader.'),
        tf('xq-ps3-llc-writing-b2', 'You should edit your work after writing a first draft.', true, 'Editing checks for mistakes in spelling, punctuation and clarity before the work is finished.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-english',
    topic: {
      id: 'ps3-llc-oracy',
      title: 'Oracy',
      strand: 'Speaking and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Speak clearly, take turns, explain ideas with reasons and respond politely to the views of others.',
      objectives: ['Explain ideas clearly and listen and respond to others.'],
      lessons: [
        {
          id: 'xl-ps3-llc-oracy',
          title: 'Speaking clearly and listening well',
          subtitle: 'Take turns, explain and respond',
          objective: 'Explain ideas clearly, listen carefully, take turns and respond politely to the views of others.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Oracy', meaning: 'The skills of speaking and listening.' },
            { term: 'Turn-taking', meaning: 'Letting each person speak in turn without interrupting.' },
            { term: 'Respond', meaning: 'Reply to what someone has said.' },
          ],
          flashcards: [
            fc('What is oracy?', 'The skills of speaking and listening well.'),
            fc('Give a polite way to disagree with someone.', '“I see your point, but I think … because …”'),
          ],
          pages: [
            pg('ps3-llc-oracy-1', 'teach', 'Good speakers and listeners', {
              tutorLine: 'Hello, I am Lex. Speaking well and listening well go hand in hand.',
              blocks: [
                p('**Oracy** is the set of skills we use to talk and listen well. In class, at home and with friends, clear speech and careful listening help everyone understand each other.'),
                compare({ title: 'A good speaker', items: ['Speaks clearly at a steady pace and loud enough to be heard.', 'Looks at the audience and shows interest in the topic.', 'Gives reasons: “I think … because …”.', 'Sticks to the point and finishes with a short summary.'] }, { title: 'A good listener', items: ['Looks at the speaker and stays quiet while they finish.', 'Thinks about what is being said instead of planning a reply.', 'Asks a question to check understanding.', 'Responds politely and builds on the speaker’s idea.'] }),
                key('Take turns. When you disagree, comment on the idea, not the person: “I see your point, but I think … because …”.', 'Remember'),
                tip('A common mistake is to plan your own answer while someone is still speaking. You may miss what they actually said.', 'Watch out'),
              ],
            }),
            pg('ps3-llc-oracy-2', 'example', 'Giving a talk and disagreeing well', {
              blocks: [
                eg('Give a one-minute talk about why reading is fun', ['Start by saying what your talk is about: “Today I will explain why reading is fun.”', 'Give two or three main points with reasons: “First, stories let us visit new places. For example …”', 'Speak clearly and pause between points.', 'End with a short summary: “So that is why I think reading is fun.”'], 'A clear opening, two or three points with reasons, and a short summary.'),
                eg('A classmate says homework should be banned. How do you disagree politely?', ['Listen to the whole point without interrupting.', 'Show you heard it: “I see your point that homework takes time.”', 'Give your view with a reason: “However, I think short homework helps us practise what we learned, because …”.', 'Keep your voice calm and look at the speaker.'], 'Acknowledge the point, then give your view with a reason.'),
                tip('Pause briefly between points. It gives your listener time to think.', 'Quick tip'),
              ],
            }),
            pg('ps3-llc-oracy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-llc-oracy-p1', 'Which sentence is the most polite way to disagree?', ['You are wrong.', 'I see your point, but I think the rule should change.', 'That is a silly idea.', 'I do not care what you think.'], 1, 'It acknowledges the other person’s view and then gives a different opinion calmly.'),
                tf('xq-ps3-llc-oracy-p2', 'Looking at your audience and speaking at a steady pace helps them understand you.', true, 'Eye contact and a steady pace make it easier for listeners to follow your ideas.'),
                fill('xq-ps3-llc-oracy-p3', 'The skills of speaking and listening are called [[1]].', [['oracy']], 'Oracy means the skills of speaking and listening well.'),
              ],
            }),
            pg('ps3-llc-oracy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-llc-oracy-q1', 'Which is the best way to show you are listening to someone?', ['Interrupting to give your own story', 'Nodding and asking a question about what they said', 'Looking at the floor in silence', 'Walking away'], 1, 'Nodding shows attention and a question shows you have thought about their words.'),
                order('xq-ps3-llc-oracy-q2', 'Put the parts of a short talk in the best order.', ['Give your main points with reasons', 'End with a short summary', 'Start by saying what you will talk about'], [2, 0, 1], 'Start by saying what your talk is about, give your points with reasons, and end with a summary.'),
                fill('xq-ps3-llc-oracy-q3', 'When people take [[1]], each person gets a chance to speak.', [['turns']], 'Turn-taking means letting each person speak in turn without interrupting.'),
              ],
              blocks: [key('Speak clearly, look at your listener, give reasons, take turns and respond politely to other people’s ideas.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Oracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-llc-oracy-c1', 'Which is a good way to start a talk?', ['Tell the audience what you will be talking about.', 'Say nothing for a minute.', 'Apologise for being boring.', 'Read your notes with your head down.'], 0, 'A clear opening tells the audience what to expect and helps them listen.'),
          tf('xq-ps3-llc-oracy-c2', '“I agree because…” is a good way to build on someone else’s idea.', true, 'It shows you have listened and lets you add your own reason.'),
          match('xq-ps3-llc-oracy-c3', 'Match each phrase to its purpose.', ['I agree because…', 'Could you explain…?', 'In summary…'], ['To check understanding', 'To end the talk', 'To build on an idea'], [2, 0, 1], '“I agree because…” builds on an idea, “Could you explain…?” checks understanding, and “In summary…” ends the talk.'),
          fill('xq-ps3-llc-oracy-c4', 'Speaking clearly and [[1]] well are both important for good communication.', [['listening', 'listening carefully', 'listening attentively']], 'Communication needs both a clear speaker and a careful listener.'),
        ],
      },
      booster: [
        mcq('xq-ps3-llc-oracy-b1', 'Which is a good question to ask a speaker?', ['What do you mean by that?', 'Who cares?', 'This is boring.', 'Nothing at all.'], 0, 'Asking what someone means is a polite way to check your understanding.'),
        tf('xq-ps3-llc-oracy-b2', 'You should speak more quietly to a large audience so they pay attention.', false, 'A large audience needs you to speak more loudly and clearly so everyone can hear.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-science',
    topic: {
      id: 'ps3-sci-living',
      title: 'Living things and ecosystems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'What living things need, how energy flows along food chains, and how organisms depend on each other in ecosystems.',
      objectives: ['Describe the needs of organisms, food chains and how living things are interdependent.'],
      lessons: [
        {
          id: 'xl-ps3-sci-living',
          title: 'Needs, food chains and interdependence',
          subtitle: 'How living things depend on each other',
          objective: 'Describe what living things need, how energy flows through a food chain, and how organisms depend on each other.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Producer', meaning: 'A living thing, such as a green plant, that makes its own food using energy from sunlight.' },
            { term: 'Consumer', meaning: 'A living thing that gets its energy by eating plants or other animals.' },
            { term: 'Decomposer', meaning: 'A living thing, such as a fungus or bacterium, that breaks down dead material.' },
          ],
          flashcards: [
            fc('What does the arrow in a food chain mean?', 'The arrow points from the food to the eater and shows the direction energy flows.'),
            fc('Why are decomposers important?', 'They break down dead plants and animals and return nutrients to the soil.'),
          ],
          pages: [
            pg('ps3-sci-living-1', 'teach', 'Needs and food chains', {
              tutorLine: 'Hello, I am Ivy. Let us find out what living things need and how they depend on each other.',
              blocks: [
                p('All living things need certain things to stay alive. Animals need water, food, oxygen, warmth and shelter. Plants need water, light, carbon dioxide and minerals from the soil. Living things are suited to the place where they live, which is called their **habitat**.'),
                p('A **food chain** shows how energy moves from one living thing to another. It starts with a **producer**, such as grass. Producers use energy from the Sun to make their own food by photosynthesis. **Consumers** eat other living things. A **predator** is an animal that hunts other animals, its prey.'),
                table(['Term', 'Meaning', 'Example'], [
                  ['Producer', 'Makes its own food using sunlight', 'Grass, oak tree, seaweed'],
                  ['Primary consumer', 'Eats producers', 'Rabbit, caterpillar, cow'],
                  ['Secondary consumer', 'Eats primary consumers', 'Fox, owl, snake'],
                  ['Decomposer', 'Breaks down dead material and returns nutrients to the soil', 'Fungi, earthworms, bacteria'],
                ]),
                key('The arrow in a food chain points from the food to the eater: grass → rabbit → fox. It shows the direction in which energy flows.', 'Remember'),
                tip('A common mistake is to draw the arrows the wrong way. The arrow points towards the animal that gets the energy from eating.', 'Watch out'),
              ],
            }),
            pg('ps3-sci-living-2', 'example', 'Building and changing food chains', {
              blocks: [
                eg('Build a food chain using grass, rabbit and fox', ['Find the producer: grass makes its own food, so start there.', 'The rabbit eats grass, so draw an arrow from grass to rabbit.', 'The fox eats the rabbit, so draw an arrow from rabbit to fox.', 'The chain is: grass → rabbit → fox.'], 'grass → rabbit → fox'),
                eg('What might happen if many rabbits are removed from this food chain?', ['Foxes have fewer rabbits to eat, so they must find other food or their numbers may fall.', 'Grass loses a consumer, so more grass may grow.', 'The whole food chain and other living things in the habitat can be affected.'], 'One change affects every living thing in the food chain.'),
                tip('When you draw a food chain, always start with a green plant that uses sunlight.', 'Quick tip'),
              ],
            }),
            pg('ps3-sci-living-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-sci-living-p1', 'Which of these is a producer?', ['Fox', 'Grass', 'Rabbit', 'Hawk'], 1, 'Grass is a green plant that makes its own food using light, so it is a producer.'),
                tf('xq-ps3-sci-living-p2', 'In a food chain, the arrow points from the organism that is eaten to the organism that eats it.', true, 'The arrow shows the direction energy flows: from the food to the eater.'),
                fill('xq-ps3-sci-living-p3', 'Living things that break down dead plants and animals are called [[1]].', [['decomposers', 'decomposer']], 'Decomposers break down dead material and return nutrients to the soil.'),
              ],
            }),
            pg('ps3-sci-living-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-sci-living-q1', 'What do green plants use sunlight for?', ['To make their own food by photosynthesis', 'To sleep', 'To hunt animals', 'To make glass'], 0, 'Green plants use energy from sunlight to make their own food by photosynthesis.'),
                order('xq-ps3-sci-living-q2', 'Put the food chain in the right order, starting with the producer.', ['Fox', 'Grass', 'Rabbit'], [1, 2, 0], 'Grass is the producer, the rabbit eats the grass and the fox eats the rabbit.'),
                fill('xq-ps3-sci-living-q3', 'Animals get their energy by eating plants or other animals, so they are called [[1]].', [['consumers', 'consumer']], 'Consumers eat other living things to get their energy.'),
              ],
              blocks: [key('Living things need water, food or light, air, warmth and shelter. Food chains start with producers, and decomposers return nutrients to the soil.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Living things and ecosystems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-sci-living-c1', 'Which of these is NOT something a green plant needs to grow?', ['Light', 'Water', 'A television', 'Carbon dioxide'], 2, 'Plants need light, water, carbon dioxide and minerals. They do not need a television.'),
          tf('xq-ps3-sci-living-c2', 'If one living thing in a food chain is removed, other living things can be affected.', true, 'Living things in an ecosystem depend on each other, so a change to one affects others.'),
          match('xq-ps3-sci-living-c3', 'Match each organism to its role.', ['Producer', 'Consumer', 'Decomposer'], ['Breaks down dead material', 'Makes its own food using light', 'Eats other living things'], [1, 2, 0], 'Producers make their own food, consumers eat other living things, and decomposers break down dead material.'),
          fill('xq-ps3-sci-living-c4', 'When living things depend on each other in an ecosystem, we call this [[1]].', [['interdependence', 'interdependent']], 'Interdependence means living things rely on each other for survival.'),
        ],
      },
      booster: [
        mcq('xq-ps3-sci-living-b1', 'How does energy first enter a food chain?', ['From sunlight, captured by producers', 'From animals sleeping', 'From the soil alone', 'From the wind'], 0, 'Producers capture energy from sunlight and pass it on to the consumers that eat them.'),
        tf('xq-ps3-sci-living-b2', 'Decomposers help return nutrients to the soil.', true, 'Decomposers break down dead material, which returns nutrients to the soil.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-science',
    topic: {
      id: 'ps3-sci-matter',
      title: 'Matter, forces and energy',
      strand: 'Chemistry and physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain solids, liquids and gases, changes of state, forces and energy transfers, and plan a fair test.',
      objectives: [
        'Explain changes of state, forces and simple energy transfers.',
        'Plan and carry out fair investigations and record results.',
      ],
      lessons: [
        {
          id: 'xl-ps3-sci-matter',
          title: 'Particles, forces and fair tests',
          subtitle: 'Changes of state, pushes and pulls, and energy transfers',
          objective: 'Describe changes of state using particles, explain balanced and unbalanced forces, and plan a fair test.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Particle', meaning: 'A very tiny piece of matter. All materials are made of particles.' },
            { term: 'Force', meaning: 'A push or a pull, measured in newtons (N).' },
            { term: 'Fair test', meaning: 'An investigation where only one thing is changed and everything else is kept the same.' },
          ],
          flashcards: [
            fc('How do the particles in a solid behave?', 'They are packed closely together and only vibrate in place.'),
            fc('What is a fair test?', 'A test where you change only one thing and keep everything else the same.'),
          ],
          pages: [
            pg('ps3-sci-matter-1', 'teach', 'Particles, forces and energy', {
              tutorLine: 'Hello, I am Ivy. Let us look at particles, forces and how to test ideas fairly.',
              blocks: [
                p('Everything around you is made of tiny **particles**. In a **solid**, the particles are packed tightly together and only vibrate on the spot, so a solid keeps its shape. In a **liquid**, the particles are close but can slide past each other, so a liquid flows and takes the shape of its container. In a **gas**, the particles are far apart and move quickly in all directions, so a gas spreads out to fill any space.'),
                table(['Change of state', 'What happens'], [
                  ['Melting', 'A solid turns into a liquid when it is heated, for example ice to water'],
                  ['Freezing', 'A liquid turns into a solid when it is cooled, for example water to ice'],
                  ['Evaporation', 'A liquid turns into a gas, for example a puddle drying in the sun'],
                  ['Condensing', 'A gas turns into a liquid when cooled, for example steam on a cold window'],
                ]),
                p('A **force** is a push or a pull. Forces can make things start moving, speed up, slow down, change direction or change shape. When the forces on an object are **balanced**, its motion does not change. When the forces are **unbalanced**, the object speeds up, slows down or changes direction. **Energy** is needed to make things happen. It is **transferred** from one store to another, for example from a battery to a lamp, which gives out light and heat.'),
                key('In a **fair test**, change only one thing, keep everything else the same, and measure or record the results carefully.', 'Remember'),
                tip('A common mistake is saying energy is “used up”. Energy is not lost; it is transferred to the surroundings, often as heat.', 'Watch out'),
              ],
            }),
            pg('ps3-sci-matter-2', 'example', 'Explaining and planning', {
              blocks: [
                eg('Explain what happens when an ice cube melts', ['An ice cube is a solid, so its particles are packed tightly and only vibrate.', 'Heat from the room transfers energy to the ice.', 'The particles gain energy and start to move past each other.', 'The ice melts into liquid water. The particles stay the same; only their arrangement changes.'], 'The particles gain energy and slide past each other, so the solid becomes a liquid.'),
                eg('Plan a fair test: which material keeps a drink warm the longest?', ['Ask a question: which material is the best insulator?', 'Change only one thing: the material wrapped around each cup (wool, foil, paper, none).', 'Keep everything else the same: the same cups, the same amount of hot water and the same starting temperature.', 'Measure the temperature every 5 minutes and record it in a table.'], 'Change only the wrapping material; keep cups, water and time the same; record the temperature.'),
                tip('Write your results in a table with clear headings and units, such as temperature in degrees Celsius (°C).', 'Quick tip'),
              ],
            }),
            pg('ps3-sci-matter-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-sci-matter-p1', 'Which state of matter has particles packed tightly together that only vibrate?', ['Solid', 'Liquid', 'Gas', 'Steam'], 0, 'In a solid, particles are held tightly in place and only vibrate.'),
                tf('xq-ps3-sci-matter-p2', 'Forces can be pushes or pulls.', true, 'A force is a push or a pull that can change an object’s motion or shape.'),
                fill('xq-ps3-sci-matter-p3', 'The change of state when a liquid turns into a gas is called [[1]].', [['evaporation', 'evaporating', 'boiling']], 'Evaporation is the change from liquid to gas, which happens when a liquid is heated.'),
              ],
            }),
            pg('ps3-sci-matter-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-sci-matter-q1', 'A box is pushed with 10 N to the right and 10 N to the left. What happens to the box?', ['It speeds up to the right', 'It stays still or keeps moving at a steady speed', 'It slides to the left', 'It melts'], 1, 'The two forces are equal and opposite, so they are balanced and the motion of the box does not change.'),
                match('xq-ps3-sci-matter-q2', 'Match each change of state to what happens.', ['Melting', 'Freezing', 'Evaporation'], ['Liquid to gas', 'Solid to liquid', 'Liquid to solid'], [1, 2, 0], 'Melting is solid to liquid, freezing is liquid to solid, and evaporation is liquid to gas.'),
                fill('xq-ps3-sci-matter-q3', 'In a fair test, you change only [[1]] thing and keep everything else the same.', [['one', '1']], 'Changing only one thing makes the test fair, so you know what caused the result.'),
              ],
              blocks: [key('Particles explain solids, liquids and gases. Balanced forces keep motion the same; unbalanced forces change it. Energy is transferred, never used up.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Matter, forces and energy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-sci-matter-c1', 'Which of these is the unit of force?', ['Metre', 'Newton', 'Litre', 'Second'], 1, 'Force is measured in newtons (N).'),
          tf('xq-ps3-sci-matter-c2', 'When water freezes into ice, its mass stays the same.', true, 'Freezing only changes the arrangement of the particles, so no particles are lost and the mass stays the same.'),
          order('xq-ps3-sci-matter-c3', 'Put the steps of a fair test in order.', ['Record the results', 'Change one thing and keep the rest the same', 'Ask a question and plan what to measure'], [2, 1, 0], 'Start with a question and a plan, then carry out the test changing one thing, and finally record the results.'),
          fill('xq-ps3-sci-matter-c4', 'When a lamp lights up, energy is [[1]] from the cell to the surroundings as light and heat.', [['transferred', 'transfer']], 'Energy is transferred from the cell to the lamp and then to the surroundings.'),
        ],
      },
      booster: [
        mcq('xq-ps3-sci-matter-b1', 'How do the particles in a gas behave?', ['They are far apart and move quickly', 'They are packed tightly and still', 'They are stuck together in a fixed shape', 'They are smaller than liquid particles'], 0, 'Gas particles are far apart and move quickly in all directions.'),
        tf('xq-ps3-sci-matter-b2', 'If the forces on an object are unbalanced, its motion can change.', true, 'Unbalanced forces make an object speed up, slow down or change direction.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-science',
    topic: {
      id: 'ps3-sci-design',
      title: 'Design, engineering and computing',
      strand: 'Design and technology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Follow a design process to make a product that meets a user’s needs, and write simple programs using sequence and loops.',
      objectives: ['Design and make products and create simple programs to solve problems.'],
      lessons: [
        {
          id: 'xl-ps3-sci-design',
          title: 'Design it, build it, code it',
          subtitle: 'The design process and simple algorithms',
          objective: 'Follow a design process to make a product and write simple programs using steps in order and loops.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Design criteria', meaning: 'The things a product must do or be like to be a success.' },
            { term: 'Prototype', meaning: 'A first working version of a product that you make to test and improve your idea.' },
            { term: 'Algorithm', meaning: 'A clear list of step-by-step instructions for solving a problem.' },
          ],
          flashcards: [
            fc('What is an algorithm?', 'A clear list of steps to solve a problem or complete a task.'),
            fc('What happens when a program has a bug?', 'It does not work as planned, so you debug it by finding and fixing the mistake.'),
          ],
          pages: [
            pg('ps3-sci-design-1', 'teach', 'Designing, making and coding', {
              tutorLine: 'Hello, I am Ivy. Let us design a product, build a model and write simple code.',
              blocks: [
                p('Designers follow a clear process. First, find out what the user needs. Then write **design criteria**: the things the product must do. Next, plan your idea and make a **prototype** (a first model). Test it against the criteria, then improve it.'),
                ul(['**Ask:** What is the problem? Who is it for?', '**Imagine:** Share ideas and choose one.', '**Plan:** Draw and label your design, and list the materials.', '**Create:** Build a prototype carefully and safely.', '**Improve:** Test it, see what works and make it better.']),
                p('In computing, an **algorithm** is a clear list of steps. A program runs instructions in **sequence** (one after another). A **loop** repeats instructions so you do not have to write them again and again.'),
                table(['Step', 'Command to draw a square'], [
                  ['1', 'Move forward 1 step'],
                  ['2', 'Turn right 90 degrees'],
                  ['3', 'Repeat steps 1 and 2 four times (a loop)'],
                ]),
                key('Test your prototype against the design criteria, and **debug** programs by finding and fixing mistakes. A common mistake is skipping the testing stage: testing shows you what to improve.', 'Remember'),
              ],
            }),
            pg('ps3-sci-design-2', 'example', 'Working through a design', {
              blocks: [
                eg('Design a pencil pot for your classroom desk', ['Ask: it must hold at least six pencils and not tip over easily.', 'Write design criteria: strong, stable, at least 10 cm tall, made from recycled card.', 'Plan: draw a labelled sketch showing a wide base and a decorated tube.', 'Create and test: make a prototype, fill it with pencils and check that it stands firmly.', 'Improve: add a heavier base if it tips over.'], 'A stable card pot that meets every design criterion.'),
                eg('Write an algorithm to make a jam sandwich', ['Spread butter on one slice of bread (step 1).', 'Spread jam on the same slice (step 2).', 'Place the second slice on top (step 3).', 'Cut the sandwich in half (step 4).'], 'A four-step algorithm carried out in order.'),
                tip('Draw your design from more than one side, such as from the front and from above.', 'Quick tip'),
              ],
            }),
            pg('ps3-sci-design-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-sci-design-p1', 'What is an algorithm?', ['A computer screen', 'A clear list of steps to complete a task', 'A type of ruler', 'A finished product'], 1, 'An algorithm is a clear, step-by-step list of instructions for solving a problem.'),
                tf('xq-ps3-sci-design-p2', 'Testing a product against the design criteria helps you improve it.', true, 'Testing shows whether the product meets the criteria and what needs changing.'),
                fill('xq-ps3-sci-design-p3', 'Repeating a set of instructions over and over is called a [[1]].', [['loop', 'repetition', 'repeat']], 'A loop repeats instructions, which saves writing the same steps again.'),
              ],
            }),
            pg('ps3-sci-design-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-sci-design-q1', 'Which two commands would you repeat in a loop to draw a square?', ['Move forward 1 step, then turn right 90 degrees', 'Move forward 100 steps, then stop', 'Turn left 10 degrees', 'Stop the program'], 0, 'A square has four equal sides and four right-angle turns, so repeat move forward and turn right 90 degrees four times.'),
                order('xq-ps3-sci-design-q2', 'Put the design steps in order.', ['Improve your design', 'Plan and make a prototype', 'Find out what the user needs'], [2, 1, 0], 'First find out what the user needs, then plan and make a prototype, and finally improve your design.'),
                fill('xq-ps3-sci-design-q3', 'A first working version of a product that you test and improve is called a [[1]].', [['prototype', 'model']], 'A prototype is a first model made to test an idea.'),
              ],
              blocks: [key('Designers ask, imagine, plan, create and improve. Programs use steps in order and loops to repeat instructions, and you debug them to fix mistakes.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Design, engineering and computing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-sci-design-c1', 'What are design criteria?', ['The tools you use', 'The things a product must do to be a success', 'The price of the product', 'The colour of the box'], 1, 'Design criteria describe what a successful product must do or be like.'),
          tf('xq-ps3-sci-design-c2', 'A program usually runs its instructions in the order they are written.', true, 'This is called sequence: the computer carries out each step in order.'),
          match('xq-ps3-sci-design-c3', 'Match each word to its meaning.', ['Algorithm', 'Debug', 'Prototype'], ['Find and fix mistakes in a program', 'A first model made to test an idea', 'A set of steps to solve a problem'], [2, 0, 1], 'An algorithm is a set of steps, debugging is finding and fixing mistakes, and a prototype is a first model.'),
          fill('xq-ps3-sci-design-c4', 'Finding and fixing errors in a program is called [[1]].', [['debugging', 'debug']], 'Debugging means finding and fixing mistakes in a program.'),
        ],
      },
      booster: [
        mcq('xq-ps3-sci-design-b1', 'What is the first step when designing a new product?', ['Sell it', 'Find out what the user needs', 'Decorate the box', 'Throw it away'], 1, 'Finding out what the user needs comes first, so the design solves the right problem.'),
        tf('xq-ps3-sci-design-b2', 'A loop lets a program repeat instructions.', true, 'A loop repeats a set of instructions, which saves writing them again.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-history',
    topic: {
      id: 'ps3-hist-evidence',
      title: 'Evidence and sources',
      strand: 'Historical enquiry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use written, visual, physical and oral sources to find out about the past, ask good questions and weigh evidence.',
      objectives: ['Use a range of sources to find out about the past and ask questions.'],
      lessons: [
        {
          id: 'xl-ps3-hist-evidence',
          title: 'Asking questions about the past',
          subtitle: 'Sources, clues and evidence',
          objective: 'Use different types of sources to find out about the past, ask good questions and explain what a source tells us.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Source', meaning: 'Anything from the past that historians can study, such as a letter, a coin or a photograph.' },
            { term: 'Evidence', meaning: 'Information from a source that answers a question about the past.' },
            { term: 'Artefact', meaning: 'An object made and used by people in the past, such as a tool, a pot or a coin.' },
          ],
          flashcards: [
            fc('What is an artefact?', 'An object made and used by people in the past, such as a tool or a pot.'),
            fc('Which three questions help you judge a source?', 'Who made it? When was it made? Why was it made?'),
          ],
          pages: [
            pg('ps3-hist-evidence-1', 'teach', 'What are sources?', {
              tutorLine: 'I am Chronos. Historians are like detectives: they use clues from the past to find out what happened.',
              blocks: [
                p('A **source** is anything from the past that we can study. Historians ask questions about sources and use the answers as **evidence**. Different types of source give different clues.'),
                ul(['**Written sources:** letters, diaries, newspapers, laws and records.', '**Visual sources:** paintings, photographs, maps and drawings.', '**Physical sources:** objects called **artefacts**, such as coins, pottery, tools and buildings.', '**Oral sources:** stories and memories spoken aloud, or recordings of people talking about the past.']),
                table(['Question', 'Why it helps'], [
                  ['Who made it?', 'Shows whose point of view it gives'],
                  ['When was it made?', 'Tells you whether it is from the time of the event or written later'],
                  ['Why was it made?', 'Shows whether the maker wanted to inform, persuade or record'],
                  ['What does it tell us? What does it not tell us?', 'Shows what the source is useful for and where it has gaps'],
                ]),
                key('A source gives clues. Ask who made it, when and why. When you use those clues to answer a question about the past, they become evidence.', 'Remember'),
                tip('A source can be useful but one-sided. A diary tells you how the writer felt, but not how everyone felt.', 'Watch out'),
              ],
            }),
            pg('ps3-hist-evidence-2', 'example', 'Using sources like a historian', {
              blocks: [
                eg('A Roman coin is found in a field in Wales. What questions would a historian ask?', ['What is it? It is a coin with an emperor’s head on it.', 'When was it made? The writing on it can help date it to the Roman period.', 'How did it get here? It may have been lost, traded or buried.', 'What does it tell us? Romans used coins in Britain, and someone brought or lost this one here.'], 'A coin can show that Romans lived or traded in the area.'),
                eg('Two people describe the same school trip. One says “the best day ever”, the other says “it rained all day”. How do you weigh them?', ['Both are oral or written accounts from people who were there.', 'The first describes feelings; the second describes the weather.', 'Both can be true at the same time, because they describe different things.', 'A historian compares both with other evidence, such as a weather report or a photograph.'], 'Both are useful, but each gives only one person’s view.'),
                tip('Compare two sources about the same event. Where they agree, you can be more confident. Where they differ, ask why.', 'Quick tip'),
              ],
            }),
            pg('ps3-hist-evidence-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-hist-evidence-p1', 'Which of these is a physical source from the past?', ['A diary', 'A Roman coin', 'A photograph', 'A newspaper'], 1, 'A Roman coin is an object made and used in the past, so it is a physical source, also called an artefact.'),
                tf('xq-ps3-hist-evidence-p2', 'Asking who made a source and why helps us judge how useful it is.', true, 'Knowing who made it and why shows whose point of view it gives and whether it may be one-sided.'),
                fill('xq-ps3-hist-evidence-p3', 'An object made and used by people in the past, such as a pot or a tool, is called an [[1]].', [['artefact', 'artifact']], 'An artefact is an object made by people in the past, such as a pot, tool or coin.'),
              ],
            }),
            pg('ps3-hist-evidence-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-hist-evidence-q1', 'Why should a historian ask “when was this made?” about a source?', ['To know its date and whether it is from the time of the event', 'To find out its price', 'To see how heavy it is', 'To know what colour it is'], 0, 'The date helps a historian judge whether the source was made at the time of the event or later.'),
                match('xq-ps3-hist-evidence-q2', 'Match each type of source to its example.', ['Written source', 'Visual source', 'Oral source'], ['A recording of a grandparent’s memories', 'A letter from long ago', 'A photograph of a street in 1900'], [1, 2, 0], 'A letter is written, a photograph is visual, and a recording of memories is oral.'),
                fill('xq-ps3-hist-evidence-q3', 'Letters, photographs and coins from the past can all be used as [[1]] about the past.', [['evidence', 'sources']], 'Sources like letters, photographs and coins give evidence about the past.'),
              ],
              blocks: [key('Sources include written, visual, physical and oral evidence. Ask who made a source, when and why to judge how useful it is.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Evidence and sources',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-hist-evidence-c1', 'Which question helps you think about a source like a historian?', ['How much does it cost today?', 'Who made it and why?', 'What is its favourite colour?', 'Is it older than my shoes?'], 1, 'Who made it and why are key questions for judging a source’s purpose and usefulness.'),
          tf('xq-ps3-hist-evidence-c2', 'Some sources only tell one person’s point of view.', true, 'A diary or letter shows the views of its writer, not everyone’s.'),
          order('xq-ps3-hist-evidence-c3', 'Put these sources in time order, oldest first.', ['A photograph taken in 1950', 'A Roman coin from about 80 CE', 'A newspaper from 1914'], [1, 2, 0], '80 CE is the earliest, then 1914, then 1950.'),
          fill('xq-ps3-hist-evidence-c4', 'Something from the past that historians can study for clues is called a [[1]].', [['source', 'primary source']], 'A source is anything from the past that historians can study.'),
        ],
      },
      booster: [
        mcq('xq-ps3-hist-evidence-b1', 'Which of these is an oral source?', ['A diary', 'A photograph', 'A recording of someone talking about their memories', 'A coin'], 2, 'A recording of someone speaking about the past is an oral source.'),
        tf('xq-ps3-hist-evidence-b2', 'An artefact is something made by people, such as a tool or a pot.', true, 'Artefacts are objects made and used by people in the past.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-history',
    topic: {
      id: 'ps3-hist-events',
      title: 'People, events and change',
      strand: 'Chronology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Place events and people on timelines and explain why they were significant, using clear reasons.',
      objectives: ['Place events and people in chronological order and explain why they were significant.'],
      lessons: [
        {
          id: 'xl-ps3-hist-events',
          title: 'Timelines and why events matter',
          subtitle: 'Chronology and significance',
          objective: 'Place events and people in chronological order and explain why they were significant.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Chronology', meaning: 'Putting events in the order in which they happened.' },
            { term: 'Century', meaning: 'A period of 100 years.' },
            { term: 'Significance', meaning: 'Importance. A significant event or person made a big difference or is remembered for a good reason.' },
          ],
          flashcards: [
            fc('How many years are in a century?', '100 years.'),
            fc('Give one reason why a person might be called significant.', 'They changed many people’s lives, changed how people think, or are still remembered today.'),
          ],
          pages: [
            pg('ps3-hist-events-1', 'teach', 'Time order and significance', {
              tutorLine: 'I am Chronos. Let us put events in time order and work out why some matter more than others.',
              blocks: [
                p('**Chronology** means putting events in the order they happened, from earliest to latest. A **timeline** shows this order as a line, with the earliest date on the left and the latest on the right. A **decade** is 10 years and a **century** is 100 years.'),
                p('Not every event or person is equally important. Historians say an event or person is **significant** when there are good reasons. A significant person or event might:'),
                ul(['change the lives of many people,', 'change how people think or believe,', 'have results that last a long time,', 'or still be remembered and studied today.']),
                key('Explain significance with reasons, not just feelings: “It was significant because it changed … for many people.”', 'Remember'),
                tip('A common mistake is thinking someone was significant only because they were famous. Always give a reason about the change they made.', 'Watch out'),
              ],
            }),
            pg('ps3-hist-events-2', 'example', 'Working with timelines', {
              blocks: [
                eg('Put these events on a timeline from earliest to latest: the Battle of Hastings (1066), the first Moon landing (1969), the Great Fire of London (1666).', ['Compare the dates: 1066, 1666 and 1969.', '1066 is the smallest year, so it comes first.', '1666 comes next, then 1969.', 'Timeline: 1066 → 1666 → 1969.'], 'Battle of Hastings, Great Fire of London, Moon landing.'),
                eg('Why was the first Moon landing in 1969 significant?', ['It was the first time people walked on another world.', 'Millions of people watched it on television and it changed how people thought about space.', 'It led to new technology and is still remembered today.', 'So it was significant because it changed what people believed was possible.'], 'It was the first time humans walked on the Moon and it changed how people saw the world.'),
                tip('When you compare dates, remember that a bigger number is not always later: 1066 comes before 1666.', 'Quick tip'),
              ],
            }),
            pg('ps3-hist-events-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-hist-events-p1', 'How many years are in a century?', ['10', '50', '100', '1,000'], 2, 'A century is a period of 100 years.'),
                tf('xq-ps3-hist-events-p2', 'Chronological order means putting events in the order they happened, from earliest to latest.', true, 'Chronology is time order, with the earliest events first.'),
                fill('xq-ps3-hist-events-p3', 'A period of ten years is called a [[1]].', [['decade']], 'A decade is ten years.'),
              ],
            }),
            pg('ps3-hist-events-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-hist-events-q1', 'Which of these happened first?', ['The Second World War (1939–1945)', 'The building of the Great Pyramid in ancient Egypt', 'The first Moon landing (1969)', 'The First World War (1914–1918)'], 1, 'The Great Pyramid was built thousands of years ago, long before either world war or the Moon landing.'),
                order('xq-ps3-hist-events-q2', 'Put these events in chronological order, earliest first.', ['The first Moon landing, 1969', 'The Great Fire of London, 1666', 'The Battle of Hastings, 1066'], [2, 1, 0], '1066 is earliest, then 1666, then 1969.'),
                fill('xq-ps3-hist-events-q3', 'An event or person that changed many people’s lives and is still remembered can be described as [[1]].', [['significant', 'important']], 'Significant means important because of the difference it made.'),
              ],
              blocks: [key('Chronology is time order. A decade is 10 years and a century is 100 years. Significant people and events changed lives or ideas and are still remembered.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: People, events and change',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-hist-events-c1', 'Which of these is the best reason to call an event significant?', ['It was shown on television.', 'It changed the way many people lived.', 'It happened on a Tuesday.', 'It was difficult to spell.'], 1, 'An event is significant when it made a real difference to many people’s lives.'),
          tf('xq-ps3-hist-events-c2', 'A timeline shows events in the order they happened.', true, 'A timeline is a line marked with dates that shows events in time order.'),
          match('xq-ps3-hist-events-c3', 'Match each period of time to its length.', ['A decade', 'A century', 'A millennium'], ['100 years', '1,000 years', '10 years'], [2, 0, 1], 'A decade is 10 years, a century is 100 years and a millennium is 1,000 years.'),
          fill('xq-ps3-hist-events-c4', 'A person or event from the past that is thought to be important is said to be [[1]].', [['significant', 'important']], 'Significant means important because of the difference it made.'),
        ],
      },
      booster: [
        mcq('xq-ps3-hist-events-b1', 'Which date is the latest?', ['1066', '1215', '1485', '1348'], 2, '1485 is the largest year, so it is the latest date.'),
        tf('xq-ps3-hist-events-b2', 'Putting events in order by date is called chronological order.', true, 'Chronological order means putting events in the order in which they happened.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-geography',
    topic: {
      id: 'ps3-geog-places',
      title: 'Places and environments',
      strand: 'Place knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read maps with keys, scale and grid references, and describe the physical and human features of places.',
      objectives: ['Locate places using maps and describe their physical and human features.'],
      lessons: [
        {
          id: 'xl-ps3-geog-places',
          title: 'Reading maps and describing places',
          subtitle: 'Locate places and describe physical and human features',
          objective: 'Use a map key, compass directions and grid references, and describe the physical and human features of a place.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Physical feature', meaning: 'A natural feature of a place, such as a mountain, river, forest or beach.' },
            { term: 'Human feature', meaning: 'A feature made or changed by people, such as a city, road, bridge or farm.' },
            { term: 'Grid reference', meaning: 'Numbers on a map that help you find an exact place.' },
          ],
          flashcards: [
            fc('Which do you read first in a four-figure grid reference?', 'The eastings (numbers along the bottom), then the northings (numbers up the side).'),
            fc('Give two examples of physical features.', 'For example: mountains, rivers, beaches, forests and lakes.'),
          ],
          pages: [
            pg('ps3-geog-places-1', 'teach', 'Finding places on maps', {
              tutorLine: 'I am Terra. Maps help us find places and describe what they are like.',
              blocks: [
                p('A map shows a place from above. A **key** explains what the symbols mean. A **scale** tells you how real distances match distances on the map. A **compass** shows direction: north, east, south and west, with north usually at the top.'),
                p('**Grid references** help you pinpoint a place. On a map with grid lines, read the numbers along the bottom first (the **eastings**) and then the numbers up the side (the **northings**). Remember: “along the corridor, then up the stairs”.'),
                table(['Feature', 'Physical or human?', 'Examples'], [
                  ['Physical', 'Natural, not made by people', 'Mountain, river, coast, forest, lake'],
                  ['Human', 'Made or changed by people', 'City, road, bridge, farm, power station'],
                ]),
                key('Geographers describe a place by its location, physical features and human features.', 'Remember'),
                tip('A common mistake is reading the northings before the eastings. Always read along the bottom first.', 'Watch out'),
              ],
            }),
            pg('ps3-geog-places-2', 'example', 'Reading and describing', {
              blocks: [
                eg('How do you describe the location of a town on a map?', ['Say which part of the map or country it is in: “in the north-west” or “on the coast”.', 'Give a nearby physical feature: “beside a river” or “between two hills”.', 'Give its grid reference: read the eastings first, then the northings.', 'Mention human features: “it has a harbour and two main roads”.'], 'In the north-west, beside a river, with a harbour and two main roads.'),
                eg('Use the compass to say which way a town is from a river.', ['Find the river on the map.', 'Find the town.', 'Draw a line from the river to the town.', 'If the town is to the right of the river, it is east of the river.'], 'The town is east of the river.'),
                tip('When you describe a place, start with the big picture, then add details.', 'Quick tip'),
              ],
            }),
            pg('ps3-geog-places-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-geog-places-p1', 'Which of these is a human feature?', ['A river', 'A mountain', 'A bridge', 'A beach'], 2, 'A bridge is built by people, so it is a human feature.'),
                tf('xq-ps3-geog-places-p2', 'On a map, north is usually at the top.', true, 'By convention most maps put north at the top.'),
                fill('xq-ps3-geog-places-p3', 'A mountain range and a river are examples of [[1]] features.', [['physical', 'natural']], 'Mountains and rivers are natural, so they are physical features.'),
              ],
            }),
            pg('ps3-geog-places-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-geog-places-q1', 'In a four-figure grid reference, which do you read first?', ['Northings (numbers up the side)', 'The title of the map', 'Eastings (numbers along the bottom)', 'The scale bar'], 2, 'You read along the bottom (eastings) first, then up the side (northings).'),
                order('xq-ps3-geog-places-q2', 'Put the compass points in clockwise order, starting from north.', ['East', 'South', 'West', 'North'], [3, 0, 1, 2], 'Going clockwise from north gives north, east, south, west.'),
                fill('xq-ps3-geog-places-q3', 'A road, a town and a factory are examples of [[1]] features.', [['human', 'man-made', 'manmade']], 'Roads, towns and factories are made by people, so they are human features.'),
              ],
              blocks: [key('Maps use keys, scales, compass directions and grid references. Places have physical features, which are natural, and human features, which are made by people.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Places and environments',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-geog-places-c1', 'What is the job of a map key?', ['It tells you the title of the map', 'It explains what the symbols on the map mean', 'It opens a lock', 'It shows the direction you are facing'], 1, 'A map key explains the meaning of the symbols used on the map.'),
          tf('xq-ps3-geog-places-c2', 'Wales is to the west of England on a map of the United Kingdom.', true, 'Wales lies on the western side of Great Britain, next to England.'),
          match('xq-ps3-geog-places-c3', 'Match each word to its meaning.', ['Physical feature', 'Human feature', 'Symbol'], ['A feature made by people, such as a road', 'A natural feature such as a mountain', 'A small picture or sign on a map that stands for something'], [1, 0, 2], 'A physical feature is natural, a human feature is made by people, and a symbol is a sign on a map.'),
          fill('xq-ps3-geog-places-c4', 'A line drawn on a map to show a river is usually coloured [[1]].', [['blue']], 'Rivers and other water features are usually shown in blue on maps.'),
        ],
      },
      booster: [
        mcq('xq-ps3-geog-places-b1', 'Which compass direction is opposite north?', ['East', 'West', 'South', 'North-east'], 2, 'South is the opposite direction to north.'),
        tf('xq-ps3-geog-places-b2', 'Scale on a map helps you work out real distances.', true, 'The scale compares a distance on the map with the real distance on the ground.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-geography',
    topic: {
      id: 'ps3-geog-interaction',
      title: 'People and the environment',
      strand: 'Human and physical geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore how people use and change environments, the effects of these changes, and ways to protect the environment.',
      objectives: ['Explore how people interact with environments and change landscapes.'],
      lessons: [
        {
          id: 'xl-ps3-geog-interaction',
          title: 'How people change the land',
          subtitle: 'Living with, using and protecting environments',
          objective: 'Explain how people use and change environments, describe their effects, and name ways to look after the environment.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Environment', meaning: 'The natural world around us, including the land, water, air, plants and animals.' },
            { term: 'Settlement', meaning: 'A place where people live, such as a village, town or city.' },
            { term: 'Conservation', meaning: 'Looking after natural environments so they stay healthy for the future.' },
          ],
          flashcards: [
            fc('What is a settlement?', 'A place where people live, such as a village, town or city.'),
            fc('What is conservation?', 'Looking after natural environments so that they stay healthy for the future.'),
          ],
          pages: [
            pg('ps3-geog-interaction-1', 'teach', 'Living with the land', {
              tutorLine: 'I am Terra. People use the land every day, and those choices change the environment.',
              blocks: [
                p('People depend on the **environment** for food, water, materials, energy and space to live. We change it in many ways: building houses, roads and factories; farming fields; making reservoirs; and cutting down forests.'),
                ul(['**Settlements:** villages, towns and cities grow where there is water, flat land, good soil and routes to other places.', '**Farming:** land is cleared and fields are used to grow crops and keep animals.', '**Energy and industry:** quarries, power stations and wind farms change the landscape.', '**Tourism and leisure:** footpaths, car parks and visitor centres are built so people can enjoy the countryside.']),
                p('These changes bring benefits such as homes, jobs, food and energy. They can also cause problems, such as loss of animal habitats, pollution, flooding and soil erosion.'),
                key('People need the environment, and the environment is changed by people. Geographers weigh up both the benefits and the problems of a change.', 'Remember'),
                tip('A common mistake is thinking only wild land is an environment. Farmland, towns and cities are environments too.', 'Watch out'),
              ],
            }),
            pg('ps3-geog-interaction-2', 'example', 'Weighing up change', {
              blocks: [
                eg('A new housing estate is planned on a field. What are the benefits and the problems?', ['Benefit: more homes for families, which may reduce crowding.', 'Benefit: new jobs and a new road for people living there.', 'Problem: the field is lost as a habitat for insects, birds and small animals.', 'Problem: more traffic and rainwater running off roofs and roads, which can add to flooding.'], 'Benefits: homes and jobs. Problems: habitat loss, more traffic and flood risk.'),
                eg('How can a forest be protected while people still use it?', ['Set aside areas where trees are not cut down, so wildlife can live there.', 'Plant new trees to replace the ones that are cut down.', 'Make footpaths so visitors stay on the path and do not harm plants.', 'Protect streams and rivers from mud and pollution.'], 'Conservation, replanting and careful visitor management protect the forest.'),
                tip('For a balanced answer, give at least one benefit and one problem, then say what could be done to reduce the problems.', 'Quick tip'),
              ],
            }),
            pg('ps3-geog-interaction-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-geog-interaction-p1', 'Which of these is a way people can help protect the environment?', ['Littering', 'Planting trees', 'Leaving taps running', 'Burning rubbish in the garden'], 1, 'Planting trees creates habitats and helps absorb carbon dioxide, which protects the environment.'),
                tf('xq-ps3-geog-interaction-p2', 'Building a new road can change the environment for plants and animals.', true, 'A new road removes plants and can split habitats, so plants and animals are affected.'),
                fill('xq-ps3-geog-interaction-p3', 'A place where people live, such as a village or a town, is called a [[1]].', [['settlement', 'town', 'village', 'city']], 'A settlement is a place where people live, such as a village, town or city.'),
              ],
            }),
            pg('ps3-geog-interaction-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-geog-interaction-q1', 'What is deforestation?', ['Planting trees in a forest', 'The cutting down of large areas of forest', 'Building a new river', 'A type of weather'], 1, 'Deforestation means clearing large areas of forest.'),
                match('xq-ps3-geog-interaction-q2', 'Match each action to its effect.', ['Deforestation', 'Planting trees', 'Renewable energy'], ['Slows climate change by cutting emissions', 'Can cause soil erosion and habitat loss', 'Helps absorb carbon dioxide and provides homes for wildlife'], [1, 2, 0], 'Deforestation causes erosion and habitat loss, planting trees absorbs carbon dioxide and creates habitats, and renewable energy cuts emissions.'),
                fill('xq-ps3-geog-interaction-q3', 'Looking after natural environments so they stay healthy for the future is called [[1]].', [['conservation', 'protecting', 'protection']], 'Conservation means protecting and caring for the environment.'),
              ],
              blocks: [key('People use environments for homes, food, energy and leisure. Changes bring benefits and problems, and conservation helps protect environments for the future.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: People and the environment',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-geog-interaction-c1', 'Which of these is a benefit of building a new housing estate on farmland?', ['More homes for people', 'More farmland', 'Fewer roads', 'No change at all'], 0, 'A housing estate provides homes for people, which is a benefit.'),
          tf('xq-ps3-geog-interaction-c2', 'People and the environment can affect each other.', true, 'People depend on the environment and change it, and those changes affect people in turn.'),
          order('xq-ps3-geog-interaction-c3', 'Put these steps of a decision about building a dam in order.', ['Decide whether to build the dam', 'Collect information about the river and wildlife', 'Part of the valley floods to form a reservoir'], [1, 0, 2], 'First collect information, then make the decision, and then the valley floods to form the reservoir.'),
          fill('xq-ps3-geog-interaction-c4', 'Cutting down forests can cause soil to be washed away by rain, which is called soil [[1]].', [['erosion']], 'Soil erosion is the wearing away of soil, often by rain or wind.'),
        ],
      },
      booster: [
        mcq('xq-ps3-geog-interaction-b1', 'Which activity uses land most directly?', ['Farming', 'Writing', 'Reading a map', 'Watching clouds'], 0, 'Farming uses the land to grow crops and keep animals.'),
        tf('xq-ps3-geog-interaction-b2', 'Recycling materials helps reduce the waste people send to landfill.', true, 'Recycling turns used materials into new products, so less waste goes to landfill.'),
      ],
    },
  },
];
