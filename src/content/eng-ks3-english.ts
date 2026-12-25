import { course, eg, fc, fill, key, mcq, multi, ol, order, p, pg, quote, REVIEW_DATE, table, tf, tip, ul, written } from './builders';
import type { Course } from './types';

const NC_ENGLISH = 'https://www.gov.uk/government/publications/national-curriculum-in-england-english-programmes-of-study';

const PAPER_BOAT = 'Grandad’s shed smelled of sawdust and engine oil. On the morning we cleared it out, I found a shoebox wedged behind the paint tins. Inside, wrapped in a faded handkerchief, lay a paper boat no longer than my hand. Its folds were crisp as the day it was made. “That’s older than you,” Grandad said quietly. He lifted it gently, as though it might tear. “The brook behind the old school. I was seven. My brother dared me to sail it to the bridge.” He smiled at the window. “It never got there. Your great-grandmother waded in and fished it out — then marched us both home.” He set the boat on the workbench between us. “I’ve kept it sixty years. Funny what you keep.”';

export const engKs3English: Course = course({
  id: 'eng-ks3-english',
  nation: 'england',
  stageId: 'eng-ks3',
  subjectId: 'english',
  title: 'KS3 English',
  subtitle: 'Key Stage 3 · Years 7–9',
  description: 'Reading, writing, grammar and spoken English for Years 7–9. Learn to analyse how writers create meaning, plan and craft your own writing, punctuate with confidence, and present and debate with clarity.',
  tutorId: 'lex',
  yearHint: 'Years 7–9',
  sources: [NC_ENGLISH],
  topics: [
    {
      id: 'ks3-english-reading',
      title: 'Reading',
      strand: 'Reading',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read closely for meaning: retrieve facts, infer ideas from clues, and analyse the words a writer chooses.',
      objectives: [
        'Read a wide range of fiction, non-fiction, poetry and plays.',
        'Understand and analyse how writers use language, structure and form.',
      ],
      skills: ['Close reading', 'Selecting quotations', 'Analysing word choice'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks3e-reading',
          title: 'Reading closely: retrieve, infer and analyse',
          subtitle: 'Three steps to a strong answer',
          objective: 'Use retrieval, inference and language analysis to explain how a writer creates meaning, using evidence from the text.',
          minutes: 10,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Retrieve', meaning: 'Find a fact that is written directly in the text.' },
            { term: 'Infer', meaning: 'Work out an idea from clues in the text and your own knowledge.' },
            { term: 'Analyse', meaning: 'Explain how a word, phrase or technique creates an effect.' },
            { term: 'Quotation', meaning: 'The exact words copied from the text as evidence.' },
          ],
          flashcards: [
            fc('What is the difference between retrieval and inference?', 'Retrieval finds a fact that is written in the text. Inference works out an idea from clues.'),
            fc('What three steps make a good analysis of a quotation?', 'Quote the words, explain what they suggest, and say what effect they create.'),
            fc('Why does a writer choose specific verbs?', 'Verbs show actions and can suggest attitudes, feelings or pace.'),
          ],
          pages: [
            pg('ks3e-r-p1', 'teach', 'Three steps: retrieve, infer, analyse', {
              tutorLine: 'Hi, I’m Lex! Strong readers do not just read the words. They ask how the writer chose them. Today we use a short story to practise retrieval, inference and analysis.',
              blocks: [
                quote(PAPER_BOAT, 'The Paper Boat — an original Atlas story'),
                ol([
                  '**Retrieve:** find a fact that is written in the text. For example: “I found a shoebox wedged behind the paint tins.”',
                  '**Infer:** work out an idea from clues. Grandad speaks “quietly” and lifts the boat “gently”, so we infer that it matters to him.',
                  '**Analyse:** explain how the writer creates meaning. The simile “as though it might tear” makes the boat seem fragile and precious.',
                ]),
                key('For analysis, use the pattern: what the writer does, how a quotation shows it, and why it matters. **Quote → explain → effect.**', 'Quote, explain, effect'),
                tip('Keep quotations short. Choose two or three words that you can say a lot about.', 'Choose small quotations'),
              ],
            }),
            pg('ks3e-r-p2', 'example', 'How to build an analysis', {
              blocks: [
                eg('Question: How does the writer show that the paper boat is precious to Grandad?', [
                  'Choose a quotation: “He lifted it gently, as though it might tear.”',
                  'Explain the words: the adverb “gently” shows care. The simile suggests the boat is as fragile as a living thing.',
                  'Explain the effect: the reader understands that the boat holds memories Grandad does not want to lose.',
                ], 'Grandad lifts the boat “gently, as though it might tear”. The adverb shows that he is careful, and the simile makes the boat seem fragile and valuable. This tells the reader that it matters to him.'),
                eg('Question: What does Grandad mean by “Funny what you keep”?', [
                  'Look at the context: he has kept a small paper boat for sixty years.',
                  'Infer: the boat reminds him of his childhood and his family.',
                  'Link to the reader: the ending suggests that small objects can hold big memories.',
                ], 'He means that a small, ordinary object can be worth keeping because of the memories it holds.'),
                tip('Always point to the words that gave you your idea. An inference without evidence is only a guess.', 'Evidence first'),
              ],
            }),
            pg('ks3e-r-p3', 'practice', 'Your turn', {
              tutorLine: 'Use the story to answer these questions. Read each question carefully before you choose.',
              questions: [
                mcq('ks3e-r1', 'Where did the narrator find the shoebox?', ['Behind the paint tins', 'Under the workbench', 'In the old school', 'Inside a faded handkerchief'], 0, 'The text says: “I found a shoebox wedged behind the paint tins.”'),
                mcq('ks3e-r2', 'Which detail best shows that the boat is precious to Grandad?', ['It is wrapped in a faded handkerchief and he lifts it gently', 'It is no longer than the narrator’s hand', 'It was made near the old school', 'It is sitting on the workbench'], 0, 'Wrapping the boat in a handkerchief and lifting it gently show that Grandad treats it with care.'),
                mcq('ks3e-r3', 'The simile “as though it might tear” suggests that the boat is —', ['fragile and needs care', 'too heavy to hold', 'newly bought', 'made of metal'], 0, 'Something that might tear is delicate and easily damaged, so the boat seems fragile.'),
                multi('ks3e-r4', 'Select ALL the statements that are true about the paper boat.', ['It is small enough to fit inside a shoebox', 'It was wrapped in a faded handkerchief', 'Grandad made it as a present for his brother', 'It is older than the narrator'], [0, 1, 3], 'The story says the boat is “no longer than my hand”, was wrapped in a handkerchief and is “older than you”. Grandad’s brother dared him to sail it; Grandad did not make it for his brother.'),
              ],
            }),
            pg('ks3e-r-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3e-rq1', 'Grandad’s brother kept the paper boat for sixty years.', false, 'Grandad says: “I’ve kept it sixty years.” He kept it, not his brother.'),
                mcq('ks3e-rq2', 'Which sentence best explains the effect of “Its folds were crisp as the day it was made”?', ['It shows that the boat has been looked after carefully', 'It shows that the boat was made yesterday', 'It shows that the boat is very large', 'It shows that Grandad dislikes the boat'], 0, 'After sixty years, crisp folds mean the boat has been kept safe and looked after carefully.'),
                fill('ks3e-rq3', 'Grandad’s boat never reached the bridge, because his mother rescued it from the [[1]].', [['brook', 'stream']], 'Grandad says his mother “waded in and fished it out”, so she rescued it from the brook behind the old school.'),
              ],
              blocks: [key('Retrieve the fact, infer from clues, then analyse the words. Always support your ideas with a quotation.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Reading checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks3e-rcp1', 'Which option is a retrieval question about the story?', ['What is the boat made of?', 'Why does the boat matter to Grandad?', 'How does the reader feel at the end?', 'What might the narrator do next?'], 0, 'A retrieval question asks for a fact written directly in the text. The text says it is a paper boat.'),
          fill('ks3e-rcp2', 'The narrator finds the boat wrapped in a faded [[1]].', [['handkerchief']], 'The text says: “wrapped in a faded handkerchief, lay a paper boat”.'),
          mcq('ks3e-rcp3', 'Which quotation best shows that Grandad is gentle with the boat?', ['“He lifted it gently, as though it might tear.”', '“It never got there.”', '“Your great-grandmother waded in and fished it out.”', '“Funny what you keep.”'], 0, 'The adverb “gently” and the simile “as though it might tear” show that he handles the boat with great care.'),
          multi('ks3e-rcp4', 'Select ALL the statements that are true about Grandad’s memory.', ['Grandad was seven when he sailed the boat', 'Grandad’s brother dared him to sail it to the bridge', 'Grandad’s mother marched both boys home', 'The boat reached the bridge safely'], [0, 1, 2], 'Grandad says “I was seven”, his brother “dared me to sail it to the bridge”, and his mother “marched us both home”. The boat “never got there”.'),
          written('ks3e-rcp5', 'Explain how the writer shows that the paper boat is important to Grandad. Use one quotation in your answer.', 2, [
            { text: 'A quotation that shows Grandad’s care, such as “wrapped in a faded handkerchief”, “lifted it gently, as though it might tear”, “I’ve kept it sixty years” or “said quietly”.', accepted: ['wrapped', 'handkerchief', 'gently', 'as though it might tear', 'sixty years', 'quietly', 'smiled'] },
            { text: 'An explanation of what the quotation shows, such as care, precious memories or childhood.', accepted: ['care', 'careful', 'precious', 'fragile', 'memories', 'memory', 'childhood', 'important', 'special', 'value', 'dear'] },
          ], 'The writer shows the boat is important because Grandad has “kept it sixty years” and it is “wrapped in a faded handkerchief”. He lifts it “gently, as though it might tear”, which shows he is careful with it. This suggests the boat holds precious memories of his childhood.', 'Give one quotation first, then explain what it shows about Grandad’s feelings.', { hint: 'Think about how Grandad holds the boat and how long he has kept it.' }),
        ],
      },
      booster: [
        mcq('ks3e-rb1', 'What does “infer” mean?', ['Work something out from clues in the text', 'Copy a sentence from the text', 'Count the words in a paragraph', 'Read only the title'], 0, 'Inference means working out an idea from clues in the text and your own knowledge.'),
        tf('ks3e-rb2', 'A short quotation can be better evidence than a long one.', true, 'A few well-chosen words that you can explain in detail often make the strongest evidence.'),
        fill('ks3e-rb3', 'Grandad’s brother dared him to sail the paper boat to the [[1]].', [['bridge', 'old bridge']], 'The text says: “My brother dared me to sail it to the bridge.”'),
      ],
    },
    {
      id: 'ks3-english-writing',
      title: 'Writing',
      strand: 'Writing',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan, draft and craft writing with a clear purpose and audience, from persuasive articles to vivid descriptions.',
      objectives: [
        'Write accurately, fluently and at length for a range of purposes and audiences.',
        'Plan, draft, edit and proofread writing.',
      ],
      skills: ['Planning for purpose and audience', 'Paragraph structure', 'Editing and proofreading'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks3e-writing',
          title: 'Writing with purpose: plan, draft, edit',
          subtitle: 'Make every paragraph count',
          objective: 'Plan and write a clear, well-structured paragraph for a chosen purpose and audience, then edit and proofread it.',
          minutes: 11,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason you are writing, such as to persuade, inform or entertain.' },
            { term: 'Audience', meaning: 'The person or people the writing is for.' },
            { term: 'Topic sentence', meaning: 'The first sentence of a paragraph, which introduces its main idea.' },
            { term: 'Proofread', meaning: 'Check your writing for spelling, punctuation and grammar mistakes.' },
          ],
          flashcards: [
            fc('What three things should you think about before you start writing?', 'Purpose (why), audience (who) and form (what kind of text).'),
            fc('What is the job of a topic sentence?', 'It introduces the main idea of the paragraph.'),
            fc('What is the difference between editing and proofreading?', 'Editing improves ideas, structure and word choice. Proofreading fixes spelling, punctuation and grammar.'),
          ],
          pages: [
            pg('ks3e-w-p1', 'teach', 'Purpose, audience and form', {
              tutorLine: 'Good writing starts before you write a single word. Decide why you are writing, who will read it, and what form your writing should take.',
              blocks: [
                p('Every piece of writing has a **purpose**, an **audience** and a **form**. If you know all three, your choices about words, sentences and paragraphs become much easier.'),
                table(['Purpose', 'What the writer wants to do', 'Typical form'], [
                  ['Persuade', 'Change the reader’s opinion or make them act', 'Speech, article, letter'],
                  ['Inform', 'Give clear facts about a subject', 'Report, guide, article'],
                  ['Entertain', 'Tell a story or create a mood', 'Short story, description, poem'],
                  ['Argue', 'Present a case and answer other views', 'Essay, speech, letter'],
                ]),
                p('A strong paragraph usually follows a clear pattern. Start with a **topic sentence** that gives your point. Then support it with **evidence** or an example. Next, **explain** how the evidence proves your point. Finally, **link** to the next idea.'),
                key('Plan first, then draft. After the draft, edit the content and proofread the spelling and punctuation. They are two different jobs.', 'Plan, draft, edit, proofread'),
                tip('Match your words to your audience. Writing for a school newsletter sounds different from a text to a friend.', 'Know your reader'),
              ],
            }),
            pg('ks3e-w-p2', 'example', 'From weak to strong', {
              blocks: [
                eg('Question: Improve this paragraph about school libraries.', [
                  'Weak version: “Libraries are good. They have books. You should go.”',
                  'Plan: point — libraries offer more than books. Evidence — free internet, a warm study space and quiet. Explanation — this helps pupils who study in a busy home.',
                  'Strong version: “School libraries offer far more than shelves of books. They provide free internet access, a warm study space and quiet for pupils who share a busy home. That is why every school should keep its library open at break.”',
                ], 'Strong writing: a clear point, specific evidence and an explanation.'),
                eg('Question: How do you make a description more vivid?', [
                  'Weak version: “The market was busy. There were lots of stalls and people.”',
                  'Choose precise verbs and nouns: instead of “busy”, try “overflowed”; instead of “stalls”, try “awning after awning of fruit”.',
                  'Strong version: “The market overflowed with colour. Awning after awning of fruit glistened in the drizzle while traders called out their prices.”',
                ], 'Precise words paint a picture in the reader’s mind.'),
                tip('Read your writing aloud in your head. If a sentence sounds clumsy, rewrite it.', 'Editing tip'),
              ],
            }),
            pg('ks3e-w-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on purpose, paragraphs and punctuation for writing.',
              questions: [
                mcq('ks3e-w1', 'A writer wants to persuade readers to walk to school. Which opening is best?', ['Imagine a morning with no traffic, only birdsong and fresh air — and you can help make it happen.', 'Walking is a type of moving from one place to another.', 'Many people walked to school in the past.', 'I do not like cars very much.'], 0, 'It addresses the reader directly, creates a vivid picture and states a clear aim. The other options are flat, vague or negative.'),
                mcq('ks3e-w2', 'What is the job of a topic sentence?', ['It introduces the main idea of the paragraph.', 'It gives the title of the whole essay.', 'It lists every source you used.', 'It ends the piece of writing.'], 0, 'A topic sentence tells the reader what the paragraph is about.'),
                order('ks3e-w3', 'Put the steps of a well-structured paragraph in the best order.', ['Give a clear point', 'Support it with evidence or an example', 'Explain how the evidence proves the point', 'Link to the next idea or paragraph'], [0, 1, 2, 3], 'A strong paragraph moves from point to evidence to explanation to link.'),
                fill('ks3e-w4', 'Writing that tries to change the reader’s opinion is called [[1]] writing.', [['persuasive']], 'Persuasive writing aims to change what the reader thinks or does.'),
                mcq('ks3e-w5', 'Which sentence uses a semicolon correctly?', ['The rain stopped; the match began.', 'The rain stopped; and the match began.', 'The rain stopped; because the match began.', 'The rain stopped, the match began;'], 0, 'A semicolon joins two independent clauses that are closely related. Do not put a conjunction such as “and” or “because” straight after the semicolon.'),
              ],
            }),
            pg('ks3e-w-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3e-wq1', 'It is best to edit and proofread your writing after you finish a first draft.', true, 'A first draft is rarely your best work. Editing improves your ideas and proofreading catches errors.'),
                mcq('ks3e-wq2', 'Which sentence begins with a fronted adverbial followed by a comma?', ['After the storm, the streets were flooded.', 'After the storm the streets, were flooded.', 'The streets were flooded after, the storm.', 'After, the storm the streets were flooded.'], 0, 'A fronted adverbial at the start of a sentence is followed by a comma: “After the storm, …”.'),
                fill('ks3e-wq3', 'The person or people a piece of writing is written for is called its [[1]].', [['audience']], 'The audience is the reader or listener the writing is aimed at.'),
              ],
              blocks: [key('Plan for purpose, audience and form. Build each paragraph with a point, evidence, explanation and link. Then edit and proofread.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Writing checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks3e-wcp1', 'A speech asking Year 9 pupils to join a sports club has which purpose and audience?', ['To persuade Year 9 pupils', 'To inform parents about exam results', 'To entertain teachers with a story', 'To describe a sports club’s history for its website'], 0, 'The speech asks a specific group of readers to do something, so its purpose is to persuade and its audience is Year 9 pupils.'),
          order('ks3e-wcp2', 'Put the writing process in the best order.', ['Plan your ideas and structure', 'Write a first draft', 'Check and improve the ideas and word choice', 'Proofread for spelling and punctuation'], [0, 1, 2, 3], 'Planning comes first, then drafting, then editing the content, then proofreading the mechanics.'),
          mcq('ks3e-wcp3', 'Which sentence is the clearest topic sentence for a paragraph about revision?', ['Revising in short, regular sessions helps your memory.', 'I like the colour blue.', 'Some pupils revise.', 'This paragraph is about revision and it has many words.'], 0, 'It makes a clear, specific point about revision that the rest of the paragraph can support.'),
          fill('ks3e-wcp4', 'The form of writing that is written to be spoken aloud to an audience is called a [[1]].', [['speech', 'talk']], 'A speech is written to be delivered aloud, so it often uses direct address and rhetorical questions.'),
          written('ks3e-wcp5', 'Write the opening two sentences of an article persuading readers to visit their local library.', 2, [
            { text: 'A persuasive opening, such as a question, direct address or a clear opinion.', accepted: ['imagine', 'you', 'your', 'should', 'why', 'visit', 'discover'] },
            { text: 'A clear link to the library and its benefits.', accepted: ['library', 'libraries', 'books', 'free', 'read', 'borrow', 'shelf', 'shelves'] },
          ], 'Imagine a place where the books are free, the internet is fast and the welcome is always warm. That place is your local library — and it is closer than you think.', 'Address the reader directly and state your opinion clearly.', { hint: 'Try starting with a question or an instruction to the reader.' }),
        ],
      },
      booster: [
        mcq('ks3e-wb1', 'What does “audience” mean?', ['The person or people the writing is for', 'The number of pages in a piece of writing', 'The first sentence of a paragraph', 'The title of an article'], 0, 'Your audience is the reader or listener you are writing for.'),
        tf('ks3e-wb2', 'A semicolon can join two closely related independent clauses.', true, 'For example: “The rain stopped; the match began.”'),
        fill('ks3e-wb3', 'The first sentence of a paragraph, which introduces its main idea, is called the [[1]] sentence.', [['topic']], 'The topic sentence tells the reader what the paragraph is about.'),
      ],
    },
    {
      id: 'ks3-english-gps',
      title: 'Grammar, punctuation and spelling',
      strand: 'Writing — transcription',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Build control of sentences and punctuation: simple, compound and complex sentences, semicolons, colons and apostrophes.',
      objectives: [
        'Consolidate and apply spelling rules, grammar and punctuation.',
        'Use complex sentences and a wide range of punctuation.',
      ],
      skills: ['Identifying clauses', 'Choosing punctuation for effect', 'Using apostrophes accurately'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks3e-gps',
          title: 'Grammar, punctuation and spelling: build better sentences',
          subtitle: 'Clauses, punctuation and apostrophes',
          objective: 'Recognise simple, compound and complex sentences, use a range of punctuation accurately and apply apostrophe rules.',
          minutes: 10,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Clause', meaning: 'A group of words that contains a subject and a verb.' },
            { term: 'Subordinate clause', meaning: 'A clause that adds information but cannot stand alone as a sentence.' },
            { term: 'Semicolon', meaning: 'A punctuation mark (;) that can join two closely related main clauses.' },
            { term: 'Apostrophe', meaning: 'A punctuation mark (’) used to show possession or a missing letter.' },
          ],
          flashcards: [
            fc('What is the difference between a main clause and a subordinate clause?', 'A main clause makes sense on its own. A subordinate clause adds information but cannot stand alone.'),
            fc('When do you use a colon?', 'To introduce an explanation, a list or a quotation.'),
            fc('When does “it’s” have an apostrophe?', 'Only when it is short for “it is” or “it has”. For possession, use “its” with no apostrophe.'),
          ],
          pages: [
            pg('ks3e-g-p1', 'teach', 'Clauses and sentence types', {
              tutorLine: 'Let’s look inside sentences. Once you can spot clauses, you can choose the best sentence type and punctuation for your meaning.',
              blocks: [
                p('Every sentence is built from **clauses**. A main clause contains a subject and a verb and makes sense alone. A subordinate clause adds extra information but cannot stand alone.'),
                table(['Sentence type', 'What it contains', 'Example'], [
                  ['Simple', 'One main clause', 'The bell rang.'],
                  ['Compound', 'Two main clauses joined by a coordinating conjunction (for, and, nor, but, or, yet, so)', 'The bell rang, and the pupils left.'],
                  ['Complex', 'A main clause plus at least one subordinate clause', 'When the bell rang, the pupils left.'],
                ]),
                p('Punctuation helps the reader follow your meaning. Learn the job of each mark instead of guessing.'),
                ul([
                  '**Comma:** after a fronted adverbial (“After the storm, …”) and around extra information.',
                  '**Semicolon:** between two closely related main clauses (“The rain stopped; the match began.”).',
                  '**Colon:** to introduce an explanation or a list (“She had one aim: to win.”).',
                  '**Apostrophe:** for possession (the pupils’ projects) or a missing letter (don’t, it’s = it is).',
                ]),
                key('Use **its** for possession and **it’s** for “it is” or “it has”. This is one of the most common errors in English.', 'Its or it’s?'),
              ],
            }),
            pg('ks3e-g-p2', 'example', 'Choosing the right sentence', {
              blocks: [
                eg('Join these two sentences with a semicolon: “The museum was closed. We walked to the park instead.”', [
                  'Check: each part is a main clause that makes sense alone.',
                  'Join them with a semicolon: “The museum was closed; we walked to the park instead.”',
                  'Do not add “and” or “but” straight after the semicolon.',
                ], 'The museum was closed; we walked to the park instead.'),
                eg('Turn “The team kept playing. The wind howled.” into a complex sentence.', [
                  'Choose a subordinating conjunction that shows the relationship: although, while, because, when.',
                  'Move the subordinate clause to the front and add a comma: “Although the wind howled, the team kept playing.”',
                ], 'Although the wind howled, the team kept playing.'),
                tip('A short simple sentence can be powerful after a long complex one. Vary your sentence lengths.', 'Style tip'),
              ],
            }),
            pg('ks3e-g-p3', 'practice', 'Your turn', {
              tutorLine: 'Choose the best answer for each question.',
              questions: [
                mcq('ks3e-g1', 'Which sentence is a complex sentence?', ['Although the wind howled, the team kept playing.', 'The bell rang and the pupils left.', 'The dog barked.', 'She ran fast, and she won.'], 0, '“Although the wind howled” is a subordinate clause, and “the team kept playing” is the main clause.'),
                fill('ks3e-g2', 'In “The museum, which opened in 1998, is free to enter”, the words “which opened in 1998” are a relative [[1]].', [['clause']], 'A relative clause begins with a relative pronoun such as which, who or that, and adds information about a noun.'),
                mcq('ks3e-g3', 'Which sentence uses the apostrophe correctly?', ['The pupils’ projects were displayed in the hall.', 'The pupil’s were displayed in the hall.', 'The pupils’s projects were displayed in the hall.', 'The pupils projects’ were displayed in the hall.'], 0, 'The projects belong to more than one pupil (plural), so the apostrophe goes after the s: pupils’ projects.'),
                mcq('ks3e-g4', 'In “She had one clear aim: to win.”, what job does the colon do?', ['It introduces the explanation of the aim.', 'It joins two unrelated sentences.', 'It shows that a letter is missing.', 'It replaces the need for a verb.'], 0, 'A colon introduces the words that explain or expand the first part of the sentence.'),
                tf('ks3e-g5', '“It’s” is short for “it is” or “it has”.', true, 'When you can replace “it’s” with “it is” or “it has”, the apostrophe is correct.'),
              ],
            }),
            pg('ks3e-g-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks3e-gq1', 'Choose the sentence with correct subject–verb agreement.', ['The bunch of keys was on the hook.', 'The bunch of keys were on the hook.', 'The bunch of keys are on the hook.'], 0, 'The subject is “bunch” (singular), not “keys”, so it takes the singular verb “was”.'),
                fill('ks3e-gq2', 'In “The quick fox jumped over the lazy dog”, the word “quick” is an [[1]].', [['adjective']], 'An adjective describes a noun. “Quick” describes the fox.'),
                mcq('ks3e-gq3', 'Which sentence is a compound sentence?', ['The bell rang, and the pupils left.', 'When the bell rang, the pupils left.', 'The pupils left the building.', 'The ringing bell.'], 0, 'A compound sentence joins two main clauses with a coordinating conjunction such as “and”.'),
              ],
              blocks: [key('Spot the clauses, choose the sentence type, then punctuate for meaning. Check every apostrophe: is it possession or a missing letter?', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Grammar, punctuation and spelling checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks3e-gcp1', 'Which sentence correctly joins two main clauses with a semicolon?', ['The museum was closed; we walked to the park instead.', 'The museum was closed; but we walked to the park instead.', 'Although the museum was closed; we walked to the park instead.', 'The museum was closed, we walked to the park instead;'], 0, 'A semicolon joins two independent clauses directly, with no conjunction such as “but” straight after it.'),
          fill('ks3e-gcp2', 'A group of words that contains a subject and a verb is called a [[1]].', [['clause']], 'A clause always contains a subject and a verb.'),
          mcq('ks3e-gcp3', 'Which sentence is punctuated correctly?', ['Before we left, we checked the map.', 'Before we left. we checked the map.', 'Before we left, we checked the map', 'Before, we left, we checked the map.'], 0, 'A fronted adverbial (“Before we left”) is followed by a comma, and the sentence ends with a full stop.'),
          multi('ks3e-gcp4', 'Select ALL the sentences that use apostrophes correctly.', ['Don’t forget your coat.', 'Its raining outside.', 'The dogs’ bowls were empty.', 'The dog’s bone was buried.'], [0, 2, 3], '“Don’t” is short for “do not”; the bowls belong to plural dogs; the bone belongs to one dog. “Its raining” should be “It’s raining” (it is raining).'),
          mcq('ks3e-gcp5', 'Which term describes a sentence that contains one main clause and at least one subordinate clause?', ['Complex', 'Simple', 'Compound', 'Exclamatory'], 0, 'A complex sentence has a main clause plus one or more subordinate clauses.'),
        ],
      },
      booster: [
        mcq('ks3e-gb1', 'Which punctuation mark introduces an explanation or a list?', ['Colon', 'Semicolon', 'Apostrophe', 'Hyphen'], 0, 'A colon introduces an explanation, a list or a quotation.'),
        tf('ks3e-gb2', 'A compound sentence joins two main clauses with a conjunction such as “and” or “but”.', true, 'For example: “The bell rang, and the pupils left.”'),
        fill('ks3e-gb3', 'In “She ran quickly”, the word “quickly” is an [[1]].', [['adverb']], 'An adverb describes a verb. “Quickly” tells us how she ran.'),
      ],
    },
    {
      id: 'ks3-english-spoken',
      title: 'Spoken English',
      strand: 'Spoken language',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and deliver clear presentations, listen actively and take part in structured debates.',
      objectives: [
        'Speak confidently in different contexts, including presentations and debate.',
        'Listen and respond appropriately to others.',
      ],
      skills: ['Structuring a presentation', 'Active listening', 'Debating politely'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks3e-spoken',
          title: 'Spoken English: present, discuss and debate',
          subtitle: 'Speak clearly and listen well',
          objective: 'Plan and deliver a clear short presentation, listen actively and disagree politely in a structured debate.',
          minutes: 10,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Register', meaning: 'The style of language you choose to suit the situation, audience and purpose.' },
            { term: 'Signposting', meaning: 'Saying phrases such as “Firstly” or “Finally” to show the audience where you are in a talk.' },
            { term: 'Motion', meaning: 'The statement that the two sides of a debate argue for and against.' },
            { term: 'Active listening', meaning: 'Paying full attention to a speaker and checking that you understand their point.' },
          ],
          flashcards: [
            fc('What is register?', 'The style of language you choose to suit the situation, audience and purpose.'),
            fc('What is a motion in a debate?', 'The statement that the two sides argue for and against.'),
            fc('Give one signpost phrase for a presentation.', 'For example: “Firstly…”, “Moving on to my second point…”, “In conclusion…”.'),
          ],
          pages: [
            pg('ks3e-s-p1', 'teach', 'Structure a presentation', {
              tutorLine: 'Speaking well is a skill you can plan. Every strong presentation has a clear structure: a hook, your main points with evidence, and a clear ending.',
              blocks: [
                p('A good presentation starts with one sentence that states your **main message**. Then you develop two or three points, and each point is supported by **evidence** or an example.'),
                ol([
                  '**Hook:** open with a question, a surprising fact or a short story.',
                  '**Main point:** state your message clearly.',
                  '**Evidence:** give a fact, example or reason for each point.',
                  '**Signpost:** use “Firstly…”, “Secondly…”, “Finally…” so the audience can follow.',
                  '**Conclusion:** repeat your main message in a memorable sentence.',
                ]),
                p('Your **register** is the style of language you choose. With friends you may speak informally. In a formal presentation or debate, use standard English, avoid slang and reduce fillers such as “um” and “like”.'),
                key('Active listening means hearing the speaker, checking your understanding and responding politely. Summarise their point before you reply.', 'Listen to respond, not just to react'),
              ],
            }),
            pg('ks3e-s-p2', 'example', 'A one-minute talk, planned', {
              blocks: [
                eg('Task: speak for one minute on why break times matter.', [
                  'Main message: break times help pupils learn better in the next lesson.',
                  'Hook: “When was the last time you felt refreshed after sitting still for two hours?”',
                  'Point 1: fresh air and movement wake up the brain. Signpost: “Firstly, …”',
                  'Point 2: break time builds friendships and teamwork. Signpost: “Secondly, …”',
                  'Conclusion: “So let’s protect break time — it is part of learning, not a break from it.”',
                ], 'A clear message, two points and a memorable ending.'),
                eg('Disagree politely in a debate.', [
                  'Weak: “That’s wrong. You don’t know what you’re talking about.”',
                  'Strong: “I see your point about cost, but the evidence on recycling suggests the plan would save money within two years.”',
                  'Notice: you recognise the other view, then give a reason or evidence for your own.',
                ], 'I see your point, but the evidence suggests otherwise.'),
                tip('Pause in the right places. A short silence after an important point helps the audience take it in.', 'Delivery tip'),
              ],
            }),
            pg('ks3e-s-p3', 'practice', 'Your turn', {
              tutorLine: 'Answer these questions about planning a talk, listening and taking part in a debate.',
              questions: [
                mcq('ks3e-s1', 'You are presenting to your class. Which opening is clearest?', ['Today I will explain why school libraries should stay open late — and how it could help every pupil.', 'Um, so, libraries, yeah, they are a thing.', 'I forgot what I was going to say.', 'Libraries are old and they have books.'], 0, 'It states the topic and the main message clearly and addresses the audience.'),
                mcq('ks3e-s2', 'Which of these is an active listening skill?', ['Summarising the speaker’s point back to them to check you understood', 'Planning your reply while the speaker is still talking', 'Interrupting to correct small mistakes', 'Looking away so you do not get distracted'], 0, 'Active listeners give their full attention and check their understanding.'),
                order('ks3e-s3', 'Put a structured presentation in the best order.', ['Hook the audience with a question or fact', 'State your main point', 'Give evidence for your point', 'Explain what the evidence shows', 'End with a clear message'], [0, 1, 2, 3, 4], 'A strong talk opens with a hook, states its message, supports it with evidence and explanation, and ends clearly.'),
                fill('ks3e-s4', 'The statement being argued in a debate is called the [[1]].', [['motion']], 'In a debate, one side proposes the motion and the other side opposes it.'),
                mcq('ks3e-s5', 'Which phrase politely disagrees with a speaker?', ['I see your point, but the evidence suggests otherwise.', 'That is completely wrong.', 'You make no sense.', 'Whatever you say.'], 0, 'It acknowledges the other person’s view and then gives a reason for disagreeing.'),
              ],
            }),
            pg('ks3e-s-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3e-sq1', 'You should change your register to suit your audience and purpose.', true, 'Register is the style of language you choose. A formal speech needs a more formal register than a chat with friends.'),
                mcq('ks3e-sq2', 'Which phrase is the best signpost for a formal speech?', ['Firstly, let us consider the evidence.', 'Yeah, so, like, anyway…', 'Stuff like that, you know?', 'Whatever happened next was weird.'], 0, '“Firstly, let us consider the evidence” is clear, formal and tells the audience where they are in the argument.'),
                fill('ks3e-sq3', 'The style of language you choose for a situation is called your [[1]].', [['register']], 'Register means the level of formality and the type of language suited to the situation.'),
              ],
              blocks: [key('Plan a hook, clear points with evidence, signposts and a strong ending. Listen actively and disagree with reasons, not insults.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Spoken English checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks3e-scp1', 'Which is the best final sentence for a presentation about saving water?', ['So next time you brush your teeth, turn off the tap — every drop counts.', 'Anyway, that is all I have to say about water.', 'Water is wet and it comes from taps.', 'I have run out of things to say.'], 0, 'It repeats the main message in a memorable way and calls the audience to act.'),
          order('ks3e-scp2', 'Put the parts of a debate speech in the best order.', ['State the motion and which side you are on', 'Give your first argument with evidence', 'Respond to the other side’s point', 'Summarise your case'], [0, 1, 2, 3], 'A debate speech starts with your position, gives evidence, answers the other side and ends with a summary.'),
          multi('ks3e-scp3', 'Select ALL the examples of active listening.', ['Looking at the speaker', 'Summarising their point to check you understood', 'Asking a polite question about their evidence', 'Interrupting before they finish'], [0, 1, 2], 'Active listening includes attention, checking understanding and polite questions. Interrupting shows you are not listening properly.'),
          fill('ks3e-scp4', 'Saying “Firstly…”, “Secondly…” and “Finally…” in a presentation is called [[1]].', [['signposting', 'signpost']], 'Signposts are phrases that show the audience the structure of your talk.'),
          written('ks3e-scp5', 'Explain one way a speaker can make a presentation clear for the audience.', 2, [
            { text: 'Names a clear technique, such as signposting, a clear structure, eye contact, pausing or a suitable register.', accepted: ['signpost', 'structure', 'eye contact', 'register', 'pace', 'pause', 'pausing', 'firstly', 'secondly', 'conclusion', 'volume', 'points', 'main point'] },
            { text: 'Explains how the technique helps the audience follow or remember the talk.', accepted: ['follow', 'understand', 'remember', 'clear', 'easier', 'audience', 'main point', 'message', 'attention', 'absorb'] },
          ], 'A speaker can use signposting, such as saying “Firstly…, Secondly…, Finally…”. This helps the audience follow the order of the points and remember the main message.', 'Name one technique, then say how it helps the listener.', { hint: 'Think about how a speaker shows the order of their points.' }),
        ],
      },
      booster: [
        mcq('ks3e-sb1', 'What is a hook in a presentation?', ['An opening that grabs the audience’s attention', 'The final sentence of a speech', 'A note the speaker reads from', 'A type of microphone'], 0, 'A hook is an opening question, fact or short story that makes the audience want to listen.'),
        tf('ks3e-sb2', 'In a debate, it is good practice to interrupt the other speaker whenever you disagree.', false, 'Active listening means letting the speaker finish, then responding politely with your reasons.'),
        fill('ks3e-sb3', 'A formal talk given to an audience is called a [[1]].', [['presentation', 'speech', 'talk']], 'A presentation is a talk in which a speaker shares information or persuades an audience.'),
      ],
    },
  ],
});
