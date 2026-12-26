import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Scotland Higher English, Computing Science, History, Geography, French, Spanish and Advanced Higher Biology. */
export const expS7: TopicExpansion[] = [
  {
    courseId: 'scotland-higher-english',
    topic: {
      id: 'higher-eng-reading',
      title: 'Reading and critical essay',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse complex literary texts and write a critical essay that links technique, evidence, effect and theme.',
      objectives: ['Analyse complex literary texts and write a critical essay.', 'Evaluate language, structure and theme.'],
      lessons: [
        {
          id: 'xl-higher-eng-reading',
          title: 'Reading closely and writing a critical essay',
          subtitle: 'Technique, evidence, effect and theme',
          objective: 'Analyse language and structure using short quotations, and organise a critical essay around a clear line of argument.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Connotation', meaning: 'The feelings and ideas a word suggests beyond its literal meaning.' },
            { term: 'Topic sentence', meaning: 'The sentence that states the main point of a paragraph, linked to the essay question.' },
            { term: 'Theme', meaning: 'A central idea or message that runs through a text.' },
          ],
          flashcards: [
            fc('What four steps make a strong analysis point?', 'Technique, evidence (a short quotation), explanation of effect, and link to theme or question.'),
            fc('What should a critical essay introduction do?', 'Name the text and the writer and give a clear answer to the question.'),
          ],
          pages: [
            pg('higher-eng-reading-1', 'teach', 'Close reading for a critical essay', {
              tutorLine: 'I am Lex. Strong critical essays do not retell the story. They analyse how the writer shapes meaning.',
              blocks: [
                p('In Higher English you read complex literary texts closely, then write a **critical essay** that answers a specific question. In every paragraph, follow the same chain: name the **technique**, give **evidence** as a short quotation, explain the **effect** on the reader, and link to the **theme** or to the question.'),
                table(['Technique', 'What it does', 'What to look for'], [
                  ['Word choice', 'Shapes tone through connotations', 'Words with strong positive or negative feelings'],
                  ['Metaphor', 'Describes one thing as another', 'A picture created without like or as'],
                  ['Personification', 'Gives human qualities to a non-human thing', 'A setting that seems to act or feel'],
                  ['Short sentence', 'Creates impact, tension or a change of pace', 'A sudden, brief sentence at a key moment'],
                  ['Structure', 'Shapes how the text unfolds', 'Opening, turning point, repetition, shift in time or place'],
                ]),
                p('A critical essay has a clear shape. The **introduction** names the text, the writer and the line of argument that answers the question. Each **paragraph** starts with a topic sentence, gives short evidence, explains the effect and links onward. The **conclusion** sums up the argument and answers the question fully.'),
                key('Always connect technique to effect and to the question. A quotation alone is not analysis.', 'Remember'),
                tip('A common mistake is retelling the plot. Ask yourself for every sentence: does this explain how the writer creates meaning?', 'Common mistake'),
              ],
            }),
            pg('higher-eng-reading-2', 'example', 'Building analysis points', {
              blocks: [
                eg('Analyse: "The fog crept over the town like a grey blanket."', ['Technique: simile, comparing the fog to a blanket using like.', 'Evidence: "crept" and "grey blanket".', 'Effect: "crept" suggests slow, silent movement, and a blanket smothers and hides things.', 'Link: this creates a heavy, muffled mood that prepares the reader for something hidden.'], 'The simile presents the fog as something that slowly smothers the town, creating a heavy and secretive mood.'),
                eg('How does a writer make a tense scene feel fast?', ['Look at sentence length: a series of short sentences speeds up the pace.', 'Look at verbs: active, forceful verbs make the action feel urgent.', 'Explain the effect: the reader races through the lines and feels the tension.', 'Link to the question: pace is used to make the moment feel dangerous.'], 'Short sentences and forceful verbs speed up the pace and build tension.'),
                tip('Keep quotations short, often two or three words, and analyse the words you quote in detail.', 'Quick tip'),
              ],
            }),
            pg('higher-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-eng-reading-p1', 'Which technique is used in “the old gate groaned like a tired giant”?', ['Metaphor', 'Simile', 'Onomatopoeia', 'Pun'], 1, 'The comparison uses the word “like”, so it is a simile. It suggests the gate is old and weary.'),
                fill('xq-higher-eng-reading-p2', 'The feeling or attitude conveyed by a writer’s words is called the text’s [[1]].', [['tone']], 'Tone is the writer’s attitude or feeling shown through word choice and style.'),
                tf('xq-higher-eng-reading-p3', 'A strong critical essay paragraph should retell the whole plot of the text.', false, 'A critical essay analyses how the writer creates meaning. Retelling the plot alone earns few marks.'),
              ],
            }),
            pg('higher-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-eng-reading-q1', 'Which sentence is the best topic sentence for a paragraph about symbolism?', ['The writer uses symbolism to develop the theme of loss.', 'There are many words in this paragraph.', 'In conclusion, the text is interesting.', 'This quotation is on page twelve.'], 0, 'A good topic sentence states the point of the paragraph and links it to the question or theme.'),
                match('xq-higher-eng-reading-q2', 'Match each technique to its example.', ['Simile', 'Personification', 'Metaphor'], ['The wind clawed at the window.', 'Her voice was velvet.', 'He ran like the wind.'], [2, 0, 1], 'Simile uses like or as. Personification gives the wind human action. Metaphor says the voice is velvet without like or as.'),
                multi('xq-higher-eng-reading-q3', 'Which two are parts of a strong critical essay paragraph?', ['A topic sentence linked to the question', 'A long summary of the whole plot', 'A short quotation used as evidence', 'A personal story unrelated to the text'], [0, 2], 'A strong paragraph has a clear topic sentence and brief evidence that is analysed. Plot summary and unrelated stories add nothing.'),
              ],
              blocks: [key('Name the technique, quote briefly, explain the effect and link to the question or theme.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and critical essay',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-eng-reading-c1', 'What should the introduction of a critical essay include?', ['The name of the text and writer, and a clear answer to the question', 'A full retelling of the plot', 'Only the date the text was written', 'A list of every character in the text'], 0, 'The introduction names the text and writer and states the line of argument that answers the question.'),
          tf('xq-higher-eng-reading-c2', 'Word choice is only about what a word literally means, not what it suggests.', false, 'Word choice is also about connotation: the feelings and ideas a word suggests beyond its literal meaning.'),
          fill('xq-higher-eng-reading-c3', 'The sentence that states the main point of a paragraph is called the [[1]] sentence.', [['topic']], 'A topic sentence states the main point of a paragraph and links it to the essay question.'),
          order('xq-higher-eng-reading-c4', 'Put the steps of an analytical paragraph in order.', ['Explain the effect of the evidence', 'State a topic sentence linked to the question', 'Give a short quotation as evidence', 'Link to the next point'], [1, 2, 0, 3], 'Start with the topic sentence, give evidence, explain its effect, then link to the next point.'),
        ],
      },
      booster: [
        mcq('xq-higher-eng-reading-b1', 'Which technique is used in “the thunder growled above the hills”?', ['Simile', 'Personification', 'Rhyme', 'Pun'], 1, 'Thunder cannot growl, so it is given an animal or human action: personification.'),
        fill('xq-higher-eng-reading-b2', 'A comparison that uses “like” or “as” is called a [[1]].', [['simile']], 'A simile compares two things using like or as.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-english',
    topic: {
      id: 'higher-eng-writing',
      title: 'Writing and portfolio',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan, draft and redraft creative and discursive writing for a portfolio, with accurate spelling, punctuation and grammar.',
      objectives: ['Create coherent and technically accurate written texts.'],
      lessons: [
        {
          id: 'xl-higher-eng-writing',
          title: 'Crafting writing for the portfolio',
          subtitle: 'Creative and discursive writing, redrafting and accuracy',
          objective: 'Plan, write and redraft a creative piece and a discursive piece, using structure, word choice and technical accuracy for effect.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Discursive', meaning: 'Writing that explores a topic by developing an argument or weighing more than one point of view.' },
            { term: 'Register', meaning: 'The level of formality of the language, from informal to formal.' },
            { term: 'Redraft', meaning: 'To revise and improve a piece of writing after the first draft.' },
          ],
          flashcards: [
            fc('What does “show, don’t tell” mean?', 'Describe feelings through actions, senses and details instead of naming the feeling.'),
            fc('What are the two pieces in the Higher English portfolio?', 'One creative piece and one discursive piece.'),
          ],
          pages: [
            pg('higher-eng-writing-1', 'teach', 'Writing with craft and accuracy', {
              tutorLine: 'Hello, I am Lex. Good writing is made, not just poured out. We plan, draft and then redraft.',
              blocks: [
                p('The Higher English **portfolio** needs two polished pieces: one **creative** and one **discursive**. Both must be organised, suited to their purpose and audience, and technically accurate.'),
                table(['Purpose', 'What the writer wants to do', 'Useful features'], [
                  ['Describe', 'Create a vivid picture', 'Sensory detail, precise verbs, imagery'],
                  ['Argue', 'Win the reader over to a view', 'Clear reasons, evidence, rhetorical techniques'],
                  ['Discuss', 'Explore a topic from more than one side', 'Balanced paragraphs, connectives, a reasoned conclusion'],
                  ['Entertain', 'Engage the reader', 'Character, tension, humour, varied sentences'],
                ]),
                ul(['**Creative writing:** show, don’t tell. Describe feelings through actions and senses instead of naming them. Vary sentence length for pace.', '**Discursive writing:** open each paragraph with a topic sentence, develop it with reasons and example, and use connectives such as however, therefore and for example.', '**Accuracy:** check apostrophes (possession or contraction), commas around added information, and full stops at the end of sentences.']),
                key('A redraft is where writing improves. Read your draft aloud and cut or rewrite anything that does not engage the reader or develop the point.', 'Remember'),
                tip('A common mistake is writing a long plot summary instead of a focused piece. Choose one moment, idea or theme and develop it well.', 'Common mistake'),
              ],
            }),
            pg('higher-eng-writing-2', 'example', 'Revising and checking', {
              blocks: [
                eg('Rewrite the telling sentence “The room was messy” using show, don’t tell.', ['List details you could see, hear or smell in the room.', 'Choose vivid nouns and verbs: clothes spilled, crumbs, an unwashed mug.', 'Write: “Clothes spilled from the chair, mugs ringed the desk and the bin overflowed.”'], 'Clothes spilled from the chair, mugs ringed the desk and the bin overflowed.'),
                eg('Why is “Reduce, reuse, recycle” a strong persuasive phrase?', ['It uses the rule of three: three short items in a list.', 'The words are commands, so it tells the reader what to do.', 'It is brief and memorable, so it stays with the reader.'], 'Rule of three and short command words make the message memorable and direct.'),
                tip('When you proofread, check one thing at a time: first structure, then sentences, then spelling and punctuation.', 'Quick tip'),
              ],
            }),
            pg('higher-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-eng-writing-p1', 'Which sentence uses the apostrophe correctly?', ['The students essays were late.', 'The student’s essay was late.', 'The teachers’s marking was done.', 'The student’s were late.'], 1, '“The student’s essay” shows that the essay belongs to one student.'),
                fill('xq-higher-eng-writing-p2', 'Writing that explores a topic from more than one point of view is called [[1]] writing.', [['discursive', 'discussion', 'argumentative']], 'Discursive writing explores a topic by developing an argument or weighing more than one side.'),
                tf('xq-higher-eng-writing-p3', '“Show, don’t tell” means describing feelings through actions and senses instead of naming them.', true, 'Showing lets the reader see and feel the moment through concrete detail.'),
              ],
            }),
            pg('higher-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-eng-writing-q1', 'Which is a feature of a well-written paragraph?', ['A clear topic sentence', 'No punctuation at all', 'A list of unrelated ideas', 'A new subject in every sentence'], 0, 'A paragraph should have one clear main idea, usually stated in its topic sentence.'),
                order('xq-higher-eng-writing-q2', 'Put the stages of the writing process in order.', ['Proofread for technical accuracy', 'Plan and gather ideas', 'Write a first draft', 'Redraft and improve'], [1, 2, 3, 0], 'Plan first, write a draft, then redraft for quality, and finally proofread for accuracy.'),
                multi('xq-higher-eng-writing-q3', 'Which two are examples of good word choice in creative writing?', ['A vivid, precise verb', 'A vague word such as “nice”', 'Precise imagery', 'Repeating “very” for emphasis'], [0, 2], 'Vivid verbs and precise imagery help the reader see and feel the scene. Vague words and repeated “very” weaken writing.'),
              ],
              blocks: [key('Plan, draft, redraft and proofread. Show feelings through detail, and give every paragraph one clear job.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing and portfolio',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-eng-writing-c1', 'Which two types of writing does the Higher English portfolio contain?', ['Creative and discursive', 'Poetry only', 'Exam answers only', 'Translation and summary'], 0, 'The Higher English portfolio has one creative piece and one discursive piece.'),
          tf('xq-higher-eng-writing-c2', 'A discursive piece should have a logical structure with topic sentences and connectives.', true, 'Discursive writing organises points into paragraphs and links them with connectives so the argument is easy to follow.'),
          fill('xq-higher-eng-writing-c3', 'An apostrophe can show possession or a [[1]].', [['contraction']], 'As well as possession, an apostrophe marks a contraction, such as don’t for do not.'),
          match('xq-higher-eng-writing-c4', 'Match each term to its meaning.', ['Topic sentence', 'Connectives', 'Imagery'], ['Words that link ideas', 'The sentence that states a paragraph’s main idea', 'Language that appeals to the senses'], [1, 0, 2], 'A topic sentence states the paragraph’s main idea. Connectives link ideas. Imagery appeals to the senses.'),
        ],
      },
      booster: [
        mcq('xq-higher-eng-writing-b1', 'Which sentence is correctly punctuated?', ['We went home, we were tired.', 'We went home because we were tired.', 'We went home because, we were tired.', 'We went home; because we were tired.'], 1, '“We went home because we were tired” joins two ideas into one clear sentence without unnecessary punctuation.'),
        tf('xq-higher-eng-writing-b2', 'Redrafting a piece of writing is a waste of time.', false, 'Redrafting is where a writer improves structure, word choice and clarity.'),
      ],
    },
  },  {
    courseId: 'scotland-higher-computing',
    topic: {
      id: 'higher-cs-software',
      title: 'Software design and development',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Design, implement, test and evaluate modular programs that use complex data structures and standard algorithms.',
      objectives: ['Design, implement and evaluate programs using complex data structures.', 'Explain computational processes and testing.'],
      lessons: [
        {
          id: 'xl-higher-cs-software',
          title: 'Modular programs, data structures and testing',
          subtitle: 'Design, implement, test and evaluate',
          objective: 'Design modular programs with functions and procedures, choose suitable data structures, and test and evaluate a solution.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Function', meaning: 'A module that carries out a task and returns a value.' },
            { term: 'Parameter', meaning: 'A value passed into a module when it is called.' },
            { term: 'Trace table', meaning: 'A table used to record the values of variables step by step as a program runs.' },
          ],
          flashcards: [
            fc('What is the difference between a function and a procedure?', 'A function returns a value; a procedure does not.'),
            fc('Name the three kinds of test data.', 'Normal, boundary and erroneous.'),
          ],
          pages: [
            pg('higher-cs-software-1', 'teach', 'Designing and building programs', {
              tutorLine: 'I am Byte. Larger programs need careful design, suitable data structures and thorough testing.',
              blocks: [
                p('A program turns a problem into **input → process → output**. At Higher, you **design** a solution first (for example with a data flow and pseudocode), then **implement** it, then **test and evaluate** it.'),
                ul(['**Modular programming:** split a program into modules. Each module should do one job, which makes the code easier to read, test and fix.', '**Functions and procedures:** a function returns a value; a procedure does not. Values are passed in as parameters.', '**Scope:** a local variable exists only inside the module where it is declared, so it cannot clash with variables in other modules.']),
                table(['Data structure', 'What it stores', 'Example use'], [
                  ['1D array', 'A list of values of the same type', 'Scores for one class'],
                  ['2D array', 'A table of values (rows and columns)', 'Seating plan or game grid'],
                  ['Record', 'Related data of different types about one item', 'A pupil’s name, age and house'],
                ]),
                p('**Testing** uses three types of data: **normal** data (typical and valid), **boundary** data (exactly at the edge of the valid range) and **erroneous** data (invalid, which should be rejected). A **trace table** follows the values of variables line by line and helps find **logic errors**, where the program runs but gives the wrong result.'),
                key('Design, implement, test, evaluate. Break the problem into modules and test each one with normal, boundary and erroneous data.', 'Remember'),
                tip('A common mistake is testing only with typical data. Always try the edges of the range, such as 0 and 100 for a percentage.', 'Common mistake'),
              ],
            }),
            pg('higher-cs-software-2', 'example', 'Tracing and testing', {
              blocks: [
                eg('Trace this loop: set total = 0; for i from 1 to 4: total = total + i. What is total at the end?', ['i = 1: total = 0 + 1 = 1.', 'i = 2: total = 1 + 2 = 3.', 'i = 3: total = 3 + 3 = 6.', 'i = 4: total = 6 + 4 = 10.'], '10'),
                eg('Write a condition that accepts a test score from 0 to 100 inclusive.', ['The score must not be below 0.', 'The score must not be above 100.', 'Both must be true at the same time, so join them with AND.', 'score >= 0 AND score <= 100.'], 'score >= 0 AND score <= 100'),
                tip('For boundary testing, check the lowest valid value, the highest valid value, and one value just outside each end.', 'Quick tip'),
              ],
            }),
            pg('higher-cs-software-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-cs-software-p1', 'Which data structure stores a table of rows and columns?', ['1D array', '2D array', 'String', 'Procedure'], 1, 'A 2D array stores values in rows and columns, like a table.'),
                fill('xq-higher-cs-software-p2', 'A module that returns a value is called a [[1]].', [['function']], 'A function carries out a task and returns a value to the code that called it.'),
                tf('xq-higher-cs-software-p3', 'An erroneous test data item should be accepted by input validation.', false, 'Erroneous data is invalid, so input validation should reject it.'),
              ],
            }),
            pg('higher-cs-software-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-cs-software-q1', 'Which kind of test data sits exactly at the edge of a valid range?', ['Normal', 'Boundary', 'Erroneous', 'Random'], 1, 'Boundary data lies exactly at the edge of the valid range, such as 0 and 100 for a percentage.'),
                match('xq-higher-cs-software-q2', 'Match each term to its meaning.', ['Function', 'Procedure', 'Parameter'], ['A value passed into a module when it is called', 'A module that returns a value', 'A module that carries out a task without returning a value'], [1, 2, 0], 'A function returns a value, a procedure does not, and a parameter is a value passed in when a module is called.'),
                order('xq-higher-cs-software-q3', 'Put these steps of program development in order.', ['Implement the program', 'Design a solution', 'Analyse the problem', 'Test and evaluate'], [2, 1, 0, 3], 'Analyse the problem, design a solution, implement it, then test and evaluate.'),
              ],
              blocks: [key('Design, implement, test and evaluate. Use modules and data structures that fit the problem.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Software design and development',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-cs-software-c1', 'Why do programmers use modules?', ['To make programs shorter to type only', 'To break a problem into manageable parts that are easier to test', 'To avoid writing any code', 'To make the program run slowly'], 1, 'Modules divide a problem into smaller parts, each with one job, which makes code easier to read, test and maintain.'),
          fill('xq-higher-cs-software-c2', 'A table used to record the values of variables step by step is called a [[1]] table.', [['trace']], 'A trace table records how variables change as the program runs, which helps find logic errors.'),
          tf('xq-higher-cs-software-c3', 'A logic error stops a program from running at all.', false, 'A logic error lets the program run but gives the wrong result. A syntax error stops the program running.'),
          multi('xq-higher-cs-software-c4', 'Which two are valid reasons to evaluate a completed program?', ['To check whether it meets the requirements', 'To make it longer', 'To see how it could be improved or made more efficient', 'To hide errors from the user'], [0, 2], 'Evaluation judges whether the program meets requirements and how it could be improved. It is not about hiding errors or adding length.'),
        ],
      },
      booster: [
        mcq('xq-higher-cs-software-b1', 'Which control structure repeats code?', ['Sequence', 'Selection', 'Iteration', 'Assignment'], 2, 'Iteration repeats a section of code using a loop.'),
        tf('xq-higher-cs-software-b2', 'A local variable can be used anywhere in the program.', false, 'A local variable exists only inside the module where it is declared.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-computing',
    topic: {
      id: 'higher-cs-systems',
      title: 'Computer systems',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain data representation, computer architecture, memory and network topologies and protocols.',
      objectives: ['Explain data representation, computer architecture and networks.'],
      lessons: [
        {
          id: 'xl-higher-cs-systems',
          title: 'From binary to networks',
          subtitle: 'Data representation, architecture and network topologies',
          objective: 'Convert and describe binary data, explain the main parts of a computer system, and compare network topologies and protocols.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Bit', meaning: 'A binary digit: 0 or 1. Eight bits make one byte.' },
            { term: 'Cache', meaning: 'Very fast memory between the CPU and main memory that stores often-used data.' },
            { term: 'Protocol', meaning: 'An agreed set of rules that lets devices exchange data over a network.' },
          ],
          flashcards: [
            fc('What is the difference between RAM and ROM?', 'RAM is volatile and holds programs and data in use; ROM is non-volatile and keeps its data when the power is off.'),
            fc('Name four stages of the fetch–execute cycle.', 'Fetch, decode, execute, and store the result if needed.'),
          ],
          pages: [
            pg('higher-cs-systems-1', 'teach', 'Data, architecture and networks', {
              tutorLine: 'Hello, I am Byte. Let us look at how a computer stores data, processes instructions and connects to other devices.',
              blocks: [
                p('Computers store all data as **binary** patterns of bits. An 8-bit unsigned number holds values from 0 to 255. Text is stored using a character set such as ASCII or Unicode.'),
                table(['Data type', 'How it is represented', 'Key point'], [
                  ['Bitmap image', 'A 2D grid of pixels, each with a colour', 'Colour depth is the number of bits per pixel'],
                  ['Vector graphic', 'Mathematical objects: shapes, lines, fill and coordinates', 'Can be scaled up without losing quality'],
                  ['Sound', 'Samples of wave amplitude taken at regular intervals', 'More samples and more bits per sample give better quality'],
                ]),
                p('The **CPU** carries out instructions in the **fetch–execute cycle**: fetch the instruction from memory, decode it, execute it, and store the result. The CPU contains the **control unit**, the **ALU** (arithmetic logic unit, which does calculations and logic) and **registers** (very fast storage inside the CPU).'),
                ul(['**RAM** is volatile main memory: it holds programs and data currently in use and loses its contents when the power is off.', '**ROM** is non-volatile: it keeps start-up instructions when the power is off.', '**Cache** is small, very fast memory that holds frequently used data close to the CPU.', '**Virtual memory** uses part of secondary storage as extra RAM when main memory is full.']),
                table(['Topology', 'Strength', 'Weakness'], [
                  ['Star', 'If one cable fails, only one device is affected', 'If the central switch fails, the whole network fails'],
                  ['Mesh', 'Many routes, so it is reliable', 'Many connections make it expensive to set up'],
                  ['Bus', 'Simple and cheap to set up', 'A single cable failure can stop the whole network'],
                ]),
                key('Networks follow protocols: agreed rules for sending and receiving data. A LAN covers a small area such as a school; a WAN covers a large area.', 'Networks'),
                tip('Size of a bitmap image in bits = width × height × colour depth. Divide by 8 to get bytes.', 'Calculation tip'),
              ],
            }),
            pg('higher-cs-systems-2', 'example', 'Working with data and systems', {
              blocks: [
                eg('Convert the denary number 13 to 8-bit binary.', ['Find the place values needed: 8 + 4 + 1 = 13.', 'Place 1s in the 8, 4 and 1 columns and 0s in the rest: 8, 4, 2, 1 → 1, 1, 0, 1.', 'Write all eight bits: 00001101.'], '00001101'),
                eg('A bitmap is 20 pixels wide and 10 pixels high with an 8-bit colour depth. What is its size in bytes?', ['Number of pixels = 20 × 10 = 200.', 'Size in bits = 200 × 8 = 1600 bits.', 'Size in bytes = 1600 ÷ 8 = 200 bytes.'], '200 bytes'),
                tip('To convert binary to denary, add the place values where there is a 1. For 128, 64, 32, 16, 8, 4, 2, 1 the place values double each time.', 'Quick tip'),
              ],
            }),
            pg('higher-cs-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-cs-systems-p1', 'Which memory loses its contents when the power is switched off?', ['ROM', 'RAM', 'Hard disk', 'Flash drive'], 1, 'RAM is volatile, so it loses its contents when the power is switched off.'),
                fill('xq-higher-cs-systems-p2', 'A network that connects computers across a large geographical area is called a [[1]].', [['wan', 'wide area network']], 'A WAN, or wide area network, covers a large geographical area, unlike a LAN.'),
                tf('xq-higher-cs-systems-p3', 'Vector graphics become pixelated when they are scaled up.', false, 'Vector graphics are described by mathematical objects, so they can be scaled without losing quality. Bitmaps become pixelated.'),
              ],
            }),
            pg('higher-cs-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-cs-systems-q1', 'What does the ALU do?', ['Carries out arithmetic and logical operations', 'Stores files permanently', 'Sends data over the internet', 'Displays images on a screen'], 0, 'The ALU (arithmetic logic unit) inside the CPU carries out calculations and logical comparisons.'),
                match('xq-higher-cs-systems-q2', 'Match each component to its job.', ['CPU', 'Cache', 'RAM'], ['Volatile main memory that holds programs and data in use', 'Very fast memory between the CPU and main memory', 'Carries out instructions in the fetch–execute cycle'], [2, 1, 0], 'The CPU fetches and executes instructions, cache is very fast memory near the CPU, and RAM holds programs and data in use.'),
                fill('xq-higher-cs-systems-q3', 'The rules that let devices exchange data on a network are called [[1]].', [['protocols', 'protocol']], 'Protocols are agreed rules for communication between devices, such as TCP/IP.'),
              ],
              blocks: [key('Data is stored as binary. The CPU follows the fetch–execute cycle. Networks use topologies and protocols.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Computer systems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-cs-systems-c1', 'In an 8-bit unsigned binary number, what is the largest value it can store?', ['128', '255', '256', '512'], 1, 'With eight bits the largest value is 11111111 in binary, which is 255 in denary.'),
          fill('xq-higher-cs-systems-c2', 'The binary number 00000101 has the denary value [[1]].', [['5']], 'The 4 and 1 columns hold a 1, so 4 + 1 = 5.'),
          tf('xq-higher-cs-systems-c3', 'In a star network, if one cable to a single device fails, the remaining devices can still communicate.', true, 'In a star network each device has its own cable to the central switch, so one cable failure affects only that device.'),
          order('xq-higher-cs-systems-c4', 'Put the stages of the fetch–execute cycle in order.', ['Execute the instruction', 'Fetch the instruction from memory', 'Decode the instruction', 'Store the result if needed'], [1, 2, 0, 3], 'The CPU fetches the instruction, decodes it, executes it, and stores the result if needed.'),
        ],
      },
      booster: [
        mcq('xq-higher-cs-systems-b1', 'How many bits are in one byte?', ['4', '8', '16', '32'], 1, 'One byte is made of 8 bits.'),
        tf('xq-higher-cs-systems-b2', 'A bitmap stores an image as a grid of pixels.', true, 'A bitmap is a 2D grid of pixels, each with a colour value.'),
      ],
    },
  },  {
    courseId: 'scotland-higher-geography',
    topic: {
      id: 'higher-geog-physical',
      title: 'Physical environments and human environments',
      strand: 'Geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain how weather, rivers, coasts and glaciated uplands interact with population, rural land use, cities and industry.',
      objectives: ['Explain physical and human processes and their interactions.'],
      lessons: [
        {
          id: 'xl-higher-geog-physical',
          title: 'Physical and human environments in Scotland',
          subtitle: 'Weather, landscapes and how people use them',
          objective: 'Describe key physical processes and human environments, and explain interactions between people and physical landscapes.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Depression', meaning: 'A low-pressure weather system that brings wind, cloud and rain.' },
            { term: 'Anticyclone', meaning: 'A high-pressure system that usually brings calm, clear and dry weather.' },
            { term: 'Urbanisation', meaning: 'The growing share of people living in towns and cities.' },
          ],
          flashcards: [
            fc('What weather does an anticyclone usually bring?', 'Calm, clear and dry weather, hot in summer and cold in winter.'),
            fc('Give one example of people using a glaciated upland landscape.', 'A hydroelectric scheme in a glaciated valley, or a wind farm on an exposed hill.'),
          ],
          pages: [
            pg('higher-geog-physical-1', 'teach', 'Physical and human processes', {
              tutorLine: 'I am Terra. Physical landscapes and human activity are linked. Let us look at how one affects the other.',
              blocks: [
                p('**Physical environments** are shaped by the atmosphere, rivers, coasts and ice. **Human environments** are shaped by where people live, work and travel. The two are linked: people use the land, and natural processes can help or threaten them.'),
                table(['Physical process', 'What it does', 'Example'], [
                  ['Depression (low pressure)', 'Brings wind, cloud and rain', 'Changeable, wet weather in Scotland'],
                  ['Anticyclone (high pressure)', 'Brings calm, clear, dry weather', 'Very hot or very cold settled spells'],
                  ['River erosion and deposition', 'Shapes valleys, meanders and floodplains', 'V-shaped valleys, meanders, flood risk'],
                  ['Glaciation', 'Carves upland landscapes', 'Corries, arêtes and U-shaped valleys'],
                ]),
                ul(['**Rural land use:** upland areas are used for sheep farming, forestry, tourism and energy. Steep slopes, thin soils and wet weather limit arable farming.', '**Population:** most of Scotland’s people live in the Central Belt, where lowland relief and industry offer more jobs and transport links.', '**Hazards and opportunities:** steep slopes and heavy rain can cause landslides and floods, while the same uplands are used for wind farms, hydroelectric power and tourism.']),
                p('**Interactions** matter. Cutting down trees on a steep valley side reduces interception, so more rain reaches the ground quickly, less water infiltrates the soil, and more **surface run-off** flows into rivers. Rivers then rise faster and flood risk increases. In the same way, wind farms are built on exposed hills because wind speed is higher there, but turbines can change the look of a valued landscape.'),
                key('Interaction means one change affects another. Explain links with connectives: because, so, therefore, as a result.', 'Remember'),
                tip('A common mistake is describing a physical process and a human use separately. Always state how they affect each other.', 'Common mistake'),
              ],
            }),
            pg('higher-geog-physical-2', 'example', 'Explaining interactions', {
              blocks: [
                eg('Explain how deforestation on a valley side can increase flood risk.', ['Trees intercept rainfall, so some rain never reaches the ground.', 'When trees are removed, more rain reaches the soil surface quickly.', 'Less water infiltrates the soil, so more surface run-off flows downhill.', 'More run-off reaches the river faster, so the river rises higher and floods.'], 'Deforestation reduces interception and infiltration, so more surface run-off reaches the river quickly and flood risk rises.'),
                eg('Why are wind farms often built on exposed hills?', ['Wind speed is higher on high, exposed land with few obstacles.', 'Higher wind speed produces more electricity.', 'Hill tops are often remote, so there are fewer people nearby.', 'However, turbines can spoil the look of a landscape valued for tourism.'], 'Hills are windier, so they produce more electricity, though the turbines can affect the landscape.'),
                tip('Good answers give a chain of steps: process → change → effect. Use “because” and “therefore”.', 'Quick tip'),
              ],
            }),
            pg('higher-geog-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-geog-physical-p1', 'Which pressure system usually brings calm, dry weather?', ['Depression', 'Anticyclone', 'Cold front', 'Warm front'], 1, 'An anticyclone is a high-pressure system that usually brings calm, clear and dry weather.'),
                fill('xq-higher-geog-physical-p2', 'People moving from rural areas to towns and cities is called [[1]].', [['urbanisation', 'urbanization']], 'Urbanisation is the growing share of people living in towns and cities.'),
                tf('xq-higher-geog-physical-p3', 'Anticyclones usually bring wet and windy weather.', false, 'Depressions usually bring wet and windy weather. Anticyclones usually bring calm, dry weather.'),
              ],
            }),
            pg('higher-geog-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-geog-physical-q1', 'How do wind farms on hills show human–physical interaction?', ['People use physical landscapes to produce energy', 'People ignore the landscape completely', 'Physical processes stop all human activity', 'Wind farms create glaciers'], 0, 'Wind farms use the windy, exposed physical landscape to produce electricity, which is an interaction between people and the environment.'),
                match('xq-higher-geog-physical-q2', 'Match each term to its meaning.', ['Depression', 'Anticyclone', 'Longshore drift'], ['Moves sediment along a coast in a zigzag', 'Brings wind and rain with changeable weather', 'Brings calm, clear weather'], [1, 2, 0], 'A depression brings wet, windy weather. An anticyclone brings calm, dry weather. Longshore drift moves sediment along a coast.'),
                fill('xq-higher-geog-physical-q3', 'Most of Scotland’s population lives in the [[1]] Belt.', [['central']], 'The Central Belt is the lowland area with Scotland’s largest cities, jobs and transport links.'),
              ],
              blocks: [key('Physical and human environments are linked. Explain interactions as a chain of cause and effect.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical environments and human environments',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-geog-physical-c1', 'Which change increases surface run-off most on a steep slope?', ['Planting trees', 'Removing trees and vegetation', 'Building shallow pools', 'Gentle rainfall'], 1, 'Removing vegetation reduces interception, so more rain reaches the ground and runs off quickly.'),
          tf('xq-higher-geog-physical-c2', 'Climate change only affects the environment, not people.', false, 'Climate change affects people too, for example through flood risk, farming and water supply.'),
          fill('xq-higher-geog-physical-c3', 'A low-pressure weather system that brings wind and rain is called a [[1]].', [['depression']], 'A depression is a low-pressure system that brings wind, cloud and rain.'),
          multi('xq-higher-geog-physical-c4', 'Which two are examples of people using upland physical landscapes?', ['Wind farms on exposed hills', 'Submarines deep in the ocean', 'Hydroelectric schemes in valleys', 'Mining inside a volcano'], [0, 2], 'Wind farms and hydroelectric schemes both use upland physical landscapes to produce energy.'),
        ],
      },
      booster: [
        mcq('xq-higher-geog-physical-b1', 'Which process carved bowl-shaped hollows on mountain sides?', ['Glaciation', 'Longshore drift', 'Deforestation', 'Urbanisation'], 0, 'Glaciers carved bowl-shaped hollows called corries on mountain sides.'),
        tf('xq-higher-geog-physical-b2', 'Human activities such as deforestation can change how quickly a river floods.', true, 'Removing trees reduces interception and infiltration, so water reaches rivers more quickly.'),
      ],
    },
  },  {
    courseId: 'scotland-higher-geography',
    topic: {
      id: 'higher-geog-global',
      title: 'Global issues and fieldwork',
      strand: 'Geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse climate change and development issues, and plan fieldwork with sound sampling, data collection and analysis.',
      objectives: ['Analyse global climate change and development issues.', 'Collect and analyse geographical data.'],
      lessons: [
        {
          id: 'xl-higher-geog-global',
          title: 'Global issues and geographical fieldwork',
          subtitle: 'Climate change, development and collecting data',
          objective: 'Explain the causes, impacts and responses to climate change, describe the development gap, and choose suitable fieldwork methods and sampling.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Development gap', meaning: 'The difference in wealth and quality of life between richer and poorer countries.' },
            { term: 'Sampling', meaning: 'Choosing a smaller set of sites or people to represent a larger area or group.' },
            { term: 'Reliability', meaning: 'How far repeated measurements give consistent results.' },
          ],
          flashcards: [
            fc('What is the difference between mitigation and adaptation?', 'Mitigation reduces the causes of climate change; adaptation helps people live with its effects.'),
            fc('What does the Human Development Index measure?', 'It combines income, education and life expectancy.'),
          ],
          pages: [
            pg('higher-geog-global-1', 'teach', 'Climate change, development and fieldwork', {
              tutorLine: 'I am Terra. Let us look at two global issues, and at how geographers collect reliable evidence about them.',
              blocks: [
                p('**Climate change** is driven by human activities that add greenhouse gases to the atmosphere, mainly burning fossil fuels and cutting down forests. The enhanced greenhouse effect raises global temperatures, melts ice, raises sea levels and makes some extreme weather more likely. Impacts differ between places: low-lying coasts face flooding, while some dry regions face more drought.'),
                p('**Responses** fall into two groups. **Mitigation** reduces the causes: renewable energy, cutting emissions, planting trees and using energy more efficiently. **Adaptation** helps people live with the effects: flood defences, water management, drought-resistant crops and warning systems.'),
                p('The **development gap** is the difference in wealth and quality of life between richer and poorer countries. Development is measured by indicators such as **GDP per capita** and the **Human Development Index (HDI)**, which combines income, education and life expectancy. Causes of the gap include trade, debt, conflict, health, education and access to technology. **Sustainable development** meets today’s needs without stopping future generations from meeting their own.'),
                table(['Fieldwork term', 'What it means', 'Example'], [
                  ['Random sampling', 'Every site has an equal chance of being chosen', 'Random points on a map'],
                  ['Systematic sampling', 'Sites are chosen at fixed intervals', 'Measure a river every 100 metres downstream'],
                  ['Stratified sampling', 'The area is divided into groups and each is sampled', 'Sample each land-use zone in a town'],
                  ['Reliability', 'Repeated readings give consistent results', 'Repeat each measurement three times']]),
                key('State your aim, choose a suitable sampling method, collect data consistently, and check for reliability and bias.', 'Fieldwork'),
                tip('A common mistake is treating one measurement as reliable. Repeat readings and average them.', 'Common mistake'),
              ],
            }),
            pg('higher-geog-global-2', 'example', 'Choosing methods and explaining issues', {
              blocks: [
                eg('Classify each response to climate change as mitigation or adaptation.', ['“Building higher sea walls along a coast”: it helps people live with rising sea levels, so it is adaptation.', '“Opening a wind farm to replace a coal power station”: it cuts greenhouse gas emissions, so it is mitigation.', '“Planting mangrove forests on a tropical coast”: mangroves absorb carbon dioxide (mitigation) and protect against storm surges (adaptation).', 'Say what the action does to the causes or the effects.'], 'Sea walls: adaptation. Wind farm: mitigation. Mangroves: both.'),
                eg('How would you collect reliable data on river velocity along a stream?', ['Choose sites at set intervals downstream (systematic sampling).', 'Take three readings at each site and calculate a mean.', 'Use the same method and timing at each site, and note conditions such as rainfall.', 'Plot velocity against distance downstream to look for a pattern.'], 'Take repeated readings at evenly spaced sites and average them.'),
                tip('In fieldwork answers, link the method to the question: say why the sampling and the measurements are suitable.', 'Quick tip'),
              ],
            }),
            pg('higher-geog-global-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-geog-global-p1', 'Which action is an example of mitigation of climate change?', ['Building a sea wall', 'Installing solar panels to replace coal power', 'Giving farmers drought-resistant crops', 'Setting up a flood warning service'], 1, 'Mitigation reduces the causes of climate change, such as greenhouse gas emissions. Solar panels replace fossil fuels.'),
                fill('xq-higher-geog-global-p2', 'The development measure that combines income, education and life expectancy is the [[1]].', [['hdi', 'human development index']], 'The Human Development Index combines income, education and life expectancy into one measure.'),
                tf('xq-higher-geog-global-p3', 'Taking a single reading at each site is the best way to make fieldwork reliable.', false, 'Reliability improves with repeated readings, which can then be averaged.'),
              ],
            }),
            pg('higher-geog-global-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-geog-global-q1', 'What is adaptation to climate change?', ['Reducing the causes of climate change', 'Helping people live with the effects of climate change', 'Ignoring climate change', 'Measuring temperature only'], 1, 'Adaptation helps people live with the effects, such as flood defences and drought-resistant crops.'),
                match('xq-higher-geog-global-q2', 'Match each term to its meaning.', ['Mitigation', 'Adaptation', 'HDI'], ['A measure combining income, education and life expectancy', 'Action that reduces the causes of climate change', 'Action that helps people live with the effects of climate change'], [1, 2, 0], 'Mitigation reduces causes, adaptation tackles effects, and the HDI measures development.'),
                fill('xq-higher-geog-global-q3', 'Choosing sites at fixed intervals along a river is called [[1]] sampling.', [['systematic']], 'Systematic sampling chooses sites at fixed intervals, such as every 100 metres.'),
              ],
              blocks: [key('Mitigation reduces causes; adaptation tackles effects. Reliable fieldwork uses suitable sampling and repeated measurements.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Global issues and fieldwork',
        passMark: 70,
        minutes: 5,
        questions: [
          multi('xq-higher-geog-global-c1', 'Which two are checks on the reliability of fieldwork data?', ['Repeating readings and calculating a mean', 'Recording data once only', 'Taking measurements at the same time of day in the same way', 'Changing the method at every site'], [0, 2], 'Repeated readings and consistent methods make results more reliable.'),
          tf('xq-higher-geog-global-c2', 'Burning fossil fuels adds greenhouse gases such as carbon dioxide to the atmosphere.', true, 'Burning fossil fuels releases carbon dioxide, a greenhouse gas that strengthens the greenhouse effect.'),
          fill('xq-higher-geog-global-c3', 'Crops bred to survive with very little water are called [[1]]-resistant crops.', [['drought']], 'Drought-resistant crops are an example of adaptation to climate change.'),
          order('xq-higher-geog-global-c4', 'Put the stages of a fieldwork investigation in order.', ['Collect the data', 'State an aim or hypothesis', 'Evaluate the results', 'Choose the sampling method'], [1, 3, 0, 2], 'State the aim, choose a sampling method, collect the data, then analyse and evaluate.'),
        ],
      },
      booster: [
        mcq('xq-higher-geog-global-b1', 'What is the main cause of recent global climate change?', ['Volcanic eruptions only', 'Human activities that add greenhouse gases', 'Changes in the Moon’s orbit', 'Ocean tides'], 1, 'Burning fossil fuels and cutting down forests add greenhouse gases, which strengthen the greenhouse effect.'),
        tf('xq-higher-geog-global-b2', 'Random sampling gives every site an equal chance of being chosen.', true, 'Random sampling means each site or person has an equal chance of selection, which helps reduce bias.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-history',
    topic: {
      id: 'higher-hist-essays',
      title: 'Historical studies and essay skills',
      strand: 'History',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain historical developments, evaluate sources for usefulness and write essays that weigh factors and reach a reasoned conclusion.',
      objectives: ['Explain historical developments and evaluate sources to reach reasoned conclusions.'],
      lessons: [
        {
          id: 'xl-higher-hist-essays',
          title: 'Sources, causes and essay judgement',
          subtitle: 'Evaluating evidence and writing a reasoned argument',
          objective: 'Evaluate sources by origin, purpose and context, explain causes and consequences, and structure an essay that reaches a supported judgement.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Origin', meaning: 'Who made a source, when and where.' },
            { term: 'Purpose', meaning: 'The reason a source was made.' },
            { term: 'Corroboration', meaning: 'Checking one source against other sources to see whether they agree.' },
          ],
          flashcards: [
            fc('What four things should you consider when you evaluate a source?', 'Origin, purpose, context and corroboration.'),
            fc('What does a “to what extent” question ask you to do?', 'Make a reasoned judgement about how far a factor mattered, weighing evidence on more than one side.'),
          ],
          pages: [
            pg('higher-hist-essays-1', 'teach', 'Evaluating sources and writing historical essays', {
              tutorLine: 'I am Chronos. Historians do not just list events. They weigh evidence and reach a reasoned judgement.',
              blocks: [
                p('Higher History asks you to **explain historical developments** and **evaluate sources**. Essays analyse causes, consequences and significance and reach a clear **reasoned conclusion**. In the **introduction**, define the issue and state your line of argument. In each **paragraph**, make a point, give evidence and explain why it supports the point. In the **conclusion**, weigh the factors and judge which mattered most.'),
                ul(['**Causes** can be long-term conditions or short-term triggers. Group them as economic, political, social and religious, then explain links between them.', '**Consequences** can be political, economic, social or cultural, and can be short-term or long-term.', '**Source usefulness:** explain what a source is useful for and what its limits are, using origin, purpose and context.']),
                table(['Source type', 'Often useful for', 'Common limits'], [
                  ['Diary or memoir', 'Personal experience and attitudes', 'One viewpoint; may be selective or written later'],
                  ['Newspaper', 'Public opinion and events of the day', 'May be biased, censored or exaggerated'],
                  ['Official report or record', 'Facts, decisions and official views', 'Shows the official view, not the full reality'],
                  ['Propaganda poster', 'The message the maker wanted to spread', 'Strong bias; limited evidence of real opinion'],
                ]),
                key('For “how far” or “to what extent” questions, discuss more than one factor and explain why one mattered more. A judgement is required.', 'Remember'),
                tip('A common mistake is describing events without explaining why they matter. Link every piece of evidence back to the question.', 'Common mistake'),
              ],
            }),
            pg('higher-hist-essays-2', 'example', 'Evaluating a source and planning an essay', {
              blocks: [
                eg('Evaluate a source: a wartime newspaper report', ['Ask: who made it, when and why? A newspaper report is written for the public soon after the event.', 'What is it useful for? It shows what the public was told and how the event was presented at the time.', 'What are its limits? Censorship and patriotism may have shaped what could be printed.', 'Check it against other sources, such as diaries or official records, to see whether they agree.'], 'Useful for public opinion and wartime reporting; limited by censorship and bias, so corroborate it.'),
                eg('Plan a “to what extent” essay', ['Underline the key words in the question: the factor, the extent and the period.', 'Choose two or three factors to discuss and one line of argument.', 'For each factor, select evidence and explain how far it caused the change.', 'Weigh the factors in the conclusion and state how far the main one mattered.'], 'A clear judgement that weighs more than one factor, supported by evidence.'),
                tip('Use the source’s origin, purpose and context every time. “A source is useful because…” is never enough on its own.', 'Exam tip'),
              ],
            }),
            pg('higher-hist-essays-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions. Think about evidence and judgement.',
              questions: [
                mcq('xq-higher-hist-essays-p1', 'Which part of an essay states your line of argument?', ['The conclusion only', 'The introduction', 'The title', 'The bibliography'], 1, 'The introduction defines the issue and states the line of argument that the paragraphs then develop.'),
                tf('xq-higher-hist-essays-p2', 'A source written by someone who was not there can still be useful to a historian.', true, 'Usefulness depends on the question. A later history book can summarise evidence and give an overview, though it cannot give an eyewitness view.'),
                fill('xq-higher-hist-essays-p3', 'Checking one source against another is called [[1]].', [['corroboration']], 'Corroboration means comparing sources to see whether they agree.'),
              ],
            }),
            pg('higher-hist-essays-4', 'quiz', 'Show what you know', {
              blocks: [key('Evaluate sources with origin, purpose and context, and answer the question with a supported judgement.', 'Recap')],
              questions: [
                mcq('xq-higher-hist-essays-q1', 'A diary written during a war is most useful for which purpose?', ['The writer’s personal experience and attitudes', 'The exact number of soldiers in the army', 'The official government view', 'The final result of the war'], 0, 'A diary gives a personal view of events from someone who was there.'),
                fill('xq-higher-hist-essays-q2', '“To what extent” questions ask for a reasoned [[1]], not just a list of facts.', [['judgement', 'conclusion']], 'A reasoned judgement weighs the evidence on more than one side.'),
                order('xq-higher-hist-essays-q3', 'Put the parts of an essay in the order they should appear.', ['Conclusion', 'Introduction', 'Body paragraphs'], [1, 2, 0], 'An essay has an introduction, then body paragraphs, then a conclusion.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Historical studies and essay skills',
        passMark: 70,
        minutes: 5,
        questions: [
          multi('xq-higher-hist-essays-c1', 'Which two are likely limits of a government report as a source?', ['It may show only the official view', 'It cannot give facts about decisions', 'It may leave out information the government did not want to share', 'It is always written many years later'], [0, 2], 'A government report records official decisions and facts, but it may present only the official view and leave out details the government did not want to share.'),
          tf('xq-higher-hist-essays-c2', 'Long-term causes are conditions that build up over many years before an event.', true, 'Long-term causes build up slowly; short-term triggers set events off.'),
          fill('xq-higher-hist-essays-c3', 'The reason a source was made is called its [[1]].', [['purpose']], 'Purpose is the reason the maker produced the source.'),
          order('xq-higher-hist-essays-c4', 'Put the steps of source evaluation in a sensible order.', ['Explain the limits', 'Identify origin and purpose', 'Check corroboration', 'State what the source is useful for'], [1, 3, 0, 2], 'First identify origin and purpose, then state usefulness, explain limits, and check corroboration.'),
        ],
      },
      booster: [
        mcq('xq-higher-hist-essays-b1', 'Which phrase shows a reasoned judgement rather than a fact?', ['The war began in 1939.', 'The poster was printed in 1940.', 'The main cause was economic, because…', 'The document is two pages long.'], 2, 'A judgement gives a reasoned view about why or how far something happened, rather than just stating a fact.'),
        tf('xq-higher-hist-essays-b2', 'A one-sided source can still be useful for showing what its author believed.', true, 'Even a biased source tells you about the views and aims of the person who made it.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-french',
    topic: {
      id: 'higher-french-using',
      title: 'Using French in everyday and unfamiliar contexts',
      strand: 'Speaking, reading and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Discuss society and culture in French and write accurate texts about everyday and unfamiliar contexts using varied tenses.',
      objectives: ['Discuss society and culture in French and write accurate texts.'],
      lessons: [
        {
          id: 'xl-higher-french-using',
          title: 'French for society, culture and unfamiliar contexts',
          subtitle: 'Reading, listening, talking and writing with accuracy',
          objective: 'Understand and produce French about society, culture and everyday topics, and improve accuracy in writing.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'La société', meaning: 'Society.' },
            { term: 'Les réseaux sociaux', meaning: 'Social networks (social media).' },
            { term: 'Il faut + infinitive', meaning: 'One must / it is necessary to + verb.' },
          ],
          flashcards: [
            fc('How do you say “social networks” in French?', 'Les réseaux sociaux.'),
            fc('How do you say “I would like to travel” in French?', 'Je voudrais voyager.'),
          ],
          pages: [
            pg('higher-french-using-1', 'teach', 'Discussing society and coping with new contexts', {
              tutorLine: 'Bonjour! Je suis Mira. At Higher, you use French to discuss real issues and to cope with situations you have not met before.',
              blocks: [
                p('At Higher, you use French to **discuss society and culture** and to deal with **everyday and unfamiliar contexts**. You read and listen for the main idea and details, take part in conversations, and write accurate texts such as short reports, letters and articles.'),
                table(['Tense', 'Use it to…', 'Example'], [
                  ['Present', 'say what happens now or is true', 'Je pense que c’est important.'],
                  ['Perfect (passé composé)', 'talk about completed past events', 'J’ai regardé un film hier.'],
                  ['Imperfect', 'describe repeated or background past', 'Quand j’étais petit, je jouais au foot.'],
                  ['Future (futur simple)', 'say what will happen', 'Je partirai en France l’année prochaine.'],
                  ['Conditional', 'be polite or say what would happen', 'Je voudrais un billet, s’il vous plaît.'],
                ]),
                ul(['**Opinions with reasons:** À mon avis (in my opinion), je pense que (I think that), je trouve que (I find that) … parce que (because) … / car (since) …', '**Society vocabulary:** l’environnement (the environment), le chômage (unemployment), les transports en commun (public transport), la santé (health), les inégalités (inequalities).', '**Speaking:** in the speaking test you choose a topic and discuss it with your teacher. Learn phrases to give opinions, agree, disagree and ask questions.', '**Unfamiliar contexts:** if you meet a word you do not know, use the rest of the sentence and the context to guess the meaning.']),
                key('For accuracy, check verb endings, agreement of adjectives, and the accents on words such as été, école and français.', 'Remember'),
                tip('A common mistake is translating word for word. French uses different structures, such as **il faut** + infinitive (one must) and **avoir** for age.', 'Common mistake'),
              ],
            }),
            pg('higher-french-using-2', 'example', 'Building accurate answers', {
              blocks: [
                eg('Give an opinion with a reason about social media.', ['State your opinion: À mon avis, les réseaux sociaux sont utiles.', 'Add a reason: parce qu’ils aident à rester en contact avec la famille.', 'Add a second point: Cependant, ils peuvent faire perdre beaucoup de temps.', 'Close with a small conclusion: Donc, il faut savoir les utiliser avec modération.'], 'À mon avis, les réseaux sociaux sont utiles parce qu’ils aident à rester en contact avec la famille. Cependant, ils peuvent faire perdre beaucoup de temps. Donc, il faut savoir les utiliser avec modération.'),
                eg('Write about what you did last weekend in three sentences.', ['Choose three things you did: samedi, j’ai joué au foot; après, j’ai mangé avec ma famille; le soir, j’ai regardé un film.', 'Use the perfect tense: avoir (j’ai) + past participle (joué, mangé, regardé).', 'Add time phrases: samedi matin, puis, le soir.', 'Check agreement and accents.'], 'Samedi matin, j’ai joué au foot. Puis j’ai mangé avec ma famille. Le soir, j’ai regardé un film.'),
                tip('Use connectives to make answers flow: d’abord (first), ensuite (then), cependant (however), donc (so), enfin (finally).', 'Speaking tip'),
              ],
            }),
            pg('higher-french-using-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about French. Read each one carefully.',
              questions: [
                mcq('xq-higher-french-using-p1', 'Which sentence means “I would like to visit Paris”?', ['Je visite Paris.', 'Je voudrais visiter Paris.', 'J’ai visité Paris.', 'Je visiterai Paris.'], 1, 'Je voudrais visiter Paris uses the conditional (je voudrais) to say what you would like to do.'),
                fill('xq-higher-french-using-p2', 'Complete with the French word for “but”: J’aime les maths [[1]] je n’aime pas les sciences.', [['mais']], 'Mais means “but”.'),
                tf('xq-higher-french-using-p3', '“Je voudrais” is a polite phrase that uses the conditional.', true, 'Je voudrais (I would like) is the conditional form used for polite requests.'),
              ],
            }),
            pg('higher-french-using-4', 'quiz', 'Show what you know', {
              blocks: [key('Use opinions with reasons, the right tense and accurate accents when you speak and write French.', 'Recap')],
              questions: [
                mcq('xq-higher-french-using-q1', 'Which tense is used for completed past actions in “Hier, j’ai regardé un film”?', ['Present', 'Perfect (passé composé)', 'Future', 'Conditional'], 1, 'J’ai regardé is the passé composé, used for completed actions in the past.'),
                fill('xq-higher-french-using-q2', '“I think that” in French is « je [[1]] que ».', [['pense']], 'Je pense que means “I think that”.'),
                match('xq-higher-french-using-q3', 'Match the French words with their meanings.', ['le chômage', 'l’environnement', 'les transports en commun'], ['public transport', 'unemployment', 'the environment'], [1, 2, 0], 'Le chômage = unemployment, l’environnement = the environment, les transports en commun = public transport.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Using French in everyday and unfamiliar contexts',
        passMark: 70,
        minutes: 5,
        questions: [
          multi('xq-higher-french-using-c1', 'Which two phrases can introduce an opinion in French?', ['À mon avis', 'Parce que', 'Je pense que', 'Hier matin'], [0, 2], 'À mon avis (in my opinion) and je pense que (I think that) introduce opinions. Parce que gives a reason and hier matin gives a time.'),
          tf('xq-higher-french-using-c2', 'The future tense can be used to talk about what will happen.', true, 'The future tense describes what will happen, for example je partirai (I will leave).'),
          fill('xq-higher-french-using-c3', 'To say “one must” in French, use « il [[1]] » + infinitive.', [['faut']], 'Il faut + infinitive means “one must” or “it is necessary to”.'),
          match('xq-higher-french-using-c4', 'Match the French tenses with their uses.', ['Présent', 'Passé composé', 'Conditionnel'], ['polite requests and what would happen', 'completed past events', 'things that are true or happening now'], [2, 1, 0], 'The present describes now, the passé composé describes completed past events, and the conditional describes polite requests or what would happen.'),
        ],
      },
      booster: [
        mcq('xq-higher-french-using-b1', 'Which phrase means “however”?', ['Donc', 'Cependant', 'Ensuite', 'D’abord'], 1, 'Cependant means “however” and introduces a contrast.'),
        tf('xq-higher-french-using-b2', '“Il faut” is followed by an infinitive.', true, 'Il faut + infinitive means “one must”, for example il faut recycler (one must recycle).'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-spanish',
    topic: {
      id: 'higher-spanish-using',
      title: 'Using Spanish in everyday and unfamiliar contexts',
      strand: 'Speaking, reading and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Discuss society and culture in Spanish and write accurate texts about everyday and unfamiliar contexts using varied tenses.',
      objectives: ['Discuss society and culture in Spanish and write accurate texts.'],
      lessons: [
        {
          id: 'xl-higher-spanish-using',
          title: 'Spanish for society, culture and unfamiliar contexts',
          subtitle: 'Reading, listening, talking and writing with accuracy',
          objective: 'Understand and produce Spanish about society, culture and everyday topics, and improve accuracy in writing.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'La sociedad', meaning: 'Society.' },
            { term: 'Las redes sociales', meaning: 'Social networks (social media).' },
            { term: 'Hay que + infinitive', meaning: 'One must / it is necessary to + verb.' },
          ],
          flashcards: [
            fc('How do you say “social networks” in Spanish?', 'Las redes sociales.'),
            fc('How do you say “I would like to travel” in Spanish?', 'Me gustaría viajar.'),
          ],
          pages: [
            pg('higher-spanish-using-1', 'teach', 'Discussing society and coping with new contexts', {
              tutorLine: '¡Hola! Soy Mira. At Higher, you use Spanish to discuss real issues and to cope with situations you have not met before.',
              blocks: [
                p('At Higher, you use Spanish to **discuss society and culture** and to deal with **everyday and unfamiliar contexts**. You read and listen for the main idea and details, take part in conversations, and write accurate texts such as short reports, letters and articles.'),
                table(['Tense', 'Use it to…', 'Example'], [
                  ['Present', 'say what happens now or is true', 'Pienso que es importante.'],
                  ['Preterite', 'talk about completed past events', 'Ayer vi una película.'],
                  ['Imperfect', 'describe repeated or background past', 'Cuando era niño, jugaba al fútbol.'],
                  ['Future', 'say what will happen', 'Viajaré a España el año que viene.'],
                  ['Conditional', 'be polite or say what would happen', 'Me gustaría un billete, por favor.'],
                ]),
                ul(['**Opinions with reasons:** En mi opinión (in my opinion), creo que (I think that), pienso que (I think that) … porque (because) … / ya que (since) …', '**Society vocabulary:** el medio ambiente (the environment), el paro (unemployment), el transporte público (public transport), la salud (health), la desigualdad (inequality).', '**Speaking:** in the speaking test you choose a topic and discuss it with your teacher. Learn phrases to give opinions, agree, disagree and ask questions.', '**Unfamiliar contexts:** if you meet a word you do not know, use the rest of the sentence and the context to guess the meaning.']),
                key('For accuracy, check verb endings, agreement of adjectives, and the accents on words such as sí, también and español.', 'Remember'),
                tip('A common mistake is translating word for word. Spanish uses different structures, such as **hay que** + infinitive (one must) and **tener** for age: Tengo quince años.', 'Common mistake'),
              ],
            }),
            pg('higher-spanish-using-2', 'example', 'Building accurate answers', {
              blocks: [
                eg('Give an opinion with a reason about social media.', ['State your opinion: En mi opinión, las redes sociales son útiles.', 'Add a reason: porque ayudan a mantener el contacto con la familia.', 'Add a second point: Sin embargo, pueden hacer perder mucho tiempo.', 'Close with a small conclusion: Por lo tanto, hay que usarlas con moderación.'], 'En mi opinión, las redes sociales son útiles porque ayudan a mantener el contacto con la familia. Sin embargo, pueden hacer perder mucho tiempo. Por lo tanto, hay que usarlas con moderación.'),
                eg('Write about what you did last weekend in three sentences.', ['Choose three things you did: el sábado, jugué al fútbol; después, comí con mi familia; por la noche, vi una película.', 'Use the preterite: regular -ar verbs end in -é, -aste, -ó; -er and -ir verbs end in -í, -iste, -ió.', 'Add time phrases: el sábado por la mañana, luego, por la noche.', 'Check accents and agreement.'], 'El sábado por la mañana, jugué al fútbol. Luego comí con mi familia. Por la noche, vi una película.'),
                tip('Use connectives to make answers flow: primero (first), luego (then), sin embargo (however), por lo tanto (so), por último (finally).', 'Speaking tip'),
              ],
            }),
            pg('higher-spanish-using-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about Spanish. Read each one carefully.',
              questions: [
                mcq('xq-higher-spanish-using-p1', 'Which sentence means “I would like to visit Madrid”?', ['Visito Madrid.', 'Me gustaría visitar Madrid.', 'Visité Madrid.', 'Visitaré Madrid.'], 1, 'Me gustaría visitar Madrid uses the conditional (me gustaría) to say what you would like to do.'),
                fill('xq-higher-spanish-using-p2', 'Complete with the Spanish word for “but”: Me gusta el fútbol [[1]] no me gusta el baloncesto.', [['pero']], 'Pero means “but”.'),
                tf('xq-higher-spanish-using-p3', '“Me gustaría” is a polite phrase that uses the conditional.', true, 'Me gustaría (I would like) is the conditional form used for polite requests.'),
              ],
            }),
            pg('higher-spanish-using-4', 'quiz', 'Show what you know', {
              blocks: [key('Use opinions with reasons, the right tense and accurate accents when you speak and write Spanish.', 'Recap')],
              questions: [
                mcq('xq-higher-spanish-using-q1', 'Which tense is used for completed past actions in “Ayer vi una película”?', ['Present', 'Preterite', 'Future', 'Conditional'], 1, 'Vi is the preterite form of ver, used for completed actions in the past.'),
                fill('xq-higher-spanish-using-q2', '“I think that” in Spanish is « creo [[1]] ».', [['que']], 'Creo que means “I think that”.'),
                match('xq-higher-spanish-using-q3', 'Match the Spanish words with their meanings.', ['el paro', 'el medio ambiente', 'el transporte público'], ['public transport', 'unemployment', 'the environment'], [1, 2, 0], 'El paro = unemployment, el medio ambiente = the environment, el transporte público = public transport.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Using Spanish in everyday and unfamiliar contexts',
        passMark: 70,
        minutes: 5,
        questions: [
          multi('xq-higher-spanish-using-c1', 'Which two phrases can introduce an opinion in Spanish?', ['En mi opinión', 'Porque', 'Creo que', 'Ayer por la mañana'], [0, 2], 'En mi opinión (in my opinion) and creo que (I think that) introduce opinions. Porque gives a reason and ayer por la mañana gives a time.'),
          tf('xq-higher-spanish-using-c2', 'The future tense can be used to talk about what will happen.', true, 'The future tense describes what will happen, for example viajaré (I will travel).'),
          fill('xq-higher-spanish-using-c3', 'To say “one must” in Spanish, use « [[1]] que » + infinitive.', [['hay']], 'Hay que + infinitive means “one must” or “it is necessary to”.'),
          match('xq-higher-spanish-using-c4', 'Match the Spanish tenses with their uses.', ['Presente', 'Pretérito', 'Condicional'], ['polite requests and what would happen', 'completed past events', 'things that are true or happening now'], [2, 1, 0], 'The present describes now, the preterite describes completed past events, and the conditional describes polite requests or what would happen.'),
        ],
      },
      booster: [
        mcq('xq-higher-spanish-using-b1', 'Which word means “however”?', ['Por lo tanto', 'Sin embargo', 'Luego', 'Primero'], 1, 'Sin embargo means “however” and introduces a contrast.'),
        tf('xq-higher-spanish-using-b2', '“Hay que” is followed by an infinitive.', true, 'Hay que + infinitive means “one must”, for example hay que reciclar (one must recycle).'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-biology',
    topic: {
      id: 'ah-bio-units',
      title: 'Cells and proteins; organisms and evolution; investigation',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain cell and protein biology, evolution and behaviour, and plan and evaluate a biological investigation.',
      objectives: ['Explain advanced cell biology, evolution and carry out an investigation.'],
      lessons: [
        {
          id: 'xl-ah-bio-units',
          title: 'Cells, proteins, evolution and investigation',
          subtitle: 'Advanced cell biology, evolution and the research investigation',
          objective: 'Explain the roles of proteins in cells, describe evolution and behaviour, and plan a valid biological investigation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Enzyme', meaning: 'A protein that speeds up a chemical reaction in a cell without being used up.' },
            { term: 'Natural selection', meaning: 'The process in which organisms with helpful inherited variations survive and reproduce more successfully.' },
            { term: 'Validity', meaning: 'How far a method measures what it is meant to measure and controls other variables.' },
          ],
          flashcards: [
            fc('What are the four levels of protein structure?', 'Primary (sequence of amino acids), secondary (alpha helices and beta sheets), tertiary (3D folding) and quaternary (two or more polypeptide chains).'),
            fc('What is a gene mutation?', 'A change in the DNA base sequence of a gene, which can create a new allele.'),
          ],
          pages: [
            pg('ah-bio-units-1', 'teach', 'Cells, proteins and evolution', {
              tutorLine: 'I am Ivy. At Advanced Higher we go deeper into how cells work, how life evolves, and how to plan a careful investigation.',
              blocks: [
                p('**Cells and proteins:** proteins are made of chains of amino acids. The sequence of amino acids is the **primary structure**. Hydrogen bonds make the chain fold into **alpha helices** and **beta sheets** (secondary structure), and further folding gives the **tertiary structure**, held together by bonds between the R groups. **Enzymes** are proteins that speed up reactions; their activity depends on temperature and pH. **Membrane proteins** act as channels and pumps for transport.'),
                ul(['**Evolution:** variation arises from mutation and sexual reproduction. In **natural selection**, organisms with variations that suit their environment survive and reproduce more successfully, so helpful alleles become more common.', '**Speciation:** when populations become reproductively isolated, they can evolve into separate species over many generations.', '**Behaviour:** animals show innate (instinctive) behaviour and learned behaviour. Natural selection favours behaviour that increases survival and reproduction.']),
                table(['Investigation stage', 'What to do'], [
                  ['Aim and hypothesis', 'State a clear question and a testable prediction'],
                  ['Independent variable', 'The one factor you change, with a suitable range and intervals'],
                  ['Dependent variable', 'The factor you measure, with the correct units and technique'],
                  ['Controlled variables', 'Factors kept constant so the test is fair'],
                  ['Evaluation', 'Comment on validity, reliability, accuracy and sources of error'],
                ]),
                key('In an investigation, change one variable, measure one variable, control the rest, repeat readings and evaluate your results.', 'Remember'),
                tip('A common mistake is calling an investigation “fair” without saying what was controlled. Name each controlled variable and explain why it matters.', 'Common mistake'),
              ],
            }),
            pg('ah-bio-units-2', 'example', 'Explaining enzymes and planning an investigation', {
              blocks: [
                eg('Explain how an enzyme’s shape affects its activity.', ['An enzyme is a protein with a folded 3D shape and a specific active site.', 'The substrate has a shape that fits the active site, forming an enzyme–substrate complex.', 'If temperature or pH is too high or too low, bonds in the enzyme break and the active site changes shape.', 'The enzyme is denatured, so the substrate no longer fits and the reaction slows or stops.'], 'The active site is specific to the substrate. Extreme heat or pH denatures the enzyme by changing its 3D shape, so activity falls.'),
                eg('Write an aim and a controlled-variable list for an investigation into catalase activity.', ['Aim: to investigate how temperature affects the rate of oxygen production by catalase in potato.', 'Independent variable: water-bath temperature (for example 10, 20, 30, 40 and 50 °C).', 'Dependent variable: volume of oxygen collected in a set time, measured with a gas syringe.', 'Controlled variables: mass of potato, volume and concentration of hydrogen peroxide, pH and time.'], 'The aim states the variables; temperature is changed, oxygen volume is measured, and other factors are kept constant.'),
                tip('Write the independent and dependent variables with their values or units. “Temperature” alone is too vague.', 'Investigation tip'),
              ],
            }),
            pg('ah-bio-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about cells, evolution and investigations.',
              questions: [
                mcq('xq-ah-bio-units-p1', 'Which level of protein structure describes the sequence of amino acids?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 0, 'The primary structure is the order of amino acids in a polypeptide chain.'),
                tf('xq-ah-bio-units-p2', 'A mutation can create a new allele.', true, 'A change in the base sequence of a gene can produce a new allele, which may give a different characteristic.'),
                fill('xq-ah-bio-units-p3', 'Hydrogen bonds help a polypeptide fold into alpha helices and beta [[1]].', [['sheets']], 'Secondary structure includes alpha helices and beta sheets held together by hydrogen bonds.'),
              ],
            }),
            pg('ah-bio-units-4', 'quiz', 'Show what you know', {
              blocks: [key('Proteins carry out the work of cells, evolution acts on inherited variation, and valid investigations change one variable and control the rest.', 'Recap')],
              questions: [
                mcq('xq-ah-bio-units-q1', 'What happens to an enzyme at a very high temperature?', ['It works faster with no limit', 'It denatures, so its active site changes shape', 'It becomes a different substrate', 'It doubles its activity'], 1, 'High temperature breaks bonds in the enzyme, so the active site changes shape and the enzyme is denatured.'),
                match('xq-ah-bio-units-q2', 'Match the investigation term with its meaning.', ['Independent variable', 'Dependent variable', 'Controlled variable'], ['the factor you measure', 'the factor you keep constant', 'the factor you change'], [2, 0, 1], 'The independent variable is changed, the dependent variable is measured, and controlled variables are kept constant.'),
                tf('xq-ah-bio-units-q3', 'Natural selection acts on inherited variation between organisms.', true, 'Only inherited (heritable) variation can pass to offspring and so drive natural selection.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cells and proteins; organisms and evolution; investigation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ah-bio-units-c1', 'Which level of protein structure involves two or more polypeptide chains joined together?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 3, 'Quaternary structure forms when two or more polypeptide chains (subunits) combine.'),
          multi('xq-ah-bio-units-c2', 'Which two are part of a well-designed investigation?', ['Changing two variables at once', 'Repeating readings to check reliability', 'Controlling other factors', 'Recording results once without repeats'], [1, 2], 'Repeating readings helps to check reliability, and controlling other factors makes the test valid.'),
          fill('xq-ah-bio-units-c3', 'The process by which organisms best suited to their environment survive and reproduce is natural [[1]].', [['selection']], 'Natural selection is the survival and reproduction of organisms with helpful inherited variations.'),
          order('xq-ah-bio-units-c4', 'Put the steps of natural selection in order.', ['Helpful alleles become more common', 'Variation exists in the population', 'Some individuals survive and reproduce more successfully', 'Selection pressure from the environment'], [1, 3, 2, 0], 'Variation comes first, then a selection pressure, then some individuals reproduce more, so helpful alleles become more common.'),
        ],
      },
      booster: [
        tf('xq-ah-bio-units-b1', 'Enzymes are proteins that speed up chemical reactions.', true, 'Enzymes are biological catalysts made of protein.'),
        fill('xq-ah-bio-units-b2', 'The area of an enzyme where the substrate binds is called the active [[1]].', [['site']], 'The substrate binds to the active site of the enzyme.'),
      ],
    },
  },
];
