import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Wales Progression Step 4–5 and post-16 expansion (W6): PS4 physical education, French, Spanish and Welsh;
 * PS5 GCSE English and GCSE Sciences; post-16 A-Level Biology.
 */
export const expW6: TopicExpansion[] = [
  {
    courseId: 'wales-ps4-pe',
    topic: {
      id: 'ps4-pe-health',
      title: 'Physical literacy and wellbeing',
      strand: 'Physical health',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Develop movement skills, fitness and tactics, and explain how regular physical activity supports health and wellbeing.',
      objectives: [
        'Develop movement skills, fitness and tactics in a range of activities.',
        'Understand how physical activity supports health and wellbeing.',
      ],
      lessons: [
        {
          id: 'xl-ps4-pe-health',
          title: 'Physical literacy, fitness and wellbeing',
          subtitle: 'Movement skills, the FITT principle and healthy active lives',
          objective: 'Describe the parts of physical literacy, apply the FITT principle to a training plan, and explain how activity benefits health and wellbeing.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Physical literacy', meaning: 'The motivation, confidence, competence, knowledge and understanding to take part in physical activity for life.' },
            { term: 'Cardiovascular endurance', meaning: 'The ability of the heart and lungs to supply oxygen to the muscles during sustained exercise.' },
            { term: 'FITT', meaning: 'A way to plan exercise: Frequency, Intensity, Time and Type.' },
          ],
          flashcards: [
            fc('What does FITT stand for?', 'Frequency, Intensity, Time and Type.'),
            fc('Give one way physical activity supports wellbeing.', 'It improves mood, reduces stress, helps sleep and builds confidence.'),
          ],
          pages: [
            pg('ps4-pe-health-1', 'teach', 'Physical literacy and fitness', {
              tutorLine: 'Hi, I am Dash. Let us see what it takes to stay active, and how to plan exercise that works.',
              blocks: [
                p('**Physical literacy** is having the motivation, confidence, competence, knowledge and understanding to take part in physical activity for life. It is not only about being good at sport. It is about moving well, enjoying being active and keeping it up.'),
                table(['Component of fitness', 'What it means'], [
                  ['Cardiovascular endurance', 'The heart and lungs supply oxygen to the muscles over a long period'],
                  ['Muscular strength', 'The greatest force a muscle can produce in one effort'],
                  ['Muscular endurance', 'A muscle works many times without tiring'],
                  ['Flexibility', 'The range of movement at a joint'],
                  ['Speed', 'How quickly you can move your body over a distance'],
                ]),
                p('The **FITT principle** helps you plan exercise: **Frequency** (how often), **Intensity** (how hard), **Time** (how long) and **Type** (what activity).'),
                key('Regular physical activity strengthens the heart, lungs, bones and muscles. It also reduces the risk of heart disease and type 2 diabetes, and improves mood, sleep and concentration.', 'Why activity matters'),
                tip('Training must match your goal. A long-distance runner needs cardiovascular endurance, while a gymnast needs flexibility and strength.', 'Tip'),
              ],
            }),
            pg('ps4-pe-health-2', 'example', 'Planning activity with FITT', {
              blocks: [
                eg('Plan a week of exercise to improve cardiovascular endurance', ['Frequency: three sessions each week.', 'Intensity: moderate, so you can still talk while moving.', 'Time: 20 to 30 minutes of continuous activity each session.', 'Type: running, cycling or swimming.'], 'Three 20–30 minute runs or cycles a week at a moderate pace'),
                eg('Why does a team warm up before a match?', ['A warm-up raises body temperature and heart rate.', 'Muscles become more flexible and ready to move.', 'It rehearses the skills needed for the game.', 'This lowers the risk of injury and improves performance.'], 'To prepare the body and reduce the risk of injury'),
                tip('Use the FITT words when you explain a plan: each letter must be clear.', 'Exam tip'),
              ],
            }),
            pg('ps4-pe-health-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-pe-health-p1', 'What does the “I” in FITT stand for?', ['Individual', 'Intensity', 'Interval', 'Injury'], 1, 'FITT stands for Frequency, Intensity, Time and Type. The “I” is Intensity, which means how hard you exercise.'),
                tf('xq-ps4-pe-health-p2', 'Flexibility is the range of movement at a joint.', true, 'Flexibility describes how far a joint can move through its full range.'),
                fill('xq-ps4-pe-health-p3', 'FITT stands for Frequency, Intensity, Time and [[1]].', [['type']], 'The last letter of FITT is T for Type: the kind of activity you choose.'),
              ],
            }),
            pg('ps4-pe-health-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-pe-health-q1', 'Which benefit comes from regular physical activity?', ['Weaker bones', 'Better sleep and mood', 'Higher risk of heart disease', 'Slower reaction time'], 1, 'Regular activity improves sleep, mood and concentration, and strengthens the heart and bones.'),
                match('xq-ps4-pe-health-q2', 'Match each component of fitness to its meaning.', ['Cardiovascular endurance', 'Muscular strength', 'Speed'], ['Moving the body quickly over a distance', 'The heart and lungs supplying oxygen over a long time', 'The greatest force a muscle can make in one effort'], [1, 2, 0], 'Cardiovascular endurance uses the heart and lungs over time, strength is the force of one effort, and speed is how fast you move.'),
                order('xq-ps4-pe-health-q3', 'Put the parts of an exercise session in the correct order.', ['Cool-down', 'Main activity', 'Warm-up'], [2, 1, 0], 'A session starts with a warm-up, then the main activity, and ends with a cool-down.'),
              ],
              blocks: [key('Plan exercise with FITT and choose activities that build the fitness you need. Regular activity helps your body and your mind.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical literacy and wellbeing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-pe-health-c1', 'Which component of fitness is needed most by a long-distance cyclist?', ['Flexibility', 'Cardiovascular endurance', 'Muscular strength for one lift', 'Balance only'], 1, 'A long-distance cyclist needs the heart and lungs to supply oxygen for a long time, which is cardiovascular endurance.'),
          tf('xq-ps4-pe-health-c2', 'Physical literacy includes motivation and confidence as well as movement skills.', true, 'Physical literacy covers motivation, confidence, competence, knowledge and understanding.'),
          fill('xq-ps4-pe-health-c3', 'How often you exercise is the [[1]] part of FITT.', [['frequency', 'f']], 'Frequency is how often you exercise, for example three times a week.'),
          match('xq-ps4-pe-health-c4', 'Match each word to its meaning.', ['Warm-up', 'Cool-down', 'Muscular endurance'], ['A muscle working many times without tiring', 'Gentle activity to prepare the body', 'Gentle activity to return the body to rest'], [1, 2, 0], 'A warm-up prepares the body, a cool-down returns it to rest, and muscular endurance lets a muscle work repeatedly.'),
        ],
      },
      booster: [
        mcq('xq-ps4-pe-health-b1', 'How long should each FITT training session last?', ['Frequency', 'Time', 'Type', 'Tempo'], 1, 'Time is the length of each session, such as 20 to 30 minutes.'),
        tf('xq-ps4-pe-health-b2', 'Physical activity can improve mood and reduce stress.', true, 'Being active releases chemicals that lift mood and lower stress.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-french',
    topic: {
      id: 'ps4-french-basics',
      title: 'Talking about yourself and daily life',
      strand: 'Speaking and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk and write about yourself, family, school and free time in French, using the present tense and opinions with reasons.',
      objectives: [
        'Talk about yourself, family, school and free time in French.',
        'Use the present tense and give opinions with reasons.',
      ],
      lessons: [
        {
          id: 'xl-ps4-french-basics',
          title: 'French for everyday life',
          subtitle: 'Talking about yourself, family, school and free time',
          objective: 'Talk and write about yourself, family, school and free time in French, and give opinions with reasons using the present tense.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Je m’appelle…', meaning: 'My name is…' },
            { term: 'J’habite à…', meaning: 'I live in…' },
            { term: 'Parce que', meaning: 'Because. Use it to give a reason for an opinion.' },
          ],
          flashcards: [
            fc('How do you say “I live in Cardiff” in French?', 'J’habite à Cardiff.'),
            fc('How do you say “I like” in French?', 'J’aime.'),
          ],
          pages: [
            pg('ps4-french-basics-1', 'teach', 'Talking about yourself in French', {
              tutorLine: 'Bonjour! Je suis Mira. Let us build sentences you can use about yourself, your family, school and free time.',
              blocks: [
                p('To say who you are, use **Je m’appelle…**. To say your age, use **J’ai … ans** (I have … years). To say where you live, use **J’habite à…** for a town: *J’habite à Cardiff.*'),
                table(['Subject', 'Habiter (to live)', 'Aimer (to like)', 'Jouer (to play)'], [
                  ['je (j’)', 'habite', 'aime', 'joue'],
                  ['tu', 'habites', 'aimes', 'joues'],
                  ['il / elle / on', 'habite', 'aime', 'joue'],
                  ['nous', 'habitons', 'aimons', 'jouons'],
                  ['vous', 'habitez', 'aimez', 'jouez'],
                  ['ils / elles', 'habitent', 'aiment', 'jouent'],
                ]),
                ul([
                  '**Family:** mon père (my father), ma mère (my mother), mon frère (my brother), ma sœur (my sister).',
                  '**School:** le collège (secondary school), les maths (maths), le français (French), l’anglais (English).',
                  '**Free time:** je joue au football (I play football), je regarde la télé (I watch TV), j’écoute de la musique (I listen to music).',
                ]),
                key('Regular -er verbs drop -er and add e, es, e, ons, ez, ent to match the subject. Use **parce que** to give a reason: J’aime le sport parce que c’est amusant.', 'Remember'),
                tip('To make a sentence negative, put **ne … pas** around the verb. Before a vowel, ne becomes **n’**: Je n’aime pas les maths.', 'Common mistake'),
              ],
            }),
            pg('ps4-french-basics-2', 'example', 'Building accurate sentences', {
              blocks: [
                eg('Give an opinion with a reason', ['Start with the subject and verb: J’aime.', 'Add an infinitive: jouer au football.', 'Add a reason with parce que: parce que c’est amusant.', 'Full sentence: J’aime jouer au football parce que c’est amusant.'], 'J’aime jouer au football parce que c’est amusant.'),
                eg('Say what you do not like', ['Start positive: J’aime les maths.', 'Put ne … pas around the verb: Je ne aime pas les maths.', 'Before a vowel ne becomes n’ : Je n’aime pas les maths.'], 'Je n’aime pas les maths.'),
                tip('After j’aime, use an infinitive: j’aime jouer, j’aime regarder, j’aime écouter.', 'Quick tip'),
              ],
            }),
            pg('ps4-french-basics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-french-basics-p1', 'What does “J’ai treize ans” mean?', ['I have thirteen friends.', 'I am thirteen years old.', 'I live at thirteen.', 'I like thirteen.'], 1, 'J’ai … ans literally means “I have … years”, which is how you say your age in French.'),
                tf('xq-ps4-french-basics-p2', '“J’habite à Swansea” means “I live in Swansea”.', true, 'J’habite à… means I live in a town or city.'),
                fill('xq-ps4-french-basics-p3', 'Complete the sentence: “I like French” = “J’[[1]] le français.”', [['aime']], 'J’aime means I like. Aim- is the stem of the verb aimer.'),
              ],
            }),
            pg('ps4-french-basics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-french-basics-q1', 'Which sentence gives an opinion with a reason?', ['J’habite à Paris.', 'J’ai douze ans.', 'J’aime le sport parce que c’est amusant.', 'Je joue au football.'], 2, 'J’aime le sport parce que c’est amusant gives the opinion “I like sport” and the reason “because it is fun”.'),
                match('xq-ps4-french-basics-q2', 'Match each French phrase to its English meaning.', ['mon frère', 'le collège', 'j’écoute de la musique'], ['I listen to music', 'my brother', 'secondary school'], [1, 2, 0], 'Mon frère is my brother, le collège is secondary school, and j’écoute de la musique means I listen to music.'),
                fill('xq-ps4-french-basics-q3', 'Complete the sentence: “I play football” = “Je [[1]] au football.”', [['joue']], 'Jouer means to play. With je, drop -er and add -e: je joue.'),
              ],
              blocks: [key('Use the present tense of -er verbs and give opinions with an infinitive and parce que.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking about yourself and daily life',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-french-basics-c1', 'What does “ma sœur” mean?', ['my sister', 'my brother', 'my mother', 'my father'], 0, 'Ma sœur means my sister. Mon frère means my brother.'),
          tf('xq-ps4-french-basics-c2', '“J’aime” means “I like”.', true, 'The verb aimer means to like, and j’aime means I like.'),
          fill('xq-ps4-french-basics-c3', 'Complete the sentence: “I live in Cardiff” = “J’[[1]] à Cardiff.”', [['habite']], 'Habiter means to live. With je, drop -er and add -e: j’habite.'),
          match('xq-ps4-french-basics-c4', 'Match each French word to its English meaning.', ['ma mère', 'les maths', 'le français'], ['French (the subject)', 'my mother', 'maths'], [1, 2, 0], 'Ma mère is my mother, les maths is maths, and le français is French.'),
        ],
      },
      booster: [
        mcq('xq-ps4-french-basics-b1', 'Which French word means “because”?', ['et', 'mais', 'parce que', 'aussi'], 2, 'Parce que means because and introduces a reason.'),
        fill('xq-ps4-french-basics-b2', '“I love” = “J’[[1]]”.', [['adore']], 'Adorer means to love. J’adore means I love.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-spanish',
    topic: {
      id: 'ps4-spanish-basics',
      title: 'Talking about yourself and daily life',
      strand: 'Speaking and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk and write about yourself, family, school and free time in Spanish, using the present tense and opinions with reasons.',
      objectives: [
        'Talk about yourself, family, school and free time in Spanish.',
        'Use the present tense and give opinions with reasons.',
      ],
      lessons: [
        {
          id: 'xl-ps4-spanish-basics',
          title: 'Spanish for everyday life',
          subtitle: 'Talking about yourself, family, school and free time',
          objective: 'Talk and write about yourself, family, school and free time in Spanish, and give opinions with reasons using the present tense.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Me llamo…', meaning: 'My name is…' },
            { term: 'Vivo en…', meaning: 'I live in…' },
            { term: 'Porque', meaning: 'Because. Use it to give a reason for an opinion.' },
          ],
          flashcards: [
            fc('How do you say “I am twelve years old” in Spanish?', 'Tengo doce años.'),
            fc('How do you say “I live in Madrid” in Spanish?', 'Vivo en Madrid.'),
          ],
          pages: [
            pg('ps4-spanish-basics-1', 'teach', 'Talking about yourself in Spanish', {
              tutorLine: '¡Hola! Soy Mira. Let us build sentences about yourself, your family, school and free time in Spanish.',
              blocks: [
                p('To say your name, use **Me llamo…**. To say your age, use **Tengo … años** (I have … years). To say where you live, use **Vivo en…**: *Vivo en Madrid.* For your family, say *mi padre* (my father), *mi madre* (my mother), *mi hermano* (my brother) or *mi hermana* (my sister).'),
                table(['Subject', 'Vivir (to live)', 'Escuchar (to listen)'], [
                  ['yo', 'vivo', 'escucho'],
                  ['tú', 'vives', 'escuchas'],
                  ['él / ella', 'vive', 'escucha'],
                  ['nosotros / nosotras', 'vivimos', 'escuchamos'],
                  ['vosotros / vosotras', 'vivís', 'escucháis'],
                  ['ellos / ellas', 'viven', 'escuchan'],
                ]),
                ul([
                  '**School:** el instituto (secondary school), las matemáticas (maths), el inglés (English), el español (Spanish).',
                  '**Free time:** Me gusta jugar al fútbol (I like playing football), ver la tele (watching TV), escuchar música (listening to music).',
                  '**Opinions:** Me gusta el deporte porque es divertido. No me gusta el inglés porque es aburrido.',
                ]),
                key('Use **me gusta** + an infinitive to say what you like doing, and **no me gusta** to say what you do not like. Give a reason with **porque**.', 'Remember'),
                tip('Use **tener** for age, not ser. Say “Tengo doce años”, not “Soy doce años”.', 'Common mistake'),
              ],
            }),
            pg('ps4-spanish-basics-2', 'example', 'Building accurate sentences', {
              blocks: [
                eg('Talk about your free time with a reason', ['Start the opinion: Me gusta.', 'Add an infinitive: jugar al fútbol.', 'Give a reason with porque: porque es divertido.', 'Full sentence: Me gusta jugar al fútbol porque es divertido.'], 'Me gusta jugar al fútbol porque es divertido.'),
                eg('Say your age and where you live', ['Age with tener: Tengo doce años.', 'Home with vivir: Vivo en Cardiff.', 'Join them: Tengo doce años y vivo en Cardiff.'], 'Tengo doce años y vivo en Cardiff.'),
                tip('After me gusta, the next verb stays in the infinitive: me gusta leer, me gusta cantar, me gusta nadar.', 'Quick tip'),
              ],
            }),
            pg('ps4-spanish-basics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-spanish-basics-p1', 'What does “Tengo doce años” mean?', ['I have twelve friends.', 'I am twelve years old.', 'I live at twelve.', 'I like twelve.'], 1, 'Tengo … años literally means “I have … years”, which is how you say your age in Spanish.'),
                tf('xq-ps4-spanish-basics-p2', '“Me gusta el español” means “I like Spanish”.', true, 'Me gusta el español means I like Spanish.'),
                fill('xq-ps4-spanish-basics-p3', 'Complete the sentence: “I live in Madrid” = “[[1]] en Madrid.”', [['vivo']], 'Vivir means to live. With yo, drop -ir and add -o: vivo.'),
              ],
            }),
            pg('ps4-spanish-basics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-spanish-basics-q1', 'Which Spanish word means “because”?', ['pero', 'porque', 'también', 'mucho'], 1, 'Porque means because and introduces a reason: es divertido porque jugamos en equipo.'),
                match('xq-ps4-spanish-basics-q2', 'Match each Spanish phrase to its English meaning.', ['mi hermano', 'el instituto', 'ver la tele'], ['watching TV', 'my brother', 'secondary school'], [1, 2, 0], 'Mi hermano is my brother, el instituto is secondary school, and ver la tele means watching TV.'),
                fill('xq-ps4-spanish-basics-q3', 'Complete the sentence: “I like reading” = “Me [[1]] leer.”', [['gusta']], 'The phrase me gusta means I like, and leer means to read.'),
              ],
              blocks: [key('Use the present tense of verbs and give opinions with me gusta + infinitive, a reason with porque, and no me gusta for negatives.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking about yourself and daily life',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-spanish-basics-c1', 'What does “mi madre” mean?', ['my mother', 'my sister', 'my father', 'my friend'], 0, 'Mi madre means my mother. Mi padre means my father.'),
          tf('xq-ps4-spanish-basics-c2', '“No me gusta” means “I don’t like”.', true, 'Putting no before me gusta makes the opinion negative: no me gusta means I don’t like.'),
          fill('xq-ps4-spanish-basics-c3', 'Complete the sentence: “I am thirteen years old” = “Tengo trece [[1]].”', [['años', 'anos']], 'Tengo trece años means I am thirteen years old. Años means years.'),
          match('xq-ps4-spanish-basics-c4', 'Match each Spanish phrase to its English meaning.', ['escuchar música', 'el inglés', 'mi padre'], ['English (the subject)', 'my father', 'listening to music'], [2, 0, 1], 'Escuchar música is listening to music, el inglés is English, and mi padre is my father.'),
        ],
      },
      booster: [
        mcq('xq-ps4-spanish-basics-b1', 'Which sentence says where you live?', ['Tengo once años.', 'Me llamo Ana.', 'Vivo en Sevilla.', 'Me gusta el fútbol.'], 2, 'Vivo en Sevilla means I live in Seville.'),
        fill('xq-ps4-spanish-basics-b2', 'Complete: “My name is Ana” = “[[1]] llamo Ana.”', [['me']], 'Me llamo means my name is.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-welsh',
    topic: {
      id: 'ps4-welsh-basics',
      title: 'Communicating in Welsh',
      strand: 'Speaking and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Introduce yourself, talk about school and interests in Welsh, and read and write short passages about everyday life.',
      objectives: [
        'Talk about yourself, everyday life and interests in Welsh.',
        'Read simple Welsh texts and write short passages.',
      ],
      lessons: [
        {
          id: 'xl-ps4-welsh-basics',
          title: 'Everyday Welsh',
          subtitle: 'Greetings, introducing yourself and talking about interests',
          objective: 'Greet people, introduce yourself, say where you live, and talk about school and the things you like in Welsh.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Bore da', meaning: 'Good morning.' },
            { term: 'Diolch', meaning: 'Thank you.' },
            { term: 'Dw i’n hoffi…', meaning: 'I like…' },
          ],
          flashcards: [
            fc('How do you say “Thank you” in Welsh?', 'Diolch.'),
            fc('How do you say “I live in Cardiff” in Welsh?', 'Dw i’n byw yng Nghaerdydd.'),
          ],
          pages: [
            pg('ps4-welsh-basics-1', 'teach', 'Saying hello and talking about yourself', {
              tutorLine: 'Helo! Fi yw Mira. Let us build Welsh sentences you can use every day.',
              blocks: [
                p('Start with a greeting: **Bore da** (good morning), **Nos da** (good night), **Diolch** (thank you) and **Os gwelwch yn dda** (please). To ask a name, say **Beth yw dy enw?** and answer with **… ydw i**: *Siân ydw i.*'),
                table(['English place', 'Welsh after “yn” (in)'], [
                  ['Cardiff', 'yng Nghaerdydd'],
                  ['Bangor', 'ym Mangor'],
                  ['Swansea', 'yn Abertawe'],
                ]),
                ul([
                  '**Where you live:** Dw i’n byw yn Abertawe. (I live in Swansea.)',
                  '**School:** Dw i’n mynd i’r ysgol. (I go to school.) Dw i’n dysgu Cymraeg. (I am learning Welsh.)',
                  '**Interests:** Dw i’n hoffi darllen, nofio, canu, chwarae pêl-droed a gwylio’r teledu.',
                ]),
                key('**Dw i’n** + verb describes what you do: Dw i’n byw (I live), Dw i’n hoffi (I like). To make it negative, use **Dw i ddim yn**: Dw i ddim yn hoffi nofio.', 'Remember'),
                tip('Some place names change after **yn**: Caerdydd becomes yng Nghaerdydd and Bangor becomes ym Mangor. Learn the common forms as whole phrases.', 'Watch out'),
              ],
            }),
            pg('ps4-welsh-basics-2', 'example', 'Putting sentences together', {
              blocks: [
                eg('Introduce yourself in three sentences', ['Greet: Bore da.', 'Give your name: Siân ydw i.', 'Say where you live: Dw i’n byw yng Nghaerdydd.', 'Add a like: Dw i’n hoffi darllen.'], 'Bore da. Siân ydw i. Dw i’n byw yng Nghaerdydd. Dw i’n hoffi darllen.'),
                eg('Say what you do not like and give a reason', ['Start with a like: Dw i’n hoffi nofio.', 'Make it negative: Dw i ddim yn hoffi nofio.', 'Give a reason with achos (because): achos mae’n oer.'], 'Dw i ddim yn hoffi nofio achos mae’n oer.'),
                tip('In short writing, join two short sentences with **a** (and) or **achos** (because).', 'Quick tip'),
              ],
            }),
            pg('ps4-welsh-basics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-welsh-basics-p1', 'What does “Diolch” mean?', ['Hello', 'Thank you', 'Goodbye', 'Good morning'], 1, 'Diolch means thank you. Bore da means good morning.'),
                tf('xq-ps4-welsh-basics-p2', '“Dw i’n hoffi” means “I don’t like”.', false, 'Dw i’n hoffi means I like. Dw i ddim yn hoffi means I don’t like.'),
                fill('xq-ps4-welsh-basics-p3', 'Complete the greeting: “Good morning” = “[[1]] da”.', [['bore']], 'Bore da means good morning.'),
              ],
            }),
            pg('ps4-welsh-basics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-welsh-basics-q1', 'How do you answer “Sut wyt ti?” (How are you?)', ['Dw i’n iawn, diolch.', 'Bore da.', 'Nos da.', 'Os gwelwch yn dda.'], 0, 'Dw i’n iawn, diolch means I am fine, thank you, which answers the question Sut wyt ti?'),
                match('xq-ps4-welsh-basics-q2', 'Match each Welsh word to its English meaning.', ['ysgol', 'hoffi', 'dysgu'], ['to learn', 'school', 'to like'], [1, 2, 0], 'Ysgol is school, hoffi is to like, and dysgu is to learn.'),
                fill('xq-ps4-welsh-basics-q3', 'Complete the sentence: “I am learning Welsh” = “Dw i’n [[1]] Cymraeg.”', [['dysgu']], 'Dysgu means to learn. Dw i’n dysgu Cymraeg means I am learning Welsh.'),
              ],
              blocks: [key('Use bore da, diolch, … ydw i, Dw i’n byw yn… and Dw i’n hoffi… to greet, introduce yourself and talk about your interests.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Communicating in Welsh',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-welsh-basics-c1', 'What does “Dw i’n byw yng Nghaerdydd” mean?', ['I live in Cardiff.', 'I like Cardiff.', 'I am learning Welsh.', 'I go to school.'], 0, 'Dw i’n byw means I live, and yng Nghaerdydd means in Cardiff.'),
          tf('xq-ps4-welsh-basics-c2', '“Dw i ddim yn hoffi” means “I don’t like”.', true, 'Putting ddim yn after Dw i makes the sentence negative: I don’t like.'),
          fill('xq-ps4-welsh-basics-c3', 'Complete the phrase: “Thank you” = “[[1]]”.', [['diolch']], 'Diolch means thank you.'),
          match('xq-ps4-welsh-basics-c4', 'Match each Welsh verb to its English meaning.', ['darllen', 'nofio', 'canu'], ['singing', 'reading', 'swimming'], [1, 2, 0], 'Darllen is reading, nofio is swimming, and canu is singing.'),
        ],
      },
      booster: [
        mcq('xq-ps4-welsh-basics-b1', 'Which question means “How are you?”', ['Beth yw dy enw?', 'Sut wyt ti?', 'Bore da?', 'Pwy wyt ti?'], 1, 'Sut wyt ti? means How are you? Beth yw dy enw? means What is your name?'),
        fill('xq-ps4-welsh-basics-b2', 'Complete: “I like” = “Dw i’n [[1]]”.', [['hoffi']], 'Dw i’n hoffi means I like.'),
      ],
    },
  },
  {
    courseId: 'wales-ps5-english',
    topic: {
      id: 'wales-ps5-eng-reading',
      title: 'Reading and analysis',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse language, structure and form in fiction and non-fiction, quote precisely, and compare how writers create effects.',
      objectives: [
        'Analyse language, structure and form in literary and non-fiction texts.',
        'Compare texts and evaluate writers’ craft.',
      ],
      lessons: [
        {
          id: 'xl-wales-ps5-eng-reading',
          title: 'Analysing and comparing texts',
          subtitle: 'Language, structure, form and evaluation',
          objective: 'Identify language and structure techniques, explain their effects with precise evidence, and compare how two writers achieve their purposes.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Connotation', meaning: 'The feelings and ideas a word suggests beyond its dictionary meaning.' },
            { term: 'Structure', meaning: 'How a text is organised, such as its opening, paragraph order, shifts and ending.' },
            { term: 'Form', meaning: 'The shape and type of a text, such as a speech, a sonnet or an article.' },
          ],
          flashcards: [
            fc('What does “analyse” mean in English?', 'Break down how and why a writer creates effects, using evidence and explaining the impact on the reader.'),
            fc('What are the three layers of a text you compare?', 'Language (words), structure (organisation) and form (type of text).'),
          ],
          pages: [
            pg('wales-ps5-eng-reading-1', 'teach', 'How writers craft meaning', {
              tutorLine: 'I am Lex. Good readers notice how a text works, not just what it says. Let us look at the tools writers use.',
              blocks: [
                p('**Analysis** means explaining how a writer uses **language**, **structure** and **form** to create meaning and effect. Always link your point to the writer’s purpose and audience.'),
                table(['Technique', 'What it does'], [
                  ['Simile / metaphor', 'Compares two things, using like or as (simile) or saying one thing is another (metaphor)'],
                  ['Personification', 'Gives human qualities to something non-human'],
                  ['Alliteration / sibilance', 'Repeats sounds at the start of nearby words to create rhythm or mood'],
                  ['Rhetorical question', 'Asks a question for effect, not for an answer'],
                  ['Direct address', 'Speaks to the reader as “you” to involve them'],
                ]),
                p('**Structure** is how a text is built: a gripping opening, short paragraphs or sentences for tension, a turning point, a circular ending. **Form** is the type of text: an article, a speech, a letter, a poem, a play. The form shapes what the writer can do.'),
                key('Use the chain: Point → Evidence → Technique → Effect → Link. Choose a short, precise quotation and explain what it makes the reader think or feel.', 'Remember'),
                tip('Never just name a technique. “The writer uses a simile” earns little. Say what the comparison suggests and why it matters.', 'Common mistake'),
              ],
            }),
            pg('wales-ps5-eng-reading-2', 'example', 'Analysing and comparing', {
              blocks: [
                eg('Analyse “The wind clawed at the shutters.”', ['Point: the writer makes the weather feel threatening.', 'Evidence: “clawed at the shutters”.', 'Technique: personification. The wind is given claws like a wild animal.', 'Effect: it suggests the storm is violent and attacking the house, which builds tension for the reader.'], 'The personification of the wind as a clawing animal creates a sense of danger and tension.'),
                eg('Compare two opening sentences about a city', ['Text A: “Rain. Noise. Sirens.” Uses short sentences and a list to create a busy, urgent mood.', 'Text B: “The city stretched out beneath the grey sky, quiet and patient as a sleeping cat.” Uses a simile and a long, calm sentence.', 'Compare: both describe a city, but A feels chaotic and fast while B feels calm. The writers chose different structures and images for different effects.'], 'Text A creates urgency through short sentences; Text B creates calm through a simile and a long sentence.'),
                tip('When comparing, use connectives such as whereas, similarly, in contrast and both writers.', 'Quick tip'),
              ],
            }),
            pg('wales-ps5-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-wales-ps5-eng-reading-p1', 'Which technique gives human qualities to a non-human thing?', ['Simile', 'Personification', 'Alliteration', 'Onomatopoeia'], 1, 'Personification gives human qualities to something non-human, such as “the wind whispered”.'),
                tf('xq-wales-ps5-eng-reading-p2', 'A simile makes a comparison using “like” or “as”.', true, 'A simile compares two things using like or as, for example “as quiet as a mouse”.'),
                fill('xq-wales-ps5-eng-reading-p3', 'The feelings and ideas a word suggests beyond its dictionary meaning are its [[1]].', [['connotations', 'connotation']], 'Connotations are the feelings and ideas a word suggests. The dictionary meaning is its denotation.'),
              ],
            }),
            pg('wales-ps5-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-ps5-eng-reading-q1', 'Which sentence best analyses the effect of a short sentence in a tense scene?', ['It is short.', 'It creates tension because it makes the moment feel sudden and urgent.', 'The writer uses a full stop.', 'Short sentences are always used in stories.'], 1, 'A strong analysis explains the effect on the reader: the short sentence makes the moment feel sudden and urgent, which builds tension.'),
                match('xq-wales-ps5-eng-reading-q2', 'Match each technique to its meaning.', ['Rhetorical question', 'Alliteration', 'Semantic field'], ['A group of words connected by the same topic', 'A question asked for effect, not for an answer', 'Repeating the same sound at the start of nearby words'], [1, 2, 0], 'A rhetorical question is for effect, alliteration repeats sounds, and a semantic field is a group of words linked by topic.'),
                fill('xq-wales-ps5-eng-reading-q3', 'The way a text is organised, from opening to ending, is called its [[1]].', [['structure']], 'Structure is how a text is organised: its opening, paragraphs, turning points and ending.'),
              ],
              blocks: [key('Analyse with a short quotation, name the technique, explain the effect, and link to purpose. Compare language, structure and form using connectives.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and analysis',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-ps5-eng-reading-c1', 'What does “form” mean in English analysis?', ['The type or shape of text, such as a speech, an article or a sonnet', 'The number of words in a text', 'The author’s opinion', 'The font used in a book'], 0, 'Form is the type or shape of the text, such as an article, a letter, a speech or a poem.'),
          tf('xq-wales-ps5-eng-reading-c2', 'You should choose the longest possible quotation to earn marks.', false, 'Short, precise quotations are best because they let you zoom in on specific words and explain their effects.'),
          fill('xq-wales-ps5-eng-reading-c3', 'Comparing texts means exploring the similarities and [[1]] between them.', [['differences', 'difference']], 'Comparing means exploring both similarities and differences.'),
          match('xq-wales-ps5-eng-reading-c4', 'Match each technique to its example.', ['Metaphor', 'Simile', 'Personification'], ['The moon was a silver coin.', 'The moon peeked from behind a cloud.', 'The moon shone like a polished coin.'], [0, 2, 1], '“The moon was a silver coin” is a metaphor (it says one thing is another). “Like a polished coin” is a simile. “The moon peeked” is personification.'),
        ],
      },
      booster: [
        mcq('xq-wales-ps5-eng-reading-b1', 'Which of these is a non-fiction text?', ['Novel', 'Poem', 'Newspaper article', 'Play'], 2, 'A newspaper article gives facts and information about real events, so it is non-fiction.'),
        tf('xq-wales-ps5-eng-reading-b2', 'Direct address speaks to the reader as “you” to involve them.', true, 'Direct address uses “you” and “your” to speak straight to the reader.'),
      ],
    },
  },
  {
    courseId: 'wales-ps5-english',
    topic: {
      id: 'wales-ps5-eng-writing',
      title: 'Writing: purpose, audience and accuracy',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Shape transactional and creative writing for purpose and audience, organise paragraphs, and write with accurate spelling and punctuation.',
      objectives: ['Write creatively and transactionally with accuracy and effect.'],
      lessons: [
        {
          id: 'xl-wales-ps5-eng-writing',
          title: 'Writing with purpose and accuracy',
          subtitle: 'Purpose, audience, structure and technical accuracy',
          objective: 'Plan and write transactional and creative texts that suit the purpose and audience, with clear paragraphs and accurate punctuation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason a writer writes: to inform, persuade, argue, describe or entertain.' },
            { term: 'Audience', meaning: 'The person or group who will read the text.' },
            { term: 'Register', meaning: 'The style of language used, from formal to informal.' },
          ],
          flashcards: [
            fc('What does DAFOREST help you remember?', 'Persuasive devices: Direct address, Alliteration, Facts, Opinions, Rhetorical question, Emotive language, Statistics, Triples.'),
            fc('What is a topic sentence?', 'The sentence that states the main idea of a paragraph, usually at its start.'),
          ],
          pages: [
            pg('wales-ps5-eng-writing-1', 'teach', 'Purpose, audience and structure', {
              tutorLine: 'I am Lex. Good writing starts with two questions: why am I writing, and who will read it?',
              blocks: [
                p('Before you write, decide on your **purpose** and your **audience**. The purpose is what you want to achieve; the audience is who will read it. Both shape your language. A speech to classmates can be lively; a formal letter to a council must be polite and formal.'),
                table(['Purpose', 'What the writer does'], [
                  ['Inform', 'Gives clear facts and explanations'],
                  ['Persuade or argue', 'Puts forward a clear point of view with reasons and evidence'],
                  ['Describe', 'Creates a vivid picture using sensory detail'],
                  ['Narrate', 'Tells a story with characters, setting and tension'],
                ]),
                p('**Transactional writing** includes letters, articles, speeches, reports and reviews. **Creative writing** includes descriptions and stories. In both, each paragraph needs a **topic sentence**, supporting detail or evidence, and a link to the next point. Vary sentence length for effect.'),
                key('Persuasive writing often uses DAFOREST: Direct address, Alliteration, Facts, Opinions, Rhetorical questions, Emotive language, Statistics and Triples (rule of three).', 'Remember'),
                tip('Proofread for accuracy: check spelling, full stops and capital letters, commas, and apostrophes for possession (the dog’s bone) and contractions (don’t).', 'Accuracy check'),
              ],
            }),
            pg('wales-ps5-eng-writing-2', 'example', 'Improving and planning', {
              blocks: [
                eg('Improve the sentence “The dog was big.”', ['Choose a precise adjective: huge, enormous or shaggy.', 'Add detail with an expanded noun phrase: “the huge, muddy dog”.', 'Use a stronger verb: lumbered or bounded instead of walked.', 'Result: “The huge, muddy dog lumbered across the yard.”'], 'The huge, muddy dog lumbered across the yard.'),
                eg('Plan an article persuading readers to recycle more', ['Audience: families in the local area. Purpose: persuade.', 'Structure: headline, opening question, two or three paragraphs with a point, evidence and explanation, conclusion with a call to action.', 'Techniques: rhetorical question, statistics, rule of three and direct address.', 'Register: friendly but clear, mostly standard English.'], 'Headline → hook → reasons with evidence → call to action'),
                tip('Spend two minutes planning before you write. A clear plan saves time and makes your writing more organised.', 'Quick tip'),
              ],
            }),
            pg('wales-ps5-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-wales-ps5-eng-writing-p1', 'Which technique uses three ideas or phrases in a row?', ['Rhetorical question', 'Rule of three', 'Direct address', 'Statistics'], 1, 'The rule of three (a triple) groups three ideas for emphasis, such as “reduce, reuse, recycle”.'),
                tf('xq-wales-ps5-eng-writing-p2', 'A formal letter should avoid slang and contractions.', true, 'Formal letters use standard English, so slang and contractions like “don’t” should be avoided.'),
                fill('xq-wales-ps5-eng-writing-p3', 'Writing that tries to convince the reader is called [[1]] writing.', [['persuasive', 'argumentative', 'argument']], 'Persuasive writing aims to convince the reader of a point of view.'),
              ],
            }),
            pg('wales-ps5-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-ps5-eng-writing-q1', 'Which opening best suits an article written for teenagers?', ['Dear Sir or Madam, I write to express my concerns…', 'Ever wondered why school starts so early? Here is what the science says.', 'It was a dark and stormy night.', 'In conclusion, therefore, the evidence shows…'], 1, 'A rhetorical question and a direct, lively tone suit teenage readers and hook them into the topic.'),
                match('xq-wales-ps5-eng-writing-q2', 'Match each term to its meaning.', ['Purpose', 'Audience', 'Register'], ['The group of people who will read the text', 'The style of language used, from formal to informal', 'The reason the writer writes'], [2, 0, 1], 'Purpose is why you write, audience is who reads it, and register is the style of language.'),
                fill('xq-wales-ps5-eng-writing-q3', 'A [[1]] question is asked for effect, not to get an answer.', [['rhetorical']], 'A rhetorical question makes the reader think and is not meant to be answered.'),
              ],
              blocks: [key('Match language and structure to purpose and audience. Plan paragraphs around topic sentences, use DAFOREST for persuasion, and proofread for accuracy.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing: purpose, audience and accuracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-ps5-eng-writing-c1', 'Which is the best topic sentence for a paragraph about recycling?', ['It was nice.', 'Recycling is the easiest way to cut household waste.', 'Yesterday at 3 p.m.', 'For example, a plastic bottle.'], 1, 'A topic sentence states the main idea of the paragraph: recycling is the easiest way to cut household waste.'),
          tf('xq-wales-ps5-eng-writing-c2', 'Apostrophes are used to show possession and to mark contractions.', true, 'For example, “the dog’s bone” shows possession and “don’t” is a contraction of “do not”.'),
          fill('xq-wales-ps5-eng-writing-c3', 'A writer should always think about the [[1]] — the person or group who will read the text.', [['audience', 'reader', 'readers']], 'The audience is who will read the text, and it shapes the language and tone.'),
          match('xq-wales-ps5-eng-writing-c4', 'Match each purpose to its description.', ['Description', 'Argument', 'Instruction'], ['Tells the reader what to do', 'Gives a clear point of view with reasons', 'Uses sensory detail to create a picture'], [2, 0, 1], 'Description creates a picture, argument gives a point of view with reasons, and instruction tells the reader what to do.'),
        ],
      },
      booster: [
        mcq('xq-wales-ps5-eng-writing-b1', 'Which punctuation mark is used in a contraction such as “don’t”?', ['Comma', 'Apostrophe', 'Colon', 'Hyphen'], 1, 'An apostrophe marks the missing letter in a contraction: do not → don’t.'),
        tf('xq-wales-ps5-eng-writing-b2', 'Varying sentence length can make writing more engaging.', true, 'A mix of short and long sentences creates rhythm and keeps the reader interested.'),
      ],
    },
  },
  {
    courseId: 'wales-ps5-english',
    topic: {
      id: 'wales-ps5-eng-oracy',
      title: 'Oracy and spoken language',
      strand: 'Oracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Prepare and give a clear presentation, take part in discussions and role plays, and respond to others with evidence and respect.',
      objectives: ['Present, discuss and respond in spoken language tasks.'],
      lessons: [
        {
          id: 'xl-wales-ps5-eng-oracy',
          title: 'Speaking with confidence and purpose',
          subtitle: 'Presentations, discussions and responding',
          objective: 'Plan and deliver a short presentation, take part in a group discussion, and respond to questions and other speakers politely and clearly.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Oracy', meaning: 'The skills of speaking and listening: explaining, presenting, discussing and responding.' },
            { term: 'Signposting', meaning: 'Words and phrases that show your listener where your talk is going, such as “First… Next… Finally…”.' },
            { term: 'Standard English', meaning: 'The formal variety of English often expected in presentations and discussions.' },
          ],
          flashcards: [
            fc('Name two ways to hook an audience at the start of a talk.', 'A surprising fact or a rhetorical question.'),
            fc('Give a polite phrase for disagreeing in a discussion.', '“I see your point, but I think… because…”'),
          ],
          pages: [
            pg('wales-ps5-eng-oracy-1', 'teach', 'Speaking clearly and listening well', {
              tutorLine: 'I am Lex. Speaking well is not about being loud. It is about being clear, prepared and respectful.',
              blocks: [
                p('**Oracy** covers speaking and listening. In spoken language tasks you may give an **individual presentation**, take part in a **group discussion** or act in a **role play**. Each one needs a clear purpose and an awareness of your audience.'),
                table(['Task', 'What you should do'], [
                  ['Individual presentation', 'Plan an opening hook, two or three clear points with evidence, and a short conclusion'],
                  ['Group discussion', 'Listen, take turns, build on others’ points and support your views with reasons'],
                  ['Role play', 'Stay in character, respond naturally and keep the situation going'],
                  ['Responding to questions', 'Answer clearly, give a reason, and ask for the question again if you need to'],
                ]),
                ul(['**Signposting:** “First…”, “Another point is…”, “Finally…”.', '**Building on others:** “Building on what you said…”, “I agree because…”.', '**Polite disagreement:** “I see your point, but…”, “I’m not sure about that because…”.']),
                key('A strong talk has a clear structure: hook the audience, state your main points with reasons, signpost each step, and finish with a summary.', 'Remember'),
                tip('Speak at a steady pace, pause for effect and look at your audience. Vary your tone to keep them interested.', 'Delivery tip'),
              ],
            }),
            pg('wales-ps5-eng-oracy-2', 'example', 'Structuring a talk and a discussion', {
              blocks: [
                eg('Plan a one-minute talk on why reading matters', ['Hook: “When did a book last change your mind?”', 'Point 1: reading builds vocabulary, with an example from a book you know.', 'Point 2: reading builds empathy because you see life through other eyes.', 'Conclusion: “So pick up a book tonight — your mind will thank you.”'], 'Hook → two points with evidence → conclusion'),
                eg('Disagree politely in a discussion', ['Listen to the other speaker’s point.', 'Acknowledge it: “I see your point about cost.”', 'Give your view with a reason: “However, I think the plan is worth it because it saves money in the long run.”', 'Keep your tone calm and look at the speaker.'], '“I see your point about cost. However, I think the plan is worth it because it saves money in the long run.”'),
                tip('Rehearse out loud at home. Saying your talk aloud shows where you need to pause or add detail.', 'Practice tip'),
              ],
            }),
            pg('wales-ps5-eng-oracy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-wales-ps5-eng-oracy-p1', 'Which phrase shows you are building on someone else’s point?', ['That has nothing to do with it.', 'Building on what you said, I think…', 'Anyway, back to me.', 'I don’t care.'], 1, '“Building on what you said” shows you listened and are adding to the discussion.'),
                tf('xq-wales-ps5-eng-oracy-p2', 'In a group discussion, you should listen and respond to other speakers.', true, 'A discussion is a two-way exchange. Listening and responding shows respect and improves the quality of ideas.'),
                fill('xq-wales-ps5-eng-oracy-p3', 'Using phrases like “First… Next… Finally…” to guide your audience is called [[1]].', [['signposting', 'signpost']], 'Signposting shows the audience the structure of your talk.'),
              ],
            }),
            pg('wales-ps5-eng-oracy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-ps5-eng-oracy-q1', 'Which is the best way to prepare for a presentation?', ['Read your notes word for word in a flat voice.', 'Plan a clear structure and practise before the day.', 'Speak as fast as possible to finish early.', 'Avoid looking at the audience.'], 1, 'Planning a clear structure and practising helps you speak clearly, remember your points and keep your audience interested.'),
                match('xq-wales-ps5-eng-oracy-q2', 'Match each spoken task to what it involves.', ['Individual presentation', 'Group discussion', 'Role play'], ['Playing a character in a given situation', 'Speaking alone to the class on a topic', 'Sharing opinions and responding to others'], [1, 2, 0], 'A presentation is a solo talk, a discussion is a shared exchange of views, and a role play means acting as a character.'),
                fill('xq-wales-ps5-eng-oracy-q3', 'A talk should end with a short [[1]] that sums up its main points.', [['conclusion', 'summary']], 'A conclusion gives a short summary and a clear finish.'),
              ],
              blocks: [key('Plan a hook, clear points and a conclusion. In discussion, listen, take turns, build on others and disagree politely with reasons.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Oracy and spoken language',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-ps5-eng-oracy-c1', 'Which is the best way to answer a question you did not understand?', ['Ignore it.', 'Ask politely: “Could you repeat the question, please?”', 'Change the subject.', 'Make something up.'], 1, 'Asking politely for the question again is better than guessing or ignoring it.'),
          tf('xq-wales-ps5-eng-oracy-c2', 'Standard English is often expected in presentations and formal discussions.', true, 'Standard English is the formal variety used in many presentations and formal discussions.'),
          fill('xq-wales-ps5-eng-oracy-c3', 'In a discussion, speakers take [[1]] so everyone has a chance to speak.', [['turns']], 'Taking turns keeps the discussion fair and shows respect.'),
          match('xq-wales-ps5-eng-oracy-c4', 'Match each speaking term to its meaning.', ['Signposting', 'Eye contact', 'Rhetorical question'], ['A question used for effect in a speech', 'Phrases that show where your talk is going', 'Looking at the audience to keep them involved'], [2, 0, 1], 'Signposting guides the listener, eye contact involves the audience, and a rhetorical question is asked for effect.'),
        ],
      },
      booster: [
        mcq('xq-wales-ps5-eng-oracy-b1', 'Which phrase politely disagrees?', ['You are wrong.', 'I see it differently because…', 'No.', 'Whatever.'], 1, '“I see it differently because…” states a different view calmly and gives a reason.'),
        tf('xq-wales-ps5-eng-oracy-b2', 'Speaking too quickly makes a talk harder for the audience to follow.', true, 'A steady pace helps the audience take in your points.'),
      ],
    },
  },
  {
    courseId: 'wales-ps5-science',
    topic: {
      id: 'wales-ps5-sci-biology',
      title: 'Biology: cells, systems, genetics and ecosystems',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain cell structure, body systems, inheritance and ecosystems, and judge scientific evidence from practical work.',
      objectives: [
        'Explain cells, body systems, inheritance and ecosystems.',
        'Evaluate scientific evidence and practical methods.',
      ],
      lessons: [
        {
          id: 'xl-wales-ps5-sci-biology',
          title: 'Cells, systems, genetics and ecosystems',
          subtitle: 'From cell structure to inheritance and food chains',
          objective: 'Describe cell structures, explain how body systems work, use a Punnett square for inheritance, and explain energy flow and interdependence in ecosystems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Eukaryotic', meaning: 'A cell with a membrane-bound nucleus, such as a plant, animal or fungal cell.' },
            { term: 'Allele', meaning: 'A different version of the same gene.' },
            { term: 'Interdependence', meaning: 'When organisms in an ecosystem depend on each other for food, shelter or nutrients.' },
          ],
          flashcards: [
            fc('Give two structures found in plant cells but not in animal cells.', 'Chloroplasts and a cell wall (and a large permanent vacuole).'),
            fc('What is the genotype of a person with two recessive alleles for a disorder?', 'ff (two lower-case recessive alleles).'),
          ],
          pages: [
            pg('wales-ps5-sci-biology-1', 'teach', 'Cells, systems and genes', {
              tutorLine: 'I am Ivy. Let us start inside a cell, then zoom out to whole body systems, family inheritance and the ecosystems around us.',
              blocks: [
                p('**Eukaryotic cells** (plant, animal and fungal cells) have a nucleus, cytoplasm, a cell membrane, mitochondria and ribosomes. **Plant cells** also have a cell wall, chloroplasts and a large permanent vacuole. **Prokaryotic cells**, such as bacteria, are much smaller and have no nucleus: their DNA is a loop in the cytoplasm. Some have a flagellum for movement.'),
                table(['Body system', 'Main job', 'Key parts'], [
                  ['Circulatory', 'Transport oxygen and nutrients round the body', 'Heart, arteries, veins, capillaries, blood'],
                  ['Digestive', 'Break down food and absorb nutrients', 'Mouth, stomach, small intestine, villi'],
                  ['Respiratory', 'Exchange oxygen and carbon dioxide', 'Trachea, lungs, alveoli'],
                ]),
                p('**Genetics**: DNA is stored in the nucleus and carries the instructions for the organism. A **gene** is a short section of DNA that codes for a protein. Different versions of a gene are **alleles**. A **dominant** allele shows even with one copy; a **recessive** allele only shows when two copies are present. Body cells divide by **mitosis** for growth and repair; **meiosis** makes gametes (sperm and egg) with half the chromosomes. A Punnett square shows the possible combinations in offspring.'),
                p('**Ecosystems**: A food chain starts with a **producer**, such as grass or a tree, which makes its own food by photosynthesis. Consumers eat other organisms. Energy is lost at each stage through respiration, heat and waste, so most food chains have only four or five levels. **Decomposers** break down dead material and return minerals to the soil. Species depend on each other, and human activities such as deforestation and pollution reduce biodiversity; conservation protects habitats and species.'),
                tip('A recessive disorder such as cystic fibrosis only appears in a person with two recessive alleles (ff). A carrier (Ff) has one recessive allele but no symptoms. Take care: mixing up ff with Ff is the most common Punnett square mistake.', 'Watch out'),
              ],
            }),
            pg('wales-ps5-sci-biology-2', 'example', 'Inheritance and practical work', {
              blocks: [
                eg('Two carrier parents (Ff × Ff) have a child. What is the chance that the child has the recessive disorder?', ['Each parent can pass on F or f.', 'The Punnett square gives FF, Ff, Ff and ff.', 'Only ff shows the disorder, because f is recessive.', 'One square out of four is ff, so the chance is 25%.'], '25% (1 in 4)'),
                eg('A student investigates how light intensity affects the rate of photosynthesis in pondweed.', ['Measure the rate by counting oxygen bubbles per minute.', 'Independent variable: light intensity (lamp distance). Dependent variable: bubbles per minute.', 'Control variables: temperature, carbon dioxide concentration and time.', 'Repeat each distance three times and calculate the mean to make the evidence more reliable.'], 'Repeat readings and control other variables to obtain reliable, valid evidence'),
                tip('When explaining energy loss in food chains, name the processes: respiration, heat loss and waste material.', 'Quick tip'),
              ],
            }),
            pg('wales-ps5-sci-biology-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-wales-ps5-sci-biology-p1', 'Which structure is found in plant cells but not in animal cells?', ['Cell membrane', 'Mitochondrion', 'Chloroplast', 'Nucleus'], 2, 'Chloroplasts are found in plant cells for photosynthesis. Animal cells have no chloroplasts and no cell wall.'),
                tf('xq-wales-ps5-sci-biology-p2', 'Bacteria are prokaryotic cells, so they have no nucleus.', true, 'Prokaryotic cells such as bacteria keep their DNA as a loop in the cytoplasm and have no nucleus.'),
                fill('xq-wales-ps5-sci-biology-p3', 'A section of DNA that codes for a protein is called a [[1]].', [['gene']], 'A gene is a short section of DNA that codes for a protein, which controls a characteristic.'),
              ],
            }),
            pg('wales-ps5-sci-biology-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-ps5-sci-biology-q1', 'Which combination of alleles shows a recessive disorder?', ['FF', 'Ff', 'ff', 'Ff or FF'], 2, 'A recessive disorder only shows when both alleles are recessive: ff. Carriers (Ff) do not show the disorder.'),
                match('xq-wales-ps5-sci-biology-q2', 'Match each body system to its job.', ['Circulatory system', 'Digestive system', 'Respiratory system'], ['Gas exchange in the lungs', 'Transport of oxygen and nutrients round the body', 'Breaking down and absorbing food'], [1, 2, 0], 'The circulatory system transports substances, the digestive system breaks down and absorbs food, and the respiratory system exchanges gases.'),
                order('xq-wales-ps5-sci-biology-q3', 'Put the organisms in the order of a food chain, starting with the producer.', ['Fox', 'Grass', 'Rabbit'], [1, 2, 0], 'Grass is the producer, the rabbit eats the grass, and the fox eats the rabbit: grass → rabbit → fox.'),
              ],
              blocks: [key('Cells build systems, genes pass on characteristics, and food chains show how energy moves from producers to consumers. Recessive alleles need two copies to show.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Biology: cells, systems, genetics and ecosystems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-ps5-sci-biology-c1', 'Where in a cell is most of the DNA stored?', ['Cytoplasm', 'Cell membrane', 'Nucleus', 'Ribosome'], 2, 'Most of the DNA is stored in the nucleus of a eukaryotic cell.'),
          tf('xq-wales-ps5-sci-biology-c2', 'In a food chain, energy originally comes from the Sun.', true, 'Producers use energy from sunlight in photosynthesis, and this energy passes along the food chain.'),
          fill('xq-wales-ps5-sci-biology-c3', 'Organisms that break down dead material and return nutrients to the soil are called [[1]].', [['decomposers']], 'Decomposers such as bacteria and fungi break down dead organisms and waste, returning minerals to the soil.'),
          match('xq-wales-ps5-sci-biology-c4', 'Match each term to its meaning.', ['Mitosis', 'Meiosis', 'Allele'], ['A different version of the same gene', 'Cell division that makes gametes with half the chromosomes', 'Cell division for growth and repair'], [2, 0, 1], 'Mitosis makes identical body cells for growth and repair, meiosis makes gametes, and an allele is a version of a gene.'),
        ],
      },
      booster: [
        mcq('xq-wales-ps5-sci-biology-b1', 'Which of these is a producer?', ['Grass', 'Rabbit', 'Fox', 'Mushroom'], 0, 'Grass makes its own food by photosynthesis, so it is a producer.'),
        tf('xq-wales-ps5-sci-biology-b2', 'A carrier of a recessive disorder (Ff) shows the symptoms of the disorder.', false, 'A carrier has one recessive allele and one dominant allele, so they do not show the symptoms.'),
      ],
    },
  },
  {
    courseId: 'wales-ps5-science',
    topic: {
      id: 'wales-ps5-sci-chemistry',
      title: 'Chemistry: matter, reactions and Earth',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain atomic structure, bonding and the periodic table, describe reactions and evaluate how Earth’s resources are used.',
      objectives: ['Explain atomic structure, bonding, reactions and the Earth’s resources.'],
      lessons: [
        {
          id: 'xl-wales-ps5-sci-chemistry',
          title: 'Atoms, bonding and reactions',
          subtitle: 'Atomic structure, the periodic table, bonding and Earth’s resources',
          objective: 'Describe atomic structure, explain ionic, covalent and metallic bonding, use the periodic table, and evaluate the use of Earth’s resources.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Atomic number', meaning: 'The number of protons in an atom. It identifies the element.' },
            { term: 'Isotope', meaning: 'Atoms of the same element with the same number of protons but different numbers of neutrons.' },
            { term: 'Ionic bond', meaning: 'The electrostatic attraction between oppositely charged ions formed when electrons are transferred.' },
          ],
          flashcards: [
            fc('What is the electron configuration of a chlorine atom (17 electrons)?', '2, 8, 7.'),
            fc('Why do ionic compounds conduct electricity when molten?', 'Their ions are free to move and carry charge.'),
          ],
          pages: [
            pg('wales-ps5-sci-chemistry-1', 'teach', 'Atomic structure and bonding', {
              tutorLine: 'I am Ivy. Let us zoom into atoms, see how they bond together, and then look at how we use the Earth’s resources.',
              blocks: [
                p('**Atoms** have a central nucleus of **protons** (charge +1) and **neutrons** (no charge), surrounded by **electrons** (charge −1) in shells. The **atomic number** is the number of protons. The **mass number** is protons plus neutrons. **Isotopes** have the same protons but different neutrons. Electrons fill shells in the order 2, 8, 8: sodium (11 electrons) is 2, 8, 1.'),
                table(['Group', 'Name', 'Properties'], [
                  ['Group 1', 'Alkali metals', 'Soft, low density, very reactive; react with water to make an alkali and hydrogen'],
                  ['Group 7', 'Halogens', 'Reactive non-metals; reactivity decreases down the group; form salts with metals'],
                  ['Group 0', 'Noble gases', 'Unreactive because they have a full outer shell of electrons'],
                ]),
                p('**Ionic bonding**: metal atoms lose electrons and non-metal atoms gain them, forming oppositely charged ions held in a giant lattice. Ionic compounds have high melting points and conduct electricity when molten or dissolved, because the ions are free to move. **Covalent bonding**: non-metal atoms share pairs of electrons. Small molecules have weak intermolecular forces and low melting points; giant covalent structures such as diamond have very high melting points. **Metallic bonding**: positive ions in a sea of delocalised electrons, which explains why metals conduct.'),
                p('**Reactions and Earth’s resources**: In **neutralisation**, an acid reacts with a base to form a salt and water. **Electrolysis** uses electricity to break down compounds. **Exothermic** reactions release energy to the surroundings; **endothermic** reactions absorb it. Many resources, such as metal ores and crude oil, are **finite** and will run out. Recycling, using renewable energy and carrying out a **life cycle assessment** reduce environmental impact.'),
                tip('Metals lose electrons to form positive ions; non-metals gain electrons to form negative ions. Getting the ion charge the wrong way round is a common mistake.', 'Watch out'),
              ],
            }),
            pg('wales-ps5-sci-chemistry-2', 'example', 'Working it out', {
              blocks: [
                eg('A chlorine atom has 17 electrons. Give its electronic structure and its group in the periodic table.', ['Fill the shells in order: 2, then 8, then the rest.', '17 − 2 − 8 = 7 electrons in the outer shell.', '7 outer electrons means the atom is in Group 7.', 'Electronic structure: 2, 8, 7; Group 7.'], '2, 8, 7; Group 7'),
                eg('Explain why sodium chloride conducts electricity when molten but not when solid.', ['In a solid, the ions are held in fixed positions in a lattice, so they cannot move.', 'When molten, the lattice breaks down and the ions are free to move.', 'Moving ions carry electrical charge, so the molten compound conducts.'], 'Molten sodium chloride has mobile ions; solid sodium chloride has a fixed lattice.'),
                tip('Balance equations by counting atoms of each element on both sides: 2H₂ + O₂ → 2H₂O has 4 H and 2 O on each side.', 'Quick tip'),
              ],
            }),
            pg('wales-ps5-sci-chemistry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-wales-ps5-sci-chemistry-p1', 'What is the atomic number of an atom with 11 protons and 12 neutrons?', ['11', '12', '23', '1'], 0, 'The atomic number is the number of protons, which is 11. The number 23 is the mass number.'),
                tf('xq-wales-ps5-sci-chemistry-p2', 'Noble gases are very reactive because they have a full outer shell of electrons.', false, 'A full outer shell makes noble gases unreactive, not reactive.'),
                fill('xq-wales-ps5-sci-chemistry-p3', 'Atoms of the same element with different numbers of neutrons are called [[1]].', [['isotopes', 'isotope']], 'Isotopes have the same number of protons but different numbers of neutrons.'),
              ],
            }),
            pg('wales-ps5-sci-chemistry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-ps5-sci-chemistry-q1', 'Which type of bonding involves sharing a pair of electrons?', ['Ionic', 'Covalent', 'Metallic', 'Magnetic'], 1, 'Covalent bonds form when non-metal atoms share pairs of electrons.'),
                match('xq-wales-ps5-sci-chemistry-q2', 'Match each group to its description.', ['Group 1', 'Group 7', 'Group 0'], ['Unreactive noble gases', 'Alkali metals that react vigorously with water', 'Halogens that form salts with metals'], [1, 2, 0], 'Group 1 is the alkali metals, Group 7 is the halogens, and Group 0 is the noble gases.'),
                multi('xq-wales-ps5-sci-chemistry-q3', 'Which two statements about exothermic reactions are correct?', ['They release energy to the surroundings.', 'The temperature of the surroundings falls.', 'Combustion is an example.', 'They absorb energy from the surroundings.'], [0, 2], 'Exothermic reactions release energy, so the surroundings get warmer; combustion is an exothermic reaction.'),
              ],
              blocks: [key('Atomic number is the number of protons. Ionic bonds transfer electrons and conduct when molten; covalent bonds share electrons. Exothermic reactions release energy.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Chemistry: matter, reactions and Earth',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-ps5-sci-chemistry-c1', 'Which particles are found in the nucleus of an atom?', ['Electrons only', 'Protons and neutrons', 'Protons and electrons', 'Neutrons and electrons'], 1, 'The nucleus contains protons and neutrons. Electrons orbit in shells outside the nucleus.'),
          tf('xq-wales-ps5-sci-chemistry-c2', 'Ionic compounds conduct electricity when melted or dissolved.', true, 'When melted or dissolved, the ions are free to move and carry charge, so the compound conducts.'),
          fill('xq-wales-ps5-sci-chemistry-c3', 'A metal atom that loses electrons forms a [[1]] ion.', [['positive', 'cation']], 'Metals lose electrons, so they form positively charged ions.'),
          match('xq-wales-ps5-sci-chemistry-c4', 'Match each term to its meaning.', ['Electrolysis', 'Neutralisation', 'Life cycle assessment'], ['Judging a product’s environmental impact from raw materials to disposal', 'Breaking down a compound using electricity', 'The reaction of an acid with a base to make a salt and water'], [1, 2, 0], 'Electrolysis breaks down compounds with electricity, neutralisation makes a salt and water, and a life cycle assessment judges environmental impact.'),
        ],
      },
      booster: [
        mcq('xq-wales-ps5-sci-chemistry-b1', 'Which gas is a greenhouse gas released by burning fossil fuels?', ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'], 1, 'Carbon dioxide is released when fossil fuels burn and contributes to climate change.'),
        tf('xq-wales-ps5-sci-chemistry-b2', 'Halogens are the elements in Group 7.', true, 'Group 7 elements are called halogens, and they are reactive non-metals.'),
      ],
    },
  },
  {
    courseId: 'wales-ps5-science',
    topic: {
      id: 'wales-ps5-sci-physics',
      title: 'Physics: energy, forces, waves and electricity',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Apply energy stores and transfers, forces and motion, waves, electric circuits and the physics of space.',
      objectives: ['Apply energy, forces, waves, electricity and space physics.'],
      lessons: [
        {
          id: 'xl-wales-ps5-sci-physics',
          title: 'Energy, forces, waves, electricity and space',
          subtitle: 'Calculations and explanations across GCSE physics',
          objective: 'Calculate efficiency, use V = IR and P = VI, describe forces and motion, use the wave equation, and explain the life cycle of stars.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Energy store', meaning: 'A way of keeping energy, such as kinetic, gravitational, chemical, thermal or elastic.' },
            { term: 'Resultant force', meaning: 'The single force that has the same effect as all the forces acting on an object combined.' },
            { term: 'Frequency', meaning: 'The number of waves passing a point each second, measured in hertz (Hz).' },
          ],
          flashcards: [
            fc('Give the equation for efficiency.', 'Efficiency = useful output energy ÷ total input energy (× 100 for a percentage).'),
            fc('List the electromagnetic waves in order of increasing frequency.', 'Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.'),
          ],
          pages: [
            pg('wales-ps5-sci-physics-1', 'teach', 'Energy, forces and circuits', {
              tutorLine: 'I am Ivy. Let us apply the key equations of physics and see how they explain the world, from circuits to stars.',
              blocks: [
                p('**Energy** is never created or destroyed, only transferred between stores: kinetic, gravitational, chemical, thermal, elastic and nuclear. It is transferred by heating, waves, electricity or forces. **Efficiency** = useful output energy ÷ total input energy. **Power** = energy transferred ÷ time, measured in watts (W).'),
                table(['Quantity', 'Unit', 'Equation'], [
                  ['Current (I)', 'ampere (A)', 'Charge Q = I t'],
                  ['Potential difference (V)', 'volt (V)', 'V = I R'],
                  ['Resistance (R)', 'ohm (Ω)', 'R = V ÷ I'],
                  ['Power (P)', 'watt (W)', 'P = V I'],
                ]),
                p('**Forces and motion**: Forces are pushes or pulls, measured in newtons (N). A resultant force changes an object’s motion (F = ma). If the forces are balanced, a moving object keeps moving at constant velocity. Weight W = mg, where g ≈ 9.8 N/kg. Falling objects reach **terminal velocity** when air resistance equals weight. **Stopping distance** = thinking distance + braking distance; drink, drugs, tiredness and distractions increase thinking distance, while ice or worn tyres increase braking distance.'),
                p('**Waves**: In transverse waves (light, water waves) vibrations are perpendicular to the wave direction; in longitudinal waves (sound) they are parallel. Wave equation: v = fλ. The electromagnetic spectrum runs radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays; as frequency rises, wavelength decreases and the energy of each photon increases. Each has uses and dangers, such as X-rays for imaging but damaging cells in large doses. **Space**: Gravity keeps planets in orbit around the Sun. Stars form from nebulae; a main-sequence star such as the Sun later becomes a red giant and then a white dwarf, while a much larger star becomes a red supergiant, then a supernova, leaving a neutron star or black hole. **Red shift** of distant galaxies shows that the Universe is expanding, evidence for the Big Bang.'),
                tip('Never write “energy is used up”. Energy is transferred to the surroundings, often by heating. For efficiency, always divide the useful output by the total input.', 'Common mistake'),
              ],
            }),
            pg('wales-ps5-sci-physics-2', 'example', 'Using the equations', {
              blocks: [
                eg('A motor is supplied with 500 J of energy and transfers 150 J usefully. Calculate its efficiency.', ['Write the equation: efficiency = useful output ÷ total input.', 'Substitute: 150 J ÷ 500 J.', 'Calculate: 0.3.', 'As a percentage: 0.3 × 100 = 30%.'], '30%'),
                eg('A 12 Ω resistor carries a current of 0.5 A. Find the potential difference across it.', ['Choose the equation: V = I R.', 'Substitute: V = 0.5 A × 12 Ω.', 'Calculate: V = 6 V.'], '6 V'),
                tip('Convert units before calculating and always write the unit in your answer.', 'Quick tip'),
              ],
            }),
            pg('wales-ps5-sci-physics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-wales-ps5-sci-physics-p1', 'Which of these waves is longitudinal?', ['Light', 'Sound', 'Radio', 'X-rays'], 1, 'Sound waves are longitudinal: the vibrations are parallel to the direction of travel. Light, radio and X-rays are transverse.'),
                tf('xq-wales-ps5-sci-physics-p2', 'In a series circuit, the current is the same at every point.', true, 'A series circuit has only one path, so the current is the same at each point.'),
                num('xq-wales-ps5-sci-physics-p3', 'A bulb has a potential difference of 6 V across it and a current of 2 A. What is its power in watts?', 12, 'Use P = V I = 6 V × 2 A = 12 W.', { unit: 'W', hint: 'Use the equation P = V I.' }),
              ],
            }),
            pg('wales-ps5-sci-physics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-ps5-sci-physics-q1', 'What is the unit of frequency?', ['Hertz (Hz)', 'Newton (N)', 'Watt (W)', 'Joule (J)'], 0, 'Frequency is measured in hertz (Hz): one hertz is one wave per second.'),
                order('xq-wales-ps5-sci-physics-q2', 'Put these electromagnetic waves in order of increasing frequency, lowest first.', ['Visible light', 'Radio waves', 'Gamma rays', 'Infrared'], [1, 3, 0, 2], 'The order from lowest frequency is radio waves, infrared, visible light, gamma rays.'),
                fill('xq-wales-ps5-sci-physics-q3', 'The force that slows a moving object through the air is called [[1]].', [['air resistance', 'drag']], 'Air resistance (drag) acts against motion through the air. When it equals an object’s weight, terminal velocity is reached.'),
              ],
              blocks: [key('Use efficiency = useful output ÷ total input, V = IR and P = VI. Waves follow v = fλ, and red shift shows the Universe is expanding.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physics: energy, forces, waves and electricity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-ps5-sci-physics-c1', 'Which quantity is a vector, with both size and direction?', ['Speed', 'Mass', 'Velocity', 'Energy'], 2, 'Velocity has size and direction. Speed has size only, and mass and energy are scalars.'),
          num('xq-wales-ps5-sci-physics-c2', 'A machine takes in 400 J of energy and transfers 100 J usefully. What is its efficiency as a percentage?', 25, 'Efficiency = 100 J ÷ 400 J = 0.25, which is 25%.', { tolerance: 0.5, unit: '%' }),
          tf('xq-wales-ps5-sci-physics-c3', 'Red shift shows that distant galaxies are moving away from us.', true, 'The light from distant galaxies is shifted towards the red end of the spectrum, which shows they are moving away as the Universe expands.'),
          match('xq-wales-ps5-sci-physics-c4', 'Match each energy store to an example.', ['Kinetic store', 'Gravitational store', 'Chemical store'], ['A battery or food', 'Anything raised above the ground', 'Anything that is moving'], [2, 0, 1], 'Moving objects have energy in the kinetic store, raised objects in the gravitational store, and food or batteries in the chemical store.'),
        ],
      },
      booster: [
        mcq('xq-wales-ps5-sci-physics-b1', 'Which force keeps the planets in orbit around the Sun?', ['Friction', 'Gravity', 'Air resistance', 'Magnetism'], 1, 'Gravity provides the force that keeps planets in orbit around the Sun.'),
        fill('xq-wales-ps5-sci-physics-b2', 'The wave equation is speed = frequency × [[1]].', [['wavelength']], 'For any wave: v = fλ, speed equals frequency times wavelength.'),
      ],
    },
  },
  {
    courseId: 'wales-post16-biology',
    topic: {
      id: 'wales-p16-bio',
      title: 'Cells, genetics, ecosystems and practical skills',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'A-Level biology: biological molecules, transport across membranes, gene expression and evolution, energy flow in ecosystems and investigative skills.',
      objectives: [
        'Explain biological molecules, cells, genetics, evolution and ecosystems.',
        'Apply practical and investigative skills.',
      ],
      lessons: [
        {
          id: 'xl-wales-p16-bio',
          title: 'Molecules, cells, evolution and ecosystems',
          subtitle: 'Core A-Level ideas and investigative skills',
          objective: 'Describe biological molecules and membrane transport, explain gene expression and natural selection, analyse energy flow in ecosystems, and apply magnification and sampling calculations.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Condensation reaction', meaning: 'A reaction that joins two molecules together and releases water, as when amino acids form a peptide bond.' },
            { term: 'Magnification', meaning: 'How many times larger an image is than the real object: image size ÷ actual size.' },
            { term: 'ATP', meaning: 'Adenosine triphosphate, the universal energy currency of cells, made by respiration.' },
          ],
          flashcards: [
            fc('What is the magnification equation?', 'Magnification = image size ÷ actual size.'),
            fc('Name three ways substances cross a cell membrane.', 'Diffusion (including facilitated diffusion), osmosis and active transport.'),
          ],
          pages: [
            pg('wales-p16-bio-1', 'teach', 'Biological molecules and transport', {
              tutorLine: 'I am Ivy. At A-Level we link molecules to cells, cells to genes, and genes to whole ecosystems. Let us start with the chemistry of life.',
              blocks: [
                p('**Biological molecules**: **Carbohydrates** are built from monosaccharides. Two monosaccharides join by a **condensation reaction** to form a disaccharide, releasing water; many monosaccharides form polysaccharides such as starch, glycogen and cellulose. **Proteins** are chains of amino acids joined by peptide bonds. **Lipids** consist of glycerol and fatty acids. **Nucleic acids** (DNA and RNA) are chains of nucleotides. **Hydrolysis** uses water to break these large molecules back into smaller ones.'),
                table(['Transport method', 'Energy needed?', 'Description'], [
                  ['Diffusion', 'No', 'Particles move down a concentration gradient through the membrane'],
                  ['Facilitated diffusion', 'No', 'Down a gradient through channel or carrier proteins'],
                  ['Osmosis', 'No', 'Water moves across a partially permeable membrane to a more concentrated solution'],
                  ['Active transport', 'Yes (ATP)', 'Particles move against a concentration gradient using carrier proteins'],
                ]),
                p('**Genetics and evolution**: DNA replication is **semi-conservative**: each new DNA molecule keeps one original strand. In **transcription** a copy of the gene is made as mRNA; in **translation** the mRNA codons are read at the ribosome and amino acids are joined into a polypeptide. **Mutations** produce new alleles and are the source of variation. In **natural selection**, individuals with alleles suited to the environment survive and reproduce more, so those alleles become more common over generations.'),
                p('**Ecosystems and practical skills**: Energy enters ecosystems through producers and passes along food chains. Only about 10% moves to the next trophic level; the rest is lost in respiration, heat and waste. Populations can be estimated by **mark-release-recapture**: population = (number marked × total in second sample) ÷ marked recaptured, assuming the sample is representative and mixing is random. In microscopy, **magnification = image size ÷ actual size**; convert both to the same unit (1 mm = 1000 µm).'),
                key('Diffusion and osmosis are passive (no ATP). Active transport moves substances against a gradient and needs ATP from respiration. A good investigation identifies independent, dependent and control variables and evaluates reliability.', 'Remember'),
              ],
            }),
            pg('wales-p16-bio-2', 'example', 'Calculations in biology', {
              blocks: [
                eg('A cell appears 40 mm wide on a micrograph. Its actual width is 0.05 mm. Calculate the magnification.', ['Write the equation: magnification = image size ÷ actual size.', 'Both values are already in mm, so no conversion is needed.', 'Magnification = 40 mm ÷ 0.05 mm.', 'Calculate: 800.'], '×800'),
                eg('In a mark-release-recapture study, 40 fish are caught and marked. Later, 50 fish are caught, of which 8 are marked. Estimate the population size.', ['Use the equation: population = (marked first time × total in second sample) ÷ marked recaptured.', 'Substitute: (40 × 50) ÷ 8.', 'Calculate: 2000 ÷ 8 = 250.'], '250 fish'),
                tip('In the mark-release-recapture estimate, the assumptions matter: the marked animals must mix evenly with the population, the marks must not affect survival, and the population must stay the same between samples.', 'Evaluation tip'),
              ],
            }),
            pg('wales-p16-bio-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-wales-p16-bio-p1', 'Which polysaccharide is the main storage carbohydrate in animals?', ['Starch', 'Glycogen', 'Cellulose', 'Chitin'], 1, 'Glycogen is the storage carbohydrate in animals. Starch is stored in plants, and cellulose is a structural carbohydrate.'),
                tf('xq-wales-p16-bio-p2', 'Active transport moves substances against a concentration gradient and requires ATP.', true, 'Active transport uses carrier proteins and energy from ATP to move substances against their concentration gradient.'),
                fill('xq-wales-p16-bio-p3', 'Monosaccharides join together by [[1]] reactions, which release water.', [['condensation']], 'A condensation reaction joins two molecules and releases a molecule of water.'),
              ],
            }),
            pg('wales-p16-bio-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-p16-bio-q1', 'Which term describes the movement of water from a dilute to a concentrated solution across a partially permeable membrane?', ['Diffusion of ions', 'Osmosis', 'Active transport', 'Endocytosis'], 1, 'Osmosis is the movement of water across a partially permeable membrane from a dilute to a more concentrated solution.'),
                match('xq-wales-p16-bio-q2', 'Match each process to its description.', ['Transcription', 'Translation', 'Semi-conservative replication'], ['Building a polypeptide at the ribosome from mRNA codons', 'Making mRNA from a DNA template', 'Each new DNA molecule keeps one original strand'], [1, 2, 0], 'Transcription makes mRNA from DNA, translation builds a polypeptide at the ribosome, and semi-conservative replication keeps one original strand in each new DNA molecule.'),
                num('xq-wales-p16-bio-q3', 'A bacterium is 2 µm long and appears 10,000 µm long on a micrograph. What is the magnification?', 5000, 'Magnification = image size ÷ actual size = 10,000 µm ÷ 2 µm = 5000.', { tolerance: 0.5, unit: '×', hint: 'Divide the image size by the actual size.' }),
              ],
              blocks: [key('Link structure to function: condensation builds molecules, active transport needs ATP, transcription and translation make proteins, and magnification = image size ÷ actual size.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cells, genetics, ecosystems and practical skills',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-p16-bio-c1', 'Which bond joins amino acids together in a protein?', ['Peptide', 'Glycosidic', 'Ester', 'Ionic'], 0, 'Amino acids are joined by peptide bonds in a condensation reaction.'),
          tf('xq-wales-p16-bio-c2', 'About 10% of the energy at one trophic level is transferred to the next.', true, 'Roughly 10% of energy is passed on; most is lost through respiration, heat and waste.'),
          fill('xq-wales-p16-bio-c3', 'The universal energy currency produced by respiration in cells is [[1]].', [['atp']], 'ATP (adenosine triphosphate) is the energy currency of the cell, produced by respiration.'),
          match('xq-wales-p16-bio-c4', 'Match each transport method to its description.', ['Diffusion', 'Osmosis', 'Active transport'], ['Movement of water across a partially permeable membrane', 'Movement of particles against a concentration gradient using ATP', 'Passive movement of particles down a concentration gradient'], [2, 0, 1], 'Diffusion moves particles down a gradient passively, osmosis moves water across a partially permeable membrane, and active transport moves substances against a gradient using ATP.'),
        ],
      },
      booster: [
        mcq('xq-wales-p16-bio-b1', 'Which statement about natural selection is correct?', ['Individuals change their genes to suit the environment.', 'Those with advantageous alleles are more likely to survive and reproduce.', 'All mutations are harmful.', 'Evolution happens within one lifetime.'], 1, 'Natural selection favours individuals whose alleles give them an advantage, so they survive and reproduce more, passing those alleles on.'),
        tf('xq-wales-p16-bio-b2', 'Hydrolysis reactions break down larger molecules using water.', true, 'Hydrolysis uses water to break bonds, such as breaking a disaccharide into monosaccharides.'),
      ],
    },
  },
];
