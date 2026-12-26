import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** England KS2: design and technology, music, PE, RE, French and Spanish. */
export const expE4: TopicExpansion[] = [
  {
    courseId: 'eng-ks2-dt',
    topic: {
      id: 'ks2-dt-design-make',
      title: 'Design, make and evaluate',
      strand: 'Design and make',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Research a problem, set design criteria, then make and evaluate a functional product safely.',
      objectives: [
        'Use research and design criteria to design functional products.',
        'Select and use tools, materials and techniques safely.',
      ],
      lessons: [
        {
          id: 'xl-ks2-dt-design-make',
          title: 'From idea to finished product',
          subtitle: 'Research, design, make, evaluate',
          objective: 'Follow the design process to plan, build and judge a product against clear criteria.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Design criteria', meaning: 'The list of things a good product must do or be like.' },
            { term: 'Prototype', meaning: 'A first test version that you make to check an idea.' },
            { term: 'Evaluate', meaning: 'Judge how well a finished product meets its design criteria.' },
          ],
          flashcards: [
            fc('What comes first in a design task?', 'Research: finding out what the user needs.'),
            fc('Why is a prototype useful?', 'It lets you test an idea before making the final product.'),
          ],
          pages: [
            pg('ks2-dt-design-make-1', 'teach', 'The design process', {
              tutorLine: 'Good products do not happen by accident. Let us follow the steps from idea to finished item.',
              blocks: [
                p('Designers work through clear steps. First they **research** the problem: who will use the product, and what do they need? Next they write **design criteria**. Then they **design**, **make**, and finally **evaluate** the finished product.'),
                ul(['Research: ask users what they want.', 'Design criteria: list what the product must do.', 'Design: sketch ideas and choose materials.', 'Make: build it carefully and safely.', 'Evaluate: test it and suggest improvements.']),
                table(['Step', 'Example: a pencil pot for your desk'], [
                  ['Research', 'Find out how many pens and pencils it must hold.'],
                  ['Design criteria', 'Stable, strong, fits on a shelf, made from safe materials.'],
                  ['Make and evaluate', 'Build it, test it, then judge it against each criterion.'],
                ]),
                key('A good product does its job well and meets every design criterion.', 'Remember'),
                tip('Common mistake: starting to build before you have decided what the product must do.', 'Avoid this'),
              ],
            }),
            pg('ks2-dt-design-make-2', 'example', 'Design and make in action', {
              blocks: [
                eg('Designing a pencil pot', ['Research: the pot will sit on a crowded desk.', 'Design criteria: stable, strong, easy to reach into.', 'Choose a strong card tube and a wide base so it does not tip over.', 'Make it, then test it with 20 pencils to check it stands firm.'], 'A stable pot that meets every design criterion'),
                eg('Using tools safely', ['Plan the join before cutting.', 'Clamp the wood or card so it cannot slip.', 'Hold a saw or craft knife away from your body.', 'Ask an adult to check the set-up first.'], 'Safe working is part of the design'),
                tip('Always keep safety in mind: sharp tools and heat need an adult to check your plan first.', 'Safety tip'),
              ],
            }),
            pg('ks2-dt-design-make-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-dt-design-make-p1', 'What should a designer do first when solving a problem?', ['Start cutting materials', 'Research what the user needs', 'Paint the finished product', 'Choose a colour'], 1, 'Designers start by researching the problem so they know what the product must do.'),
                tf('xq-ks2-dt-design-make-p2', 'A design criterion says what a successful product must do or be like.', true, 'Design criteria are the targets a product must meet, such as strength or size.'),
                fill('xq-ks2-dt-design-make-p3', 'After making a product, you test it and judge it against the design [[1]].', [['criteria', 'criterion']], 'Evaluating means checking the product against the design criteria.'),
              ],
            }),
            pg('ks2-dt-design-make-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-dt-design-make-q1', 'Why do designers make a prototype first?', ['To sell it as the final product', 'To test an idea before making the final version', 'To use up spare materials', 'To avoid drawing their ideas'], 1, 'A prototype is a test version that shows what works before the final product is made.'),
                fill('xq-ks2-dt-design-make-q2', 'When you judge how well a product meets its criteria, you [[1]] it.', [['evaluate', 'evaluates']], 'Evaluating means testing and judging the finished product against the criteria.'),
                tf('xq-ks2-dt-design-make-q3', 'It is safe to use a saw without clamping the wood first.', false, 'Wood should be clamped so it cannot slip while you cut.'),
              ],
              blocks: [key('Research, design criteria, design, make and evaluate: five steps that lead to a product that works.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Design, make and evaluate',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-dt-design-make-c1', 'Which of these is a design criterion for a lunchbox?', ['It is made by a machine', 'It keeps food safe and cool', 'It is the most expensive one', 'It has a picture on it'], 1, 'A design criterion describes what the product must do, such as keeping food safe and cool.'),
          tf('xq-ks2-dt-design-make-c2', 'Asking an adult to check your set-up is a safe way to use new tools.', true, 'An adult can check that the tools and materials are safe before you begin.'),
          match('xq-ks2-dt-design-make-c3', 'Match each tool to its main job.', ['Saw', 'Needle and thread', 'Whisk'], ['Mixing ingredients', 'Cutting wood', 'Joining fabric'], [1, 2, 0], 'A saw cuts wood, a needle and thread join fabric, and a whisk mixes ingredients.'),
          order('xq-ks2-dt-design-make-c4', 'Put the design steps in the usual order.', ['Make', 'Evaluate', 'Research', 'Design'], [2, 3, 0, 1], 'Designers research first, then design, then make, then evaluate the finished product.'),
        ],
      },
      booster: [
        mcq('xq-ks2-dt-design-make-b1', 'How do you check that a finished product meets its design criteria?', ['Guess', 'Test it and compare with each criterion', 'Ask a friend to buy it', 'Ignore the criteria'], 1, 'Evaluating means testing the product and checking it against each criterion.'),
        tf('xq-ks2-dt-design-make-b2', 'Design criteria help you decide whether a product is successful.', true, 'Criteria set the targets that the product is judged against.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-dt',
    topic: {
      id: 'ks2-dt-knowledge',
      title: 'Technical knowledge and cooking',
      strand: 'Technical knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how structures, mechanisms and simple circuits work, and how to cook savoury food safely.',
      objectives: [
        'Apply understanding of structures, mechanical systems and electrical systems.',
        'Prepare and cook a variety of mainly savoury dishes.',
      ],
      lessons: [
        {
          id: 'xl-ks2-dt-knowledge',
          title: 'Strong structures and safe cooking',
          subtitle: 'Structures, mechanisms, circuits and food',
          objective: 'Explain what makes a structure strong, how simple mechanisms and circuits work, and how to cook safely.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Structure', meaning: 'A frame or shell that holds something up, like a bridge or a tent.' },
            { term: 'Mechanism', meaning: 'Parts that move together to change a force or motion, such as levers and wheels.' },
            { term: 'Circuit', meaning: 'A complete loop that lets electricity flow to a bulb, buzzer or motor.' },
          ],
          flashcards: [
            fc('Which shape makes a frame much stronger: a square or a triangle?', 'A triangle.'),
            fc('Why must raw meat be kept apart from cooked food?', 'To stop harmful germs spreading to food that is ready to eat.'),
          ],
          pages: [
            pg('ks2-dt-knowledge-1', 'teach', 'Structures, mechanisms, circuits and food', {
              tutorLine: 'Let us explore what makes things strong, what makes things move, and how to cook with care.',
              blocks: [
                p('A **structure** is strong when its shape spreads forces out. Triangles and arch shapes are very stiff. Adding layers or folds, like corrugated card, also makes a material stronger.'),
                p('**Mechanisms** change the size or direction of a movement. A **lever** moves a load, a **slider** moves along a track, and a **wheel and axle** lets a vehicle roll.'),
                p('An **electrical system** needs a complete circuit. A cell (battery), wires, a switch and a lamp in a loop make the lamp light. A switch breaks and completes the loop.'),
                key('In a simple circuit, a break anywhere in the loop stops the current.', 'Remember'),
                ul(['Wash your hands before you cook and after touching raw meat.', 'Keep raw meat away from cooked and ready-to-eat food.', 'Cook food thoroughly so it is piping hot all the way through.']),
                tip('Choose a mainly savoury dish, such as vegetable soup, and plan your cooking steps before you start.', 'Cooking tip'),
              ],
            }),
            pg('ks2-dt-knowledge-2', 'example', 'How it works in practice', {
              blocks: [
                eg('Making a strong paper bridge', ['Lay a flat sheet of paper across two books and load it with coins. It sags easily.', 'Fold the paper into a corrugated ridge and try again. The folds make it stiffer.', 'Add triangles at the sides to spread the load.'], 'Corrugated, triangular folding makes the bridge much stronger'),
                eg('Testing a simple circuit', ['Join a cell, two wires, a switch and a lamp in one loop.', 'Open the switch: the loop is broken and the lamp goes dark.', 'Close the switch: current flows around the loop and the lamp lights.'], 'A closed loop lights the lamp'),
                tip('When you cook, clean surfaces before and after preparing food, and wash your hands again before you eat.', 'Cooking tip'),
              ],
            }),
            pg('ks2-dt-knowledge-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-dt-knowledge-p1', 'Which shape makes the strongest frame for a bridge?', ['Square', 'Triangle', 'Circle', 'Long rectangle'], 1, 'Triangles cannot change shape without bending their sides, so they make frames strong and stiff.'),
                tf('xq-ks2-dt-knowledge-p2', 'A switch lets you break and complete a circuit.', true, 'Opening the switch breaks the loop and closing it completes the loop again.'),
                fill('xq-ks2-dt-knowledge-p3', 'A wheel turns on a rod called an [[1]].', [['axle']], 'The axle is the rod that joins two wheels and lets them turn.'),
              ],
            }),
            pg('ks2-dt-knowledge-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-dt-knowledge-q1', 'Why must raw meat be kept apart from cooked food?', ['It makes the food taste better', 'To stop harmful germs spreading', 'It keeps the meat colder', 'To make cooking faster'], 1, 'Raw meat can carry harmful germs. Keeping it apart stops them spreading to cooked or ready-to-eat food.'),
                fill('xq-ks2-dt-knowledge-q2', 'Before you cook, you should wash your [[1]].', [['hands']], 'Washing hands removes germs and keeps food safe.'),
                tf('xq-ks2-dt-knowledge-q3', 'Food is cooked thoroughly when it is piping hot all the way through.', true, 'Piping hot all the way through means the food has been cooked thoroughly.'),
              ],
              blocks: [key('Strong structures spread forces, mechanisms move loads, circuits need a closed loop, and clean hands keep cooking safe.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Technical knowledge and cooking',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-dt-knowledge-c1', 'Which of these is an electrical component that can break a circuit?', ['Wheel', 'Switch', 'Lever', 'Slider'], 1, 'A switch breaks and completes a circuit to turn current off and on.'),
          match('xq-ks2-dt-knowledge-c2', 'Match each mechanism to what it does.', ['Lever', 'Slider', 'Axle'], ['Lets a wheel turn', 'Moves a flap along a track', 'Lifts or moves a load when pushed'], [2, 1, 0], 'A lever moves a load, a slider moves along a track, and an axle lets a wheel turn.'),
          tf('xq-ks2-dt-knowledge-c3', 'A slice of bread baked with cheese and vegetables can be a savoury dish.', true, 'A savoury dish is one that is not sweet, such as a vegetable and cheese bake.'),
          order('xq-ks2-dt-knowledge-c4', 'Put these cooking steps in a safe order.', ['Cook the food', 'Wash your hands', 'Clean the work surface', 'Serve and eat'], [1, 2, 0, 3], 'Wash your hands first, then clean the surface, cook the food, and serve and eat it.'),
        ],
      },
      booster: [
        mcq('xq-ks2-dt-knowledge-b1', 'Why does corrugated card bend less than a flat sheet?', ['It is wet', 'Its folds make it stiffer', 'It is heavier', 'It is round'], 1, 'The folded ridges act like tiny beams and make the card much stiffer.'),
        tf('xq-ks2-dt-knowledge-b2', 'A lever can lift or move a load.', true, 'A lever is a bar that turns around a point to move a load.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-music',
    topic: {
      id: 'ks2-music-perform',
      title: 'Performing and composing',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Sing and play alone and in groups, keep a steady pulse, and improvise and compose short pieces.',
      objectives: [
        'Play and perform in solo and ensemble contexts using voices and instruments.',
        'Improvise and compose music for a range of purposes.',
      ],
      lessons: [
        {
          id: 'xl-ks2-music-perform',
          title: 'Performing and composing together',
          subtitle: 'Pulse, rhythm, pitch and ensemble skills',
          objective: 'Keep a steady pulse, perform with others, and improvise and compose a short rhythm.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pulse', meaning: 'The steady beat that runs through a piece of music.' },
            { term: 'Tempo', meaning: 'How fast or slow the music is.' },
            { term: 'Ensemble', meaning: 'A group of musicians who perform together.' },
          ],
          flashcards: [
            fc('What is the steady beat in music called?', 'The pulse.'),
            fc('What does improvise mean?', 'Make up music on the spot.'),
          ],
          pages: [
            pg('ks2-music-perform-1', 'teach', 'The building blocks of music', {
              tutorLine: 'Let us feel the pulse, clap a rhythm and make up our own musical ideas.',
              blocks: [
                p('Every piece of music has a **pulse**: a steady beat you can tap your foot to. A **rhythm** is a pattern of long and short sounds that fit around the pulse.'),
                p('**Pitch** means how high or low a sound is. **Dynamics** are how loud or soft the music is, and **tempo** is how fast or slow it goes.'),
                ul(['Solo means performing on your own.', 'Ensemble means performing in a group and listening to each other.', 'Improvising means making up music on the spot.', 'Composing means planning and recording your own music.']),
                key('In an ensemble, everyone follows the same pulse and listens carefully.', 'Remember'),
                tip('Common mistake: rushing faster than the pulse. Count quietly in your head to stay steady.', 'Avoid this'),
              ],
            }),
            pg('ks2-music-perform-2', 'example', 'Clap and create', {
              blocks: [
                eg('Clapping a four-beat rhythm', ['Count 1, 2, 3, 4 at a steady pace: that is the pulse.', 'Clap on beat 1 and beat 3. Leave beats 2 and 4 silent.', 'Repeat it three times without speeding up.'], 'A steady pattern of clap, rest, clap, rest'),
                eg('Composing a four-beat piece', ['Choose a tempo: slow, medium or fast.', 'Pick two sounds, such as a clap and a table tap.', 'Arrange them over four pulses, for example tap, clap, tap, rest.', 'Write the pattern using simple symbols, then perform it for a partner.'], 'A short pattern of tap, clap, tap, rest that can be repeated'),
                tip('Add dynamics for effect: start soft, then grow louder on the last repeat.', 'Performance tip'),
              ],
            }),
            pg('ks2-music-perform-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-music-perform-p1', 'What is the steady beat that runs through a piece of music called?', ['Tempo', 'Pulse', 'Dynamics', 'Pitch'], 1, 'The pulse is the steady beat you can tap along to.'),
                tf('xq-ks2-music-perform-p2', 'To improvise means to make up music on the spot.', true, 'Improvising is creating music as you perform it, without planning every note.'),
                fill('xq-ks2-music-perform-p3', 'The speed of the music, fast or slow, is called the [[1]].', [['tempo']], 'Tempo describes how fast or slow the music is.'),
              ],
            }),
            pg('ks2-music-perform-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-music-perform-q1', 'Playing or singing together in a group is called performing in an …', ['solo', 'ensemble', 'echo', 'orchestra pit'], 1, 'An ensemble is a group of performers who play or sing together.'),
                fill('xq-ks2-music-perform-q2', 'How loud or soft the music is is called the [[1]].', [['dynamics']], 'Dynamics describes whether the music is loud or soft.'),
                tf('xq-ks2-music-perform-q3', 'A rhythm is a pattern of long and short sounds.', true, 'A rhythm is a pattern of sounds of different lengths that fits around the pulse.'),
              ],
              blocks: [key('Follow the pulse, listen to the group, and use rhythm, pitch, tempo and dynamics to shape your music.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing and composing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-music-perform-c1', 'A performer plays a piece alone. What is this called?', ['An ensemble', 'A solo', 'A chorus', 'A duet'], 1, 'Performing alone is called a solo.'),
          tf('xq-ks2-music-perform-c2', 'When you compose music, you plan and create your own piece.', true, 'Composing means creating and organising your own music.'),
          match('xq-ks2-music-perform-c3', 'Match each musical word to its meaning.', ['Tempo', 'Dynamics', 'Pitch'], ['High or low', 'Fast or slow', 'Loud or soft'], [1, 2, 0], 'Tempo is fast or slow, dynamics is loud or soft, and pitch is high or low.'),
          fill('xq-ks2-music-perform-c4', 'Musicians in an ensemble listen and follow the same [[1]] to stay together.', [['pulse', 'beat']], 'Following the same pulse keeps an ensemble together.'),
        ],
      },
      booster: [
        mcq('xq-ks2-music-perform-b1', 'Which word describes how high or low a sound is?', ['Tempo', 'Dynamics', 'Pitch', 'Pulse'], 2, 'Pitch tells you whether a sound is high or low.'),
        tf('xq-ks2-music-perform-b2', 'A solo performer plays alone.', true, 'A solo is a performance by one person.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-music',
    topic: {
      id: 'ks2-music-listen',
      title: 'Listening and history',
      strand: 'Listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Listen for instruments, tempo, dynamics and melody, and meet composers and periods in music history.',
      objectives: [
        'Listen with attention to detail and recall sounds.',
        'Develop an understanding of the history of music.',
      ],
      lessons: [
        {
          id: 'xl-ks2-music-listen',
          title: 'Listening closely and music through time',
          subtitle: 'What to listen for and how music has changed',
          objective: 'Describe what you hear using musical words and place famous composers in their periods.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Melody', meaning: 'The tune you can hum or sing.' },
            { term: 'Accompaniment', meaning: 'The music that plays along to support the melody.' },
            { term: 'Orchestra', meaning: 'A large group of musicians who play string, woodwind, brass and percussion instruments together.' },
          ],
          flashcards: [
            fc('Name a composer from the Baroque period.', 'Johann Sebastian Bach.'),
            fc('What is the tune you can hum called?', 'The melody.'),
          ],
          pages: [
            pg('ks2-music-listen-1', 'teach', 'How to listen carefully', {
              tutorLine: 'Listening is an active skill. Let us tune our ears to the details in music.',
              blocks: [
                p('When you listen closely, you can notice the **instruments**, the **tempo** (fast or slow), the **dynamics** (loud or soft), the **pitch** and the **mood**. Try to hear the main **melody** and the accompaniment underneath it.'),
                p('Music has changed across history. In the **Baroque** period, composers such as Johann Sebastian Bach wrote music with flowing, decorated lines. In the **Classical** period, composers such as Wolfgang Amadeus Mozart wrote clear, balanced melodies. **Beethoven** bridged the Classical and Romantic periods, and the **20th century** brought jazz, blues and recorded music.'),
                table(['Period', 'What to listen for'], [['Baroque', 'Flowing lines and decorated melodies'], ['Classical', 'Clear, balanced melodies and neat structures'], ['Romantic', 'Strong emotions and a larger orchestra'], ['20th century', 'New rhythms, jazz influences and recorded sound']]),
                key('Listen for the instruments, the tempo, the dynamics and the mood.', 'Remember'),
                tip('Listen to a piece twice. The second time, pick out one instrument and follow it.', 'Listening tip'),
              ],
            }),
            pg('ks2-music-listen-2', 'example', 'Listening in action', {
              blocks: [
                eg('Describing a piece of music', ['First listen: what instruments can you hear?', 'Next: is the tempo fast or slow? Is the music loud or soft?', 'Then: can you hum the melody? What mood does it create?', 'Finally: which period does it sound like, and why?'], 'A description such as: soft strings, slow tempo, calm mood, clear melody'),
                eg('Hearing a repeating pattern', ['Listen for a short tune that comes back again.', 'Tap the pattern as it returns.', 'Notice whether the second time is louder or softer or has more instruments.'], 'A repeated tune with a change on its return'),
                tip('Use musical words in your answers: tempo, dynamics, pitch, melody, accompaniment, mood.', 'Listening tip'),
              ],
            }),
            pg('ks2-music-listen-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-music-listen-p1', 'What does the word “tempo” describe?', ['How loud or soft the music is', 'How fast or slow the music is', 'How high or low a note is', 'Which instrument plays the tune'], 1, 'Tempo describes the speed of the music: fast or slow.'),
                tf('xq-ks2-music-listen-p2', 'Beethoven wrote music that bridged the Classical and Romantic periods.', true, 'Beethoven is known for linking the Classical and Romantic periods.'),
                fill('xq-ks2-music-listen-p3', 'Johann Sebastian Bach composed music in the [[1]] period.', [['baroque']], 'Bach is one of the most famous composers of the Baroque period.'),
              ],
            }),
            pg('ks2-music-listen-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-music-listen-q1', 'Which of these is a family of instruments in an orchestra?', ['Strings', 'Crayons', 'Pebbles', 'Keys only'], 0, 'An orchestra includes string, woodwind, brass and percussion families.'),
                fill('xq-ks2-music-listen-q2', 'The tune you can hum is called the [[1]].', [['melody', 'tune']], 'The melody is the main tune of a piece of music.'),
                tf('xq-ks2-music-listen-q3', 'Wolfgang Amadeus Mozart composed in the Classical period.', true, 'Mozart is a famous composer of the Classical period.'),
              ],
              blocks: [key('Listen for instruments, tempo, dynamics and melody, and remember that music has changed across periods of history.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Listening and history',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-music-listen-c1', 'Which word describes how loud or soft the music is?', ['Tempo', 'Dynamics', 'Pitch', 'Melody'], 1, 'Dynamics describes how loud or soft the music is.'),
          match('xq-ks2-music-listen-c2', 'Match each composer to the period they are linked with.', ['Bach', 'Mozart', 'Beethoven'], ['Classical period', 'Bridged the Classical and Romantic periods', 'Baroque period'], [2, 0, 1], 'Bach is linked with the Baroque period, Mozart with the Classical period, and Beethoven bridged the Classical and Romantic periods.'),
          tf('xq-ks2-music-listen-c3', 'The accompaniment is the music that supports the main tune.', true, 'The accompaniment plays alongside and supports the melody.'),
          order('xq-ks2-music-listen-c4', 'Put these musical periods in order, earliest first.', ['Classical', '20th century', 'Baroque', 'Romantic'], [2, 0, 3, 1], 'The Baroque period came first, then the Classical, then the Romantic period, then the 20th century.'),
        ],
      },
      booster: [
        mcq('xq-ks2-music-listen-b1', 'What is the tune you can hum called?', ['The rhythm', 'The melody', 'The dynamics', 'The tempo'], 1, 'The melody is the main tune of a piece.'),
        tf('xq-ks2-music-listen-b2', 'Listening carefully helps you recall sounds in music.', true, 'Focused listening helps you remember and recognise sounds.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-pe',
    topic: {
      id: 'ks2-pe-games',
      title: 'Games and athletics',
      strand: 'Physical activity',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn attacking and defending skills in competitive games and build technique, strength and stamina in athletics.',
      objectives: [
        'Play competitive games, applying principles of attacking and defending.',
        'Develop flexibility, strength, technique and stamina in athletics.',
      ],
      lessons: [
        {
          id: 'xl-ks2-pe-games',
          title: 'Attack, defend and run well',
          subtitle: 'Invasion games and athletics',
          objective: 'Find space to attack, mark to defend, and use good technique in running and jumping.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Attacking', meaning: 'Trying to score by finding space and moving the ball towards the goal.' },
            { term: 'Defending', meaning: 'Trying to stop the other team scoring by marking players and covering space.' },
            { term: 'Stamina', meaning: 'Being able to keep exercising for longer without getting too tired.' },
          ],
          flashcards: [
            fc('Name one attacking skill in an invasion game.', 'Finding space, passing and moving, or creating a shooting chance.'),
            fc('Why should you warm up before exercise?', 'To prepare your muscles and lower the risk of injury.'),
          ],
          pages: [
            pg('ks2-pe-games-1', 'teach', 'Attacking and defending', {
              tutorLine: 'Let us look at how teams attack, how they defend, and how athletes prepare their bodies.',
              blocks: [
                p('In invasion games such as netball, football and rugby, teams **attack** and **defend**. Attackers try to keep the ball and find **space** to move towards the goal. Defenders try to win the ball back and protect the goal.'),
                ul(['Attacking: spread out, find space, pass and move.', 'Defending: mark an opponent, stay goal-side, watch the ball.', 'Fair play: follow the rules and respect the referee and other players.']),
                p('In **athletics**, success comes from good **technique**. Runners drive their arms, jumpers bend their knees to land softly, and throwers use a safe, controlled action. **Flexibility** is the range of movement in your joints. **Stamina** helps you keep going in longer races.'),
                key('Warm up before exercise to prepare your muscles and lower the risk of injury.', 'Remember'),
                tip('Common mistake: watching the ball while marking. Stay between your opponent and the goal.', 'Avoid this'),
              ],
            }),
            pg('ks2-pe-games-2', 'example', 'Tactics and technique', {
              blocks: [
                eg('A 2 v 1 attack in football', ['The attacker with the ball draws the defender towards them.', 'The second attacker moves into the space left behind.', 'A quick pass puts the second attacker through to shoot.'], 'A pass and move creates a shooting chance'),
                eg('Improving a sprint start', ['Warm up with a gentle jog and leg swings.', 'Start on the signal with a strong push from both legs.', 'Drive your arms and legs quickly and stay relaxed to hold your speed.'], 'A fast start with a strong drive from the legs'),
                tip('Warm up before exercise and cool down afterwards with gentle movement.', 'Safety tip'),
              ],
            }),
            pg('ks2-pe-games-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-pe-games-p1', 'What is the main aim of an attacker in an invasion game?', ['To stay still', 'To find space and move towards the goal', 'To mark the referee', 'To slow the game down'], 1, 'Attackers find space and move the ball towards the goal to score.'),
                tf('xq-ks2-pe-games-p2', 'A warm-up helps prepare your body for exercise.', true, 'Warming up raises body temperature and loosens muscles before activity.'),
                fill('xq-ks2-pe-games-p3', 'Being able to keep going for longer in a race uses your [[1]].', [['stamina']], 'Stamina is the ability to keep exercising for longer without tiring too quickly.'),
              ],
            }),
            pg('ks2-pe-games-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-pe-games-q1', 'Which action is a defending skill?', ['Finding space to receive a pass', 'Staying goal-side of your opponent', 'Driving arms in a sprint', 'Bending knees to land softly'], 1, 'Staying between your opponent and the goal helps you defend.'),
                fill('xq-ks2-pe-games-q2', 'A [[1]] makes sure the rules are followed and the game is fair.', [['referee', 'umpire']], 'The referee or umpire applies the rules so the game is fair.'),
                tf('xq-ks2-pe-games-q3', 'Flexibility means the range of movement in your joints.', true, 'Flexibility is how far your joints can move comfortably.'),
              ],
              blocks: [key('Find space to attack, mark goal-side to defend, warm up, and use good technique in athletics.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Games and athletics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-pe-games-c1', 'In an invasion game, what does a defender try to do?', ['Find space to score', 'Protect the goal and win the ball', 'Run the longest distance', 'Warm up the team'], 1, 'Defenders protect the goal and try to win the ball back.'),
          match('xq-ks2-pe-games-c2', 'Match each athletics word to its meaning.', ['Sprint', 'Stamina', 'Flexibility'], ['The range of movement in your joints', 'A short, fast run', 'Being able to keep going for longer'], [1, 2, 0], 'A sprint is a short fast run, stamina helps you keep going, and flexibility is the range of movement in your joints.'),
          tf('xq-ks2-pe-games-c3', 'Good technique helps athletes move more efficiently.', true, 'Good technique helps athletes use their energy well and perform better.'),
          multi('xq-ks2-pe-games-c4', 'Which of these are attacking skills in an invasion game?', ['Finding space', 'Passing and moving', 'Marking an opponent', 'Tracking back to goal'], [0, 1], 'Finding space and passing and moving are attacking skills. Marking and tracking back are defending skills.'),
        ],
      },
      booster: [
        mcq('xq-ks2-pe-games-b1', 'Which is a defending action?', ['Finding space', 'Marking an opponent', 'Taking a shot', 'Sprinting to the line'], 1, 'Marking an opponent is a defending action.'),
        tf('xq-ks2-pe-games-b2', 'Fair play means following the rules and respecting others.', true, 'Fair play is about following the rules and respecting everyone in the game.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-pe',
    topic: {
      id: 'ks2-pe-other',
      title: 'Dance, gymnastics and outdoor adventure',
      strand: 'Physical activity',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Create dance phrases, hold controlled gymnastic balances, and solve outdoor adventure challenges as a team.',
      objectives: [
        'Perform dances and gymnastic sequences.',
        'Take part in outdoor and adventurous activity challenges.',
      ],
      lessons: [
        {
          id: 'xl-ks2-pe-other',
          title: 'Dance, balances and team challenges',
          subtitle: 'Dance, gymnastics and outdoor and adventurous activity',
          objective: 'Perform a short dance phrase, hold a controlled balance, and follow safety rules in outdoor challenges.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Motif', meaning: 'A short movement idea that can be repeated and developed in a dance.' },
            { term: 'Balance', meaning: 'Holding your body still and steady on a small base, such as one foot.' },
            { term: 'Orienteering', meaning: 'Finding checkpoints by following a map or set of clues.' },
          ],
          flashcards: [
            fc('Name three dance actions.', 'Travel, jump and turn are all dance actions.'),
            fc('What equipment makes a gymnastics floor safer?', 'Mats.'),
          ],
          pages: [
            pg('ks2-pe-other-1', 'teach', 'Dance, gymnastics and the outdoors', {
              tutorLine: 'Let us explore three ways to move: dancing, balancing and adventuring outdoors.',
              blocks: [
                p('**Dance** uses actions such as travel, jump, turn and gesture. Dancers combine these with changes in space, speed and timing. A short pattern of moves that is repeated is called a **motif**.'),
                p('**Gymnastics** develops control of the whole body through balances, travels, rolls and jumps. A good balance is held still for a count of three. Always warm up and use mats for safety.'),
                p('**Outdoor and adventurous activity** includes orienteering and team challenges. You follow a map or clues, find checkpoints, and work together. Teamwork, listening and following safety rules matter more than speed.'),
                key('In gymnastics, hold each balance still and controlled before you move on.', 'Remember'),
                ul(['Dance: travel, jump, turn, gesture.', 'Gymnastics: balance, roll, travel, jump.', 'Outdoor adventure: map, checkpoint, teamwork, safety.']),
              ],
            }),
            pg('ks2-pe-other-2', 'example', 'Devising and solving', {
              blocks: [
                eg('Building a three-move dance phrase', ['Choose three actions: a jump, a turn and a travel.', 'Decide on a clear starting shape.', 'Link the moves smoothly and hold the ending shape for a moment.', 'Repeat the phrase, then add a change in level, such as going low.'], 'A three-move phrase with a clear start and end'),
                eg('Finding a checkpoint in orienteering', ['Read the clue or map symbol together as a team.', 'Choose a route and check landmarks on the way.', 'Stay together, follow safety rules, and tick off the checkpoint when you find it.'], 'The checkpoint found safely by the whole team'),
                tip('In every activity, warm up first and stop if anything hurts.', 'Safety tip'),
              ],
            }),
            pg('ks2-pe-other-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-pe-other-p1', 'Which of these is a key skill in gymnastics?', ['Holding a controlled balance', 'Scoring a goal', 'Running a marathon', 'Throwing a javelin'], 0, 'Gymnastics includes balances, rolls, travels and jumps performed with control.'),
                tf('xq-ks2-pe-other-p2', 'A map and clues help you find checkpoints in orienteering.', true, 'Orienteering uses a map or clues to guide you to checkpoints.'),
                fill('xq-ks2-pe-other-p3', 'In dance, moving from one place to another is called [[1]].', [['travel', 'travelling']], 'Travelling means moving through the space from one place to another.'),
              ],
            }),
            pg('ks2-pe-other-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-pe-other-q1', 'How long should you hold a balance in gymnastics to show control?', ['Less than a second', 'A count of three', 'Five minutes', 'Until someone claps'], 1, 'Holding a balance still for a count of three shows control.'),
                fill('xq-ks2-pe-other-q2', 'A soft [[1]] on the floor makes gymnastics safer for rolls and landings.', [['mat']], 'Mats cushion landings and help keep gymnasts safe.'),
                tf('xq-ks2-pe-other-q3', 'In an outdoor challenge, listening to your team helps you solve the task.', true, 'Teamwork and good listening help a team solve outdoor challenges safely.'),
              ],
              blocks: [key('Dance with actions and space, balance with control on mats, and use teamwork and safety outdoors.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Dance, gymnastics and outdoor adventure',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-pe-other-c1', 'Which of these is a dance action?', ['Holding a plank', 'Turning', 'Throwing a shot put', 'Marking a player'], 1, 'Turning is one of the main dance actions, along with travel, jump and gesture.'),
          tf('xq-ks2-pe-other-c2', 'Holding a balance still for a count of three shows control.', true, 'Control means keeping the balance steady and still.'),
          match('xq-ks2-pe-other-c3', 'Match each activity to its typical actions.', ['Dance', 'Gymnastics', 'Outdoor adventure'], ['Balances, rolls and jumps', 'A map and checkpoints', 'Travel, jump, turn and gesture'], [2, 0, 1], 'Dance uses travel, jump, turn and gesture. Gymnastics uses balances, rolls and jumps. Outdoor adventure uses a map and checkpoints.'),
          fill('xq-ks2-pe-other-c4', 'Outdoor challenges need good [[1]] work, such as listening and helping each other.', [['team']], 'Teamwork means working together, listening and helping each other.'),
        ],
      },
      booster: [
        mcq('xq-ks2-pe-other-b1', 'What is a short repeated movement idea in dance called?', ['A motif', 'A checkpoint', 'A mat', 'A sprint'], 0, 'A motif is a short movement idea that is repeated and developed.'),
        tf('xq-ks2-pe-other-b2', 'In orienteering you should stay with your team and follow safety rules.', true, 'Orienteering is a team activity where safety and staying together matter.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-re',
    topic: {
      id: 'ks2-re-beliefs',
      title: 'Beliefs and practices',
      strand: 'Beliefs and practices',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe and compare beliefs, holy books and places of worship in several religions, and see what they share.',
      objectives: ['Describe and compare beliefs and practices in a range of religions.'],
      lessons: [
        {
          id: 'xl-ks2-re-beliefs',
          title: 'What people believe and how they practise',
          subtitle: 'Beliefs, holy books and places of worship',
          objective: 'Describe key features of several religions and compare what they share and how they differ.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Belief', meaning: 'An idea that someone trusts and lives by.' },
            { term: 'Holy book', meaning: 'A sacred text that guides a religious community.' },
            { term: 'Place of worship', meaning: 'A building or space where people gather to pray and worship.' },
          ],
          flashcards: [
            fc('What is the place of worship for Muslims called?', 'A mosque.'),
            fc('What is the holy book of Judaism called?', 'The Torah.'),
          ],
          pages: [
            pg('ks2-re-beliefs-1', 'teach', 'Beliefs and practices around us', {
              tutorLine: 'Let us learn about what people believe and how they practise their faith with care and respect.',
              blocks: [
                p('People in Britain follow many religions, and some people have no religion. Each religion has its own **beliefs**, **holy books** and **practices** such as prayer, festivals and caring for others.'),
                table(['Religion', 'Place of worship', 'Holy book'], [
                  ['Christianity', 'Church', 'The Bible'],
                  ['Islam', 'Mosque', 'The Qur’an'],
                  ['Judaism', 'Synagogue', 'The Torah'],
                  ['Hinduism', 'Mandir', 'The Vedas'],
                  ['Sikhism', 'Gurdwara', 'The Guru Granth Sahib'],
                ]),
                p('Religions share many values, such as kindness, honesty and caring for people in need. People of the same religion may also practise in different ways, for example in how often they pray or which festivals they keep.'),
                key('Different religions have different beliefs, holy books and places of worship, and many share values such as kindness and caring for others.', 'Remember'),
                tip('When you compare religions, use neutral words such as “some Christians” or “many Muslims”. This shows respect for different beliefs.', 'Respect tip'),
              ],
            }),
            pg('ks2-re-beliefs-2', 'example', 'Comparing with respect', {
              blocks: [
                eg('How are a church and a mosque alike and different?', ['Both are places where people gather to worship and to support each other.', 'A church is the place of worship for Christians; a mosque serves Muslims.', 'Many mosques have a prayer hall and a courtyard or washing area; many churches have an altar or communion table.', 'They differ in design and customs, yet both are places of prayer and community.'], 'Alike: both are places of worship and community. Different: the religion, customs and building design.'),
                eg('Comparing holy books', ['Find which book belongs to which religion.', 'Notice that each book is used in worship, prayer and teaching.', 'Think of one way they are used, such as readings in a service or a prayer at home.'], 'Each religion has a holy book that guides and teaches its followers.'),
                tip('Comparing means looking at similarities and differences, not saying one is better than the other.', 'Respect tip'),
              ],
            }),
            pg('ks2-re-beliefs-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-re-beliefs-p1', 'Where do Muslims go to worship?', ['A church', 'A mosque', 'A synagogue', 'A mandir'], 1, 'A mosque is the place of worship for Muslims.'),
                tf('xq-ks2-re-beliefs-p2', 'People of the same religion may practise in different ways.', true, 'Within any religion, people differ in how often they pray, what they wear and how they keep festivals.'),
                fill('xq-ks2-re-beliefs-p3', 'The holy book of Christianity is the [[1]].', [['bible']], 'The Bible is the holy book of Christianity.'),
              ],
            }),
            pg('ks2-re-beliefs-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-re-beliefs-q1', 'Which holy book belongs to Judaism?', ['The Bible', 'The Torah', 'The Qur’an', 'The Vedas'], 1, 'The Torah is the holy book of Judaism.'),
                fill('xq-ks2-re-beliefs-q2', 'Sikhs worship at a [[1]].', [['gurdwara']], 'A gurdwara is the Sikh place of worship.'),
                tf('xq-ks2-re-beliefs-q3', 'Hindus often worship at a mandir.', true, 'A mandir is the Hindu place of worship.'),
              ],
              blocks: [key('Religions have their own beliefs, holy books and places of worship, and many share values such as kindness.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Beliefs and practices',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-re-beliefs-c1', 'What is the place of worship for Jews called?', ['Mosque', 'Synagogue', 'Mandir', 'Gurdwara'], 1, 'A synagogue is the Jewish place of worship.'),
          match('xq-ks2-re-beliefs-c2', 'Match each religion to its place of worship.', ['Christianity', 'Islam', 'Judaism'], ['Synagogue', 'Church', 'Mosque'], [1, 2, 0], 'Christians worship in a church, Muslims in a mosque, and Jews in a synagogue.'),
          tf('xq-ks2-re-beliefs-c3', 'Many religions teach that people should care for others.', true, 'Kindness and caring for others are values shared by many religions.'),
          fill('xq-ks2-re-beliefs-c4', 'The holy book of Islam is the [[1]].', [['qur’an', 'quran', 'qur\'an', 'koran']], 'The Qur’an is the holy book of Islam.'),
        ],
      },
      booster: [
        mcq('xq-ks2-re-beliefs-b1', 'Which religion uses the Guru Granth Sahib as its holy book?', ['Islam', 'Sikhism', 'Christianity', 'Hinduism'], 1, 'The Guru Granth Sahib is the holy book of Sikhism.'),
        tf('xq-ks2-re-beliefs-b2', 'A mandir is a Hindu place of worship.', true, 'Hindus worship at a mandir.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-re',
    topic: {
      id: 'ks2-re-festivals',
      title: 'Festivals, stories and symbols',
      strand: 'Beliefs and practices',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore festivals, sacred stories and symbols from several religions and what they mean to believers.',
      objectives: ['Explore festivals, stories and symbols and what they mean to believers.'],
      lessons: [
        {
          id: 'xl-ks2-re-festivals',
          title: 'Festivals, stories and symbols',
          subtitle: 'Celebrations and what they mean',
          objective: 'Name key festivals and symbols, say which religion they belong to, and explain what they mean.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Festival', meaning: 'A special time of celebration or remembrance.' },
            { term: 'Symbol', meaning: 'A sign or picture that stands for an idea or a religion.' },
            { term: 'Sacred story', meaning: 'A story from a religion that teaches about beliefs and values.' },
          ],
          flashcards: [
            fc('Which festival marks the end of Ramadan?', 'Eid al-Fitr.'),
            fc('What does the Star of David stand for?', 'Judaism.'),
          ],
          pages: [
            pg('ks2-re-festivals-1', 'teach', 'Festivals, stories and symbols', {
              tutorLine: 'Festivals, stories and symbols help people remember what matters to them. Let us learn about some of them.',
              blocks: [
                p('A **festival** is a special time when people remember, celebrate and share food with their community. **Stories** from a religion teach about beliefs and values, and **symbols** are signs that stand for a religion or an idea.'),
                ul(['Christians celebrate Christmas (the birth of Jesus) and Easter.', 'Muslims celebrate Eid al-Fitr at the end of Ramadan.', 'Jews celebrate Hanukkah, the festival of lights.', 'Hindus celebrate Diwali, the festival of lights.', 'Sikhs celebrate Vaisakhi, and Buddhists celebrate Wesak.'], ),
                table(['Symbol', 'Religion'], [['Cross', 'Christianity'], ['Star of David', 'Judaism'], ['Crescent and star', 'Islam'], ['Om', 'Hinduism'], ['Khanda', 'Sikhism']]),
                key('Festivals bring communities together to remember, celebrate and share.', 'Remember'),
                tip('Symbols are treated with respect by believers. Describe them carefully and neutrally.', 'Respect tip'),
              ],
            }),
            pg('ks2-re-festivals-2', 'example', 'Looking at meaning', {
              blocks: [
                eg('Why do Christians celebrate Christmas?', ['Christmas remembers the birth of Jesus.', 'Christians tell the story of Jesus being born in Bethlehem.', 'Many people celebrate by gathering with family, singing carols and sharing gifts.'], 'Christmas celebrates the birth of Jesus, and families often share time and gifts together.'),
                eg('What does the festival of Diwali show?', ['Diwali is a festival of lights celebrated by Hindus, and also by Sikhs and Jains.', 'People light lamps called divas to stand for light overcoming darkness.', 'Families share food, decorations and gifts.'], 'Diwali is the festival of lights, standing for light overcoming darkness.'),
                tip('Stories in religions often teach a lesson about how people should live.', 'Think about it'),
              ],
            }),
            pg('ks2-re-festivals-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-re-festivals-p1', 'Which festival marks the end of Ramadan for Muslims?', ['Diwali', 'Eid al-Fitr', 'Hanukkah', 'Wesak'], 1, 'Eid al-Fitr is the Muslim festival that marks the end of Ramadan.'),
                tf('xq-ks2-re-festivals-p2', 'The cross is a symbol of Christianity.', true, 'The cross is the main symbol of Christianity.'),
                fill('xq-ks2-re-festivals-p3', 'Diwali is often called the festival of [[1]].', [['lights']], 'Diwali is known as the festival of lights.'),
              ],
            }),
            pg('ks2-re-festivals-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-re-festivals-q1', 'Which festival is celebrated by Jewish people?', ['Hanukkah', 'Vaisakhi', 'Eid al-Fitr', 'Wesak'], 0, 'Hanukkah is a Jewish festival of lights.'),
                fill('xq-ks2-re-festivals-q2', 'The Star of [[1]] is a symbol of Judaism.', [['david']], 'The Star of David is a symbol of Judaism.'),
                tf('xq-ks2-re-festivals-q3', 'Wesak is a Buddhist festival.', true, 'Wesak is celebrated by Buddhists.'),
              ],
              blocks: [key('Festivals, stories and symbols help people remember and share what their religion teaches.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Festivals, stories and symbols',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-re-festivals-c1', 'Which festival is celebrated by Sikhs?', ['Hanukkah', 'Wesak', 'Vaisakhi', 'Eid al-Fitr'], 2, 'Vaisakhi is an important Sikh festival.'),
          match('xq-ks2-re-festivals-c2', 'Match each symbol to its religion.', ['Cross', 'Khanda', 'Om'], ['Hinduism', 'Christianity', 'Sikhism'], [1, 2, 0], 'The cross is a Christian symbol, the Khanda is a Sikh symbol, and Om is a Hindu symbol.'),
          tf('xq-ks2-re-festivals-c3', 'A sacred story teaches about beliefs and values.', true, 'Sacred stories pass on beliefs and lessons about how to live.'),
          fill('xq-ks2-re-festivals-c4', 'Christians celebrate the birth of Jesus at [[1]].', [['christmas']], 'Christmas is when Christians celebrate the birth of Jesus.'),
        ],
      },
      booster: [
        mcq('xq-ks2-re-festivals-b1', 'Which symbol is associated with Judaism?', ['Crescent and star', 'Star of David', 'Cross', 'Om'], 1, 'The Star of David is a symbol of Judaism.'),
        tf('xq-ks2-re-festivals-b2', 'Eid al-Fitr is celebrated by Muslims.', true, 'Eid al-Fitr is a Muslim festival.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-re',
    topic: {
      id: 'ks2-re-ethics',
      title: 'Ethics and values',
      strand: 'Ethics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Discuss right and wrong, explore values such as honesty and fairness, and learn to disagree with respect.',
      objectives: ['Discuss questions of right and wrong and the values that guide people.'],
      lessons: [
        {
          id: 'xl-ks2-re-ethics',
          title: 'Right, wrong and shared values',
          subtitle: 'Ethics, values and respect',
          objective: 'Explain what ethics is, name values that guide people, and discuss right and wrong with respect.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ethics', meaning: 'Thinking carefully about what is right and wrong and why.' },
            { term: 'Value', meaning: 'Something a person believes is important, such as honesty or kindness.' },
            { term: 'Respect', meaning: 'Treating other people and their beliefs with care and consideration.' },
          ],
          flashcards: [
            fc('What is the Golden Rule?', 'Treat others as you would like to be treated.'),
            fc('Name three values that guide people.', 'Honesty, kindness and fairness.'),
          ],
          pages: [
            pg('ks2-re-ethics-1', 'teach', 'Thinking about right and wrong', {
              tutorLine: 'Let us think about right and wrong, the values that guide us, and how to disagree well.',
              blocks: [
                p('**Ethics** is about asking what is right and what is wrong, and why. People are guided by **values** such as honesty, kindness, fairness, courage and responsibility.'),
                p('People learn values from their families, communities, religions and beliefs, and the law. Some people are religious and some are not, and both groups think carefully about right and wrong.'),
                p('Many religions and cultures teach a version of the **Golden Rule**: treat others as you would like to be treated. When people disagree, they can still show respect by listening and speaking politely.'),
                key('People can disagree about the right choice and still treat each other with respect.', 'Remember'),
                tip('A good way to think about a hard choice: ask how each option affects the people involved.', 'Try it'),
              ],
            }),
            pg('ks2-re-ethics-2', 'example', 'Working through a dilemma', {
              blocks: [
                eg('Your friend asks what you think of their new picture', ['Think about the values involved: honesty and kindness.', 'Is the picture finished? Could your friend improve it with a helpful idea?', 'A respectful answer might be: “I like the bright colours. Maybe add more detail to the sky.”', 'This is honest and kind at the same time.'], 'Be honest in a kind way'),
                eg('Someone in your class is left out at playtime', ['Notice what is happening and think about the value of fairness.', 'Consider what you could do: invite them to join, or tell an adult if they are being unkind.', 'Acting on the value of fairness helps everyone feel included.'], 'Invite them to join in'),
                tip('Asking “How would I feel if someone did that to me?” is a useful way to test a choice.', 'Try it'),
              ],
            }),
            pg('ks2-re-ethics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-re-ethics-p1', 'What value is shown when you give everyone an equal chance?', ['Honesty', 'Fairness', 'Courage', 'Kindness'], 1, 'Fairness means giving everyone an equal chance.'),
                tf('xq-ks2-re-ethics-p2', 'Only religious people think about right and wrong.', false, 'People of all beliefs and those with no religion think carefully about right and wrong.'),
                fill('xq-ks2-re-ethics-p3', 'Treating others as you would like to be treated is called the [[1]] rule.', [['golden']], 'The Golden Rule teaches people to treat others as they would like to be treated.'),
              ],
            }),
            pg('ks2-re-ethics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-re-ethics-q1', 'Which value is shown when you tell the truth?', ['Honesty', 'Courage', 'Fairness', 'Responsibility'], 0, 'Honesty means telling the truth.'),
                fill('xq-ks2-re-ethics-q2', 'Ethics asks what is [[1]] and wrong.', [['right']], 'Ethics is about thinking carefully about right and wrong.'),
                tf('xq-ks2-re-ethics-q3', 'Laughing at someone because of their beliefs is respectful.', false, 'Respect means treating other people and their beliefs with care, not laughing at them.'),
              ],
              blocks: [key('Ethics is about asking what is right and wrong. Values such as honesty, fairness and respect guide our choices.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Ethics and values',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-re-ethics-c1', 'What does ethics mean?', ['Obeying the law', 'Thinking carefully about right and wrong', 'Winning an argument', 'Following a sport'], 1, 'Ethics is about thinking carefully about what is right, what is wrong, and why.'),
          match('xq-ks2-re-ethics-c2', 'Match each value to its meaning.', ['Honesty', 'Courage', 'Fairness'], ['Giving everyone an equal chance', 'Telling the truth', 'Doing what is right even when it is hard'], [1, 2, 0], 'Honesty is telling the truth, courage is doing what is right even when it is hard, and fairness is giving everyone an equal chance.'),
          tf('xq-ks2-re-ethics-c3', 'People who disagree can still show respect to each other.', true, 'Respect means listening and speaking politely even when we disagree.'),
          multi('xq-ks2-re-ethics-c4', 'Which actions show respect for other people?', ['Listening to a different point of view', 'Taking turns', 'Calling people unkind names', 'Laughing at someone’s beliefs'], [0, 1], 'Listening to others and taking turns show respect. Unkind names and laughing at beliefs do not.'),
        ],
      },
      booster: [
        mcq('xq-ks2-re-ethics-b1', 'Which value is shown by telling the truth?', ['Honesty', 'Fairness', 'Courage', 'Kindness'], 0, 'Telling the truth shows honesty.'),
        tf('xq-ks2-re-ethics-b2', 'Fairness means giving everyone an equal chance.', true, 'Fairness is about giving everyone an equal chance.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-french',
    topic: {
      id: 'ks2-french-basics',
      title: 'Greetings and the basics',
      strand: 'Speaking and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Say hello, introduce yourself, count to 31 and name colours and family members in French.',
      objectives: [
        'Greet others, introduce yourself and say numbers to 31.',
        'Name colours and family members.',
      ],
      lessons: [
        {
          id: 'xl-ks2-french-basics',
          title: 'Bonjour! Greetings, numbers and family',
          subtitle: 'First words in French',
          objective: 'Greet someone, introduce yourself, count to 20 and beyond, and name colours and family members in French.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Bonjour', meaning: 'Hello or good morning.' },
            { term: 'Je m’appelle…', meaning: 'My name is…' },
            { term: 'Merci', meaning: 'Thank you.' },
          ],
          flashcards: [
            fc('How do you say “hello” in French?', 'Bonjour.'),
            fc('What does “au revoir” mean?', 'Goodbye.'),
          ],
          pages: [
            pg('ks2-french-basics-1', 'teach', 'Saying hello and who you are', {
              tutorLine: 'Bonjour! I am Mira. Let us learn to greet people and talk about ourselves in French.',
              blocks: [
                p('In French, **Bonjour** means hello or good morning. **Bonsoir** means good evening, and **Au revoir** means goodbye. To ask someone’s name, say **Comment tu t’appelles ?** and answer **Je m’appelle…**'),
                table(['French', 'English'], [['Bonjour', 'Hello'], ['Je m’appelle Léa', 'My name is Léa'], ['Comment ça va ?', 'How are you?'], ['Ça va bien, merci', 'I am fine, thank you'], ['Au revoir', 'Goodbye']]),
                p('Numbers 1 to 10: **un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix**. Then **onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt**. For 21 say **vingt et un**, and for 31 say **trente et un**.'),
                p('Colours: **rouge** (red), **bleu** (blue), **vert** (green), **jaune** (yellow), **blanc** (white), **noir** (black), **rose** (pink). Family: **la mère** (mother), **le père** (father), **le frère** (brother), **la sœur** (sister), **la famille** (family).'),
                key('Use “Bonjour” to greet someone and “Je m’appelle…” to say your name.', 'Remember'),
                tip('In French, “merci” means thank you. Add “s’il vous plaît” for please.', 'Polite words'),
              ],
            }),
            pg('ks2-french-basics-2', 'example', 'Saying it right', {
              blocks: [
                eg('Introducing yourself', ['Greet the person: “Bonjour !”', 'Say your name: “Je m’appelle Sam.”', 'Ask their name: “Comment tu t’appelles ?”', 'Say goodbye: “Au revoir !”'], 'Bonjour ! Je m’appelle Sam. Comment tu t’appelles ? Au revoir !'),
                eg('Counting and colours', ['Count the pencils: un, deux, trois.', 'Say the colour of each one: rouge, bleu, vert.', 'For 15 pencils, count to quinze.'], 'trois crayons : rouge, bleu, vert'),
                tip('The letter “ç” in “ça va” sounds like “s”. Say “sa va bien”.', 'Sound tip'),
              ],
            }),
            pg('ks2-french-basics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-french-basics-p1', 'How do you say “hello” in French?', ['Merci', 'Bonjour', 'Au revoir', 'Bonsoir'], 1, 'Bonjour means hello or good morning.'),
                tf('xq-ks2-french-basics-p2', '“Merci” means thank you in French.', true, 'Merci means thank you.'),
                fill('xq-ks2-french-basics-p3', 'Three in French is [[1]].', [['trois']], 'Trois means three.'),
              ],
            }),
            pg('ks2-french-basics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-french-basics-q1', 'Which French word means “red”?', ['Bleu', 'Vert', 'Rouge', 'Jaune'], 2, 'Rouge means red.'),
                fill('xq-ks2-french-basics-q2', '“Au revoir” means [[1]] in English.', [['goodbye', 'bye']], 'Au revoir means goodbye.'),
                tf('xq-ks2-french-basics-q3', '“Je m’appelle Léa” means “My name is Léa”.', true, 'Je m’appelle… means My name is…'),
              ],
              blocks: [key('Bonjour, au revoir, merci; je m’appelle…; un to vingt; rouge, bleu, vert; la mère and le père.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Greetings and the basics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-french-basics-c1', 'What is the French for “my mother”?', ['Ma sœur', 'Ma mère', 'Mon frère', 'Ma famille'], 1, 'Ma mère means my mother.'),
          match('xq-ks2-french-basics-c2', 'Match each French word to its number.', ['un', 'cinq', 'dix'], ['ten', 'one', 'five'], [1, 2, 0], 'Un is one, cinq is five, and dix is ten.'),
          tf('xq-ks2-french-basics-c3', 'The French word for “blue” is “bleu”.', true, 'Bleu means blue.'),
          fill('xq-ks2-french-basics-c4', 'Seven in French is [[1]].', [['sept']], 'Sept means seven.'),
        ],
      },
      booster: [
        mcq('xq-ks2-french-basics-b1', 'How do you say “thank you” in French?', ['Bonjour', 'Merci', 'Au revoir', 'Salut'], 1, 'Merci means thank you.'),
        fill('xq-ks2-french-basics-b2', '“Rouge” means [[1]] in English.', [['red']], 'Rouge means red.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-french',
    topic: {
      id: 'ks2-french-everyday',
      title: 'Everyday language',
      strand: 'Speaking and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk about school, food and hobbies in simple French, and meet rhymes and culture from the French-speaking world.',
      objectives: [
        'Talk about school, food and hobbies using simple phrases.',
        'Appreciate songs and rhymes in French and explore French culture.',
      ],
      lessons: [
        {
          id: 'xl-ks2-french-everyday',
          title: 'School, food and hobbies in French',
          subtitle: 'Everyday words and phrases',
          objective: 'Name school items, foods and hobbies in French, and say what you like and dislike.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'J’aime…', meaning: 'I like…' },
            { term: 'Je n’aime pas…', meaning: 'I do not like…' },
            { term: 'J’ai faim', meaning: 'I am hungry.' },
          ],
          flashcards: [
            fc('How do you say “I like music” in French?', 'J’aime la musique.'),
            fc('What does “le fromage” mean?', 'Cheese.'),
          ],
          pages: [
            pg('ks2-french-everyday-1', 'teach', 'Words for school, food and free time', {
              tutorLine: 'Let us talk about school, food and the things we like to do, in French.',
              blocks: [
                p('At school, you might say **l’école** (school), **le livre** (book), **le stylo** (pen), **le cahier** (exercise book) and **la classe** (class).'),
                p('For food, learn **le pain** (bread), **le fromage** (cheese), **le croissant**, **la pomme** (apple), **l’eau** (water), **le lait** (milk) and **le chocolat**.'),
                p('Hobbies: **le football**, **la musique**, **la lecture** (reading), **le dessin** (drawing), **la danse** (dance) and **le vélo** (bike). To say what you like, use **J’aime…**; to say what you do not like, use **Je n’aime pas…**'),
                table(['French', 'English'], [['J’aime le dessin', 'I like drawing'], ['Je n’aime pas le lait', 'I do not like milk'], ['J’ai faim', 'I am hungry'], ['Le vélo', 'The bike']]),
                key('Use “J’aime…” to say you like something and “Je n’aime pas…” to say you do not.', 'Remember'),
                tip('French is spoken in France and in many other countries around the world. Traditional rhymes such as “Frère Jacques” are sung by children in France.', 'Culture tip'),
              ],
            }),
            pg('ks2-french-everyday-2', 'example', 'Talking about your day', {
              blocks: [
                eg('Saying what you like', ['Choose a hobby: le dessin.', 'Start with “J’aime…”.', 'Say: “J’aime le dessin.”', 'To say you do not like it: “Je n’aime pas le dessin.”'], 'J’aime le dessin.'),
                eg('At snack time', ['Say you are hungry: “J’ai faim.”', 'Ask for bread: “Du pain, s’il te plaît.”', 'Say what you think: “J’aime le pain.”'], 'J’ai faim. J’aime le pain.'),
                tip('“Le” is used for masculine words such as “le pain” and “la” for feminine words such as “la pomme”. Learn each word with its little word.', 'Grammar tip'),
              ],
            }),
            pg('ks2-french-everyday-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-french-everyday-p1', 'What does “J’aime la musique” mean?', ['I like music', 'I do not like music', 'I like school', 'I am hungry'], 0, 'J’aime la musique means I like music.'),
                tf('xq-ks2-french-everyday-p2', '“Le fromage” means cheese in French.', true, 'Le fromage means cheese.'),
                fill('xq-ks2-french-everyday-p3', 'In French, “bread” is le [[1]].', [['pain']], 'Le pain means bread.'),
              ],
            }),
            pg('ks2-french-everyday-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-french-everyday-q1', 'Which phrase means “I do not like”?', ['J’aime', 'Je n’aime pas', 'J’ai faim', 'Merci'], 1, 'Je n’aime pas means I do not like.'),
                fill('xq-ks2-french-everyday-q2', '“Le vélo” means a [[1]] in English.', [['bike', 'bicycle', 'cycle']], 'Le vélo means a bike or bicycle.'),
                tf('xq-ks2-french-everyday-q3', '“L’école” means school in French.', true, 'L’école means school.'),
              ],
              blocks: [key('J’aime…, je n’aime pas…, j’ai faim; le pain, le fromage, le vélo and le dessin.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Everyday language',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-french-everyday-c1', 'Which French word means “water”?', ['Le lait', 'L’eau', 'Le pain', 'La pomme'], 1, 'L’eau means water.'),
          match('xq-ks2-french-everyday-c2', 'Match each French word to its meaning.', ['le livre', 'le pain', 'le vélo'], ['bread', 'bike', 'book'], [2, 0, 1], 'Le livre is a book, le pain is bread, and le vélo is a bike.'),
          fill('xq-ks2-french-everyday-c3', '“I am hungry” in French is “J’ai [[1]]”.', [['faim']], 'J’ai faim means I am hungry.'),
          tf('xq-ks2-french-everyday-c4', '“La musique” means music in French.', true, 'La musique means music.'),
        ],
      },
      booster: [
        mcq('xq-ks2-french-everyday-b1', 'What does “le chocolat” mean?', ['Cheese', 'Bread', 'Chocolate', 'Milk'], 2, 'Le chocolat means chocolate.'),
        fill('xq-ks2-french-everyday-b2', '“Drawing” in French is le [[1]].', [['dessin']], 'Le dessin means drawing.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-spanish',
    topic: {
      id: 'ks2-spanish-basics',
      title: 'Greetings and the basics',
      strand: 'Speaking and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Say hello, introduce yourself, count to 31 and name colours and family members in Spanish.',
      objectives: [
        'Greet others, introduce yourself and say numbers to 31.',
        'Name colours and family members.',
      ],
      lessons: [
        {
          id: 'xl-ks2-spanish-basics',
          title: '¡Hola! Greetings, numbers and family',
          subtitle: 'First words in Spanish',
          objective: 'Greet someone, introduce yourself, count to 20 and beyond, and name colours and family members in Spanish.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hola', meaning: 'Hello.' },
            { term: 'Me llamo…', meaning: 'My name is…' },
            { term: 'Gracias', meaning: 'Thank you.' },
          ],
          flashcards: [
            fc('How do you say “hello” in Spanish?', 'Hola.'),
            fc('What does “adiós” mean?', 'Goodbye.'),
          ],
          pages: [
            pg('ks2-spanish-basics-1', 'teach', 'Saying hello and who you are', {
              tutorLine: '¡Hola! I am Mira. Let us learn to greet people and talk about ourselves in Spanish.',
              blocks: [
                p('In Spanish, **Hola** means hello. **Buenos días** means good morning, and **Adiós** means goodbye. To ask someone’s name, say **¿Cómo te llamas?** and answer **Me llamo…**'),
                table(['Spanish', 'English'], [['Hola', 'Hello'], ['Me llamo Ana', 'My name is Ana'], ['¿Cómo estás?', 'How are you?'], ['Estoy bien, gracias', 'I am fine, thank you'], ['Adiós', 'Goodbye']]),
                p('Numbers 1 to 10: **uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez**. Then **once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte**. For 21 say **veintiuno**, and for 31 say **treinta y uno**.'),
                p('Colours: **rojo** (red), **azul** (blue), **verde** (green), **amarillo** (yellow), **blanco** (white), **negro** (black), **rosa** (pink). Family: **la madre** (mother), **el padre** (father), **el hermano** (brother), **la hermana** (sister), **la familia** (family).'),
                key('Use “Hola” to greet someone and “Me llamo…” to say your name.', 'Remember'),
                tip('In Spanish, “gracias” means thank you. Add “por favor” for please.', 'Polite words'),
              ],
            }),
            pg('ks2-spanish-basics-2', 'example', 'Saying it right', {
              blocks: [
                eg('Introducing yourself', ['Greet the person: “¡Hola!”', 'Say your name: “Me llamo Sam.”', 'Ask their name: “¿Cómo te llamas?”', 'Say goodbye: “¡Adiós!”'], '¡Hola! Me llamo Sam. ¿Cómo te llamas? ¡Adiós!'),
                eg('Counting and colours', ['Count the pencils: uno, dos, tres.', 'Say the colour of each one: rojo, azul, verde.', 'For 15 pencils, count to quince.'], 'tres lápices: rojo, azul, verde'),
                tip('The letter “ñ” is a separate letter in Spanish, as in “niño” (boy). Listen for the “ny” sound.', 'Sound tip'),
              ],
            }),
            pg('ks2-spanish-basics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-spanish-basics-p1', 'How do you say “hello” in Spanish?', ['Gracias', 'Hola', 'Adiós', 'Por favor'], 1, 'Hola means hello.'),
                tf('xq-ks2-spanish-basics-p2', '“Gracias” means thank you in Spanish.', true, 'Gracias means thank you.'),
                fill('xq-ks2-spanish-basics-p3', 'Three in Spanish is [[1]].', [['tres']], 'Tres means three.'),
              ],
            }),
            pg('ks2-spanish-basics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-spanish-basics-q1', 'Which Spanish word means “red”?', ['Azul', 'Verde', 'Rojo', 'Amarillo'], 2, 'Rojo means red.'),
                fill('xq-ks2-spanish-basics-q2', '“Adiós” means [[1]] in English.', [['goodbye', 'bye']], 'Adiós means goodbye.'),
                tf('xq-ks2-spanish-basics-q3', '“Me llamo Ana” means “My name is Ana”.', true, 'Me llamo… means My name is…'),
              ],
              blocks: [key('Hola, adiós, gracias; me llamo…; uno to veinte; rojo, azul, verde; la madre and el padre.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Greetings and the basics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-spanish-basics-c1', 'What is the Spanish for “my mother”?', ['Mi hermana', 'Mi madre', 'Mi hermano', 'Mi familia'], 1, 'Mi madre means my mother.'),
          match('xq-ks2-spanish-basics-c2', 'Match each Spanish word to its number.', ['uno', 'cinco', 'diez'], ['ten', 'one', 'five'], [1, 2, 0], 'Uno is one, cinco is five, and diez is ten.'),
          tf('xq-ks2-spanish-basics-c3', 'The Spanish word for “blue” is “azul”.', true, 'Azul means blue.'),
          fill('xq-ks2-spanish-basics-c4', 'Seven in Spanish is [[1]].', [['siete']], 'Siete means seven.'),
        ],
      },
      booster: [
        mcq('xq-ks2-spanish-basics-b1', 'What does “gracias” mean?', ['Hello', 'Please', 'Thank you', 'Goodbye'], 2, 'Gracias means thank you.'),
        fill('xq-ks2-spanish-basics-b2', '“Rojo” means [[1]] in English.', [['red']], 'Rojo means red.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-spanish',
    topic: {
      id: 'ks2-spanish-everyday',
      title: 'Everyday language',
      strand: 'Speaking and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk about school, food and hobbies in simple Spanish, and meet songs and cultures from the Spanish-speaking world.',
      objectives: [
        'Talk about school, food and hobbies using simple phrases.',
        'Appreciate songs and rhymes in Spanish and explore Spanish-speaking cultures.',
      ],
      lessons: [
        {
          id: 'xl-ks2-spanish-everyday',
          title: 'School, food and hobbies in Spanish',
          subtitle: 'Everyday words and phrases',
          objective: 'Name school items, foods and hobbies in Spanish, and say what you like and dislike.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Me gusta…', meaning: 'I like…' },
            { term: 'No me gusta…', meaning: 'I do not like…' },
            { term: 'Tengo hambre', meaning: 'I am hungry.' },
          ],
          flashcards: [
            fc('How do you say “I like music” in Spanish?', 'Me gusta la música.'),
            fc('What does “el queso” mean?', 'Cheese.'),
          ],
          pages: [
            pg('ks2-spanish-everyday-1', 'teach', 'Words for school, food and free time', {
              tutorLine: 'Let us talk about school, food and the things we like to do, in Spanish.',
              blocks: [
                p('At school, you might say **la escuela** (school), **el libro** (book), **el bolígrafo** (pen), **el cuaderno** (exercise book) and **la clase** (class).'),
                p('For food, learn **el pan** (bread), **el queso** (cheese), **la manzana** (apple), **el agua** (water), **la leche** (milk), **el arroz** (rice) and **el chocolate**.'),
                p('Hobbies: **el fútbol**, **la música**, **la lectura** (reading), **el dibujo** (drawing), **el baile** (dance) and **la bicicleta** (bike). To say what you like, use **Me gusta…**; to say what you do not like, use **No me gusta…**'),
                table(['Spanish', 'English'], [['Me gusta el dibujo', 'I like drawing'], ['No me gusta la leche', 'I do not like milk'], ['Tengo hambre', 'I am hungry'], ['La bicicleta', 'The bike']]),
                key('Use “Me gusta…” to say you like something and “No me gusta…” to say you do not.', 'Remember'),
                tip('Spanish is spoken in Spain and in many countries in Central and South America, such as Mexico and Argentina. Music and dance such as flamenco come from Spain.', 'Culture tip'),
              ],
            }),
            pg('ks2-spanish-everyday-2', 'example', 'Talking about your day', {
              blocks: [
                eg('Saying what you like', ['Choose a hobby: el dibujo.', 'Start with “Me gusta…”.', 'Say: “Me gusta el dibujo.”', 'To say you do not like it: “No me gusta el dibujo.”'], 'Me gusta el dibujo.'),
                eg('At snack time', ['Say you are hungry: “Tengo hambre.”', 'Ask for bread: “Pan, por favor.”', 'Say what you think: “Me gusta el pan.”'], 'Tengo hambre. Me gusta el pan.'),
                tip('“El” is used for masculine words such as “el pan”, and “la” for feminine words such as “la manzana”. Learn each word with its little word.', 'Grammar tip'),
              ],
            }),
            pg('ks2-spanish-everyday-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own.',
              questions: [
                mcq('xq-ks2-spanish-everyday-p1', 'What does “Me gusta la música” mean?', ['I like music', 'I do not like music', 'I like school', 'I am hungry'], 0, 'Me gusta la música means I like music.'),
                tf('xq-ks2-spanish-everyday-p2', '“El queso” means cheese in Spanish.', true, 'El queso means cheese.'),
                fill('xq-ks2-spanish-everyday-p3', 'In Spanish, “bread” is el [[1]].', [['pan']], 'El pan means bread.'),
              ],
            }),
            pg('ks2-spanish-everyday-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-spanish-everyday-q1', 'Which phrase means “I do not like”?', ['Me gusta', 'No me gusta', 'Tengo hambre', 'Gracias'], 1, 'No me gusta means I do not like.'),
                fill('xq-ks2-spanish-everyday-q2', '“La bicicleta” means a [[1]] in English.', [['bike', 'bicycle', 'cycle']], 'La bicicleta means a bike or bicycle.'),
                tf('xq-ks2-spanish-everyday-q3', '“La escuela” means school in Spanish.', true, 'La escuela means school.'),
              ],
              blocks: [key('Me gusta…, no me gusta…, tengo hambre; el pan, el queso, la bicicleta and el dibujo.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Everyday language',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-spanish-everyday-c1', 'Which Spanish word means “water”?', ['La leche', 'El agua', 'El pan', 'La manzana'], 1, 'El agua means water.'),
          match('xq-ks2-spanish-everyday-c2', 'Match each Spanish word to its meaning.', ['el libro', 'el pan', 'la bicicleta'], ['bread', 'bike', 'book'], [2, 0, 1], 'El libro is a book, el pan is bread, and la bicicleta is a bike.'),
          fill('xq-ks2-spanish-everyday-c3', '“I am hungry” in Spanish is “Tengo [[1]]”.', [['hambre']], 'Tengo hambre means I am hungry.'),
          tf('xq-ks2-spanish-everyday-c4', '“La música” means music in Spanish.', true, 'La música means music.'),
        ],
      },
      booster: [
        mcq('xq-ks2-spanish-everyday-b1', 'What does “el chocolate” mean?', ['Cheese', 'Bread', 'Chocolate', 'Milk'], 2, 'El chocolate means chocolate.'),
        fill('xq-ks2-spanish-everyday-b2', '“Drawing” in Spanish is el [[1]].', [['dibujo']], 'El dibujo means drawing.'),
      ],
    },
  },
];
