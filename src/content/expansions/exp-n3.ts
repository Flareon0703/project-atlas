import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Northern Ireland Key Stage 3 expansion file (N3):
 * English (3 topics), Science (3 topics), Geography (2 topics), History (2 topics) and French (2 topics).
 */
export const expN3: TopicExpansion[] = [
  {
    courseId: 'ni-ks3-english',
    topic: {
      id: 'ni-ks3-eng-reading',
      title: 'Reading and media',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse language, structure and media techniques, and explain how writers and creators shape the reader’s response.',
      objectives: [
        'Analyse language, structure and meaning in fiction, non-fiction and media texts.',
        'Explore how writers and media creators create effects.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-eng-reading',
          title: 'Reading between the lines',
          subtitle: 'Language, structure and media texts',
          objective: 'Identify language and media techniques, and explain their effect on the reader using evidence from the text.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Effect', meaning: 'The feeling or idea a technique creates in the reader.' },
            { term: 'Inference', meaning: 'A conclusion you reach from clues in the text rather than from what is stated directly.' },
            { term: 'Structure', meaning: 'How a text is organised, such as its opening, paragraph order and sentence lengths.' },
          ],
          flashcards: [
            fc('What three steps make a strong analysis point?', 'Name the technique, quote the words and explain the effect.'),
            fc('What is personification?', 'Giving human qualities to something that is not human, such as “the wind whispered”.'),
          ],
          pages: [
            pg('ni-ks3-eng-reading-1', 'teach', 'Reading for meaning and effect', {
              tutorLine: 'I am Lex. Good readers do more than understand the words. They notice how the words make them think and feel.',
              blocks: [
                p('When you read, look for **meaning** (what the text says) and **effect** (how it makes the reader feel or think). Writers choose every word and sentence shape for a reason.'),
                table(['Technique', 'What it does', 'Example'], [
                  ['Simile', 'Compares two things using like or as', 'as brave as a lion'],
                  ['Metaphor', 'Says one thing is another', 'the classroom was a zoo'],
                  ['Personification', 'Gives human qualities to a non-human thing', 'the wind whispered'],
                  ['Alliteration', 'Repeats the same sound at the start of nearby words', 'the silent snake slithered'],
                ]),
                p('**Structure** is how a text is built: its opening, the order of paragraphs, the length of sentences and the ending. A one-word sentence can shock the reader, and a repeated phrase can make an idea feel important. **Media texts** such as front pages, adverts and video thumbnails use the same tricks: a bold headline, a dramatic photograph and a catchy slogan are all chosen to grab attention and shape what the audience thinks.'),
                key('To analyse a text, name the technique, quote the words and explain the effect on the reader.', 'Remember'),
                tip('A common mistake is to name a technique and stop. “The writer uses a simile” earns little. “The simile makes the storm seem like a wild animal, so it feels dangerous” explains the effect.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-eng-reading-2', 'example', 'Working it out', {
              blocks: [
                eg('What technique is used in “The wind whispered through the trees”, and what is the effect?', ['The wind cannot whisper, so this is personification.', '“Whispered” suggests a soft, quiet, secret sound.', 'The effect is that the forest feels calm and a little mysterious.'], 'Personification: it makes the wind seem alive and gentle.'),
                eg('A front page shows a huge headline “STORM CHAOS” above a photograph of a flooded road. Why did the editor choose this?', ['“STORM CHAOS” is short, alliterative and alarming.', 'The photograph shows the danger in a way words alone cannot.', 'Together they grab the reader’s attention and make the story feel urgent.'], 'The editor wants the story to shock readers and make them want to read on.'),
                tip('Use the stem “This makes the reader feel… because…” to push your explanation further.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-eng-reading-p1', 'A writer describes a busy market as “a sea of people”. Which technique is this?', ['Simile', 'Metaphor', 'Alliteration', 'Onomatopoeia'], 1, 'Saying the market is a sea of people is a metaphor: it compares the crowd to the sea directly, without using like or as.'),
                tf('xq-ni-ks3-eng-reading-p2', 'A repeated phrase in a text can make an idea seem more important.', true, 'Writers repeat words and phrases to emphasise a point and fix it in the reader’s mind.'),
                fill('xq-ni-ks3-eng-reading-p3', 'The order of paragraphs, sentences and events in a text is called its [[1]].', [['structure']], 'Structure is the way a text is organised, from its opening to its ending.'),
              ],
            }),
            pg('ni-ks3-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-eng-reading-q1', 'Which sentence explains the effect of a technique best?', ['The writer uses alliteration.', 'The words “slippery snake” make the animal sound sly and dangerous.', 'The writer uses three words.', 'There is a simile in line 2.'], 1, 'A strong analysis explains what the technique makes the reader think or feel. Only the second sentence does that.'),
                match('xq-ni-ks3-eng-reading-q2', 'Match each media term to its meaning.', ['Headline', 'Slogan', 'Target audience'], ['The people a text is made for', 'A short catchy phrase used in adverts', 'The large title of a news story'], [2, 1, 0], 'A headline is the large title of a news story, a slogan is a short catchy phrase, and the target audience is the group the text is made for.'),
                fill('xq-ni-ks3-eng-reading-q3', 'Comparing two things using the words “like” or “as” is called a [[1]].', [['simile']], 'A simile makes a comparison using like or as, such as “as quiet as a mouse”.'),
              ],
              blocks: [key('Name the technique, quote the words and explain the effect. Strong readers also notice how structure and media choices shape the message.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and media',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-eng-reading-c1', 'A writer says “the house frowned at the street”. What technique is this?', ['Personification', 'Simile', 'Alliteration', 'Fact'], 0, 'A house cannot frown, so a human quality is given to it. This is personification.'),
          tf('xq-ni-ks3-eng-reading-c2', 'A bold headline and a dramatic photograph are chosen to influence how readers feel about a story.', true, 'Editors choose headlines and images to grab attention and shape the reader’s response.'),
          order('xq-ni-ks3-eng-reading-c3', 'Put the steps of a strong analysis in order.', ['Explain the effect on the reader', 'Name the technique', 'Quote the words from the text'], [2, 1, 0], 'Start with a short quotation, name the technique, then explain the effect it creates.'),
          fill('xq-ni-ks3-eng-reading-c4', 'The overall feeling a text creates, such as calm or tension, is called its [[1]].', [['mood', 'atmosphere']], 'The mood or atmosphere is the overall feeling a text creates in the reader.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-eng-reading-b1', 'What is the main job of an advert’s slogan?', ['To list the price', 'To stick in the memory', 'To tell a long story', 'To give directions'], 1, 'A slogan is a short, catchy phrase designed to stay in the reader’s memory and link to the product.'),
        fill('xq-ni-ks3-eng-reading-b2', 'In “the thunder grumbled”, the thunder has been [[1]].', [['personified']], 'Thunder cannot grumble, so giving it a human action is personification: the thunder has been personified.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-english',
    topic: {
      id: 'ni-ks3-eng-writing',
      title: 'Writing for purpose and audience',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write clear, accurate texts for different purposes and audiences, with well-structured paragraphs and varied sentences.',
      objectives: ['Write extended texts with accuracy, variety and effect.'],
      lessons: [
        {
          id: 'xl-ni-ks3-eng-writing',
          title: 'Writing with purpose',
          subtitle: 'Purpose, audience, paragraphs and accuracy',
          objective: 'Choose language to suit a purpose and audience, organise paragraphs around a topic sentence, and punctuate sentences accurately.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason a writer writes, such as to describe, inform, persuade or argue.' },
            { term: 'Audience', meaning: 'The person or group the writer is writing for.' },
            { term: 'Topic sentence', meaning: 'The sentence that states the main idea of a paragraph.' },
          ],
          flashcards: [
            fc('What is a topic sentence?', 'The sentence that states the main idea of a paragraph, usually near its start.'),
            fc('What is a comma splice?', 'Joining two full sentences with only a comma, which is a punctuation error.'),
          ],
          pages: [
            pg('ni-ks3-eng-writing-1', 'teach', 'Writing with purpose and accuracy', {
              tutorLine: 'I am Lex. Strong writing starts with two questions: why am I writing, and who will read it?',
              blocks: [
                p('Before you write, decide your **purpose** and your **audience**. The purpose is what you want to achieve. The audience is the person or group who will read or hear your words. Both shape the language you choose.'),
                table(['Purpose', 'What the writer tries to do', 'Example'], [
                  ['Describe', 'Create a vivid picture', 'A description of a stormy sea'],
                  ['Inform', 'Explain facts clearly', 'A report about recycling'],
                  ['Persuade', 'Convince the reader', 'A letter asking for a new library'],
                  ['Argue', 'Weigh different views and reach a judgement', 'An essay comparing two opinions'],
                ]),
                p('Organise your ideas into **paragraphs**. Each paragraph deals with one main idea. A strong paragraph often has a **topic sentence** that states its main point, then evidence or examples, then an explanation of why they matter. **Sentence variety** keeps writing interesting: mix short, simple sentences with longer complex ones joined by words such as because, although, when and which.'),
                key('Every sentence starts with a capital letter and ends with a full stop, question mark or exclamation mark. A comma splice (joining two full sentences with only a comma) is a common error.', 'Remember'),
                tip('Reading your draft aloud helps you spot missing full stops and sentences that are too long.', 'Tip'),
              ],
            }),
            pg('ni-ks3-eng-writing-2', 'example', 'Improving a draft', {
              blocks: [
                eg('Improve this sentence: “The dog ran.”', ['Ask yourself: what kind of dog, where was it, and how did it run?', 'Choose precise details: a setter, across the wet field, raced.', 'Add a subordinate clause: “The setter, which had slipped its lead, raced across the wet field.”'], 'The setter, which had slipped its lead, raced across the wet field.'),
                eg('Which punctuation should join these two sentences? “It was raining ___ the match was cancelled.”', ['Both parts are full sentences with a subject and a verb.', 'A comma alone would be a comma splice.', 'Connect them with a conjunction: “It was raining, so the match was cancelled.”'], 'It was raining, so the match was cancelled.'),
                tip('Use a semicolon to join two closely related full sentences: “The team trained hard; the match was theirs.”', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-eng-writing-p1', 'Which sentence is the best topic sentence for a paragraph about why school libraries matter?', ['I prefer libraries.', 'School libraries give pupils access to books and a quiet place to study.', 'Some books are old.', 'Yesterday I forgot my library book.'], 1, 'A topic sentence states the main idea of the paragraph. Only the second sentence gives a clear main idea that the rest of the paragraph can develop.'),
                tf('xq-ni-ks3-eng-writing-p2', 'A comma splice joins two separate sentences with only a comma.', true, 'A comma splice is an error: two full sentences need a full stop, a semicolon or a conjunction such as and or so.'),
                fill('xq-ni-ks3-eng-writing-p3', 'The person or group a writer is writing for is called the [[1]].', [['audience']], 'The audience is the reader or listener the writing is aimed at.'),
              ],
            }),
            pg('ni-ks3-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-eng-writing-q1', 'A writer wants to persuade pupils to join a school club. Which opening is best for this purpose?', ['Joining a club is nice.', 'Think about what you gained last term: new friends, new skills. Now imagine that for yourself.', 'Clubs exist in schools.', 'I will describe a club.'], 1, 'It speaks directly to the reader and uses persuasive techniques, such as direct address and a question, while the other options just state dull facts.'),
                match('xq-ni-ks3-eng-writing-q2', 'Match each purpose to the type of text that fits it.', ['Describe', 'Inform', 'Persuade'], ['A leaflet urging people to recycle more', 'A report giving facts about recycling', 'A story opening that paints a picture of a beach'], [2, 1, 0], 'A story opening describes, a factual report informs and a leaflet urging action persuades.'),
                fill('xq-ni-ks3-eng-writing-q3', 'A sentence that states the main idea of a paragraph is called the [[1]] sentence.', [['topic']], 'The topic sentence states the main idea that the rest of the paragraph develops.'),
              ],
              blocks: [key('Know your purpose and audience, build paragraphs around a topic sentence, mix short and long sentences, and check every full stop.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing for purpose and audience',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-eng-writing-c1', 'Which of these is a complex sentence?', ['The bell rang.', 'The bell rang and we went home.', 'When the bell rang, we went home.', 'The bell rang, we went home.'], 2, '“When the bell rang, we went home” has a main clause and a subordinate clause. “The bell rang.” is simple, “The bell rang and we went home.” is compound, and “The bell rang, we went home.” is a comma splice.'),
          tf('xq-ni-ks3-eng-writing-c2', 'A formal letter to the council is likely to use more formal language than a text message to a friend.', true, 'Formal letters use a polite, formal register, while messages to friends can be informal.'),
          order('xq-ni-ks3-eng-writing-c3', 'Put the parts of a well-developed paragraph in order.', ['Evidence or examples', 'Topic sentence', 'Link or concluding sentence', 'Explanation of how the evidence supports the point'], [1, 0, 3, 2], 'Start with the topic sentence, give evidence, explain how it supports the point, and finish with a link.'),
          multi('xq-ni-ks3-eng-writing-c4', 'Which two improve the accuracy of your writing?', ['Checking spelling and grammar', 'Making every sentence the same length', 'Using clear punctuation', 'Writing everything as one long paragraph'], [0, 2], 'Checking spelling and grammar and using clear punctuation make writing accurate. Same-length sentences and one long paragraph make writing harder to read.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-eng-writing-b1', 'What is the purpose of a set of instructions?', ['To entertain', 'To tell the reader how to do something', 'To argue a point of view', 'To describe a memory'], 1, 'Instructions tell the reader how to do something, step by step and in the right order.'),
        tf('xq-ni-ks3-eng-writing-b2', 'A text written for a young audience can use simpler words than one written for experts.', true, 'Good writers match their vocabulary to the audience, so a younger audience needs simpler words.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-english',
    topic: {
      id: 'ni-ks3-eng-oracy',
      title: 'Talking and listening',
      strand: 'Oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and give short talks, take part in discussions and debates, and respond to the views of others with reasons and respect.',
      objectives: ['Present ideas and points of view and respond to others.'],
      lessons: [
        {
          id: 'xl-ni-ks3-eng-oracy',
          title: 'Speaking clearly and listening well',
          subtitle: 'Presentations, discussions and debates',
          objective: 'Plan and present a short talk, take part in a discussion, and respond to other people’s views with reasons and respect.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Register', meaning: 'The level of formality in language, from formal to informal.' },
            { term: 'Signposting', meaning: 'Words such as “First” or “Finally” that help listeners follow your talk.' },
            { term: 'Turn-taking', meaning: 'Letting others speak and waiting for your turn in a discussion.' },
          ],
          flashcards: [
            fc('Name two signposting words for a talk.', 'For example: First, Next, Finally.'),
            fc('What is active listening?', 'Paying full attention, thinking about what is said, and responding with questions or reasons.'),
          ],
          pages: [
            pg('ni-ks3-eng-oracy-1', 'teach', 'Speaking clearly and listening well', {
              tutorLine: 'I am Lex. Speaking well is not about being the loudest voice. It is about making your ideas clear and listening to others.',
              blocks: [
                p('**Oracy** means the skills of speaking and listening. Every talk has a purpose: to inform, explain, persuade or entertain. The situation also calls for a **register** – the level of formality that fits, from a chat with friends to a formal presentation.'),
                ul(['Plan your talk: decide the purpose and audience, then list three or four main points.', 'Signpost as you speak: “First…, Next…, Finally…” helps listeners follow your ideas.', 'Speak clearly at a steady pace, use the right volume, and look at your audience.', 'Listen actively: look at the speaker, keep an open mind and do not interrupt.']),
                p('In a discussion, take turns and build on what others say. Give reasons and evidence for your views. When you disagree, challenge the idea, not the person: “I see your point, however…” works better than “You are wrong.” Body language such as eye contact, posture and facial expression shows confidence.'),
                key('Strong speakers support their points with reasons or examples. Strong listeners respond with questions and reasons, not insults.', 'Remember'),
                tip('A common mistake in a debate is to attack the speaker instead of the argument. Always answer the point that was made.', 'Tip'),
              ],
            }),
            pg('ni-ks3-eng-oracy-2', 'example', 'Planning and responding', {
              blocks: [
                eg('Plan a one-minute talk about why sport is good for students.', ['Purpose: to persuade the class. Audience: other Year 9 students.', 'Three points: it keeps us healthy; it builds teamwork; it helps us manage stress.', 'Add signposting: First, … Second, … Finally, …', 'End with a clear message: “So let us make time for sport every week.”'], 'A talk with three clear points and signposting.'),
                eg('A classmate says, “Homework should be banned.” Give a reasoned reply.', ['Acknowledge the point: “I understand why some people think homework is too much.”', 'State your view: “However, I think homework helps us practise what we learn.”', 'Give a reason and example: “In maths, ten minutes of practice each night makes new methods stick.”'], '“I understand… However… because…”'),
                tip('If you feel nervous, take a slow breath before you start and focus on your first sentence.', 'Tip'),
              ],
            }),
            pg('ni-ks3-eng-oracy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-eng-oracy-p1', 'Which phrase is the best signpost for the second point in a talk?', ['Good morning.', 'Next, I want to explain the second reason.', 'Thank you for listening.', 'That is my opinion.'], 1, '“Next, I want to explain the second reason” tells the audience that a new point is starting and which point it is.'),
                tf('xq-ni-ks3-eng-oracy-p2', 'Interrupting a classmate before they finish shows good listening.', false, 'Active listening means letting the speaker finish before you respond. Interrupting breaks turn-taking.'),
                fill('xq-ni-ks3-eng-oracy-p3', 'You support your point of view when you give a reason or an example as [[1]].', [['evidence']], 'Evidence, such as a fact or an example, supports a point of view and makes it more convincing.'),
              ],
            }),
            pg('ni-ks3-eng-oracy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-eng-oracy-q1', 'Which reply is the most respectful when you disagree in a debate?', ['You are completely wrong.', 'That idea makes no sense.', 'I see your point, but the evidence suggests otherwise.', 'Everyone knows I am right.'], 2, 'It acknowledges the other speaker’s view and disagrees politely with a reason, so it challenges the idea and not the person.'),
                order('xq-ni-ks3-eng-oracy-q2', 'Put the parts of a short presentation in order.', ['Summarise your main points', 'Greet the audience and state your topic', 'Give your first point with an example', 'Give your second point'], [1, 2, 3, 0], 'Greet the audience and state your topic, give your points with examples, then summarise at the end.'),
                fill('xq-ni-ks3-eng-oracy-q3', 'The level of language you use for a situation, from formal to informal, is called the [[1]].', [['register']], 'Register is the level of formality of the language, such as formal for a presentation and informal for a chat with friends.'),
              ],
              blocks: [key('Plan your points, signpost them clearly, and listen actively. Disagree with ideas using reasons, not personal attacks.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking and listening',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-eng-oracy-c1', 'What is the main reason to look at your audience while speaking?', ['To show confidence and keep them engaged', 'To check the time', 'To find your notes', 'To make the talk shorter'], 0, 'Eye contact shows confidence and helps the audience feel involved in what you are saying.'),
          tf('xq-ni-ks3-eng-oracy-c2', 'Active listeners ask questions and think about what the speaker says.', true, 'Active listening includes paying attention, thinking about the message and responding with questions or comments.'),
          multi('xq-ni-ks3-eng-oracy-c3', 'Which two are good techniques for a clear presentation?', ['Facing away from the audience', 'Signposting each new point', 'Speaking at a steady pace', 'Reading every word from a script without looking up'], [1, 2], 'Signposting and a steady pace help the audience follow your ideas. Facing away or reading word for word makes it harder to stay engaged.'),
          fill('xq-ni-ks3-eng-oracy-c4', 'In a debate, you should challenge the idea and not the [[1]].', [['person', 'speaker']], 'Good debaters attack the argument with reasons, not the person who made it.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-eng-oracy-b1', 'Which is an example of active listening?', ['Changing the subject', 'Nodding and asking a question about what was said', 'Looking at your phone', 'Interrupting with your own story'], 1, 'Nodding and asking a follow-up question shows you are paying attention and thinking about what was said.'),
        fill('xq-ni-ks3-eng-oracy-b2', '“First, … Next, … Finally, …” are examples of [[1]] words that guide the listener.', [['signposting', 'signpost']], 'Signposting words show the listener where the talk is going and when a new point starts.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-science',
    topic: {
      id: 'ni-ks3-sci-biology',
      title: 'Living organisms and life processes',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Cells, body systems, nutrition and reproduction: the building blocks and processes that keep living things alive.',
      objectives: ['Explain cells, body systems, nutrition and reproduction.'],
      lessons: [
        {
          id: 'xl-ni-ks3-sci-biology',
          title: 'Cells, bodies, food and life cycles',
          subtitle: 'Life processes, organisation and reproduction',
          objective: 'Describe cell structure, explain how organs and body systems work, and outline nutrition and reproduction in living things.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Cell', meaning: 'The basic building block of every living organism.' },
            { term: 'Organ system', meaning: 'A group of organs that work together to do a job, such as the circulatory system.' },
            { term: 'Fertilisation', meaning: 'The joining of a male sex cell and a female sex cell.' },
          ],
          flashcards: [
            fc('Which three parts are found in plant cells but not in animal cells?', 'A cell wall, chloroplasts and a large permanent vacuole.'),
            fc('What is the difference between sexual and asexual reproduction?', 'Sexual reproduction needs two parents and produces varied offspring; asexual reproduction needs one parent and produces identical offspring.'),
          ],
          pages: [
            pg('ni-ks3-sci-biology-1', 'teach', 'Life processes and cells', {
              tutorLine: 'I am Ivy. Every living thing, from a moss plant to a mouse, carries out the same set of life processes.',
              blocks: [
                p('All living organisms carry out seven life processes: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition. Cells are the basic building blocks that carry out these processes.'),
                table(['Cell part', 'Animal cell?', 'Plant cell?', 'Job'], [
                  ['Nucleus', 'Yes', 'Yes', 'Controls the cell and holds the genetic material'],
                  ['Cell membrane', 'Yes', 'Yes', 'Controls what enters and leaves the cell'],
                  ['Cytoplasm', 'Yes', 'Yes', 'Where chemical reactions take place'],
                  ['Cell wall', 'No', 'Yes', 'Supports and protects the cell'],
                  ['Chloroplast', 'No', 'Yes', 'Carries out photosynthesis'],
                ]),
                ul(['**Organisation:** cells work together as tissues, tissues form organs, organs work together in organ systems.', '**Body systems:** the digestive system breaks down food, the circulatory system carries oxygen and nutrients, and the respiratory system takes in oxygen.', '**Nutrition:** plants make their own food by photosynthesis; humans need a balanced diet with carbohydrates, proteins, fats, vitamins, minerals, fibre and water.'],),
                p('**Reproduction** can be sexual or asexual. In sexual reproduction, a male sex cell and a female sex cell join at **fertilisation**. The offspring inherit a mix of genes from both parents, so they vary. In asexual reproduction, one parent produces offspring that are genetically identical to it.'),
                key('Cells build tissues, tissues build organs, and organs work together in organ systems. Plant cells have a cell wall, chloroplasts and a large vacuole; animal cells do not.', 'Remember'),
              ],
            }),
            pg('ni-ks3-sci-biology-2', 'example', 'Working it out', {
              blocks: [
                eg('Put these in order from smallest to largest: organ, cell, organ system, tissue.', ['Start with the smallest unit of life: the cell.', 'A group of similar cells is a tissue.', 'Different tissues work together in an organ.', 'Organs work together as an organ system.'], 'cell → tissue → organ → organ system'),
                eg('Why do puppies from the same litter look similar but not identical?', ['The puppies have the same parents, so they share many genes.', 'Each puppy inherits a different mixture of genes from its mother and father.', 'This variation makes each puppy slightly different.'], 'Sexual reproduction mixes genes from two parents, which creates variation.'),
                tip('An animal cell does not have a cell wall. If a question asks for a plant-only structure, choose cell wall, chloroplast or vacuole.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-sci-biology-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-sci-biology-p1', 'Which part of a plant cell carries out photosynthesis?', ['Nucleus', 'Chloroplast', 'Cell membrane', 'Cytoplasm'], 1, 'Chloroplasts contain chlorophyll, which traps light energy for photosynthesis.'),
                tf('xq-ni-ks3-sci-biology-p2', 'Fertilisation is the joining of a sperm cell and an egg cell.', true, 'In sexual reproduction, a male sex cell (sperm) and a female sex cell (egg) join at fertilisation.'),
                fill('xq-ni-ks3-sci-biology-p3', 'In humans, oxygen passes from the lungs into the blood through tiny air sacs called [[1]].', [['alveoli', 'alveolus']], 'The alveoli are tiny air sacs in the lungs where oxygen and carbon dioxide are exchanged with the blood.'),
              ],
            }),
            pg('ni-ks3-sci-biology-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-sci-biology-q1', 'Which organ system carries oxygen and nutrients around the body?', ['Digestive system', 'Circulatory system', 'Nervous system', 'Respiratory system'], 1, 'The circulatory system, made up of the heart and blood vessels, carries oxygen and nutrients around the body.'),
                match('xq-ni-ks3-sci-biology-q2', 'Match each organ to its body system.', ['Heart', 'Stomach', 'Lungs'], ['Digestive system', 'Respiratory system', 'Circulatory system'], [2, 0, 1], 'The heart is part of the circulatory system, the stomach is part of the digestive system and the lungs are part of the respiratory system.'),
                fill('xq-ni-ks3-sci-biology-q3', 'Organisms such as green plants make their own food and are called [[1]].', [['producers']], 'Producers make their own food by photosynthesis and are the starting point of food chains.'),
              ],
              blocks: [key('Living things are built from cells, which build tissues, organs and organ systems. Nutrition supplies energy and materials, and reproduction passes on genes.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Living organisms and life processes',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-sci-biology-c1', 'Which structure is found in plant cells but NOT in animal cells?', ['Nucleus', 'Cell membrane', 'Cell wall', 'Cytoplasm'], 2, 'A cell wall is found only in plant cells. Nucleus, cell membrane and cytoplasm are found in both.'),
          tf('xq-ni-ks3-sci-biology-c2', 'Asexual reproduction produces offspring that are genetically identical to the parent.', true, 'In asexual reproduction there is only one parent, so the offspring inherit the same genes and are identical to it.'),
          order('xq-ni-ks3-sci-biology-c3', 'Put the levels of organisation in order from smallest to largest.', ['Organ', 'Cell', 'Organ system', 'Tissue'], [1, 3, 0, 2], 'Cells build tissues, tissues build organs, and organs work together in organ systems.'),
          fill('xq-ni-ks3-sci-biology-c4', 'Food is broken down during digestion by chemicals called [[1]].', [['enzymes']], 'Enzymes are biological catalysts that break down large food molecules into smaller ones that can be absorbed.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-sci-biology-b1', 'Which gas do plants take in for photosynthesis?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], 1, 'Plants take in carbon dioxide from the air and use it, with water and light energy, to make glucose.'),
        fill('xq-ni-ks3-sci-biology-b2', 'The basic building block of all living organisms is the [[1]].', [['cell']], 'All living things are made of cells.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-science',
    topic: {
      id: 'ni-ks3-sci-chemistry',
      title: 'Matter and chemical reactions',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The particle model of solids, liquids and gases, atoms, elements and compounds, and the signs of a chemical reaction.',
      objectives: ['Describe particles, atoms, elements and reactions.'],
      lessons: [
        {
          id: 'xl-ni-ks3-sci-chemistry',
          title: 'Particles, atoms and reactions',
          subtitle: 'States of matter, elements, compounds and chemical change',
          objective: 'Describe the particle model of matter, classify substances as elements, compounds or mixtures, and recognise the signs of a chemical reaction.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Atom', meaning: 'The smallest particle of an element.' },
            { term: 'Element', meaning: 'A substance made of only one type of atom.' },
            { term: 'Compound', meaning: 'A substance made of atoms of two or more elements chemically joined together.' },
          ],
          flashcards: [
            fc('What is the difference between a compound and a mixture?', 'In a compound the elements are chemically joined; in a mixture they are mixed but not joined, so they can be separated easily.'),
            fc('Name three signs that a chemical reaction has happened.', 'For example: a colour change, gas bubbles, heat or light given out, or a new solid forming.'),
          ],
          pages: [
            pg('ni-ks3-sci-chemistry-1', 'teach', 'Particles, atoms and reactions', {
              tutorLine: 'I am Newton. Let us zoom in to see how particles are arranged in solids, liquids and gases, and what happens when substances react.',
              blocks: [
                p('Everything is made of tiny particles. The **particle model** explains the properties of solids, liquids and gases. In a **solid**, particles are packed closely in a fixed pattern and only vibrate. In a **liquid**, they are close but can slide past each other. In a **gas**, they are far apart and move quickly in all directions.'),
                table(['State', 'Arrangement of particles', 'Properties'], [
                  ['Solid', 'Closely packed in a regular pattern', 'Fixed shape and fixed volume'],
                  ['Liquid', 'Close together but irregular', 'Fixed volume, takes the shape of the container'],
                  ['Gas', 'Far apart and random', 'No fixed shape or volume, easy to squash'],
                ]),
                p('All matter is made of **atoms**. Atoms have a nucleus containing **protons** (positive charge) and **neutrons** (no charge), with **electrons** (negative charge) around the outside. An **element** contains only one type of atom, such as oxygen or iron. A **compound** contains atoms of two or more elements chemically joined, such as water (H₂O) or carbon dioxide (CO₂). In a **mixture** the substances are not chemically joined and can be separated easily, as in air.'),
                key('In a chemical reaction, the starting substances (reactants) change into new substances (products). Signs include a colour change, gas being produced, a solid forming, or heat or light being given out. Mass is conserved: the total mass of reactants equals the total mass of products.', 'Remember'),
                tip('A common mistake is to call air a compound. Air is a mixture of gases, mainly nitrogen and oxygen, which keep their own properties and can be separated.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-sci-chemistry-2', 'example', 'Working it out', {
              blocks: [
                eg('Is sea water an element, a compound or a mixture?', ['Sea water contains water, salt and other dissolved substances.', 'These substances are not chemically joined together.', 'The salt can be separated from the water by evaporation.'], 'A mixture'),
                eg('When iron rusts, is a chemical reaction taking place?', ['Rust is a new substance, iron oxide, formed from iron, oxygen and water.', 'The colour changes from grey to reddish brown.', 'The new substance has different properties from iron.'], 'Yes: a new substance is formed, so rusting is a chemical reaction.'),
                tip('If the change is easy to reverse, such as melting ice or dissolving sugar, it is usually a physical change, not a chemical reaction.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-sci-chemistry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-sci-chemistry-p1', 'Which state of matter has particles packed closely together in a fixed pattern?', ['Solid', 'Liquid', 'Gas', 'None of them'], 0, 'In a solid the particles are packed closely in a regular pattern and only vibrate, which gives a solid its fixed shape.'),
                tf('xq-ni-ks3-sci-chemistry-p2', 'Air is a compound.', false, 'Air is a mixture of gases, mainly nitrogen and oxygen, which are not chemically joined to each other.'),
                fill('xq-ni-ks3-sci-chemistry-p3', 'A substance made of only one type of atom is called an [[1]].', [['element']], 'An element contains only one type of atom, such as oxygen or iron.'),
              ],
            }),
            pg('ni-ks3-sci-chemistry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-sci-chemistry-q1', 'Which of these is a compound?', ['Oxygen', 'Carbon dioxide', 'Air', 'Sea water'], 1, 'Carbon dioxide (CO₂) is made of carbon atoms and oxygen atoms chemically joined. Oxygen is an element, while air and sea water are mixtures.'),
                match('xq-ni-ks3-sci-chemistry-q2', 'Match each particle in an atom to its charge.', ['Proton', 'Neutron', 'Electron'], ['Negative', 'Positive', 'No charge'], [1, 2, 0], 'A proton has a positive charge, a neutron has no charge and an electron has a negative charge.'),
                fill('xq-ni-ks3-sci-chemistry-q3', 'In a chemical reaction, the starting substances are called the [[1]].', [['reactants']], 'Reactants are the starting substances that change into products during a reaction.'),
              ],
              blocks: [key('Particle arrangement explains solids, liquids and gases. Elements have one type of atom, compounds have chemically joined elements, and mixtures are not joined.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Matter and chemical reactions',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-sci-chemistry-c1', 'Which is a sign that a chemical reaction has taken place?', ['Ice melting', 'A gas is produced', 'Water boiling', 'Sugar dissolving'], 1, 'A gas being produced is a sign of a chemical reaction. Melting, boiling and dissolving are physical changes.'),
          tf('xq-ni-ks3-sci-chemistry-c2', 'In a chemical reaction, mass is conserved.', true, 'Mass is conserved because atoms are only rearranged: the total mass of reactants equals the total mass of products.'),
          fill('xq-ni-ks3-sci-chemistry-c3', 'In a mixture, the substances are not [[1]] joined together.', [['chemically']], 'In a mixture the substances are mixed but not chemically joined, so they keep their own properties.'),
          order('xq-ni-ks3-sci-chemistry-c4', 'Put the states in order from most packed particles to least packed particles.', ['Gas', 'Solid', 'Liquid'], [1, 2, 0], 'Particles are most closely packed in a solid, then in a liquid, and are farthest apart in a gas.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-sci-chemistry-b1', 'What is the chemical formula for water?', ['CO₂', 'O₂', 'H₂O', 'NaCl'], 2, 'Water is H₂O: each molecule has two hydrogen atoms and one oxygen atom.'),
        tf('xq-ni-ks3-sci-chemistry-b2', 'An electron has a negative charge.', true, 'Electrons are negative, protons are positive and neutrons have no charge.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-science',
    topic: {
      id: 'ni-ks3-sci-physics',
      title: 'Forces, energy and electricity',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Balanced and unbalanced forces, energy stores and transfers, waves, and series and parallel circuits.',
      objectives: ['Apply ideas about forces, energy, waves and electric circuits.'],
      lessons: [
        {
          id: 'xl-ni-ks3-sci-physics',
          title: 'Forces, energy and circuits',
          subtitle: 'Motion, energy transfer, waves and electricity',
          objective: 'Describe how forces change motion, explain energy stores and transfers, and compare series and parallel circuits.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Force', meaning: 'A push or a pull, measured in newtons (N).' },
            { term: 'Energy store', meaning: 'A way of keeping energy, such as a kinetic, chemical or gravitational store.' },
            { term: 'Current', meaning: 'The flow of electric charge around a circuit, measured in amperes (A).' },
          ],
          flashcards: [
            fc('What happens to a moving object when the forces on it are balanced?', 'It keeps moving at a constant speed in a straight line.'),
            fc('In a series circuit, what is the same at every point?', 'The current.'),
          ],
          pages: [
            pg('ni-ks3-sci-physics-1', 'teach', 'Forces, energy and circuits', {
              tutorLine: 'I am Volt. Let us see how forces change motion, how energy moves between stores, and how a circuit lights a bulb.',
              blocks: [
                p('A **force** is a push or a pull, measured in newtons (N). Forces act in pairs: when two objects interact, they push or pull each other. When the forces on an object are **balanced**, its motion does not change: it stays still or keeps moving at a constant speed in a straight line. When the forces are **unbalanced**, the object speeds up, slows down or changes direction.'),
                table(['Energy store', 'What it means', 'Example'], [
                  ['Kinetic', 'Anything that is moving', 'A running child'],
                  ['Chemical', 'Energy stored in food, fuel or batteries', 'A charged phone battery'],
                  ['Gravitational', 'Anything raised above the ground', 'A book on a shelf'],
                  ['Thermal', 'Anything that is warm', 'A cup of hot tea'],
                ]),
                ul(['**Energy** is never created or destroyed, only transferred from one store to another. Heating, light, sound and electricity are ways energy is transferred.', '**Waves** carry energy. Sound is made by vibrations and needs a material to travel through. Light travels as a wave and can pass through a vacuum such as space.', '**Electricity:** in a series circuit there is one loop, so the current is the same everywhere. In a parallel circuit the current splits between branches. Metals are conductors; plastic is an insulator.'],),
                key('Energy is transferred, never used up. If the forces on an object are balanced, its speed and direction stay the same.', 'Remember'),
                tip('A common mistake is to say energy is “used up”. A bulb transfers energy to the surroundings by light and heating, but the energy still exists.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-sci-physics-2', 'example', 'Working it out', {
              blocks: [
                eg('A box is pushed with 12 N to the right and friction pulls with 12 N to the left. What happens to the box?', ['The two forces are equal in size and opposite in direction.', 'They are balanced, so the forces cancel out.', 'If the box is still, it stays still. If it is moving, it keeps moving at a constant speed.'], 'The forces are balanced, so the box keeps moving at a constant speed or stays still.'),
                eg('A torch is switched on. Describe the energy transfer.', ['The battery stores energy chemically.', 'Energy is transferred electrically to the bulb.', 'The bulb transfers energy to the surroundings by light and heating.'], 'Chemical store → electrical transfer → light and thermal stores'),
                tip('When you describe a circuit, check the current. In a series circuit it is the same everywhere; in a parallel circuit it splits.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-sci-physics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-sci-physics-p1', 'What is the unit of force?', ['Joule', 'Newton', 'Watt', 'Ampere'], 1, 'Force is measured in newtons (N), named after Isaac Newton.'),
                tf('xq-ni-ks3-sci-physics-p2', 'If the forces on a moving object are balanced, the object will slow down.', false, 'Balanced forces do not change motion. The object keeps moving at a constant speed in a straight line.'),
                fill('xq-ni-ks3-sci-physics-p3', 'Energy cannot be created or destroyed, only [[1]] from one store to another.', [['transferred']], 'The law of conservation of energy says energy is never used up; it is transferred between stores.'),
              ],
            }),
            pg('ni-ks3-sci-physics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-sci-physics-q1', 'Which circuit has only one loop, so the current is the same everywhere?', ['Parallel circuit', 'Series circuit', 'Open circuit', 'Short circuit'], 1, 'A series circuit has a single loop, so the same current flows through every component.'),
                match('xq-ni-ks3-sci-physics-q2', 'Match each quantity to its unit.', ['Current', 'Force', 'Energy'], ['Joule', 'Ampere', 'Newton'], [1, 2, 0], 'Current is measured in amperes (A), force in newtons (N) and energy in joules (J).'),
                fill('xq-ni-ks3-sci-physics-q3', 'A material that does not let electricity pass through easily is called an [[1]].', [['insulator']], 'An insulator, such as plastic or rubber, does not conduct electricity easily, so it is used to cover wires safely.'),
              ],
              blocks: [key('Balanced forces mean steady motion. Energy moves between stores. Sound needs a material, light does not. Series and parallel circuits carry current differently.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Forces, energy and electricity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-sci-physics-c1', 'Which energy store does a moving bicycle have most of?', ['Chemical', 'Kinetic', 'Gravitational', 'Thermal'], 1, 'Anything that is moving has energy in its kinetic store.'),
          tf('xq-ni-ks3-sci-physics-c2', 'Sound can travel through a vacuum.', false, 'Sound needs particles in a material to travel through, so it cannot travel through a vacuum.'),
          fill('xq-ni-ks3-sci-physics-c3', 'In a parallel circuit, the current [[1]] between the branches.', [['splits', 'divides']], 'In a parallel circuit the current from the cell splits, with part of it flowing through each branch.'),
          order('xq-ni-ks3-sci-physics-c4', 'Put the energy transfer for a torch in order.', ['Light is given out by the bulb', 'Energy is stored chemically in the cell', 'Energy is transferred electrically to the bulb'], [1, 2, 0], 'The cell first stores energy chemically, then transfers it electrically to the bulb, which gives out light.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-sci-physics-b1', 'Which force slows a ball rolling across the floor?', ['Gravity', 'Friction', 'Magnetism', 'Upthrust'], 1, 'Friction acts between the ball and the floor, opposing motion and slowing the ball down.'),
        tf('xq-ni-ks3-sci-physics-b2', 'Light can travel through a vacuum.', true, 'Light is a wave that does not need a material, so it can travel through space.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-geography',
    topic: {
      id: 'ni-ks3-geog-local',
      title: 'Our place and the UK',
      strand: 'Place',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Locate Northern Ireland within the UK and Europe, use maps and GIS, and plan a simple geographical fieldwork enquiry.',
      objectives: [
        'Explore the local area, Northern Ireland, the UK and Europe.',
        'Carry out fieldwork and use maps and GIS.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-geog-local',
          title: 'Our place, the UK and Europe',
          subtitle: 'Maps, fieldwork and where we live',
          objective: 'Locate Northern Ireland within the UK and Europe, read maps using symbols and grid references, and describe how to carry out fieldwork.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Grid reference', meaning: 'A set of numbers that gives the position of a place on a map.' },
            { term: 'Settlement', meaning: 'A place where people live, such as a village, town or city.' },
            { term: 'GIS', meaning: 'Geographical Information System: computer software used to make, store and analyse maps and data.' },
          ],
          flashcards: [
            fc('Name the four nations of the United Kingdom and their capital cities.', 'England (London), Scotland (Edinburgh), Wales (Cardiff) and Northern Ireland (Belfast).'),
            fc('What is the largest lake in Northern Ireland?', 'Lough Neagh.'),
          ],
          pages: [
            pg('ni-ks3-geog-local-1', 'teach', 'Our place, the UK and Europe', {
              tutorLine: 'I am Terra. Let us find where we live on the map, from our local area to Northern Ireland, the UK and Europe.',
              blocks: [
                p('**Northern Ireland** is one of the four nations of the United Kingdom, along with England, Scotland and Wales. It shares the island of Ireland with the Republic of Ireland, which is an independent country. Northern Ireland lies in the north-east of the island, on the Atlantic coast of Europe.'),
                table(['Nation', 'Capital city', 'Where it is'], [
                  ['England', 'London', 'Southern and central Great Britain'],
                  ['Scotland', 'Edinburgh', 'North of Great Britain'],
                  ['Wales', 'Cardiff', 'West of Great Britain'],
                  ['Northern Ireland', 'Belfast', 'North-east of the island of Ireland'],
                ]),
                ul(['**Map skills:** maps use symbols, a key, a scale and grid lines. A four-figure grid reference gives a square on the map: read the easting (across the bottom) first, then the northing (up the side).', '**GIS** (Geographical Information System) is computer mapping software. It can layer data such as roads, rivers and population so geographers can spot patterns.', '**Fieldwork** is collecting information outdoors. Good fieldwork asks a clear question, plans how to collect data accurately, records the results and presents them in graphs or maps.'],),
                p('The United Kingdom is surrounded by the Atlantic Ocean, the North Sea, the Irish Sea and the English Channel. The Republic of Ireland lies to the south and west of Northern Ireland. Europe is the continent to which both islands belong.'),
                key('Northern Ireland is part of the UK, with Belfast as its capital. The Republic of Ireland is a separate, independent country on the same island.', 'Remember'),
              ],
            }),
            pg('ni-ks3-geog-local-2', 'example', 'Reading maps and planning fieldwork', {
              blocks: [
                eg('On a map, a town lies in the square with easting 34 and northing 52. How do you write its four-figure grid reference?', ['Read the easting along the bottom first: 34.', 'Read the northing up the side next: 52.', 'Put them together without a gap: 3452.'], '3452'),
                eg('You want to find out whether traffic is faster on the main road than on a side street. How could you collect fieldwork data safely?', ['Ask a clear question: is traffic faster on the main road?', 'Stand in a safe place with an adult and time a set number of cars on each road.', 'Record the results in a table and compare the average times.'], 'Plan a fair test with the same number of vehicles and safe recording.'),
                tip('When giving a grid reference, read along the corridor (eastings) before you go up the stairs (northings).', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-geog-local-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-geog-local-p1', 'Which city is the capital of Northern Ireland?', ['Cardiff', 'Edinburgh', 'Belfast', 'Dublin'], 2, 'Belfast is the capital city of Northern Ireland. Cardiff is the capital of Wales, Edinburgh of Scotland and Dublin of the Republic of Ireland.'),
                tf('xq-ni-ks3-geog-local-p2', 'The Republic of Ireland is part of the United Kingdom.', false, 'The Republic of Ireland is an independent country. Northern Ireland is the part of the island of Ireland that is in the UK.'),
                fill('xq-ni-ks3-geog-local-p3', 'The largest lake in Northern Ireland is [[1]].', [['lough neagh']], 'Lough Neagh is the largest lake in Northern Ireland and in the British Isles.'),
              ],
            }),
            pg('ni-ks3-geog-local-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-geog-local-q1', 'What does GIS stand for?', ['Global Information System', 'Geographical Information System', 'General Inquiry Survey', 'Ground Imaging Satellite'], 1, 'GIS stands for Geographical Information System, computer software that makes and analyses maps.'),
                match('xq-ni-ks3-geog-local-q2', 'Match each UK capital city to its nation.', ['Cardiff', 'Edinburgh', 'London'], ['England', 'Scotland', 'Wales'], [2, 1, 0], 'Cardiff is the capital of Wales, Edinburgh of Scotland and London of England.'),
                order('xq-ni-ks3-geog-local-q3', 'Put the stages of a fieldwork enquiry in order.', ['Collect data', 'Ask a geographical question', 'Present the results', 'Draw a conclusion'], [1, 0, 2, 3], 'A fieldwork enquiry starts with a question, then collects data, presents the results and finishes with a conclusion.'),
              ],
              blocks: [key('Know the four UK capitals, read grid references easting first, and use fieldwork to answer a clear geographical question.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Our place and the UK',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-geog-local-c1', 'Which country is NOT one of the four nations of the United Kingdom?', ['England', 'Scotland', 'Wales', 'Republic of Ireland'], 3, 'The four nations of the UK are England, Scotland, Wales and Northern Ireland. The Republic of Ireland is an independent country.'),
          tf('xq-ni-ks3-geog-local-c2', 'Four-figure grid references give a location on a map.', true, 'Four-figure grid references give the square on a map, using eastings and northings.'),
          fill('xq-ni-ks3-geog-local-c3', 'Computer software used to make and analyse maps is called [[1]].', [['gis', 'a gis', 'geographical information system']], 'GIS stands for Geographical Information System: computer software for making and analysing maps and data.'),
          multi('xq-ni-ks3-geog-local-c4', 'Which two are good practice in fieldwork?', ['Asking a clear geographical question', 'Guessing the answer without any data', 'Collecting data carefully and safely', 'Ignoring the results'], [0, 2], 'Good fieldwork starts with a clear question and collects data carefully and safely. Guessing and ignoring results are not proper enquiry.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-geog-local-b1', 'What is the capital of Wales?', ['Belfast', 'Cardiff', 'London', 'Edinburgh'], 1, 'Cardiff is the capital city of Wales.'),
        fill('xq-ni-ks3-geog-local-b2', 'The sea between Great Britain and the island of Ireland is the [[1]] Sea.', [['irish']], 'The Irish Sea lies between Great Britain and the island of Ireland.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-geography',
    topic: {
      id: 'ni-ks3-geog-world',
      title: 'Physical and human geography',
      strand: 'Physical and human geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Physical processes such as weathering and the water cycle, and human geography including population, settlement and development.',
      objectives: ['Explain physical processes, population, settlement and development.'],
      lessons: [
        {
          id: 'xl-ni-ks3-geog-world',
          title: 'Physical and human geography',
          subtitle: 'Weathering, population, settlement and development',
          objective: 'Explain weathering and the water cycle, and describe population, settlement and how development is measured.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Weathering', meaning: 'The breaking down of rock in its original place by weather, water, ice or living things.' },
            { term: 'Population density', meaning: 'The average number of people living in each square kilometre of an area.' },
            { term: 'Development', meaning: 'The improvement of people’s quality of life through better income, education, health and services.' },
          ],
          flashcards: [
            fc('What are the three parts of the Human Development Index?', 'Income, education and life expectancy.'),
            fc('What is a push factor in migration?', 'A negative reason that makes people want to leave a place, such as war, unemployment or poor services.'),
          ],
          pages: [
            pg('ni-ks3-geog-world-1', 'teach', 'Physical and human geography', {
              tutorLine: 'I am Terra. Geography studies both the natural world and the people who live in it. Let us look at both sides.',
              blocks: [
                p('**Physical geography** studies the natural world. **Weathering** breaks rock down where it is: freeze-thaw weathering happens when water freezes in cracks and expands, biological weathering is caused by plant roots, and chemical weathering dissolves rock with slightly acidic rainwater. **Rivers** erode rock, carry the material and deposit it downstream. In the **water cycle**, water evaporates from seas and rivers, condenses into clouds, falls as precipitation and collects back in rivers and the sea.'),
                table(['Physical process', 'What happens'], [
                  ['Weathering', 'Rock is broken down in place'],
                  ['Erosion', 'Broken rock is worn away and carried off'],
                  ['Transportation', 'Rivers, wind or ice carry material along'],
                  ['Deposition', 'Material is dropped when the water or wind slows down'],
                ]),
                ul(['**Population:** population density is the number of people divided by the area they live in. Population changes through births, deaths and **migration**. Push factors make people leave a place, such as war or a lack of jobs; pull factors attract people, such as jobs and better schools.', '**Settlement:** early settlements often grew near rivers, flat land and coasts, because these give water, food, transport and building materials. Settlements are rural (countryside) or urban (towns and cities).', '**Development:** the Human Development Index (HDI) combines income, education and life expectancy to compare countries. Sustainable development meets today’s needs without spoiling the chances of future generations.'],),
                key('Physical geography explains natural processes such as weathering and rivers. Human geography explains people: where they live, why they move and how their quality of life changes.', 'Remember'),
                tip('A common mistake is to confuse weather and climate. Weather is the day-to-day conditions; climate is the average pattern over many years.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-geog-world-2', 'example', 'Working it out', {
              blocks: [
                eg('Describe the stages of the water cycle in order.', ['The Sun heats water in the sea, and water evaporates as water vapour.', 'The vapour rises, cools and condenses into clouds.', 'Water falls from the clouds as precipitation (rain, snow or hail).', 'Water collects in rivers and lakes and flows back to the sea.'], 'Evaporation → condensation → precipitation → collection'),
                eg('A town has a new factory that opens and creates 500 jobs. How might this change the population?', ['The new jobs are a pull factor.', 'People may move to the town from other areas to work there.', 'The population of the town is likely to increase, and the town may grow.'], 'The population is likely to grow because jobs pull people in.'),
                tip('When comparing countries, use more than one measure. Income alone does not tell you about education or health.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-geog-world-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-geog-world-p1', 'Which process is part of the water cycle?', ['Photosynthesis', 'Evaporation', 'Digestion', 'Magnetism'], 1, 'Evaporation is part of the water cycle: the Sun heats water, which turns into water vapour and rises.'),
                tf('xq-ni-ks3-geog-world-p2', 'Freeze-thaw weathering happens when water freezes in cracks in rock and expands.', true, 'When water freezes it expands, which widens cracks in the rock until pieces break off.'),
                fill('xq-ni-ks3-geog-world-p3', 'The number of people living in each square kilometre of an area is called population [[1]].', [['density']], 'Population density is the average number of people per square kilometre.'),
              ],
            }),
            pg('ni-ks3-geog-world-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-geog-world-q1', 'Which three things does the Human Development Index measure?', ['Income, education and life expectancy', 'Rainfall, wind and sunshine', 'Rivers, hills and coasts', 'Exports, imports and tariffs'], 0, 'The Human Development Index combines income, education and life expectancy to measure development.'),
                match('xq-ni-ks3-geog-world-q2', 'Match each term to its meaning.', ['Weathering', 'Migration', 'Urbanisation'], ['The growth in the share of people living in towns and cities', 'The breaking down of rock by weather and living things', 'People moving from one place to live in another'], [1, 2, 0], 'Weathering breaks down rock in place, migration is people moving to live somewhere new, and urbanisation is the growing share of people living in towns and cities.'),
                fill('xq-ni-ks3-geog-world-q3', 'Early settlements often grew near rivers because rivers supply water, food and [[1]].', [['transport', 'transportation']], 'Rivers gave early settlers water, fish and other food, and an easy way to travel and carry goods.'),
              ],
              blocks: [key('Physical processes shape the land; people shape settlements. Use measures such as HDI to compare development fairly.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical and human geography',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-geog-world-c1', 'Which physical process breaks rock into smaller pieces without carrying it away?', ['Deposition', 'Weathering', 'Migration', 'Urbanisation'], 1, 'Weathering breaks rock down where it is. Erosion and transportation then move the pieces.'),
          tf('xq-ni-ks3-geog-world-c2', 'Population density is the same everywhere in the world.', false, 'Population density varies greatly: some places are crowded and others are almost empty.'),
          order('xq-ni-ks3-geog-world-c3', 'Put the stages of the water cycle in order.', ['Condensation forms clouds', 'Water evaporates from the sea', 'Water flows back to the sea', 'Precipitation falls'], [1, 0, 3, 2], 'Water evaporates, condenses into clouds, falls as precipitation, and collects in rivers that flow back to the sea.'),
          fill('xq-ni-ks3-geog-world-c4', 'Development is often compared using the Human Development [[1]].', [['index']], 'The Human Development Index (HDI) compares countries using income, education and life expectancy.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-geog-world-b1', 'Which one is a push factor that makes people leave a place?', ['More jobs', 'War or conflict', 'Better schools', 'Higher wages'], 1, 'War or conflict is a push factor: it makes people want to leave. The other options are pull factors.'),
        tf('xq-ni-ks3-geog-world-b2', 'Sustainable development meets today’s needs without spoiling the chances of future generations.', true, 'Sustainable development balances the needs of people today with the needs of people in the future.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-history',
    topic: {
      id: 'ni-ks3-hist-skills',
      title: 'Historical enquiry and source skills',
      strand: 'Historical enquiry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Judge the usefulness and reliability of historical sources, explain different interpretations, and reach conclusions from evidence.',
      objectives: ['Use sources critically to investigate the past and understand interpretations.'],
      lessons: [
        {
          id: 'xl-ni-ks3-hist-skills',
          title: 'Using evidence from the past',
          subtitle: 'Sources, interpretations and reliability',
          objective: 'Judge the usefulness and reliability of historical sources, explain why interpretations differ, and use evidence to reach a reasoned conclusion.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Source', meaning: 'Evidence from the past, such as a letter, photograph, artefact or diary.' },
            { term: 'Interpretation', meaning: 'One person’s explanation or view of the past.' },
            { term: 'Reliability', meaning: 'How far a source can be trusted to be accurate and honest.' },
          ],
          flashcards: [
            fc('What is the difference between a primary and a secondary source?', 'A primary source comes from the time being studied; a secondary source was created later, often by a historian.'),
            fc('Why can a biased source still be useful?', 'It can show what someone believed, feared or wanted at the time, even if its facts are one-sided.'),
          ],
          pages: [
            pg('ni-ks3-hist-skills-1', 'teach', 'Using evidence from the past', {
              tutorLine: 'I am Chronos. Historians are detectives. They build the story of the past from clues called sources.',
              blocks: [
                p('A **source** is a piece of evidence from the past. A **primary source** comes from the time being studied, such as a diary, letter, newspaper, photograph, building or artefact. A **secondary source** is created later, such as a textbook or a documentary. Being from the time does not make a source automatically reliable, and a later source can still be accurate.'),
                table(['Question', 'What to think about'], [
                  ['Origin', 'Who made it, when and where?'],
                  ['Purpose', 'Why was it made? Who was it for?'],
                  ['Content', 'What does it say, and what does it leave out?'],
                  ['Corroboration', 'Do other sources agree with it?'],
                ]),
                p('Useful and reliable are not the same. A poster from wartime may exaggerate to persuade people, so it is **biased**. It may be less reliable as a record of facts, but very useful as evidence of what the government wanted people to believe. **Interpretations** of the past differ because historians ask different questions, use different evidence or have different viewpoints. When you investigate, ask what the source tells you and what it cannot tell you.'),
                key('To judge a source, ask about its origin, purpose, content and context, and check it against other sources (corroboration). Always explain your judgement with evidence.', 'Remember'),
                tip('A common mistake is to say a source is “wrong” because it is biased. Explain what it is useful for as well as what it leaves out.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-hist-skills-2', 'example', 'Working it out', {
              blocks: [
                eg('A letter from a factory owner in 1850 says that his workers are happy and well paid. How useful is it?', ['Origin: a factory owner, writing in 1850.', 'Purpose: possibly to persuade others that his factory is well run.', 'Useful for showing the owner’s views, but one-sided evidence about the workers’ lives.', 'Check other sources, such as workers’ diaries or inspectors’ reports.'], 'Useful for the owner’s views, but not reliable on its own about workers’ lives.'),
                eg('Two textbooks describe the same war in different ways. Why might that happen?', ['The authors may have been taught different versions of events.', 'They may use different sources or focus on different people.', 'They may have different purposes or audiences.'], 'Historians can reach different interpretations from the same past.'),
                tip('Use the stem: “This source is useful for… However, it is limited because…”', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-hist-skills-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-hist-skills-p1', 'Which of these is a primary source for a study of a Victorian school?', ['A textbook written in 2020', 'A school timetable from 1885', 'A modern novel about school life', 'A website made by a historian'], 1, 'A school timetable from 1885 comes from the time being studied, so it is a primary source.'),
                tf('xq-ni-ks3-hist-skills-p2', 'A source that is biased is never useful to a historian.', false, 'A biased source can be very useful because it shows what someone believed or wanted, as well as what they chose to say.'),
                fill('xq-ni-ks3-hist-skills-p3', 'A source created by someone who saw an event at the time is called a [[1]] source.', [['primary']], 'A primary source comes from the time of the event, while a secondary source is created later.'),
              ],
            }),
            pg('ni-ks3-hist-skills-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-hist-skills-q1', 'Which question best helps judge the purpose of a source?', ['How long is it?', 'Who made it and why?', 'What colour is it?', 'Where is it kept now?'], 1, 'Asking who made a source and why reveals its purpose, which is central to judging how it should be used.'),
                match('xq-ni-ks3-hist-skills-q2', 'Match each term to its meaning.', ['Corroboration', 'Interpretation', 'Reliability'], ['A view or explanation of the past', 'How far a source can be trusted to be accurate', 'Checking a source against other evidence'], [2, 0, 1], 'Corroboration is checking a source against other evidence, an interpretation is a view of the past, and reliability is how trustworthy a source is.'),
                fill('xq-ni-ks3-hist-skills-q3', 'Different historians explaining the same event in different ways show different [[1]] of the past.', [['interpretations', 'interpretation']], 'Different explanations of the same past events are different interpretations.'),
              ],
              blocks: [key('Ask who made a source, when, why and for whom. A biased source can still be useful. Check evidence against other sources.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Historical enquiry and source skills',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-hist-skills-c1', 'A letter written by a soldier in 1916 is an example of what?', ['A secondary source', 'A primary source', 'A textbook', 'An interpretation written later'], 1, 'The letter was written at the time of the events by someone involved, so it is a primary source.'),
          tf('xq-ni-ks3-hist-skills-c2', 'A source can be useful because it shows what someone believed, even if its facts are one-sided.', true, 'Bias does not make a source useless: it can reveal attitudes and beliefs of the time.'),
          order('xq-ni-ks3-hist-skills-c3', 'Put the steps for investigating a source in a sensible order.', ['Ask what the source says', 'Conclude how useful it is', 'Identify who made it, when and why', 'Check it against other evidence'], [2, 0, 3, 1], 'First identify the origin and purpose, then examine the content, check it against other sources, and only then reach a conclusion.'),
          fill('xq-ni-ks3-hist-skills-c4', 'Checking one source against others to see whether they agree is called [[1]].', [['corroboration', 'corroborating']], 'Corroboration means checking whether other sources support or contradict a source.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-hist-skills-b1', 'Which of these is a secondary source?', ['A photograph taken at the time', 'A diary from the time', 'A history book published later', 'A piece of clothing from the time'], 2, 'A history book written later about past events is a secondary source; the others come from the time itself.'),
        tf('xq-ni-ks3-hist-skills-b2', 'Reliability means how trustworthy a source is.', true, 'Reliability describes how far a source can be trusted to be accurate and honest.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-history',
    topic: {
      id: 'ni-ks3-hist-periods',
      title: 'Significant periods and events',
      strand: 'Chronology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Place major events in Northern Ireland, Irish, British and world history in chronological order and explain why they matter.',
      objectives: ['Study key events in Northern Ireland, Irish, British and world history.'],
      lessons: [
        {
          id: 'xl-ni-ks3-hist-periods',
          title: 'Key periods and turning points',
          subtitle: 'Northern Ireland, Ireland, Britain and the wider world',
          objective: 'Place major events in chronological order and explain why some events are turning points in history.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Chronology', meaning: 'The order in which events happened in time.' },
            { term: 'Turning point', meaning: 'An event that causes a big change in the direction of history.' },
            { term: 'Significance', meaning: 'The importance of an event: how many people it affected and how long its effects lasted.' },
          ],
          flashcards: [
            fc('In which year was the Good Friday Agreement signed?', '1998.'),
            fc('What does BC and AD mean in dates?', 'BC counts the years before the traditional date of the birth of Jesus; AD counts the years after it.'),
          ],
          pages: [
            pg('ni-ks3-hist-periods-1', 'teach', 'Key periods and turning points', {
              tutorLine: 'I am Chronos. History is a long story. Let us place the key events of Ireland, Britain and the world in the right order.',
              blocks: [
                p('**Chronology** is the order in which events happened. Historians use dates to build a timeline. Years before the traditional date of the birth of Jesus are counted as **BC**, and years after it as **AD**. An event is **significant** when it affects many people and has long-lasting results. A **turning point** is an event that changes the direction of history.'),
                table(['When', 'Event', 'Why it matters'], [
                  ['c. 7000 BC', 'Earliest known settlers arrive in Ireland, at Mount Sandel', 'The start of human settlement in Ireland'],
                  ['c. 3200 BC', 'Newgrange passage tomb is built', 'Shows the skill of Ireland’s Neolithic farmers'],
                  ['1169', 'Anglo-Normans arrive in Ireland', 'Began centuries of English rule and settlement in Ireland'],
                  ['1609', 'Plantation of Ulster begins', 'Settlers from Britain were brought to Ulster, changing its population and culture'],
                  ['1801', 'Act of Union', 'Created the United Kingdom of Great Britain and Ireland'],
                  ['1845–1852', 'The Great Famine', 'Potato blight caused huge loss of life and mass emigration'],
                  ['1916–1921', 'Easter Rising, War of Independence and Anglo-Irish Treaty', 'Led to an independent Irish state; Northern Ireland stayed in the UK'],
                  ['1998', 'Good Friday Agreement', 'Set up power-sharing government in Northern Ireland after years of conflict'],
                ]),
                ul(['The Battle of the Boyne (1690) is remembered differently by different communities in Northern Ireland. It is an example of how the past still shapes identity today.', 'During the Second World War (1939–1945), Northern Ireland’s shipyards and airfields played a part in the Battle of the Atlantic, and Belfast was bombed in 1941.', 'From the late 1960s, a period of conflict and violence known as the Troubles divided Northern Ireland. The Good Friday Agreement of 1998 created a power-sharing government and began a peace process based on cooperation.'],),
                p('Some events in Northern Ireland’s history are remembered in different ways by different communities. A good historian studies the evidence, listens to different viewpoints and explains why people disagree, without taking sides.'),
                key('Chronology puts events in time order. Significance asks how many people were affected and for how long. A turning point causes a big change.', 'Remember'),
              ],
            }),
            pg('ni-ks3-hist-periods-2', 'example', 'Working it out', {
              blocks: [
                eg('Put these events in chronological order: the Good Friday Agreement, the Plantation of Ulster, the Great Famine, the Anglo-Norman arrival.', ['Find the date of each event first.', 'Anglo-Norman arrival: 1169. Plantation of Ulster: 1609. Great Famine: 1845–1852. Good Friday Agreement: 1998.', 'List them from the earliest date to the latest.'], 'Anglo-Norman arrival → Plantation of Ulster → Great Famine → Good Friday Agreement'),
                eg('Why is the Good Friday Agreement called a turning point?', ['It followed decades of conflict in Northern Ireland.', 'It set up a power-sharing government for both communities.', 'It opened the way to a peace process that continues today.'], 'It changed the direction of Northern Ireland’s recent history.'),
                tip('If two events are close in time, compare the exact years. If they are in the same year, look for the month.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-hist-periods-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-hist-periods-p1', 'In which year did the Great Famine begin?', ['1801', '1845', '1916', '1998'], 1, 'The Great Famine began in 1845 and lasted until about 1852.'),
                tf('xq-ni-ks3-hist-periods-p2', 'The Good Friday Agreement was signed in 1998.', true, 'The Good Friday Agreement was signed in Belfast in 1998 and created power-sharing government.'),
                fill('xq-ni-ks3-hist-periods-p3', 'The Anglo-Norman arrival in Ireland took place in [[1]].', [['1169']], 'The Anglo-Normans arrived in Ireland in 1169, beginning centuries of English rule and settlement.'),
              ],
            }),
            pg('ni-ks3-hist-periods-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-hist-periods-q1', 'Which event led to power-sharing government in Northern Ireland?', ['Act of Union 1801', 'Battle of the Boyne 1690', 'Good Friday Agreement 1998', 'Building of Newgrange c. 3200 BC'], 2, 'The Good Friday Agreement of 1998 set up a power-sharing government in Northern Ireland.'),
                match('xq-ni-ks3-hist-periods-q2', 'Match each event to its year.', ['Act of Union', 'Easter Rising', 'Good Friday Agreement'], ['1998', '1801', '1916'], [1, 2, 0], 'The Act of Union was in 1801, the Easter Rising took place in 1916 and the Good Friday Agreement was signed in 1998.'),
                order('xq-ni-ks3-hist-periods-q3', 'Put these events in chronological order, earliest first.', ['Good Friday Agreement', 'Plantation of Ulster', 'Great Famine', 'Anglo-Norman arrival'], [3, 1, 2, 0], 'The Anglo-Norman arrival was in 1169, the Plantation of Ulster began in 1609, the Great Famine was in 1845–1852 and the Good Friday Agreement was in 1998.'),
              ],
              blocks: [key('Use dates to build timelines. Explain significance by results and turning points, and treat contested events neutrally using evidence.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Significant periods and events',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-hist-periods-c1', 'What does chronological order mean?', ['Order from newest to oldest', 'Order in time', 'Order by size', 'Order by country'], 1, 'Chronological order means the order in which events happened in time.'),
          tf('xq-ni-ks3-hist-periods-c2', 'Newgrange was built after the Good Friday Agreement.', false, 'Newgrange was built around 3200 BC, thousands of years before the Good Friday Agreement of 1998.'),
          fill('xq-ni-ks3-hist-periods-c3', 'The 1801 Act of Union created the United Kingdom of Great Britain and [[1]].', [['ireland']], 'The Act of Union of 1801 joined the Kingdom of Great Britain and the Kingdom of Ireland into the United Kingdom of Great Britain and Ireland.'),
          multi('xq-ni-ks3-hist-periods-c4', 'Which two are reasons an event can be called significant?', ['It affected many people', 'It happened in a foreign country', 'It caused long-lasting change', 'It was quickly forgotten'], [0, 2], 'An event is significant when it affects many people and causes long-lasting change.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-hist-periods-b1', 'In which century did the Second World War take place?', ['18th century', '19th century', '20th century', '21st century'], 2, 'The Second World War lasted from 1939 to 1945, which is in the 20th century.'),
        fill('xq-ni-ks3-hist-periods-b2', 'Years after the traditional date of the birth of Jesus are counted as AD; years before it are counted as [[1]].', [['bc']], 'BC counts the years before the traditional date of the birth of Jesus, and AD counts the years after it.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-french',
    topic: {
      id: 'ni-ks3-french-basics',
      title: 'Talking about yourself',
      strand: 'Speaking and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Introduce yourself in French, talk about family, hobbies and school, and give opinions with reasons using the present tense.',
      objectives: [
        'Talk about yourself, family, hobbies and school in French.',
        'Use the present tense and give opinions.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-french-basics',
          title: 'Parler de soi : myself and my life',
          subtitle: 'Introductions, family, hobbies, school and opinions',
          objective: 'Introduce yourself in French, talk about family, hobbies and school, and give opinions with reasons using the present tense.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Je m’appelle…', meaning: 'My name is…' },
            { term: 'J’ai … ans', meaning: 'I am … years old (literally: I have … years).' },
            { term: 'Je n’aime pas…', meaning: 'I do not like…' },
          ],
          flashcards: [
            fc('How do you say “I am thirteen years old” in French?', 'J’ai treize ans.'),
            fc('How do you say “I live in Belfast” in French?', 'J’habite à Belfast.'),
          ],
          pages: [
            pg('ni-ks3-french-basics-1', 'teach', 'Talking about yourself in French', {
              tutorLine: 'Bonjour! Je suis Mira. Let us learn to talk about yourself, your family, your hobbies and your school in French.',
              blocks: [
                p('To introduce yourself, use **Je m’appelle…** (My name is…) and **J’ai … ans** (I am … years old). To say where you live, use **J’habite à…** for a town and **J’habite en…** for a feminine country: *J’habite à Belfast, en Irlande du Nord.*'),
                table(['Subject', 'avoir (to have)', 'aimer (to like)'], [
                  ['je / j’', 'j’ai', 'j’aime'],
                  ['tu', 'tu as', 'tu aimes'],
                  ['il / elle / on', 'il a', 'il aime'],
                  ['nous', 'nous avons', 'nous aimons'],
                  ['vous', 'vous avez', 'vous aimez'],
                  ['ils / elles', 'ils ont', 'ils aiment'],
                ]),
                ul(['**Family:** J’ai un frère et une sœur. Je suis fils unique (I am an only son) / fille unique (I am an only daughter).', '**Hobbies:** Je joue au football, je fais du vélo, j’écoute de la musique et je regarde la télé.', '**School:** Je vais au collège. J’étudie l’anglais, les maths, le français et les sciences.']),
                key('Opinions: J’aime (I like), J’adore (I love), Je n’aime pas (I do not like), Je déteste (I hate). Give a reason with **parce que c’est…**: amusant (fun), intéressant, ennuyeux (boring), difficile. To make a sentence negative, put **ne … pas** around the verb: Je n’aime pas les maths.', 'Opinions and negatives'),
                tip('A common mistake is to translate “I am twelve” with être. French uses avoir for age: J’ai douze ans, not Je suis douze ans.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-french-basics-2', 'example', 'Building your own sentences', {
              blocks: [
                eg('Introduce yourself in three French sentences.', ['Name: Je m’appelle Aisha.', 'Age: J’ai treize ans.', 'Home: J’habite à Derry, en Irlande du Nord.'], 'Je m’appelle Aisha. J’ai treize ans. J’habite à Derry, en Irlande du Nord.'),
                eg('Say that you like football but you do not like tennis, and give a reason.', ['Start with the verb: J’aime le football.', 'Make it negative: Je n’aime pas le tennis.', 'Add a reason: parce que c’est difficile.'], 'J’aime le football, mais je n’aime pas le tennis parce que c’est difficile.'),
                tip('Use **et** (and) or **mais** (but) to join short sentences: J’aime le français, mais je n’aime pas les maths.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-french-basics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-french-basics-p1', 'How do you say “I am twelve years old” in French?', ['J’ai douze ans.', 'Je suis douze ans.', 'J’habite douze ans.', 'Je m’appelle douze ans.'], 0, 'Age in French uses the verb avoir: J’ai douze ans (literally “I have twelve years”).'),
                tf('xq-ni-ks3-french-basics-p2', '“Je n’aime pas le football” means “I like football”.', false, '“Je n’aime pas” is negative, so the sentence means “I do not like football”.'),
                fill('xq-ni-ks3-french-basics-p3', 'Complete the sentence: Je m’[[1]] Thomas.', [['appelle']], 'Je m’appelle Thomas means “My name is Thomas”.'),
              ],
            }),
            pg('ni-ks3-french-basics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-french-basics-q1', 'Which sentence means “I play tennis”?', ['Je fais du tennis.', 'Je joue au tennis.', 'Je regarde le tennis.', 'J’écoute le tennis.'], 1, 'Jouer à + a sport gives jouer au tennis: “I play tennis”. Faire du is used for sports such as le vélo (faire du vélo).'),
                match('xq-ni-ks3-french-basics-q2', 'Match each French sentence to its English meaning.', ['J’ai un frère.', 'J’habite en Irlande du Nord.', 'J’adore le cinéma.'], ['I live in Northern Ireland.', 'I love the cinema.', 'I have a brother.'], [2, 0, 1], 'J’ai un frère means “I have a brother”, J’habite en Irlande du Nord means “I live in Northern Ireland”, and J’adore le cinéma means “I love the cinema”.'),
                fill('xq-ni-ks3-french-basics-q3', 'Complete the sentence: J’[[1]] le français parce que c’est amusant.', [['aime', 'adore']], 'J’aime le français parce que c’est amusant means “I like French because it is fun”.'),
              ],
              blocks: [key('Use Je m’appelle…, J’ai … ans and J’habite à… to talk about yourself. Give opinions with J’aime… parce que c’est… and make negatives with ne … pas.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking about yourself',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-french-basics-c1', 'Which phrase means “I live in Belfast”?', ['J’habite à Belfast.', 'Je vais Belfast.', 'J’ai Belfast.', 'Je suis Belfast.'], 0, 'J’habite à Belfast means “I live in Belfast”. The verb habiter (to live) is followed by à for a town.'),
          tf('xq-ni-ks3-french-basics-c2', '“J’ai une sœur” means “I have a sister”.', true, 'J’ai means “I have”, une sœur means “a sister”.'),
          match('xq-ni-ks3-french-basics-c3', 'Match each opinion phrase to its meaning.', ['C’est amusant', 'C’est ennuyeux', 'C’est difficile'], ['It is boring', 'It is difficult', 'It is fun'], [2, 0, 1], 'C’est amusant means “it is fun”, c’est ennuyeux means “it is boring”, and c’est difficile means “it is difficult”.'),
          fill('xq-ni-ks3-french-basics-c4', 'Complete the present tense of avoir: nous [[1]].', [['avons']], 'The present tense of avoir is: j’ai, tu as, il a, nous avons, vous avez, ils ont.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-french-basics-b1', 'How do you say “I do not like school” in French?', ['J’aime l’école.', 'Je n’aime pas l’école.', 'J’ai l’école.', 'Je suis l’école.'], 1, 'To make a sentence negative, put ne … pas around the verb: Je n’aime pas l’école.'),
        fill('xq-ni-ks3-french-basics-b2', 'Complete: Je [[1]] au football le samedi.', [['joue']], 'Jouer is a regular -er verb: je joue, tu joues, il joue. Je joue au football means “I play football”.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-french',
    topic: {
      id: 'ni-ks3-french-culture',
      title: 'Everyday life and culture',
      strand: 'Reading and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read French about daily life and school, learn about French festivals and places, and explore links between Ireland and France.',
      objectives: ['Read and listen to French texts on everyday topics and explore culture, including Irish/French connections.'],
      lessons: [
        {
          id: 'xl-ni-ks3-french-culture',
          title: 'La vie quotidienne : everyday life and culture',
          subtitle: 'Daily routine, French festivals and Irish–French links',
          objective: 'Understand short French texts about daily life, name key French festivals and places, and describe historical links between Ireland and France.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Le collège', meaning: 'Secondary school in France for students aged about 11 to 15.' },
            { term: 'Le goûter', meaning: 'A small snack eaten after school.' },
            { term: 'Les Wild Geese', meaning: 'The name given to Irish soldiers and families who went to France after 1691.' },
          ],
          flashcards: [
            fc('What does “le petit déjeuner” mean?', 'Breakfast.'),
            fc('On what date is la Fête nationale in France?', 'Le 14 juillet (14 July).'),
          ],
          pages: [
            pg('ni-ks3-french-culture-1', 'teach', 'Everyday life and French culture', {
              tutorLine: 'I am Mira. Let us read about a typical day in France and explore French culture and its links with Ireland.',
              blocks: [
                p('In French, describe your daily routine with **Je me lève à…** (I get up at…), **Je prends le petit déjeuner** (I have breakfast) and **Je vais au collège** (I go to school). Use **à** + time: *Je me lève à sept heures.*'),
                table(['French', 'English'], [
                  ['le petit déjeuner', 'breakfast'],
                  ['le déjeuner', 'lunch'],
                  ['le goûter', 'after-school snack'],
                  ['le dîner', 'evening meal'],
                  ['le collège', 'secondary school for ages about 11 to 15'],
                  ['la cantine', 'school canteen'],
                ]),
                ul(['**La Fête nationale:** le 14 juillet is France’s national day, celebrated with parades and fireworks.', '**La Fête de la Musique:** on 21 June, free music is played in streets and squares across France.', '**Paris and la francophonie:** the capital, Paris, has the Eiffel Tower and the Louvre museum, which holds the Mona Lisa. French is spoken in France and in many other countries, such as Canada, Belgium, Switzerland and Senegal.'],),
                p('**Ireland and France** have been linked for centuries. In 1691, after the Treaty of Limerick, thousands of Irish soldiers and their families went to France. They became known as the **Wild Geese**, and many served in the French army. Later, French Huguenot refugees came to Ireland and settled in places such as Dublin and Portarlington. Today, many pupils in Ireland and Northern Ireland learn French at school.'),
                key('Use heures for times: sept heures = 7 o’clock, huit heures et demie = half past eight, midi = 12 midday, minuit = 12 midnight. Le 14 juillet is la Fête nationale.', 'Remember'),
              ],
            }),
            pg('ni-ks3-french-culture-2', 'example', 'Reading everyday French', {
              blocks: [
                eg('Read this sentence: “Le lundi, je me lève à sept heures et je vais au collège à huit heures et demie.” At what time does the speaker go to school?', ['“Je me lève à sept heures”: I get up at 7 o’clock.', '“huit heures et demie”: heures = o’clock, et demie = half past.', 'So the speaker goes to school at 8.30.'], '8.30 (huit heures et demie)'),
                eg('Why do some Irish families have a connection with France?', ['In 1691, after the Treaty of Limerick, many Irish soldiers and their families went to France.', 'They were called the Wild Geese, and many served in the French army.', 'Later, French Huguenots came to live in Ireland.'], 'Historical links, especially the Wild Geese of 1691.'),
                tip('You do not need to understand every word of a French text. Look for the words you know and use them to work out the meaning.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-french-culture-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-french-culture-p1', 'What does “le petit déjeuner” mean?', ['Breakfast', 'Lunch', 'Dinner', 'Snack'], 0, 'Le petit déjeuner is breakfast; le déjeuner is lunch and le dîner is the evening meal.'),
                tf('xq-ni-ks3-french-culture-p2', 'La Fête nationale in France is on 14 July.', true, 'France’s national day is le 14 juillet, celebrated with parades and fireworks.'),
                fill('xq-ni-ks3-french-culture-p3', 'In French, “le collège” is the school for students aged about 11 to [[1]].', [['15']], 'Le collège in France is for students aged about 11 to 15; after that they move on to the lycée.'),
              ],
            }),
            pg('ni-ks3-french-culture-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-french-culture-q1', 'Which museum in Paris holds the Mona Lisa?', ['Le musée du Louvre', 'La Tour Eiffel', 'Le musée d’Orsay', 'La cathédrale Notre-Dame'], 0, 'The Louvre in Paris is one of the world’s most famous museums and is home to the Mona Lisa.'),
                match('xq-ni-ks3-french-culture-q2', 'Match each French word to its meaning.', ['Le déjeuner', 'Le dîner', 'Le goûter'], ['Afternoon snack', 'Evening meal', 'Lunch'], [2, 1, 0], 'Le déjeuner is lunch, le dîner is the evening meal and le goûter is an after-school snack.'),
                fill('xq-ni-ks3-french-culture-q3', 'Irish soldiers who went to France after 1691 became known as the Wild [[1]].', [['geese']], 'The Irish soldiers and families who went to France after the Treaty of Limerick in 1691 were called the Wild Geese.'),
              ],
              blocks: [key('Know the meals, school and festivals in France, and remember the links between Ireland and France, including the Wild Geese of 1691.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Everyday life and culture',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-french-culture-c1', 'At what time of day do French pupils eat “le déjeuner”?', ['In the morning', 'At midday', 'In the evening', 'At midnight'], 1, 'Le déjeuner is lunch, eaten at midday; le dîner is the evening meal.'),
          tf('xq-ni-ks3-french-culture-c2', 'In 1691 many Irish soldiers and families left for France and became known as the Wild Geese.', true, 'After the Treaty of Limerick in 1691, thousands of Irish soldiers and their families went to France and became known as the Wild Geese.'),
          order('xq-ni-ks3-french-culture-c3', 'Put a typical French school day in order, earliest first.', ['Le déjeuner', 'Le petit déjeuner', 'La fin des cours', 'Les cours du matin'], [1, 3, 0, 2], 'Breakfast comes first, then morning lessons, then lunch at midday, and finally the end of lessons.'),
          fill('xq-ni-ks3-french-culture-c4', 'The French national day, le 14 juillet, is called la Fête [[1]].', [['nationale']], 'La Fête nationale, on 14 July, is France’s national day.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-french-culture-b1', 'Which French festival fills the streets with music on 21 June?', ['La Fête nationale', 'La Fête de la Musique', 'Le Festival de Cannes', 'La Toussaint'], 1, 'La Fête de la Musique takes place on 21 June, when free music is played in streets and squares.'),
        fill('xq-ni-ks3-french-culture-b2', 'In French, “le dîner” is the meal eaten in the [[1]].', [['evening']], 'Le dîner is the evening meal; le déjeuner is lunch.'),
      ],
    },
  },
];
