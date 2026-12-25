import { compare, course, eg, fc, fill, key, match, mcq, p, pg, REVIEW_DATE, table, tf, tip, vocab } from './builders';
import type { Course } from './types';

const SRC = 'https://www.gov.uk/government/publications/gcse-french-subject-content-and-assessment-objectives';
const SPEC_REFS = (aqa: string, edexcel: string) => ({ 'aqa-gcse-french': aqa, 'edexcel-gcse-french': edexcel });

export const engKs4French: Course = course({
  id: 'eng-ks4-french',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'french',
  title: 'GCSE French',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'GCSE French for AQA (8652) and Pearson Edexcel (1FR1): talk about identity, family and free time, describe your town, school and future plans, and master the present, perfect, imperfect and future tenses with comparatives, object pronouns and modal verbs.',
  tutorId: 'mira',
  yearHint: 'Years 10–11',
  specs: ['aqa-gcse-french', 'edexcel-gcse-french'],
  sources: [SRC],
  topics: [
    {
      id: 'ks4-french-identity',
      title: 'Identity and culture; free time',
      strand: 'Themes',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk about family and friends, free time, technology and celebrations, and give opinions with reasons and contrasts.',
      objectives: [
        'Talk about family, friends, technology, free time and celebrations.',
        'Give and justify opinions.',
      ],
      skills: ['Using possessive adjectives', 'Giving opinions with reasons', 'Adding detail and contrast'],
      specRefs: SPEC_REFS('Theme 1: People and lifestyle — identity and relationships; Theme 2: Popular culture — free-time activities, customs and festivals', 'Theme 1: Identity and culture — family and friends, technology, free time, customs and festivals'),
      lessons: [
        {
          id: 'g4f-identity-free-time',
          title: 'Family, free time and opinions',
          subtitle: 'Talk about yourself with reasons',
          objective: 'Describe family and friends, talk about free time and technology, and give opinions with reasons.',
          minutes: 12,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Je m’entends bien avec', meaning: 'I get on well with' },
            { term: 'Je me dispute avec', meaning: 'I argue with' },
            { term: 'À mon avis', meaning: 'In my opinion' },
            { term: 'Cependant', meaning: 'However' },
          ],
          flashcards: [
            fc('What does “je m’entends bien avec” mean?', 'I get on well with.'),
            fc('Give the French for “because”.', 'parce que (also car).'),
            fc('What does “à mon avis” mean?', 'In my opinion.'),
            fc('How do you say “I love”?', 'J’adore.'),
          ],
          pages: [
            pg('g4f-id-p1', 'teach', 'Talking about people', {
              tutorLine: 'Bonjour! I’m Mira. In this lesson you will talk about family and friends, and give opinions that sound natural.',
              blocks: [
                p('To say who is in your family, use **mon** (masculine), **ma** (feminine) and **mes** (plural): *mon frère*, *ma sœur*, *mes parents*.'),
                vocab([
                  ['mon père', 'my father'],
                  ['ma mère', 'my mother'],
                  ['mon frère', 'my brother'],
                  ['ma sœur', 'my sister'],
                  ['mes grands-parents', 'my grandparents'],
                ]),
                p('Describe people with adjectives. Most adjectives add **-e** for feminine and **-s** for plural: *grand → grande → grands → grandes*. Some are irregular: *gentil → gentille*, *beau → belle*.'),
                tip('Adjectives such as *sympathique* or *intéressant* usually come after the noun: *un frère sympathique*. Short, common adjectives such as *grand*, *petit*, *bon* and *jeune* come before it: *un petit frère*.'),
                key('Use **je m’entends bien avec** (I get on well with) and **je me dispute avec** (I argue with) to describe relationships.', 'Relationships'),
              ],
            }),
            pg('g4f-id-p2', 'example', 'Opinions with reasons', {
              blocks: [
                eg('Give an opinion about free time', [
                  'Opinion: J’aime beaucoup jouer au football.',
                  'Reason: parce que c’est amusant et je peux voir mes amis.',
                  'Full answer: J’aime beaucoup jouer au football parce que c’est amusant et je peux voir mes amis.',
                ], 'J’aime beaucoup jouer au football parce que c’est amusant et je peux voir mes amis.'),
                eg('Talk about technology', [
                  'J’utilise mon portable tous les jours.',
                  'Pourquoi ? Parce que je tchatche avec mes amis.',
                  'Add a contrast: Cependant, je n’aime pas les réseaux sociaux.',
                ], 'J’utilise mon portable tous les jours parce que je tchatche avec mes amis. Cependant, je n’aime pas les réseaux sociaux.'),
                table(['Opinion', 'French'], [
                  ['I like …', 'J’aime …'],
                  ['I love …', 'J’adore …'],
                  ['I do not like …', 'Je n’aime pas …'],
                  ['I prefer …', 'Je préfère …'],
                  ['In my opinion …', 'À mon avis …'],
                ]),
                tip('A strong answer gives an opinion, a reason and a detail or example.', 'Exam tip'),
              ],
            }),
            pg('g4f-id-p3', 'practice', 'Your turn', {
              tutorLine: 'À toi ! Use what you have learned to answer these questions.',
              questions: [
                mcq('g4f-id-q1', 'Which sentence correctly says “I get on well with my sister”?', ['Je m’entends bien avec ma sœur.', 'Je me dispute avec ma sœur.', 'Je m’entends bien avec mon sœur.', 'Je m’entends bien avec mes sœur.'], 0, '“Sœur” is feminine, so use “ma”. “Je m’entends bien avec ma sœur” means “I get on well with my sister”.'),
                fill('g4f-id-q2', 'Complete: Je m’entends bien [[1]] mon frère. (with)', [['avec']], 'The phrase is “s’entendre bien avec quelqu’un”: je m’entends bien avec mon frère.'),
                match('g4f-id-q3', 'Match each French phrase with its meaning.', ['À mon avis', 'Cependant', 'parce que', 'Je n’aime pas'], ['In my opinion', 'However', 'because', 'I do not like'], [0, 1, 2, 3], 'Learn these phrases as a set so you can give opinions, reasons and contrasts.'),
                mcq('g4f-id-q4', 'Which sentence gives a reason for an opinion?', ['J’aime le français car c’est intéressant.', 'J’aime le français. À mon avis.', 'J’aime le français, cependant.', 'J’aime le français et le cinéma.'], 0, '“Car” means “because”, so it introduces a reason. “Cependant” introduces a contrast.'),
              ],
            }),
            pg('g4f-id-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4f-id-q5', '“Je m’entends bien avec ma mère” means “I argue with my mother”.', false, 'It means “I get on well with my mother”. “Je me dispute avec” means “I argue with”.'),
                mcq('g4f-id-q6', 'Choose the best way to add a contrast to an opinion.', ['Cependant', 'Parce que', 'À mon avis', 'Et'], 0, '“Cependant” means “however” and introduces a contrasting idea.'),
                fill('g4f-id-q7', 'J’adore le cinéma [[1]] c’est passionnant. (because)', [['parce que', 'car']], 'Use “parce que” or “car” to give a reason: j’adore le cinéma parce que c’est passionnant.'),
              ],
              blocks: [
                key('Opinion + reason + detail makes a strong answer. Use *cependant* to add a contrast.', 'Remember'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Identity and free time checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4f-idf-cp1', 'Which word means “my” before a plural noun?', ['mes', 'mon', 'ma', 'le'], 0, '“Mes” means “my” before a plural noun: mes amis, mes parents.'),
          mcq('g4f-idf-cp2', 'Choose the correct sentence.', ['Je m’entends bien avec mes parents.', 'Je m’entends bien avec mon parents.', 'Je m’entends bien avec ma parents.', 'Je m’entends bien avec les mes parents.'], 0, '“Parents” is plural, so use “mes”: je m’entends bien avec mes parents.'),
          fill('g4f-idf-cp3', 'Complete: J’aime jouer au tennis [[1]] c’est amusant. (because)', [['parce que', 'car']], 'Use “parce que” or “car” to give a reason.'),
          match('g4f-idf-cp4', 'Match the French with the English.', ['J’adore', 'Je n’aime pas', 'Cependant', 'Je préfère'], ['I love', 'I do not like', 'However', 'I prefer'], [0, 1, 2, 3], 'Learn these opinion phrases as a set so you can vary your writing.'),
          tf('g4f-idf-cp5', '“Je me dispute avec mon frère” means “I get on well with my brother”.', false, 'It means “I argue with my brother”. “Je m’entends bien avec” means “I get on well with”.'),
        ],
      },
      booster: [
        mcq('g4f-idf-b1', 'How do you say “I love”?', ['J’adore', 'Je déteste', 'Je préfère', 'Je n’aime pas'], 0, '“J’adore” means “I love”.'),
        fill('g4f-idf-b2', 'Ma [[1]] est gentille. (sister)', [['sœur', 'soeur']], '“Sœur” means “sister” and is feminine, so use “ma”.'),
        tf('g4f-idf-b3', '“Cependant” means “however”.', true, '“Cependant” introduces a contrasting idea.'),
      ],
    },
    {
      id: 'ks4-french-local',
      title: 'Local area, school and future plans',
      strand: 'Themes',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe where you live and your school, then talk about future plans with the near future tense (aller + infinitive).',
      objectives: [
        'Describe your home, town, school and future aspirations.',
      ],
      skills: ['Describing places', 'Using il y a and il n’y a pas de', 'Talking about the future with aller + infinitive'],
      specRefs: SPEC_REFS('Theme 1: People and lifestyle — education and work; Theme 3: Communication and the world around us — travel and tourism', 'Theme 2: Local area, holiday and travel; Theme 3: School; Theme 4: Future aspirations, study and work'),
      lessons: [
        {
          id: 'g4f-local-school-plans',
          title: 'Your town, school and future plans',
          subtitle: 'Where you live and what you are going to do',
          objective: 'Describe where you live and your school, and talk about future plans using the near future.',
          minutes: 12,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Je vais habiter', meaning: 'I am going to live' },
            { term: 'Il y a', meaning: 'There is / there are' },
            { term: 'Ma matière préférée', meaning: 'My favourite subject' },
            { term: 'À l’avenir', meaning: 'In the future' },
          ],
          flashcards: [
            fc('How do you form the near future?', 'aller (present tense) + infinitive: je vais jouer.'),
            fc('What does “il y a” mean?', 'There is / there are.'),
            fc('Say “I am going to work in Paris”.', 'Je vais travailler à Paris.'),
          ],
          pages: [
            pg('g4f-loc-p1', 'teach', 'Where you live and your school', {
              tutorLine: 'Now let’s describe your town and your school, and then look ahead to your plans.',
              blocks: [
                p('Use **il y a** to say what there is and **il n’y a pas de** to say what there is not: *Dans ma ville, il y a un parc et deux collèges. Il n’y a pas de cinéma.*'),
                vocab([
                  ['un quartier', 'a neighbourhood'],
                  ['une bibliothèque', 'a library'],
                  ['une piscine', 'a swimming pool'],
                  ['un collège', 'a secondary school (up to age 16)'],
                  ['le lycée', 'a sixth-form college (ages 16–18)'],
                ]),
                p('Describe your school with **mon collège est** + adjective: *mon collège est moderne et assez grand*. Say what you study: *j’étudie le français, les maths et la biologie*. Use **ma matière préférée est** to say your favourite subject.'),
                tip('Add a comparative: *Mon collège est plus grand que l’école primaire.*'),
              ],
            }),
            pg('g4f-loc-p2', 'teach', 'Talking about the future', {
              blocks: [
                p('Use the **near future** (le futur proche) to say what you are going to do: the present tense of **aller** + infinitive.'),
                table(['Person', 'aller', 'Example'], [
                  ['je', 'vais', 'Je vais étudier le français.'],
                  ['tu', 'vas', 'Tu vas habiter à Paris.'],
                  ['il / elle / on', 'va', 'Il va travailler dans un hôpital.'],
                  ['nous', 'allons', 'Nous allons visiter Lyon.'],
                  ['vous', 'allez', 'Vous allez choisir vos options.'],
                  ['ils / elles', 'vont', 'Elles vont apprendre l’espagnol.'],
                ]),
                eg('Describe your plans', [
                  'Je vais finir le collège dans deux ans.',
                  'Après, je vais étudier au lycée.',
                  'Plus tard, je vais peut-être devenir médecin.',
                ], 'Je vais finir le collège dans deux ans. Après, je vais étudier au lycée. Plus tard, je vais peut-être devenir médecin.'),
                tip('Put “peut-être” after the form of aller: *Je vais peut-être voyager.*'),
              ],
            }),
            pg('g4f-loc-p3', 'practice', 'Your turn', {
              tutorLine: 'À toi ! Describe your town and your plans.',
              questions: [
                mcq('g4f-loc-q1', 'Which sentence uses the near future correctly?', ['Je vais habiter à Londres.', 'Je vais habite à Londres.', 'Je vais habitant à Londres.', 'Je vais habité à Londres.'], 0, 'The near future uses a form of “aller” plus the infinitive: je vais habiter.'),
                fill('g4f-loc-q2', 'Dans ma ville, il [[1]] une piscine. (there is)', [['y a']], 'The phrase is “il y a”, meaning “there is” or “there are”.'),
                mcq('g4f-loc-q3', 'What does “Nous allons visiter Lyon” mean?', ['We are going to visit Lyon.', 'We visited Lyon.', 'We live in Lyon.', 'We want to visit Lyon.'], 0, '“Nous allons” + infinitive is the near future: we are going to visit.'),
                fill('g4f-loc-q4', 'Après le collège, je vais [[1]] au lycée. (study)', [['étudier', 'etudier']], 'After “vais”, use the infinitive “étudier”.'),
              ],
            }),
            pg('g4f-loc-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4f-loc-q5', 'The near future uses a form of aller followed by an infinitive.', true, 'For example: je vais étudier — I am going to study.'),
                mcq('g4f-loc-q6', 'Choose the correct translation of “She is going to work in a hospital”.', ['Elle va travailler dans un hôpital.', 'Elle travaille dans un hôpital.', 'Elle a travaillé dans un hôpital.', 'Elle veut travaille dans un hôpital.'], 0, '“Elle va travailler” is the near future.'),
                fill('g4f-loc-q7', 'Mon collège est plus grand [[1]] mon école primaire. (than)', [['que']], 'Comparatives use “plus … que”: plus grand que.'),
              ],
              blocks: [
                key('aller + infinitive = going to …', 'Remember'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Local area, school and plans checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4f-locf-cp1', 'What does “il n’y a pas de” mean?', ['There is not any', 'There is', 'There are many', 'It is not'], 0, '“Il n’y a pas de” means “there is / there are no …”.'),
          mcq('g4f-locf-cp2', 'Complete: Elles [[1]] apprendre l’espagnol.', ['vont', 'va', 'allez', 'allons'], 0, '“Elles” takes “vont”: elles vont apprendre.'),
          fill('g4f-locf-cp3', 'Je [[1]] devenir médecin. (I am going to — use aller)', [['vais']], '“Je vais” + infinitive: je vais devenir médecin.'),
          match('g4f-locf-cp4', 'Match the French with the English.', ['le lycée', 'un quartier', 'une piscine', 'il y a'], ['sixth-form college', 'a neighbourhood', 'a swimming pool', 'there is / there are'], [0, 1, 2, 3], 'Learn these words for describing your town and school.'),
          tf('g4f-locf-cp5', '“Nous allons visiter le musée” means “We are going to visit the museum”.', true, '“Nous allons” + infinitive is the near future.'),
        ],
      },
      booster: [
        mcq('g4f-locf-b1', 'Which form of aller goes with “nous”?', ['allons', 'allez', 'vont', 'vas'], 0, 'Nous allons, vous allez, ils vont.'),
        fill('g4f-locf-b2', 'Dans ma ville, il y [[1]] un grand parc. (is)', [['a']], '“Il y a” means “there is”.'),
        mcq('g4f-locf-b3', 'How do you say “I am going to study”?', ['Je vais étudier', 'Je vais étudie', 'J’étudie vais', 'Je suis étudier'], 0, '“Je vais” + infinitive “étudier”.'),
      ],
    },
    {
      id: 'ks4-french-grammar',
      title: 'Grammar: present, past and future',
      strand: 'Grammar',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Master the present, perfect, imperfect and near future tenses, then compare things and use object pronouns and modal verbs.',
      objectives: [
        'Use the present, perfect, imperfect and future tenses.',
        'Use comparatives, object pronouns and modal verbs.',
      ],
      skills: ['Choosing the right tense', 'Recognising past participles', 'Building longer sentences with pronouns and modals'],
      specRefs: SPEC_REFS('Grammar: present, perfect, imperfect and future tenses; comparatives; object pronouns; modal verbs', 'Grammar: present, perfect, imperfect and future tenses; comparatives; object pronouns; modal verbs'),
      lessons: [
        {
          id: 'g4f-tenses-present-past',
          title: 'Present, perfect and imperfect tenses',
          subtitle: 'Now, then and what things were like',
          objective: 'Form and use the present, perfect and imperfect tenses to talk about the present, the past and background.',
          minutes: 14,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'j’ai parlé', meaning: 'I spoke / I have spoken' },
            { term: 'je parlais', meaning: 'I used to speak / I was speaking' },
            { term: 'le passé composé', meaning: 'the perfect tense' },
            { term: 'l’imparfait', meaning: 'the imperfect tense' },
          ],
          flashcards: [
            fc('How do you form the passé composé of regular -er verbs?', 'avoir + past participle ending in -é: j’ai parlé.'),
            fc('What does the imperfect tense describe?', 'Background, descriptions and repeated actions in the past: je parlais.'),
            fc('What is the imperfect ending for “je”?', '-ais: je parlais.'),
            fc('Which auxiliary verb do “aller” and “rester” take?', 'être: je suis allé(e), je suis resté(e).'),
          ],
          pages: [
            pg('g4f-ten-p1', 'teach', 'The present tense', {
              tutorLine: 'Bonjour! Grammar is the toolkit that lets you say what you really mean. Let’s start with the present tense.',
              blocks: [
                p('For regular verbs, remove the infinitive ending and add the present-tense endings. **parler** (to speak): je parle, tu parles, il/elle/on parle, nous parlons, vous parlez, ils/elles parlent.'),
                table(['Subject', '-er (parler)', '-ir (finir)', '-re (vendre)'], [
                  ['je', 'parle', 'finis', 'vends'],
                  ['tu', 'parles', 'finis', 'vends'],
                  ['il / elle / on', 'parle', 'finit', 'vend'],
                  ['nous', 'parlons', 'finissons', 'vendons'],
                  ['vous', 'parlez', 'finissez', 'vendez'],
                  ['ils / elles', 'parlent', 'finissent', 'vendent'],
                ]),
                p('Learn four key irregular verbs: **être** (je suis, tu es, il est, nous sommes, vous êtes, ils sont), **avoir** (j’ai, tu as, il a, nous avons, vous avez, ils ont), **aller** (je vais, tu vas, il va, nous allons, vous allez, ils vont) and **faire** (je fais, tu fais, il fait, nous faisons, vous faites, ils font).'),
                key('The present tense describes what happens now or what happens regularly. After a time phrase it can also talk about the near future: *Demain, je joue au football.*'),
              ],
            }),
            pg('g4f-ten-p2', 'teach', 'The past: perfect and imperfect', {
              blocks: [
                p('The **passé composé** (perfect tense) talks about a completed action in the past. Use the present tense of **avoir** or **être** + past participle. Regular past participles: -er → **-é** (parlé), -ir → **-i** (fini), -re → **-u** (vendu).'),
                p('Most verbs take **avoir**: *j’ai mangé*, *il a fini*, *nous avons vendu*. Verbs of movement and a few others take **être**, and the participle agrees with the subject: *je suis allé(e)*, *elle est restée*.'),
                p('The **imparfait** (imperfect) describes what things were like, what used to happen, or the background in the past. Take the **nous** present form, remove **-ons**, and add **-ais, -ais, -ait, -ions, -iez, -aient**: *nous parlons → je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient*.'),
                compare({ title: 'Passé composé', items: ['Completed action: J’ai visité Paris.', 'Happened once or at a set time.', 'Useful with: hier, la semaine dernière.'] }, { title: 'Imparfait', items: ['Description or habit: Il faisait beau.', 'Used to / was doing.', 'Useful with: souvent, tous les jours.'] }),
                tip('Watch out: **être** has an irregular imperfect stem: *j’étais*. **avoir** is regular: *j’avais*.'),
              ],
            }),
            pg('g4f-ten-p3', 'example', 'Choosing the right tense', {
              blocks: [
                eg('Samedi dernier…', [
                  'Samedi dernier, il faisait beau. (background → imparfait)',
                  'J’ai joué au football avec mes amis. (completed action → passé composé)',
                  'Après, nous avons mangé une pizza. (completed action → passé composé)',
                ], 'Samedi dernier, il faisait beau. J’ai joué au football avec mes amis. Après, nous avons mangé une pizza.'),
                eg('Describing when you were younger', [
                  'Quand j’étais petit, j’habitais à la campagne. (imparfait)',
                  'J’avais un chien et j’aimais jouer dehors. (imparfait)',
                  'Use the imperfect for the description and for repeated actions in the past.',
                ], 'Quand j’étais petit, j’habitais à la campagne.'),
                tip('Some verbs have irregular past participles: faire → fait, voir → vu, prendre → pris, avoir → eu, être → été.'),
              ],
            }),
            pg('g4f-ten-p4', 'practice', 'Your turn', {
              tutorLine: 'À toi ! Choose the right tense and form.',
              questions: [
                mcq('g4f-ten-q1', 'Choose the correct passé composé: “I finished”.', ['j’ai fini', 'j’ai finir', 'je finis', 'je finissais'], 0, '“Finir” takes avoir and the past participle “fini”: j’ai fini.'),
                fill('g4f-ten-q2', 'Complete with the present tense: Nous [[1]] (finir) nos devoirs.', [['finissons']], 'Regular -ir verbs add -iss- in the plural: nous finissons.'),
                mcq('g4f-ten-q3', 'Which sentence describes the weather in the past as background?', ['Il faisait froid.', 'Il fait froid.', 'Il va faire froid.', 'Il a fait froid demain.'], 0, '“Il faisait froid” is the imperfect and describes the background.'),
                fill('g4f-ten-q4', 'Complete with the imperfect: Quand j’étais jeune, je [[1]] (jouer) au tennis tous les jours.', [['jouais']], 'The imperfect of “jouer” with “je” is “jouais”.'),
              ],
            }),
            pg('g4f-ten-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('g4f-ten-q5', 'Most French verbs form the passé composé with avoir.', true, 'Most verbs take avoir; movement verbs such as aller use être.'),
                mcq('g4f-ten-q6', 'Which is the imperfect form of “nous parlons” for “je”?', ['je parlais', 'je parle', 'j’ai parlé', 'je parlerai'], 0, 'The imperfect stem comes from “nous parlons” minus -ons: parl- + -ais → je parlais.'),
                fill('g4f-ten-q7', 'Hier, je [[1]] (aller) au cinéma. (passé composé)', [['suis allé', 'suis allée']], '“Aller” takes être: je suis allé(e).'),
              ],
              blocks: [
                key('Present = now or always. Passé composé = completed action. Imparfait = description, background or habit in the past.', 'Remember'),
              ],
            }),
          ],
        },
        {
          id: 'g4f-modals-comparatives',
          title: 'Comparatives, object pronouns and modal verbs',
          subtitle: 'More precise sentences',
          objective: 'Compare things, replace objects with pronouns and use modal verbs with infinitives.',
          minutes: 12,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'plus … que', meaning: 'more … than' },
            { term: 'moins … que', meaning: 'less … than' },
            { term: 'Je le regarde', meaning: 'I watch it / I watch him' },
            { term: 'Je lui parle', meaning: 'I speak to him / to her' },
            { term: 'Je dois', meaning: 'I must / I have to' },
          ],
          flashcards: [
            fc('How do you say “more interesting than”?', 'plus intéressant que'),
            fc('Where does the object pronoun go in a simple sentence?', 'Before the verb: je le regarde.'),
            fc('What do “je peux” and “je dois” mean?', 'I can (I am able to) and I must (I have to).'),
          ],
          pages: [
            pg('g4f-grm-p1', 'teach', 'Making comparisons', {
              tutorLine: 'Let’s make your French more precise with comparisons, pronouns and modal verbs.',
              blocks: [
                p('Use **plus … que** (more … than), **moins … que** (less … than) and **aussi … que** (as … as): *Le français est plus facile que les maths.* *Le vélo est aussi rapide que la voiture.*'),
                table(['English', 'French'], [
                  ['more … than', 'plus … que'],
                  ['less … than', 'moins … que'],
                  ['as … as', 'aussi … que'],
                  ['better', 'meilleur(e) (from bon)'],
                  ['worse', 'pire (from mauvais)'],
                ]),
                tip('“Meilleur” agrees with the noun: *un meilleur film*, *une meilleure idée*.'),
                key('Comparatives compare two things: plus / moins / aussi + adjective + que.', 'Pattern'),
              ],
            }),
            pg('g4f-grm-p2', 'teach', 'Object pronouns and modal verbs', {
              blocks: [
                p('**Object pronouns** replace a person or thing so you do not repeat it: **le** (him / it, masculine), **la** (her / it, feminine), **les** (them), **lui** (to him / to her), **leur** (to them).'),
                p('They usually go **before the verb**: *Je regarde le film → Je le regarde.* *Je parle à mes parents → Je leur parle.* In the passé composé they go before the auxiliary: *Je l’ai vu.*'),
                p('**Modal verbs** are followed by an infinitive: **vouloir** (je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent), **pouvoir** (je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent) and **devoir** (je dois, tu dois, il doit, nous devons, vous devez, ils doivent).'),
                eg('Modal verb + infinitive', ['Je veux apprendre le français.', 'Tu peux m’aider ?', 'Nous devons partir maintenant.'], 'Only the modal verb changes with the person: nous devons partir.'),
                key('Object pronoun before the verb. Modal verb + infinitive.', 'Two rules'),
              ],
            }),
            pg('g4f-grm-p3', 'example', 'Putting it together', {
              blocks: [
                eg('Replace the object', [
                  'Je bois le café. → Je le bois.',
                  'Elle aide sa sœur. → Elle l’aide.',
                  'Il téléphone à ses amis. → Il leur téléphone.',
                ], 'Je le bois. Elle l’aide. Il leur téléphone.'),
                eg('Compare and say what you must do', [
                  'Le train est plus rapide que le bus.',
                  'Je dois prendre le train parce que je veux arriver à l’heure.',
                  'À mon avis, le train est meilleur que la voiture.',
                ], 'Le train est plus rapide que le bus. Je dois prendre le train parce que je veux arriver à l’heure.'),
                tip('“L’” replaces “le” or “la” before a vowel: *Je l’aide* (I help him / her / it).'),
              ],
            }),
            pg('g4f-grm-p4', 'practice', 'Your turn', {
              tutorLine: 'À toi ! Try each sentence carefully.',
              questions: [
                mcq('g4f-grm-q1', 'Which sentence means “I watch it” (the film, masculine)?', ['Je le regarde.', 'Je la regarde.', 'Je les regarde.', 'Je lui regarde.'], 0, '“Le” replaces a masculine singular noun: je le regarde.'),
                fill('g4f-grm-q2', 'Complete: Le français est plus intéressant [[1]] les maths. (than)', [['que']], 'The comparative structure is “plus … que”.'),
                mcq('g4f-grm-q3', 'Complete: Je [[1]] finir mes devoirs ce soir. (I must)', ['dois', 'veux', 'peux', 'fais'], 0, '“Devoir” means “must” or “to have to”: je dois finir mes devoirs.'),
                fill('g4f-grm-q4', 'Rewrite using an object pronoun: Je parle à ma mère. → Je [[1]] parle.', [['lui']], '“Lui” replaces “à + person” (singular): je lui parle.'),
              ],
            }),
            pg('g4f-grm-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('g4f-grm-q5', 'Object pronouns usually go before the verb in French.', true, 'For example: je le regarde, je lui parle.'),
                mcq('g4f-grm-q6', 'Choose the correct comparative.', ['Le vélo est moins cher que la voiture.', 'Le vélo est moins cher la voiture.', 'Le vélo est plus cher de la voiture.', 'Le vélo est aussi cher que de la voiture.'], 0, 'Use “moins … que”: le vélo est moins cher que la voiture.'),
                mcq('g4f-grm-q7', 'Which sentence means “They can help us”?', ['Ils peuvent nous aider.', 'Ils veulent nous aider.', 'Ils doivent nous aider.', 'Ils peuvent nous aident.'], 0, '“Peuvent” (from pouvoir) + infinitive “aider”: ils peuvent nous aider.'),
              ],
              blocks: [
                key('Compare with plus / moins / aussi … que. Put le, la, les, lui, leur before the verb. Use an infinitive after a modal verb.', 'Remember'),
              ],
            }),
          ],
        }
      ],
      checkpoint: {
        title: 'Grammar checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('g4f-grc-cp1', 'Which is the imperfect form of “avoir” for “je”?', ['j’avais', 'j’ai eu', 'j’aurai', 'je avais'], 0, '“Avoir” has a regular imperfect stem: j’avais.'),
          mcq('g4f-grc-cp2', 'Complete: Hier soir, nous [[1]] regardé un film.', ['avons', 'sommes', 'avez', 'ont'], 0, '“Regarder” takes avoir: nous avons regardé.'),
          fill('g4f-grc-cp3', 'Quand j’étais petit, je [[1]] (avoir) peur du noir.', [['avais']], 'The imperfect of “avoir” with “je” is “avais”.'),
          mcq('g4f-grc-cp4', 'Which sentence says “She is going to be a doctor”?', ['Elle va être médecin.', 'Elle est médecin.', 'Elle était médecin.', 'Elle a été médecin.'], 0, '“Elle va être” is the near future.'),
          mcq('g4f-grc-cp5', 'Replace “à ma sœur” with a pronoun: Je donne un cadeau à ma sœur.', ['Je lui donne un cadeau.', 'Je la donne un cadeau.', 'Je leur donne un cadeau.', 'Je le donne un cadeau.'], 0, '“Lui” replaces singular “à + person”: je lui donne un cadeau.'),
          fill('g4f-grc-cp6', 'Le cinéma est plus grand [[1]] la salle de classe. (than)', [['que']], 'Use “plus … que” for comparisons.'),
        ],
      },
      booster: [
        mcq('g4f-grc-b1', 'What does “je vais manger” mean?', ['I am going to eat.', 'I ate.', 'I am eating.', 'I used to eat.'], 0, '“Aller” + infinitive is the near future: I am going to eat.'),
        fill('g4f-grc-b2', 'Je dois [[1]] (finir) mon travail. (infinitive)', [['finir']], 'After a modal verb, use the infinitive.'),
        mcq('g4f-grc-b3', 'Which word completes “Il est plus âgé ___ moi”?', ['que', 'de', 'à', 'plus'], 0, 'Comparatives use “que”: plus âgé que moi.'),
      ],
    },
  ],
});
