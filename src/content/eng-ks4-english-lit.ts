import { course, eg, fc, fill, key, match, mcq, multi, p, pg, quote, REVIEW_DATE, tf, tip, ul, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-english-literature', 'edexcel-gcse-english-literature', 'ocr-gcse-english-literature'];
const SPEC_REFS = (aqa: string, edexcel: string, ocr: string) => ({
  'aqa-gcse-english-literature': aqa,
  'edexcel-gcse-english-literature': edexcel,
  'ocr-gcse-english-literature': ocr,
});

const SOLILOQUY = 'The crown is in my reach, yet still I pause. What if the night is watching? What if all the stars have turned their eyes on me and judge each thought before I act it?';
const NOVEL_EXTRACT = 'The fog rolled low over the cobbled street and swallowed the gas lamp whole. Nell pulled her shawl over her face, but the cold had already found her ankles. Through the window of the great house, she could see a fire burning for people who would never once look out.';
const POEM_A = 'The tide turns back the stones, the shore lets out its breath.';
const POEM_B = 'The street has gone to sleep; the lamps keep watch alone.';

export const engKs4EnglishLit: Course = course({
  id: 'eng-ks4-english-literature',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'english-literature',
  title: 'GCSE English Literature',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Close study of Shakespeare, the 19th-century novel, modern texts and poetry. Learn to analyse language, form and structure, use short quotations well and bring in context. Mapped to AQA, Pearson Edexcel and OCR.',
  tutorId: 'lex',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'ks4-lit-shakespeare',
      title: 'Shakespeare',
      strand: 'Shakespeare',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to read a Shakespeare play: character, theme, language and context, with an original sample soliloquy to analyse.',
      objectives: [
        'Analyse a Shakespeare play, its characters, themes and language.',
        'Use contextual knowledge and critical interpretations.',
        'Explain how dramatic methods such as soliloquy and dramatic irony affect the audience.',
      ],
      skills: ['Analysing drama', 'Using subject terminology', 'Selecting short quotations', 'Linking to context'],
      specRefs: SPEC_REFS('Shakespeare and the 19th-century novel', 'Shakespeare and post-1914 literature', 'Modern text and Shakespeare'),
      lessons: [
        {
          id: 'g4l-shakespeare',
          title: 'Reading Shakespeare: character, theme and context',
          subtitle: 'Private thoughts on a public stage',
          objective: 'Analyse how Shakespeare uses soliloquy, imagery and dramatic irony to present character and theme, and link ideas to context.',
          minutes: 10,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Soliloquy', meaning: 'A speech in which a character alone on stage shares their private thoughts with the audience.' },
            { term: 'Dramatic irony', meaning: 'When the audience knows something that a character on stage does not.' },
            { term: 'Blank verse', meaning: 'Unrhymed lines of poetry, usually in iambic pentameter, that Shakespeare often uses for noble characters.' },
            { term: 'Context', meaning: 'The beliefs, values and events of the time a text was written or set. In essays this is AO3.' },
          ],
          flashcards: [
            fc('What is a soliloquy?', 'A speech in which a character alone on stage shares their private thoughts with the audience.'),
            fc('What is dramatic irony?', 'When the audience knows something a character does not.'),
            fc('What does AO3 ask you to do?', 'Show understanding of the relationships between texts and the contexts in which they were written.'),
          ],
          pages: [
            pg('g4l-sh-p1', 'teach', 'How a play speaks to us', {
              tutorLine: 'Hey, I’m Lex! A Shakespeare play was written to be acted, not just read. Let’s look at the tools Shakespeare uses to show us what a character is really thinking.',
              blocks: [
                p('Shakespeare presents character and theme through what characters **say**, what they **do** and how the **audience is placed** to judge them. Three methods are especially useful to analyse.'),
                ul(['A **soliloquy** lets a character think aloud. Because nobody else is on stage, the audience hears honest, private thoughts.', '**Dramatic irony** happens when we know something a character does not. This can build tension, pity or a sense of doom.', '**Imagery** (repeated images such as light and dark, blood, or watching eyes) builds a pattern that points to a theme.']),
                tip('Shakespeare often uses blank verse (unrhymed iambic pentameter) for serious characters and prose for comic or lower-status characters. The shift between the two can reveal a change in a character’s state of mind.', 'Form and structure'),
                key('An analysis answer needs a point, a short quotation, the method, and the effect on the audience. Context (AO3) explains why people of the time might respond as they did.', 'The four-step answer'),
              ],
            }),
            pg('g4l-sh-p2', 'example', 'Inside a troubled mind', {
              blocks: [
                quote(SOLILOQUY, 'An original sample soliloquy, written for Atlas'),
                eg('What does the soliloquy reveal about Miran?', ['Miran is alone and speaks directly to himself, so the audience hears his private doubts.', '“yet still I pause” uses a short clause after the comma, which slows the line and mirrors his hesitation.', 'The rhetorical questions “What if the night is watching?” show fear. The stars are personified as judges, “turned their eyes on me”, which suggests guilt and the feeling of being watched.'], 'Miran is ambitious but guilty and uncertain: he imagines that the whole night is watching and judging him.'),
                eg('Linking to context', ['Many plays of Shakespeare’s time show a king as God’s chosen ruler, so rebelling against one was seen as a serious crime with spiritual consequences.', 'This helps a modern audience understand why Miran imagines the stars “judge each thought before I act it”.'], 'Context should support your reading, not replace it. Quote the text first, then explain context.'),
                tip('Useful phrases: “This suggests…”, “The audience would feel…”, “This creates tension because dramatic irony means we already know…”.', 'Useful phrases'),
              ],
            }),
            pg('g4l-sh-p3', 'practice', 'Your turn', {
              tutorLine: 'Read the soliloquy again and answer these questions.',
              blocks: [quote(SOLILOQUY, 'An original sample soliloquy, written for Atlas')],
              questions: [
                mcq('g4l-sh-p1q', 'What is a soliloquy?', ['A speech in which a character alone on stage shares their private thoughts with the audience', 'A conversation between two characters on stage', 'A song sung at the end of a play', 'A stage direction that tells actors where to stand'], 0, 'A soliloquy is a speech in which a character, alone on stage, reveals their private thoughts to the audience.'),
                mcq('g4l-sh-p2q', 'Miran says the stars have “turned their eyes on me”. Which method is the writer using?', ['Personification', 'Rhyme', 'Stage directions', 'Comic relief'], 0, 'Giving the stars eyes is personification. It makes them seem like watchful judges, which suggests Miran feels guilty.'),
                multi('g4l-sh-p3q', 'Select ALL the features that are typical of a Shakespearean tragedy.', ['A noble hero with a fatal flaw', 'Dramatic irony', 'Soliloquies that reveal private thoughts', 'A modern police investigation'], [0, 1, 2], 'Tragic heroes often have a fatal flaw, and Shakespeare uses dramatic irony and soliloquies to build tension and reveal character. A modern police investigation is not a typical feature.'),
                written('g4l-sh-p4q', 'Explain how the soliloquy helps the audience understand Miran’s state of mind. Use a short quotation.', 2, [
                  { text: 'A point about his state of mind: hesitant, ambitious, frightened, guilty or uncertain.', accepted: ['hesitat', 'pause', 'uncertain', 'guilt', 'guilty', 'feared', 'fear', 'frightened', 'worried', 'ambitious', 'doubt'] },
                  { text: 'A short quotation that supports the point, with a comment on its effect, e.g. “yet still I pause”, “What if the night is watching?”, “the stars have turned their eyes on me” / “judge each thought”.', accepted: ['pause', 'watching', 'stars', 'eyes', 'judge', 'reach', 'question'] },
                ], 'Miran is torn between ambition and guilt. He says “yet still I pause”, which shows he hesitates before acting. His question “What if the night is watching?” reveals his fear, and the image of the stars having “turned their eyes on me” suggests he feels that his guilty thoughts are being judged.', 'State his feeling first, then quote two or three words and explain what they show.', { hint: 'Look at the short clause after the comma and at the questions.' }),
              ],
            }),
            pg('g4l-sh-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4l-sh-q1', 'Dramatic irony occurs when the audience knows something a character on stage does not.', true, 'Dramatic irony is when the audience knows more than the character, which can build tension or pity.'),
                fill('g4l-sh-q2', 'Shakespeare often writes serious speeches in [[1]], which is unrhymed iambic pentameter.', [['blank verse']], 'Blank verse is unrhymed iambic pentameter.'),
                mcq('g4l-sh-q3', 'Why is context (AO3) important in a Shakespeare essay?', ['It helps explain why characters and audiences of the time might think or feel differently from us', 'It replaces the need for quotations', 'It means spelling and punctuation', 'It only matters when studying poetry'], 0, 'Context helps you explain characters’ choices and the reactions of the original audience. It supports textual evidence; it does not replace it.'),
              ],
              blocks: [key('Write about methods (soliloquy, imagery, dramatic irony), quote a few words, explain the effect on the audience, and use context to support your ideas.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Shakespeare checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4l-sh-cp1', 'Which sentence best explains dramatic irony?', ['The audience knows something that a character on stage does not', 'A character speaks alone on stage', 'The play ends with a wedding', 'A character makes a joke to the audience'], 0, 'Dramatic irony is when the audience knows something a character does not, which creates tension or pity.'),
          match('g4l-sh-cp2', 'Match each method to its meaning.', ['Soliloquy', 'Dramatic irony', 'Imagery'], ['Descriptive language that creates a picture and often points to a theme', 'A speech that reveals a character’s private thoughts', 'When the audience knows something the character does not'], [1, 2, 0], 'A soliloquy reveals private thoughts; dramatic irony means the audience knows more; imagery creates pictures and can build a pattern of ideas.'),
          tf('g4l-sh-cp3', 'Context includes the beliefs of the time a play was written and the time in which it is set.', true, 'Context covers both when a text was written and when it is set, and how these shape characters and audiences.'),
          mcq('g4l-sh-cp4', 'Which sentence is the best thesis (main argument) for an essay about ambition?', ['The play presents ambition as a dangerous force that grows when it is fed.', 'Shakespeare uses lots of words in this play.', 'Ambition is bad.', 'In this essay I will talk about ambition.'], 0, 'A thesis makes a clear, arguable point about how the play presents its ideas. The other options are vague, obvious or a plan rather than an argument.'),
          written('g4l-sh-cp5', 'Explain how the writer presents guilt in the original extract from the soliloquy. Use a short quotation.', 2, [
            { text: 'A clear point: Miran feels watched or judged, which suggests guilt.', accepted: ['guilt', 'guilty', 'watched', 'judge', 'watched', 'conscience', 'punish'] },
            { text: 'A short quotation and comment on effect, e.g. the stars have “turned their eyes on me” (personification) or “judge each thought” (he believes even his thoughts are on trial).', accepted: ['eyes', 'stars', 'judge', 'watching', 'thought'] },
          ], 'Guilt is presented through the personification of the stars. Miran imagines they have “turned their eyes on me”, so he feels watched. The verb “judge” shows he believes his thoughts are already on trial, as if his conscience is accusing him.', 'Make a point about guilt, then quote the words that show it.', { hint: 'Look at how the stars are described.' }),
        ],
      },
      booster: [
        mcq('g4l-sh-b1', 'Which method reveals a character’s private thoughts to the audience?', ['Soliloquy', 'Pun', 'Stage fight', 'Rhyming couplet'], 0, 'A soliloquy is a speech in which a character alone on stage shares private thoughts with the audience.'),
        fill('g4l-sh-b2', 'A character who speaks alone on stage most likely shares his or her thoughts in a [[1]].', [['soliloquy']], 'A soliloquy reveals private thoughts.'),
        tf('g4l-sh-b3', 'A good essay paragraph should include a short quotation and an explanation of its effect on the audience.', true, 'Always support your point with a short quotation and explain how it affects the audience.'),
      ],
    },
    {
      id: 'ks4-lit-novel',
      title: 'The 19th-century novel',
      strand: '19th-century novel',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to analyse setting, character, theme and context in a 19th-century novel, using short, well-chosen quotations. Includes an original sample extract.',
      objectives: [
        'Analyse plot, characterisation, themes and setting.',
        'Support ideas with judicious quotations.',
        'Explain how context shapes the novel’s themes and characters.',
      ],
      skills: ['Analysing prose', 'Selecting judicious quotations', 'Commenting on setting', 'Using context (AO3)'],
      specRefs: SPEC_REFS('Shakespeare and the 19th-century novel', '19th-century novel and Shakespeare', '19th-century prose'),
      lessons: [
        {
          id: 'g4l-novel-craft',
          title: 'The 19th-century novel: setting, character and evidence',
          subtitle: 'Close analysis of prose',
          objective: 'Analyse how a 19th-century novelist uses setting and contrast to present character and theme, and support ideas with short, judicious quotations.',
          minutes: 10,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pathetic fallacy', meaning: 'Using weather or nature to reflect a mood or feeling, such as fog that seems to swallow the light.' },
            { term: 'Serialisation', meaning: 'Publishing a novel in parts, as 19th-century magazines often did. It explains why many chapters end with suspense.' },
            { term: 'Judicious quotation', meaning: 'A short, well-chosen quotation that directly supports your point.' },
            { term: 'Contrast', meaning: 'Placing two opposing people, places or ideas side by side to highlight the difference.' },
          ],
          flashcards: [
            fc('What is pathetic fallacy?', 'Using weather or nature to reflect a mood or feeling.'),
            fc('Why do many 19th-century novels end chapters with suspense?', 'They were often published in serial instalments, so each ending had to keep readers wanting the next part.'),
            fc('What is a judicious quotation?', 'A short, well-chosen quotation that directly supports your point.'),
          ],
          pages: [
            pg('g4l-nv-p1', 'teach', 'The world of the novel', {
              tutorLine: 'Hey, I’m Lex! Novelists build a whole world out of small details. Today we look at how setting and contrast reveal character and theme.',
              blocks: [
                p('A 19th-century novel was often written for readers who bought it in monthly parts. Writers needed each chapter to end on a moment of suspense, and they often explored the big social questions of the age: class, poverty, gender, work and the growing industrial cities.'),
                ul(['**Setting** is more than a backdrop. A description of a street, house or landscape can create mood and hint at a character’s place in society.', '**Pathetic fallacy** uses weather or nature to reflect a feeling. Fog, rain, darkness or sunlight can shape how we read a scene.', '**Contrast** places two things side by side: the cold street and the warm fire, the poor child and the rich family, the old house and the new factory.', '**Narration** matters too. A first-person narrator (“I”) has a limited view and may not be reliable; a third-person narrator can move between characters.']),
                tip('When you quote, choose two or three words and embed them in your own sentence. A judicious quotation is short, precise and directly proves your point.', 'Quote like a critic'),
                key('Write about the writer’s methods (setting, contrast, narration, imagery), then explain the effect on the reader and link to theme or context.', 'The four-step answer'),
              ],
            }),
            pg('g4l-nv-p2', 'example', 'Reading an extract closely', {
              blocks: [
                quote(NOVEL_EXTRACT, 'An original sample extract, written for Atlas'),
                eg('What does the setting suggest?', ['The fog “swallowed the gas lamp whole”. The verb “swallowed” is personification: the fog seems like a hungry creature that eats the light.', 'This creates a dark, threatening mood and shows that Nell is almost invisible in the street, which hints that she is unimportant to the rich people nearby.'], 'The fog is presented as powerful and hungry, making the street dark and unsafe.'),
                eg('What does the contrast show?', ['Nell is outside in the cold, which has “found her ankles”. Inside, a fire burns for people who “would never once look out”.', 'The contrast between cold street and warm fire highlights the gap between rich and poor. “Would never once look out” suggests the wealthy are indifferent to people like Nell.'], 'The writer presents a society divided by wealth and careless indifference.'),
                tip('Name the method, quote a few words, explain the effect, then link to theme (poverty, class, indifference) and context (Victorian attitudes to the poor).', 'Structure of a paragraph'),
              ],
            }),
            pg('g4l-nv-p3', 'practice', 'Your turn', {
              tutorLine: 'Re-read the extract and answer the questions.',
              blocks: [quote(NOVEL_EXTRACT, 'An original sample extract, written for Atlas')],
              questions: [
                mcq('g4l-nv-p1q', 'What is pathetic fallacy?', ['Using weather or nature to reflect a mood', 'A character who is always sad', 'A false ending in a novel', 'A humorous scene in a serious book'], 0, 'Pathetic fallacy is using weather or nature to reflect a mood or feeling.'),
                mcq('g4l-nv-p2q', 'In the extract, the fog “swallowed the gas lamp whole”. What does this suggest?', ['The fog is thick and overwhelming, making the street dark and threatening', 'The fog is thin and easy to see through', 'Nell is carrying a lamp', 'The great house is on fire'], 0, '“Swallowed … whole” makes the fog seem thick, hungry and powerful, hiding the light and creating a threatening mood.'),
                multi('g4l-nv-p3q', 'Select ALL the details that show the contrast between Nell and the people in the great house.', ['The cold has “found her ankles” while a fire burns inside', 'Nell is outside the window', 'The fire burns for people who “would never once look out”', 'The street is made of cobbles'], [0, 1, 2], 'The cold outside, Nell’s position at the window and the people who never look out all set Nell against the wealthy family. Cobbles are simply a detail of the setting.'),
                written('g4l-nv-p4q', 'How does the writer present the gap between rich and poor in the extract? Use a short quotation.', 2, [
                  { text: 'A point about inequality, contrast or indifference: the rich are warm inside while Nell is cold outside, or the rich ignore her.', accepted: ['rich', 'poor', 'contrast', 'indifferent', 'ignor', 'wealth', 'inequal', 'gap', 'cold', 'warm'] },
                  { text: 'A short quotation with comment, e.g. “the cold had already found her ankles”, “would never once look out”, “fire burning”, “swallowed the gas lamp whole”.', accepted: ['cold', 'found her ankles', 'never once look out', 'fire', 'swallowed', 'gas lamp', 'window'] },
                ], 'The writer highlights the gap between rich and poor through contrast. Nell stands outside, where the cold has “found her ankles”, while inside a fire burns for people who “would never once look out”. The phrase “never once look out” suggests the wealthy are indifferent to the poor, which presents society as divided and uncaring.', 'Make a point about the gap between rich and poor, then quote a few words that show it.', { hint: 'Look at what is outside the window and what is inside the house.' }),
              ],
            }),
            pg('g4l-nv-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4l-nv-q1', 'A judicious quotation is short, precise and directly supports your point.', true, 'Judicious means well-chosen: short, precise and directly relevant to your point.'),
                mcq('g4l-nv-q2', 'Why did many 19th-century novels end chapters with suspense?', ['They were often published in serial instalments, so endings kept readers wanting the next part', 'Authors were paid by the paragraph', 'Novels had to be written in one sitting', 'Readers disliked chapter titles'], 0, 'Serial publication meant readers waited for the next instalment, so writers ended chapters on a cliffhanger.'),
                fill('g4l-nv-q3', 'A story told by a character who uses “I” has a [[1]]-person narrator.', [['first']], 'A narrator who is part of the story and uses “I” is a first-person narrator.'),
              ],
              blocks: [key('Analyse setting, contrast and narration. Quote two or three words, explain the effect and link to theme or context.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: '19th-century novel checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4l-nv-cp1', 'Which is the best short quotation to support a point that the fog hides the street?', ['“swallowed the lamp whole”', 'The whole first paragraph copied out', '“Nell”', '“Through the window”'], 0, '“Swallowed the lamp whole” is short, precise and directly shows the fog overwhelming the light.'),
          match('g4l-nv-cp2', 'Match each term to its meaning.', ['Pathetic fallacy', 'Cliffhanger', 'First-person narrator', 'Contrast'], ['Placing two opposing ideas or people side by side', 'Using weather or nature to reflect a mood', 'A narrator who is a character in the story and uses “I”', 'Ending a chapter on a moment of suspense'], [1, 3, 2, 0], 'Pathetic fallacy links weather to mood; a cliffhanger ends a chapter on suspense; a first-person narrator uses “I” and is in the story; contrast places opposites side by side.'),
          tf('g4l-nv-cp3', 'AO3 requires you to understand the relationships between texts and the contexts in which they were written.', true, 'AO3 is about context: how the time, place and society of a text shape its ideas.'),
          fill('g4l-nv-cp4', 'A writer who uses weather to reflect a character’s sadness is using pathetic [[1]].', [['fallacy']], 'Pathetic fallacy uses weather or nature to reflect mood.'),
          written('g4l-nv-cp5', 'Explain how the writer uses one detail of setting to create mood in the extract.', 2, [
            { text: 'A mood word: dark, threatening, gloomy, cold, lonely, oppressive, tense.', accepted: ['dark', 'threat', 'gloom', 'cold', 'lonely', 'oppress', 'tense', 'unsettl', 'unsafe', 'isolat'] },
            { text: 'A detail from the extract with a comment, e.g. “swallowed the gas lamp whole”, “fog rolled low”, “cobbled street”, “cold had already found her ankles”.', accepted: ['swallowed', 'fog', 'gas lamp', 'cobbled', 'cold', 'found her ankles', 'shawl', 'window'] },
          ], 'The setting creates a dark, threatening mood. The fog “swallowed the gas lamp whole”, which makes it sound as if the fog is eating the light. This leaves the street in darkness and makes Nell seem small and unsafe.', 'Name the mood first, then quote the words that create it.', { hint: 'Think about what the fog does to the light.' }),
        ],
      },
      booster: [
        mcq('g4l-nv-b1', 'Which detail from the extract is part of the setting?', ['The fog and the cobbled street', 'Nell’s decision to walk home', 'Nell’s fear of the cold', 'The writer’s name'], 0, 'The fog and the cobbled street describe where the scene takes place, so they are part of the setting.'),
        fill('g4l-nv-b2', 'A story told by a character using “I” is written in the [[1]] person.', [['first']], 'A character-narrator who uses “I” writes in the first person.'),
        tf('g4l-nv-b3', 'Short quotations are usually better than long ones because you can analyse every word in detail.', true, 'A short quotation lets you zoom in on individual words and explain their effects precisely.'),
      ],
    },
    {
      id: 'ks4-lit-modern-poetry',
      title: 'Modern texts and poetry',
      strand: 'Modern texts and poetry',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analysing a modern play or novel, comparing poems from different periods and approaching unseen poetry with confidence. Includes two original sample poems.',
      objectives: [
        'Analyse a modern play or novel and poetry from different periods.',
        'Compare poems and explore unseen poetry.',
        'Comment on form, structure and language and explain effects on the reader or audience.',
      ],
      skills: ['Analysing modern drama', 'Analysing poetry', 'Comparing texts', 'Unseen poetry analysis'],
      specRefs: SPEC_REFS('Modern texts and poetry', 'Post-1914 literature and poetry since 1789', 'Modern text and poetry across time'),
      lessons: [
        {
          id: 'g4l-modern-poetry',
          title: 'Modern texts and poetry: comparison and unseen analysis',
          subtitle: 'Stage directions, voices and structure',
          objective: 'Analyse modern drama and poetry, compare two poems using evidence from both, and use a clear method for unseen poetry.',
          minutes: 11,
          tutorId: 'lex',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Enjambment', meaning: 'When a sentence continues across a line break without a pause.' },
            { term: 'Caesura', meaning: 'A pause in the middle of a line of poetry, often shown by punctuation.' },
            { term: 'Personification', meaning: 'Giving human or living qualities to an object, place or idea.' },
            { term: 'Tone', meaning: 'The speaker’s attitude or feeling, such as calm, bitter, admiring or lonely.' },
          ],
          flashcards: [
            fc('What is enjambment?', 'When a sentence runs over the end of a line into the next line without a pause.'),
            fc('What is caesura?', 'A pause in the middle of a line of poetry.'),
            fc('What are the first steps with an unseen poem?', 'Read it twice. Work out who is speaking, what happens, the mood and where the poem shifts.'),
          ],
          pages: [
            pg('g4l-mp-p1', 'teach', 'Two kinds of text, one set of skills', {
              tutorLine: 'Hey, I’m Lex! Modern plays and poems ask you to notice how a writer shapes what you see and hear. Let’s build a method that works every time.',
              blocks: [
                p('A **modern play or novel** (written after 1914) often uses ordinary speech to explore big social questions. In a play, **stage directions** tell us about setting, movement, light and mood. What characters say, what they do and what the audience already knows all create meaning. For example, in An Inspector Calls, J. B. Priestley sets the play in 1912 but wrote it in 1945, so the audience knows a war is coming that the characters cannot yet imagine.'),
                p('**Poetry** asks you to look at three layers at once:'),
                ul(['**Language**: imagery, word choice, personification, simile and metaphor.', '**Form**: who is speaking, how many stanzas, rhyme and rhythm, whether the poem is a sonnet, a monologue or free verse.', '**Structure**: how the poem moves and changes. Look for a **volta** (a turn or shift in ideas), **enjambment** (sentences running over lines) and **caesura** (a pause in the middle of a line).']),
                tip('A simple method for unseen poetry: 1) Read twice. 2) Who is speaking, and about what? 3) What is the mood or tone? 4) Where does the poem shift? 5) Which two or three methods create that effect?', 'Unseen poetry method'),
                key('When comparing, write about BOTH texts in every paragraph, using linking words such as “similarly”, “whereas”, “in contrast” and “both poets”.', 'Comparing well'),
              ],
            }),
            pg('g4l-mp-p2', 'example', 'Comparing two poems', {
              blocks: [
                quote(POEM_A, 'An original sample poem, written for Atlas'),
                quote(POEM_B, 'An original sample poem, written for Atlas'),
                eg('What do the poems share?', ['Both poets personify the setting. In poem A, “the shore lets out its breath” makes the shore sound like a living body relaxing.', 'In poem B, “The street has gone to sleep” gives the street a human need for rest, and “the lamps keep watch alone” gives the lamps the human action of keeping watch.'], 'Both poems make their settings seem alive through personification.'),
                eg('How do they differ?', ['Poem A feels calm and relieved: the tide “turns back” and the shore releases its breath, as if a struggle is over.', 'Poem B feels lonely and watchful: the street is asleep and only the lamps are awake, and the word “alone” suggests isolation.'], 'A comparison needs a difference as well as a similarity: both use personification, but poem A feels calm while poem B feels lonely.'),
                tip('Compare ideas, not just techniques. Say what each poet is showing (calm, loneliness, change, memory) and then how the methods create it.', 'Compare ideas'),
              ],
            }),
            pg('g4l-mp-p3', 'practice', 'Your turn', {
              tutorLine: 'Use both sample poems to answer the questions.',
              blocks: [quote(POEM_A, 'An original sample poem, written for Atlas'), quote(POEM_B, 'An original sample poem, written for Atlas')],
              questions: [
                mcq('g4l-mp-p1q', 'Which word describes a sentence continuing across a line break in poetry?', ['Enjambment', 'Caesura', 'Stanza', 'Rhyme'], 0, 'Enjambment is when a sentence runs over a line break without a pause.'),
                mcq('g4l-mp-p2q', 'In the sample poems, what does “the shore lets out its breath” suggest?', ['The sea and shore seem calm and relieved, as if releasing tension', 'The shore is frightened of the tide', 'The sea is completely silent', 'The shore is made of stone'], 0, '“Lets out its breath” is personification: it makes the shore sound like a person relaxing after effort, creating a calm mood.'),
                multi('g4l-mp-p3q', 'Select ALL the statements that make a good comparison.', ['Both poets present nature as alive, using personification.', 'In poem A the shore “lets out its breath”, while in poem B the lamps “keep watch alone”.', 'Poem A is about a shore and poem B is about a street.', 'The poets both use personification, but poem B creates a lonelier mood than poem A.'], [0, 1, 3], 'A good comparison connects both texts, uses evidence from each and comments on effects. Simply naming the subject of each poem does not compare anything.'),
                written('g4l-mp-p4q', 'Compare how the two sample poems present the setting. Use a short quotation from each poem.', 3, [
                  { text: 'A point about similarity: both poets personify the setting and make it seem alive or human.', accepted: ['personif', 'alive', 'human', 'both'] },
                  { text: 'Evidence from both poems, e.g. poem A “lets out its breath”, poem B “lamp(s) keep watch alone” / “street has gone to sleep”.', accepted: ['breath', 'shore', 'tide', 'sleep', 'watch', 'lamps', 'street'] },
                  { text: 'A difference in mood or effect: poem A feels calm or relieved, while poem B feels lonely, watchful or isolated.', accepted: ['calm', 'relieved', 'relief', 'relax', 'lonel', 'alone', 'isolat', 'watch', 'quiet', 'still', 'sleep'] },
                ], 'Both poets personify the setting to make it seem alive. In poem A, “the shore lets out its breath” suggests the shore is relaxing after the tide has turned, which creates a calm, relieved mood. In contrast, poem B presents a lonely setting: “the street has gone to sleep” and “the lamps keep watch alone”. The word “alone” makes the lamps seem like the only watchers in an empty city, creating a quiet, isolated mood.', 'Write about both poems in the same paragraph: a similarity, a quotation from each, then a difference in mood.', { hint: 'Compare the mood of the shore with the mood of the street.' }),
              ],
            }),
            pg('g4l-mp-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4l-mp-q1', 'When comparing poems, you should write about both poems and the similarities or differences between them.', true, 'A comparison must discuss both texts and say how they are alike or different.'),
                mcq('g4l-mp-q2', 'Which is the best first step when you meet an unseen poem?', ['Read it twice and identify who is speaking, what it is about and the overall mood', 'Count the words in each line', 'Write your conclusion before reading', 'Ignore the title'], 0, 'Reading twice and working out the speaker, subject and mood gives you a firm base for analysis.'),
                fill('g4l-mp-q3', 'A pause in the middle of a line of poetry is called a [[1]].', [['caesura']], 'A caesura is a pause within a line, often marked by punctuation.'),
              ],
              blocks: [key('For poetry and comparison: name the method, quote a few words from each poem, explain the effect and say how the moods or ideas are similar or different.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Modern texts and poetry checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4l-mp-cp1', 'Why do stage directions matter in a modern play?', ['They tell us about setting, movement and mood beyond what the characters say', 'They show which act the play is in', 'They are written by the audience', 'They replace the need to analyse language'], 0, 'Stage directions give us information about setting, lighting, movement and mood that dialogue alone does not provide.'),
          match('g4l-mp-cp2', 'Match each term to its meaning.', ['Enjambment', 'Caesura', 'Stanza', 'Tone'], ['A group of lines in a poem, like a paragraph', 'A sentence running across a line break without a pause', 'The speaker’s attitude or feeling', 'A pause in the middle of a line'], [1, 3, 0, 2], 'Enjambment runs over a line break; caesura is a mid-line pause; a stanza is a group of lines; tone is the speaker’s attitude or feeling.'),
          tf('g4l-mp-cp3', 'An unseen poem is one you have not studied before, so you must work out its meaning from the poem itself.', true, 'In an unseen poetry question you analyse the poem using only the text in front of you.'),
          mcq('g4l-mp-cp4', 'Which sentence compares the two sample poems most effectively?', ['Both poems personify their settings, but poem B creates a lonelier mood than poem A.', 'Poem A is good and poem B is also nice.', 'Poem A has a shore and poem B has a street.', 'In this essay I will compare two poems.'], 0, 'This sentence makes a point about both poems, uses a linking idea (personification) and explains a difference in effect.'),
          written('g4l-mp-cp5', 'Explain how a poet’s use of personification can create mood. Use an example of your own or from the sample poems.', 2, [
            { text: 'A definition or clear idea: personification gives human or living qualities to an object, place or idea.', accepted: ['human', 'living', 'personif', 'animal', 'body', 'act like'] },
            { text: 'An example with a mood effect, e.g. “the shore lets out its breath” creates calm; “lamps keep watch alone” creates loneliness; “the fog swallowed the light” creates a threatening mood.', accepted: ['breath', 'shore', 'watch', 'alone', 'lonel', 'sleep', 'swallow', 'fog', 'calm', 'relief', 'threat', 'quiet'] },
          ], 'Personification gives an object or place human qualities, which makes the reader respond to it as if it were alive. For example, “the shore lets out its breath” makes the shore sound like a person relaxing after effort, which creates a calm, relieved mood.', 'Say what personification does, then give an example and name the mood it creates.', { hint: 'Think about what the shore or the lamps are made to do.' }),
        ],
      },
      booster: [
        mcq('g4l-mp-b1', 'Which technique gives human qualities to an object or place?', ['Personification', 'Alliteration', 'Simile', 'Rhyme'], 0, 'Personification gives human or living qualities to non-human things.'),
        fill('g4l-mp-b2', 'The overall feeling or attitude of a poem is its [[1]].', [['tone', 'mood']], 'The overall feeling or attitude is the tone or mood.'),
        tf('g4l-mp-b3', 'A good comparison point should be supported with a quotation from each poem.', true, 'Comparison points need evidence from both poems to show how they are similar or different.'),
      ],
    },
  ],
});

export default engKs4EnglishLit;
