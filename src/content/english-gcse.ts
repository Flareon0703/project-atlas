import { course, eg, extended, fc, fill, key, mcq, multi, ol, order, p, pg, quote, REVIEW_DATE, table, tf, tip, ul, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-english-language', 'edexcel-gcse-english-language', 'ocr-gcse-english-language'];
const SPEC_REFS = (aqa: string, edexcel: string, ocr: string) => ({ 'aqa-gcse-english-language': aqa, 'edexcel-gcse-english-language': edexcel, 'ocr-gcse-english-language': ocr });

const EXTRACT = 'The storm arrived at dusk. It rattled the windows and clawed at the shutters. Inside, the old house swallowed the last of the light. Amara pulled her coat tight and told herself the creak on the stairs was only the wind.';

export const engKs4English: Course = course({
  id: 'eng-ks4-english',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'english',
  title: 'GCSE English Language',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Language analysis for GCSE: how writers choose words, and how to explain their effects using evidence. Mapped to AQA, Pearson Edexcel and OCR.',
  tutorId: 'lex',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-english-language-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'gcse-language-analysis',
      title: 'Analysing language',
      strand: 'Reading — analysing writers’ choices',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on denotation and connotation, and on building clear, evidence-based analysis of a writer’s language.',
      objectives: [
        'Explain the difference between denotation and connotation.',
        'Analyse how a writer’s choice of words creates effects and meanings.',
        'Support analysis with short, precise quotations and explain their effect on the reader.',
      ],
      skills: ['Close reading', 'Selecting evidence', 'Analytical writing', 'Using subject terminology'],
      specRefs: SPEC_REFS('Reading: critical reading and comprehension — explain, comment on and analyse how writers use language', 'Reading: analysing language, form and structure and explaining their effects on the reader', 'Reading: explain, comment on and analyse how writers use language and structure'),
      lessons: [
        {
          id: 'gcse-word-choice',
          title: 'Word choice and connotations',
          subtitle: 'What words suggest',
          objective: 'Explain the difference between denotation and connotation, and analyse what a chosen word suggests.',
          minutes: 9,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Denotation', meaning: 'The literal, dictionary meaning of a word.' },
            { term: 'Connotation', meaning: 'The ideas, feelings or images a word suggests beyond its literal meaning.' },
            { term: 'Analyse', meaning: 'To examine something closely and explain how and why it works.' },
          ],
          flashcards: [fc('What is denotation?', 'The literal, dictionary meaning of a word.'), fc('What is connotation?', 'The ideas or feelings a word suggests beyond its literal meaning.'), fc('What does “clawed” suggest about the wind?', 'Threatening, animal-like, violent — as if it is attacking the house.')],
          pages: [
            pg('el1-p1', 'teach', 'Two layers of meaning', {
              tutorLine: 'Hey, I’m Lex! Strong analysis starts with a single word. Let’s see how much a word can carry.',
              blocks: [
                p('Every word has a **denotation**: its literal, dictionary meaning. Many words also have a **connotation**: the ideas and feelings they suggest.'),
                quote('The wind clawed at the shutters.', 'An original example'),
                p('The **denotation** of “clawed” is “scratched with claws”. But the **connotation** is more powerful: claws belong to a predator. “Clawed” makes the wind sound violent, animal-like and threatening, as if it is attacking the house.'),
                ul(['Choose a specific word or phrase from the text.', 'State its literal meaning or the technique being used.', 'Explain what ideas or feelings it suggests.', 'Link this to the mood, character or theme.']),
                key('A writer chooses one word instead of many others. Your job is to explain what that choice suggests.', 'Analysis mindset'),
              ],
            }),
            pg('el1-p2', 'example', 'Zooming in on a word', {
              blocks: [
                eg('“The old house swallowed the last of the light.”', ['Denotation: “swallowed” means took something in whole.', 'Connotation: swallowing is what a living creature does, and it is greedy and final.', 'Effect: the house seems alive and hungry, like a monster. It takes away the light completely, which creates a dark, sinister mood.'], 'The house is personified as a hungry creature, making it feel threatening.'),
                eg('“Amara told herself the creak on the stairs was only the wind.”', ['“Told herself” suggests she is trying to convince herself.', 'That implies she does not fully believe it — she is uneasy or frightened.'], 'The phrase suggests Amara is trying to calm her own fear.'),
                tip('Avoid saying a word is “effective”. Instead, explain what it suggests and why that matters. “Effective” does not explain anything.', 'Avoid this'),
              ],
            }),
            pg('el1-p3', 'practice', 'Your turn', {
              questions: [
                mcq('el1-p1q', 'What does the word “clawed” suggest about the wind?', ['It is threatening and animal-like', 'It is gentle and warm', 'It is quiet and calm', 'It is friendly and playful'], 0, '“Clawed” suggests sharp, attacking, animal-like movement, making the wind seem threatening.'),
                multi('el1-p2q', 'Select ALL the words that have a threatening connotation.', ['snarled', 'shrieked', 'glided', 'slithered'], [0, 1, 3], '“Snarled”, “shrieked” and “slithered” all carry uneasy or dangerous associations. “Glided” is smoother and more neutral.'),
                written('el1-p3q', 'Explain what the word “swallowed” suggests in the sentence “The old house swallowed the last of the light.”', 2, [
                  { text: 'It suggests the house takes in or consumes the light completely, as if it has taken it whole.', accepted: ['consum', 'takes in', 'take in', 'took in', 'whole', 'greedy'] },
                  { text: 'It gives the house living, animal-like or monstrous qualities (personification), making it seem threatening.', accepted: ['alive', 'living', 'animal', 'monster', 'personif', 'sinister', 'threatening', 'hungry'] },
                ], '“Swallowed” suggests the house takes in the light completely, as a creature would swallow food. This personifies the house as alive and hungry, making it feel dark and threatening.', 'Explain the literal idea first, then the feeling or image it creates.', { hint: 'Think about what living things swallow.' }),
              ],
            }),
            pg('el1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('el1-q1', 'Denotation is the literal, dictionary meaning of a word.', true, 'Denotation is the literal meaning; connotation is what the word suggests.'),
                mcq('el1-q2', 'Which sentence creates the most threatening mood?', ['The shadows crept across the floor like reaching fingers.', 'The sun warmed the garden.', 'Leaves drifted gently down.', 'The kettle hummed softly.'], 0, '“Crept” and “reaching fingers” suggest something sneaking up to grab you, creating a threatening mood.'),
              ],
              blocks: [key('Denotation is what a word means. Connotation is what it suggests. Analyse the suggestion.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-explaining-effects',
          title: 'Explaining effects with evidence',
          subtitle: 'Quote, explain, effect',
          objective: 'Write a clear analysis that uses a short quotation, explains the writer’s choice and describes the effect on the reader.',
          minutes: 10,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Personification', meaning: 'Giving non-human things human or living qualities, such as a house that “swallows” light.' },
            { term: 'Effect', meaning: 'The impression or feeling created in the reader.' },
            { term: 'Embed', meaning: 'To place a short quotation inside your own sentence.' },
          ],
          flashcards: [fc('What are the steps of a strong language analysis?', 'Idea → short quotation → meaning/technique → effect on reader → link to the question.'), fc('What is personification?', 'Giving a non-human thing human or living qualities.')],
          pages: [
            pg('el2-p1', 'teach', 'A structure that works', {
              tutorLine: 'A strong analysis answer is not longer, it is clearer. Use this simple structure every time.',
              blocks: [
                quote(EXTRACT, 'An original extract'),
                ol(['Make a **point** that answers the question.', 'Choose a **short quotation** (two or three words is enough).', 'Name the **word or technique** and explain what it suggests.', 'Describe the **effect** on the reader.', '**Link** back to the question or the mood of the whole text.']),
                eg('Model paragraph', ['The writer presents the storm as a dangerous, living threat. The wind “clawed at the shutters”, a verb that suggests sharp, animal-like attacks.', 'The word “clawed” also makes the storm sound determined, as if it is trying to break in.', 'This creates tension for the reader, who feels that Amara is trapped inside while something aggressive is outside.', 'The verb choice therefore builds a threatening atmosphere from the very first sentence.'], 'Clear structure, short quotations, explained effects.'),
                key('Short quotations are better than long ones. Quote only the words you will analyse.', 'Quote precisely'),
              ],
            }),
            pg('el2-p2', 'example', 'Building analysis from a word', {
              blocks: [
                eg('“swallowed the last of the light”', ['“Swallowed” is a verb that normally describes a living creature eating something whole.', 'Here the house is personified as a hungry, monstrous thing, so the light seems to be eaten and gone for good.', 'The word “last” adds a sense of finality and darkness, which increases the tension.'], 'Effect: the house feels alive and threatening, and darkness closes in on Amara.'),
                tip('Useful phrases for explaining effects: “This suggests…”, “This creates a sense of…”, “The reader feels…”, “It makes the reader think that…”.', 'Useful phrases'),
                ul(['“only the wind” — “only” suggests Amara is trying to reassure herself but does not sound convinced.', '“pulled her coat tight” — tightening her coat hints at both the cold and her fear, as if protecting herself.']),
              ],
            }),
            pg('el2-p3', 'practice', 'Your turn', {
              questions: [
                mcq('el2-p1q', 'Which sentence is the best use of evidence?', ['The verb “rattled” suggests the storm is shaking the house and disturbing its calm.', 'The writer uses lots of interesting words to make it sound good.', 'The windows rattle a lot, which is effective.', 'The storm is very scary and makes the reader scared.'], 0, 'The first option quotes a specific word and explains its effect. The others are vague or give no evidence.'),
                multi('el2-p2q', 'Select ALL the features of a strong analysis paragraph.', ['A short, precise quotation', 'An explanation of what a specific word suggests', 'The effect on the reader', 'A full summary of the whole story'], [0, 1, 2], 'Strong analysis quotes briefly, explains a word’s suggestion and explains the effect. Retelling the story is not analysis.'),
                written('el2-p3q', 'How does the writer use language to suggest that the storm is dangerous? Write about one word or phrase.', 3, [
                  { text: 'Quotes a relevant word or phrase, such as “rattled”, “clawed” or “swallowed”.', accepted: ['rattled', 'clawed', 'swallowed', 'arrived at dusk', 'storm'] },
                  { text: 'Explains what the word suggests, such as violence, animal-like attack or loss of light.', accepted: ['violent', 'animal', 'attack', 'threat', 'danger', 'predator', 'consum', 'whole', 'hungry', 'shook', 'shaking', 'consumed'] },
                  { text: 'Describes the effect on the reader: creates tension, fear or a sense of being trapped.', accepted: ['tension', 'fear', 'scared', 'trapped', 'uneasy', 'terror', 'suspense', 'atmosphere', 'reader feels'] },
                ], 'The writer describes the storm as if it is a violent animal: the wind “clawed at the shutters”. The verb “clawed” suggests sharp, attacking movement, as though the storm is a predator trying to get inside. This creates tension for the reader, who feels that the house is under attack and that Amara is trapped inside during a dangerous storm.', 'Quote a word, explain what it suggests, then say how it makes the reader feel.', { hint: 'Use the structure: word → suggestion → effect.' }),
              ],
            }),
            pg('el2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('el2-q1', 'A strong analysis answer should quote every sentence of the extract.', false, 'Strong analysis uses short, carefully chosen quotations, not the whole text.'),
                mcq('el2-q2', 'What is personification?', ['Giving a non-human thing human or living qualities', 'Repeating the same word at the start of sentences', 'Comparing two things using “like” or “as”', 'Using words that imitate sounds'], 0, 'Personification gives non-human things human or living qualities, such as a house that “swallows” light.'),
              ],
              blocks: [key('Point → short quotation → word or technique → what it suggests → effect on the reader → link.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Analysing language checkpoint',
        passMark: 0.65,
        minutes: 15,
        questions: [
          mcq('elcp-1', 'What is the connotation of a word?', ['The ideas or feelings it suggests beyond its literal meaning', 'Its dictionary meaning', 'The number of letters in it', 'The sentence it is written in'], 0, 'Connotation is what a word suggests; denotation is its literal meaning.'),
          fill('elcp-2', 'Giving a house human or living qualities, such as swallowing light, is called [[1]].', [['personification', 'personifying']], 'Personification gives non-human things human or living qualities.'),
          mcq('elcp-3', 'Which quotation best supports the idea that the storm is aggressive?', ['“clawed at the shutters”', '“arrived at dusk”', '“pulled her coat tight”', '“only the wind”'], 0, '“Clawed” suggests sharp, animal-like attack, which supports the idea of aggression.'),
          multi('elcp-4', 'Select ALL the phrases that create a sense of tension in the extract.', ['“rattled the windows”', '“swallowed the last of the light”', '“The storm arrived at dusk.”', '“the creak on the stairs”'], [0, 1, 3], 'Rattling windows, light being swallowed and the creak on the stairs all add unease or tension. The time of day alone is neutral.'),
          mcq('elcp-5', 'Which sentence explains an effect rather than retelling the story?', ['The verb “swallowed” personifies the house and makes it seem hungry and threatening.', 'Then the house swallowed the light and Amara put on her coat.', 'The writer uses a verb in the sentence about the house.', 'The extract is about a storm in the evening.'], 0, 'The first sentence explains how the verb creates a threatening effect. The others retell, label or summarise.'),
          tf('elcp-6', 'Explaining that a word is “effective” is enough for top-level analysis.', false, 'You must explain what the word suggests and what effect it creates, not just call it effective.'),
          written('elcp-7', 'Explain what “told herself” suggests about Amara in the sentence “Amara pulled her coat tight and told herself the creak on the stairs was only the wind.”', 2, [
            { text: 'It suggests she is trying to convince or reassure herself.', accepted: ['convince', 'reassure', 'persuade', 'calm', 'trying to believe'] },
            { text: 'This implies she is uneasy or frightened and does not fully believe the creak was only the wind.', accepted: ['uneasy', 'frightened', 'scared', 'afraid', 'fear', 'worried', 'nervous', 'not convinced', 'doubt'] },
          ], '“Told herself” suggests Amara is trying to convince herself that the noise was only the wind. This implies she is uneasy and does not fully believe it, so the reader senses that she is frightened.', 'Explain what the phrase suggests and what that tells us about her feelings.'),
          extended('elcp-8', 'How does the writer use language to create a tense atmosphere in this extract?\n\n“The storm arrived at dusk. It rattled the windows and clawed at the shutters. Inside, the old house swallowed the last of the light. Amara pulled her coat tight and told herself the creak on the stairs was only the wind.”', 6, [
            { level: 'Level 1 · Simple', marks: 2, descriptor: 'Makes a simple comment about the language with a quotation.', signals: ['clawed', 'rattled', 'swallowed', 'wind', 'storm', 'dark'] },
            { level: 'Level 2 · Some analysis', marks: 4, descriptor: 'Explains the effect of chosen words with some use of terminology, such as personification or verbs.', signals: ['suggests', 'personification', 'verb', 'implies', 'effect', 'reader'] },
            { level: 'Level 3 · Clear analysis', marks: 6, descriptor: 'Analyses several words closely, explains effects on the reader and links them to tension throughout.', signals: ['tension', 'threatening', 'monster', 'hungry', 'trapped', 'uneasy', 'predator', 'creates a sense'] },
          ], 'The writer creates tension by making the storm seem alive and aggressive. The wind “clawed at the shutters” — the verb “clawed” suggests sharp, animal-like attacks, as though a predator is trying to force its way in. This makes the house feel unsafe. Inside, the house itself “swallowed the last of the light”, personifying the house as a hungry creature and suggesting that all the light has gone for good. The darkness increases the reader’s sense of danger. Finally, “told herself” suggests Amara is trying to convince herself that the creak “was only the wind”; because she sounds unconvinced, the reader feels her fear and expects something to be there. The writer therefore builds tension through threatening verbs, personification and hints of Amara’s fear.', 'Write two or three short paragraphs. In each, quote a word or phrase, explain what it suggests, and say how it makes the reader feel. Aim for at least 80 words.', 'This is auto-marked as an indicative guide. Compare your answer with the level descriptors and model answer, and check your own work like an examiner.'),
        ],
      },
      booster: [
        mcq('elb-1', 'What is the literal, dictionary meaning of a word called?', ['Denotation', 'Connotation', 'Personification', 'Effect'], 0, 'Denotation is the literal meaning.'),
        mcq('elb-2', 'Which word suggests the wind is attacking the house?', ['clawed', 'blew', 'moved', 'came'], 0, '“Clawed” suggests sharp, animal-like attack.'),
        fill('elb-3', 'Quote only the few words that you will [[1]].', [['analyse', 'explain', 'explore']], 'Choose a short quotation and explain those exact words.'),
        tf('elb-4', 'The effect on the reader is an important part of an analysis answer.', true, 'Always explain how the writer’s choice makes the reader feel or think.'),
      ],
    },
    {
      id: 'gcse-english-writing',
      title: 'Writing: creative and transactional writing',
      strand: 'Writing',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write imaginative and transactional texts. Lessons cover purpose, audience, register, structure and technical accuracy.',
      objectives: [
        'Communicate clearly, effectively and imaginatively, selecting and adapting tone, style and register.',
        'Use vocabulary, sentence structures and punctuation accurately for effect.',
      ],
      skills: ['Planning for purpose and audience', 'Descriptive and narrative writing', 'Transactional writing', 'Proofreading for technical accuracy'],
      specRefs: SPEC_REFS('Writing: write accurately, fluently and with awareness of audience; use a range of vocabulary and sentence structures', 'Writing: produce clear and coherent text, adapting for purpose and audience', 'Writing: communicate clearly and imaginatively, using accurate grammar, punctuation and spelling'),
      lessons: [
        {
          id: 'g4e-creative-transactional',
          title: 'Writing with purpose: creative and transactional',
          subtitle: 'Adapt your voice to the task',
          objective: 'Plan and write imaginative and transactional texts that suit a clear purpose and audience.',
          minutes: 12,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'What a text is trying to do, such as describe, narrate, argue or persuade.' },
            { term: 'Audience', meaning: 'The person or group the text is written for.' },
            { term: 'Register', meaning: 'The level and style of language chosen to suit a purpose and audience.' },
            { term: 'Transactional writing', meaning: 'Non-fiction writing with a clear real-world purpose, such as a letter, article or speech.' },
          ],
          flashcards: [
            fc('What does “register” mean in writing?', 'The level and style of language suited to the purpose and audience, such as formal or informal.'),
            fc('Name three things to decide before you start writing.', 'The purpose, the audience and the form (or structure) of the text.'),
            fc('Give two ways to make a description vivid.', 'Use precise verbs and adjectives, and include sensory details such as sights, sounds and smells.'),
          ],
          pages: [
            pg('g4e-w-p1', 'teach', 'Purpose, audience and form', {
              tutorLine: 'Hi, I’m Lex! Before you write a single sentence, decide who you are writing for and why. Everything else follows from that.',
              blocks: [
                p('Every writing task asks you to write for a **purpose** and an **audience**. The purpose is what you want to achieve. The audience is who will read it. Together they decide your **register**: the level and style of language you use.'),
                table(['Purpose', 'What the writer does', 'Typical form'], [
                  ['Describe', 'Paints a picture with sensory detail', 'Descriptive paragraph or story opening'],
                  ['Narrate', 'Tells a story with a clear sequence of events', 'Short story or narrative extract'],
                  ['Argue', 'Presents a clear viewpoint with reasons and evidence', 'Essay, speech or article'],
                  ['Persuade', 'Tries to change the reader’s view or make them act', 'Speech, article or letter'],
                  ['Inform or explain', 'Makes a topic clear and interesting', 'Article, leaflet or report'],
                ]),
                p('**Transactional writing** means non-fiction texts such as letters, articles, speeches, essays and leaflets. A formal letter to a council needs a polite, serious register. A speech to classmates can be lively and direct, but it still needs control.'),
                ul(['**Plan:** spend a few minutes choosing your ideas and their order.', '**Open with impact:** begin in the middle of the action or with a striking image.', '**Paragraph for a reason:** each paragraph should have one clear focus.', '**Vary sentences:** mix short, sharp sentences with longer, descriptive ones.'],),
                key('Purpose → Audience → Register → Structure. Decide these before you write.', 'Plan first'),
              ],
            }),
            pg('g4e-w-p2', 'example', 'Model openings', {
              blocks: [
                eg('Descriptive opening (purpose: describe; audience: exam reader)', ['“The market woke slowly. First came the clatter of shutters, then the sharp smell of coffee and wet canvas.”', 'The short first sentence sets the scene. “Clatter” and “sharp” appeal to sound and smell.', '“A river of elbows, umbrellas and raised voices” uses a metaphor to suggest a busy, flowing crowd.'], 'It begins in the middle of the scene, using sensory details rather than telling the reader it was busy.'),
                eg('Transactional opening (purpose: persuade; audience: local councillors)', ['“Imagine a town where every child can walk to a library. Now imagine the opposite: closed doors, empty shelves and a ten-minute bus ride to the nearest book.”', 'Direct address (“Imagine”) involves the reader at once.', 'The contrast between the two futures makes the argument vivid.', 'The tone is formal enough for a council meeting but still engaging.'], 'It uses direct address and contrast while keeping a controlled, persuasive register.'),
                tip('A good opening does not have to be a question. A surprising fact, a short sentence or a vivid image can hook the reader just as well.', 'Exam tip'),
              ],
            }),
            pg('g4e-w-p3', 'practice', 'Your turn', {
              tutorLine: 'Read each question carefully. Think about purpose, audience and register every time.',
              questions: [
                mcq('g4e-w-1', 'Which sentence would suit a formal letter to a council about a new library?', ['I am writing to ask the council to reconsider its decision to close Elm Road Library.', 'Hey, you can’t shut our library, no way!', 'The library is dead good and you should keep it.', 'So basically the library thing is a bit rubbish.'], 0, 'The first sentence uses formal, polite vocabulary and a clear statement of purpose. The others use informal language that does not suit a council letter.'),
                multi('g4e-w-2', 'Select ALL the features you would expect in a persuasive speech.', ['A clear viewpoint stated early', 'Direct address to the audience, using words such as “we” and “you”', 'Rhetorical questions', 'Footnotes listing academic sources on every page'], [0, 1, 2], 'A persuasive speech states its viewpoint clearly, addresses the audience directly and often uses rhetorical questions. Academic footnotes belong in an essay, not a speech.'),
                order('g4e-w-3', 'Put the stages of a successful writing task into the best order.', ['Decide on the purpose, audience and form.', 'Plan the structure and key ideas.', 'Write an opening that suits the form.', 'Develop ideas with precise vocabulary and varied sentences.', 'Proofread for spelling, punctuation and grammar.'], [0, 1, 2, 3, 4], 'Planning before writing and proofreading at the end gives the strongest result.'),
                fill('g4e-w-4', 'The level and style of language you choose for a particular audience is called the [[1]].', [['register', 'tone']], 'Register is the level and style of language suited to the purpose and audience.'),
                written('g4e-w-5', 'Write the opening paragraph of an article that persuades readers to use their local library. Aim for 40–60 words.', 3, [
                  { text: 'A viewpoint that clearly persuades the reader.', accepted: ['library', 'read', 'book', 'visit', 'free', 'join'] },
                  { text: 'At least one persuasive technique, such as direct address, a rhetorical question or a benefit for the reader.', accepted: ['you', 'imagine', 'why not', 'discover', 'free', 'why', 'your'] },
                  { text: 'Sentences that are mostly accurate and suit an article for a general audience.', accepted: ['library', 'books', 'reading'] },
                ], 'Why not step into your local library this weekend? Behind the glass doors you will find warm rooms, free internet, friendly staff and thousands of books waiting to be borrowed. Whether you love thrillers, comics, history or simply a quiet place to study, there is a shelf for you. Best of all, joining is free and takes minutes. Come in, discover something new and bring a friend.', 'Persuade the reader with a clear viewpoint, direct address and at least one benefit. Check your punctuation.', { hint: 'Start with a question or a direct instruction to the reader.' }),
              ],
            }),
            pg('g4e-w-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4e-w-q1', 'Transactional writing includes letters, articles and speeches written for a clear purpose.', true, 'Transactional writing is non-fiction written for a real purpose and audience, such as a letter, article or speech.'),
                mcq('g4e-w-q2', 'Which sentence is closest to the formal register needed for a report?', ['The survey shows that 62% of pupils walk to school.', 'Loads of kids walk, it’s dead easy.', 'Walking is ace and everyone does it.', 'You won’t believe what kids do on the way to school!'], 0, 'The first sentence is factual and formal. The others use slang, exaggeration or informal address.'),
              ],
              blocks: [key('Decide purpose and audience, plan your structure, choose vocabulary and sentences to fit, then proofread.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Writing checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('g4e-wcp-1', 'What does “register” mean in writing?', ['The level and style of language suited to the audience and purpose', 'The number of paragraphs in a text', 'The spelling of technical words', 'The time you spend planning'], 0, 'Register is the level and style of language chosen to suit the purpose and audience.'),
          multi('g4e-wcp-2', 'Select ALL the features of a strong descriptive opening.', ['Sensory details such as sights and smells', 'A range of sentence lengths for effect', 'Precise verbs and adjectives', 'A list of every character’s full address'], [0, 1, 2], 'Strong descriptions use sensory detail, varied sentence lengths and precise words. Lists of addresses are not descriptive techniques.'),
          order('g4e-wcp-3', 'Put the stages of the writing process into order.', ['Choose the purpose, audience and form.', 'Plan the structure.', 'Write and develop ideas.', 'Proofread and correct errors.'], [0, 1, 2, 3], 'Successful writing moves from planning, through drafting, to proofreading.'),
          fill('g4e-wcp-4', 'A letter to a newspaper written to argue a point of view is an example of [[1]] writing.', [['transactional', 'non-fiction', 'persuasive']], 'Transactional writing is non-fiction written for a clear purpose and audience, such as a letter to a newspaper.'),
          tf('g4e-wcp-5', 'Technical accuracy in spelling, punctuation and grammar is part of how writing is marked.', true, 'Examiners assess technical accuracy as well as content and organisation.'),
          written('g4e-wcp-6', 'Write a short paragraph (about 50 words) for a school newsletter that persuades pupils to join a lunchtime reading club.', 4, [
            { text: 'A clear persuasive viewpoint that invites pupils to join.', accepted: ['join', 'reading club', 'come', 'try', 'sign up'] },
            { text: 'A persuasive technique such as direct address, a rhetorical question or a clear benefit.', accepted: ['you', 'your', 'do you', 'have you', 'why not', 'free', 'friends', 'discover', 'fun', 'biscuits'] },
            { text: 'A register that suits a school newsletter: friendly and lively but controlled.', accepted: ['book', 'read', 'club', 'library', 'wednesday'] },
            { text: 'Mostly accurate sentence punctuation, including capital letters and full stops.', accepted: ['books', 'reading', 'club'] },
          ], 'Do you ever finish a book and wish there was someone to talk about it with? Our new lunchtime reading club meets every Wednesday in the library. You can read anything — comics, thrillers, biographies — and share your best discoveries with friendly readers. There is no homework and no pressure, just great stories and biscuits. Bring a friend on Wednesday and find your next favourite book.', 'Use direct address, a benefit or two and accurate punctuation.', { hint: 'Speak directly to pupils and give them a clear reason to come.' }),
        ],
      },
      booster: [
        mcq('g4e-wb-1', 'Which opening best suits a story about a stormy night?', ['The thunder cracked like a door being slammed overhead.', 'The weather was bad that night.', 'It was a dark and stormy night in the town.', 'There was a storm, which happens a lot in winter.'], 0, 'The first option shows the storm with a vivid image rather than simply telling the reader about it.'),
        fill('g4e-wb-2', 'Before writing, decide who your [[1]] is so you can choose the right tone.', [['audience', 'reader', 'readers']], 'Knowing your audience helps you choose the right register.'),
        tf('g4e-wb-3', 'A speech should address the audience directly.', true, 'Direct address helps the audience feel involved in a speech.'),
      ],
    },
    {
      id: 'gcse-english-spoken',
      title: 'Spoken language',
      strand: 'Spoken language',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and deliver a clear spoken presentation, and listen and respond to others. Lessons cover structure, signposting and voice.',
      objectives: [
        'Present information and ideas clearly, using spoken Standard English.',
        'Listen and respond appropriately to others.',
      ],
      skills: ['Structuring a talk', 'Signposting', 'Using voice for effect', 'Listening and responding'],
      specRefs: SPEC_REFS('Spoken language endorsement', 'Spoken language endorsement', 'Spoken language endorsement'),
      lessons: [
        {
          id: 'g4e-spoken-presentation',
          title: 'Spoken language: presenting with clarity',
          subtitle: 'Structure your talk so listeners can follow',
          objective: 'Plan and deliver a spoken presentation that is clear, well structured and suited to the audience.',
          minutes: 10,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Signposting', meaning: 'Telling the audience where you are going next, for example “Firstly…” or “Finally…”.' },
            { term: 'Rhetorical question', meaning: 'A question asked for effect, not because you expect an answer.' },
            { term: 'Direct address', meaning: 'Speaking straight to the audience, using words such as “you” and “we”.' },
            { term: 'Standard English', meaning: 'The form of English widely used in formal speaking and writing, with clear grammar and vocabulary.' },
          ],
          flashcards: [
            fc('What is signposting in a talk?', 'Saying where you are going next, for example “Firstly…”, “Next…” and “Finally…”.'),
            fc('Name two features of a good spoken presentation.', 'A clear structure and direct address to the audience.'),
            fc('Why pause after an important point?', 'It gives the audience time to take the idea in and makes the speaker sound confident.'),
          ],
          pages: [
            pg('g4e-s-p1', 'teach', 'Structure a talk listeners can follow', {
              tutorLine: 'A good talk is easy to follow. Signpost every step so your audience never gets lost.',
              blocks: [
                p('In the spoken language endorsement you present information and ideas clearly, using spoken Standard English, and you listen and respond to others. A clear **structure** is the fastest way to sound confident.'),
                ol(['**Hook** the audience with a question, a striking fact or a short story.', '**State your main point** so everyone knows what your talk is about.', '**Signpost each section:** “Firstly…”, “Another reason…”, “Finally…”.', '**Support each point** with an example, a reason or a fact.', '**Close** by returning to your opening idea and leaving a memorable last line.'],),
                p('Speak directly to your listeners with **direct address** (“Have you ever…?”, “Think about…”) and **rhetorical questions**. Short sentences and carefully placed pauses make key points land. Vary your tone and pace: slow down for important ideas and speed up for exciting parts.'),
                tip('Read your plan aloud before the day. If a sentence is hard to say, it will be hard to follow.', 'Practice tip'),
              ],
            }),
            pg('g4e-s-p2', 'example', 'A strong opening and closing', {
              blocks: [
                quote('Have you ever tried to learn something new and given up in the first week? Learning a skill such as swimming or playing the piano can feel impossible at first. Today I will show you three simple habits that help every learner keep going.', 'Original example: the opening of a talk about learning a skill'),
                eg('Why the opening works', ['It starts with a rhetorical question that makes the audience think about their own experience.', 'It gives a clear topic and a promise: “three simple habits”.', 'It uses direct address (“you”) and short, easy-to-follow sentences.'], 'It hooks the audience, states the main point and previews the structure.'),
                eg('A strong closing', ['“Next time you want to give up, remember the swimmer who kept going back to the pool. Three small habits — practise a little, ask for help and celebrate progress — can turn ‘I can’t’ into ‘I can’t yet’. Thank you.”', 'It returns to the opening idea and repeats the three-part structure so the audience remembers it.'], 'Return to your opening, summarise your main points briefly and end with a line people remember.'),
              ],
            }),
            pg('g4e-s-p3', 'practice', 'Your turn', {
              tutorLine: 'These questions check how well you can plan and shape a spoken presentation.',
              questions: [
                multi('g4e-s-1', 'Select ALL the features of an effective spoken presentation.', ['A clear structure that is easy to follow', 'Direct address to the audience', 'Signposting words such as “firstly” and “finally”', 'Reading every word quickly from a script without looking up'], [0, 1, 2], 'Clear structure, direct address and signposting all help the audience. Reading quickly without looking up makes it harder to listen and follow.'),
                order('g4e-s-2', 'Order the parts of a well-structured talk.', ['Hook the audience with a question or striking fact.', 'State your main point.', 'Give reasons and examples.', 'Summarise and end with a memorable closing line.'], [0, 1, 2, 3], 'A talk should hook the audience, state its point, support it and close clearly.'),
                mcq('g4e-s-3', 'Which sentence uses direct address to involve the audience?', ['Think about the last time you helped someone.', 'The speaker will now discuss helping others.', 'Helping is a topic of great importance.', 'It is often considered helpful to assist others.'], 0, '“Think about… you” speaks straight to the listeners. The other sentences are distant or formal.'),
                tf('g4e-s-4', 'Pausing after an important point can help the audience understand it.', true, 'A pause gives listeners time to take in the point and adds emphasis.'),
              ],
            }),
            pg('g4e-s-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('g4e-s-q1', 'Which is the best example of signposting?', ['“Firstly, let me explain why sleep matters.”', '“Sleep matters a lot to everyone.”', '“My talk is about sleep and it has facts.”', '“Did you know sleep is good?”'], 0, '“Firstly” tells the audience this is the first point in a clear sequence.'),
                tf('g4e-s-q2', 'Speaking clearly and at a steady pace helps the audience follow your ideas.', true, 'Clear speech and a steady pace make ideas easier to understand.'),
              ],
              blocks: [key('Plan a clear structure, signpost each step and use your voice to keep the audience listening.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Spoken language checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4e-scp-1', 'What is a rhetorical question?', ['A question asked for effect rather than to get an answer', 'A question that tests the audience’s memory', 'A question with more than one correct answer', 'A question that must be answered by the speaker'], 0, 'A rhetorical question is asked for effect, to make the audience think.'),
          multi('g4e-scp-2', 'Select ALL the ways a speaker can make a key point stand out.', ['Pausing before and after it', 'Slowing down the pace', 'Using a short, simple sentence', 'Speaking faster and more quietly'], [0, 1, 2], 'Pauses, a slower pace and short sentences all add emphasis. Speaking faster and more quietly hides the point.'),
          fill('g4e-scp-3', 'Words such as “firstly”, “next” and “finally” are examples of [[1]] in a talk.', [['signposting', 'signposts']], 'Signposting tells the audience where you are in the structure of the talk.'),
          tf('g4e-scp-4', 'A good listener responds to others appropriately and takes turns in a discussion.', true, 'The spoken language endorsement includes listening and responding appropriately.'),
          written('g4e-scp-5', 'Describe two ways you can prepare to deliver a spoken presentation confidently.', 2, [
            { text: 'Practise the talk aloud, perhaps recording yourself or rehearsing in front of someone.', accepted: ['practis', 'rehears', 'record', 'aloud', 'out loud'] },
            { text: 'Prepare a clear plan with signposting, and arrive ready to speak clearly at a steady pace.', accepted: ['plan', 'structure', 'signpost', 'notes', 'pace', 'clear', 'breathe', 'pauses'] },
          ], 'First, practise the talk aloud, recording yourself or rehearsing with a friend, so you can hear where to pause and which words are hard to say. Second, prepare a clear plan with signposting and brief notes, then arrive early and take a slow breath so you can speak at a steady pace.', 'Give two practical preparation methods and say how each helps.', { hint: 'Think about what you would do the day before and on the day.' }),
        ],
      },
      booster: [
        mcq('g4e-sb-1', 'Which phrase is a signposting phrase?', ['“Another reason is…”', '“Sleep is important.”', '“That is my opinion.”', '“Some people disagree.”'], 0, '“Another reason is…” tells the audience you are moving to the next point.'),
        fill('g4e-sb-2', 'A question asked only for effect is called a [[1]] question.', [['rhetorical']], 'A rhetorical question is asked for effect, not for an answer.'),
        tf('g4e-sb-3', 'Looking up at the audience helps you connect with them.', true, 'Eye contact and direct address help the audience feel involved.'),
      ],
    },
    {
      id: 'gcse-english-literature',
      title: 'English Literature: modern texts, 19th-century novels, Shakespeare and poetry',
      strand: 'Literature',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read literary texts closely and write about character, theme and the writer’s methods. One lesson on literary analysis, plus a checkpoint.',
      objectives: [
        'Read, understand and respond to a range of literary texts.',
        'Analyse how language, form and structure create meaning.',
      ],
      skills: ['Close reading of literary texts', 'Analysing language, form and structure', 'Using short quotations as evidence', 'Writing about theme'],
      specRefs: SPEC_REFS('Literature: closed book examinations on Shakespeare, the 19th-century novel, modern texts and poetry', 'Literature: Shakespeare, 19th-century novel, modern texts and poetry', 'Literature: Shakespeare, poetry and modern texts'),
      lessons: [
        {
          id: 'g4e-literature-methods',
          title: 'Literature: character, theme and evidence',
          subtitle: 'How writers shape meaning',
          objective: 'Analyse how a writer presents character and theme, using method, evidence and interpretation.',
          minutes: 12,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Theme', meaning: 'A main idea that runs through a text, such as resilience, love or power.' },
            { term: 'Method', meaning: 'Any choice the writer makes, including language, form and structure.' },
            { term: 'Interpretation', meaning: 'A reasoned explanation of what a text means or suggests.' },
            { term: 'Form', meaning: 'The type of text, such as a poem, play or novel.' },
          ],
          flashcards: [
            fc('What are the three main types of method in English Literature?', 'Language, form and structure.'),
            fc('What is a theme?', 'A main idea that runs through a text, such as resilience or power.'),
            fc('How should you use a quotation in a literature answer?', 'Choose a short quotation and explain precisely how its words support your idea.'),
          ],
          pages: [
            pg('g4e-l-p1', 'teach', 'Method, meaning and evidence', {
              tutorLine: 'Literature answers are arguments about what a text means. Every claim needs evidence from the words on the page.',
              blocks: [
                p('Literature questions ask about characters, themes, relationships and the writer’s **methods**. A method is anything the writer has chosen: a word, an image, a sentence shape, the **form** of the text, or the way it is **structured**. The **theme** is a main idea that runs through the text, such as resilience, jealousy or hope.'),
                table(['Type of method', 'What to look at', 'Example'], [
                  ['Language', 'Words, images, metaphors, similes, sound', '“the sky belonged to him” suggests limitless freedom'],
                  ['Form', 'The type of text and its conventions', 'A poem uses lines and stanzas to shape rhythm and emphasis'],
                  ['Structure', 'The order of ideas, turning points, openings and endings', 'The ending shows the boy calmly starting again'],
                ]),
                p('A strong answer moves from the method to the meaning: **what the writer did**, then **what it shows** about the character or theme. Always support your idea with a short quotation and explain the exact words you have chosen.'),
                key('Method → evidence → interpretation → link to the question or theme.', 'The analysis chain'),
              ],
            }),
            pg('g4e-l-p2', 'example', 'Analysing an original text', {
              blocks: [
                quote('The paper kite climbed on the morning wind. Behind it, small hands let out more string, and the boy laughed as if the sky belonged to him. When the string snapped, he did not cry. He watched the kite grow smaller, then walked home to make another one.', 'An original text for practice'),
                eg('Question: How does the writer present the boy’s attitude when the string snaps?', ['Quotation: “he did not cry.”', 'Method: a short sentence and the word “not”. The writer tells us what does not happen, which surprises the reader who expects tears.', 'Interpretation: this presents the boy as calm and self-controlled rather than upset.', 'Link: the final sentence, “walked home to make another one”, shows practical determination. Together they develop the theme of resilience.'], 'The boy is presented as calm and determined: he does not cry, and he goes home to make another kite.'),
                eg('What is suggested by “laughed as if the sky belonged to him”?', ['The simile “as if the sky belonged to him” suggests the boy feels free and powerful.', 'The word “belonged” suggests ownership, as though nothing can limit him.', 'This makes his joy clear to the reader and makes the snapped string feel more disappointing.'], 'It shows the boy’s joy and sense of freedom.'),
                tip('You do not need to analyse every word. Two or three well-explained quotations answer a question better than five quotations with no explanation.', 'Exam tip'),
              ],
            }),
            pg('g4e-l-p3', 'practice', 'Your turn', {
              tutorLine: 'Use the text about the kite to answer these literature questions.',
              questions: [
                mcq('g4e-l-1', 'Which of these is a comment on structure rather than on language?', ['The writer ends the text with the boy walking home to make another kite.', 'The word “climbed” makes the kite seem alive.', '“Laughed” is a verb.', 'The writer uses alliteration in “morning wind”.'], 0, 'The ending is part of how the text is organised, so it is a point about structure. The others are about words.'),
                multi('g4e-l-2', 'Select ALL the phrases that suggest the boy enjoyed flying the kite.', ['“laughed as if the sky belonged to him”', '“let out more string”', '“the string snapped”', '“he did not cry”'], [0, 1], 'Laughing as if the sky belonged to him shows joy, and letting out more string shows he is eager to fly the kite higher. The snapped string is the problem, and not crying shows calm after it.'),
                fill('g4e-l-3', 'A main idea that runs through a text, such as resilience, is called a [[1]].', [['theme', 'idea']], 'A theme is a main idea that runs through a text.'),
                written('g4e-l-4', 'How does the writer present the boy’s feelings when the kite’s string snaps? Use one short quotation in your answer.', 3, [
                  { text: 'Quotes a relevant phrase, such as “he did not cry”, “watched the kite grow smaller” or “walked home to make another one”.', accepted: ['did not cry', 'watched', 'make another', 'walked home', 'grow smaller'] },
                  { text: 'Explains what the words suggest, such as calm, self-control, determination or resilience.', accepted: ['calm', 'control', 'determin', 'resilien', 'not upset', 'practical', 'stoic', 'cope'] },
                  { text: 'Links the method to the character or the theme, for example the short sentence or the ending showing he will try again.', accepted: ['short sentence', 'ending', 'theme', 'try again', 'another one', 'writer shows', 'suggests'] },
                ], 'When the string snaps, the writer says “he did not cry”. The short, simple sentence presents the boy as calm and self-controlled, which surprises the reader, who might expect a child to be upset. He simply “watched the kite grow smaller”, showing quiet acceptance, and then “walked home to make another one”, which reveals his practical determination. The writer therefore presents the boy as resilient rather than defeated by the loss.', 'Quote the words, explain what they suggest and link them to the boy’s character or the theme of resilience.', { hint: 'Look at the short sentence “he did not cry” and at the final sentence.' }),
              ],
            }),
            pg('g4e-l-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4e-l-q1', 'A literature answer should support its ideas with short quotations from the text.', true, 'Every interpretation should be backed up with evidence from the text.'),
                mcq('g4e-l-q2', 'What does the ending “walked home to make another one” suggest about the boy?', ['He is determined and practical', 'He is angry with the wind', 'He is afraid of the sky', 'He has forgotten the kite'], 0, 'He loses his kite but immediately plans to make another, which shows determination.'),
              ],
              blocks: [key('Write about the writer’s method, the evidence and the meaning.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Literature checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('g4e-lcp-1', 'What is a theme in a literary text?', ['A main idea that runs through the text', 'The place where the text is set', 'The name of the main character', 'The number of chapters in the text'], 0, 'A theme is a main idea that runs through a text, such as resilience or power.'),
          multi('g4e-lcp-2', 'Select ALL the types of method a writer can use.', ['Word choice', 'Sentence structure', 'The order of events in the text', 'The price of the book'], [0, 1, 2], 'Word choice, sentence structure and order of events are all writer’s methods. The price is not part of the text.'),
          fill('g4e-lcp-3', 'A short [[1]] from the text provides evidence for your interpretation.', [['quotation', 'quote', 'extract']], 'A short quotation provides precise evidence.'),
          tf('g4e-lcp-4', 'It is better to explain two quotations closely than to list five with no explanation.', true, 'Close explanation of a few quotations earns more credit than unanalysed listing.'),
          written('g4e-lcp-5', 'Explain how the writer presents the theme of resilience in the kite text. Use a short quotation in your answer.', 3, [
            { text: 'Identifies resilience or determination and quotes relevant words, such as “walked home to make another one” or “he did not cry”.', accepted: ['resilien', 'determin', 'make another', 'did not cry', 'walked home', 'try again'] },
            { text: 'Explains the effect of the words, such as showing calm or refusing to give up.', accepted: ['calm', 'not give up', 'not upset', 'practical', 'carry on', 'control', 'positive'] },
            { text: 'Links to the text as a whole: the ending, or the contrast between losing the kite and starting again.', accepted: ['ending', 'whole', 'contrast', 'loses', 'another kite', 'final'] },
          ], 'The writer presents resilience through the boy’s reaction to losing his kite. The sentence “he did not cry” shows self-control: instead of being upset, he stays calm. The ending, “walked home to make another one”, shows that he refuses to give up and immediately plans to try again. By contrasting the snapped string with the boy making a new kite, the writer suggests that setbacks can be met with patience and determination.', 'Quote, explain the words and link to the theme.', { hint: 'Focus on the last two sentences of the text.' }),
        ],
      },
      booster: [
        mcq('g4e-lb-1', 'Which sentence is about the writer’s language rather than the story?', ['The verb “climbed” makes the kite seem alive.', 'The boy flies a kite on a windy morning.', 'Then the string breaks.', 'The boy goes home.'], 0, 'Only the first option analyses a specific word choice.'),
        fill('g4e-lb-2', 'The type of text, such as a poem, play or novel, is called its [[1]].', [['form']], 'Form means the type of text.'),
        tf('g4e-lb-3', '“As if the sky belonged to him” is a simile.', true, 'The phrase compares the boy’s feeling to owning the sky, using “as if”.'),
      ],
    },
  ],
});
