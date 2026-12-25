import { course, eg, fc, fill, key, mcq, multi, ol, order, p, pg, quote, REVIEW_DATE, table, tf, tip, ul, written } from './builders';
import type { Course } from './types';

const NC_ENGLISH = 'https://www.gov.uk/government/publications/national-curriculum-in-england-english-programmes-of-study';

const PASSAGE = 'Every evening, Keeper Owen climbed the spiral stairs to light the lamp at the top of the lighthouse. He never climbed alone. Pebble, his grey cat, trotted behind him, tail high, as if she owned the building. One stormy Tuesday, the great brass key would not turn. Owen searched every hook in the kitchen. His forehead wrinkled and he pulled out his pocket watch again and again. Pebble slipped away. A minute later she returned, nudging a small brass key out from under the third stair. Owen laughed with relief. “You clever cat,” he said. “How did you know?” Pebble simply jumped onto the window ledge and watched the lamp beam sweep across the dark, foaming sea.';

export const engKs2English: Course = course({
  id: 'eng-ks2-english',
  nation: 'england',
  stageId: 'eng-ks2',
  subjectId: 'english',
  title: 'KS2 English',
  subtitle: 'Key Stage 2 · Years 3–6',
  description: 'Reading detective skills: retrieve facts from a text and infer feelings using evidence. With an original Atlas story and plenty of practice.',
  tutorId: 'lex',
  yearHint: 'Years 3–6',
  sources: [NC_ENGLISH],
  topics: [
    {
      id: 'ks2-reading-detectives',
      title: 'Reading detectives: retrieval and inference',
      strand: 'Reading — comprehension',
      yearHint: 'Year 4–5',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons that teach the two key reading skills: finding facts and reading between the lines.',
      objectives: [
        'Retrieve key information from a text and quote it accurately.',
        'Draw simple inferences from a text and support them with evidence.',
        'Explain the meaning of words in context.',
      ],
      skills: ['Scanning a text', 'Finding evidence', 'Explaining with clues'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks2-retrieval',
          title: 'Retrieval: finding the answer',
          subtitle: 'The answer is in the text',
          objective: 'Retrieve information from a text by finding key words and quoting the evidence.',
          minutes: 8,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Retrieve', meaning: 'To find information that is written in the text.' },
            { term: 'Quote', meaning: 'To copy the exact words from the text.' },
            { term: 'Evidence', meaning: 'The words in the text that prove your answer.' },
          ],
          flashcards: [fc('What does retrieval mean in reading?', 'Finding information that is written in the text.'), fc('What is the first step to answer a retrieval question?', 'Read the question and underline the key words to find in the text.')],
          pages: [
            pg('e1-p1', 'teach', 'Be a text detective', {
              tutorLine: 'Hey, I’m Lex! Reading detectives look for clues in the text. Today we practise retrieval: finding facts that are written right there.',
              blocks: [
                quote(PASSAGE, 'The Lantern Keeper’s Cat — an original Atlas story'),
                p('A **retrieval** question asks for a fact that is written in the text. You do not need to guess. The answer is there, waiting to be found.'),
                ol(['Read the question and underline the **key words**.', 'Scan the text for those words or words with the same meaning.', 'Read the sentence around them carefully.', 'Write your answer using words from the text (**evidence**).']),
                key('A retrieval answer is always supported by words from the text. Copy the exact words that prove it.', 'Evidence first'),
              ],
            }),
            pg('e1-p2', 'example', 'Finding the answer', {
              blocks: [
                eg('Question: Where did Pebble find the key?', ['Key words: where, Pebble, find, key.', 'Scan the text for “key”. Find the sentence: “she returned, nudging a small brass key out from under the third stair.”', 'Answer with evidence: She found it under the third stair.'], 'Under the third stair.'),
                eg('Question: What did Owen do when the key would not turn?', ['Key words: Owen, key, would not turn.', 'Find: “Owen searched every hook in the kitchen. His forehead wrinkled and he pulled out his pocket watch again and again.”', 'Answer: He searched every hook in the kitchen and kept checking his pocket watch.'], 'Quote or paraphrase the exact part of the text.'),
                tip('If a question has more than one part (for example, two things he did), make sure you give both.', 'Exam tip'),
              ],
            }),
            pg('e1-p3', 'practice', 'Your turn', {
              tutorLine: 'Use the story to answer these retrieval questions.',
              questions: [
                mcq('e1-p1q', 'What is the name of the cat in the story?', ['Pebble', 'Owen', 'Lantern', 'Tuesday'], 0, 'The text says: “Pebble, his grey cat, trotted behind him.”'),
                mcq('e1-p2q', 'Where did Owen search for the key?', ['Every hook in the kitchen', 'Under the bed', 'At the top of the stairs', 'In his pocket watch'], 0, 'The text says: “Owen searched every hook in the kitchen.”'),
                fill('e1-p3q', 'The lighthouse lamp is at the [[1]] of the lighthouse.', [['top']], 'The text says: “climbed the spiral stairs to light the lamp at the top of the lighthouse”.'),
                mcq('e1-p4q', 'On which day of the week was it stormy?', ['Tuesday', 'Monday', 'Friday', 'Sunday'], 0, 'The text says: “One stormy Tuesday”.'),
              ],
            }),
            pg('e1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('e1-q1', 'In a retrieval question, the answer can always be found in the text.', true, 'Retrieval questions ask for information that is written in the text.'),
                mcq('e1-q2', 'Which sentence best answers: What did Pebble do after finding the key?', ['She jumped onto the window ledge and watched the lamp beam.', 'She slept under the table.', 'She climbed the spiral stairs alone.', 'She hid the key in the kitchen.'], 0, 'The text says: “Pebble simply jumped onto the window ledge and watched the lamp beam sweep across the dark, foaming sea.”'),
              ],
              blocks: [key('Underline the key words, scan the text, then answer with evidence.', 'Remember')],
            }),
          ],
        },
        {
          id: 'ks2-inference',
          title: 'Inference: reading between the lines',
          subtitle: 'Clues and what they tell you',
          objective: 'Make simple inferences from clues in the text and support each inference with evidence.',
          minutes: 9,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Inference', meaning: 'A sensible guess about what is happening, based on clues in the text.' },
            { term: 'Clue', meaning: 'A detail in the text that helps you work something out.' },
          ],
          flashcards: [fc('What is an inference?', 'A sensible idea about what is happening, based on clues in the text.'), fc('What two things do you need to make a good inference?', 'Evidence from the text and your own knowledge to explain what it suggests.')],
          pages: [
            pg('e2-p1', 'teach', 'Clues tell us more', {
              tutorLine: 'Sometimes the answer is not written down in words. You have to be a detective and look for clues. That is inference.',
              blocks: [
                quote(PASSAGE, 'The Lantern Keeper’s Cat'),
                p('An **inference** is a sensible idea based on **clues** in the text. The author does not tell us directly; they show us through what the characters do and say.'),
                p('Look at this sentence: “His forehead wrinkled and he pulled out his pocket watch again and again.” The author does not say Owen was worried. But the clues — a wrinkled forehead and checking the time repeatedly — tell us he was anxious.'),
                key('Evidence + what you know = inference. Always point to the words that gave you the idea.', 'The inference formula'),
                ul(['Ask: What is the character doing or saying?', 'Ask: What would make someone behave like this?', 'Answer: I think … because the text says …']),
              ],
            }),
            pg('e2-p2', 'example', 'Using clues well', {
              blocks: [
                eg('How does Owen feel when the key will not turn?', ['Clue: “His forehead wrinkled and he pulled out his pocket watch again and again.”', 'What this suggests: he is worried or anxious, perhaps because it is getting late.', 'Answer: Owen felt worried because the text says his forehead wrinkled and he checked his pocket watch again and again.'], 'Worried or anxious.'),
                eg('What kind of character is Pebble?', ['Clue: “trotted behind him, tail high, as if she owned the building.”', 'What this suggests: she is confident and curious.', 'Answer: Pebble is confident because she walked with her tail high, as if she owned the lighthouse.'], 'Confident and curious.'),
                tip('A good inference answer has two parts: your idea, and the words from the text that made you think it.', 'Answer frame'),
              ],
            }),
            pg('e2-p3', 'practice', 'Your turn', {
              questions: [
                mcq('e2-p1q', 'How did Owen feel when the key would not turn? Choose the BEST answer.', ['Worried, because he kept checking his pocket watch and his forehead wrinkled', 'Bored, because he yawned a lot', 'Angry, because he shouted at Pebble', 'Relaxed, because he made a cup of tea'], 0, 'Checking his pocket watch again and again and his wrinkled forehead are clues that Owen was worried.'),
                multi('e2-p2q', 'Select ALL the clues that show Pebble is confident and curious.', ['She trotted behind Owen with her tail high', 'She slipped away on her own', 'She jumped onto the window ledge to watch the light', 'She hid under the kitchen table'], [0, 1, 2], 'The tail held high, slipping away alone and jumping up to watch the lamp are clues that Pebble is confident and curious.'),
                written('e2-p3q', 'Give one clue from the text that shows Owen was relieved when Pebble found the key.', 1, [
                  { text: 'He laughed with relief, or he called her a clever cat.', accepted: ['laughed', 'relief', 'clever cat'] },
                ], 'Owen “laughed with relief” and called Pebble a “clever cat”, which shows he was relieved.', 'Find the words that describe what Owen did after Pebble brought the key.', { hint: 'Look at the sentence after Pebble returned.' }),
              ],
            }),
            pg('e2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('e2-q1', 'An inference should be supported by clues from the text.', true, 'A good inference is always backed up with evidence from the text.'),
                mcq('e2-q2', 'Why does the author say Pebble walked “as if she owned the building”?', ['To show that Pebble is confident', 'To show that Pebble is frightened', 'To show that the lighthouse is for sale', 'To show that Owen is a cat'], 0, 'Walking with her tail high, “as if she owned the building”, shows Pebble is confident.'),
              ],
              blocks: [key('Inference means reading between the lines: use clues from the text to work out what the author suggests.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Reading detectives checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ekcp-1', 'Which of these is a retrieval question?', ['What colour is Pebble?', 'Why do you think Owen was worried?', 'What might happen next?', 'How does the author feel about cats?'], 0, 'A retrieval question asks for a fact that is written directly in the text. The text says Pebble is grey.'),
          fill('ekcp-2', 'In the story, Pebble is described as a [[1]] cat.', [['grey', 'gray']], 'The text says: “Pebble, his grey cat”.'),
          mcq('ekcp-3', 'What is the name of the keeper in the story?', ['Owen', 'Pebble', 'Brass', 'Tuesday'], 0, 'The text says: “Keeper Owen climbed the spiral stairs”.'),
          mcq('ekcp-4', 'Why did Owen pull out his pocket watch “again and again”?', ['He was checking the time because he was worried', 'He wanted to show Pebble the time', 'His watch was broken', 'He was bored'], 0, 'Checking his watch again and again is a clue that Owen was anxious about the time.'),
          multi('ekcp-5', 'Select ALL the statements that are inferences (not facts written directly in the text).', ['Owen was worried when the key would not turn', 'Pebble is a confident cat', 'The lighthouse lamp is at the top of the lighthouse', 'Owen searched the kitchen hooks'], [0, 1], 'Feeling worried and being confident are not stated directly; we work them out from clues. The lamp’s position and the kitchen search are facts written in the text.'),
          tf('ekcp-6', 'The author tells us directly that Owen is worried.', false, 'The author does not say Owen is worried. We infer it from his wrinkled forehead and checking his pocket watch.'),
          written('ekcp-7', 'What kind of character is Pebble? Give one clue from the text to support your answer.', 2, [
            { text: 'An idea about Pebble, such as confident, curious, clever or helpful.', accepted: ['confident', 'curious', 'clever', 'helpful', 'friendly', 'bold', 'brave'] },
            { text: 'A clue: tail high, walked “as if she owned the building”, slipped away to find the key, nudged the key out, jumped up to watch the lamp.', accepted: ['tail high', 'owned the building', 'slipped away', 'nudged', 'key', 'window ledge', 'watched the lamp'] },
          ], 'Pebble is a confident and clever cat. The text says she trotted behind Owen with her tail high “as if she owned the building”, and she cleverly found the spare key and nudged it out for Owen.', 'Give your idea about Pebble first, then a clue from the text.', { hint: 'Think about how she walks and what she does with the key.' }),
        ],
      },
      booster: [
        mcq('ekb-1', 'What does “retrieve” mean in reading?', ['Find information that is written in the text', 'Guess what happens next', 'Write a story', 'Count the words'], 0, 'Retrieval means finding facts in the text.'),
        mcq('ekb-2', 'Where did Pebble put the key?', ['She nudged it out from under the third stair', 'She hid it in the kitchen', 'She dropped it in the sea', 'She gave it to Owen in a box'], 0, 'She nudged it out from under the third stair.'),
        tf('ekb-3', 'An inference is based on clues in the text.', true, 'Inference means working something out from clues.'),
        fill('ekb-4', 'The story takes place in a [[1]].', [['lighthouse']], 'The story is about a lighthouse keeper and his cat.'),
      ],
    },
    {
      id: 'ks2-writing',
      title: 'Writing: composition and effect',
      strand: 'Writing',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan, draft and improve a short story. Learn how paragraphs and fronted adverbials make writing clear and enjoyable to read.',
      objectives: [
        'Plan, draft and evaluate writing for different purposes and audiences.',
        'Use paragraphs, fronted adverbials and a range of sentence structures.',
      ],
      skills: ['Planning a story', 'Using fronted adverbials', 'Organising paragraphs', 'Editing and improving'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks2w-story-writing',
          title: 'Plan, write, improve: a short story',
          subtitle: 'Make your writing flow',
          objective: 'Plan, draft and improve a short story using paragraphs and fronted adverbials.',
          minutes: 9,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Fronted adverbial', meaning: 'A phrase at the start of a sentence that tells us when, where or how something happens. It is followed by a comma.' },
            { term: 'Paragraph', meaning: 'A group of sentences about one idea or moment in a story.' },
            { term: 'Draft', meaning: 'A first version of your writing that you plan to improve.' },
            { term: 'Edit', meaning: 'To check and improve writing for clarity, grammar and effect.' },
          ],
          flashcards: [
            fc('What is a fronted adverbial?', 'A phrase at the start of a sentence that says when, where or how, followed by a comma.'),
            fc('When should you start a new paragraph in a story?', 'When the time, place, speaker or focus changes.'),
            fc('What are the three main steps of writing a story?', 'Plan, draft, then edit and improve.'),
          ],
          pages: [
            pg('ks2w-w-p1', 'teach', 'Build a story step by step', {
              tutorLine: 'Good writers do not just write. They plan, draft and then improve. Let us see how paragraphs and fronted adverbials make a story shine.',
              blocks: [
                p('Strong writing starts with a **plan**. Note down who your story is about, where it takes place and what problem the characters face. Then write a **draft**: a first version that you can improve later.'),
                ol(['Plan: characters, setting and problem.', 'Draft: write the story in clear sentences.', 'Edit: check punctuation, spelling and word choice.', 'Improve: swap dull words and vary sentence openers.']),
                p('A **fronted adverbial** sits at the start of a sentence and tells the reader when, where or how something happens. It is always followed by a comma.'),
                ul(['When: “After a few minutes, the kite lifted into the air.”', 'Where: “At the top of the hill, Priya held the string tightly.”', 'How: “With a loud whoosh, the wind carried the kite away.”']),
                key('Start a new paragraph when the time, place, speaker or focus changes. This helps the reader follow the story.', 'Paragraphs'),
              ],
            }),
            pg('ks2w-w-p2', 'example', 'A model story opening', {
              blocks: [
                quote('On a windy Saturday morning, Priya carried her new kite to Miller’s Hill. The kite was red with a long yellow tail. At first it lifted easily. Then the wind dropped and the kite fell into the old oak tree. Priya groaned. “Not again!” she said.\n\nCarefully, she climbed the fence and reached for the string. With a loud rustle, the kite broke free and soared high above the trees. Priya laughed and ran down the hill, letting out more string.', 'The Kite on Miller’s Hill — an original Atlas story'),
                eg('Find a fronted adverbial and explain its job.', ['Look at the start of the first sentence: “On a windy Saturday morning,”.', 'It tells us WHEN the story happens.', 'It ends with a comma before the main clause.'], '“On a windy Saturday morning,” tells the reader when the story takes place.'),
                eg('Why does the writer start a new paragraph at “Carefully, she climbed the fence…”?', ['The first paragraph describes the kite getting stuck in the tree.', 'The second paragraph moves to a new action: Priya climbing the fence to rescue it.', 'A new paragraph shows the reader that the focus has changed.'], 'It marks a change of action and place.'),
                tip('Vary your sentence openers. Instead of “She carefully climbed…”, try “Carefully, she climbed…”.', 'Writer’s tip'),
              ],
            }),
            pg('ks2w-w-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about planning, paragraphs and fronted adverbials.',
              questions: [
                mcq('ks2w-w-p1q', 'Which sentence begins with a fronted adverbial?', ['After lunch, the class went outside to play.', 'The class went outside to play after lunch.', 'Outside was very muddy that day.', 'They played football on the field.'], 0, '“After lunch,” comes at the start of the sentence and tells us when. It is followed by a comma.'),
                multi('ks2w-w-p2q', 'Select ALL sentences that use a fronted adverbial correctly.', ['In the morning, the frost covered the garden.', 'Under the old bridge, a family of ducks swam past.', 'The frost covered the garden in the morning.', 'With a loud bark, the dog ran across the park.', 'The dog ran across the park with a loud bark.'], [0, 1, 3], 'A fronted adverbial comes at the start of the sentence and is followed by a comma. The other two sentences put the detail at the end.'),
                fill('ks2w-w-p3q', 'Complete the sentence with the missing punctuation mark: “At the end of the day [[1]] the children walked home.” (Write the mark or its name.)', [[',', 'comma']], 'A fronted adverbial is followed by a comma: “At the end of the day, the children walked home.”'),
                order('ks2w-w-p4q', 'Put the steps of writing a story into the best order.', ['Edit and improve the draft.', 'Plan the characters, setting and problem.', 'Write the first draft of the story.'], [1, 2, 0], 'Plan first, then write a draft, then edit and improve it.'),
                mcq('ks2w-w-p5q', 'When is the best time to start a new paragraph in a story?', ['When the time, place, speaker or focus changes', 'After every two sentences', 'Only at the very end of the story', 'Whenever a sentence has a fronted adverbial'], 0, 'A new paragraph helps the reader when the time, place, speaker or focus changes.'),
              ],
            }),
            pg('ks2w-w-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks2w-w-q1', 'A fronted adverbial is followed by a comma.', true, 'The comma separates the fronted adverbial from the main part of the sentence.'),
                mcq('ks2w-w-q2', 'Choose the best improvement for: “The wind was loud. It blew the kite away.”', ['With a loud roar, the wind blew the kite away.', 'The wind was very loud. It blew the kite away.', 'The wind was loud and it blew the kite away.', 'It blew the kite away.'], 0, 'It joins the two ideas and opens with a fronted adverbial, which makes the sentence more vivid.'),
                mcq('ks2w-w-q3', 'Which sentence is punctuated correctly?', ['In the evening, the family ate dinner together.', 'In the evening the family, ate dinner together.', 'In the evening, the family, ate dinner together.', 'In the evening the family ate, dinner together.'], 0, 'The comma comes straight after the fronted adverbial: “In the evening, the family ate dinner together.”'),
              ],
              blocks: [key('Plan, draft, edit and improve. Use a new paragraph when the time, place, speaker or focus changes, and put a comma after a fronted adverbial.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Writing composition checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks2w-w-cp1', 'Which sentence begins with a fronted adverbial?', ['Before breakfast, Sam fed the chickens.', 'Sam fed the chickens before breakfast.', 'The chickens were hungry that morning.', 'Breakfast was ready at eight o’clock.'], 0, '“Before breakfast,” tells us when and sits at the start of the sentence, followed by a comma.'),
          fill('ks2w-w-cp2', 'Write the missing word: “[[1]] a loud whoosh, the wind blew the kite away.”', [['With']], '“With a loud whoosh,” is a fronted adverbial that tells us how.'),
          multi('ks2w-w-cp3', 'Select ALL the phrases that are fronted adverbials.', ['In the morning,', 'After the storm,', 'The kite flew', 'Under the tree,', 'She laughed loudly'], [0, 1, 3], 'In the morning, After the storm and Under the tree all come at the start of a sentence and tell us when or where.'),
          tf('ks2w-w-cp4', 'You should start a new paragraph when the speaker changes.', true, 'A change of speaker is a new focus, so it needs a new paragraph.'),
          mcq('ks2w-w-cp5', 'Which step comes first when you write a story?', ['Plan the characters, setting and problem', 'Edit the spelling', 'Check the punctuation', 'Read the story to a friend'], 0, 'A plan helps you decide what happens before you write the draft.'),
        ],
      },
      booster: [
        mcq('ks2w-w-b1', 'Which sentence uses a fronted adverbial correctly?', ['After dinner, we walked to the park.', 'After dinner we walked, to the park.', 'We walked to the park after dinner.', 'After, dinner we walked to the park.'], 0, 'The fronted adverbial “After dinner,” starts the sentence and is followed by a comma.'),
        tf('ks2w-w-b2', 'A plan helps you decide what happens before you write a draft.', true, 'Planning first makes your draft clearer and easier to write.'),
        fill('ks2w-w-b3', 'Write the punctuation mark that follows a fronted adverbial: [[1]]', [[',', 'comma']], 'A fronted adverbial is followed by a comma.'),
      ],
    },
    {
      id: 'ks2-spag',
      title: 'Spelling, punctuation and grammar',
      strand: 'Writing — transcription',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use standard English verbs, punctuation and spelling rules with confidence. Includes apostrophes, speech marks and common spelling patterns.',
      objectives: [
        'Use standard English verb forms and correct punctuation.',
        'Apply spelling rules and use a dictionary.',
      ],
      skills: ['Standard English', 'Apostrophes', 'Inverted commas', 'Spelling rules'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks2w-spag-sentences',
          title: 'Clear sentences: grammar, punctuation and spelling',
          subtitle: 'The right word, the right mark',
          objective: 'Use standard English verb forms and punctuation correctly, and apply common spelling rules.',
          minutes: 9,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Standard English', meaning: 'The form of English used in formal writing and in most books.' },
            { term: 'Apostrophe', meaning: 'A punctuation mark (’) used in contractions such as don’t and to show possession such as the dog’s bowl.' },
            { term: 'Inverted commas', meaning: 'Speech marks (“ ”) placed around the exact words a person says.' },
            { term: 'Syllable', meaning: 'A beat in a word, such as “but-ter” (two syllables).' },
          ],
          flashcards: [
            fc('What is standard English?', 'The form of English used in formal writing and in most books.'),
            fc('When do you use an apostrophe?', 'In contractions such as don’t, and to show possession such as the dog’s bowl.'),
            fc('What is the difference between its and it’s?', 'Its means belonging to it. It’s is short for it is or it has.'),
            fc('How do you spell “run” with -ing added?', 'running — double the final consonant before -ing.'),
          ],
          pages: [
            pg('ks2w-s-p1', 'teach', 'Standard English and apostrophes', {
              tutorLine: 'Today we tidy up sentences. We will choose the right verb, use apostrophes correctly and learn a few handy spelling rules.',
              blocks: [
                p('**Standard English** is the form of English used in formal writing and in most books. Some phrases we use when we speak are not standard English in writing.'),
                table(['Spoken form', 'Standard English'], [['We was late.', 'We were late.'], ['I done my homework.', 'I did my homework.'], ['Them books are heavy.', 'Those books are heavy.'], ['She has went home.', 'She has gone home.']]),
                p('**Apostrophes** have two jobs. A **contraction** shortens two words: do not → don’t. **Possession** shows who owns something: the dog’s bowl (one dog), the dogs’ bowls (more than one dog).'),
                tip('Its (no apostrophe) means belonging to it. It’s (with an apostrophe) is short for it is or it has.', 'Watch out'),
                key('Spelling rules to remember: drop a silent e before -ing (make → making). Double the final consonant after a short vowel (run → running, hop → hopping). Change y to i before -es (party → parties).', 'Spelling rules'),
              ],
            }),
            pg('ks2w-s-p2', 'example', 'Fixing sentences', {
              blocks: [
                eg('Choose was or were: “The puppies ___ asleep.”', ['Puppies is plural: there is more than one puppy.', 'Use were with plural subjects such as we, you and they.', 'Answer: The puppies were asleep.'], 'were'),
                eg('Add the apostrophe: “The girls bag was left on the bus.”', ['Ask: who owns the bag? One girl.', 'For one owner, add an apostrophe and s after the noun.', 'Answer: The girl’s bag was left on the bus.'], 'girl’s'),
                eg('Write this direct speech correctly: Where are you going? asked Tom', ['Put the exact spoken words inside inverted commas.', 'Start the spoken words with a capital letter.', 'Put the question mark inside the inverted commas, then the reporting clause.', 'Answer: “Where are you going?” asked Tom.'], '“Where are you going?” asked Tom.'),
                eg('Spell “hop” with -ing added: “The rabbit was ___ across the grass.”', ['Hop has one syllable and ends in one vowel (o) plus one consonant (p).', 'Double the final consonant before -ing.', 'Answer: hopping.'], 'hopping'),
              ],
            }),
            pg('ks2w-s-p3', 'practice', 'Your turn', {
              tutorLine: 'Have a go at these questions. Check each sentence carefully.',
              blocks: [],
              questions: [
                mcq('ks2w-s-p1q', 'Choose the correct standard English sentence.', ['We were excited about the trip.', 'We was excited about the trip.', 'We is excited about the trip.', 'We be excited about the trip.'], 0, 'Use were with we. “We was” is not standard English.'),
                mcq('ks2w-s-p2q', 'Which sentence uses the apostrophe correctly?', ['The children’s coats were hanging on the pegs.', 'The childrens’ coats were hanging on the pegs.', 'The childrens coats were hanging on the pegs.', 'The children’s coat’s were hanging on the pegs.'], 0, 'Children is already a plural that does not end in s, so the possessive is children’s.'),
                mcq('ks2w-s-p3q', 'Which sentence is punctuated correctly?', ['“I can help,” said Amara.', '“I can help” said Amara.', 'I can help, said Amara.', '“I can help”, said Amara'], 0, 'The spoken words go inside inverted commas, followed by a comma before the reporting clause.'),
                fill('ks2w-s-p4q', 'Write the word “run” with -ing added: “The dog was [[1]] across the field.”', [['running']], 'When a short word ends in one vowel and one consonant, double the final consonant before -ing: run → running.'),
                fill('ks2w-s-p5q', 'Write the plural of “story”.', [['stories']], 'For a word ending in a consonant plus y, change y to i and add -es: story → stories.'),
                mcq('ks2w-s-p6q', 'Which sentence uses “its” and “it’s” correctly?', ['It’s raining, so the dog is hiding in its kennel.', 'Its raining, so the dog is hiding in it’s kennel.', 'It’s raining, so the dog is hiding in it’s kennel.', 'Its raining, so the dog is hiding in its kennel.'], 0, 'It’s means it is. Its means belonging to it.'),
              ],
            }),
            pg('ks2w-s-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks2w-s-q1', 'It’s is short for “it is” or “it has”.', true, 'The apostrophe in it’s shows that letters are missing.'),
                mcq('ks2w-s-q2', 'Which spelling is correct?', ['making', 'makeing', 'makeeing', 'makin'], 0, 'When a word ends in a silent e, drop the e before adding -ing: make → making.'),
                mcq('ks2w-s-q3', 'Which plural is spelled correctly?', ['parties', 'partys', 'partyes', 'partyies'], 0, 'For a word ending in a consonant plus y, change y to i and add -es: party → parties.'),
                mcq('ks2w-s-q4', 'Which sentence is written in standard English?', ['She has gone to the shop.', 'She has went to the shop.', 'She have gone to the shop.', 'She gone to the shop.'], 0, 'The standard English form is “has gone”, not “has went”.'),
              ],
              blocks: [key('Use standard English verbs, put a comma after a fronted adverbial, use apostrophes for contractions and possession, and wrap spoken words in inverted commas.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Spelling, punctuation and grammar checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks2w-s-cp1', 'Choose the correct standard English sentence.', ['They did their homework.', 'They done their homework.', 'They done there homework.', 'They did they’re homework.'], 0, 'The standard English past tense of do is did, and their shows possession.'),
          mcq('ks2w-s-cp2', 'Several boys share some bikes. Which sentence shows that the bikes belong to the boys?', ['The boys’ bikes are in the shed.', 'The boy’s bikes are in the shed.', 'The boys bikes are in the shed.', 'The boys’s bikes are in the shed.'], 0, 'Boys is a plural ending in s. Add just an apostrophe after the s.'),
          fill('ks2w-s-cp3', 'Write “hop” with -ing added: the rabbit was [[1]].', [['hopping']], 'Double the final consonant before -ing: hop → hopping.'),
          fill('ks2w-s-cp4', 'Write the plural of “story”.', [['stories']], 'Change y to i and add -es: story → stories.'),
          mcq('ks2w-s-cp5', 'Which sentence is punctuated correctly?', ['“Watch out!” shouted Ben.', '“Watch out” shouted Ben!', 'Watch out, “shouted Ben”.', '“watch out!” shouted Ben.'], 0, 'The exact spoken words are inside inverted commas, start with a capital letter and keep the exclamation mark.'),
        ],
      },
      booster: [
        mcq('ks2w-s-b1', 'Choose the correct verb: “Yesterday we ___ to the museum.”', ['went', 'goed', 'gone', 'go'], 0, 'The past tense of go is went.'),
        tf('ks2w-s-b2', 'Apostrophes can show that something belongs to someone.', true, 'The dog’s bowl shows that the bowl belongs to the dog.'),
        fill('ks2w-s-b3', 'Write the contraction of “do not”.', [['don’t', 'don\'t', 'dont']], 'Do not shortens to don’t, with an apostrophe in place of the missing o.'),
      ],
    },
    {
      id: 'ks2-vocabulary',
      title: 'Vocabulary and reading for pleasure',
      strand: 'Reading',
      yearHint: 'Years 3–6',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Work out what new words mean using context clues, prefixes and a dictionary. Build a richer vocabulary and enjoy reading widely.',
      objectives: [
        'Read and discuss a wide range of fiction, poetry and non-fiction.',
        'Use dictionaries to check the meaning of words.',
      ],
      skills: ['Using context clues', 'Dictionary skills', 'Prefixes and word families', 'Reading for pleasure'],
      sources: [NC_ENGLISH],
      lessons: [
        {
          id: 'ks2w-word-detective',
          title: 'Word detectives: meaning, prefixes and dictionaries',
          subtitle: 'Work out words you do not know',
          objective: 'Work out the meaning of unfamiliar words using context clues, prefixes and a dictionary.',
          minutes: 9,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Context clue', meaning: 'A word or idea near an unfamiliar word that helps you work out its meaning.' },
            { term: 'Prefix', meaning: 'A group of letters added to the start of a word that changes its meaning, such as un- in unclear.' },
            { term: 'Synonym', meaning: 'A word that has the same or almost the same meaning as another word.' },
            { term: 'Alphabetical order', meaning: 'The order of the letters A to Z, used to list words in a dictionary.' },
          ],
          flashcards: [
            fc('What is a context clue?', 'A word or idea near an unfamiliar word that helps you work out its meaning.'),
            fc('What does the prefix un- mean?', 'Not, as in unclear (not clear).'),
            fc('How is a dictionary arranged?', 'In alphabetical order from A to Z.'),
            fc('What is a synonym?', 'A word that has the same or almost the same meaning as another word.'),
          ],
          pages: [
            pg('ks2w-v-p1', 'teach', 'What does that word mean?', {
              tutorLine: 'Have you ever met a word you did not know? Good readers are word detectives. Let us see how clues, prefixes and a dictionary can help.',
              blocks: [
                p('You do not need to carry a dictionary in your head. When you meet an unfamiliar word, use the words around it. These are **context clues**.'),
                ol(['Read the whole sentence, and the sentence before it.', 'Look for clues: examples, opposites or what happens next.', 'Think of a word you already know that might mean the same.', 'Check the meaning in a dictionary.'],),
                p('A **prefix** is a group of letters added to the start of a word. It changes the meaning. Knowing common prefixes helps you work out new words.'),
                table(['Prefix', 'Meaning', 'Example'], [['un-', 'not', 'unclear = not clear'], ['dis-', 'not or opposite', 'disagree = not agree'], ['re-', 'again', 'rewrite = write again'], ['pre-', 'before', 'preview = view before'], ['mis-', 'wrongly', 'misspell = spell wrongly']]),
                p('A dictionary lists words in **alphabetical order**. Use the first letter, then the second, then the third, and so on. The guide words at the top of each page tell you the first and last word on that page.'),
                key('Reading for pleasure makes you a stronger reader. Choose books you enjoy, read a little every day and talk about what you read.', 'Reading tip'),
              ],
            }),
            pg('ks2w-v-p2', 'example', 'Using clues and the dictionary', {
              blocks: [
                quote('Tomas was reluctant to leave the beach. The sun was warm and the waves were gentle, so he pretended not to hear his dad calling.', 'An original Atlas example'),
                eg('Work out the meaning of “reluctant”.', ['Look at the clues around the word: Tomas pretended not to hear his dad calling.', 'He wanted to stay at the beach.', 'That suggests he did not want to leave.', 'The dictionary says: reluctant means unwilling and slow to do something.'], 'Not wanting to do something.'),
                eg('How does the prefix help? “The instructions were unclear.”', ['The base word is clear, which means easy to understand.', 'The prefix un- means not.', 'So unclear means not clear.'], 'unclear = not clear'),
                eg('Put these words into alphabetical order: below, bench, believe.', ['All three words start with b, then e.', 'Compare the third letter: l (believe), n (bench), l (below).', 'Believe and below both begin bel, so compare the fourth letter: i comes before o.', 'Order: believe, below, bench.'], 'believe, below, bench'),
              ],
            }),
            pg('ks2w-v-p3', 'practice', 'Your turn', {
              tutorLine: 'Be a word detective. Use the clues to work out each answer.',
              questions: [
                mcq('ks2w-v-p1q', 'What does “reluctant” mean in the model text?', ['Not wanting to do something', 'Very excited to do something', 'Unable to hear anything', 'Ready and quick to help'], 0, 'Tomas pretended not to hear his dad because he did not want to leave the beach. Reluctant means unwilling or slow to do something.'),
                mcq('ks2w-v-p2q', 'Read: “The path was treacherous after the storm. Mud slid under Maya’s boots and rocks tumbled down the slope.” What does “treacherous” mean?', ['Dangerous and not safe to use', 'Smooth and easy to walk on', 'Very short', 'Brightly lit'], 0, 'The clues — mud sliding under boots and rocks tumbling down — show that the path was dangerous.'),
                fill('ks2w-v-p3q', 'Write the whole word meaning “not agree”: [[1]]agree', [['disagree']], 'The prefix dis- can mean not or opposite, so disagree means not agree.'),
                order('ks2w-v-p4q', 'Put these words into alphabetical order.', ['below', 'bench', 'believe'], [2, 0, 1], 'Compare letter by letter: believe (beli…), below (belo…), bench (ben…). i comes before o, and both come before n.'),
                mcq('ks2w-v-p5q', 'Which word would you find between the dictionary guide words “garden” and “giant”?', ['gentle', 'gate', 'goat', 'giraffe'], 0, 'Gentle begins ge-, which comes after gar- (garden) and before gia- (giant). Gate comes before garden; goat and giraffe come after giant.'),
              ],
            }),
            pg('ks2w-v-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks2w-v-q1', 'A dictionary lists words in alphabetical order.', true, 'Dictionaries are arranged from A to Z so you can find words quickly.'),
                mcq('ks2w-v-q2', 'Read: “The soup was lukewarm, neither hot nor cold.” What does “lukewarm” mean?', ['Slightly warm, not hot', 'Boiling hot', 'Frozen solid', 'Very spicy'], 0, 'The words “neither hot nor cold” are context clues that tell us lukewarm means slightly warm.'),
                mcq('ks2w-v-q3', 'What does the prefix re- mean in “rewrite”?', ['Again', 'Not', 'Before', 'Wrongly'], 0, 'Re- means again, so rewrite means write again.'),
              ],
              blocks: [key('Use context clues, prefixes and a dictionary to work out new words. Every new word you learn makes reading easier and more fun.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Vocabulary checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks2w-v-cp1', 'Read: “The old bridge was frail and shook in the wind.” What does “frail” mean?', ['Weak and easily damaged', 'Strong and steady', 'Very wide', 'Brightly painted'], 0, 'The bridge shook in the wind, which suggests it was weak and easily damaged.'),
          mcq('ks2w-v-cp2', 'What does the prefix un- mean in “unhappy”?', ['Not', 'Again', 'Before', 'Very'], 0, 'Un- means not, so unhappy means not happy.'),
          fill('ks2w-v-cp3', 'Add the prefix mis- to “spell” to make a word meaning “spell wrongly”. Write the whole word.', [['misspell']], 'Mis- means wrongly, so misspell means spell wrongly.'),
          order('ks2w-v-cp4', 'Put these words into alphabetical order.', ['cat', 'camel', 'candle'], [1, 2, 0], 'Compare letter by letter: camel (cam…), candle (can…), cat (cat…). m comes before n, and both come before t.'),
          mcq('ks2w-v-cp5', 'Which word would you find between the guide words “pair” and “pale”?', ['palace', 'paint', 'paper', 'pear'], 0, 'Palace begins pala-, which comes after pair (pai-) and before pale (pale: the fourth letter a comes before e). Paint comes before pair; paper and pear come after pale.'),
        ],
      },
      booster: [
        mcq('ks2w-v-b1', 'What does the prefix pre- mean in “preview”?', ['Before', 'Again', 'Not', 'Wrongly'], 0, 'Pre- means before, so preview means view before.'),
        tf('ks2w-v-b2', 'Context clues are words around an unfamiliar word that help you work out its meaning.', true, 'The words around a new word often give you clues about what it means.'),
        fill('ks2w-v-b3', 'Write a word that means the opposite of “clear” by adding a prefix: [[1]]', [['unclear']], 'The prefix un- means not, so unclear means not clear.'),
      ],
    },
  ],
});
