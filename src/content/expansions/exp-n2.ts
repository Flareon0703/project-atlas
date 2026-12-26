import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Northern Ireland Key Stage 2 and A-Level Mathematics expansion (N2). */
export const expN2: TopicExpansion[] = [
  {
    courseId: 'ni-ks2-english',
    topic: {
      id: 'ni-ks2-eng-reading',
      title: 'Reading comprehension and inference',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find facts in a text, work out what clues suggest, and explain how a writer’s word choice creates meaning.',
      objectives: [
        'Retrieve information and make inferences from a range of texts.',
        'Read for pleasure and explore how words and phrases create meaning.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks2-eng-reading',
          title: 'Reading between the lines',
          subtitle: 'Retrieval, inference and word choice',
          objective: 'Find information stated in a text, work out what the clues suggest, and explain how word choice creates meaning.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Retrieve', meaning: 'Find information that is written directly in the text.' },
            { term: 'Infer', meaning: 'Work out something that is not stated directly, using clues in the text.' },
            { term: 'Evidence', meaning: 'The words or details in the text that support an answer.' },
          ],
          flashcards: [
            fc('What is inference?', 'Working something out that is not stated directly, using clues in the text and what you already know.'),
            fc('What should every inference be based on?', 'Clues in the text that you can point to as evidence.'),
          ],
          pages: [
            pg('ni-ks2-eng-reading-1', 'teach', 'Finding and working out answers', {
              tutorLine: 'I am Lex. Good readers do two things: they find facts, and they work out what the clues mean.',
              blocks: [
                p('Readers do two main things with a text. **Retrieval** means finding information that is written in the text. **Inference** means working something out that is not written down, by using clues and what you already know.'),
                table(['Question type', 'What to do', 'Example question'], [
                  ['Retrieval', 'Find the words in the text that answer it', 'How old was the boat?'],
                  ['Inference', 'Look for clues, then say what they suggest', 'How did the sailor feel?'],
                  ['Word choice', 'Think about what a word makes you picture or feel', 'Why does the writer say the sea "snarled"?'],
                ]),
                ul([
                  'Read the question first, so you know what to look for.',
                  'Read the passage twice: once for the general idea, then again for clues.',
                  'Point to the words that gave you your answer.',
                ]),
                key('Every inference needs evidence. Say what the clue shows and point to the words that prove it.', 'Remember'),
                tip('A common mistake is to choose an answer that feels exciting but has no support in the text. Stay close to the clues the writer gives you.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-eng-reading-2', 'example', 'Finding facts and reading clues', {
              blocks: [
                eg('Retrieval: find the fact', ['Read: "Sam packed a torch, a map and a warm coat."', 'The question asks: what did Sam pack?', 'Look for the list in the sentence.', 'The text says: a torch, a map and a warm coat.'], 'A torch, a map and a warm coat'),
                eg('Inference: read the clues', ['Read: "Tom closed the curtains and checked the clock again."', 'Why would Tom close the curtains and check the clock?', 'Checking the clock again shows he wants something to happen soon.', 'A supported inference: Tom is waiting for something and feels impatient.'], 'Tom is waiting for something, and he feels impatient.'),
                tip('To make an inference, say what the clue is and then what it suggests. "Checked the clock again" suggests impatience.', 'Quick tip'),
              ],
            }),
            pg('ni-ks2-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Point to the clue for every answer!',
              questions: [
                mcq('xq-ni-ks2-eng-reading-p1', 'Read: "Maya pulled her coat tight and hurried past the frozen pond." Why did Maya hurry?', ['She was too hot and wanted to cool down', 'She was cold and wanted to get somewhere warm quickly', 'She wanted to skate on the frozen pond', 'She had forgotten where she was going'], 1, 'Pulling her coat tight in a frozen place shows she was cold. Hurrying suggests she wanted to reach somewhere warm quickly.'),
                tf('xq-ni-ks2-eng-reading-p2', 'An inference is a guess with no evidence from the text.', false, 'An inference is not a wild guess. It uses clues in the text and your own knowledge, and you should be able to point to evidence.'),
                fill('xq-ni-ks2-eng-reading-p3', 'The words or details in a text that support an answer are called [[1]].', [['evidence']], 'Evidence is the information in the text that backs up your answer.'),
              ],
            }),
            pg('ni-ks2-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-eng-reading-q1', 'What is retrieval?', ['Working out something that is not stated directly', 'Finding a fact that is stated directly in the text', 'Writing your own ending to a story', 'Guessing an answer from the title alone'], 1, 'Retrieval means finding information that is clearly written in the text.'),
                match('xq-ni-ks2-eng-reading-q2', 'Match each reading word to its job.', ['Retrieve', 'Infer', 'Evidence'], ['A detail that supports an answer', 'Find information stated directly in the text', 'Work out something using clues in the text'], [1, 2, 0], 'You retrieve information that is stated directly. You infer meaning from clues. Evidence is the detail that supports an answer.'),
                fill('xq-ni-ks2-eng-reading-q3', 'Read: "The wind clawed at the window." The word "clawed" makes the wind sound [[1]].', [['fierce', 'dangerous', 'threatening', 'wild']], 'Claws are sharp and grab at things, so "clawed" makes the wind sound fierce and threatening.'),
              ],
              blocks: [key('Retrieve facts that are written down. Infer meaning from clues. Always support your answer with evidence from the text.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading comprehension and inference',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-eng-reading-c1', 'Read: "The bus wheezed to a stop and the driver sighed." What does "wheezed" suggest about the bus?', ['It was new and fast', 'It was old and tired', 'It was flying', 'It was completely silent'], 1, 'Wheezing is a noisy, struggling breath. Used for a bus, it suggests the bus is old and tired.'),
          tf('xq-ni-ks2-eng-reading-c2', 'Reading for pleasure means only reading books that you are given at school.', false, 'Reading for pleasure means choosing to read because you enjoy it. You can choose stories, comics, poems, non-fiction or anything else you like.'),
          order('xq-ni-ks2-eng-reading-c3', 'Put the steps for answering an inference question in the best order.', ['Find clues in the text', 'Check your answer against the evidence', 'Say what the clues show, using evidence', 'Read the question carefully'], [3, 0, 2, 1], 'Start by reading the question carefully. Then find the clues, say what they show using evidence, and check that your answer fits the clues.'),
          fill('xq-ni-ks2-eng-reading-c4', 'You make an inference by using clues in the text and your own [[1]] of the world.', [['knowledge', 'experience', 'understanding']], 'Inference joins clues in the text with what you already know or have experienced.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks2-eng-reading-b1', 'Read: "Tom’s shoulders slumped as he looked at his test paper." How does Tom feel?', ['Proud', 'Disappointed', 'Excited', 'Hungry'], 1, 'Slumped shoulders usually show that someone feels sad or disappointed.'),
        fill('xq-ni-ks2-eng-reading-b2', 'The last part of a story often shows how the problem was [[1]].', [['solved', 'resolved', 'fixed']], 'A story usually ends by showing how the problem is solved or worked out.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-english',
    topic: {
      id: 'ni-ks2-eng-writing',
      title: 'Writing for purpose and audience',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write clear texts for a purpose and audience, organise ideas into paragraphs, and use punctuation accurately.',
      objectives: [
        'Write clear, organised texts for different purposes.',
        'Use punctuation, spelling and grammar accurately.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks2-eng-writing',
          title: 'Writing with purpose',
          subtitle: 'Plan, paragraphs and punctuation',
          objective: 'Plan and write clear texts for a purpose and audience, organise ideas into paragraphs, and use punctuation accurately.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason you are writing, such as to inform, persuade, entertain or instruct.' },
            { term: 'Audience', meaning: 'The person or group who will read your writing.' },
            { term: 'Paragraph', meaning: 'A group of sentences about one main idea.' },
          ],
          flashcards: [
            fc('What is the purpose of a set of instructions?', 'To instruct: to tell the reader clearly how to do something.'),
            fc('What is a paragraph?', 'A group of sentences about one main idea.'),
          ],
          pages: [
            pg('ni-ks2-eng-writing-1', 'teach', 'Purpose, audience and structure', {
              tutorLine: 'I am Lex. Before you write, decide why you are writing and who will read it. Then every choice becomes easier.',
              blocks: [
                p('Every piece of writing has a **purpose** (why you are writing) and an **audience** (who will read it). A story entertains, a letter to a councillor persuades or informs, and a recipe instructs.'),
                table(['Purpose', 'What the writer tries to do', 'Example'], [
                  ['Inform', 'Give clear facts', 'A report about your school trip'],
                  ['Persuade', 'Make the reader agree or act', 'A poster asking people to recycle'],
                  ['Entertain', 'Tell a story or make the reader laugh', 'A short adventure story'],
                  ['Instruct', 'Give steps to follow', 'A recipe or rules for a game'],
                ]),
                ul([
                  'Plan your ideas before you write: a list, a quick mind map or numbered points.',
                  'Start each paragraph with a topic sentence that gives the main idea.',
                  'Choose your tone for your audience. A letter to the mayor needs formal language; a message to a friend can be chatty.',
                ]),
                key('Every sentence needs a capital letter at the start, and a full stop, question mark or exclamation mark at the end.', 'Remember'),
                tip('A common mistake is putting an apostrophe in a plural. "The dogs barked" (more than one dog) needs no apostrophe. "The dog’s bone" (one dog owns it) needs one.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-eng-writing-2', 'example', 'Planning and punctuating', {
              blocks: [
                eg('Plan a recount', ['Task: write a recount of a school trip for the school newsletter.', 'Purpose: to inform. Audience: pupils, parents and staff.', 'Plan: start with the day and place, then two activities, then what everyone thought.', 'Write a topic sentence for each paragraph, for example: "Our first activity was a guided walk along the river."'], 'A clear plan that fits the purpose and audience'),
                eg('Punctuate a list', ['Sentence: "we bought bread milk and apples"', 'Add a capital letter at the start: "We bought bread..."', 'Put commas between the items: "bread, milk and apples".', 'Finish with a full stop: "We bought bread, milk and apples."'], 'We bought bread, milk and apples.'),
                tip('Read your writing aloud to catch missing full stops and capital letters.', 'Quick tip'),
              ],
            }),
            pg('ni-ks2-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about purpose and audience for each one.',
              questions: [
                mcq('xq-ni-ks2-eng-writing-p1', 'What is the main purpose of a recipe?', ['To entertain with a story', 'To instruct by giving clear steps', 'To persuade you to buy something', 'To describe the writer’s feelings'], 1, 'A recipe gives steps to follow, so its main purpose is to instruct.'),
                tf('xq-ni-ks2-eng-writing-p2', 'You should use the same style of language whatever your audience is.', false, 'The audience changes your style. You write differently for a close friend and for a local councillor.'),
                fill('xq-ni-ks2-eng-writing-p3', 'A group of sentences about one main idea is called a [[1]].', [['paragraph']], 'A paragraph groups sentences about one main idea, usually opened by a topic sentence.'),
              ],
            }),
            pg('ni-ks2-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-eng-writing-q1', 'Which sentence is punctuated correctly?', ['where is the library?', 'Where is the library.', 'where is the library.', 'Where is the library?'], 3, 'A question starts with a capital letter and ends with a question mark.'),
                order('xq-ni-ks2-eng-writing-q2', 'Put the parts of a well-organised paragraph in the best order.', ['A supporting detail or example', 'A topic sentence that gives the main idea', 'A closing sentence that rounds off or links'], [1, 0, 2], 'A paragraph opens with its topic sentence, adds supporting details, and rounds off or links to the next paragraph.'),
                fill('xq-ni-ks2-eng-writing-q3', 'In "the dog’s bowl", the apostrophe shows [[1]].', [['possession', 'ownership', 'belonging']], 'The apostrophe with -s shows that the bowl belongs to the dog.'),
              ],
              blocks: [key('Decide your purpose and audience before you write. Open each paragraph with a clear idea, and punctuate every sentence correctly.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing for purpose and audience',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-eng-writing-c1', 'Who is the audience of a letter that starts "Dear Councillor"?' , ['Your best friend', 'A local councillor', 'A nursery child', 'Your pet'], 1, 'The greeting "Dear Councillor" shows the letter is written to a local councillor.'),
          tf('xq-ni-ks2-eng-writing-c2', 'Commas can be used to separate items in a list.', true, 'Commas separate the items in a list, for example: "I packed a hat, a map and a water bottle."'),
          match('xq-ni-ks2-eng-writing-c3', 'Match each purpose to its text type.', ['Persuade', 'Inform', 'Entertain'], ['A story with characters and a problem', 'A poster asking people to save water', 'A fact sheet about hedgehogs'], [1, 2, 0], 'A poster asking people to act is persuasion. A fact sheet informs. A story entertains.'),
          fill('xq-ni-ks2-eng-writing-c4', 'A statement ends with a full [[1]].', [['stop']], 'A statement ends with a full stop. Questions and exclamations have their own end marks.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks2-eng-writing-b1', 'Which opening is best for a formal letter to the mayor?', ['Hiya, guess what?', 'Dear Mayor, I am writing about our park.', 'Once upon a time...', 'OMG the park is rubbish!'], 1, 'A formal letter opens politely and states its subject clearly.'),
        tf('xq-ni-ks2-eng-writing-b2', 'Planning your writing before you start helps you keep your ideas organised.', true, 'A quick plan gives your ideas an order, so each paragraph can focus on one point.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-english',
    topic: {
      id: 'ni-ks2-eng-oracy',
      title: 'Talking and listening',
      strand: 'Oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Give a clear talk, take turns in group discussion, listen carefully and join in drama activities.',
      objectives: ['Present ideas clearly and take part in discussions and drama.'],
      lessons: [
        {
          id: 'xl-ni-ks2-eng-oracy',
          title: 'Speaking clearly and listening well',
          subtitle: 'Talks, discussions and drama',
          objective: 'Give a clear talk, take turns in a group discussion, listen carefully and join in drama activities.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Discussion', meaning: 'A group conversation in which people share ideas and listen to each other.' },
            { term: 'Role play', meaning: 'Acting the part of a character in a scene.' },
            { term: 'Freeze frame', meaning: 'A still picture of a scene made by holding your positions completely still.' },
          ],
          flashcards: [
            fc('What is role play?', 'Acting the part of a character in a scene.'),
            fc('Name two rules of a good group discussion.', 'Taking turns, and listening to others before you reply.'),
          ],
          pages: [
            pg('ni-ks2-eng-oracy-1', 'teach', 'Speaking and listening skills', {
              tutorLine: 'I am Lex. Speaking well and listening well go together. Let us practise both.',
              blocks: [
                p('**Oracy** means the skills of speaking and listening. Speaking clearly, listening carefully and taking turns help a group share ideas fairly.'),
                ul([
                  'Speak loudly enough for the whole room to hear, and slow down.',
                  'Look towards your audience when you speak.',
                  'Structure a talk: say what it is about, give your main points, then sum up.',
                  'When you listen, look at the speaker, wait your turn and ask questions at the right time.',
                ]),
                table(['Skill', 'How to show it'], [
                  ['Speak clearly', 'Face your audience and use a voice loud enough to hear at the back'],
                  ['Listen well', 'Keep quiet while others speak, then respond to their point'],
                  ['Disagree politely', 'Say "I see your point, but..." and give a reason'],
                ]),
                key('A good discussion is not about winning. It is about sharing ideas, giving reasons and listening to people who think differently.', 'Remember'),
                tip('A common mistake is to interrupt when you have a good idea. Hold it in mind and wait until the speaker has finished.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-eng-oracy-2', 'example', 'Planning a talk and disagreeing well', {
              blocks: [
                eg('Plan a two-minute talk', ['Topic: why we should look after our local park.', 'Opening: "Good morning. Today I will explain two reasons to look after our park."', 'Points: first, the park is a home for wildlife; second, it is a place where families can exercise.', 'Ending: "So next time you visit, take your litter home and help keep our park green."'], 'A talk with a clear opening, two points and a clear ending'),
                eg('Disagree politely', ['Someone says: "We do not need any trees in the school playground."', 'Start with a respectful phrase: "I understand what you mean, but..."', 'Give your reason: "...trees give us shade and a home for birds."', 'Offer an idea: "Perhaps we could plant trees in one corner."'], 'I understand what you mean, but trees give us shade, so perhaps we could plant them in one corner.'),
                tip('Before you present, breathe slowly and smile. It helps your voice stay calm and clear.', 'Quick tip'),
              ],
            }),
            pg('ni-ks2-eng-oracy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about both speaking and listening.',
              questions: [
                mcq('xq-ni-ks2-eng-oracy-p1', 'What should you do while someone else is speaking in a group discussion?', ['Talk over them to be heard', 'Look away and wait', 'Listen and wait for your turn', 'Leave the group'], 2, 'Good listening means paying attention and waiting for your turn to speak.'),
                tf('xq-ni-ks2-eng-oracy-p2', 'Speaking more quietly always makes you easier to hear.', false, 'If you speak too quietly, people at the back cannot hear you. Use a voice loud enough for everyone.'),
                fill('xq-ni-ks2-eng-oracy-p3', 'Taking turns and listening to other people’s ideas are important rules of a group [[1]].', [['discussion', 'debate', 'conversation']], 'A good discussion depends on taking turns and listening to each person’s ideas.'),
              ],
            }),
            pg('ni-ks2-eng-oracy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-eng-oracy-q1', 'Which is the best opening for a talk to your class?', ['Um, hello... what shall I say?', 'Good morning. Today I am going to tell you about water safety.', 'So, yeah, stuff, whatever.', 'Hi. Bye.'], 1, 'A strong opening greets the audience and tells them clearly what the talk is about.'),
                order('xq-ni-ks2-eng-oracy-q2', 'Put the parts of a short talk in the best order.', ['Give your main points clearly', 'Say what your talk is about', 'Sum up your main message'], [1, 0, 2], 'A talk opens by saying what it is about, gives the main points, and ends with a summary.'),
                match('xq-ni-ks2-eng-oracy-q3', 'Match each drama word to its meaning.', ['Role play', 'Freeze frame', 'Hot-seating'], ['The group holds a scene completely still', 'One person answers questions while staying in character', 'You act the part of a character in a scene'], [2, 0, 1], 'Role play means acting a character. A freeze frame is a still picture made by the group. In hot-seating, one person answers questions in character.'),
              ],
              blocks: [key('Plan a talk with a clear opening, main points and ending. In discussion, take turns and disagree politely with reasons. In drama, use role play, freeze frames and hot-seating.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking and listening',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-eng-oracy-c1', 'Why is it important to look towards your audience when you speak?', ['To check the time', 'To keep them involved and help them hear you', 'To hide your notes', 'To finish more quickly'], 1, 'Looking towards your audience helps them feel included and helps your voice reach them.'),
          tf('xq-ni-ks2-eng-oracy-c2', 'In a discussion, it is always polite to disagree by insulting the person.', false, 'Insults attack the person, not the idea. Polite disagreement says what you think and gives a reason.'),
          multi('xq-ni-ks2-eng-oracy-c3', 'Which two are good listening skills?', ['Nodding to show you have heard', 'Interrupting halfway through a sentence', 'Asking a question at the right time', 'Looking out of the window'], [0, 2], 'Nodding and asking a question at the right time show you are listening. Interrupting and looking away do not.'),
          fill('xq-ni-ks2-eng-oracy-c4', 'In drama, making a scene stop still like a photograph is called a [[1]] frame.', [['freeze']], 'A freeze frame is a still image made by holding a scene completely still.'),
        ],
      },
      booster: [
        tf('xq-ni-ks2-eng-oracy-b1', 'A talk should have a clear beginning, middle and end.', true, 'An opening, main points and a summary help the audience follow your talk.'),
        mcq('xq-ni-ks2-eng-oracy-b2', 'What is the best way to disagree politely?', ['You are wrong!', 'That is a silly idea.', 'I see your point, but I think something different.', 'I am not listening.'], 2, 'Politely disagreeing starts by showing respect for the other person, then gives your own idea.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-world-around-us',
    topic: {
      id: 'ni-ks2-wau-place',
      title: 'Interdependence and place',
      strand: 'Interdependence; Place',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How living things depend on each other in ecosystems, how people affect the environment, and how places change over time.',
      objectives: [
        'Explore living things, ecosystems and human impact on the environment.',
        'Investigate places and how they change over time.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks2-wau-place',
          title: 'Living things and the places we share',
          subtitle: 'Ecosystems, habitats and how places change',
          objective: 'Describe how living things depend on each other, how people affect the environment, and how places change over time.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Habitat', meaning: 'The natural home of a plant or animal, where it finds food, water and shelter.' },
            { term: 'Interdependence', meaning: 'When living things depend on each other to survive.' },
            { term: 'Conservation', meaning: 'Protecting nature and using resources carefully.' },
          ],
          flashcards: [
            fc('What is a habitat?', 'The natural home of a plant or animal.'),
            fc('What does a food chain show?', 'How energy passes from one living thing to another when one is eaten by another.'),
          ],
          pages: [
            pg('ni-ks2-wau-place-1', 'teach', 'Living things depend on each other', {
              tutorLine: 'I am Terra. Let us explore how living things share their homes, and how people can change those places.',
              blocks: [
                p('Living things in a place form an **ecosystem**. Plants, animals, insects, soil, water and air all affect each other. **Interdependence** means living things depend on each other to survive.'),
                ul(['Green plants are **producers**. They make their own food using light from the Sun.', 'Animals are **consumers**. They eat plants or other animals.', 'Worms, fungi and bacteria are **decomposers**. They break down dead material and return nutrients to the soil.']),
                p('A **food chain** shows who eats whom. For example: grass → rabbit → fox. The arrows show the direction the energy travels. A **habitat** is the place where a plant or animal lives, finds food and has its young.'),
                key('People are part of ecosystems too. Litter, pollution and cutting down trees can harm living things, but recycling, planting trees and protecting wild spaces help them.', 'Remember'),
                tip('A common mistake is to start a food chain with an animal. Every food chain starts with a producer, such as a plant or alga.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-wau-place-2', 'example', 'Food chains and changing places', {
              blocks: [
                eg('Build a food chain', ['Start with a producer: grass.', 'Find an animal that eats grass: a rabbit.', 'Find an animal that eats rabbits: a fox.', 'Grass → rabbit → fox.'], 'Grass → rabbit → fox'),
                eg('How places change', ['Look at old photographs of your town. What is different?', 'Perhaps a new road crosses an old field, or a factory has closed and become a park.', 'People change places to build homes, shops and roads, or to make room for nature.', 'Places change over time because of people and natural events.'], 'People and natural events change places over time.'),
                tip('Take a walk around your area. Can you spot a new building next to an old one?', 'Try it'),
              ],
            }),
            pg('ni-ks2-wau-place-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about who depends on whom.',
              questions: [
                mcq('xq-ni-ks2-wau-place-p1', 'Why do bees visit flowers?', ['To sleep in the petals', 'To collect nectar and carry pollen from flower to flower', 'To eat the leaves', 'To build nests underground'], 1, 'Bees collect nectar for food. As they move between flowers, pollen sticks to them and is carried to other flowers, helping plants make seeds.'),
                tf('xq-ni-ks2-wau-place-p2', 'Cutting down every tree in a wood has no effect on the animals that live there.', false, 'Trees provide food, shelter and nesting places. Removing them destroys habitats, so many animals have nowhere to live.'),
                fill('xq-ni-ks2-wau-place-p3', 'Worms and fungi that break down dead leaves and return nutrients to the soil are called [[1]].', [['decomposers']], 'Decomposers break down dead plants and animals and release nutrients back into the soil.'),
              ],
            }),
            pg('ni-ks2-wau-place-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-wau-place-q1', 'Which of these is the best way to help protect a rare nesting bird?', ['Take its eggs', 'Protect the area where it nests', 'Cut down the trees around its nest', 'Bring more cats to the area'], 1, 'Protecting the nesting area keeps the eggs and chicks safe from harm.'),
                order('xq-ni-ks2-wau-place-q2', 'Put this food chain in order, starting with the producer.', ['Fox', 'Grass', 'Rabbit'], [1, 2, 0], 'Grass is the producer. The rabbit eats grass, and the fox eats the rabbit.'),
                fill('xq-ni-ks2-wau-place-q3', 'The natural home of an animal or plant is called its [[1]].', [['habitat']], 'A habitat is the place where a living thing lives and finds what it needs.'),
              ],
              blocks: [key('Living things depend on each other. Plants are producers, animals are consumers and decomposers recycle nutrients. People can harm habitats or protect them.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Interdependence and place',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-wau-place-c1', 'A town builds new houses on green fields. What is the most likely effect on local wildlife?', ['More habitats for every animal', 'Less space for some animals to live', 'All animals become stronger', 'Nothing changes at all'], 1, 'Building on green fields removes the habitats that some animals and plants depend on.'),
          tf('xq-ni-ks2-wau-place-c2', 'A place stays exactly the same for hundreds of years.', false, 'Places change all the time as people build, move and use the land, and as natural events such as floods change it too.'),
          match('xq-ni-ks2-wau-place-c3', 'Match each word to its meaning.', ['Habitat', 'Ecosystem', 'Conservation'] , ['Protecting nature and using resources carefully', 'A community of living things interacting with their surroundings', 'The natural home of a plant or animal'], [2, 1, 0], 'A habitat is a living thing’s home. An ecosystem is the whole community of living things and their surroundings. Conservation means protecting nature.'),
          fill('xq-ni-ks2-wau-place-c4', 'Plants make their own food using light energy from the [[1]].', [['sun']], 'Plants use light from the Sun to make their own food.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks2-wau-place-b1', 'Which of these is a producer?', ['A worm', 'A fox', 'Grass', 'A hawk'], 2, 'Grass makes its own food using light from the Sun, so it is a producer.'),
        tf('xq-ni-ks2-wau-place-b2', 'Recycling paper helps reduce the number of trees that are cut down.', true, 'Recycling paper means fewer new trees need to be cut down to make paper.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-world-around-us',
    topic: {
      id: 'ni-ks2-wau-energy',
      title: 'Movement, energy and change',
      strand: 'Movement and energy; Change over time',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How forces make things move, how heating and cooling change materials, and how the Earth and Moon move in space.',
      objectives: [
        'Investigate forces, energy, materials and Earth and space.',
        'Explore how people and places have changed over time.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks2-wau-energy',
          title: 'Forces, energy and a changing world',
          subtitle: 'Forces and motion, states of matter, Earth and space',
          objective: 'Describe forces that make things move, explain changes of state, and describe how the Earth and Moon move in space.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Force', meaning: 'A push or a pull that can change how an object moves or its shape.' },
            { term: 'Gravity', meaning: 'A force that pulls objects towards the Earth.' },
            { term: 'Orbit', meaning: 'The curved path one object takes around another in space.' },
          ],
          flashcards: [
            fc('What is a force?', 'A push or a pull that can change how an object moves or its shape.'),
            fc('What causes day and night?', 'The Earth spinning on its axis.'),
          ],
          pages: [
            pg('ni-ks2-wau-energy-1', 'teach', 'Forces, materials and space', {
              tutorLine: 'I am Terra. Let us look at the forces and changes all around us, from a falling ball to the spinning Earth.',
              blocks: [
                p('A **force** is a push or a pull. Forces can start something moving, slow it down, change its direction or change its shape. **Gravity** is a force that pulls objects towards the Earth.'),
                table(['State', 'What it is like', 'Example'], [
                  ['Solid', 'Keeps its own shape', 'Ice, wood, metal'],
                  ['Liquid', 'Flows and takes the shape of its container', 'Water, milk, oil'],
                  ['Gas', 'Spreads out to fill any container', 'Air, steam, helium'],
                ]),
                ul(['Heating a solid can **melt** it into a liquid, as ice melts to water.', 'Heating a liquid can **evaporate** it into a gas, as water turns to steam.', 'Cooling reverses these changes: a gas condenses and a liquid freezes.']),
                p('In space, the Earth **orbits** the Sun, and the Moon orbits the Earth. The Earth also spins on its own axis. This spin gives us day and night. The Sun looks like it moves across the sky, but it is really the Earth turning.'),
                tip('Friction is a force that slows moving things down. Rough surfaces make more friction, which is why tyres have grip. A common mistake is to say day and night happen because the Sun moves round the Earth.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-wau-energy-2', 'example', 'Forces and changes of state', {
              blocks: [
                eg('Forces at work', ['You push a door to open it: your push is a force.', 'The door slows down because of friction in its hinges.', 'If you push harder, the door moves faster because the force is bigger.', 'Gravity also pulls the door down, but the hinges hold it up.'], 'Pushes and pulls are forces, and friction slows things down.'),
                eg('Heat and change', ['Take an ice cube out of the freezer.', 'It melts into liquid water at room temperature.', 'Leave the water in a warm place and it evaporates into water vapour.', 'If you cool the vapour, it condenses back into liquid water.'], 'Ice melts to water, water evaporates to vapour, and cooling reverses the change.'),
                tip('Forces can act without touching. Gravity pulls a ball down, and a magnet can pull a paper clip across a table.', 'Quick tip'),
              ],
            }),
            pg('ni-ks2-wau-energy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about the force or the change in each question.',
              questions: [
                mcq('xq-ni-ks2-wau-energy-p1', 'Why does a dropped ball fall to the ground?', ['Air pushes it down', 'Gravity pulls it towards the Earth', 'A magnet attracts it', 'The ball is too heavy'], 1, 'Gravity pulls every object towards the Earth, so a dropped ball falls down.'),
                tf('xq-ni-ks2-wau-energy-p2', 'Friction makes it harder for a moving toy car to keep sliding on a carpet.', true, 'Carpet is a rough surface, so it creates a lot of friction, which slows the toy car down.'),
                fill('xq-ni-ks2-wau-energy-p3', 'The three states of matter are solid, liquid and [[1]].', [['gas']], 'Solids, liquids and gases are the three states of matter. Air and steam are gases.'),
              ],
            }),
            pg('ni-ks2-wau-energy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-wau-energy-q1', 'What happens when water is heated until it boils?', ['It freezes into ice', 'It changes from liquid to gas', 'It turns into a solid', 'It disappears completely'] , 1, 'Boiling turns liquid water into water vapour, which is a gas.'),
                match('xq-ni-ks2-wau-energy-q2', 'Match each example to its state of matter.', ['Ice', 'Water', 'Steam'], ['Gas', 'Solid', 'Liquid'], [1, 2, 0], 'Ice is a solid. Water is a liquid. Steam is water as a gas.'),
                fill('xq-ni-ks2-wau-energy-q3', 'The Earth spinning on its axis causes day and [[1]].', [['night']], 'As the Earth spins, each place turns towards the Sun (day) and then away from it (night).'),
              ],
              blocks: [key('Forces are pushes and pulls. Gravity pulls things to Earth and friction slows them down. Heating and cooling change state, and the Earth spins to make day and night.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Movement, energy and change',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-wau-energy-c1', 'How many planets orbit the Sun in our Solar System?', ['Seven', 'Eight', 'Nine', 'Ten'], 1, 'There are eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.'),
          tf('xq-ni-ks2-wau-energy-c2', 'Gravity only acts when two objects are touching.', false, 'Gravity acts at a distance. The Earth pulls the Moon towards it even though they never touch.'),
          order('xq-ni-ks2-wau-energy-c3', 'Order these from smallest to largest.', ['Moon', 'Earth', 'Sun'], [0, 1, 2], 'The Moon is smaller than the Earth, and the Sun is a star much larger than the Earth.'),
          fill('xq-ni-ks2-wau-energy-c4', 'A push or a pull that can change how an object moves is called a [[1]].', [['force']], 'A force is a push or a pull. Forces can change an object’s speed, direction or shape.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks2-wau-energy-b1', 'Which force stops a bicycle from rolling forever on a flat path?', ['Gravity alone', 'Friction and air resistance', 'Magnetism', 'The Sun'], 1, 'Friction between the tyres and the ground, and air resistance, slow the bicycle down.'),
        tf('xq-ni-ks2-wau-energy-b2', 'Day and night are caused by the Sun orbiting the Earth.', false, 'The Earth spins on its axis. The side facing the Sun has day, and the side facing away has night.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-art',
    topic: {
      id: 'ni-ks2-art-making',
      title: 'Creating and responding',
      strand: 'Art and design',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use drawing and painting techniques, describe the elements of art, and talk about artworks using the right words.',
      objectives: [
        'Develop ideas and improve skills in drawing, painting, sculpture and craft.',
        'Respond to artists’ work with appropriate vocabulary.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks2-art-making',
          title: 'Drawing, painting and talking about art',
          subtitle: 'Line, colour, tone, texture and form',
          objective: 'Use drawing and painting techniques, describe the elements of art, and talk about artworks using the right words.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Line', meaning: 'A mark made by a pencil or brush moving across a surface.' },
            { term: 'Tone', meaning: 'How light or dark a colour is.' },
            { term: 'Texture', meaning: 'How a surface looks or feels, such as rough, smooth or bumpy.' },
          ],
          flashcards: [
            fc('Which two primary colours make green?', 'Yellow and blue.'),
            fc('What is a sculpture?', 'A three-dimensional artwork made by shaping materials such as clay, card or wire.'),
          ],
          pages: [
            pg('ni-ks2-art-making-1', 'teach', 'The elements of art', {
              tutorLine: 'I am Pixel. Artists build pictures and sculptures from a few key elements. Let us learn to spot and use them.',
              blocks: [
                p('Artists use the **elements of art** to build pictures and sculptures: line, shape, form, colour, tone, texture and pattern. **Line** is a mark made by a pencil or brush. **Tone** is how light or dark a colour is. **Texture** is how a surface looks or feels.'),
                table(['Technique', 'How to use it'], [
                  ['Drawing', 'Study the object, sketch its outline lightly, then add shading for tone.'],
                  ['Painting', 'Mix colours carefully. Red, yellow and blue are the primary colours.'],
                  ['Sculpture', 'Shape materials such as clay or card to make a 3D form with length, width and height.'],
                  ['Craft', 'Make things by hand from materials such as fabric, clay or paper, for example weaving and printing.'],
                ]),
                ul(['Red and yellow make orange. Blue and yellow make green. Red and blue make purple.', 'Use a sketchbook to try out ideas and improve your skills.', 'When you respond to art, describe what you can see, then say what it makes you think or feel.']),
                key('Artists improve by practising, trying again and looking closely at the world around them.', 'Remember'),
                tip('A common mistake is to press very hard with a pencil from the start. Sketch lightly first, so you can change and improve your lines.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-art-making-2', 'example', 'Drawing and responding', {
              blocks: [
                eg('Draw a shaded apple', ['Look closely at the apple. What is its outline like?', 'Draw a light outline of the apple shape.', 'Look for where the light falls. Add darker shading on the opposite side.', 'Add a small highlight and marks for the texture of the skin.'], 'A drawing with an accurate outline and shading to show tone.'),
                eg('Talk about a painting', ['Describe: "I can see a stormy sea with a small boat."', 'Analyse: "The artist used dark blue and grey, with strong white brushstrokes for the waves."', 'Interpret: "The small boat makes the sea look powerful and frightening."', 'Evaluate: "I think it shows how powerful nature is. It makes me feel amazed."'], 'Describe, analyse, interpret and evaluate.'),
                tip('When you describe an artwork, use art words like line, tone, texture, pattern and form. "It is nice" does not tell us much.', 'Quick tip'),
              ],
            }),
            pg('ni-ks2-art-making-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think like an artist!',
              questions: [
                mcq('xq-ni-ks2-art-making-p1', 'Which two primary colours mix to make green?', ['Red and blue', 'Yellow and blue', 'Red and yellow', 'Black and white'], 1, 'Blue and yellow are primary colours, and together they make green.'),
                tf('xq-ni-ks2-art-making-p2', 'A sculpture is a flat picture on paper.', false, 'A sculpture is three-dimensional: it has length, width and height. A drawing or painting on paper is flat.'),
                fill('xq-ni-ks2-art-making-p3', 'The lightness or darkness of a colour is called its [[1]].', [['tone', 'shade']], 'Tone describes how light or dark a colour is. Shading with a pencil adds darker tones.'),
              ],
            }),
            pg('ni-ks2-art-making-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-art-making-q1', 'How does an artist show that a surface feels rough?', ['With dots, lines and marks that create texture', 'By leaving the paper blank', 'By cutting the paper in half', 'By writing their name in the corner'], 0, 'Dots, lines and other marks are used to create texture, so a surface looks rough or bumpy.'),
                order('xq-ni-ks2-art-making-q2', 'Put the steps for developing a drawing in the best order.', ['Add shading to show light and dark', 'Look closely at the object', 'Draw its outline and main shapes', 'Check and improve your work'], [1, 2, 0, 3], 'Look closely first, then draw the outline and main shapes, add shading, and finally check and improve your drawing.'),
                match('xq-ni-ks2-art-making-q3', 'Match each art word to its meaning.', ['Line', 'Form', 'Craft'], ['Making things by hand from materials such as clay, fabric or card', 'A 3D shape with length, width and height', 'A mark made by a pencil or brush moving across a surface'], [2, 1, 0], 'A line is a mark made by a tool moving across a surface. Form is a 3D shape. Craft means making things by hand.'),
              ],
              blocks: [key('Artists use line, shape, form, colour, tone, texture and pattern. Mix primary colours carefully, shade to show light and dark, and respond to art by describing what you see and what it makes you think.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating and responding',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-art-making-c1', 'Which words best describe texture in art?', ['Loud and quiet', 'Rough and smooth', 'Long and short', 'Hot and cold'], 1, 'Texture describes how a surface feels or looks: rough, smooth, bumpy or soft.'),
          tf('xq-ni-ks2-art-making-c2', 'A sketchbook is only for perfect, finished pictures.', false, 'A sketchbook is for experimenting, planning and improving. Rough sketches and mistakes are part of learning.'),
          fill('xq-ni-ks2-art-making-c3', 'A flat area enclosed by a line, such as a circle or a square, is called a [[1]].', [['shape']], 'A shape is a flat area enclosed by a line, like a circle, square or triangle.'),
          multi('xq-ni-ks2-art-making-c4', 'Which two are good ways to respond to a painting?', ['Say what the colours and shapes make you think or feel', 'Copy the artist’s whole picture and say nothing', 'Describe what you can see in the picture', 'Say only whether it is good or bad, with no reason'], [0, 2], 'Describing what you see and explaining what it makes you think or feel are both strong ways to respond.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks2-art-making-b1', 'Which pair of primary colours makes purple?', ['Red and yellow', 'Blue and yellow', 'Red and blue', 'Green and yellow'], 2, 'Red and blue are primary colours, and together they make purple.'),
        tf('xq-ni-ks2-art-making-b2', 'Clay can be used to make a sculpture.', true, 'Clay is soft and can be shaped and joined, which makes it a good material for sculpture.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-music',
    topic: {
      id: 'ni-ks2-music-making',
      title: 'Performing, composing and listening',
      strand: 'Music',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Sing and play with a steady pulse, compose simple rhythms and melodies, and describe music with musical words.',
      objectives: [
        'Perform and compose simple music using voices and instruments.',
        'Listen to and respond to music of different styles.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks2-music-making',
          title: 'Singing, playing and composing',
          subtitle: 'Pulse, rhythm, pitch and dynamics',
          objective: 'Perform and compose simple music with a steady pulse and clear rhythm, and describe music using musical words.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pulse', meaning: 'The steady beat in music, like a heartbeat.' },
            { term: 'Pitch', meaning: 'How high or low a sound is.' },
            { term: 'Rhythm', meaning: 'The pattern of long and short sounds in music.' },
          ],
          flashcards: [
            fc('What is pitch?', 'How high or low a sound is.'),
            fc('What does dynamics mean in music?', 'How loud or quiet the music is.'),
          ],
          pages: [
            pg('ni-ks2-music-making-1', 'teach', 'The building blocks of music', {
              tutorLine: 'I am Melody. Music is built from a few simple ideas: a steady pulse, rhythm, pitch and dynamics. Let us try them.',
              blocks: [
                p('Music has a **pulse**: a steady beat that you can clap along to. On top of the pulse comes **rhythm**, a pattern of long and short sounds. **Pitch** tells you how high or low a sound is.'),
                table(['Word', 'Meaning'], [
                  ['Pulse', 'The steady beat in the music'],
                  ['Rhythm', 'The pattern of long and short sounds'],
                  ['Pitch', 'How high or low a sound is'],
                  ['Dynamics', 'How loud or quiet the music is'],
                  ['Tempo', 'How fast or slow the music is'],
                ]),
                ul(['To perform well: keep to the pulse, listen to the other performers, and sing or play with your best sound.', 'To compose: choose a pulse and a rhythm, then add notes of different pitch. You can repeat a pattern to make it easy to remember.', '**Improvisation** means making up music as you go along.']),
                key('Different instruments have different **timbres** (sound qualities). A triangle sounds bright and high, while a bass drum sounds deep and low.', 'Remember'),
                tip('A common mistake is to clap a rhythm faster and faster. Keep the pulse steady, and fit the long and short sounds around it.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-music-making-2', 'example', 'Keeping the pulse and describing music', {
              blocks: [
                eg('Clap a steady pulse with a rhythm on top', ['Count 1, 2, 3, 4 and clap on every count. That is the pulse.', 'Now clap two quick claps between count 1 and count 2.', 'Keep counting steadily and repeat the pattern: one and two, three, four.', 'The quick claps are the rhythm, and the count is the pulse.'], 'A steady pulse with a long-short rhythm inside it'),
                eg('Describe a piece of music', ['Listen to a song and ask: how fast or slow is it? That is the tempo.', 'Is it loud or quiet? That is the dynamics.', 'Which instruments can you hear? A drum sounds different from a violin.', 'Put your ideas together: "A slow, quiet piece played on a piano."'], 'Slow tempo, soft dynamics, piano timbre'),
                tip('When you listen to music, pick one thing to notice at a time: first the pulse, then the dynamics, then the instruments.', 'Quick tip'),
              ],
            }),
            pg('ni-ks2-music-making-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about the musical words as you go.',
              questions: [
                mcq('xq-ni-ks2-music-making-p1', 'What is the steady beat in music called?', ['Pitch', 'Pulse', 'Dynamics', 'Tempo'], 1, 'The pulse is the steady beat you can clap along to.'),
                tf('xq-ni-ks2-music-making-p2', 'Pitch tells you how loud or quiet the music is.', false, 'Pitch is how high or low a sound is. Dynamics tells you how loud or quiet the music is.'),
                fill('xq-ni-ks2-music-making-p3', 'The pattern of long and short sounds in music is called its [[1]].', [['rhythm']], 'Rhythm is the pattern of long and short sounds that fit around the pulse.'),
              ],
            }),
            pg('ni-ks2-music-making-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-music-making-q1', 'A piece of music played very softly is using which element?', ['Loud dynamics', 'Soft dynamics', 'High pitch', 'Fast tempo'], 1, 'Dynamics describes how loud or quiet music is, so very softly means soft dynamics.'),
                match('xq-ni-ks2-music-making-q2', 'Match each word to its meaning.', ['Tempo', 'Pitch', 'Dynamics'], ['How high or low a sound is', 'How loud or quiet the music is', 'How fast or slow the music is'], [2, 0, 1], 'Tempo is the speed, pitch is how high or low a sound is, and dynamics is the loudness.'),
                fill('xq-ni-ks2-music-making-q3', 'Making up music as you go along, without planning it first, is called [[1]].', [['improvisation', 'improvising', 'improvise']], 'Improvisation means creating music in the moment as you perform.'),
              ],
              blocks: [key('Keep a steady pulse, build rhythms from long and short sounds, and use pitch, dynamics, tempo and timbre words to describe what you hear.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing, composing and listening',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-music-making-c1', 'Which instrument would make a high, bright sound?', ['A bass drum', 'A triangle', 'A tuba', 'A bass guitar'], 1, 'A triangle is a small metal percussion instrument that makes a high, ringing, bright sound.'),
          tf('xq-ni-ks2-music-making-c2', 'A choir singing together should listen to each other to stay in time and in tune.', true, 'Listening to each other helps singers keep the same pulse and blend their voices.'),
          order('xq-ni-ks2-music-making-c3', 'Put these steps for composing a short rhythm in the best order.', ['Practise it several times', 'Keep a steady pulse', 'Clap a pattern of long and short sounds'], [1, 2, 0], 'Start with a steady pulse, add a pattern of long and short sounds, then practise it until it is secure.'),
          multi('xq-ni-ks2-music-making-c4', 'Which two are important when performing in a group?', ['Listening to the others around you', 'Playing as loudly as possible so nobody else is heard', 'Keeping to the steady pulse', 'Starting and stopping whenever you feel like it'], [0, 2], 'Group performance works when everyone listens and keeps to the same steady pulse.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks2-music-making-b1', 'Which word describes how high or low a note is?', ['Rhythm', 'Tempo', 'Pitch', 'Pulse'], 2, 'Pitch is how high or low a note sounds.'),
        tf('xq-ni-ks2-music-making-b2', 'Dynamics means how fast the music is played.', false, 'Dynamics is about loudness. How fast the music is played is called tempo.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-pe',
    topic: {
      id: 'ni-ks2-pe-move',
      title: 'Movement and physical activity',
      strand: 'Physical development',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Build balance, agility and coordination in games, athletics, dance and gymnastics, and learn simple tactics and fair play.',
      objectives: ['Develop skills and tactics in games, athletics, dance and gymnastics.'],
      lessons: [
        {
          id: 'xl-ni-ks2-pe-move',
          title: 'Movement skills for games, athletics, dance and gymnastics',
          subtitle: 'Balance, agility, coordination and tactics',
          objective: 'Use balance, agility and coordination in games, athletics, dance and gymnastics, and explain simple tactics.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Balance', meaning: 'Keeping your body steady without falling.' },
            { term: 'Agility', meaning: 'Changing direction quickly and with control.' },
            { term: 'Coordination', meaning: 'Moving different parts of your body together smoothly.' },
          ],
          flashcards: [
            fc('What is agility?', 'The ability to change direction quickly and with control.'),
            fc('Why should you warm up before exercise?', 'To prepare your muscles and joints and lower the risk of injury.'),
          ],
          pages: [
            pg('ni-ks2-pe-move-1', 'teach', 'Moving well in every activity', {
              tutorLine: 'I am Dash. Balance, agility and coordination help you in every sport and activity. Let us see how.',
              blocks: [
                p('Physical activity builds **balance**, **agility** and **coordination**. **Balance** is keeping your body steady without falling. **Agility** is changing direction quickly and with control. **Coordination** is moving different parts of your body together smoothly.'),
                ul(['Games: find space, pass accurately and move to support your team.', 'Athletics: run tall, jump with a strong take-off and throw with a safe technique.', 'Dance: move in time with the music, using different levels and directions.', 'Gymnastics: hold balances, roll safely and link moves into a smooth sequence.']),
                table(['Skill', 'How to improve it'], [
                  ['Balance', 'Hold a still position with a strong core and look at a fixed point'],
                  ['Agility', 'Practise dodging and side-stepping in tag games'],
                  ['Coordination', 'Practise throwing and catching with a partner at different distances'],
                ]),
                key('Tactics are decisions that help your team. In invasion games, finding space, keeping possession and marking an opponent are key tactics.', 'Remember'),
                tip('A common mistake is to start hard exercise without a warm-up. A warm-up raises your heart rate and prepares your muscles and joints, which lowers the risk of injury.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-pe-move-2', 'example', 'Agility and teamwork in action', {
              blocks: [
                eg('Dodge past a defender', ['Watch the defender and see which way they are leaning.', 'Push off your outside foot and side-step quickly to the open side.', 'Change direction with control, keeping your head up.', 'Accelerate into the space and look for a pass.'], 'Use a quick side-step, then run into the open space.'),
                eg('Improve a relay changeover', ['The incoming runner calls "hand" as they approach.', 'The outgoing runner starts moving and holds one hand back.', 'The baton is passed smoothly inside the changeover zone.', 'The outgoing runner accelerates away.'], 'Pass the baton smoothly without stepping outside the changeover zone.'),
                tip('Fair play matters in every activity: follow the rules, respect the referee and shake hands after the game.', 'Fair play'),
              ],
            }),
            pg('ni-ks2-pe-move-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about the skills you use in each activity.',
              questions: [
                mcq('xq-ni-ks2-pe-move-p1', 'Which skill helps you dodge past a defender in a tag game?', ['Agility', 'Agility only happens in water', 'Stretching only', 'Standing still'], 0, 'Agility is the ability to change direction quickly and with control, which is exactly what dodging needs.'),
                tf('xq-ni-ks2-pe-move-p2', 'A warm-up helps prepare your muscles and lowers the risk of injury.', true, 'A warm-up raises your heart rate and loosens your muscles and joints, which helps prevent injury.'),
                fill('xq-ni-ks2-pe-move-p3', 'Keeping your body steady without falling is called [[1]].', [['balance', 'balancing']], 'Balance is the skill of keeping your body steady, whether still or moving.'),
              ],
            }),
            pg('ni-ks2-pe-move-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-pe-move-q1', 'In a team game, what does it mean to "find space"?', ['Move to an open area away from defenders', 'Stand behind a defender', 'Run out of the playing area', 'Stop and watch the game'], 0, 'Finding space means moving into an open area where a team-mate can pass to you.'),
                match('xq-ni-ks2-pe-move-q2', 'Match each skill to its meaning.', ['Agility', 'Coordination', 'Balance'], ['Moving body parts together smoothly and with control', 'Holding your body steady without falling', 'Changing direction quickly and with control'], [2, 0, 1], 'Agility is quick controlled changes of direction. Coordination is smooth movement of body parts together. Balance is keeping steady.'),
                fill('xq-ni-ks2-pe-move-q3', 'Catching a ball well needs good hand and [[1]] coordination.', [['eye']], 'Hand-eye coordination is the skill of moving your hands in response to what your eyes see.'),
              ],
              blocks: [key('Balance, agility and coordination improve with practice. In games, find space, keep possession and mark opponents. Always warm up and play fairly.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Movement and physical activity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-pe-move-c1', 'In a relay race, what is the changeover zone used for?', ['Resting between laps', 'Handing over the baton without stepping outside the marked area', 'Talking to the coach', 'Tying shoelaces'], 1, 'The baton must be passed inside the marked changeover zone, or the team is disqualified.'),
          tf('xq-ni-ks2-pe-move-c2', 'In gymnastics, a jump should land with soft knees and good control.', true, 'Bending your knees as you land absorbs the force and helps you stay balanced and safe.'),
          order('xq-ni-ks2-pe-move-c3', 'Put the parts of a safe PE lesson in the best order.', ['Cool down and stretch', 'Warm up', 'Main activity'], [1, 2, 0], 'A lesson starts with a warm-up, then the main activity, and ends with a cool-down.'),
          multi('xq-ni-ks2-pe-move-c4', 'Which two actions show fair play?', ['Shaking hands after the game', 'Arguing with the referee', 'Following the rules of the game', 'Cheating when the referee is not looking'], [0, 2], 'Fair play means respecting others and playing by the rules.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks2-pe-move-b1', 'Which activity mainly builds rhythm and moves in time with music?', ['Dance', 'Chess', 'Reading', 'Arithmetic'], 0, 'Dance uses movement in time with music, so it builds rhythm and coordination.'),
        tf('xq-ni-ks2-pe-move-b2', 'Children should be physically active for some time every day to stay healthy.', true, 'Daily physical activity helps your heart, muscles and bones stay healthy.'),
      ],
    },
  },
  {
    courseId: 'ni-ks2-re',
    topic: {
      id: 'ni-ks2-re-beliefs',
      title: 'Beliefs, practices and values',
      strand: 'Religious education',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore beliefs, stories and practices of the main religions, and how shared values such as kindness and respect guide people.',
      objectives: [
        'Explore beliefs, stories and practices from the main religions.',
        'Explore values, morality and respect for others.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks2-re-beliefs',
          title: 'Beliefs, practices and treating others well',
          subtitle: 'Learning about religions with respect',
          objective: 'Describe beliefs, stories and practices from the main religions, and explain how values guide people to show respect.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Belief', meaning: 'Something that a person trusts is true.' },
            { term: 'Practice', meaning: 'Something believers do because of their faith, such as praying or celebrating a festival.' },
            { term: 'Respect', meaning: 'Treating every person fairly and politely, even when you think differently.' },
          ],
          flashcards: [
            fc('What is a belief?', 'Something that a person trusts is true.'),
            fc('What is the Golden Rule?', 'Treat others as you would like to be treated.'),
          ],
          pages: [
            pg('ni-ks2-re-beliefs-1', 'teach', 'Beliefs, practices and values', {
              tutorLine: 'I am Sage. People follow many religions, and learning about them helps us understand each other.',
              blocks: [
                p('A **belief** is something a person trusts is true. A **practice** is something believers do because of their faith, such as praying, celebrating a festival or helping others. People in Northern Ireland and around the world follow many religions, including Christianity, Islam, Judaism, Hinduism and Sikhism.'),
                table(['Religion', 'Place of worship', 'Festival example'], [
                  ['Christianity', 'Church', 'Christmas'],
                  ['Islam', 'Mosque', 'Eid'],
                  ['Judaism', 'Synagogue', 'Hanukkah'],
                  ['Hinduism', 'Mandir', 'Diwali'],
                  ['Sikhism', 'Gurdwara', 'Vaisakhi'],
                ]),
                ul(['**Stories** in sacred books teach lessons about how to live. Christians learn from Jesus’s parable of the Good Samaritan, which teaches people to help anyone in need.', '**Values** are the ideas that guide how people behave. Many religions teach honesty, kindness, forgiveness and charity.', 'Many faiths teach a version of the **Golden Rule**: treat others as you would like to be treated.']),
                key('Religions share many values, but their beliefs and practices differ. Learning about them helps us understand and respect one another.', 'Remember'),
                tip('A common mistake is to think everyone in a religion does things in exactly the same way. Practices vary between communities and individuals.', 'Common mistake'),
              ],
            }),
            pg('ni-ks2-re-beliefs-2', 'example', 'Stories and respect in action', {
              blocks: [
                eg('A story that teaches a value', ['In the parable of the Good Samaritan, a man is hurt at the roadside.', 'Two people pass by without helping him.', 'A Samaritan stops, bandages the man’s wounds, takes him to an inn and pays for his care.', 'The story teaches people to show compassion and help anyone in need, even someone from a different group.'], 'It teaches people to help anyone in need.'),
                eg('Showing respect', ['A classmate celebrates a festival you do not know much about.', 'Ask politely what the festival means and listen to their answer.', 'Do not laugh or judge what you do not understand.', 'Wish them well, for example by saying "Happy Diwali".'], 'Learn about it, listen respectfully and treat it with interest.'),
                tip('Respect does not mean agreeing with everything. It means treating every person fairly and politely, including people whose beliefs differ from yours.', 'Quick tip'),
              ],
            }),
            pg('ni-ks2-re-beliefs-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Remember to describe beliefs fairly.',
              questions: [
                mcq('xq-ni-ks2-re-beliefs-p1', 'What is a belief?', ['A game played at festivals', 'Something a person trusts is true', 'A type of building', 'A kind of food'], 1, 'A belief is something that a person trusts or accepts as true.'),
                tf('xq-ni-ks2-re-beliefs-p2', 'Learning about other people’s religions can help us understand and respect them.', true, 'Learning about a religion helps us understand why people do things, and that helps us treat them with respect.'),
                fill('xq-ni-ks2-re-beliefs-p3', 'The place of worship for Muslims is called a [[1]].', [['mosque']], 'Muslims worship at a mosque.'),
              ],
            }),
            pg('ni-ks2-re-beliefs-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks2-re-beliefs-q1', 'Christians celebrate the birth of Jesus at which festival?', ['Diwali', 'Eid', 'Christmas', 'Vaisakhi'], 2, 'Christmas is the Christian festival that celebrates the birth of Jesus.'),
                match('xq-ni-ks2-re-beliefs-q2', 'Match each festival to the religion it belongs to.', ['Eid', 'Diwali', 'Hanukkah'], ['Hinduism', 'Islam', 'Judaism'], [1, 0, 2], 'Eid is celebrated by Muslims, Diwali by Hindus and Hanukkah by Jews.'),
                fill('xq-ni-ks2-re-beliefs-q3', 'In many religions, giving help or money to people in need is called [[1]].', [['charity', 'almsgiving']], 'Charity is the practice of giving help or money to people in need.'),
              ],
              blocks: [key('Religions have beliefs, sacred stories, practices, places of worship and festivals. Many share values such as kindness, charity and the Golden Rule. Respect means listening to others and treating everyone fairly.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Beliefs, practices and values',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks2-re-beliefs-c1', 'Which statement shows respect for people of different beliefs?', ['Everyone must believe what I believe.', 'I listen to others and ask questions politely.', 'I make fun of other people’s customs.', 'I refuse to learn about other religions.'], 1, 'Listening and asking questions politely shows respect for people, even when their beliefs are different from yours.'),
          tf('xq-ni-ks2-re-beliefs-c2', 'The Good Samaritan is a parable told by Jesus about helping someone in need.', true, 'In the parable, a Samaritan helps a hurt traveller when others pass by, so it teaches people to help anyone in need.'),
          match('xq-ni-ks2-re-beliefs-c3', 'Match each place of worship to its religion.', ['Church', 'Synagogue', 'Gurdwara'], ['Sikhism', 'Christianity', 'Judaism'], [1, 2, 0], 'Christians worship in a church, Jews in a synagogue and Sikhs in a gurdwara.'),
          fill('xq-ni-ks2-re-beliefs-c4', 'The rule "treat others as you would like to be treated" is often called the [[1]] Rule.', [['golden']], 'Many religions teach a version of the Golden Rule: treat others as you would like to be treated.'),
        ],
      },
      booster: [
        tf('xq-ni-ks2-re-beliefs-b1', 'People who follow the same religion always do everything in exactly the same way.', false, 'Practices vary between communities and individuals, even within the same religion.'),
        mcq('xq-ni-ks2-re-beliefs-b2', 'Which value teaches people to care for others and share what they have?', ['Greed', 'Generosity', 'Jealousy', 'Laziness'], 1, 'Generosity means being willing to give and share with others.'),
      ],
    },
  },
  {
    courseId: 'ni-post16-maths',
    topic: {
      id: 'nia-level-pure',
      title: 'Pure mathematics',
      strand: 'Pure',
      yearHint: 'Years 13–14',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use quadratics and the discriminant, arithmetic and geometric sequences, coordinate geometry, and basic differentiation and integration.',
      objectives: [
        'Use algebra, functions, coordinate geometry and sequences.',
        'Apply differentiation and integration.',
      ],
      lessons: [
        {
          id: 'xl-nia-level-pure',
          title: 'Pure mathematics toolkit',
          subtitle: 'Quadratics, sequences, coordinate geometry and calculus',
          objective: 'Use the discriminant and quadratic formula, sequences, straight-line geometry, and basic differentiation and integration.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Discriminant', meaning: 'The value b² − 4ac for a quadratic ax² + bx + c; it tells you how many real roots there are.' },
            { term: 'Derivative', meaning: 'The gradient function dy/dx of a curve, which gives the gradient at any point.' },
            { term: 'Integral', meaning: 'The result of integrating, which reverses differentiation; a definite integral gives an area.' },
          ],
          flashcards: [
            fc('What does the discriminant tell you?', 'How many real roots a quadratic has: positive gives two distinct real roots, zero gives one repeated root, negative gives no real roots.'),
            fc('What is the derivative of xⁿ?', 'n x^(n − 1).'),
          ],
          pages: [
            pg('nia-level-pure-1', 'teach', 'Algebra, sequences and calculus', {
              tutorLine: 'I am Felix. Let us bring together the main pure maths tools: quadratics, sequences, lines, derivatives and integrals.',
              blocks: [
                p('**Quadratics** can be solved by factorising, completing the square or the quadratic formula x = (−b ± √(b² − 4ac)) ÷ 2a. The **discriminant** b² − 4ac tells you how many real roots there are: positive means two distinct real roots, zero means one repeated root, and negative means no real roots.'),
                table(['Sequence', 'nth term', 'Sum of first n terms'], [
                  ['Arithmetic', 'a + (n − 1)d', 'n/2 × (2a + (n − 1)d)'],
                  ['Geometric', 'a r^(n − 1)', 'a(1 − r^n) ÷ (1 − r), for r ≠ 1'],
                ]),
                p('In coordinate geometry, the gradient of a line through two points is (y₂ − y₁) ÷ (x₂ − x₁). Parallel lines have equal gradients, and the product of the gradients of perpendicular lines is −1. The midpoint of two points is found by averaging their x-coordinates and their y-coordinates.'),
                p('**Differentiation** finds the gradient of a curve. For y = xⁿ, dy/dx = n x^(n − 1). At a stationary point dy/dx = 0, and the second derivative tells you whether it is a maximum or a minimum. **Integration** reverses differentiation: ∫xⁿ dx = x^(n + 1) ÷ (n + 1) + c for n ≠ −1, and a definite integral gives the area between the curve and the x-axis.'),
                key('Indefinite integrals always need the constant of integration, + c.', 'Remember'),
              ],
            }),
            pg('nia-level-pure-2', 'example', 'Solving and differentiating', {
              blocks: [
                eg('Solve a quadratic', ['Solve 2x² − 5x − 3 = 0.', 'Here a = 2, b = −5 and c = −3. Discriminant = (−5)² − 4 × 2 × (−3) = 25 + 24 = 49.', 'Since 49 > 0, there are two real roots.', 'x = (5 ± √49) ÷ 4 = (5 ± 7) ÷ 4, so x = 3 or x = −1/2.'], 'x = 3 or x = −1/2'),
                eg('Find and classify a stationary point', ['Find the stationary point of y = x² − 4x + 1.', 'Differentiate: dy/dx = 2x − 4.', 'Set dy/dx = 0: 2x − 4 = 0, so x = 2.', 'The y-value is 2² − 8 + 1 = −3. The second derivative is 2, which is positive, so (2, −3) is a minimum.'], 'A minimum at (2, −3)'),
                tip('Check your roots by substituting them back into the original equation. Small arithmetic slips are the most common lost marks.', 'Quick tip'),
              ],
            }),
            pg('nia-level-pure-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Show each step clearly.',
              questions: [
                mcq('xq-nia-level-pure-p1', 'What is the discriminant of 2x² + 3x − 2?', ['25', '7', '−7', '9'], 0, 'b² − 4ac = 3² − 4 × 2 × (−2) = 9 + 16 = 25.'),
                tf('xq-nia-level-pure-p2', 'A geometric sequence has a constant difference between successive terms.', false, 'An arithmetic sequence has a constant difference. A geometric sequence has a constant ratio between successive terms.'),
                fill('xq-nia-level-pure-p3', 'If y = x⁴, then dy/dx = [[1]]x³.', [['4']], 'Differentiate xⁿ by multiplying by the power and reducing the power by 1: 4x³.'),
              ],
            }),
            pg('nia-level-pure-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-nia-level-pure-q1', 'What is the 5th term of the arithmetic sequence 3, 7, 11, ...?', ['17', '19', '21', '23'], 1, 'The first term a = 3 and the common difference d = 4. The 5th term is a + 4d = 3 + 16 = 19.'),
                match('xq-nia-level-pure-q2', 'Match each expression to its derivative.', ['x³', '5x²', '2x + 7'], ['2', '3x²', '10x'], [1, 2, 0], 'x³ differentiates to 3x², 5x² differentiates to 10x, and 2x + 7 differentiates to 2.'),
                fill('xq-nia-level-pure-q3', 'The gradient of the line perpendicular to y = 2x + 1 is [[1]].', [['-1/2', '−1/2', '-0.5', '−0.5']], 'Perpendicular gradients multiply to −1. The gradient of y = 2x + 1 is 2, so the perpendicular gradient is −1/2.'),
              ],
              blocks: [key('Use b² − 4ac to count real roots, know the sequence formulas, remember that perpendicular gradients multiply to −1, and differentiate or integrate using the power rule.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Pure mathematics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-nia-level-pure-c1', 'What is ∫ 6x² dx (without the constant)?', ['12x', '2x³', '3x³', '6x³'], 1, 'Raise the power to 3 and divide by 3: 6x³ ÷ 3 = 2x³.'),
          tf('xq-nia-level-pure-c2', 'A quadratic with a negative discriminant has two distinct real roots.', false, 'A negative discriminant gives no real roots, because the square root of a negative number is not real.'),
          num('xq-nia-level-pure-c3', 'Find the 10th term of the arithmetic sequence with first term 5 and common difference 3.', 32, 'The nth term is a + (n − 1)d = 5 + 9 × 3 = 5 + 27 = 32.'),
          fill('xq-nia-level-pure-c4', 'The midpoint of the points (2, 4) and (8, 10) is ([[1]], 7).', [['5']], 'The x-coordinate of the midpoint is (2 + 8) ÷ 2 = 5, and the y-coordinate is (4 + 10) ÷ 2 = 7.'),
        ],
      },
      booster: [
        mcq('xq-nia-level-pure-b1', 'For y = x² − 6x, at which value of x is dy/dx = 0?', ['2', '3', '6', '−3'], 1, 'dy/dx = 2x − 6. Setting it to zero gives 2x = 6, so x = 3.'),
        tf('xq-nia-level-pure-b2', 'Parallel lines have equal gradients.', true, 'Parallel lines never meet and rise at the same rate, so their gradients are equal.'),
      ],
    },
  },
  {
    courseId: 'ni-post16-maths',
    topic: {
      id: 'nia-level-stats',
      title: 'Statistics',
      strand: 'Statistics',
      yearHint: 'Years 13–14',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Choose sampling methods, summarise data, measure correlation, and use the binomial distribution to model probabilities.',
      objectives: ['Use statistical sampling, data analysis and probability distributions.'],
      lessons: [
        {
          id: 'xl-nia-level-stats',
          title: 'Sampling, data and probability models',
          subtitle: 'Sampling methods, summary statistics, correlation and the binomial distribution',
          objective: 'Choose a sampling method, calculate summary statistics and correlation, and use the binomial distribution B(n, p).',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Population', meaning: 'The whole group that a study wants to find out about.' },
            { term: 'Correlation', meaning: 'A measure of how closely two variables follow a straight-line pattern.' },
            { term: 'Binomial distribution', meaning: 'A probability model B(n, p) for the number of successes in n independent trials, each with probability p of success.' },
          ],
          flashcards: [
            fc('What are the mean and variance of B(n, p)?', 'Mean = np, variance = np(1 − p).'),
            fc('What does a correlation coefficient of r = −0.9 mean?', 'A strong negative linear correlation between the two variables.'),
          ],
          pages: [
            pg('nia-level-stats-1', 'teach', 'Sampling, data and probability', {
              tutorLine: 'I am Felix. Let us look at how statisticians choose a sample, summarise data and model chance with the binomial distribution.',
              blocks: [
                p('**Statistics** starts with a **population** (the whole group you want to know about). A **sample** is a smaller group chosen to represent it, because measuring the whole population is often impossible.'),
                table(['Sampling method', 'How it works'], [
                  ['Simple random', 'Every member has an equal chance, for example names drawn by computer'],
                  ['Systematic', 'Choose every nth member from an ordered list'],
                  ['Stratified', 'Split the population into groups, then sample each group in proportion'],
                  ['Opportunity', 'Choose whoever is available at the time; quick, but often biased'],
                ]),
                p('To summarise data, use an average (mean, median or mode) and a measure of spread. The **mean** is Σx ÷ n. The **median** is the middle value when the data are in order, and is little affected by outliers. The **interquartile range** (IQR = upper quartile − lower quartile) measures the spread of the middle 50% of the data.'),
                p('**Correlation** describes how closely two variables follow a straight-line pattern. The product moment correlation coefficient r lies between −1 and 1: r close to 1 is strong positive correlation, r close to −1 is strong negative correlation, and r close to 0 means little or no linear correlation. Correlation does not prove causation.'),
                key('A binomial distribution B(n, p) models the number of successes in n independent trials, each with the same probability p of success. Its mean is np and its variance is np(1 − p).', 'Binomial distribution'),
              ],
            }),
            pg('nia-level-stats-2', 'example', 'Stratified sampling and binomial probability', {
              blocks: [
                eg('Take a stratified sample', ['A college has 300 Year 12, 200 Year 13 and 100 Year 14 students: 600 in total.', 'The sample size is 60. Since 60 ÷ 600 = 0.1, take 10% of each group.', 'Year 12: 10% of 300 = 30. Year 13: 10% of 200 = 20. Year 14: 10% of 100 = 10.', 'Check: 30 + 20 + 10 = 60.'], '30 Year 12, 20 Year 13 and 10 Year 14 students'),
                eg('Use the binomial distribution', ['A spinner lands on red with probability 0.3. It is spun 5 times. Find the probability of exactly 2 reds.', 'Model it as X ~ B(5, 0.3), with P(X = r) = C(5, r) × 0.3^r × 0.7^(5 − r).', 'For r = 2: C(5, 2) = 10, 0.3² = 0.09 and 0.7³ = 0.343.', 'P(X = 2) = 10 × 0.09 × 0.343 = 0.3087.'], '0.3087'),
                tip('Check the conditions for a binomial model: a fixed number of trials, two outcomes (success or failure), a constant probability, and independent trials.', 'Quick tip'),
              ],
            }),
            pg('nia-level-stats-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Read each question carefully before you calculate.',
              questions: [
                mcq('xq-nia-level-stats-p1', 'A researcher chooses every 10th name on an alphabetical list. Which sampling method is this?', ['Simple random', 'Systematic', 'Opportunity', 'Stratified'], 1, 'Choosing every nth member from an ordered list is systematic sampling.'),
                tf('xq-nia-level-stats-p2', 'The median is more affected by extreme outliers than the mean is.', false, 'The mean uses every value, so extreme outliers can pull it a long way. The median depends only on the middle position, so it is resistant to outliers.'),
                fill('xq-nia-level-stats-p3', 'For a binomial distribution B(n, p), the variance is np(1 − [[1]]).', [['p']], 'The variance of B(n, p) is np(1 − p), where p is the probability of success.'),
              ],
            }),
            pg('nia-level-stats-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-nia-level-stats-q1', 'The product moment correlation coefficient is r = −0.95. What does this show?', ['A weak negative correlation', 'A strong negative correlation', 'A strong positive correlation', 'No correlation'], 1, 'A value close to −1 shows a strong negative linear correlation.'),
                match('xq-nia-level-stats-q2', 'Match each measure to what it describes.', ['Standard deviation', 'Median', 'Interquartile range'], ['The spread of the middle 50% of the data', 'A typical measure of spread around the mean', 'The middle value when the data are in order'], [1, 2, 0], 'Standard deviation measures spread around the mean. The median is the middle value. The interquartile range is the spread of the middle 50%.'),
                fill('xq-nia-level-stats-q3', 'A binomial distribution requires a fixed number of independent [[1]].', [['trials', 'trial']], 'A binomial model counts successes in a fixed number n of independent trials.'),
              ],
              blocks: [key('Choose a sampling method that avoids bias. Summarise data with averages and spread, remember that correlation is not causation, and use B(n, p) with mean np and variance np(1 − p).', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Statistics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-nia-level-stats-c1', 'A fair coin is flipped 10 times. Using B(10, 0.5), what is P(X = 0)?', ['0', '1/1024', '10/1024', '0.5'], 1, 'P(X = 0) = C(10, 0) × 0.5^0 × 0.5^10 = 1 × 1 × (1/2)^10 = 1/1024.'),
          tf('xq-nia-level-stats-c2', 'A correlation of r = 0.9 proves that one variable causes the other.', false, 'A strong correlation shows a relationship, not a cause. A third variable could explain both, or the relationship could be coincidence.'),
          num('xq-nia-level-stats-c3', 'Five values are 4, 8, 10, 12 and 16. Find their mean.', 10, 'The sum is 4 + 8 + 10 + 12 + 16 = 50, and 50 ÷ 5 = 10.'),
          fill('xq-nia-level-stats-c4', 'Values that lie far from the rest of a data set are called [[1]].', [['outliers', 'outlier']], 'Outliers are unusually high or low values. A common rule flags values above UQ + 1.5 × IQR or below LQ − 1.5 × IQR, where IQR is the interquartile range.'),
        ],
      },
      booster: [
        mcq('xq-nia-level-stats-b1', 'For B(20, 0.4), what is the mean?', ['8', '12', '0.4', '20'], 0, 'The mean of B(n, p) is np = 20 × 0.4 = 8.'),
        tf('xq-nia-level-stats-b2', 'A larger random sample usually gives more reliable estimates of a population than a small one.', true, 'A larger sample is less affected by chance variation, so its results are usually closer to the true population values.'),
      ],
    },
  },
  {
    courseId: 'ni-post16-maths',
    topic: {
      id: 'nia-level-mechanics',
      title: 'Mechanics',
      strand: 'Mechanics',
      yearHint: 'Years 13–14',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use constant-acceleration equations, projectile motion and Newton’s laws to solve problems about forces and connected particles.',
      objectives: ['Use kinematics, forces and Newton’s laws.'],
      lessons: [
        {
          id: 'xl-nia-level-mechanics',
          title: 'Kinematics, forces and Newton’s laws',
          subtitle: 'Constant acceleration, projectiles, Newton’s laws and connected particles',
          objective: 'Use constant-acceleration equations, solve projectile problems and apply Newton’s laws to forces and motion.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Velocity', meaning: 'Speed in a given direction; it is a vector.' },
            { term: 'Acceleration', meaning: 'The rate of change of velocity, measured in metres per second squared (m/s²).' },
            { term: 'Resultant force', meaning: 'The single force that has the same effect as all the forces acting on a particle combined.' },
          ],
          flashcards: [
            fc('What does the gradient of a velocity–time graph show?', 'The acceleration.'),
            fc('What does the area under a velocity–time graph show?', 'The displacement.'),
          ],
          pages: [
            pg('nia-level-mechanics-1', 'teach', 'Motion, forces and Newton’s laws', {
              tutorLine: 'I am Felix. Mechanics links forces to motion. Let us start with constant acceleration, then apply Newton’s laws.',
              blocks: [
                p('For motion with constant acceleration, use the SUVAT equations: v = u + at, s = ut + ½at², v² = u² + 2as and s = ((u + v) ÷ 2)t. Here u is the initial velocity, v the final velocity, a the acceleration, t the time and s the displacement.'),
                ul(['Choose a positive direction first. If upwards is positive, gravity gives a = −g, where g is about 9.8 m/s².', 'On a velocity–time graph, the gradient is the acceleration and the area under the line is the displacement.', 'For a projectile with no air resistance, the horizontal velocity stays constant while the vertical motion accelerates downwards at g.']),
                table(['Situation', 'Forces to consider'], [
                  ['Smooth horizontal surface', 'Weight mg down and normal reaction R up, with R = mg'],
                  ['Smooth slope at angle θ', 'Weight has components mg sin θ down the slope and mg cos θ perpendicular to the slope'],
                  ['Particle sliding with friction', 'Friction opposes motion and has a maximum value μR, where μ is the coefficient of friction'],
                ]),
                p('**Newton’s second law:** the resultant force on a particle equals mass × acceleration, F = ma, in the direction of the acceleration. For connected particles, such as two masses joined by a light string over a smooth pulley, apply F = ma to the whole system to find the acceleration, then to one particle on its own to find the tension.'),
                key('Tension always pulls away from a particle, along the string. In a light inextensible string, the tension is the same throughout.', 'Remember'),
              ],
            }),
            pg('nia-level-mechanics-2', 'example', 'Working through mechanics problems', {
              blocks: [
                eg('Acceleration from rest', ['A car starts from rest and accelerates at 2 m/s² for 5 s. Find its speed and the distance travelled.', 'List what you know: u = 0, a = 2 and t = 5.', 'Use v = u + at = 0 + 2 × 5 = 10 m/s.', 'Use s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m.'], 'v = 10 m/s and s = 25 m'),
                eg('Connected particles', ['Masses of 3 kg and 2 kg hang on either side of a smooth pulley, joined by a light string. Find the acceleration. Take g = 9.8 m/s².', 'The heavier mass moves down. Driving force = weight of the 3 kg mass = 3g. Opposing force = weight of the 2 kg mass = 2g.', 'Resultant force on the whole system = 3g − 2g = g = 9.8 N. Total mass = 3 + 2 = 5 kg.', 'a = F ÷ m = 9.8 ÷ 5 = 1.96 m/s².'], '1.96 m/s²'),
                tip('Always draw a diagram and mark the positive direction before you substitute into SUVAT. Keeping signs consistent prevents most errors.', 'Quick tip'),
              ],
            }),
            pg('nia-level-mechanics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Write down what you know before choosing an equation.',
              questions: [
                mcq('xq-nia-level-mechanics-p1', 'A ball is dropped from rest and falls freely. Taking g = 9.8 m/s², what is its speed after 2 s?', ['4.9 m/s', '9.8 m/s', '19.6 m/s', '39.2 m/s'], 2, 'Use v = u + at with u = 0, a = 9.8 and t = 2: v = 0 + 9.8 × 2 = 19.6 m/s.'),
                tf('xq-nia-level-mechanics-p2', 'At the highest point of its path, a projectile’s vertical velocity is zero.', true, 'The projectile stops rising and is about to fall, so its vertical velocity is zero at the highest point. Its horizontal velocity is not zero.'),
                fill('xq-nia-level-mechanics-p3', 'Newton’s second law states that resultant force = mass × [[1]].', [['acceleration']], 'Newton’s second law is F = ma: resultant force equals mass multiplied by acceleration.'),
              ],
            }),
            pg('nia-level-mechanics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-nia-level-mechanics-q1', 'A 4 kg crate is pulled along a smooth floor by a resultant force of 12 N. What is its acceleration?', ['0.33 m/s²', '3 m/s²', '8 m/s²', '48 m/s²'], 1, 'Using F = ma: a = F ÷ m = 12 ÷ 4 = 3 m/s².'),
                num('xq-nia-level-mechanics-q2', 'A car travelling at 20 m/s brakes steadily and stops in 4 s. What is the size of its deceleration, in m/s²?', 5, 'Use v = u + at with u = 20, v = 0 and t = 4: 0 = 20 + 4a, so a = −5 m/s². The size of the deceleration is 5 m/s².', { unit: 'm/s²', hint: 'Use v = u + at with v = 0.' }),
                fill('xq-nia-level-mechanics-q3', 'A 5 kg block rests on a smooth horizontal table. The normal reaction force from the table is [[1]] N (take g = 9.8 m/s²).', [['49']], 'Vertically the forces balance, so R = mg = 5 × 9.8 = 49 N.'),
              ],
              blocks: [key('Use SUVAT for constant acceleration, resolve forces on slopes, apply F = ma to the whole system and then to one particle, and remember that horizontal velocity is constant for a projectile.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Mechanics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-nia-level-mechanics-c1', 'A stone is thrown upwards at 9.8 m/s. Taking g = 9.8 m/s² and ignoring air resistance, how long does it take to reach its highest point?', ['0.5 s', '1 s', '2 s', '9.8 s'], 1, 'At the highest point v = 0. Using v = u + at with a = −9.8: 0 = 9.8 − 9.8t, so t = 1 s.'),
          tf('xq-nia-level-mechanics-c2', 'Friction always acts in the direction of motion.', false, 'Friction acts against relative motion, so it opposes the direction in which the particle is sliding.'),
          num('xq-nia-level-mechanics-c3', 'A cyclist accelerates steadily from 4 m/s to 10 m/s in 3 s. Find the acceleration in m/s².', 2, 'Acceleration = change in velocity ÷ time = (10 − 4) ÷ 3 = 2 m/s².', { unit: 'm/s²' }),
          fill('xq-nia-level-mechanics-c4', 'For a particle on a smooth slope inclined at θ to the horizontal, the component of its weight acting down the slope is mg [[1]] θ.', [['sin']], 'Resolving the weight gives mg sin θ down the slope and mg cos θ perpendicular to the slope.'),
        ],
      },
      booster: [
        mcq('xq-nia-level-mechanics-b1', 'On a velocity–time graph, what does the area under the line represent?', ['Acceleration', 'Displacement', 'Force', 'Mass'], 1, 'The area under a velocity–time graph is velocity × time, which gives the displacement.'),
        tf('xq-nia-level-mechanics-b2', 'For a projectile with no air resistance, the horizontal component of velocity stays constant.', true, 'There is no horizontal force, so by Newton’s first law the horizontal velocity does not change.'),
      ],
    },
  },

];
