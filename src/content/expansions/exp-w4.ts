import { eg, fc, fill, key, match, mcq, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Wales Progression Step 3 Computing, Art and Music, plus Progression Step 4 English, Biology and Chemistry.
 */
export const expW4: TopicExpansion[] = [
  {
    courseId: 'wales-ps3-computing',
    topic: {
      id: 'ps3-comp-programming',
      title: 'Programming and algorithms',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Write algorithms with sequence, selection and repetition, and find and fix errors in simple programs.',
      objectives: ['Design, write and debug simple programs using sequence, selection and repetition.'],
      lessons: [
        {
          id: 'xl-ps3-comp-programming',
          title: 'Algorithms in action',
          subtitle: 'Sequence, selection, repetition and debugging',
          objective: 'Plan an algorithm, use selection and loops in a program, and find and fix simple errors.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A clear, step-by-step set of instructions for solving a problem.' },
            { term: 'Sequence', meaning: 'Instructions carried out in order, one after another.' },
            { term: 'Debugging', meaning: 'Finding and fixing errors in a program.' },
          ],
          flashcards: [
            fc('What is an algorithm?', 'A step-by-step set of instructions for solving a problem.'),
            fc('Which control structure repeats steps?', 'Repetition (iteration), using a loop.'),
          ],
          pages: [
            pg('ps3-comp-programming-1', 'teach', 'Algorithms and control structures', {
              tutorLine: 'I am Byte. An algorithm is a plan. A program is that plan written so a computer can run it.',
              blocks: [
                p('An **algorithm** is a clear list of steps that solves a problem. A recipe is an algorithm for cooking. A program is an algorithm written in a language a computer can follow.'),
                table(['Control structure', 'What it does', 'Example'], [
                  ['Sequence', 'Runs steps in order, one after another', 'Ask for two numbers, then add them'],
                  ['Selection', 'Chooses between paths using if… then… else', 'If the password is correct, open the door'],
                  ['Repetition', 'Repeats steps using a loop', 'While the plate is dirty, wash it'],
                ]),
                p('Good algorithms are clear and have a definite end. When a program goes wrong, you **debug** it: read the code, find the step that causes the problem, fix it and test again.'),
                key('Sequence, selection and repetition are the three basic control structures in every program.', 'Remember'),
                tip('Plan on paper or with a flowchart first. Fixing a plan is much easier than fixing a finished program.', 'Tip'),
              ],
            }),
            pg('ps3-comp-programming-2', 'example', 'Planning and fixing', {
              blocks: [
                eg('Write an algorithm for getting ready for school', ['Start with the first thing you do: get out of bed.', 'Then list the next steps in order: wash, get dressed, eat breakfast, pack your bag.', 'Check that the steps are in the right order and that there is a clear end: leave for school.'], 'An ordered list of clear, separate steps.'),
                eg('Which structure is used in "While there is a dirty plate, wash it"?', ['The same step is repeated again and again.', 'The step repeats while a condition is still true.', 'So this is repetition, using a loop.'], 'Repetition (a loop).'),
                tip('If a program runs but gives the wrong answer, look for a logic error such as the wrong sign, the wrong order or the wrong condition.', 'Quick tip'),
              ],
            }),
            pg('ps3-comp-programming-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-comp-programming-p1', 'Which control structure repeats a set of instructions?', ['Sequence', 'Selection', 'Repetition', 'Input'], 2, 'Repetition, also called iteration, repeats instructions using a loop.'),
                tf('xq-ps3-comp-programming-p2', 'A program that checks whether a number is even, and only shows a message if it is, uses selection.', true, 'The if… statement chooses whether to run the message, which is selection.'),
                fill('xq-ps3-comp-programming-p3', 'Finding and fixing errors in a program is called [[1]].', [['debugging']], 'Debugging means finding errors and fixing them so the program works correctly.'),
              ],
            }),
            pg('ps3-comp-programming-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-comp-programming-q1', 'A program asks for a password and opens the door only if it is correct. Which structure does it use?', ['Sequence only', 'Selection', 'Repetition only', 'Output'], 1, 'The if… statement decides between two paths, which is selection.'),
                fill('xq-ps3-comp-programming-q2', 'A step-by-step set of instructions for solving a problem is called an [[1]].', [['algorithm']], 'An algorithm is a clear plan that solves a problem step by step.'),
                mcq('xq-ps3-comp-programming-q3', 'What happens when a program has a logic error?', ['The program will not run at all', 'The program runs but gives the wrong result', 'The computer switches off', 'The program runs twice as fast'], 1, 'A logic error lets the program run, but the result is wrong because the steps or conditions are incorrect.'),
              ],
              blocks: [key('Plan algorithms with sequence, selection and repetition, and debug by testing and fixing each error you find.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Programming and algorithms',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-comp-programming-c1', 'In a recipe, “while the mixture is lumpy, keep stirring” uses which control structure?', ['Sequence', 'Selection', 'Repetition', 'Variable'], 2, 'The stirring repeats while a condition is true, so it is repetition.'),
          tf('xq-ps3-comp-programming-c2', 'Sequence means instructions are carried out in order, one after another.', true, 'Sequence is the control structure that runs steps in order.'),
          order('xq-ps3-comp-programming-c3', 'Put the steps of a simple adding program in the correct order.', ['Output the answer', 'Get two numbers from the user', 'Add the numbers together'], [1, 2, 0], 'First get the input numbers, then add them, then output the answer.'),
          fill('xq-ps3-comp-programming-c4', 'A named store that holds a value which can change while a program runs is called a [[1]].', [['variable']], 'A variable is a named store for a value that can change.'),
        ],
      },
      booster: [
        mcq('xq-ps3-comp-programming-b1', 'Which of these is an example of sequence?', ['If it rains, take a coat', 'Put on socks, then shoes', 'While the kettle boils, wait', 'Repeat 3 times'], 1, 'Putting on socks and then shoes follows one step after another in order, which is sequence.'),
        tf('xq-ps3-comp-programming-b2', 'A loop is used to repeat instructions.', true, 'A loop repeats instructions, which is repetition.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-computing',
    topic: {
      id: 'ps3-comp-systems',
      title: 'Data, systems and safety',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Collect and present data in tables and charts, explain how the internet sends data, and stay safe online.',
      objectives: ['Collect and present data, explain how the internet works and use technology safely.'],
      lessons: [
        {
          id: 'xl-ps3-comp-systems',
          title: 'Data, networks and online safety',
          subtitle: 'Tables, charts, the internet and staying safe',
          objective: 'Present data as a table or chart, describe how the internet sends data, and follow safe online habits.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Data', meaning: 'Facts and figures collected to answer a question.' },
            { term: 'Network', meaning: 'Two or more computers joined together to share data and devices.' },
            { term: 'Phishing', meaning: 'A scam message that tries to trick you into giving personal details.' },
          ],
          flashcards: [
            fc('What should you do with a suspicious link in an email?', 'Do not click it. Show it to a trusted adult.'),
            fc('What is a network?', 'Two or more computers joined together to share data and devices.'),
          ],
          pages: [
            pg('ps3-comp-systems-1', 'teach', 'Data, networks and safety', {
              tutorLine: 'I am Byte. Let us turn data into clear charts, see how the internet works and learn to stay safe online.',
              blocks: [
                p('**Data** is raw information such as numbers, words, pictures or sound. When we collect data, we present it in a table or chart so that patterns are easy to see.'),
                table(['Chart type', 'Best for', 'Example'], [
                  ['Bar chart', 'Comparing amounts in different groups', 'Favourite fruit in a class'],
                  ['Pie chart', 'Showing parts of a whole', 'How a class travels to school'],
                  ['Line graph', 'Showing change over time', 'Temperature for each day of a week'],
                ]),
                p('The **internet** is a huge network of networks. When you send data, it is split into small pieces called **packets**. Each packet can take a different route. **Routers** direct the packets, and **servers** store websites and send pages to your device. At the end, the packets are put back in the right order.'),
                key('Keep personal information private, use strong passwords, and tell a trusted adult if something online worries you.', 'Online safety'),
                tip('A phishing message often asks for personal details urgently, such as “Click now or your account will close!”. Do not click the link.', 'Watch out'),
              ],
            }),
            pg('ps3-comp-systems-2', 'example', 'Choosing charts and following data', {
              blocks: [
                eg('Which chart should show the favourite animals of 30 pupils?', ['The data compares groups (each animal).', 'A bar chart makes it easy to compare amounts between groups.', 'A pie chart would show each animal as a share of the whole class.'], 'A bar chart.'),
                eg('What happens when you open a website?', ['Your device sends a request for the page.', 'The request travels across the internet in packets, directed by routers.', 'The server sends the page back in packets.', 'Your browser puts the packets in order and shows the page.'], 'Request → packets → server → page.'),
                tip('Label every chart with a title and the names of what each bar or slice shows.', 'Quick tip'),
              ],
            }),
            pg('ps3-comp-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-comp-systems-p1', 'Which chart is best to show how the temperature changed each day for a week?', ['Pie chart', 'Bar chart', 'Line graph', 'A list of numbers'], 2, 'A line graph shows how a value changes over time, such as daily temperature.'),
                tf('xq-ps3-comp-systems-p2', 'Personal information such as your home address should not be shared with strangers online.', true, 'Personal information could be used to find or harm you, so keep it private.'),
                fill('xq-ps3-comp-systems-p3', 'Small pieces that data is split into when it travels across the internet are called [[1]].', [['packets']], 'Data is split into packets that travel by different routes and are joined back together.'),
              ],
            }),
            pg('ps3-comp-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-comp-systems-q1', 'What does a router do?', ['Stores your photos', 'Directs packets of data to their destination', 'Prints documents', 'Creates passwords'], 1, 'A router directs packets of data between networks to reach their destination.'),
                fill('xq-ps3-comp-systems-q2', 'A scam message that tries to trick you into giving personal details is called [[1]].', [['phishing']], 'Phishing is a scam that tricks people into giving personal details or passwords.'),
                mcq('xq-ps3-comp-systems-q3', 'You get an email saying you have won a prize and must click a link now. What is the safest action?', ['Click the link quickly', 'Reply with your password', 'Do not click and tell a trusted adult', 'Share the email with friends to test it'], 2, 'Emails that create urgency to make you click are a warning sign. Do not click and tell a trusted adult.'),
              ],
              blocks: [key('Choose charts that suit the data, remember that the internet moves data in packets, and keep personal details private.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Data, systems and safety',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-comp-systems-c1', 'Which chart is best to show how pupils in a class travel to school as parts of one whole?', ['Line graph', 'Pie chart', 'Number line', 'Scatter graph'], 1, 'A pie chart shows the parts of a whole, such as shares of a class.'),
          tf('xq-ps3-comp-systems-c2', 'A strong password should include upper and lower case letters, numbers and symbols if allowed.', true, 'Longer passwords with a mix of characters are harder to guess or crack.'),
          match('xq-ps3-comp-systems-c3', 'Match each term to its meaning.', ['Router', 'Server', 'Packet'], ['A small piece of data sent across a network', 'A computer that stores websites and sends pages to devices', 'A device that directs data between networks'], [2, 0, 1], 'A router directs data between networks, a server stores websites and sends pages, and a packet is a small piece of data.'),
          fill('xq-ps3-comp-systems-c4', 'Computers joined together to share data and devices form a [[1]].', [['network']], 'A network is two or more computers joined together to share data and devices.'),
        ],
      },
      booster: [
        mcq('xq-ps3-comp-systems-b1', 'Which of these is safe to share with a stranger in an online game?', ['Your home address', 'Your school name and password', 'Your nickname in the game', 'Your phone number'], 2, 'A nickname does not reveal personal details, so it is the safest choice.'),
        tf('xq-ps3-comp-systems-b2', 'Data sent across the internet travels in small packets.', true, 'The internet splits data into packets that travel by different routes and are rejoined at the end.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-art',
    topic: {
      id: 'ps3-art-create',
      title: 'Creating and evaluating art',
      strand: 'Creating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Develop ideas using drawing, colour, tone and texture, then evaluate your work using the language of art.',
      objectives: ['Develop creative ideas using a range of techniques, materials and processes.', 'Evaluate creative work using the language of art.'],
      lessons: [
        {
          id: 'xl-ps3-art-create',
          title: 'Creating art and talking about it',
          subtitle: 'Ideas, techniques and evaluation',
          objective: 'Plan and make a piece of art using suitable techniques, and evaluate it with the language of art.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Medium', meaning: 'The material or tool an artist uses, such as pencil, paint or clay.' },
            { term: 'Texture', meaning: 'How a surface looks or feels, such as rough, smooth or bumpy.' },
            { term: 'Composition', meaning: 'The way the parts of an artwork are arranged.' },
          ],
          flashcards: [
            fc('What is a medium in art?', 'The material or tool used, such as pencil, paint or clay.'),
            fc('What does composition mean?', 'How the parts of an artwork are arranged.'),
          ],
          pages: [
            pg('ps3-art-create-1', 'teach', 'Ideas, elements and evaluation', {
              tutorLine: 'I am Pixel. Every artist starts with an idea, tries things out, and then asks what works and what to improve.',
              blocks: [
                p('Artists begin with an **idea** or a starting point, such as an object, a memory or a theme. In a sketchbook they try out quick small drawings, test different **media** (materials) and choose the best one to develop into a finished piece.'),
                table(['Element of art', 'What it means', 'Example'], [
                  ['Line', 'A mark that can be straight, curved, thick or thin', 'An outline of a face'],
                  ['Tone', 'How light or dark something is', 'Shading the shadow side of an apple'],
                  ['Colour', 'Hues such as red, blue and yellow, and how they mix', 'Mixing blue and yellow to make green'],
                  ['Texture', 'How a surface looks or feels', 'Rough bark or smooth glass'],
                  ['Shape and form', 'Flat shapes and 3D forms', 'A circle and a sphere'],
                ]),
                key('To evaluate art, describe what you see, explain how the elements are used, and say what works and what you would change.', 'Remember'),
                tip('A strong evaluation uses the language of art: “The dark tone on one side makes the object look solid,” not just “It is good”.', 'Tip'),
              ],
            }),
            pg('ps3-art-create-2', 'example', 'Building tone and evaluating', {
              blocks: [
                eg('How do you shade a sphere with pencil?', ['Draw a light circle outline.', 'Use the side of the pencil for soft, light tone across the middle.', 'Press harder on the side away from the light for a dark shadow.', 'Keep a small light area where the light hits.'], 'A sphere with dark and light tone that looks solid.'),
                eg('Evaluate a pencil drawing of a pear', ['Describe: a pencil drawing of a pear on plain paper.', 'Analyse: dark tone on one side creates a shadow, and the outline is smooth.', 'Evaluate: the shadow makes the pear look solid; next time soften the edge of the shadow.'], 'A clear evaluation with one improvement.'),
                tip('Layering light pencil strokes over each other builds tone slowly and gives you more control.', 'Quick tip'),
              ],
            }),
            pg('ps3-art-create-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-art-create-p1', 'Which word describes how a surface looks or feels, such as rough or smooth?', ['Tone', 'Texture', 'Composition', 'Line'], 1, 'Texture is how a surface looks or feels.'),
                tf('xq-ps3-art-create-p2', 'Tone means how light or dark a part of an artwork is.', true, 'Tone describes how light or dark a colour or area is.'),
                fill('xq-ps3-art-create-p3', 'A material or tool that an artist uses, such as paint or clay, is called a [[1]].', [['medium']], 'A medium is the material or tool an artist uses.'),
              ],
            }),
            pg('ps3-art-create-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-art-create-q1', 'What is composition?', ['The frame around a picture', 'The way parts of an artwork are arranged', 'The price of the materials', 'A type of paintbrush'], 1, 'Composition is how the parts of an artwork are arranged.'),
                fill('xq-ps3-art-create-q2', 'When you judge how well an artwork works and say how to improve it, you [[1]] it.', [['evaluate']], 'Evaluating means judging how well the work succeeds and suggesting improvements.'),
                mcq('xq-ps3-art-create-q3', 'Which is the best example of evaluating art using the language of art?', ['I like it because it is good.', 'The dark contrast in tone makes the object stand out and look solid.', 'I copied it from my friend.', 'It took a long time.'], 1, 'This evaluation names an element of art (contrast in tone) and explains its effect.'),
              ],
              blocks: [key('Artists use line, tone, colour, texture, shape and form, and evaluate their work by describing, analysing and suggesting improvements.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating and evaluating art',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-art-create-c1', 'Which group lists elements of art?', ['Plastic, metal and wood', 'Line, tone, colour, texture, shape and form', 'Paint, brushes and canvas', 'Pencil, rubber and ruler'], 1, 'Line, tone, colour, texture, shape and form are elements of art; the other groups are materials or tools.'),
          tf('xq-ps3-art-create-c2', 'Trying several small rough drawings helps artists test ideas before making a final piece.', true, 'Small trials let artists compare ideas quickly and choose the best one.'),
          mcq('xq-ps3-art-create-c3', 'A painting feels rough to the touch. Which element of art is the artist mainly using?', ['Tone', 'Texture', 'Form', 'Composition'], 1, 'Texture is how a surface looks or feels, such as rough or smooth.'),
          fill('xq-ps3-art-create-c4', 'How light or dark a colour is is called its [[1]].', [['tone', 'value']], 'Tone describes how light or dark a colour or area is.'),
        ],
      },
      booster: [
        mcq('xq-ps3-art-create-b1', 'Which medium is best for modelling a small pot?', ['Watercolour paint', 'Clay', 'Pencil', 'Chalk'], 1, 'Clay is soft and can be shaped, so it is used for modelling pots and sculptures.'),
        tf('xq-ps3-art-create-b2', 'Evaluating your artwork includes saying what went well and what you could improve.', true, 'A good evaluation says what works and what could be better next time.'),
      ],
    },
  },
  {
    courseId: 'wales-ps3-music',
    topic: {
      id: 'ps3-music-perform',
      title: 'Performing and composing',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Keep a steady pulse, perform and compose short pieces, and describe music from different traditions.',
      objectives: ['Perform and compose simple music using voices and instruments.', 'Describe and respond to music from different traditions.'],
      lessons: [
        {
          id: 'xl-ps3-music-perform',
          title: 'Performing, composing and listening',
          subtitle: 'Pulse, rhythm, pitch, tempo and dynamics',
          objective: 'Keep a steady pulse, perform a simple part, compose a short piece and describe music from different traditions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pulse', meaning: 'The steady beat that runs through the music.' },
            { term: 'Tempo', meaning: 'How fast or slow the music is played.' },
            { term: 'Dynamics', meaning: 'How loud or soft the music is.' },
          ],
          flashcards: [
            fc('What is the pulse in music?', 'The steady beat that runs through the music.'),
            fc('What does tempo mean?', 'How fast or slow the music is played.'),
          ],
          pages: [
            pg('ps3-music-perform-1', 'teach', 'The building blocks of music', {
              tutorLine: 'I am Melody. Music is built from a steady pulse, rhythms, pitches and changes in speed and loudness.',
              blocks: [
                p('The **pulse** is the steady beat in music, like a heartbeat. A **rhythm** is a pattern of long and short sounds played over the pulse. **Pitch** means how high or low a sound is.'),
                table(['Element', 'What it means'], [
                  ['Pulse', 'The steady beat that runs through the music'],
                  ['Rhythm', 'A pattern of long and short sounds'],
                  ['Pitch', 'How high or low a sound is'],
                  ['Tempo', 'How fast or slow the music is'],
                  ['Dynamics', 'How loud or soft the music is'],
                  ['Timbre', 'The sound quality of a voice or instrument'],
                ]),
                p('When you perform, count the pulse in your head to stay together with others. When you **compose**, you plan and create your own music, often by choosing a rhythm and a short melody and repeating or changing them. A simple structure such as A–B–A makes a piece sound complete.'),
                key('Pulse is the steady beat. Rhythm is the pattern of long and short sounds over it. Tempo is the speed.', 'Remember'),
                tip('A common mistake is speeding up when the music gets louder. Practise with a steady pulse first, then add dynamics.', 'Tip'),
              ],
            }),
            pg('ps3-music-perform-2', 'example', 'Clapping, describing and composing', {
              blocks: [
                eg('Clap a rhythm for four beats', ['Count the pulse aloud: 1, 2, 3, 4.', 'Clap on beats 1 and 3 only, leaving 2 and 4 silent.', 'Repeat it without stopping. The silent beats are still part of the rhythm.'], 'A rhythm is a pattern of sounds over the steady pulse.'),
                eg('Describe a lullaby', ['Listen to the tempo: it is slow and calm.', 'Listen to the dynamics: it is quiet and gentle.', 'Listen to the melody: it moves smoothly and repeats.'], 'A lullaby is slow, quiet and gentle, with a simple repeating melody.'),
                tip('To compose a short piece, start with a four-beat rhythm, add a melody using three or four pitches, then repeat and change it.', 'Quick tip'),
              ],
            }),
            pg('ps3-music-perform-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps3-music-perform-p1', 'What is the steady beat that runs through a piece of music called?', ['Tempo', 'Pitch', 'Pulse', 'Dynamics'], 2, 'The pulse is the steady beat that runs through the music.'),
                tf('xq-ps3-music-perform-p2', 'Dynamics describes whether music is loud or soft.', true, 'Dynamics is the word for how loud or soft the music is.'),
                fill('xq-ps3-music-perform-p3', 'The pattern of long and short sounds in music is called [[1]].', [['rhythm']], 'Rhythm is the pattern of long and short sounds played over the pulse.'),
              ],
            }),
            pg('ps3-music-perform-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps3-music-perform-q1', 'A drummer hits the drum harder. What changes?', ['Pitch', 'Dynamics', 'Rhythm', 'Tempo'], 1, 'Hitting harder makes the sound louder, which is a change in dynamics.'),
                fill('xq-ps3-music-perform-q2', 'The speed of the pulse in a piece of music is its [[1]].', [['tempo']], 'Tempo is how fast or slow the pulse is.'),
                mcq('xq-ps3-music-perform-q3', 'What does a composer do?', ['Performs only on a piano', 'Creates music by planning and writing it', 'Repairs musical instruments', 'Listens to the radio'], 1, 'A composer plans and creates music, which performers then play.'),
              ],
              blocks: [key('Pulse, rhythm, pitch, tempo and dynamics are the building blocks of performing and composing.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing and composing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps3-music-perform-c1', 'Which term means how high or low a sound is?', ['Tempo', 'Pitch', 'Timbre', 'Dynamics'], 1, 'Pitch is how high or low a sound is.'),
          tf('xq-ps3-music-perform-c2', 'Traditional music is passed on through families and communities as well as in written form.', true, 'Traditional music is learned by listening, singing and playing together, and is also written down.'),
          mcq('xq-ps3-music-perform-c3', 'When your class sings a round in two groups, what should you do?', ['Sing as fast as you can', 'Keep to your group’s part and hold the pulse', 'Copy the group next to you', 'Stop when the other group starts'], 1, 'Each group keeps its own part and holds the steady pulse so the round fits together.'),
          fill('xq-ps3-music-perform-c4', 'The loudness or softness of a performance is called [[1]].', [['dynamics']], 'Dynamics is how loud or soft the music is.'),
        ],
      },
      booster: [
        mcq('xq-ps3-music-perform-b1', 'Which instrument usually plays high-pitched notes?', ['A bass guitar', 'A flute', 'A tuba', 'A bass drum'], 1, 'A flute is a small wind instrument that plays high notes.'),
        tf('xq-ps3-music-perform-b2', 'A section of a song that repeats is called the chorus.', true, 'The chorus is the repeated section of a song, often the part people remember most.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-english',
    topic: {
      id: 'ps4-llc-reading',
      title: 'Reading and analysing texts',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read and compare literary and non-fiction texts, and explain how writers use language to create meaning and effect.',
      objectives: ['Read, analyse and compare a range of literary and non-fiction texts.', 'Analyse how writers use language to create meaning and effect.'],
      lessons: [
        {
          id: 'xl-ps4-llc-reading',
          title: 'Reading and analysing texts',
          subtitle: 'Language, structure and comparison',
          objective: 'Identify language techniques, explain their effect, and compare two texts with evidence from each.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Simile', meaning: 'A comparison that uses the words like or as.' },
            { term: 'Inference', meaning: 'Working out meaning that is suggested but not stated directly.' },
            { term: 'Purpose', meaning: 'The reason a writer writes a text, such as to inform, persuade or entertain.' },
          ],
          flashcards: [
            fc('What is inference?', 'Working out meaning that is implied rather than stated directly.'),
            fc('What is a simile?', 'A comparison using like or as.'),
          ],
          pages: [
            pg('ps4-llc-reading-1', 'teach', 'How writers create meaning', {
              tutorLine: 'I am Lex. Good readers notice the words a writer chooses and explain why they were chosen.',
              blocks: [
                p('Analysing a text has two steps. First, understand what the text says. Then explain **how** the writer makes you think or feel that way. To do this, quote the words, name the technique and explain the **effect** on the reader.'),
                table(['Technique', 'What it does', 'Example'], [
                  ['Simile', 'Compares using like or as', 'as quiet as a mouse'],
                  ['Metaphor', 'Says one thing is another', 'the classroom was a zoo'],
                  ['Personification', 'Gives human qualities to things', 'the wind whispered'],
                  ['Alliteration', 'Repeats the same sound at the start of nearby words', 'the bright blue boat'],
                  ['Rhetorical question', 'Asks a question for effect, not for an answer', 'Would you want to live like this?'],
                ]),
                p('Writers also use **structure** to create effects. A short sentence can make a moment feel tense or fast. A strong opening grabs attention, and a repeated phrase can make an idea seem important. In non-fiction, always think about **purpose** (why it was written) and **audience** (who it was written for).'),
                key('Point + evidence + explanation: make your point, quote the words, then explain the effect.', 'Remember'),
                tip('Read between the lines to make an inference. If a character “pulled their coat tighter and walked faster”, you can infer that they are cold.', 'Tip'),
              ],
            }),
            pg('ps4-llc-reading-2', 'example', 'Analysing and comparing', {
              blocks: [
                eg('What does “The wind whispered through the trees” suggest?', ['The wind is given a human action: whispering, so this is personification.', 'Whispering is quiet and soft.', 'It suggests the forest is calm and secretive.'], 'Personification that suggests a quiet, secretive forest.'),
                eg('A travel advert says: “Discover the hidden gem.” Why choose those words?', ['“Discover” makes the reader feel like an explorer.', '“Hidden gem” suggests something special that few people know about.', 'The purpose is to persuade the reader to visit.'], 'Persuasive word choice aimed at curious readers.'),
                tip('When comparing two texts, use connectives such as whereas, similarly and in contrast, and give evidence from both texts.', 'Quick tip'),
              ],
            }),
            pg('ps4-llc-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-llc-reading-p1', '“The classroom was a zoo after break.” Which technique is used?', ['Simile', 'Metaphor', 'Alliteration', 'Rhetorical question'], 1, 'A metaphor says one thing is another without using like or as: the classroom is called a zoo.'),
                tf('xq-ps4-llc-reading-p2', 'A writer’s purpose is the reason they are writing, such as to inform, persuade or entertain.', true, 'Purpose is the reason a text was written.'),
                fill('xq-ps4-llc-reading-p3', 'A comparison that uses the words like or as is called a [[1]].', [['simile']], 'A simile compares two things using like or as.'),
              ],
            }),
            pg('ps4-llc-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-llc-reading-q1', 'Which sentence uses personification?', ['The car was as fast as lightning.', 'The old gate groaned in the wind, as if complaining.', 'The bright blue boat bobbed.', 'The thunder boomed loudly.'], 1, 'The gate is given the human actions of groaning and complaining.'),
                mcq('xq-ps4-llc-reading-q2', 'A newspaper report says: “Thousands gathered in the square.” What is the main purpose of this sentence?', ['To persuade', 'To inform', 'To entertain with a joke', 'To describe a fictional character'], 1, 'A newspaper report gives facts to inform the reader about what happened.'),
                fill('xq-ps4-llc-reading-q3', 'Working out what is suggested but not stated directly is called making an [[1]].', [['inference']], 'An inference is a meaning you work out from clues in the text.'),
              ],
              blocks: [key('Analyse by quoting, naming the technique and explaining the effect, and compare texts by purpose, audience, language and structure.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and analysing texts',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-llc-reading-c1', 'Which technique repeats the same consonant sound at the start of nearby words?', ['Simile', 'Alliteration', 'Metaphor', 'Repetition'], 1, 'Alliteration repeats the same sound at the start of nearby words.'),
          tf('xq-ps4-llc-reading-c2', 'Non-fiction texts can be written to inform, persuade or advise the reader.', true, 'Non-fiction includes reports, adverts and advice texts, each with its own purpose.'),
          match('xq-ps4-llc-reading-c3', 'Match each technique to its effect.', ['Short sentence', 'Rhetorical question', 'Exaggeration'], ['Makes the reader pause and think', 'Adds emphasis or urgency', 'Stands out from longer sentences to create impact or tension'], [2, 0, 1], 'A short sentence stands out and creates impact, a rhetorical question makes the reader pause, and exaggeration adds emphasis.'),
          fill('xq-ps4-llc-reading-c4', 'When you compare two texts, you look at what is similar and what is [[1]].', [['different', 'dissimilar']], 'Comparing means looking at similarities and differences.'),
        ],
      },
      booster: [
        mcq('xq-ps4-llc-reading-b1', 'What is the effect of “the sun smiled on the beach”?', ['It gives the sun a human quality and makes the day feel cheerful.', 'It compares the sun to a smile using like.', 'It repeats a consonant sound.', 'It states a scientific fact.'], 0, 'Smiling is a human action, so this personification makes the sunny day feel cheerful.'),
        tf('xq-ps4-llc-reading-b2', 'Evidence from the text should be quoted to support your analysis.', true, 'Quoting the exact words gives evidence for your point and makes your analysis stronger.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-english',
    topic: {
      id: 'ps4-llc-writing',
      title: 'Writing for purpose and effect',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write extended texts for different purposes, with clear paragraphs, varied sentences and accurate punctuation.',
      objectives: ['Write extended texts for a range of purposes, adapting style and structure.'],
      lessons: [
        {
          id: 'xl-ps4-llc-writing',
          title: 'Writing with purpose',
          subtitle: 'Planning, paragraphs, sentences and accuracy',
          objective: 'Plan a text for a chosen purpose and audience, organise it into clear paragraphs, and use accurate sentences and punctuation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Paragraph', meaning: 'A group of sentences about one main idea.' },
            { term: 'Register', meaning: 'The style of language used, from formal to informal.' },
            { term: 'Punctuation', meaning: 'Marks such as full stops, commas and apostrophes that help make meaning clear.' },
          ],
          flashcards: [
            fc('What is a topic sentence?', 'The sentence that introduces the main idea of a paragraph.'),
            fc('Name three purposes for writing.', 'To describe, to persuade and to inform.'),
          ],
          pages: [
            pg('ps4-llc-writing-1', 'teach', 'Purpose, audience and structure', {
              tutorLine: 'I am Lex. Before you write, decide why you are writing and who will read it. That shapes every choice you make.',
              blocks: [
                p('Every piece of writing has a **purpose** and an **audience**. The purpose is what you want to achieve; the audience is who will read it. A letter to the headteacher needs a formal register, while a message to a friend can be informal.'),
                ul(['**Describe:** paint a picture with detail and the five senses.', '**Inform:** give clear facts, organised logically.', '**Persuade:** give reasons, evidence and a clear point of view.', '**Explain:** make an idea clear with causes, steps and examples.'],),
                p('Organise longer texts into **paragraphs**. A strong paragraph starts with a **topic sentence** that states its main idea, follows with detail or evidence, explains it, and links to the next point. Vary sentence lengths and beginnings so your writing flows well.'),
                key('Plan first: list your main points, choose an order, then write. Check spelling and punctuation when you have finished.', 'Remember'),
                tip('A common mistake is starting a new paragraph for every sentence. Group sentences that are about the same idea into one paragraph.', 'Tip'),
              ],
            }),
            pg('ps4-llc-writing-2', 'example', 'Improving a paragraph', {
              blocks: [
                eg('Improve this draft paragraph: “The park is good. There are trees. It is fun.”', ['Add a topic sentence: “The park is a great place for families.”', 'Add detail and explanation: “There are tall trees that give shade on hot days, and a wide field for games.”', 'Check punctuation and vary the sentence lengths.'], 'A clear paragraph with a topic sentence and supporting detail.'),
                eg('Formal or informal? You are writing to the headteacher about school lunches.', ['The audience is a senior adult in school, so use a formal register.', 'Avoid slang and contractions: write “I am writing to suggest…” not “Hi, just wanna say…”', 'Keep a polite, clear tone.'], '“I am writing to suggest an improvement to school lunches.”'),
                tip('Use a comma after an introductory phrase: “After lunch, we walked to the park.”', 'Quick tip'),
              ],
            }),
            pg('ps4-llc-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-llc-writing-p1', 'Which sentence is the best topic sentence for a paragraph about recycling?', ['Recycling is important.', 'Then we put the bin out.', 'In 2019 my cousin visited.', 'It was blue.'], 0, '“Recycling is important” states the main idea that the rest of the paragraph can support.'),
                tf('xq-ps4-llc-writing-p2', 'A formal letter to the headteacher should use a formal register.', true, 'A headteacher is a senior adult in a formal setting, so a formal register is suitable.'),
                fill('xq-ps4-llc-writing-p3', 'A group of sentences about one main idea is called a [[1]].', [['paragraph']], 'A paragraph groups sentences about one main idea.'),
              ],
            }),
            pg('ps4-llc-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-llc-writing-q1', 'Which sentence is punctuated correctly?', ['where are you going', 'Where are you going?', 'Where are you going.', 'where are you going?'], 1, 'A question starts with a capital letter and ends with a question mark.'),
                fill('xq-ps4-llc-writing-q2', 'The reason a writer writes a text is called the [[1]].', [['purpose']], 'The purpose is what the writer wants the text to do.'),
                mcq('xq-ps4-llc-writing-q3', 'Why does a writer start a new paragraph?', ['To introduce a new topic, point or speaker', 'To make the text longer', 'To use up more paper', 'To avoid using full stops'], 0, 'A new paragraph shows the reader that a new idea, point or speaker begins.'),
              ],
              blocks: [key('Write with purpose and audience in mind. Use clear paragraphs, varied sentences and accurate punctuation.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing for purpose and effect',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-llc-writing-c1', 'Which text type is written mainly to persuade the reader?', ['A shopping list', 'An advertisement', 'A recipe', 'A bus timetable'], 1, 'An advertisement tries to persuade the reader to buy or do something.'),
          tf('xq-ps4-llc-writing-c2', 'Varying sentence lengths and beginnings helps make writing more engaging.', true, 'A mix of short and long sentences, and different openings, keeps the reader interested.'),
          order('xq-ps4-llc-writing-c3', 'Put the parts of a well-structured paragraph in order.', ['Supporting detail or evidence', 'Topic sentence', 'A link to the next paragraph'], [1, 0, 2], 'Start with the topic sentence, add supporting detail or evidence, then link to the next paragraph.'),
          fill('xq-ps4-llc-writing-c4', 'Changing your language to suit a formal or informal audience is called choosing the right [[1]].', [['register']], 'Register is the style of language, from formal to informal.'),
        ],
      },
      booster: [
        mcq('xq-ps4-llc-writing-b1', 'Which word is a contraction?', ['cannot', 'don’t', 'must not', 'will not'], 1, '“Don’t” is short for “do not”, so it is a contraction.'),
        tf('xq-ps4-llc-writing-b2', 'Proofreading for spelling and punctuation is part of the writing process.', true, 'Proofreading checks the finished draft for errors in spelling, punctuation and grammar.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-english',
    topic: {
      id: 'ps4-llc-oracy',
      title: 'Oracy and performance',
      strand: 'Speaking and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Present ideas clearly, use voice and body language for effect, and respond critically and politely to what others say.',
      objectives: ['Present ideas and points of view clearly and respond critically to others.'],
      lessons: [
        {
          id: 'xl-ps4-llc-oracy',
          title: 'Speaking clearly and listening critically',
          subtitle: 'Presenting, performing and responding',
          objective: 'Plan and deliver a short presentation with clear structure, voice and body language, and respond critically and politely to others.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Oracy', meaning: 'The skills of speaking and listening well.' },
            { term: 'Signposting', meaning: 'Phrases such as “First…” or “Finally…” that show the structure of a talk.' },
            { term: 'Body language', meaning: 'What you communicate through posture, facial expression and gestures.' },
          ],
          flashcards: [
            fc('What is signposting in a talk?', 'Phrases such as “First…” or “Finally…” that show the structure of a talk.'),
            fc('Give one way to show confidence in a presentation.', 'Speak clearly, make eye contact and stand with good posture.'),
          ],
          pages: [
            pg('ps4-llc-oracy-1', 'teach', 'Presenting and responding', {
              tutorLine: 'I am Lex. Speaking well is a skill you can practise: plan your points, use your voice and listen carefully to others.',
              blocks: [
                p('**Oracy** is the skill of speaking and listening well. A good presentation has a clear structure: an opening that states your topic, two or three main points with evidence, and an ending that sums up your view.'),
                ul(['**Voice:** speak loudly enough to be heard, slow down, and pause after important points.', '**Emphasis:** stress key words to show what matters.', '**Body language:** stand with good posture, look at your audience, and use gestures with purpose.', '**Signposting:** say “Firstly…”, “Another point is…” and “Finally…” so the audience can follow.'],),
                p('**Critical listening** means thinking carefully about what you hear. Identify the speaker’s main point, judge whether the reasons and evidence are strong, and ask questions. If you disagree, challenge politely and give a reason: “I see your point, however…”'),
                key('Structure your talk, use your voice and body language for effect, and respond to others politely with reasons.', 'Remember'),
                tip('A common mistake is reading notes word for word. Write short cue cards with key words instead.', 'Tip'),
              ],
            }),
            pg('ps4-llc-oracy-2', 'example', 'A short talk and a polite challenge', {
              blocks: [
                eg('Plan a one-minute talk about saving water', ['Opening: ask a question or give a striking fact, such as “A dripping tap can waste many litres of water a day.”', 'Point 1: turn off the tap while brushing your teeth.', 'Point 2: take shorter showers.', 'Ending: sum up and ask the audience to try one change this week.'], 'A clear opening, two main points and a strong ending.'),
                eg('Respond politely to an opinion you disagree with', ['Speaker: “School should start later in the morning.”', 'Responder: “I understand that a later start could help some students sleep more. However, it could make after-school clubs and sports harder to fit in.”'], 'A polite challenge that gives a reason.'),
                tip('Pause for a moment after a key point. It gives the listener time to think about it.', 'Quick tip'),
              ],
            }),
            pg('ps4-llc-oracy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-llc-oracy-p1', 'What should you do at the start of a presentation?', ['Speak very quietly', 'State your topic clearly', 'Apologise for being nervous', 'Read every slide word for word'], 1, 'A clear opening tells the audience what your talk is about.'),
                tf('xq-ps4-llc-oracy-p2', 'Phrases like “Firstly” and “Finally” help the audience follow your talk.', true, 'These signposting phrases show the structure of the talk.'),
                fill('xq-ps4-llc-oracy-p3', 'Speaking clearly with the right volume, pace and pauses is part of good [[1]].', [['oracy', 'delivery']], 'Oracy, also called delivery in a presentation, includes voice, pace and pauses.'),
              ],
            }),
            pg('ps4-llc-oracy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-llc-oracy-q1', 'A speaker says something you disagree with. What is the best way to respond critically?', ['Shout over them', 'Ignore them', 'Give your objection politely and explain your reason', 'Agree with them to be kind'], 2, 'A critical response disagrees politely and gives a reason.'),
                fill('xq-ps4-llc-oracy-q2', 'Phrases such as “Another point is…” help the audience follow the structure of a talk; this is called [[1]].', [['signposting']], 'Signposting uses phrases that show where the talk is going.'),
                mcq('xq-ps4-llc-oracy-q3', 'Which is good body language during a presentation?', ['Looking at the floor and mumbling', 'Standing with good posture and looking at the audience', 'Turning your back to the audience', 'Speaking as fast as possible'], 1, 'Good posture and eye contact show confidence and keep the audience engaged.'),
              ],
              blocks: [key('Plan a clear structure, use voice and body language, and listen critically and politely.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Oracy and performance',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-llc-oracy-c1', 'What is the main purpose of pausing during a speech?', ['To give listeners time to take in the point', 'To make the speech longer', 'To hide mistakes', 'To read your notes'], 0, 'A pause lets the audience think about what you have just said.'),
          tf('xq-ps4-llc-oracy-c2', 'Critical listening means judging whether the reasons and evidence are strong, not just disagreeing.', true, 'Critical listening checks the quality of the reasons and evidence.'),
          match('xq-ps4-llc-oracy-c3', 'Match each term to its meaning.', ['Volume', 'Pace', 'Emphasis'], ['Putting stress on important words', 'How loud or quiet your voice is', 'How fast or slow you speak'], [1, 2, 0], 'Volume is how loud you are, pace is your speed, and emphasis is the stress you put on important words.'),
          fill('xq-ps4-llc-oracy-c4', 'A short statement that sums up your main point at the end of a talk is your [[1]].', [['conclusion', 'summary']], 'The conclusion or summary rounds off the talk and restates the main point.'),
        ],
      },
      booster: [
        mcq('xq-ps4-llc-oracy-b1', 'Which is a good way to prepare for a talk?', ['Read your notes silently once', 'Rehearse aloud and time yourself', 'Memorise every word and never look up', 'Speak at top speed'], 1, 'Rehearsing aloud helps you check timing, volume and clarity.'),
        tf('xq-ps4-llc-oracy-b2', 'Interrupting a speaker is a good way to show you are listening.', false, 'Good listeners wait for the speaker to finish before responding.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-biology',
    topic: {
      id: 'ps4-bio-cells',
      title: 'Cells and body systems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe cell structures and how specialised cells, tissues and organs work together in the main human body systems.',
      objectives: ['Explain how cells, tissues and organs work together in body systems.'],
      lessons: [
        {
          id: 'xl-ps4-bio-cells',
          title: 'From cells to body systems',
          subtitle: 'Cell structure, specialised cells and organ systems',
          objective: 'Describe the parts of plant and animal cells, explain how cells are specialised, and name the main human organ systems and their jobs.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Cell', meaning: 'The basic building block of all living things.' },
            { term: 'Tissue', meaning: 'A group of similar cells working together to do the same job.' },
            { term: 'Organ system', meaning: 'A group of organs that work together to carry out a major function.' },
          ],
          flashcards: [
            fc('Which three parts are in plant cells but not animal cells?', 'Chloroplasts, a cell wall and a large permanent vacuole.'),
            fc('What is a tissue?', 'A group of similar cells working together to do the same job.'),
          ],
          pages: [
            pg('ps4-bio-cells-1', 'teach', 'Cells, tissues and organs', {
              tutorLine: 'I am Ivy. Living things are built from tiny cells. Let us see how cells join together to make whole body systems.',
              blocks: [
                p('All living things are made of **cells**. Animal and plant cells share a **nucleus** (controls the cell and holds DNA), **cytoplasm** (where most chemical reactions happen), a **cell membrane** (controls what enters and leaves) and **mitochondria** (where aerobic respiration releases energy).'),
                table(['Cell part', 'Animal cell', 'Plant cell', 'Job'], [
                  ['Nucleus', 'Yes', 'Yes', 'Controls the cell and holds DNA'],
                  ['Mitochondria', 'Yes', 'Yes', 'Site of aerobic respiration'],
                  ['Cell wall', 'No', 'Yes', 'Supports and protects the cell'],
                  ['Chloroplast', 'No', 'Yes', 'Site of photosynthesis'],
                  ['Permanent vacuole', 'No', 'Yes', 'Stores cell sap'],
                ]),
                p('**Specialised cells** have shapes that suit their jobs. A red blood cell has no nucleus and is packed with haemoglobin to carry oxygen. A nerve cell has a long fibre to carry electrical impulses. A root hair cell has a long extension to absorb water from the soil.'),
                p('Cells are organised into **tissues** (similar cells doing one job), **organs** (different tissues working together, such as the heart or stomach) and **organ systems**. The circulatory system transports oxygen, nutrients and waste. The digestive system breaks down food and absorbs nutrients. The respiratory system carries out gas exchange in the lungs. The nervous system controls the body using electrical impulses.'),
                key('Cells → tissues → organs → organ systems → organism.', 'Order of organisation'),
                tip('An animal cell has no cell wall, no chloroplasts and no large permanent vacuole. Only plant cells have those.', 'Watch out'),
              ],
            }),
            pg('ps4-bio-cells-2', 'example', 'Adaptations and organisation', {
              blocks: [
                eg('How is a red blood cell adapted to its job?', ['It carries oxygen around the body.', 'It is packed with haemoglobin, which binds oxygen.', 'It has no nucleus, so there is more room for haemoglobin.', 'Its biconcave shape gives a large surface area for oxygen to enter and leave.'], 'It has haemoglobin, no nucleus and a biconcave shape with a large surface area.'),
                eg('Put the levels of organisation in order from smallest to largest', ['Start with the basic unit of life: the cell.', 'A group of similar cells is a tissue.', 'Different tissues working together make an organ.', 'Organs working together make an organ system, and all the systems make the organism.'], 'cell → tissue → organ → organ system → organism'),
                tip('When explaining how a cell is adapted, always link the feature to the job: “because it needs to…”.', 'Quick tip'),
              ],
            }),
            pg('ps4-bio-cells-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-bio-cells-p1', 'Which part of a cell controls its activities and contains the genetic material?', ['Cell membrane', 'Nucleus', 'Cytoplasm', 'Cell wall'], 1, 'The nucleus controls the cell and contains the DNA.'),
                tf('xq-ps4-bio-cells-p2', 'A chloroplast is found in animal cells.', false, 'Chloroplasts are found in plant cells for photosynthesis. Animal cells have no chloroplasts.'),
                fill('xq-ps4-bio-cells-p3', 'A group of similar cells working together to do the same job is called a [[1]].', [['tissue']], 'A tissue is a group of similar cells doing the same job.'),
              ],
            }),
            pg('ps4-bio-cells-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-bio-cells-q1', 'Which organ system carries oxygen and nutrients around the body?', ['Digestive system', 'Circulatory system', 'Nervous system', 'Respiratory system'], 1, 'The circulatory system, with the heart and blood vessels, transports substances around the body.'),
                fill('xq-ps4-bio-cells-q2', 'The basic building block of all living things is the [[1]].', [['cell']], 'All living things are made of cells.'),
                mcq('xq-ps4-bio-cells-q3', 'Why does a nerve cell have a long fibre?', ['To store water', 'To carry electrical impulses over long distances', 'To make food by photosynthesis', 'To join with other cells to make a leaf'], 1, 'The long fibre lets a nerve cell carry impulses from one part of the body to another.'),
              ],
              blocks: [key('Cells build tissues, tissues build organs, and organs work together in organ systems. Specialised cells have structures that suit their jobs.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cells and body systems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-bio-cells-c1', 'Which of these is NOT found in an animal cell?', ['Cell membrane', 'Nucleus', 'Cell wall', 'Cytoplasm'], 2, 'A cell wall is found in plant cells, not animal cells.'),
          tf('xq-ps4-bio-cells-c2', 'The digestive system breaks down food and absorbs nutrients into the blood.', true, 'The stomach and intestines break down food and absorb the nutrients.'),
          match('xq-ps4-bio-cells-c3', 'Match each specialised cell to its job.', ['Root hair cell', 'Sperm cell', 'Red blood cell'], ['Carries oxygen around the body', 'Absorbs water from the soil', 'Swims to join an egg cell'], [1, 2, 0], 'A root hair cell absorbs water, a sperm cell swims to an egg, and a red blood cell carries oxygen.'),
          order('xq-ps4-bio-cells-c4', 'Put these in order from smallest to largest.', ['Organ system', 'Cell', 'Organ', 'Tissue'], [1, 3, 2, 0], 'The order is cell, tissue, organ, organ system: cell (index 1), tissue (index 3), organ (index 2), organ system (index 0).'),
        ],
      },
      booster: [
        mcq('xq-ps4-bio-cells-b1', 'Which gas do plants take in for photosynthesis?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], 1, 'Plants take in carbon dioxide from the air for photosynthesis.'),
        tf('xq-ps4-bio-cells-b2', 'Organs are made of different tissues working together.', true, 'An organ such as the stomach is made of several tissues working together.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-biology',
    topic: {
      id: 'ps4-bio-genetics',
      title: 'Genetics and variation',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain how DNA, genes and alleles control inherited characteristics, and how genetic and environmental variation arise.',
      objectives: ['Explain how characteristics are inherited and how variation arises.'],
      lessons: [
        {
          id: 'xl-ps4-bio-genetics',
          title: 'Inheritance and variation',
          subtitle: 'Genes, alleles and why we are all different',
          objective: 'Explain how genes and alleles pass on characteristics, work out dominant and recessive outcomes, and describe genetic and environmental variation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Gene', meaning: 'A short section of DNA that codes for a characteristic or a protein.' },
            { term: 'Allele', meaning: 'A different version of the same gene.' },
            { term: 'Variation', meaning: 'The differences between individuals of the same species.' },
          ],
          flashcards: [
            fc('Humans have 46 chromosomes in body cells. How many come from each parent?', '23 from each parent.'),
            fc('What is an allele?', 'A different version of the same gene.'),
          ],
          pages: [
            pg('ps4-bio-genetics-1', 'teach', 'Genes, alleles and variation', {
              tutorLine: 'I am Ivy. Inside the nucleus, DNA carries the instructions that make you unique. Let us see how those instructions are passed on.',
              blocks: [
                p('The **nucleus** contains **chromosomes**, which are long molecules of **DNA**. A **gene** is a short section of DNA that codes for a characteristic, such as eye colour, or for a protein. Humans have 46 chromosomes in body cells, arranged in 23 pairs: one of each pair comes from each parent.'),
                p('**Gametes** (sperm and egg cells) carry only one chromosome from each pair, so humans have 23 chromosomes in a gamete. At fertilisation, the sperm and egg join, restoring the 46 chromosomes.'),
                table(['Genotype', 'Alleles', 'Shows'], [
                  ['BB', 'Two dominant alleles', 'Dominant characteristic'],
                  ['Bb', 'One dominant and one recessive allele', 'Dominant characteristic'],
                  ['bb', 'Two recessive alleles', 'Recessive characteristic'],
                ]),
                p('Different versions of the same gene are called **alleles**. A **dominant** allele shows even when only one copy is present (use a capital letter, B). A **recessive** allele only shows when two copies are present (use a lower-case letter, b).'),
                p('**Variation** means the differences between individuals of the same species. **Genetic variation** comes from the genes you inherit. **Environmental variation** comes from your surroundings and lifestyle, such as diet, exercise or sunlight. Many characteristics, such as height, are affected by both.'),
                key('Inherited characteristics are controlled by genes passed from parents. Environmental characteristics are caused by surroundings and lifestyle.', 'Remember'),
              ],
            }),
            pg('ps4-bio-genetics-2', 'example', 'Working out inheritance', {
              blocks: [
                eg('Brown eyes (B) are dominant over blue (b). Both parents are Bb. What is the chance of a blue-eyed child?', ['Each parent can pass on B or b.', 'The possible combinations are BB, Bb, Bb and bb.', 'Only bb gives blue eyes, because b is recessive.', 'One out of four combinations is bb, so the chance is 25%.'], '25% (1 in 4)'),
                eg('Is a scar inherited? Explain your answer.', ['A scar is caused by an injury after birth.', 'It is not coded by genes, so it is environmental variation.', 'Only information carried in DNA can be inherited from parents.'], 'No. It is environmental variation, not genetic.'),
                tip('Organise genetic crosses with a Punnett square: write the alleles of one parent across the top and the other down the side, then fill in the four boxes.', 'Quick tip'),
              ],
            }),
            pg('ps4-bio-genetics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-bio-genetics-p1', 'What is an allele?', ['A type of cell', 'A different version of the same gene', 'A molecule that carries oxygen', 'An organ that makes hormones'], 1, 'Alleles are different versions of the same gene.'),
                tf('xq-ps4-bio-genetics-p2', 'A person with two recessive alleles (bb) shows the recessive characteristic.', true, 'The recessive allele only shows when both copies are recessive.'),
                fill('xq-ps4-bio-genetics-p3', 'The short section of DNA that codes for a characteristic is called a [[1]].', [['gene']], 'A gene is a section of DNA that codes for a characteristic or protein.'),
              ],
            }),
            pg('ps4-bio-genetics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-bio-genetics-q1', 'Tall pea plants (T) are dominant over short (t). Which genotype produces a short plant?', ['TT', 'Tt', 'tt', 'TT or Tt'], 2, 'A short plant must have two recessive alleles, tt.'),
                fill('xq-ps4-bio-genetics-q2', 'The differences between members of the same species are known as [[1]].', [['variation']], 'Variation means the differences between individuals of the same species.'),
                mcq('xq-ps4-bio-genetics-q3', 'Two brown-eyed parents are both Bb. What is the chance their child has blue eyes?', ['0%', '25%', '50%', '100%'], 1, 'The combinations are BB, Bb, Bb and bb. Only one in four is bb, so the chance is 25%.'),
              ],
              blocks: [key('Genes come in alleles, one from each parent. Dominant alleles show when one copy is present; recessive alleles need two copies.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Genetics and variation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-bio-genetics-c1', 'How many chromosomes are in a normal human body cell?', ['23', '46', '92', '12'], 1, 'Human body cells have 23 pairs, which is 46 chromosomes.'),
          tf('xq-ps4-bio-genetics-c2', 'A characteristic can be affected by both genes and the environment.', true, 'Height, for example, depends on inherited genes and on diet and health.'),
          match('xq-ps4-bio-genetics-c3', 'Match each term to its meaning.', ['Dominant allele', 'Recessive allele', 'Gamete'], ['Only shows when two copies are present', 'Shows even when only one copy is present', 'A sex cell such as a sperm or egg'], [1, 0, 2], 'A dominant allele shows with one copy, a recessive allele needs two copies, and a gamete is a sex cell.'),
          fill('xq-ps4-bio-genetics-c4', 'Alleles are different versions of the same [[1]].', [['gene']], 'Alleles are different versions of the same gene.'),
        ],
      },
      booster: [
        mcq('xq-ps4-bio-genetics-b1', 'Which of these is an example of environmental variation?', ['Eye colour', 'Hair colour from your parents', 'A suntan', 'Blood group'], 2, 'A suntan is caused by sunlight, so it is environmental variation.'),
        tf('xq-ps4-bio-genetics-b2', 'A child inherits half of its chromosomes from each parent.', true, 'One chromosome of each pair comes from each parent, so half come from each.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-biology',
    topic: {
      id: 'ps4-bio-ecology',
      title: 'Ecosystems and the environment',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe food chains, interdependence and nutrient cycles in ecosystems, and explain how human activity affects them.',
      objectives: ['Describe interdependence in ecosystems and how human activity affects them.'],
      lessons: [
        {
          id: 'xl-ps4-bio-ecology',
          title: 'Ecosystems and human impact',
          subtitle: 'Food chains, cycles and human activity',
          objective: 'Describe interdependence in ecosystems, explain food chains and the carbon cycle, and evaluate how human activities affect ecosystems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Producer', meaning: 'An organism that makes its own food using energy from the Sun.' },
            { term: 'Consumer', meaning: 'An organism that eats other organisms for energy.' },
            { term: 'Biodiversity', meaning: 'The range of different species living in an ecosystem.' },
          ],
          flashcards: [
            fc('Why do food chains start with a producer?', 'Producers make their own food using energy from the Sun, so they are the source of energy for all the other organisms in the chain.'),
            fc('What is biodiversity?', 'The range of different species living in an ecosystem.'),
          ],
          pages: [
            pg('ps4-bio-ecology-1', 'teach', 'Ecosystems, food chains and cycles', {
              tutorLine: 'I am Ivy. In an ecosystem, every living thing depends on others and on its surroundings. Let us see how energy and matter move through it.',
              blocks: [
                p('An **ecosystem** is all the living organisms in an area together with their non-living surroundings, such as soil, water, air and light. The living things are **interdependent**: they depend on each other for food, shelter and survival.'),
                p('A **food chain** shows how energy passes from one organism to the next. The arrow points toward the eater, in the direction the energy travels: **grass → rabbit → fox**. **Producers** such as green plants make their own food by photosynthesis. **Consumers** eat other organisms. **Decomposers** such as bacteria and fungi break down dead matter and return nutrients to the soil.'),
                table(['Organism', 'Role in the food chain'], [
                  ['Grass', 'Producer: makes food using sunlight'],
                  ['Rabbit', 'Primary consumer: eats the producer'],
                  ['Fox', 'Secondary consumer: eats the rabbit'],
                  ['Fungi and bacteria', 'Decomposers: break down dead material and return nutrients'],
                ]),
                p('In the **carbon cycle**, plants take in carbon dioxide from the air for photosynthesis. Animals and plants release carbon dioxide when they respire. Decomposers release carbon as they break down dead matter, and burning fossil fuels releases carbon stored underground for millions of years.'),
                key('Energy flows through a food chain from the Sun, to producers, to consumers. Decomposers recycle nutrients back to the soil.', 'Remember'),
                tip('A common mistake is pointing food-chain arrows toward the food. The arrow shows the direction energy moves: grass → rabbit → fox.', 'Watch out'),
              ],
            }),
            pg('ps4-bio-ecology-2', 'example', 'Food chains and human impact', {
              blocks: [
                eg('Write a food chain using grass, fox and rabbit', ['Energy starts with the grass, which makes food from sunlight.', 'The rabbit eats the grass, so energy passes to the rabbit.', 'The fox eats the rabbit, so energy passes to the fox.', 'Arrows point in the direction of energy transfer.'], 'grass → rabbit → fox'),
                eg('How does cutting down forests increase carbon dioxide in the air?', ['Trees absorb carbon dioxide for photosynthesis.', 'Fewer trees means less carbon dioxide is removed from the air.', 'Burning the trees, or letting them rot, also releases stored carbon.'], 'Less carbon dioxide is absorbed and more is released.'),
                tip('When explaining human impact, always say what the activity changes and how that affects living things.', 'Quick tip'),
              ],
            }),
            pg('ps4-bio-ecology-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-bio-ecology-p1', 'What is a producer?', ['An organism that makes its own food using energy from the Sun', 'An organism that eats other animals', 'An organism that breaks down dead matter', 'An organism that only eats plants'], 0, 'Producers, such as green plants, make their own food by photosynthesis.'),
                tf('xq-ps4-bio-ecology-p2', 'In a food chain, arrows show the direction of energy transfer.', true, 'The arrow points toward the eater, in the direction the energy travels.'),
                fill('xq-ps4-bio-ecology-p3', 'Organisms such as bacteria and fungi that break down dead matter are called [[1]].', [['decomposers']], 'Decomposers break down dead material and return nutrients to the soil.'),
              ],
            }),
            pg('ps4-bio-ecology-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-bio-ecology-q1', 'Which human activity adds the most carbon dioxide to the atmosphere?', ['Planting trees', 'Burning fossil fuels', 'Recycling paper', 'Building wind turbines'], 1, 'Burning fossil fuels releases carbon stored underground into the atmosphere as carbon dioxide.'),
                fill('xq-ps4-bio-ecology-q2', 'The variety of different species in an ecosystem is called [[1]].', [['biodiversity']], 'Biodiversity is the range of different species in an ecosystem.'),
                mcq('xq-ps4-bio-ecology-q3', 'Excess fertiliser washing into a river can cause…', ['More oxygen in the water and healthier fish', 'Rapid algae growth that uses up oxygen in the water', 'The river to freeze', 'Acid rain'], 1, 'Fertiliser is a nutrient that makes algae grow quickly. When the algae die, decomposers use up oxygen, which can kill fish.'),
              ],
              blocks: [key('Producers, consumers and decomposers depend on each other. Human activities can unbalance ecosystems through habitat loss, pollution and extra carbon dioxide.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Ecosystems and the environment',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-bio-ecology-c1', 'In the food chain “grass → rabbit → fox”, which organism is the secondary consumer?', ['Grass', 'Rabbit', 'Fox', 'Sun'], 2, 'The rabbit is the primary consumer and the fox eats the rabbit, so the fox is the secondary consumer.'),
          tf('xq-ps4-bio-ecology-c2', 'Burning fossil fuels releases carbon dioxide that was stored underground for millions of years.', true, 'Fossil fuels store carbon from ancient organisms. Burning releases it as carbon dioxide.'),
          order('xq-ps4-bio-ecology-c3', 'Put the organisms in the order energy flows through this food chain.', ['Hawk', 'Grass', 'Snake', 'Mouse'], [1, 3, 2, 0], 'Energy flows from grass (index 1) to mouse (index 3), to snake (index 2), to hawk (index 0).'),
          match('xq-ps4-bio-ecology-c4', 'Match each term to its meaning.', ['Producer', 'Consumer', 'Decomposer'], ['Breaks down dead material and returns nutrients to the soil', 'Makes its own food by photosynthesis', 'Eats other organisms'], [1, 2, 0], 'A producer makes its own food, a consumer eats other organisms, and a decomposer breaks down dead material.'),
        ],
      },
      booster: [
        mcq('xq-ps4-bio-ecology-b1', 'Which gas do plants take in during photosynthesis?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Methane'], 1, 'Plants take in carbon dioxide to make food by photosynthesis.'),
        tf('xq-ps4-bio-ecology-b2', 'Acid rain can be caused by sulfur dioxide released from burning fossil fuels.', true, 'Sulfur dioxide from burning fuels reacts with water in the air to form acid rain.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-chemistry',
    topic: {
      id: 'ps4-chem-atoms',
      title: 'Atoms, elements and compounds',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe atoms, elements, compounds and mixtures, and use the periodic table to work out subatomic particles and patterns.',
      objectives: ['Describe atoms, elements, compounds and the periodic table.'],
      lessons: [
        {
          id: 'xl-ps4-chem-atoms',
          title: 'Atoms, elements and the periodic table',
          subtitle: 'Structure, symbols and patterns',
          objective: 'Describe atomic structure, distinguish elements, compounds and mixtures, and use the periodic table to find subatomic particles and group patterns.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Atom', meaning: 'The smallest particle of an element that still has the properties of that element.' },
            { term: 'Element', meaning: 'A substance made of only one type of atom.' },
            { term: 'Compound', meaning: 'A substance made of atoms of different elements chemically joined in a fixed ratio.' },
          ],
          flashcards: [
            fc('What are the three subatomic particles and their charges?', 'Proton +1, neutron 0, electron −1.'),
            fc('What is the chemical symbol for sodium?', 'Na.'),
          ],
          pages: [
            pg('ps4-chem-atoms-1', 'teach', 'Atoms, elements and the periodic table', {
              tutorLine: 'I am Newton. Everything around you is made of atoms. Let us look inside an atom and see how the periodic table organises the elements.',
              blocks: [
                p('An **atom** is the smallest particle of an element. At its centre is the **nucleus**, which contains positively charged **protons** and neutral **neutrons**. Negatively charged **electrons** move around the nucleus in shells.'),
                table(['Particle', 'Charge', 'Where it is found'], [
                  ['Proton', '+1', 'In the nucleus'],
                  ['Neutron', '0', 'In the nucleus'],
                  ['Electron', '−1', 'In shells around the nucleus'],
                ]),
                p('The number of protons is the **atomic number**. In an atom, the number of electrons equals the number of protons. The **mass number** is the number of protons plus the number of neutrons, so neutrons = mass number − atomic number. Nearly all the mass of an atom is in the nucleus.'),
                p('An **element** contains only one type of atom. A **compound** contains atoms of different elements chemically joined in a fixed ratio, such as water (H₂O) or carbon dioxide (CO₂). A **mixture** contains substances that are not chemically joined and can be separated easily, such as air or salt water.'),
                p('The **periodic table** arranges elements in order of atomic number. **Groups** are columns: elements in the same group have the same number of electrons in their outer shell, so they have similar properties. Group 1 elements (alkali metals) are soft, reactive metals. Group 7 elements (halogens) are reactive non-metals. Group 0 elements (noble gases) are unreactive because their outer shells are full. **Periods** are rows, and the period number tells you how many shells an atom has.'),
                key('Protons = atomic number. Electrons = protons in an atom. Neutrons = mass number − atomic number.', 'Remember'),
                tip('A common mistake is thinking a compound is just a mixture. In a compound, the elements are chemically joined and cannot be separated by filtering or sieving.', 'Watch out'),
              ],
            }),
            pg('ps4-chem-atoms-2', 'example', 'Working out particles and classifying substances', {
              blocks: [
                eg('A sodium atom has atomic number 11 and mass number 23. Find its protons, neutrons and electrons.', ['Protons = atomic number = 11.', 'Neutrons = mass number − atomic number = 23 − 11 = 12.', 'Electrons = protons = 11 in a neutral atom.'], '11 protons, 12 neutrons, 11 electrons'),
                eg('Is water an element, a compound or a mixture?', ['Water contains hydrogen and oxygen joined chemically.', 'The ratio is always two hydrogen atoms to one oxygen atom, H₂O.', 'So water is a compound.'], 'A compound'),
                tip('Use the symbols carefully: sodium is Na, potassium is K, and iron is Fe. The first letter is always a capital and the second is always lower case.', 'Quick tip'),
              ],
            }),
            pg('ps4-chem-atoms-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-chem-atoms-p1', 'Which particle has a negative charge?', ['Proton', 'Neutron', 'Electron', 'Nucleus'], 2, 'Electrons have a charge of −1.'),
                tf('xq-ps4-chem-atoms-p2', 'A mixture of iron filings and sand is a compound.', false, 'Iron and sand are not chemically joined, so the mixture is not a compound. They can be separated with a magnet.'),
                fill('xq-ps4-chem-atoms-p3', 'An [[1]] is a substance made of only one type of atom.', [['element']], 'An element is made of only one type of atom.'),
              ],
            }),
            pg('ps4-chem-atoms-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-chem-atoms-q1', 'An atom has mass number 19 and atomic number 9. How many neutrons does it have?', ['9', '10', '19', '28'], 1, 'Neutrons = mass number − atomic number = 19 − 9 = 10.'),
                fill('xq-ps4-chem-atoms-q2', 'Atoms of different elements chemically joined in a fixed ratio form a [[1]].', [['compound']], 'A compound contains different elements chemically joined in a fixed ratio.'),
                mcq('xq-ps4-chem-atoms-q3', 'Which group of the periodic table contains the noble gases?', ['Group 1', 'Group 2', 'Group 7', 'Group 0'], 3, 'The noble gases are in Group 0 on the right of the periodic table.'),
              ],
              blocks: [key('Atoms have protons and neutrons in the nucleus and electrons in shells. Elements are one type of atom; compounds are different atoms chemically joined.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Atoms, elements and compounds',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-chem-atoms-c1', 'What is the chemical symbol for potassium?', ['P', 'K', 'Po', 'Pt'], 1, 'Potassium has the symbol K, from its Latin name kalium.'),
          tf('xq-ps4-chem-atoms-c2', 'Elements in the same group have similar chemical properties because they have the same number of electrons in their outer shell.', true, 'The outer-shell electrons control how an element reacts, so elements in a group behave similarly.'),
          match('xq-ps4-chem-atoms-c3', 'Match each particle to its charge.', ['Proton', 'Neutron', 'Electron'], ['−1', '+1', '0'], [1, 2, 0], 'A proton has a charge of +1, a neutron has no charge (0), and an electron has a charge of −1.'),
          fill('xq-ps4-chem-atoms-c4', 'The number of protons in an atom is called its atomic [[1]].', [['number']], 'The atomic number is the number of protons in an atom.'),
        ],
      },
      booster: [
        mcq('xq-ps4-chem-atoms-b1', 'Which of these is a mixture?', ['Carbon dioxide', 'Air', 'Water', 'Oxygen'], 1, 'Air is a mixture of gases, mainly nitrogen and oxygen, that are not chemically joined.'),
        tf('xq-ps4-chem-atoms-b2', 'Most of the mass of an atom is in the nucleus.', true, 'Protons and neutrons make up nearly all of the atom’s mass.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-chemistry',
    topic: {
      id: 'ps4-chem-reactions',
      title: 'Reactions and energy',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe chemical reactions and word equations, acids and alkalis and the pH scale, and exothermic and endothermic changes.',
      objectives: ['Describe chemical reactions, acids and alkalis and energy changes.'],
      lessons: [
        {
          id: 'xl-ps4-chem-reactions',
          title: 'Reactions, acids and energy',
          subtitle: 'Equations, pH and energy changes',
          objective: 'Write word equations, describe acids and alkalis using the pH scale, and classify reactions as exothermic or endothermic.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Reactant', meaning: 'A starting substance in a chemical reaction.' },
            { term: 'Product', meaning: 'A new substance formed in a chemical reaction.' },
            { term: 'Neutralisation', meaning: 'The reaction of an acid with an alkali that forms a salt and water.' },
          ],
          flashcards: [
            fc('What is the word equation for neutralisation?', 'Acid + alkali → salt + water.'),
            fc('What happens to the temperature in an exothermic reaction?', 'It rises, because energy is released to the surroundings.'),
          ],
          pages: [
            pg('ps4-chem-reactions-1', 'teach', 'Reactions, acids and energy', {
              tutorLine: 'I am Newton. In a chemical reaction, substances change into new substances. Let us see how to describe them, measure acids and trace the energy.',
              blocks: [
                p('In a **chemical reaction**, atoms are rearranged to form new substances. The starting substances are the **reactants** and the new substances are the **products**. No atoms are created or destroyed, so the total mass stays the same. We describe reactions with **word equations**, such as: magnesium + oxygen → magnesium oxide.'),
                table(['Reaction', 'Word equation'], [
                  ['Acid + metal', 'salt + hydrogen'],
                  ['Acid + metal carbonate', 'salt + water + carbon dioxide'],
                  ['Acid + alkali', 'salt + water (neutralisation)'],
                  ['Fuel + oxygen', 'carbon dioxide + water (combustion)'],
                ]),
                p('**Acids** and **alkalis** are measured on the **pH scale**, which runs from 0 to 14. A pH below 7 is acidic, pH 7 is neutral (pure water), and a pH above 7 is alkaline. **Litmus** turns red in acid and blue in alkali. **Universal indicator** gives a range of colours: red for strong acids, green for neutral, and purple for strong alkalis.'),
                p('Reactions also transfer energy. **Exothermic** reactions release energy to the surroundings, so the temperature rises. Burning fuel and neutralisation are exothermic. **Endothermic** reactions absorb energy from the surroundings, so the temperature falls. Thermal decomposition and instant cold packs are endothermic.'),
                key('Acid + alkali → salt + water. Exothermic reactions warm the surroundings; endothermic reactions cool them.', 'Remember'),
                tip('A common mistake is saying energy is “used up”. Energy is transferred to or from the surroundings; it is never destroyed.', 'Watch out'),
              ],
            }),
            pg('ps4-chem-reactions-2', 'example', 'Naming products and classifying energy changes', {
              blocks: [
                eg('Hydrochloric acid reacts with sodium hydroxide. Name the products.', ['Hydrochloric acid is an acid and sodium hydroxide is an alkali.', 'Acid + alkali → salt + water.', 'The salt formed from hydrochloric acid is a chloride, so it is sodium chloride.'], 'Sodium chloride and water'),
                eg('A reaction mixture gets colder. Is it exothermic or endothermic?', ['The mixture is taking in energy from its surroundings.', 'Taking in energy is endothermic.', 'Endothermic reactions make the surroundings cooler.'], 'Endothermic'),
                tip('To test for carbon dioxide, bubble the gas through limewater. Limewater turns cloudy or milky.', 'Quick tip'),
              ],
            }),
            pg('ps4-chem-reactions-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-chem-reactions-p1', 'What is the pH of a neutral solution?', ['0', '7', '14', '3'], 1, 'Pure water is neutral and has a pH of 7.'),
                tf('xq-ps4-chem-reactions-p2', 'In a chemical reaction, atoms are rearranged, not created or destroyed.', true, 'The atoms in the reactants are rearranged to form the products, so mass is conserved.'),
                fill('xq-ps4-chem-reactions-p3', 'The reaction between an acid and an alkali produces a salt and [[1]].', [['water']], 'Acid + alkali → salt + water.'),
              ],
            }),
            pg('ps4-chem-reactions-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-chem-reactions-q1', 'Which gas is produced when an acid reacts with a metal carbonate?', ['Hydrogen', 'Oxygen', 'Carbon dioxide', 'Chlorine'], 2, 'Acid + metal carbonate → salt + water + carbon dioxide.'),
                fill('xq-ps4-chem-reactions-q2', 'A reaction that releases energy to the surroundings is called [[1]].', [['exothermic']], 'Exothermic reactions release energy and make the surroundings warmer.'),
                mcq('xq-ps4-chem-reactions-q3', 'What colour does litmus turn in an alkaline solution?', ['Red', 'Blue', 'Green', 'Colourless'], 1, 'Litmus turns blue in an alkali and red in an acid.'),
              ],
              blocks: [key('Reactions rearrange atoms, acids and alkalis sit on the pH scale, and reactions either release energy (exothermic) or absorb it (endothermic).', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reactions and energy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-chem-reactions-c1', 'What is the pH of a strong acid most likely to be?', ['1', '7', '9', '13'], 0, 'A strong acid has a pH well below 7, close to 0 or 1.'),
          tf('xq-ps4-chem-reactions-c2', 'Burning fuel is an exothermic reaction because it releases heat and light.', true, 'Combustion releases energy as heat and light, so it is exothermic.'),
          match('xq-ps4-chem-reactions-c3', 'Match each term to its meaning.', ['Reactant', 'Product', 'Neutralisation'], ['A new substance formed in a reaction', 'The reaction of an acid with an alkali to form salt and water', 'A starting substance in a reaction'], [2, 0, 1], 'A reactant is a starting substance, a product is a new substance formed, and neutralisation is the acid–alkali reaction.'),
          fill('xq-ps4-chem-reactions-c4', 'An [[1]] reaction absorbs energy from its surroundings, so the temperature falls.', [['endothermic']], 'Endothermic reactions absorb energy, which makes the surroundings cooler.'),
        ],
      },
      booster: [
        mcq('xq-ps4-chem-reactions-b1', 'Which reaction is endothermic?', ['Burning charcoal', 'A sports injury cold pack', 'Neutralisation', 'Respiration'], 1, 'A cold pack absorbs energy from its surroundings, so it is endothermic.'),
        tf('xq-ps4-chem-reactions-b2', 'Acid + metal → salt + hydrogen.', true, 'An acid reacting with a metal produces a salt and hydrogen gas.'),
      ],
    },
  },
];
