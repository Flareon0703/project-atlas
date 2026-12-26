import { eg, fc, fill, key, match, mcq, multi, ol, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** A-Level History, Geography, French and Spanish (England post-16): one lesson per mapped topic. */
export const expE10: TopicExpansion[] = [
  {
    courseId: 'eng-post16-history',
    topic: {
      id: 'p16-history-british',
      title: 'British history study',
      strand: 'British history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse change and continuity over a British period, judge turning points and support arguments with evidence.',
      objectives: ['Analyse change and continuity over a defined British period.'],
      lessons: [
        {
          id: 'xl-p16-history-british',
          title: 'Measuring change and continuity',
          subtitle: 'Analysing a British period',
          objective: 'Analyse change and continuity over a British period and support judgements with evidence.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Change', meaning: 'A shift in ideas, society, economy or politics over time.' },
            { term: 'Continuity', meaning: 'Something that stays the same across a period.' },
            { term: 'Turning point', meaning: 'A moment when the direction or pace of change alters.' },
          ],
          flashcards: [
            fc('What does continuity mean in history?', 'Something that stays the same over a period.'),
            fc('Name three tests for judging how big a change was.', 'Its extent (who was affected), its pace (how fast it happened) and its depth (how far it changed everyday life).'),
          ],
          pages: [
            pg('p16-history-british-1', 'teach', 'Change and continuity', {
              tutorLine: 'I am Chronos. Let us look at how historians judge whether a period really changed Britain.',
              blocks: [
                p('Historians study a period by tracking two things at once: **change** and **continuity**. Change is a shift in ideas, economy, society or politics. Continuity is something that stays the same. A good answer judges both, because most periods mix the two.'),
                table(['Test', 'Question to ask'], [['Extent', 'How many people and places did it affect?'], ['Pace', 'Did it happen quickly or slowly?'], ['Depth', 'Did it alter everyday life or only the law?']]),
                ul(['**Turning point:** a moment when the pace or direction of change shifts.', '**Short-term change:** an alteration that may not last.', '**Long-term change:** a shift that outlives the people who began it.']),
                key('Change is not always progress. A change can make life worse for some groups while improving it for others.', 'Remember'),
                tip('Always ask "for whom?" when you judge change. Factory owners and factory workers experienced industrialisation very differently.', 'Exam tip'),
              ],
            }),
            pg('p16-history-british-2', 'example', 'Worked examples', {
              blocks: [
                eg('Did industrialisation change Britain between about 1750 and 1900?', ['Identify the biggest shifts: factory production, rapid growth of towns, railways and a larger middle class.', 'Note the pace: these changes were slow at first and faster after about 1850.', 'Look for continuity: the monarchy, land ownership and much rural life carried on.', 'Judge the balance: huge economic change, but uneven across regions and classes.'], 'Strong change in the economy and in cities, with important continuity in politics and rural society.'),
                eg('Was the Reform Act of 1832 a turning point in British politics?', ['State what changed: seats in Parliament were redistributed and more men in towns gained the vote.', 'State what stayed the same: many working-class people and all women could not vote.', 'Compare with later reform: further Acts in 1867 and 1884 widened the electorate.', 'Judge: an important step, but a limited one.'], 'A significant step towards wider representation, but continuity in who held power.'),
                tip('Support every judgement with specific evidence. "Change was limited" means little without an example of what stayed the same.', 'Exam tip'),
              ],
            }),
            pg('p16-history-british-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on change and continuity.',
              questions: [
                mcq('xq-p16-history-british-p1', 'A historian asks "How many people did this reform affect?" Which test of change is this?', ['Pace', 'Depth', 'Extent', 'Continuity'], 2, 'Extent asks how many people and places a change touched. Pace is about speed, and depth is about how far everyday life altered.'),
                tf('xq-p16-history-british-p2', 'Continuity means that nothing at all happened during a period.', false, 'Continuity means things that stayed the same. It can exist alongside major change in other areas of life.'),
                fill('xq-p16-history-british-p3', 'A moment when the direction or pace of change shifts is called a turning [[1]].', [['point']], 'A turning point is a moment when the course or speed of change alters.'),
              ],
            }),
            pg('p16-history-british-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-history-british-q1', 'Which question best tests the depth of a change?', ['Did it happen within one year?', 'Did it affect only London?', 'Did it change how ordinary people lived each day?', 'Did a king approve it?'], 2, 'Depth asks how far everyday life was altered, not only how fast or how widely a change happened.'),
                multi('xq-p16-history-british-q2', 'Which of these are signs of continuity in a period of industrial change?', ['The monarchy continued to exist.', 'Many people still lived in villages.', 'Every worker moved into a factory.', 'Land ownership stayed in the hands of the same families.'], [0, 1, 3], 'Continuity means things that carried on: the monarchy, rural life for many people and land ownership. "Every worker moved" is both false and a claim of total change.'),
                fill('xq-p16-history-british-q3', 'When historians judge a change "for whom?", they are checking who gained and who lost, which is part of its [[1]].', [['extent', 'impact']], 'Asking "for whom?" tests who gained and who lost, which is part of judging how far a change reached.'),
              ],
              blocks: [key('Judge change by extent, pace and depth, and set it against continuity. Always ask who gained and who lost.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: British history study',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-history-british-c1', 'Which phrase best describes a turning point?', ['A change that lasts one day', 'A fact that never changes', 'A moment when the direction or pace of change changes', 'A law passed by Parliament'], 2, 'A turning point is a moment when the direction or pace of change shifts.'),
          tf('xq-p16-history-british-c2', 'A change that affects only a small group of people can still be judged as limited in extent.', true, 'Extent measures how many people were affected, so a change touching only a few people is limited in extent.'),
          match('xq-p16-history-british-c3', 'Match each test of change to its question.', ['Extent', 'Pace', 'Depth'], ['How far did everyday life change?', 'How many people did it affect?', 'How quickly did it happen?'], [1, 2, 0], 'Extent asks how many people were affected, pace asks how quickly, and depth asks how far everyday life altered.'),
          fill('xq-p16-history-british-c4', 'While factories were spreading in industrial towns, many villages kept their old ways of life. This is an example of [[1]].', [['continuity']], 'Something that carries on while other things change is continuity.'),
        ],
      },
      booster: [
        mcq('xq-p16-history-british-b1', 'Which answer uses evidence best?', ['Britain changed a lot in the 1800s.', 'Everything changed completely.', 'Nothing stayed the same.', 'Industrialisation changed Britain because towns grew quickly and railways spread, while rural life continued for many.'], 3, 'The best answer combines specific evidence of change with a point about continuity.'),
        fill('xq-p16-history-british-b2', 'The speed at which a change happens is its [[1]].', [['pace']], 'Pace is the speed of change.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-history',
    topic: {
      id: 'p16-history-world',
      title: 'Non-British history study',
      strand: 'World history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Evaluate historical interpretations of a non-British period and explain why historians reach different conclusions.',
      objectives: ['Analyse a non-British period and respond to historical interpretations.'],
      lessons: [
        {
          id: 'xl-p16-history-world',
          title: 'Working with historical interpretations',
          subtitle: 'Evidence, questions and debate',
          objective: 'Analyse a non-British period and evaluate the interpretations historians make about it.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Interpretation', meaning: 'A historian’s explanation or judgement about the past, based on evidence.' },
            { term: 'Bias', meaning: 'A leaning towards one view that can affect how evidence is chosen or used.' },
            { term: 'Historiography', meaning: 'The study of how historians have written about a subject over time.' },
          ],
          flashcards: [
            fc('What is a historical interpretation?', 'A historian’s evidence-based explanation or judgement about the past.'),
            fc('Give two reasons why historians disagree about the same event.', 'They ask different questions, and they select and weigh evidence differently.'),
          ],
          pages: [
            pg('p16-history-world-1', 'teach', 'What is an interpretation?', {
              tutorLine: 'I am Chronos. Historians rarely agree completely. Today we learn how to judge their interpretations.',
              blocks: [
                p('An **interpretation** is a historian’s explanation of the past. It rests on selected evidence and on the questions the historian asks. Two historians can study the same events and reach different conclusions.'),
                ul(['They **select** different evidence from the sources available.', 'They ask **different questions**, such as why something happened rather than how.', 'They write in a different **context**, which shapes what seems important to them.', 'They **weigh causes** differently, for example long-term causes against short-term triggers.']),
                key('An interpretation is not automatically right or wrong. Judge how well its argument fits the evidence.', 'Remember'),
                tip('Use the phrase "This interpretation is convincing because…" and give specific evidence. Then add a limitation.', 'Exam tip'),
              ],
            }),
            pg('p16-history-world-2', 'example', 'Worked examples', {
              blocks: [
                eg('Interpretation A says: "Economic hardship was the main cause of the Russian Revolution of 1917." How would you evaluate it?', ['Identify the claim: hardship is the main cause.', 'Test it against evidence: food shortages, strikes and war weariness were real pressures in 1917.', 'Weigh other causes: the First World War, weak leadership and revolutionary organisation also mattered.', 'Judge: the interpretation is partly convincing but leaves out political and wartime causes.'], 'Partly convincing: it is supported by evidence of hardship but underplays the war and political failure.'),
                eg('Why might two historians disagree about who was most responsible for the Cold War?', ['One may focus on the actions of the Soviet Union in Eastern Europe and select evidence to support this.', 'Another may focus on the actions of the United States and its allies and select different evidence.', 'Each asks a different question about responsibility and uses a different context.', 'The best answer weighs both sets of evidence.'], 'They select different evidence, ask different questions and write from different perspectives.'),
                tip('Compare interpretations directly: "Interpretation A stresses…, whereas Interpretation B argues…".', 'Exam tip'),
              ],
            }),
            pg('p16-history-world-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on historical interpretations and the Russian Revolution.',
              questions: [
                mcq('xq-p16-history-world-p1', 'Which statement best describes a historical interpretation?', ['A primary source written at the time', 'A list of dates without argument', 'A historian’s evidence-based explanation of the past', 'A fact that no one can question'], 2, 'An interpretation is a historian’s explanation or judgement, built on selected evidence.'),
                tf('xq-p16-history-world-p2', 'Two historians who study the same event must always reach the same conclusion.', false, 'Historians can reach different conclusions because they select different evidence, ask different questions and weigh causes differently.'),
                fill('xq-p16-history-world-p3', 'A historian who studies how other historians have written about a subject is studying [[1]].', [['historiography']], 'Historiography is the study of how historians have interpreted a subject over time.'),
              ],
            }),
            pg('p16-history-world-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-history-world-q1', 'When evaluating an interpretation of the Russian Revolution, which evidence best tests the claim that economic hardship was the main cause?', ['The historian’s writing style', 'The length of the historian’s book', 'Food shortages, strikes and falling living standards in 1917', 'The colour of the book cover'], 2, 'Food shortages and strikes are evidence of hardship. Testing whether they caused the revolution requires this kind of evidence.'),
                multi('xq-p16-history-world-q2', 'Which factors can explain why historians disagree about the same event?', ['They select different evidence.', 'They ask different questions.', 'They always copy each other.', 'They weigh long-term and short-term causes differently.'], [0, 1, 3], 'Historians disagree because they select different evidence, ask different questions and weigh causes differently. Copying each other would reduce disagreement.'),
                fill('xq-p16-history-world-q3', 'A historian who focuses only on the actions of one side in the Cold War, and ignores the other side, shows [[1]].', [['bias']], 'Bias is a leaning towards one view that affects how evidence is selected or used.'),
              ],
              blocks: [key('Interpretations rest on selected evidence and on the questions historians ask. Judge how well the evidence supports the argument.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Non-British history study',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-history-world-c1', 'Which sentence best judges an interpretation?', ['It is wrong because I disagree.', 'It is convincing because it uses evidence of food shortages and strikes, but it underplays the war.', 'It is right because a historian wrote it.', 'It is boring.'], 1, 'A strong judgement explains how far the argument fits the evidence and names its limits.'),
          tf('xq-p16-history-world-c2', 'The context in which a historian writes can shape what they think is important.', true, 'The times and debates a historian writes in influence which questions and evidence seem most important.'),
          match('xq-p16-history-world-c3', 'Match each term to its meaning.', ['Interpretation', 'Bias', 'Historiography'], ['The study of how historians have written about a subject', 'An evidence-based judgement about the past', 'A leaning towards one view that affects evidence'], [1, 2, 0], 'An interpretation is an evidence-based judgement, bias is a leaning that affects evidence, and historiography is the study of how historians have written about a subject.'),
          fill('xq-p16-history-world-c4', 'To test an interpretation, you should weigh its claim against the [[1]].', [['evidence']], 'An interpretation is judged by how well its argument fits the available evidence.'),
        ],
      },
      booster: [
        mcq('xq-p16-history-world-b1', 'Two historians disagree about the main cause of the First World War. Which reason best explains this?', ['One of them must be lying.', 'They weigh long-term and short-term causes differently.', 'History has no evidence.', 'They studied different languages.'], 1, 'Historians can disagree because they give different weight to long-term causes, such as alliances, and short-term triggers, such as the assassination in 1914.'),
        fill('xq-p16-history-world-b2', 'The First World War began in the year [[1]].', [['1914']], 'The First World War began in 1914.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-history',
    topic: {
      id: 'p16-history-neasham',
      title: 'Historical investigation (NEA)',
      strand: 'Independent study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan and write a historical investigation: choose a focused question, evaluate sources and build a sustained argument.',
      objectives: ['Research and write an extended essay on a historical question.'],
      lessons: [
        {
          id: 'xl-p16-history-neasham',
          title: 'Planning a historical investigation',
          subtitle: 'Question, sources and argument',
          objective: 'Plan an extended historical investigation with a focused question, evaluated sources and a clear argument.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Enquiry question', meaning: 'A focused question that directs a historical investigation.' },
            { term: 'Primary source', meaning: 'Evidence created at the time being studied, such as a letter, law or diary.' },
            { term: 'Secondary source', meaning: 'A later account or analysis, such as a history book or article.' },
          ],
          flashcards: [
            fc('What makes a good enquiry question?', 'It is focused, answerable with evidence, and invites analysis rather than a simple description.'),
            fc('What should an evaluation of a source consider?', 'Its origin, purpose, content and the context in which it was produced.'),
          ],
          pages: [
            pg('p16-history-neasham-1', 'teach', 'The investigation essay', {
              tutorLine: 'I am Chronos. An independent investigation is your chance to ask your own question and argue your own answer.',
              blocks: [
                p('The **historical investigation (NEA)** is an extended essay you research and write yourself. It asks you to answer a historical question using primary and secondary sources. Examiners reward a clear argument supported by evidence, not just a story of events.'),
                ol(['**Choose a focused question.** "The Tudors" is too broad. "How far did the dissolution of the monasteries change local society in England?" is focused.', '**Read widely.** Use secondary sources for the big picture and primary sources for the time you study.', '**Evaluate your sources.** Ask who made each source, why, when and for whom. A law, a letter and a chronicle each have different strengths.', '**Build an argument.** Explain your judgement, support it with evidence and answer the strongest opposing view.', '**Reference everything.** Footnotes and a bibliography show where your evidence comes from.']),
                table(['Section', 'Purpose'], [['Introduction', 'Sets out the question, scope and line of argument'], ['Body', 'Thematic paragraphs: point, evidence, explanation, counter-argument'], ['Conclusion', 'Clear judgement that answers the question'], ['Bibliography', 'Sources listed in a consistent style']]),
                key('A good investigation is an argument, not a description. Every paragraph should move your answer forward.', 'Remember'),
                tip('Keep a research log: record each source and the exact evidence you may use. It saves time when writing and referencing.', 'Research tip'),
              ],
            }),
            pg('p16-history-neasham-2', 'example', 'Worked examples', {
              blocks: [
                eg('Turn "Write about the Cold War" into an investigation question.', ['Narrow the topic: choose a place, time and theme, such as the Cuban Missile Crisis of 1962.', 'Make it analytical: ask "How far…", "To what extent…" or "Why…".', 'Check that evidence exists: primary sources from 1962 and later histories are available.', 'Write the question: "To what extent was the Cuban Missile Crisis the most dangerous moment of the Cold War?"'], 'A focused, analytical question that evidence can answer.'),
                eg('How useful is a government report from 1834 for studying the treatment of the poor?', ['Origin: it was written by the government commissioners who wanted to change the poor laws.', 'Purpose: it was written to persuade Parliament to act, so it may select the worst examples.', 'Content: it contains detailed evidence from districts, but the selection may be one-sided.', 'Judgement: useful for the views of reformers, but it must be checked against other sources such as poor relief records.'], 'Useful for official views, but limited as a full picture without other evidence.'),
                tip('Write "useful for…" rather than "reliable" or "unreliable". A source can be useful as evidence of attitudes even when it is one-sided.', 'Exam tip'),
              ],
            }),
            pg('p16-history-neasham-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on planning your investigation.',
              questions: [
                mcq('xq-p16-history-neasham-p1', 'Which is the best enquiry question for a historical investigation?', ['What happened in the past?', 'Did people like the First World War?', 'To what extent did the First World War change the role of women in Britain?', 'Why is history interesting?'], 2, 'The third question is focused, analytical and can be answered with historical evidence.'),
                tf('xq-p16-history-neasham-p2', 'A primary source is always more useful than a secondary source.', false, 'Usefulness depends on the question. A secondary source can give an expert overview, while a primary source may be limited or one-sided.'),
                fill('xq-p16-history-neasham-p3', 'A list of every source you used, placed at the end of an investigation, is called a [[1]].', [['bibliography']], 'A bibliography lists the sources you consulted, with full details so a reader can find them.'),
              ],
            }),
            pg('p16-history-neasham-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-history-neasham-q1', 'In a source evaluation, which question tests a source’s purpose?', ['How many pages does it have?', 'Was it written in ink?', 'Why was this source made?', 'Is the writer famous?'], 2, 'Purpose asks why the source was created, which helps explain what it includes and leaves out.'),
                order('xq-p16-history-neasham-q2', 'Put these stages of an investigation into the best order.', ['Write the conclusion and check references', 'Choose a focused question', 'Read sources and take notes', 'Draft the argument in paragraphs'], [1, 2, 3, 0], 'A sensible order is: choose a question, research and take notes, draft the argument, then write the conclusion and check references.'),
                fill('xq-p16-history-neasham-q3', 'A diary written by a soldier in 1916 is an example of a [[1]] source.', [['primary']], 'A diary written at the time by someone taking part in events is a primary source.'),
              ],
              blocks: [key('A historical investigation answers a focused question with evidence, evaluated sources and a clear, referenced argument.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Historical investigation (NEA)',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-history-neasham-c1', 'Which sentence best describes an NEA investigation?', ['A short summary of a textbook chapter', 'An extended essay that answers a historical question using evidence', 'A list of dates from a period', 'A group presentation'], 1, 'The investigation is an extended essay that builds an evidenced answer to your own historical question.'),
          tf('xq-p16-history-neasham-c2', 'A letter written in 1642 by a supporter of Parliament can still be useful evidence, even if it is one-sided.', true, 'One-sided sources can be useful to study attitudes and views, provided their origin and purpose are explained.'),
          match('xq-p16-history-neasham-c3', 'Match each term to its meaning.', ['Primary source', 'Secondary source', 'Enquiry question'], ['A focused question that directs the investigation', 'Evidence created at the time being studied', 'A later account or analysis, such as a history book'], [1, 2, 0], 'A primary source comes from the time studied, a secondary source is a later account, and an enquiry question directs the investigation.'),
          fill('xq-p16-history-neasham-c4', 'A strong investigation answers the strongest opposing view, also called a [[1]]-argument.', [['counter']], 'A counter-argument is the strongest opposing view, which a strong investigation answers with evidence.'),
        ],
      },
      booster: [
        mcq('xq-p16-history-neasham-b1', 'Which of these makes a source evaluation weaker?', ['Explaining who wrote the source', 'Describing the writer’s purpose', 'Claiming a source is "biased" without giving evidence or explaining why', 'Checking the source against others'], 2, 'A good evaluation explains the origin, purpose and content of a source. A bare label of "biased" adds little.'),
        fill('xq-p16-history-neasham-b2', 'An essay answer should end with a clear [[1]] that answers the question.', [['judgement', 'conclusion']], 'A clear judgement in the conclusion is needed to answer the enquiry question.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-geography',
    topic: {
      id: 'p16-geog-physical',
      title: 'Physical geography',
      strand: 'Physical',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain the stores and flows of the water and carbon cycles, their links and human impacts.',
      objectives: ['Explain water and carbon cycles, coastal systems or hazards.'],
      lessons: [
        {
          id: 'xl-p16-geog-physical',
          title: 'Water and carbon cycles',
          subtitle: 'Stores, flows and feedbacks',
          objective: 'Explain the stores, flows and feedbacks of the water and carbon cycles, and how human activity changes them.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Store', meaning: 'A place where water or carbon is held, such as an ocean, forest or rock.' },
            { term: 'Flow', meaning: 'A movement of water or carbon from one store to another.' },
            { term: 'Feedback', meaning: 'A change that triggers another change, which then speeds up or slows the first.' },
          ],
          flashcards: [
            fc('Name three stores in the water cycle.', 'Oceans, ice and snow, groundwater, soil, the atmosphere and surface water.'),
            fc('What is a positive feedback in the carbon cycle?', 'A change that triggers another change that amplifies it, such as warming causing more evaporation or release of stored carbon.'),
          ],
          pages: [
            pg('p16-geog-physical-1', 'teach', 'Stores and flows', {
              tutorLine: 'I am Terra. The water and carbon cycles are linked systems, and they are central to A-Level physical geography.',
              blocks: [
                p('The **water cycle** moves water between stores. The main stores are the oceans, ice and snow, groundwater, soil, surface water and the atmosphere. The main flows are evaporation, evapotranspiration, condensation, precipitation, infiltration, percolation, runoff and river discharge.'),
                p('The **carbon cycle** moves carbon between the atmosphere, oceans, plants and animals, soils, rocks and fossil fuels. Fast flows include photosynthesis, respiration, decomposition and combustion. Slow flows include weathering and the formation of fossil fuels over millions of years.'),
                table(['Cycle', 'Key stores', 'Key flows'], [['Water', 'Oceans, ice, groundwater, atmosphere', 'Evaporation, precipitation, runoff, infiltration'], ['Carbon', 'Atmosphere, biosphere, oceans, rocks, fossil fuels', 'Photosynthesis, respiration, combustion, weathering']]),
                key('A **drainage basin** is an open system: water enters as precipitation and leaves as evapotranspiration and river discharge.', 'Remember'),
                tip('Human activity changes the cycles: fossil fuel burning and deforestation add carbon to the atmosphere; dams, irrigation and land drainage change river flows.', 'Exam tip'),
              ],
            }),
            pg('p16-geog-physical-2', 'example', 'Worked examples', {
              blocks: [
                eg('How does deforestation affect the carbon cycle?', ['Trees store carbon; removing them reduces the size of the biosphere store.', 'Less photosynthesis means less carbon dioxide is taken from the atmosphere.', 'Burning or decaying vegetation releases stored carbon to the atmosphere through combustion and decomposition.', 'The result is a positive feedback: more carbon dioxide in the atmosphere increases the greenhouse effect and warming.'], 'Deforestation reduces a carbon store, adds carbon to the atmosphere and amplifies warming.'),
                eg('How does the water balance work in a drainage basin?', ['Write the balance: precipitation equals evapotranspiration plus river discharge plus changes in storage.', 'In winter, rainfall may exceed evapotranspiration, so soil and groundwater stores fill up.', 'In summer, evapotranspiration rises and stores are used up, so river discharge falls.', 'Deforestation or urbanisation can increase runoff and reduce infiltration, raising flood risk.'], 'Precipitation is shared between evapotranspiration, discharge and storage, and the share changes through the year.'),
                tip('Always name the store and the flow. "Water goes into the river" is weaker than "surface runoff flows to the river channel".', 'Exam tip'),
              ],
            }),
            pg('p16-geog-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on the water and carbon cycles.',
              questions: [
                mcq('xq-p16-geog-physical-p1', 'Water moving from plants into the atmosphere is called…', ['Condensation', 'Infiltration', 'Evapotranspiration', 'Percolation'], 2, 'Evapotranspiration combines evaporation from surfaces with water lost by plants through transpiration.'),
                tf('xq-p16-geog-physical-p2', 'Burning fossil fuels moves carbon from a slow carbon store into the atmosphere.', true, 'Fossil fuels store carbon formed over millions of years. Combustion releases this carbon into the atmosphere quickly.'),
                fill('xq-p16-geog-physical-p3', 'The process by which rainwater soaks into the soil is called [[1]].', [['infiltration']], 'Infiltration is water soaking into the soil surface. Water moving further down into rock is percolation.'),
              ],
            }),
            pg('p16-geog-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-geog-physical-q1', 'Why does the water cycle count as a closed system at a global scale?', ['Water never moves between stores.', 'Oceans lose no water.', 'There is no precipitation.', 'The amount of water leaving the planet is very small, so water is recycled between stores.'], 3, 'At a global scale, the amount of water entering or leaving the Earth system is negligible, so total water is recycled between stores.'),
                multi('xq-p16-geog-physical-q2', 'Which of these are stores in the carbon cycle?', ['Oceans', 'Fossil fuels', 'Photosynthesis', 'Soils'], [0, 1, 3], 'Oceans, soils and fossil fuels hold carbon. Photosynthesis is a flow, not a store.'),
                fill('xq-p16-geog-physical-q3', 'Through photosynthesis, carbon dioxide is taken from the atmosphere and stored in plants as [[1]].', [['carbon', 'carbohydrates', 'glucose']], 'Photosynthesis takes carbon dioxide from the air and turns it into carbon-based plant material.'),
              ],
              blocks: [key('Both cycles have stores and flows. Human activity and feedbacks can change the balance between them.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical geography',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-geog-physical-c1', 'Which flow moves water through the soil down into rock?', ['Runoff', 'Condensation', 'Percolation', 'Respiration'], 2, 'Percolation is the downward movement of water from soil into rock.'),
          tf('xq-p16-geog-physical-c2', 'Urbanisation usually increases runoff and reduces infiltration.', true, 'Concrete and tarmac are impermeable, so less water infiltrates and more flows quickly over the surface.'),
          match('xq-p16-geog-physical-c3', 'Match each process to its cycle.', ['Evapotranspiration', 'Combustion', 'Weathering'], ['Carbon cycle: rocks broken down, releasing carbon slowly', 'Water cycle: water lost from plants and surfaces', 'Carbon cycle: burning releases carbon dioxide'], [1, 2, 0], 'Evapotranspiration moves water; combustion and weathering are carbon cycle flows.'),
          fill('xq-p16-geog-physical-c4', 'A change that triggers another change which then amplifies it is called a [[1]] feedback.', [['positive']], 'A positive feedback amplifies the original change, like warming releasing more carbon.'),
        ],
      },
      booster: [
        mcq('xq-p16-geog-physical-b1', 'Which gas is added to the atmosphere by burning fossil fuels?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Helium'], 2, 'Burning fossil fuels releases carbon dioxide into the atmosphere.'),
        fill('xq-p16-geog-physical-b2', 'Water flowing over the ground surface is called [[1]].', [['runoff', 'surface runoff', 'overland flow']], 'Runoff, or overland flow, is water moving over the surface into rivers or lakes.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-geography',
    topic: {
      id: 'p16-geog-human',
      title: 'Human geography',
      strand: 'Human',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain global systems, governance, changing places and urban environments with clear concepts and examples.',
      objectives: ['Explain global systems, governance, changing places and urban environments.'],
      lessons: [
        {
          id: 'xl-p16-geog-human',
          title: 'Global systems, places and cities',
          subtitle: 'Why places keep changing',
          objective: 'Explain how globalisation, governance, migration and regeneration change places and urban environments.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Globalisation', meaning: 'The growing connections between countries through flows of goods, money, people and information.' },
            { term: 'Governance', meaning: 'The way rules and decisions are made by governments, international bodies and other organisations.' },
            { term: 'Gentrification', meaning: 'When wealthier people move into a poorer urban area, changing its housing, shops and services.' },
          ],
          flashcards: [
            fc('Name three flows that create global systems.', 'Goods and trade, capital and investment, people and migration, and information and technology.'),
            fc('What is counter-urbanisation?', 'The movement of people from urban areas out to towns, villages and rural areas.'),
          ],
          pages: [
            pg('p16-geog-human-1', 'teach', 'Flows, power and places', {
              tutorLine: 'I am Terra. Human geography is about how people, money, ideas and power shape places.',
              blocks: [
                p('**Global systems** connect countries through flows of goods, capital, people and information. **Transnational corporations (TNCs)** organise production across borders, while trade and migration tie places together.'),
                p('**Governance** is how decisions are made. It works at many levels: local councils, national governments, international organisations such as the United Nations and the World Trade Organization, and non-governmental organisations (NGOs).'),
                ul(['**Changing places:** places are shaped by migration, investment and deindustrialisation, and mean different things to different people.', '**Urbanisation:** the share of people living in towns and cities grows as countries develop.', '**Counter-urbanisation:** some people and businesses move away from cities to smaller settlements.', '**Regeneration:** investment aims to improve a run-down urban area, but it can also raise prices and push poorer residents out.']),
                key('Scale matters: an event as global as trade rules, or as local as a new bus route, can change a place.', 'Remember'),
                tip('Use one place you know well as an example. Explain what changed, why, and who gained or lost.', 'Exam tip'),
              ],
            }),
            pg('p16-geog-human-2', 'example', 'Worked examples', {
              blocks: [
                eg('How can a former industrial city change after deindustrialisation?', ['Old factories and docks close, and jobs are lost, so the area can fall into decline.', 'Governments and developers invest in regeneration: housing, museums, offices and transport.', 'New jobs and visitors arrive, but house prices rise and some original residents cannot afford to stay.', 'Judge the result: economic gain for the city, but uneven benefits for different groups.'], 'Regeneration can revive a city, yet benefits are often uneven.'),
                eg('Explain how globalisation changes a place.', ['Globalisation brings flows of investment, goods, migrants and ideas into the place.', 'It can create new jobs and services, and make local culture more diverse.', 'It can also close local industries that cannot compete, and make shops and high streets more uniform.', 'The effect depends on how well the place is connected and who owns the new investment.'], 'Globalisation brings both opportunities and risks, and the effect is uneven between groups and places.'),
                tip('Strong answers explain processes, not just list facts. Say how a flow or decision changes life in a place.', 'Exam tip'),
              ],
            }),
            pg('p16-geog-human-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on global systems and changing places.',
              questions: [
                mcq('xq-p16-geog-human-p1', 'Which of these is an example of a flow that connects global systems?', ['A mountain range', 'A river’s source', 'Migration of workers between countries', 'A local bus timetable'], 2, 'Migration is a flow of people that links places across borders.'),
                tf('xq-p16-geog-human-p2', 'Regeneration always benefits every resident of an urban area equally.', false, 'Regeneration can raise house prices and living costs, so some residents gain while others may be pushed out.'),
                fill('xq-p16-geog-human-p3', 'The movement of people from cities to towns and villages is called [[1]]-urbanisation.', [['counter']], 'Counter-urbanisation is the movement of people out of cities towards smaller settlements.'),
              ],
            }),
            pg('p16-geog-human-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-geog-human-q1', 'Which organisation is an international body that helps make rules on global trade?', ['A local council', 'A housing charity', 'The World Trade Organization', 'A school board'], 2, 'The World Trade Organization is an international body that makes and enforces rules on trade between countries.'),
                multi('xq-p16-geog-human-q2', 'Which of these are features of gentrification?', ['New cafés and shops open in a poorer area.', 'House prices rise.', 'Existing residents are always protected from higher rents.', 'Wealthier residents move into the area.'], [0, 1, 3], 'Gentrification brings new shops, rising prices and wealthier newcomers. Existing residents are not automatically protected and may be priced out.'),
                match('xq-p16-geog-human-q3', 'Match each term to its meaning.', ['Urbanisation', 'Regeneration', 'Governance'], ['The growing share of people living in towns and cities', 'Investment to improve a run-down area', 'The way rules and decisions are made'], [0, 1, 2], 'Urbanisation is the growth of city life, regeneration is reinvestment in run-down areas, and governance is how decisions are made.'),
              ],
              blocks: [key('Globalisation and governance link distant places. Cities and rural areas change through migration, deindustrialisation and regeneration, with uneven results.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Human geography',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-geog-human-c1', 'Deindustrialisation means…', ['The decline of manufacturing industry in an area', 'A rise in farming', 'The growth of city centres', 'An increase in tourism only'], 0, 'Deindustrialisation is the decline of manufacturing, often after factories close or move abroad.'),
          tf('xq-p16-geog-human-c2', 'Globalisation can make high streets in different places more alike.', true, 'Global brands and chains can spread the same shops and products to many places, making high streets more uniform.'),
          fill('xq-p16-geog-human-c3', 'A large company that organises production and sales in several countries is a [[1]] corporation.', [['transnational']], 'A transnational corporation operates across national borders.'),
          match('xq-p16-geog-human-c4', 'Match each process to an effect on a place.', ['Regeneration', 'Gentrification', 'Counter-urbanisation'], ['Rising house prices that can push out poorer residents', 'Investment that improves housing, transport and services', 'Population moving from cities to smaller settlements'], [1, 0, 2], 'Regeneration invests in run-down areas, gentrification can price out poorer residents, and counter-urbanisation is movement away from cities.'),
        ],
      },
      booster: [
        mcq('xq-p16-geog-human-b1', 'Which is an example of a non-governmental organisation (NGO)?', ['A national parliament', 'A charity that campaigns on global poverty', 'A county court', 'A stock exchange'], 1, 'NGOs are organisations outside government, such as charities and pressure groups, that work on particular issues.'),
        fill('xq-p16-geog-human-b2', 'The growing connections between countries through flows of goods, money, people and information is called [[1]].', [['globalisation', 'globalization']], 'Globalisation is the growth of connections and flows between countries.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-geography',
    topic: {
      id: 'p16-geog-fieldwork',
      title: 'Geographical fieldwork and investigation',
      strand: 'Fieldwork',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Design, carry out and evaluate a geographical fieldwork investigation, from question and sampling to conclusions.',
      objectives: ['Design, carry out and evaluate an independent fieldwork investigation.'],
      lessons: [
        {
          id: 'xl-p16-geog-fieldwork',
          title: 'Fieldwork: from question to evaluation',
          subtitle: 'Design, sample, collect and judge',
          objective: 'Design a fieldwork investigation, choose suitable sampling and evaluate the method fairly.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hypothesis', meaning: 'A testable statement that a fieldwork investigation aims to check.' },
            { term: 'Sampling', meaning: 'Choosing a smaller set of sites or people to represent a larger whole.' },
            { term: 'Evaluation', meaning: 'Judging the strengths and weaknesses of a method and suggesting improvements.' },
          ],
          flashcards: [
            fc('Name three sampling methods used in fieldwork.', 'Random, systematic and stratified sampling.'),
            fc('What is one way to improve the reliability of fieldwork results?', 'Repeat readings or measurements at each site and take an average.'),
          ],
          pages: [
            pg('p16-geog-fieldwork-1', 'teach', 'Planning an investigation', {
              tutorLine: 'I am Terra. Today we plan a fieldwork investigation, from the first question to the final evaluation.',
              blocks: [
                p('Fieldwork turns a geographical idea into a question you can test with data. An independent investigation usually links to a geographical theory and has its own enquiry question.'),
                ol(['**Aim and hypothesis:** state what you want to find out in a testable sentence.', '**Sampling:** choose sites or people. Random sampling avoids bias, systematic sampling takes every nth site, and stratified sampling reflects groups in the population.', '**Data collection:** collect primary data yourself (measurements, counts, surveys) and secondary data from published sources. Use a risk assessment to stay safe.', '**Presentation and analysis:** show data in maps, graphs, tables and GIS. Describe patterns, then explain them using theory.', '**Conclusion and evaluation:** answer the question, then judge accuracy, reliability, bias and what could be improved.']),
                table(['Sampling', 'How it works', 'Strength'], [['Random', 'Every site has an equal chance of selection', 'Reduces picker bias'], ['Systematic', 'Sites are chosen at fixed intervals', 'Easy to repeat and covers the whole area'], ['Stratified', 'Sites are chosen in proportion to groups', 'Reflects the make-up of the population']]),
                key('Reliability is about repeating measurements and getting similar results. Accuracy is about how close a measurement is to the true value.', 'Remember'),
                tip('In the evaluation, give a specific improvement and say why it would help. "Use more sites" is weak unless you explain why.', 'Exam tip'),
              ],
            }),
            pg('p16-geog-fieldwork-2', 'example', 'Worked examples', {
              blocks: [
                eg('Plan an investigation: how does river velocity change downstream?', ['Question: does river velocity increase with distance downstream?', 'Theory: discharge usually rises downstream and channels are often smoother and deeper, so velocity tends to increase.', 'Method: choose five sites at regular intervals downstream. At each site, measure velocity across the channel with a float and tape, repeat three times and record depth and width.', 'Evaluation: repeat readings improve reliability; floats only measure surface flow, and edges flow more slowly than the centre.'], 'Velocity usually increases downstream, but the method must account for flow differences across the channel.'),
                eg('How would you sample visitors in a town centre for a questionnaire?', ['Choose sites where visitors are found: a square, a shopping street and a transport hub.', 'Use systematic sampling: ask every tenth person who passes, changing the position around the site.', 'Use stratified sampling for groups: aim for similar proportions of residents, commuters and tourists if records allow.', 'Note limitations: people who are busy or indoors are missed, which can cause bias.'], 'Use clear sites, systematic selection and a note of who is missed.'),
                tip('Link every fieldwork method to the question. If the question asks about change along a river, sites must be spread along the river.', 'Exam tip'),
              ],
            }),
            pg('p16-geog-fieldwork-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on planning fieldwork.',
              questions: [
                mcq('xq-p16-geog-fieldwork-p1', 'What is a hypothesis in fieldwork?', ['A final conclusion', 'A type of graph', 'A testable statement that the investigation checks', 'A safety rule'], 2, 'A hypothesis is a testable statement that the investigation aims to check.'),
                tf('xq-p16-geog-fieldwork-p2', 'Taking repeated measurements at each site helps to improve reliability.', true, 'Repeated readings show whether results are consistent, which makes them more reliable.'),
                fill('xq-p16-geog-fieldwork-p3', 'Choosing every fifth house along a street is an example of [[1]] sampling.', [['systematic']], 'Choosing sites at fixed intervals is systematic sampling.'),
              ],
            }),
            pg('p16-geog-fieldwork-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-geog-fieldwork-q1', 'Which statement best describes accuracy?', ['How close a measurement is to the true value', 'How often results give the same answer', 'How many people answered a survey', 'How quickly data was collected'], 0, 'Accuracy is how close a measurement is to the true value. Repeating measurements affects reliability.'),
                multi('xq-p16-geog-fieldwork-q2', 'Which of these are good ways to reduce bias in a questionnaire?', ['Ask every tenth passer-by in chosen places', 'Only ask your friends', 'Collect responses at different times of day', 'Decide on a clear sampling plan before starting'], [0, 2, 3], 'A clear, systematic plan and collection at different times reduce bias. Asking only friends produces a biased sample.'),
                order('xq-p16-geog-fieldwork-q3', 'Put these fieldwork stages in the best order.', ['Evaluate the method and suggest improvements', 'Collect and record data safely', 'State the aim and hypothesis', 'Present and analyse the data'], [2, 1, 3, 0], 'The logical order is: aim and hypothesis, data collection, analysis, then evaluation.'),
              ],
              blocks: [key('Fieldwork links theory to evidence: ask a testable question, sample fairly, collect and present data, then judge the method honestly.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Geographical fieldwork and investigation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-geog-fieldwork-c1', 'Which sampling method chooses sites at fixed intervals?', ['Random sampling', 'Stratified sampling', 'Systematic sampling', 'Convenience sampling'], 2, 'Systematic sampling picks sites at fixed intervals, such as every fifth house or every tenth metre.'),
          tf('xq-p16-geog-fieldwork-c2', 'A risk assessment should be completed before fieldwork begins.', true, 'A risk assessment identifies hazards and control measures before the fieldwork takes place.'),
          match('xq-p16-geog-fieldwork-c3', 'Match each term to its meaning.', ['Reliability', 'Accuracy', 'Evaluation'], ['How close a measurement is to the true value', 'Judging the strengths and weaknesses of a method', 'Whether repeated measurements give similar results'], [2, 0, 1], 'Reliability is about consistent repeated results, accuracy is closeness to the true value, and evaluation judges the method.'),
          fill('xq-p16-geog-fieldwork-c4', 'A testable statement that predicts what the investigation will find is called a [[1]].', [['hypothesis']], 'A hypothesis is a testable statement checked with evidence.'),
        ],
      },
      booster: [
        mcq('xq-p16-geog-fieldwork-b1', 'Why should fieldwork sites be chosen before collecting data?', ['To make the work slower', 'To reduce bias and make the results more representative', 'To avoid recording results', 'To change the hypothesis afterwards'], 1, 'A clear sampling plan chosen in advance makes the sample more representative and reduces bias.'),
        fill('xq-p16-geog-fieldwork-b2', 'Judging the strengths and weaknesses of your fieldwork method is called the [[1]].', [['evaluation']], 'The evaluation judges the method and suggests improvements.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-french',
    topic: {
      id: 'p16-french-society',
      title: 'Aspects of French-speaking society',
      strand: 'Social and political culture',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Build French vocabulary and structures to discuss family, education, work and political life in French-speaking societies.',
      objectives: ['Discuss family, education, work and political culture in French.'],
      lessons: [
        {
          id: 'xl-p16-french-society',
          title: 'La société francophone : famille, éducation et travail',
          subtitle: 'Vocabulary and structures for social topics',
          objective: 'Discuss family, education, work and political life in French using accurate vocabulary and the subjunctive.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'la famille monoparentale', meaning: 'A one-parent family.' },
            { term: 'le chômage', meaning: 'Unemployment.' },
            { term: 's’engager', meaning: 'To get involved; to commit oneself.' },
          ],
          flashcards: [
            fc('Translate: « la famille recomposée »', 'A stepfamily (a blended family).'),
            fc('Translate: « Il est essentiel que les jeunes s’engagent. »', 'It is essential that young people get involved.'),
          ],
          pages: [
            pg('p16-french-society-1', 'teach', 'Le vocabulaire de la société', {
              tutorLine: 'I am Mira. Let us build the French you need to discuss family, school, work and politics.',
              blocks: [
                p('At A-Level you discuss **la société francophone** with precise vocabulary and varied structures. Learn words in phrases, not alone: « la famille monoparentale » (a one-parent family), « la famille recomposée » (a stepfamily), « l’école publique » (the state school), « le monde du travail » (the world of work).'),
                table(['French', 'English', 'Example'], [['l’éducation', 'education', 'L’éducation est une priorité nationale.'], ['le chômage', 'unemployment', 'Le chômage touche surtout les jeunes.'], ['la citoyenneté', 'citizenship', 'La citoyenneté se pratique au quotidien.'], ['s’engager', 'to get involved', 'Beaucoup de jeunes s’engagent dans des associations.']]),
                p('Useful structures raise your range: « il est essentiel que … » (it is essential that …), « bien que … » (although …), « cependant » (however) and « en revanche » (on the other hand). For example: « Il est essentiel que les citoyens participent au vote. »'),
                key('After « il est essentiel que » and « bien que », the verb is in the subjunctive: « que les jeunes s’engagent », « bien que le sujet soit complexe ».', 'Grammar'),
                tip('Give opinions with reasons and examples: « À mon avis, … parce que … Par exemple, … »', 'Speaking tip'),
              ],
            }),
            pg('p16-french-society-2', 'example', 'Worked examples', {
              blocks: [
                eg('Talk about work and youth unemployment.', ['Start with a fact or trend: « Le chômage des jeunes est un défi majeur dans plusieurs pays francophones. »', 'Give a cause: « La crise économique a détruit des emplois. »', 'Give an opinion with a subjunctive: « Il est important que l’État crée des formations pour les jeunes. »', 'Add balance: « Cependant, les entreprises doivent aussi investir dans la formation. »'], 'A structured answer: trend, cause, opinion and balance.'),
                eg('Give your view on young people and politics.', ['State the issue: « Beaucoup de jeunes s’intéressent à la politique mais ne votent pas toujours. »', 'Give a reason: « Ils pensent parfois que leur voix ne compte pas. »', 'Use a subjunctive: « Il faut que les écoles encouragent le débat démocratique. »', 'Conclude: « En revanche, les jeunes s’engagent souvent dans des associations et des manifestations. »'], 'An answer that explains reasons and uses a subjunctive correctly.'),
                tip('Check the subjunctive form. For regular -er verbs: que je participe, que tu participes, qu’il participe, que nous participions, que vous participiez, qu’ils participent.', 'Grammar tip'),
              ],
            }),
            pg('p16-french-society-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on French vocabulary and grammar for social topics.',
              questions: [
                mcq('xq-p16-french-society-p1', 'What does « la famille monoparentale » mean?', ['A stepfamily', 'An extended family', 'A one-parent family', 'A childless couple'], 2, '« La famille monoparentale » is a family with one parent bringing up the children.'),
                fill('xq-p16-french-society-p2', 'Complete the sentence with the subjunctive of « participer »: « Il est essentiel que les citoyens [[1]] au vote. »', [['participent']], 'After « il est essentiel que », the verb is in the subjunctive: « participent ».'),
                tf('xq-p16-french-society-p3', 'The French word « le chômage » means "work".', false, '« Le chômage » means unemployment. « Le travail » or « l’emploi » means work.'),
              ],
            }),
            pg('p16-french-society-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-french-society-q1', 'Which sentence uses the subjunctive correctly?', ['Il est essentiel que les jeunes s’engagent.', 'Il est essentiel que les jeunes s’engagentent.', 'Il est essentiel que les jeunes engagent.', 'Il est essentiel que les jeunes s’engagent pas.'], 0, 'The present subjunctive of « s’engager » after « il est essentiel que » is « s’engagent » for « les jeunes ».'),
                multi('xq-p16-french-society-q2', 'Which of these phrases are useful for giving a balanced opinion?', ['Cependant', 'En revanche', 'Par exemple', 'D’une part … d’autre part'], [0, 1, 3], '« Cependant » and « en revanche » introduce contrast, and « d’une part … d’autre part » balances two sides. « Par exemple » introduces an example.'),
                fill('xq-p16-french-society-q3', 'Write the French word for "unemployment": le [[1]].', [['chômage', 'chomage']], '« Le chômage » means unemployment.'),
              ],
              blocks: [key('Learn French vocabulary in phrases. Use the subjunctive after « il est essentiel que » and « bien que », and balance opinions with « cependant » and « en revanche ».', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Aspects of French-speaking society',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-french-society-c1', 'Which phrase means "to get involved"?', ['S’engager', 'S’ennuyer', 'Se reposer', 'Se tromper'], 0, '« S’engager » means to get involved or to commit oneself.'),
          tf('xq-p16-french-society-c2', '« Bien que le sujet soit complexe » uses the subjunctive.', true, '« Bien que » is followed by the subjunctive: « soit » is the subjunctive of « être ». '),
          match('xq-p16-french-society-c3', 'Match each French word to its English meaning.', ['le chômage', 'la citoyenneté', 'le monde du travail'], ['the world of work', 'unemployment', 'citizenship'], [1, 2, 0], '« Le chômage » is unemployment, « la citoyenneté » is citizenship, and « le monde du travail » is the world of work.'),
          fill('xq-p16-french-society-c4', 'Complete with the subjunctive of « participer »: « Il est important que tous les citoyens [[1]]. »', [['participent']], 'The subjunctive form after « il est important que » is « participent ».'),
        ],
      },
      booster: [
        mcq('xq-p16-french-society-b1', 'What does « la famille recomposée » mean?', ['A one-parent family', 'A stepfamily', 'A school', 'A neighbourhood'], 1, '« La famille recomposée » is a stepfamily or blended family.'),
        fill('xq-p16-french-society-b2', 'French for "education": l’[[1]].', [['éducation', 'education']], '« L’éducation » means education.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-french',
    topic: {
      id: 'p16-french-culture',
      title: 'Artistic culture, film and literature',
      strand: 'Cultural study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn French terms and structures for analysing film and literature, and plan a clear cultural essay.',
      objectives: ['Analyse a film and a literary text in French.'],
      lessons: [
        {
          id: 'xl-p16-french-culture',
          title: 'Analyser un film et un texte littéraire',
          subtitle: 'Key terms and phrases for cultural analysis',
          objective: 'Analyse a film and a literary text in French, linking technique to effect and theme.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'le réalisateur', meaning: 'The film director.' },
            { term: 'l’intrigue', meaning: 'The plot.' },
            { term: 'le narrateur', meaning: 'The narrator of a text.' },
          ],
          flashcards: [
            fc('Translate: « le réalisateur »', 'The film director.'),
            fc('Translate: « le cadrage »', 'Framing (in film).'),
          ],
          pages: [
            pg('p16-french-culture-1', 'teach', 'Le vocabulaire du cinéma et de la littérature', {
              tutorLine: 'I am Mira. Let us learn the French you need to analyse a film and a literary text.',
              blocks: [
                p('To analyse a film in French, use precise terms: « le réalisateur » (director), « l’intrigue » (plot), « le personnage principal » (main character), « le cadrage » (framing), « le montage » (editing), « la bande-son » (soundtrack) and « le thème » (theme).'),
                p('For a literary text, use: « le roman » (novel), « le narrateur » (narrator), « le personnage » (character), « le style » (style), « la métaphore » (metaphor) and « le symbolisme » (symbolism).'),
                table(['Term', 'Film or text?', 'Example sentence'], [['le montage', 'film', 'Le montage crée un rythme rapide.'], ['le narrateur', 'text', 'Le narrateur est un enfant.'], ['le cadrage', 'film', 'Le cadrage serré montre la peur du personnage.'], ['la métaphore', 'text', 'L’auteur utilise une métaphore pour décrire la mer.']]),
                ul(['**Introduce:** « Ce qui frappe dans ce film, c’est … » (What stands out in this film is …)', '**Explain:** « Le réalisateur utilise … pour exprimer … » (The director uses … to express …)', '**Link:** « En outre » (Furthermore), « cependant » (however), « par ailleurs » (moreover)', '**Conclude:** « En conclusion, cette œuvre dénonce … » (In conclusion, this work criticises …)']),
                key('A strong analysis always links technique to effect: what the director or writer does, and what it makes the audience feel or understand.', 'Remember'),
                tip('Do not simply retell the plot. Choose two or three scenes or passages and analyse them in detail.', 'Exam tip'),
              ],
            }),
            pg('p16-french-culture-2', 'example', 'Worked examples', {
              blocks: [
                eg('Describe the effect of editing in a tense scene.', ['Name the technique: « Dans cette scène, le réalisateur utilise un montage rapide. »', 'Describe it: « Les plans courts se succèdent sans pause. »', 'Explain the effect: « Cela crée un sentiment d’urgence et de peur chez le spectateur. »', 'Link to theme: « Le montage renforce donc le thème du danger. »'], 'A short paragraph that links technique, effect and theme.'),
                eg('Analyse the narrator in a novel.', ['Identify: « Le roman est raconté à la première personne par un narrateur enfant. »', 'Describe: « Le narrateur ne comprend pas tout ce qui se passe autour de lui. »', 'Explain the effect: « Cela crée une atmosphère à la fois naïve et touchante. »', 'Link to theme: « Le lecteur découvre ainsi le thème de la perte à travers les yeux d’un enfant. »'], 'An analysis that moves from who narrates to why it matters.'),
                tip('Use the present tense to analyse a plot, film or novel: « Le personnage arrive… », « L’auteur montre… ».', 'Grammar tip'),
              ],
            }),
            pg('p16-french-culture-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on French terms for film and literature.',
              questions: [
                mcq('xq-p16-french-culture-p1', 'What does « le réalisateur » mean?', ['The narrator', 'The plot', 'The soundtrack', 'The film director'], 3, '« Le réalisateur » is the film director.'),
                fill('xq-p16-french-culture-p2', 'In a novel, the person who tells the story is « le [[1]] ».', [['narrateur']], '« Le narrateur » is the narrator.'),
                tf('xq-p16-french-culture-p3', '« La bande-son » means the editing of a film.', false, '« La bande-son » is the soundtrack. Editing is « le montage ».'),
              ],
            }),
            pg('p16-french-culture-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-french-culture-q1', 'Which sentence best analyses a technique rather than retelling the plot?', ['Le personnage va au marché.', 'Le film dure deux heures.', 'Le réalisateur utilise un cadrage serré pour montrer la peur du personnage.', 'Il y a beaucoup de personnages.'], 2, 'The sentence about framing names a technique and explains its effect (showing fear).'),
                match('xq-p16-french-culture-q2', 'Match each French term to its meaning.', ['le montage', 'le cadrage', 'la métaphore'], ['a comparison that describes one thing as another', 'editing: how shots are joined', 'framing: what the camera includes in a shot'], [1, 2, 0], '« Le montage » is editing, « le cadrage » is framing, and « la métaphore » is a metaphor.'),
                fill('xq-p16-french-culture-q3', 'To link two points, write: « En [[1]], le réalisateur utilise la musique pour créer du suspense. » (Furthermore)', [['outre']], '« En outre » means furthermore and links two points.'),
              ],
              blocks: [key('Name the technique, describe it, explain its effect and link it to a theme. Use precise French terms for film and literature.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Artistic culture, film and literature',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-french-culture-c1', 'Which term describes how shots are joined together in a film?', ['le cadrage', 'le narrateur', 'le thème', 'le montage'], 3, '« Le montage » is editing, the way shots are joined together.'),
          tf('xq-p16-french-culture-c2', '« Le narrateur » is the person who tells the story in a text.', true, 'The narrator tells the story; the author writes it.'),
          match('xq-p16-french-culture-c3', 'Match each French phrase to its English meaning.', ['Ce qui frappe, c’est …', 'En outre', 'En conclusion'], ['In conclusion', 'What stands out is …', 'Furthermore'], [1, 2, 0], '« Ce qui frappe, c’est … » introduces what stands out, « en outre » means furthermore, and « en conclusion » means in conclusion.'),
          fill('xq-p16-french-culture-c4', '« Le [[1]] utilise la lumière pour créer une atmosphère triste. » (the director)', [['réalisateur', 'realisateur']], '« Le réalisateur » is the film director.'),
        ],
      },
      booster: [
        mcq('xq-p16-french-culture-b1', 'Which word means "the plot"?', ['le thème', 'l’intrigue', 'le style', 'le montage'], 1, '« L’intrigue » is the plot.'),
        fill('xq-p16-french-culture-b2', 'Complete: « Le [[1]] principal est une jeune fille. » (the character)', [['personnage']], '« Le personnage principal » is the main character.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-french',
    topic: {
      id: 'p16-french-project',
      title: 'Individual research project',
      strand: 'Independent research',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Choose, research and present an individual research project on a French-speaking topic, then discuss it in French.',
      objectives: ['Research and present a topic of personal interest in French.'],
      lessons: [
        {
          id: 'xl-p16-french-project',
          title: 'Préparer et présenter son projet de recherche',
          subtitle: 'Question, sources and presentation',
          objective: 'Plan, present and discuss an individual research project on a French-speaking topic in French.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'le sujet', meaning: 'The subject or topic.' },
            { term: 'la source', meaning: 'The source of information.' },
            { term: 'les recherches', meaning: 'The research.' },
          ],
          flashcards: [
            fc('How do you say "My project is about…" in French?', '« Mon projet porte sur… »'),
            fc('Name three parts of a research presentation in French.', 'L’introduction, le développement and la conclusion.'),
          ],
          pages: [
            pg('p16-french-project-1', 'teach', 'Le projet de recherche', {
              tutorLine: 'I am Mira. Let us plan your individual research project, from choosing a question to presenting your findings.',
              blocks: [
                p('The **individual research project** is an independent study of a topic linked to a French-speaking country. You research it yourself and present and discuss it in French. Choose a topic you find genuinely interesting, because you will speak about it in detail.'),
                ol(['**Choose a focused subject**, for example « la musique francophone », « le cinéma africain francophone » or « le tourisme durable dans les Alpes ».', '**Turn it into a question**, for example « Comment la musique francophone influence-t-elle la culture des jeunes ? »', '**Collect sources:** articles, websites, books and documentaries. Note where each fact comes from.', '**Build a glossary** of key words and phrases so you can speak fluently.', '**Structure the presentation:** introduction, two or three main ideas with examples, then a conclusion that answers your question.', '**Prepare for discussion:** think of likely questions and prepare opinions and examples.']),
                table(['Stage', 'Useful French'], [['Introduction', 'Mon projet porte sur… J’ai choisi ce sujet parce que…'], ['Development', 'Selon mes recherches… Par exemple…'], ['Conclusion', 'En conclusion, on peut dire que…'], ['Discussion', 'Pouvez-vous préciser… ? À mon avis…']]),
                key('A research project needs a clear question and evidence. Every claim in your presentation should come from a source you can name.', 'Remember'),
                tip('Do not memorise a long script word for word. Learn the structure, key phrases and a few figures or examples well.', 'Speaking tip'),
              ],
            }),
            pg('p16-french-project-2', 'example', 'Worked examples', {
              blocks: [
                eg('Turn a broad interest in food into a research question.', ['Narrow the topic: « la gastronomie française » is too broad.', 'Choose a focus and a place: « la cuisine du terroir dans le sud-ouest de la France ».', 'Make it a question: « Pourquoi la cuisine du terroir reste-t-elle importante dans le sud-ouest de la France ? »', 'Check sources: regional tourism sites, cookbooks and news articles give plenty of evidence.'], 'A focused question about a place, with sources available.'),
                eg('Plan the introduction of your presentation.', ['Greet and state the topic: « Bonjour, mon projet porte sur la musique francophone. »', 'Explain your choice: « J’ai choisi ce sujet parce que la musique est une passion pour moi. »', 'State your question: « Je vais répondre à la question : comment la musique francophone influence-t-elle les jeunes ? »', 'Announce the plan: « Dans un premier temps, je parlerai de… Ensuite, j’aborderai… »'], 'A clear introduction: topic, reason, question and plan.'),
                tip('When answering a question in the discussion, take a moment, then give an opinion with a reason: « À mon avis… parce que… »', 'Speaking tip'),
              ],
            }),
            pg('p16-french-project-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on planning your French research project.',
              questions: [
                mcq('xq-p16-french-project-p1', 'Which sentence introduces the topic of your research project?', ['Au revoir et merci.', 'Je ne sais pas.', 'Mon projet porte sur la musique francophone.', 'Hier, j’ai mangé une pomme.'], 2, '« Mon projet porte sur… » means "My project is about…" and introduces your topic.'),
                fill('xq-p16-french-project-p2', 'Complete: « J’ai choisi ce sujet [[1]] la culture m’intéresse. » (because)', [['parce que']], '« Parce que » means because and gives a reason.'),
                tf('xq-p16-french-project-p3', 'An individual research project must be linked to a French-speaking country or community.', true, 'The project studies a topic linked to the culture of a French-speaking country or community.'),
              ],
            }),
            pg('p16-french-project-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-french-project-q1', 'Which is the best research question?', ['La France', 'La nourriture est bonne.', 'Comment le cinéma francophone influence-t-il l’identité des jeunes ?', 'Pourquoi est-ce que tout le monde aime le cinéma ?'], 2, 'The best research question is focused, analytical and can be answered with evidence.'),
                order('xq-p16-french-project-q2', 'Put the stages of the project into the best order.', ['Prepare the presentation and glossary', 'Present and discuss your findings', 'Choose a subject and research question', 'Collect sources and take notes'], [2, 3, 0, 1], 'First choose a subject and question, then collect sources, then prepare the presentation, then present and discuss it.'),
                fill('xq-p16-french-project-q3', 'Complete: « Selon mes [[1]], la musique francophone est très populaire chez les jeunes. » (research)', [['recherches']], '« Les recherches » means research. « Selon mes recherches » means according to my research.'),
              ],
              blocks: [key('Choose a focused question linked to a French-speaking country, collect evidence, structure your talk and prepare to discuss your views in French.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Individual research project',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-french-project-c1', 'Which phrase best concludes a presentation?', ['En conclusion, on peut dire que…', 'Bonjour, je m’appelle…', 'Par exemple…', 'D’abord…'], 0, '« En conclusion, on peut dire que… » introduces a conclusion.'),
          tf('xq-p16-french-project-c2', 'A glossary of key words helps you speak more fluently about your project.', true, 'A glossary keeps key subject words ready to use, which helps fluency.'),
          match('xq-p16-french-project-c3', 'Match each stage to a useful French phrase.', ['Introduction', 'Development', 'Conclusion'], ['En conclusion, on peut dire que…', 'Mon projet porte sur…', 'Selon mes recherches…'], [1, 2, 0], 'The introduction uses « Mon projet porte sur… », the development uses « Selon mes recherches… » and the conclusion uses « En conclusion… ». '),
          fill('xq-p16-french-project-c4', '« J’ai choisi ce sujet [[1]] que la musique est importante pour moi. » (because)', [['parce']], '« Parce que » means because; before « que » it is written as two words: « parce que ».'),
        ],
      },
      booster: [
        mcq('xq-p16-french-project-b1', 'What does « les sources » mean?', ['The conclusions', 'The sources', 'The questions', 'The holidays'], 1, '« Les sources » are the sources of information for your research.'),
        fill('xq-p16-french-project-b2', '« Mon projet [[1]] sur le cinéma francophone. » (is about)', [['porte']], '« Porter sur » means to be about: « Mon projet porte sur… ». '),
      ],
    },
  },
  {
    courseId: 'eng-post16-spanish',
    topic: {
      id: 'p16-spanish-society',
      title: 'Aspects of Hispanic society',
      strand: 'Social and political culture',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Build Spanish vocabulary and structures to discuss family, education, work and political life in Hispanic societies.',
      objectives: ['Discuss family, education, work and political culture in Spanish.'],
      lessons: [
        {
          id: 'xl-p16-spanish-society',
          title: 'La sociedad hispana: familia, educación y trabajo',
          subtitle: 'Vocabulary and structures for social topics',
          objective: 'Discuss family, education, work and political life in Spanish using accurate vocabulary and the subjunctive.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'la familia monoparental', meaning: 'A one-parent family.' },
            { term: 'el paro', meaning: 'Unemployment.' },
            { term: 'participar', meaning: 'To take part; to participate.' },
          ],
          flashcards: [
            fc('Translate: « la familia reconstituida »', 'A stepfamily (a blended family).'),
            fc('Translate: « Es importante que los ciudadanos participen. »', 'It is important that citizens take part.'),
          ],
          pages: [
            pg('p16-spanish-society-1', 'teach', 'El vocabulario de la sociedad', {
              tutorLine: 'I am Mira. Let us build the Spanish you need to discuss family, school, work and politics.',
              blocks: [
                p('At A-Level you discuss **la sociedad hispana** with precise vocabulary and varied structures. Learn words in phrases: « la familia monoparental » (a one-parent family), « la familia reconstituida » (a stepfamily), « la educación pública » (state education) and « el mundo laboral » (the world of work).'),
                table(['Spanish', 'English', 'Example'], [['la educación', 'education', 'La educación es una prioridad.'], ['el paro', 'unemployment', 'El paro afecta sobre todo a los jóvenes.'], ['la ciudadanía', 'citizenship', 'La ciudadanía se practica cada día.'], ['participar', 'to take part', 'Muchos jóvenes participan en asociaciones.']]),
                p('Useful structures raise your range: « es importante que … » (it is important that …), « aunque … » (although …), « sin embargo » (however) and « por otro lado » (on the other hand). For example: « Es importante que los jóvenes participen en la vida política. »'),
                key('After « es importante que » and « aunque » (when it describes something doubtful), use the subjunctive: « que los ciudadanos participen », « aunque sea difícil ».', 'Grammar'),
                tip('Give opinions with reasons and examples: « En mi opinión, … porque … Por ejemplo, … »', 'Speaking tip'),
              ],
            }),
            pg('p16-spanish-society-2', 'example', 'Worked examples', {
              blocks: [
                eg('Talk about work and youth unemployment.', ['Start with a trend: « El paro juvenil es un reto importante en muchos países hispanohablantes. »', 'Give a cause: « La crisis económica destruyó muchos puestos de trabajo. »', 'Give an opinion with a subjunctive: « Es necesario que el Estado cree más formación profesional para los jóvenes. »', 'Add balance: « Sin embargo, las empresas también deben invertir en la formación. »'], 'A structured answer: trend, cause, opinion and balance.'),
                eg('Give your view on young people and politics.', ['State the issue: « Muchos jóvenes se interesan por la política, pero no siempre votan. »', 'Give a reason: « A veces piensan que su voz no cuenta. »', 'Use a subjunctive: « Es fundamental que las escuelas fomenten el debate democrático. »', 'Conclude: « Por otro lado, los jóvenes participan cada vez más en asociaciones y manifestaciones. »'], 'An answer that explains reasons and uses a subjunctive correctly.'),
                tip('Check the subjunctive form. For regular -ar verbs: que yo participe, que tú participes, que él/ella participe, que nosotros participemos, que vosotros participéis, que ellos participen.', 'Grammar tip'),
              ],
            }),
            pg('p16-spanish-society-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on Spanish vocabulary and grammar for social topics.',
              questions: [
                mcq('xq-p16-spanish-society-p1', 'What does « la familia monoparental » mean?', ['A stepfamily', 'A large family', 'A one-parent family', 'A childless couple'], 2, '« La familia monoparental » is a family with one parent bringing up the children.'),
                fill('xq-p16-spanish-society-p2', 'Complete with the subjunctive of « participar »: « Es importante que los ciudadanos [[1]] en el voto. »', [['participen']], 'After « es importante que », use the subjunctive: « participen ». '),
                tf('xq-p16-spanish-society-p3', 'The Spanish word « el paro » means "work".', false, '« El paro » means unemployment. « El trabajo » or « el empleo » means work.'),
              ],
            }),
            pg('p16-spanish-society-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-spanish-society-q1', 'Which sentence uses the subjunctive correctly?', ['Es importante que los jóvenes participen.', 'Es importante que los jóvenes participan.', 'Es importante que los jóvenes participar.', 'Es importante que los jóvenes participen no.'], 0, 'After « es importante que », the present subjunctive « participen » is correct for « los jóvenes ». '),
                multi('xq-p16-spanish-society-q2', 'Which of these phrases are useful for giving a balanced opinion?', ['Sin embargo', 'Por otro lado', 'Por ejemplo', 'Por una parte … por otra parte'], [0, 1, 3], '« Sin embargo » and « por otro lado » introduce contrast, and « por una parte … por otra parte » balances two sides. « Por ejemplo » introduces an example.'),
                fill('xq-p16-spanish-society-q3', 'Write the Spanish word for "unemployment": el [[1]].', [['paro', 'desempleo']], '« El paro » (or « el desempleo ») means unemployment.'),
              ],
              blocks: [key('Learn Spanish vocabulary in phrases. Use the subjunctive after « es importante que » and « aunque », and balance opinions with « sin embargo » and « por otro lado ».', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Aspects of Hispanic society',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-spanish-society-c1', 'Which phrase means "to take part"?', ['Aburrirse', 'Participar', 'Descansar', 'Equivocarse'], 1, '« Participar » means to take part or to participate.'),
          tf('xq-p16-spanish-society-c2', '« Aunque sea difícil » uses the subjunctive.', true, '« Sea » is the subjunctive of « ser ». « Aunque » can take the subjunctive when it describes something doubtful or hypothetical.'),
          match('xq-p16-spanish-society-c3', 'Match each Spanish word to its English meaning.', ['el paro', 'la ciudadanía', 'el mundo laboral'], ['the world of work', 'unemployment', 'citizenship'], [1, 2, 0], '« El paro » is unemployment, « la ciudadanía » is citizenship, and « el mundo laboral » is the world of work.'),
          fill('xq-p16-spanish-society-c4', 'Complete with the subjunctive of « participar »: « Es importante que todos los ciudadanos [[1]]. »', [['participen']], 'The subjunctive form after « es importante que » is « participen ». '),
        ],
      },
      booster: [
        mcq('xq-p16-spanish-society-b1', 'What does « la familia reconstituida » mean?', ['A one-parent family', 'A school', 'A stepfamily', 'A neighbourhood'], 2, '« La familia reconstituida » is a stepfamily or blended family.'),
        fill('xq-p16-spanish-society-b2', 'Spanish for "education": la [[1]].', [['educación', 'educacion']], '« La educación » means education.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-spanish',
    topic: {
      id: 'p16-spanish-culture',
      title: 'Artistic culture, film and literature',
      strand: 'Cultural study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn Spanish terms and structures for analysing film and literature, and plan a clear cultural essay.',
      objectives: ['Analyse a film and a literary text in Spanish.'],
      lessons: [
        {
          id: 'xl-p16-spanish-culture',
          title: 'Analizar una película y un texto literario',
          subtitle: 'Key terms and phrases for cultural analysis',
          objective: 'Analyse a film and a literary text in Spanish, linking technique to effect and theme.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'el director', meaning: 'The film director.' },
            { term: 'el argumento', meaning: 'The plot.' },
            { term: 'el narrador', meaning: 'The narrator.' },
          ],
          flashcards: [
            fc('Translate: « el director »', 'The film director.'),
            fc('Translate: « la banda sonora »', 'The soundtrack.'),
          ],
          pages: [
            pg('p16-spanish-culture-1', 'teach', 'El vocabulario del cine y de la literatura', {
              tutorLine: 'I am Mira. Let us learn the Spanish you need to analyse a film and a literary text.',
              blocks: [
                p('To analyse a film in Spanish, use precise terms: « el director » (director), « el argumento » (plot), « el personaje principal » (main character), « el plano » (shot), « el montaje » (editing), « la banda sonora » (soundtrack) and « el tema » (theme).'),
                p('For a literary text, use: « la novela » (novel), « el narrador » (narrator), « el personaje » (character), « el estilo » (style), « la metáfora » (metaphor) and « el simbolismo » (symbolism).'),
                table(['Term', 'Film or text?', 'Example sentence'], [['el montaje', 'film', 'El montaje crea un ritmo rápido.'], ['el narrador', 'text', 'El narrador es un niño.'], ['el plano', 'film', 'El plano corto muestra el miedo del personaje.'], ['la metáfora', 'text', 'El autor utiliza una metáfora para describir el mar.']]),
                ul(['**Introduce:** « Lo que más llama la atención es … » (What stands out most is …)', '**Explain:** « El director utiliza … para expresar … » (The director uses … to express …)', '**Link:** « Además » (Furthermore), « sin embargo » (however), « por otro lado » (on the other hand)', '**Conclude:** « En conclusión, esta obra denuncia … » (In conclusion, this work criticises …)']),
                key('A strong analysis always links technique to effect: what the director or writer does, and what it makes the audience feel or understand.', 'Remember'),
                tip('Do not simply retell the plot. Choose two or three scenes or passages and analyse them in detail.', 'Exam tip'),
              ],
            }),
            pg('p16-spanish-culture-2', 'example', 'Worked examples', {
              blocks: [
                eg('Describe the effect of editing in a tense scene.', ['Name the technique: « En esta escena, el director utiliza un montaje rápido. »', 'Describe it: « Los planos cortos se suceden sin pausa. »', 'Explain the effect: « Esto crea una sensación de urgencia y de miedo en el espectador. »', 'Link to theme: « El montaje refuerza, por tanto, el tema del peligro. »'], 'A short paragraph that links technique, effect and theme.'),
                eg('Analyse the narrator in a novel.', ['Identify: « La novela está narrada en primera persona por un narrador niño. »', 'Describe: « El narrador no entiende todo lo que ocurre a su alrededor. »', 'Explain the effect: « Esto crea una atmósfera a la vez inocente y conmovedora. »', 'Link to theme: « El lector descubre así el tema de la pérdida a través de los ojos de un niño. »'], 'An analysis that moves from who narrates to why it matters.'),
                tip('Use the present tense to analyse a plot, film or novel: « El personaje llega… », « El autor muestra… ».', 'Grammar tip'),
              ],
            }),
            pg('p16-spanish-culture-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on Spanish terms for film and literature.',
              questions: [
                mcq('xq-p16-spanish-culture-p1', 'What does « el director » mean?', ['The narrator', 'The plot', 'The soundtrack', 'The film director'], 3, '« El director » is the film director.'),
                fill('xq-p16-spanish-culture-p2', 'In a novel, the person who tells the story is « el [[1]] ».', [['narrador']], '« El narrador » is the narrator.'),
                tf('xq-p16-spanish-culture-p3', '« La banda sonora » means the editing of a film.', false, '« La banda sonora » is the soundtrack. Editing is « el montaje ».'),
              ],
            }),
            pg('p16-spanish-culture-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-spanish-culture-q1', 'Which sentence best analyses a technique rather than retelling the plot?', ['El personaje va al mercado.', 'La película dura dos horas.', 'El director utiliza un plano corto para mostrar el miedo del personaje.', 'Hay muchos personajes.'], 2, 'The sentence about a close shot names a technique and explains its effect (showing fear).'),
                match('xq-p16-spanish-culture-q2', 'Match each Spanish term to its meaning.', ['el montaje', 'el plano', 'la metáfora'], ['a comparison that describes one thing as another', 'editing: how shots are joined', 'a shot: what the camera records in one take'], [1, 2, 0], '« El montaje » is editing, « el plano » is a shot, and « la metáfora » is a metaphor.'),
                fill('xq-p16-spanish-culture-q3', 'To add another point, write: « [[1]], el director utiliza la música para crear suspense. » (Furthermore)', [['además', 'ademas']], '« Además » means furthermore and adds another point.'),
              ],
              blocks: [key('Name the technique, describe it, explain its effect and link it to a theme. Use precise Spanish terms for film and literature.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Artistic culture, film and literature',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-spanish-culture-c1', 'Which term describes how shots are joined together in a film?', ['el plano', 'el narrador', 'el tema', 'el montaje'], 3, '« El montaje » is editing, the way shots are joined together.'),
          tf('xq-p16-spanish-culture-c2', '« El narrador » is the person who tells the story in a text.', true, 'The narrator tells the story; the author writes it.'),
          match('xq-p16-spanish-culture-c3', 'Match each Spanish phrase to its English meaning.', ['Lo que más llama la atención es …', 'Además', 'En conclusión'], ['In conclusion', 'What stands out most is …', 'Furthermore'], [1, 2, 0], '« Lo que más llama la atención es … » introduces what stands out, « además » means furthermore, and « en conclusión » means in conclusion.'),
          fill('xq-p16-spanish-culture-c4', '« El [[1]] utiliza la luz para crear una atmósfera triste. » (the director)', [['director']], '« El director » is the film director.'),
        ],
      },
      booster: [
        mcq('xq-p16-spanish-culture-b1', 'Which word means "the plot"?', ['el tema', 'el argumento', 'el estilo', 'el montaje'], 1, '« El argumento » is the plot.'),
        fill('xq-p16-spanish-culture-b2', 'Complete: « El [[1]] principal es una joven. » (the character)', [['personaje']], '« El personaje principal » is the main character.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-spanish',
    topic: {
      id: 'p16-spanish-project',
      title: 'Individual research project',
      strand: 'Independent research',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Choose, research and present an individual research project on a Hispanic topic, then discuss it in Spanish.',
      objectives: ['Research and present a topic of personal interest in Spanish.'],
      lessons: [
        {
          id: 'xl-p16-spanish-project',
          title: 'Preparar y presentar el proyecto de investigación',
          subtitle: 'Question, sources and presentation',
          objective: 'Plan, present and discuss an individual research project on a Hispanic topic in Spanish.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'el tema', meaning: 'The topic or subject.' },
            { term: 'la fuente', meaning: 'The source of information.' },
            { term: 'la investigación', meaning: 'The research or investigation.' },
          ],
          flashcards: [
            fc('How do you say "My project is about…" in Spanish?', '« Mi proyecto trata sobre… »'),
            fc('Name the three parts of a research presentation in Spanish.', 'La introducción, el desarrollo and la conclusión.'),
          ],
          pages: [
            pg('p16-spanish-project-1', 'teach', 'El proyecto de investigación', {
              tutorLine: 'I am Mira. Let us plan your individual research project, from choosing a question to presenting your findings.',
              blocks: [
                p('The **individual research project** is an independent study of a topic linked to a Spanish-speaking country. You research it yourself and present and discuss it in Spanish. Choose a topic you find genuinely interesting, because you will speak about it in detail.'),
                ol(['**Choose a focused subject**, for example « la música latina », « el cine hispanoamericano » or « el turismo sostenible en España ».', '**Turn it into a question**, for example « ¿Cómo influye la música latina en la cultura de los jóvenes? »', '**Collect sources:** articles, websites, books and documentaries. Note where each fact comes from.', '**Build a glossary** of key words and phrases so you can speak fluently.', '**Structure the presentation:** introduction, two or three main ideas with examples, then a conclusion that answers your question.', '**Prepare for discussion:** think of likely questions and prepare opinions and examples.']),
                table(['Stage', 'Useful Spanish'], [['Introduction', 'Mi proyecto trata sobre… He elegido este tema porque…'], ['Development', 'Según mis fuentes… Por ejemplo…'], ['Conclusion', 'En conclusión, se puede afirmar que…'], ['Discussion', '¿Puede precisar…? En mi opinión…']]),
                key('A research project needs a clear question and evidence. Every claim in your presentation should come from a source you can name.', 'Remember'),
                tip('Do not memorise a long script word for word. Learn the structure, key phrases and a few figures or examples well.', 'Speaking tip'),
              ],
            }),
            pg('p16-spanish-project-2', 'example', 'Worked examples', {
              blocks: [
                eg('Turn a broad interest in food into a research question.', ['Narrow the topic: « la gastronomía española » is too broad.', 'Choose a focus and a place: « la dieta mediterránea en el sur de España ».', 'Make it a question: « ¿Por qué sigue siendo importante la dieta mediterránea en el sur de España? »', 'Check sources: health articles, regional tourism sites and news reports give plenty of evidence.'], 'A focused question about a place, with sources available.'),
                eg('Plan the introduction of your presentation.', ['Greet and state the topic: « Buenos días, mi proyecto trata sobre la música latina. »', 'Explain your choice: « He elegido este tema porque la música es una pasión para mí. »', 'State your question: « Voy a responder a la pregunta: ¿cómo influye la música latina en los jóvenes? »', 'Announce the plan: « En primer lugar, hablaré de… Después, abordaré… »'], 'A clear introduction: topic, reason, question and plan.'),
                tip('When answering a question in the discussion, take a moment, then give an opinion with a reason: « En mi opinión… porque… »', 'Speaking tip'),
              ],
            }),
            pg('p16-spanish-project-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on planning your Spanish research project.',
              questions: [
                mcq('xq-p16-spanish-project-p1', 'Which sentence introduces the topic of your research project?', ['Adiós y gracias.', 'No lo sé.', 'Mi proyecto trata sobre la música latina.', 'Ayer comí una manzana.'], 2, '« Mi proyecto trata sobre… » means "My project is about…" and introduces your topic.'),
                fill('xq-p16-spanish-project-p2', 'Complete: « He elegido este tema [[1]] la cultura me interesa. » (because)', [['porque']], '« Porque » means because and gives a reason.'),
                tf('xq-p16-spanish-project-p3', 'An individual research project must be linked to a Spanish-speaking country or community.', true, 'The project studies a topic linked to the culture of a Spanish-speaking country or community.'),
              ],
            }),
            pg('p16-spanish-project-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-spanish-project-q1', 'Which is the best research question?', ['España', 'La comida es buena.', '¿Cómo influye el cine hispanoamericano en la identidad de los jóvenes?', '¿Por qué le gusta el cine a todo el mundo?'], 2, 'The best research question is focused, analytical and can be answered with evidence.'),
                order('xq-p16-spanish-project-q2', 'Put the stages of the project into the best order.', ['Prepare the presentation and glossary', 'Present and discuss your findings', 'Choose a subject and research question', 'Collect sources and take notes'], [2, 3, 0, 1], 'First choose a subject and question, then collect sources, then prepare the presentation, then present and discuss it.'),
                fill('xq-p16-spanish-project-q3', 'Complete: « Según mis [[1]], la música latina es muy popular entre los jóvenes. » (sources)', [['fuentes']], '« Las fuentes » means sources. « Según mis fuentes » means according to my sources.'),
              ],
              blocks: [key('Choose a focused question linked to a Spanish-speaking country, collect evidence, structure your talk and prepare to discuss your views in Spanish.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Individual research project',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-spanish-project-c1', 'Which phrase best concludes a presentation?', ['En conclusión, se puede afirmar que…', 'Buenos días, me llamo…', 'Por ejemplo…', 'En primer lugar…'], 0, '« En conclusión, se puede afirmar que… » introduces a conclusion.'),
          tf('xq-p16-spanish-project-c2', 'A glossary of key words helps you speak more fluently about your project.', true, 'A glossary keeps key subject words ready to use, which helps fluency.'),
          match('xq-p16-spanish-project-c3', 'Match each stage to a useful Spanish phrase.', ['Introduction', 'Development', 'Conclusion'], ['En conclusión, se puede afirmar que…', 'Mi proyecto trata sobre…', 'Según mis fuentes…'], [1, 2, 0], 'The introduction uses « Mi proyecto trata sobre… », the development uses « Según mis fuentes… » and the conclusion uses « En conclusión… ». '),
          fill('xq-p16-spanish-project-c4', '« He elegido este tema [[1]] que la música es importante para mí. » (because)', [['porque']], '« Porque » means because.'),
        ],
      },
      booster: [
        mcq('xq-p16-spanish-project-b1', 'What does « las fuentes » mean?', ['The conclusions', 'The sources', 'The questions', 'The holidays'], 1, '« Las fuentes » are the sources of information for your research.'),
        fill('xq-p16-spanish-project-b2', '« Mi proyecto [[1]] sobre el cine hispanoamericano. » (is about)', [['trata']], '« Tratar sobre » means to be about: « Mi proyecto trata sobre… ». '),
      ],
    },
  },
];
