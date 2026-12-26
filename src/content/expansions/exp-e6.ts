import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** England KS3: French, Spanish, Music, Drama, Physical Education and Design & Technology. */
export const expE6: TopicExpansion[] = [
  {
    courseId: 'eng-ks3-french',
    topic: {
      id: 'ks3-french-id',
      title: 'Talking about yourself',
      strand: 'Speaking and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Introduce yourself in French, give your age and talk about family, friends and hobbies using the present tense.',
      objectives: ['Introduce yourself, talk about family, friends and hobbies.', 'Use the present tense of common regular and irregular verbs.'],
      lessons: [
        {
          id: 'xl-ks3-french-id',
          title: 'Bonjour! Introducing yourself in French',
          subtitle: 'Name, age, family and hobbies',
          objective: 'Introduce yourself in French, give your age and talk about family and hobbies using the present tense.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: "Je m'appelle…", meaning: 'My name is…' },
            { term: "J'ai … ans", meaning: 'I am … years old (literally "I have … years").' },
            { term: "J'aime…", meaning: 'I like…' },
          ],
          flashcards: [
            fc('How do you say "My name is Léa" in French?', "Je m'appelle Léa."),
            fc('How do you say "I am twelve years old"?', "J'ai douze ans."),
          ],
          pages: [
            pg('ks3-french-id-1', 'teach', 'Saying who you are', {
              tutorLine: "Bonjour! Je m'appelle Mira. Let us learn to introduce yourself in French.",
              blocks: [
                p("To say your name, use **Je m'appelle…** — 'My name is…'. To give your age, use **J'ai … ans**. In French you say 'I have twelve years', not 'I am twelve years'."),
                table(['English', 'French'], [['My name is Sam', "Je m'appelle Sam"], ['I am twelve years old', "J'ai douze ans"], ['I live in Leeds', "J'habite à Leeds"]]),
                ul(["**J'aime** + infinitive: J'aime jouer au football (I like playing football).", "**Je n'aime pas** + infinitive: I don't like…", "**J'aime** and **je déteste** (I like and I hate) show strong feelings."]),
                key("Use **je suis** for 'I am' and **j'ai** for 'I have'. Age uses **avoir** (to have).", 'Remember'),
                tip("Learn phrases in chunks, such as **J'ai onze ans**, rather than word by word. It helps you speak faster.", 'Tip'),
              ],
            }),
            pg('ks3-french-id-2', 'example', 'Saying your name, age and hobbies', {
              blocks: [
                eg('Say your name and age', ["Start with **Je m'appelle…**", "Add your name: Je m'appelle Tom.", "For age, use **J'ai … ans**: J'ai onze ans.", "Put them together: Je m'appelle Tom et j'ai onze ans."], "Je m'appelle Tom et j'ai onze ans."),
                eg('Talk about a hobby', ["Choose a verb: **jouer** (to play) or **regarder** (to watch).", "After **J'aime**, use the infinitive: J'aime jouer.", "Add the sport or activity: J'aime jouer au tennis.", "Give a reason: parce que c'est amusant (because it is fun)."], "J'aime jouer au tennis parce que c'est amusant."),
                tip("**Parce que** means 'because'. Add it to make longer, better sentences.", 'Tip'),
              ],
            }),
            pg('ks3-french-id-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-french-id-p1', 'Which French sentence means "My name is Emma"?', ["Je m'appelle Emma.", "J'ai Emma.", 'Je suis Emma ans.', "Tu t'appelles Emma."], 0, "**Je m'appelle Emma** means 'My name is Emma'. The other options use the wrong verb or person."),
                fill('xq-ks3-french-id-p2', "Complete with the correct form of avoir: J'[[1]] treize ans. (I am thirteen years old.)", [['ai']], "Age uses **avoir**: J'ai treize ans, literally 'I have thirteen years'."),
                tf('xq-ks3-french-id-p3', "To say your age in French, you use the verb être (to be).", false, "French uses **avoir** (to have) for age: J'ai douze ans = 'I have twelve years'."),
              ],
            }),
            pg('ks3-french-id-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-french-id-q1', 'Which phrase means "I like reading"?', ["Je n'aime pas lire.", "J'aime lire.", "J'aime jouer.", "J'ai lire."], 1, "**J'aime** means 'I like' and **lire** means 'to read', so **J'aime lire** means 'I like reading'."),
                match('xq-ks3-french-id-q2', 'Match each French phrase to its English meaning.', ["J'aime jouer au football.", "Je n'aime pas regarder la télévision.", "Je m'appelle Léa."], ['My name is Léa.', 'I like playing football.', "I don't like watching television."], [1, 2, 0], "J'aime jouer au football = I like playing football. Je n'aime pas regarder la télévision = I don't like watching television. Je m'appelle Léa = My name is Léa."),
                fill('xq-ks3-french-id-q3', "Complete: Je [[1]] pas le sport. (I don't like sport.)", [["n'aime", 'n’aime']], "To make a negative, put **ne … pas** around the verb: Je n'aime pas le sport."),
              ],
              blocks: [key("Use **Je m'appelle…** for your name, **J'ai … ans** for your age and **J'aime + infinitive** for what you like.", 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking about yourself',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-french-id-c1', 'How do you say "I am fourteen years old"?', ["J'ai quatorze ans.", 'Je suis quatorze.', "J'ai quarante ans.", "Je m'appelle quatorze."], 0, "**Quatorze** is 14 and age uses **avoir**: J'ai quatorze ans. **Quarante** means 40."),
          tf('xq-ks3-french-id-c2', "**J'aime danser** means \"I like dancing\".", true, "**J'aime** = I like, **danser** = to dance, so J'aime danser = I like dancing."),
          fill('xq-ks3-french-id-c3', "Complete: Je m'appelle Luc et j'[[1]] douze ans. (My name is Luc and I am twelve.)", [['ai']], "Age uses **avoir** with **je**: j'ai douze ans."),
          order('xq-ks3-french-id-c4', 'Put the words in order to make the sentence "I like playing tennis because it is fun."', ['parce que', "J'aime", 'jouer au tennis', "c'est amusant"], [1, 2, 0, 3], "J'aime jouer au tennis parce que c'est amusant = I like playing tennis because it is fun."),
        ],
      },
      booster: [
        mcq('xq-ks3-french-id-b1', 'Which word completes "J\'aime ___ la télévision" (I like watching television)?', ['regarder', 'jouer', 'habite', 'appelle'], 0, "After **J'aime** use an infinitive. **Regarder** means 'to watch', so J'aime regarder la télévision."),
        fill('xq-ks3-french-id-b2', "Complete: Je [[1]] pas le football. (I don't like football.)", [["n'aime", 'n’aime']], "Je n'aime pas = I don't like. **Ne** becomes **n'** before a vowel."),
      ],
    },
  },
  {
    courseId: 'eng-ks3-french',
    topic: {
      id: 'ks3-french-daily',
      title: 'School and daily life',
      strand: 'Speaking and reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk about school subjects, food, free time and where you live in French, and give opinions with reasons.',
      objectives: ['Talk about school subjects, food, free time and where you live.', 'Give opinions with reasons.'],
      lessons: [
        {
          id: 'xl-ks3-french-daily',
          title: 'Mon collège et ma journée',
          subtitle: 'School, food, free time and where you live',
          objective: 'Talk about school subjects, food, free time and where you live, and give opinions with reasons.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Le collège', meaning: 'Secondary school (in France, collège is roughly ages 11–15).' },
            { term: "J'aime… parce que…", meaning: 'I like… because…' },
            { term: 'Le petit déjeuner', meaning: 'Breakfast.' },
          ],
          flashcards: [
            fc('What does "le petit déjeuner" mean?', 'Breakfast.'),
            fc('How do you say "I live in Paris"?', "J'habite à Paris."),
          ],
          pages: [
            pg('ks3-french-daily-1', 'teach', 'School, food and opinions', {
              tutorLine: 'Bonjour! Today we will talk about school, food and where you live.',
              blocks: [
                p("School subjects in French: **les mathématiques** (maths), **l'anglais** (English), **le français** (French), **l'histoire** (history), **la géographie** (geography), **la musique** (music), **les sciences** (science)."),
                table(['French', 'English'], [['les maths', 'maths'], ['le français', 'French'], ["l'anglais", 'English'], ["l'EPS (éducation physique et sportive)", 'PE']]),
                p("Give opinions with reasons: **J'aime les maths parce que c'est facile** (I like maths because it's easy). **Je déteste l'histoire parce que c'est difficile** (I hate history because it's difficult). Other reason words: **intéressant** (interesting), **ennuyeux** (boring)."),
                ul(["Where you live: **J'habite à Londres** (I live in London), **en France**, **au Pays de Galles** (in Wales).", 'Food: **le petit déjeuner** (breakfast), **le déjeuner** (lunch), **le dîner** (dinner).', "Free time: **Je joue au football**, **Je regarde la télé**, **J'écoute de la musique**."]),
                key('**Parce que** = because. Give a reason after every opinion to make a good sentence.', 'Remember'),
              ],
            }),
            pg('ks3-french-daily-2', 'example', 'Opinions, reasons and where you live', {
              blocks: [
                eg('Say where you live', ["Start with **J'habite…**", "Add a town: J'habite à Cardiff.", "Say it in French: **J'habite à Cardiff.**"], "J'habite à Cardiff."),
                eg('Give an opinion with a reason', ['Choose the subject: **le français**.', "Give your opinion: **J'aime le français.**", "Add a reason: **parce que c'est intéressant.**", "Full sentence: J'aime le français parce que c'est intéressant."], "J'aime le français parce que c'est intéressant."),
                tip("**C'est** means \"it is\". Use **c'est amusant** (it is fun) or **c'est difficile** (it is difficult) as reasons.", 'Tip'),
              ],
            }),
            pg('ks3-french-daily-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-french-daily-p1', 'What does "le petit déjeuner" mean?', ['Lunch', 'Breakfast', 'Dinner', 'Snack'], 1, "**Le petit déjeuner** is breakfast. Lunch is **le déjeuner** and dinner is **le dîner**."),
                fill('xq-ks3-french-daily-p2', "Complete: J'habite [[1]] Paris. (I live in Paris.)", [['à', 'a']], "To say 'in a city', use **à**: J'habite à Paris."),
                tf('xq-ks3-french-daily-p3', "**Je déteste l'histoire** means \"I hate history\".", true, "**Je déteste** = I hate and **l'histoire** = history, so the sentence means 'I hate history'."),
              ],
            }),
            pg('ks3-french-daily-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-french-daily-q1', 'Which sentence gives an opinion with a reason?', ["J'aime le sport.", "J'aime le sport parce que c'est amusant.", "J'habite à Paris.", 'Je regarde la télévision.'], 1, "The second sentence gives an opinion (**J'aime le sport**) and a reason (**parce que c'est amusant**)."),
                match('xq-ks3-french-daily-q2', 'Match each French word to its English meaning.', ["l'anglais", 'le déjeuner', 'les maths'], ['lunch', 'English', 'maths'], [1, 0, 2], "**L'anglais** = English, **le déjeuner** = lunch and **les maths** = maths."),
                fill('xq-ks3-french-daily-q3', 'Complete: Je joue [[1]] football. (I play football.)', [['au']], "With sports we say **jouer à**; **à + le** becomes **au**: Je joue au football."),
              ],
              blocks: [key("Name subjects and meals, say where you live with **J'habite à…**, and give opinions with **parce que** plus a reason.", 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: School and daily life',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-french-daily-c1', 'Which word means "because"?', ['mais', 'parce que', 'et', 'où'], 1, "**Parce que** means 'because'. **Mais** = but, **et** = and, **où** = where."),
          tf('xq-ks3-french-daily-c2', "**J'écoute de la musique** means \"I listen to music\".", true, "**J'écoute** = I listen to and **de la musique** = music."),
          fill('xq-ks3-french-daily-c3', "Complete: J'aime le français [[1]] c'est intéressant. (I like French because it is interesting.)", [['parce que']], "Use **parce que** (because) to give a reason for an opinion."),
          order('xq-ks3-french-daily-c4', 'Put the words in order to make the sentence "I like English because it is interesting."', ['parce que', "J'aime", "l'anglais", "c'est intéressant"], [1, 2, 0, 3], "J'aime l'anglais parce que c'est intéressant = I like English because it is interesting."),
        ],
      },
      booster: [
        mcq('xq-ks3-french-daily-b1', 'What does "le dîner" mean?', ['Breakfast', 'Lunch', 'Dinner', 'Dessert'], 2, "**Le dîner** is dinner. Breakfast is **le petit déjeuner** and lunch is **le déjeuner**."),
        fill('xq-ks3-french-daily-b2', "Complete: J'[[1]] à Londres. (I live in London.)", [['habite']], "**J'habite à…** means 'I live in…'."),
      ],
    },
  },
  {
    courseId: 'eng-ks3-french',
    topic: {
      id: 'ks3-french-grammar',
      title: 'Grammar foundations',
      strand: 'Grammar',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the French present tense, negatives, adjective agreement and question forms to build accurate sentences.',
      objectives: ['Use the present tense, negatives, adjectives and question forms.'],
      lessons: [
        {
          id: 'xl-ks3-french-grammar',
          title: 'French grammar foundations',
          subtitle: 'Present tense, negatives, adjectives and questions',
          objective: 'Use the present tense of regular -er verbs and common irregular verbs, form negatives and questions, and make adjectives agree.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Infinitive', meaning: "The basic form of a verb, for example parler (to speak)." },
            { term: 'Negation', meaning: "Words that say something is not true, for example ne … pas." },
            { term: 'Adjective agreement', meaning: 'Adjectives change their ending to match the gender and number of the noun.' },
          ],
          flashcards: [
            fc("What is the French for \"I don't like\"?", "Je n'aime pas."),
            fc('Give two ways to ask a question in French.', 'Keep the word order and add a question mark, or start with Est-ce que.'),
          ],
          pages: [
            pg('ks3-french-grammar-1', 'teach', 'How French sentences work', {
              tutorLine: "Let's look at how French sentences work. It is a puzzle with clear rules.",
              blocks: [
                p('**Present tense of -er verbs**: take off **-er** from the infinitive and add the ending. **Parler** (to speak): je parle, tu parles, il/elle/on parle, nous parlons, vous parlez, ils/elles parlent.'),
                table(['Pronoun', 'Ending', 'Parler'], [['je', '-e', 'je parle'], ['tu', '-es', 'tu parles'], ['il / elle', '-e', 'il parle'], ['nous', '-ons', 'nous parlons'], ['vous', '-ez', 'vous parlez'], ['ils / elles', '-ent', 'ils parlent']]),
                p("**Irregular verbs** to learn by heart: **être** (to be): je suis, tu es, il est, nous sommes, vous êtes, ils sont. **Avoir** (to have): j'ai, tu as, il a, nous avons, vous avez, ils ont. **Aller** (to go): je vais, tu vas, il va, nous allons, vous allez, ils vont."),
                p("**Negatives**: put **ne … pas** around the verb. J'aime → Je **n'**aime **pas**. Je parle → Je ne parle pas."),
                p('**Adjectives** must agree with the noun. **Grand** (tall) → grand (masculine singular), grande (feminine singular), grands (masculine plural), grandes (feminine plural). Most adjectives go after the noun: un garçon grand.'),
                key('Questions: keep the word order and add a question mark, or add **est-ce que** at the start: **Est-ce que tu parles français?**', 'Remember'),
              ],
            }),
            pg('ks3-french-grammar-2', 'example', 'Negatives and questions', {
              blocks: [
                eg('Make it negative', ['Start with **Je regarde la télé** (I watch TV).', 'Put **ne** before the verb and **pas** after it.', 'Je ne regarde pas la télé.'], 'Je ne regarde pas la télé.'),
                eg('Make it a question', ['Start with **Tu aimes le sport** (You like sport).', 'Add **Est-ce que** at the start and a question mark at the end.', 'Est-ce que tu aimes le sport?'], 'Est-ce que tu aimes le sport?'),
                tip("If a verb starts with a vowel or a silent h, **ne** changes to **n'**: Je n'aime pas, Il n'habite pas.", 'Tip'),
              ],
            }),
            pg('ks3-french-grammar-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-french-grammar-p1', 'Which is the correct present tense form? "Nous ___ français." (parler)', ['parlons', 'parlez', 'parlent', 'parle'], 0, 'With **nous**, regular -er verbs end in **-ons**: nous parlons.'),
                fill('xq-ks3-french-grammar-p2', "Complete in the negative: Je [[1]] pas le café. (I don't like coffee.)", [["n'aime", 'n’aime']], "Je n'aime pas = I don't like. **Ne** becomes **n'** before a vowel."),
                tf('xq-ks3-french-grammar-p3', 'Adjectives in French do not change for feminine nouns.', false, 'Adjectives agree with the noun: **grand** becomes **grande** with a feminine noun.'),
              ],
            }),
            pg('ks3-french-grammar-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-french-grammar-q1', "Choose the correct form: \"Elles ___ à l'école.\" (être)", ['sont', 'êtes', 'est', 'sommes'], 0, '**Elles** takes **sont**: Elles sont à l\'école.'),
                match('xq-ks3-french-grammar-q2', 'Match each pronoun to the correct form of avoir.', ["j'", 'tu', 'ils'], ['ont', 'ai', 'as'], [1, 2, 0], "J'ai, tu as, ils ont: these are the present tense forms of **avoir**."),
                fill('xq-ks3-french-grammar-q3', 'Add the missing phrase to make a question: [[1]] tu aimes les maths? (Do you like maths?)', [['est-ce que', 'est ce que']], 'Add **est-ce que** at the start and a question mark at the end to make a question.'),
              ],
              blocks: [key('Learn the endings of the present tense, put **ne … pas** around the verb for negatives, match adjectives to the noun, and use **est-ce que** for questions.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Grammar foundations',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-french-grammar-c1', 'Which sentence is in the negative?', ["J'aime le chocolat.", "Je n'aime pas le chocolat.", "J'aime beaucoup le chocolat.", 'Tu aimes le chocolat?'], 1, "**Ne … pas** around the verb makes the sentence negative: Je n'aime pas le chocolat."),
          tf('xq-ks3-french-grammar-c2', '**Je vais** is the present tense form of **aller** for **je**.', true, '**Aller** is irregular: je vais, tu vas, il va, nous allons, vous allez, ils vont.'),
          fill('xq-ks3-french-grammar-c3', 'Complete with the present tense of être: Nous [[1]] en classe. (We are in class.)', [['sommes']], '**Nous sommes** is the present tense of être with nous.'),
          order('xq-ks3-french-grammar-c4', 'Put the words in order to make the question "Do you like sport?"', ['tu', 'Est-ce que', 'le sport', 'aimes'], [1, 0, 3, 2], 'Est-ce que tu aimes le sport? = Do you like sport?'),
        ],
      },
      booster: [
        mcq('xq-ks3-french-grammar-b1', 'Which is the correct negative form of "Je parle"?', ['Je pas parle', 'Je ne parle pas', 'Ne je parle pas', 'Je parle ne pas'], 1, 'The negative wraps around the verb: **ne** before, **pas** after.'),
        fill('xq-ks3-french-grammar-b2', 'Complete the present tense of aller: Il [[1]] au collège.', [['va']], '**Aller** with il is **va**: Il va au collège.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-spanish',
    topic: {
      id: 'ks3-spanish-id',
      title: 'Talking about yourself',
      strand: 'Speaking and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Introduce yourself in Spanish, give your age and talk about family, friends and hobbies using the present tense.',
      objectives: ['Introduce yourself, talk about family, friends and hobbies.', 'Use the present tense of common regular and irregular verbs.'],
      lessons: [
        {
          id: 'xl-ks3-spanish-id',
          title: '¡Hola! Introducing yourself in Spanish',
          subtitle: 'Name, age, family and hobbies',
          objective: 'Introduce yourself in Spanish, give your age and talk about family and hobbies using the present tense.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Me llamo…', meaning: 'My name is…' },
            { term: 'Tengo … años', meaning: 'I am … years old (literally "I have … years").' },
            { term: 'Me gusta…', meaning: 'I like…' },
          ],
          flashcards: [
            fc('How do you say "My name is Ana" in Spanish?', 'Me llamo Ana.'),
            fc('How do you say "I am twelve years old"?', 'Tengo doce años.'),
          ],
          pages: [
            pg('ks3-spanish-id-1', 'teach', 'Saying who you are', {
              tutorLine: '¡Hola! Me llamo Mira. Let us learn to introduce yourself in Spanish.',
              blocks: [
                p("To say your name, use **Me llamo…** — 'My name is…'. To give your age, use **Tengo … años** — 'I have … years'. Spanish, like French, uses the verb for 'to have' for age."),
                table(['English', 'Spanish'], [['My name is Sam', 'Me llamo Sam'], ['I am twelve years old', 'Tengo doce años'], ['I live in Leeds', 'Vivo en Leeds']]),
                ul(['**Me gusta** + singular noun or infinitive: Me gusta el fútbol (I like football); Me gusta bailar (I like dancing).', '**Me gustan** + plural noun: Me gustan los videojuegos (I like video games).', "**No me gusta** + infinitive: No me gusta cantar (I don't like singing)."]),
                key("Use **tengo** for age and **soy** for 'I am' in other descriptions: Soy estudiante (I am a student).", 'Remember'),
                tip('**Me gusta** literally means "it pleases me". That is why the thing you like is the subject of the sentence.', 'Tip'),
              ],
            }),
            pg('ks3-spanish-id-2', 'example', 'Saying your name, age and likes', {
              blocks: [
                eg('Say your name and age', ['Start with **Me llamo…**', 'Add your name: Me llamo Lucía.', 'For age use **Tengo … años**: Tengo trece años.', 'Together: Me llamo Lucía y tengo trece años.'], 'Me llamo Lucía y tengo trece años.'),
                eg('Say what you like', ['Start with **Me gusta** for one thing or an activity: Me gusta leer.', 'Add a reason: porque es interesante (because it is interesting).', 'Full sentence: Me gusta leer porque es interesante.'], 'Me gusta leer porque es interesante.'),
                tip('**Porque** means "because". Add it to give a reason for your opinion.', 'Tip'),
              ],
            }),
            pg('ks3-spanish-id-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-spanish-id-p1', 'Which Spanish sentence means "My name is Emma"?', ['Me llamo Emma.', 'Tengo Emma.', 'Soy Emma años.', 'Te llamas Emma.'], 0, '**Me llamo Emma** means "My name is Emma". The other options use the wrong verb or person.'),
                fill('xq-ks3-spanish-id-p2', 'Complete: [[1]] quince años. (I am fifteen years old.)', [['tengo']], 'Age uses **tener** with yo: **tengo** quince años.'),
                tf('xq-ks3-spanish-id-p3', 'To say your age in Spanish, you use the verb tener (to have).', true, 'Spanish says **Tengo doce años**, literally "I have twelve years".'),
              ],
            }),
            pg('ks3-spanish-id-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-spanish-id-q1', 'Which phrase means "I like reading"?', ['No me gusta leer.', 'Me gusta leer.', 'Me gustan leer.', 'Tengo leer.'], 1, '**Me gusta** means "I like" and **leer** means "to read", so **Me gusta leer** means "I like reading".'),
                match('xq-ks3-spanish-id-q2', 'Match each Spanish phrase to its English meaning.', ['Me gusta jugar al fútbol.', 'No me gusta ver la televisión.', 'Me llamo Ana.'], ['My name is Ana.', 'I like playing football.', "I don't like watching television."], [1, 2, 0], 'Me gusta jugar al fútbol = I like playing football. No me gusta ver la televisión = I don\'t like watching television. Me llamo Ana = My name is Ana.'),
                fill('xq-ks3-spanish-id-q3', "Complete: No me [[1]] el deporte. (I don't like sport.)", [['gusta']], '**No me gusta** means "I don\'t like" before a singular noun: No me gusta el deporte.'),
              ],
              blocks: [key('Use **Me llamo…** for your name, **Tengo … años** for your age and **Me gusta + infinitive** for what you like.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking about yourself',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-spanish-id-c1', 'How do you say "I am fourteen years old"?', ['Tengo catorce años.', 'Soy catorce.', 'Tengo cuarenta años.', 'Me llamo catorce.'], 0, '**Catorce** is 14 and age uses **tener**: Tengo catorce años. **Cuarenta** means 40.'),
          tf('xq-ks3-spanish-id-c2', '**Me gusta bailar** means "I like dancing".', true, '**Me gusta** = I like, **bailar** = to dance, so Me gusta bailar = I like dancing.'),
          fill('xq-ks3-spanish-id-c3', 'Complete: Me llamo Pablo y [[1]] doce años. (My name is Pablo and I am twelve.)', [['tengo']], 'Age uses **tener** with yo: tengo doce años.'),
          order('xq-ks3-spanish-id-c4', 'Put the words in order to make the sentence "I like playing tennis because it is fun."', ['porque', 'Me gusta', 'jugar al tenis', 'es divertido'], [1, 2, 0, 3], 'Me gusta jugar al tenis porque es divertido = I like playing tennis because it is fun.'),
        ],
      },
      booster: [
        mcq('xq-ks3-spanish-id-b1', 'Which word completes "Me gusta ___ la televisión" (I like watching television)?', ['ver', 'tener', 'llamo', 'vivo'], 0, 'After **Me gusta** use an infinitive. **Ver** means "to watch", so Me gusta ver la televisión.'),
        fill('xq-ks3-spanish-id-b2', 'Which word is missing? Me gusta [[1]] fútbol. (I like football.)', [['el']], 'Use **el** with the masculine noun **fútbol**: Me gusta el fútbol.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-spanish',
    topic: {
      id: 'ks3-spanish-daily',
      title: 'School and daily life',
      strand: 'Speaking and reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk about school subjects, food, free time and where you live in Spanish, and give opinions with reasons.',
      objectives: ['Talk about school subjects, food, free time and where you live.', 'Give opinions with reasons.'],
      lessons: [
        {
          id: 'xl-ks3-spanish-daily',
          title: 'El instituto y la vida diaria',
          subtitle: 'School, food, free time and where you live',
          objective: 'Talk about school subjects, food, free time and where you live, and give opinions with reasons.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'El instituto', meaning: 'Secondary school.' },
            { term: 'Me gusta… porque…', meaning: 'I like… because…' },
            { term: 'El desayuno', meaning: 'Breakfast.' },
          ],
          flashcards: [
            fc('What does "el desayuno" mean?', 'Breakfast.'),
            fc('How do you say "I live in Madrid"?', 'Vivo en Madrid.'),
          ],
          pages: [
            pg('ks3-spanish-daily-1', 'teach', 'School, food and opinions', {
              tutorLine: '¡Hola! Today we will talk about school, food and where you live.',
              blocks: [
                p('School subjects: **las matemáticas** (maths), **el inglés** (English), **el español** (Spanish), **la historia** (history), **la geografía** (geography), **la música** (music), **las ciencias** (science), **la educación física** (PE).'),
                table(['Spanish', 'English'], [['las matemáticas', 'maths'], ['el inglés', 'English'], ['la historia', 'history'], ['la educación física', 'PE']]),
                p("Opinions with reasons: **Me gusta la historia porque es interesante** (I like history because it is interesting). **No me gusta la música porque es aburrida** (I don't like music because it is boring). More reasons: **fácil** (easy), **difícil** (difficult), **divertido** (fun)."),
                ul(['Where you live: **Vivo en Londres** (I live in London), **Vivo en España**, **Vivo en Gales** (Wales).', 'Food: **el desayuno** (breakfast), **el almuerzo** (lunch), **la cena** (dinner).', 'Free time: **Juego al fútbol**, **Veo la televisión**, **Escucho música**.']),
                key('**Porque** = because. Give a reason after every opinion.', 'Remember'),
              ],
            }),
            pg('ks3-spanish-daily-2', 'example', 'Opinions, reasons and where you live', {
              blocks: [
                eg('Say where you live', ['Start with **Vivo…**', 'Add **en** and the place: Vivo en Sevilla.', 'Full sentence: **Vivo en Sevilla.**'], 'Vivo en Sevilla.'),
                eg('Give an opinion with a reason', ['Choose the subject: **el español**.', 'Give your opinion: **Me gusta el español.**', 'Add a reason: **porque es interesante.**', 'Full sentence: Me gusta el español porque es interesante.'], 'Me gusta el español porque es interesante.'),
                tip('**Es** means "it is". Use **es divertido** (it is fun) or **es difícil** (it is difficult) as reasons.', 'Tip'),
              ],
            }),
            pg('ks3-spanish-daily-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-spanish-daily-p1', 'What does "el desayuno" mean?', ['Lunch', 'Breakfast', 'Dinner', 'Snack'], 1, '**El desayuno** is breakfast. Lunch is **el almuerzo** and dinner is **la cena**.'),
                fill('xq-ks3-spanish-daily-p2', 'Complete: Vivo [[1]] Madrid. (I live in Madrid.)', [['en']], 'To say "in a place", use **en**: Vivo en Madrid.'),
                tf('xq-ks3-spanish-daily-p3', '**No me gusta la música** means "I do not like music".', true, '**No me gusta** = I do not like and **la música** = music.'),
              ],
            }),
            pg('ks3-spanish-daily-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-spanish-daily-q1', 'Which sentence gives an opinion with a reason?', ['Me gusta el deporte.', 'Me gusta el deporte porque es divertido.', 'Vivo en Madrid.', 'Veo la televisión.'], 1, 'The second sentence gives an opinion (**Me gusta el deporte**) and a reason (**porque es divertido**).'),
                match('xq-ks3-spanish-daily-q2', 'Match each Spanish word to its English meaning.', ['el inglés', 'el almuerzo', 'las matemáticas'], ['lunch', 'English', 'maths'], [1, 0, 2], '**El inglés** = English, **el almuerzo** = lunch and **las matemáticas** = maths.'),
                fill('xq-ks3-spanish-daily-q3', 'Complete: Juego [[1]] fútbol. (I play football.)', [['al']], 'With sports we say **jugar a**; **a + el** becomes **al**: Juego al fútbol.'),
              ],
              blocks: [key('Name subjects and meals, say where you live with **Vivo en…**, and give opinions with **porque** plus a reason.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: School and daily life',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-spanish-daily-c1', 'Which word means "because"?', ['pero', 'porque', 'y', 'donde'], 1, '**Porque** means "because". **Pero** = but, **y** = and, **donde** = where.'),
          tf('xq-ks3-spanish-daily-c2', '**Escucho música** means "I listen to music".', true, '**Escucho** = I listen to and **música** = music.'),
          fill('xq-ks3-spanish-daily-c3', 'Complete: Me gusta el español [[1]] es interesante. (I like Spanish because it is interesting.)', [['porque']], 'Use **porque** (because) to give a reason for an opinion.'),
          order('xq-ks3-spanish-daily-c4', 'Put the words in order to make the sentence "I like English because it is interesting."', ['porque', 'Me gusta', 'el inglés', 'es interesante'], [1, 2, 0, 3], 'Me gusta el inglés porque es interesante = I like English because it is interesting.'),
        ],
      },
      booster: [
        mcq('xq-ks3-spanish-daily-b1', 'What does "la cena" mean?', ['Breakfast', 'Lunch', 'Dinner', 'Dessert'], 2, '**La cena** is dinner. Breakfast is **el desayuno** and lunch is **el almuerzo**.'),
        fill('xq-ks3-spanish-daily-b2', 'Complete: [[1]] en Londres. (I live in London.)', [['vivo']], '**Vivo en…** means "I live in…".'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-spanish',
    topic: {
      id: 'ks3-spanish-grammar',
      title: 'Grammar foundations',
      strand: 'Grammar',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the Spanish present tense, negatives, adjective agreement and question forms to build accurate sentences.',
      objectives: ['Use the present tense, negatives, adjectives and question forms.'],
      lessons: [
        {
          id: 'xl-ks3-spanish-grammar',
          title: 'Spanish grammar foundations',
          subtitle: 'Present tense, negatives, adjectives and questions',
          objective: 'Use the present tense of regular -ar verbs and common irregular verbs, form negatives and questions, and make adjectives agree.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Infinitive', meaning: 'The basic form of a verb, for example hablar (to speak).' },
            { term: 'Negation', meaning: 'Making a sentence negative, usually by putting no before the verb.' },
            { term: 'Adjective agreement', meaning: 'Adjectives change their ending to match the gender and number of the noun.' },
          ],
          flashcards: [
            fc("What is the Spanish for \"I don't like\"?", 'No me gusta.'),
            fc('How do you make a statement into a question in Spanish?', 'Raise your voice at the end, or use question marks: ¿…?'),
          ],
          pages: [
            pg('ks3-spanish-grammar-1', 'teach', 'How Spanish sentences work', {
              tutorLine: "Let's look at how Spanish sentences work. It is a puzzle with clear rules.",
              blocks: [
                p('**Present tense of -ar verbs**: take off **-ar** and add the ending. **Hablar** (to speak): hablo, hablas, habla, hablamos, habláis, hablan.'),
                table(['Pronoun', 'Ending', 'Hablar'], [['yo', '-o', 'hablo'], ['tú', '-as', 'hablas'], ['él / ella', '-a', 'habla'], ['nosotros', '-amos', 'hablamos'], ['vosotros', '-áis', 'habláis'], ['ellos / ellas', '-an', 'hablan']]),
                p('**Irregular verbs**: **ser** (to be): soy, eres, es, somos, sois, son. **tener** (to have): tengo, tienes, tiene, tenemos, tenéis, tienen. **ir** (to go): voy, vas, va, vamos, vais, van.'),
                p('**Negatives**: put **no** before the verb. Hablo → **No hablo**. Me gusta → **No me gusta**.'),
                p('**Adjectives** agree with the noun. **Alto** (tall): alto (masculine singular), alta (feminine singular), altos (masculine plural), altas (feminine plural). Most adjectives go after the noun: un chico alto.'),
                key('Questions: in writing, Spanish questions start with **¿** and end with **?**. Word order often stays the same: **¿Hablas español?** = Do you speak Spanish?', 'Remember'),
              ],
            }),
            pg('ks3-spanish-grammar-2', 'example', 'Negatives and questions', {
              blocks: [
                eg('Make it negative', ['Start with **Veo la televisión** (I watch TV).', 'Put **no** before the verb.', 'No veo la televisión.'], 'No veo la televisión.'),
                eg('Make it a question', ['Start with **Tú hablas inglés** (You speak English).', 'Add **¿** at the start and **?** at the end; the words stay in the same order.', '¿Hablas inglés?'], '¿Hablas inglés?'),
                tip('**No** goes before the whole verb phrase: No me gusta el café, not Me no gusta.', 'Tip'),
              ],
            }),
            pg('ks3-spanish-grammar-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-spanish-grammar-p1', 'Which is the correct present tense form? "Nosotros ___ español." (hablar)', ['hablamos', 'habláis', 'hablan', 'habla'], 0, 'With **nosotros**, regular -ar verbs end in **-amos**: nosotros hablamos.'),
                fill('xq-ks3-spanish-grammar-p2', "Complete in the negative: [[1]] me gusta el café. (I don't like coffee.)", [['no']], 'Put **no** before the verb phrase to make a negative: No me gusta el café.'),
                tf('xq-ks3-spanish-grammar-p3', 'Adjectives in Spanish do not change for feminine nouns.', false, 'Adjectives agree with the noun: **alto** becomes **alta** with a feminine noun.'),
              ],
            }),
            pg('ks3-spanish-grammar-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-spanish-grammar-q1', 'Choose the correct form: "Ellas ___ estudiantes." (ser)', ['son', 'sois', 'es', 'somos'], 0, '**Ellas** takes **son**: Ellas son estudiantes = They are students.'),
                match('xq-ks3-spanish-grammar-q2', 'Match each pronoun to the correct form of tener.', ['yo', 'tú', 'ellos'], ['tienen', 'tengo', 'tienes'], [1, 2, 0], '**Tengo** (yo), **tienes** (tú), **tienen** (ellos): these are the present tense forms of tener.'),
                fill('xq-ks3-spanish-grammar-q3', 'Complete the present tense of ir: Nosotros [[1]] al instituto. (We go to school.)', [['vamos']], '**Ir** is irregular: nosotros vamos.'),
              ],
              blocks: [key('Learn the endings of the present tense, put **no** before the verb for negatives, match adjectives to the noun, and use **¿ … ?** for questions.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Grammar foundations',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-spanish-grammar-c1', 'Which sentence is in the negative?', ['Me gusta el chocolate.', 'No me gusta el chocolate.', 'Me gusta mucho el chocolate.', '¿Te gusta el chocolate?'], 1, '**No** before the verb phrase makes the sentence negative: No me gusta el chocolate.'),
          tf('xq-ks3-spanish-grammar-c2', '**Voy** is the present tense form of **ir** for **yo**.', true, '**Ir** is irregular: voy, vas, va, vamos, vais, van.'),
          fill('xq-ks3-spanish-grammar-c3', 'Complete with the present tense of ser: Nosotros [[1]] amigos. (We are friends.)', [['somos']], '**Nosotros somos** is the present tense of ser with nosotros.'),
          multi('xq-ks3-spanish-grammar-c4', 'Select the two correct negative sentences.', ['No hablo francés.', 'Hablo no francés.', 'No me gusta el café.', 'Me no gusta el café.'], [0, 2], 'In Spanish, **no** goes before the verb phrase: No hablo francés and No me gusta el café.'),
        ],
      },
      booster: [
        mcq('xq-ks3-spanish-grammar-b1', 'Which is the correct negative form of "Hablo español"?', ['Hablo no español.', 'No hablo español.', 'No español hablo.', 'Hablo español no.'], 1, 'Put **no** before the verb: No hablo español.'),
        fill('xq-ks3-spanish-grammar-b2', 'Complete with the present tense of tener: Ella [[1]] trece años. (She is thirteen years old.)', [['tiene']], '**Tener** with ella is **tiene**: Ella tiene trece años.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-music',
    topic: {
      id: 'ks3-music-perform',
      title: 'Performing and composing',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Perform confidently alone and in a group, and compose and improvise using musical techniques.',
      objectives: ['Perform confidently in solo and ensemble contexts.', 'Compose and improvise music using a range of techniques.'],
      lessons: [
        {
          id: 'xl-ks3-music-perform',
          title: 'Performing and composing',
          subtitle: 'Solo and ensemble skills, composition and improvisation',
          objective: 'Perform confidently alone and in a group, and compose and improvise using musical techniques.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ensemble', meaning: 'A group of musicians who perform together.' },
            { term: 'Improvisation', meaning: 'Making up music as you perform it, within agreed rules.' },
            { term: 'Ostinato', meaning: 'A short musical pattern that is repeated over and over.' },
          ],
          flashcards: [
            fc('What is an ostinato?', 'A short musical pattern that is repeated over and over.'),
            fc('What is improvisation?', 'Making up music as you perform it, within a structure.'),
          ],
          pages: [
            pg('ks3-music-perform-1', 'teach', 'Performing together and creating music', {
              tutorLine: "Hello, I'm Melody! Let's explore what makes a confident performance and how to create your own music.",
              blocks: [
                p('A **solo** performance is when you perform alone. An **ensemble** is a group performing together, such as a band, choir or orchestra. In an ensemble you must listen to others and keep to the same pulse.'),
                ul(['Keep a steady **pulse** (the beat) and start together.', 'Balance your volume: do not play so loudly that you cannot hear others.', 'Watch the leader or conductor for starts, stops and changes.']),
                p('To **compose** is to create your own music. Composers choose a **melody**, a **rhythm**, a **chord pattern** and a **structure** (for example verse and chorus, or ABA). An **ostinato** is a short pattern repeated underneath the music.'),
                key('To **improvise** is to make up music as you perform, within agreed rules such as a set scale, rhythm or chord pattern.', 'Improvisation'),
                tip('Record your rehearsal and listen back. It is the fastest way to spot a rushed pulse or a section that needs more practice.', 'Tip'),
              ],
            }),
            pg('ks3-music-perform-2', 'example', 'Building a group piece', {
              blocks: [
                eg('Build a group piece from an ostinato', ['Choose a short pattern of four beats and repeat it throughout.', 'Write a simple melody of four bars that fits over the pattern.', 'Add a third part: a steady bass note on the first beat of each bar.', 'Decide the structure: ostinato alone, then melody, then all three parts, then a quiet ending.'], 'A three-part ensemble piece with a clear structure.'),
                eg('Improvise over a two-chord backing', ['Keep to the beat and leave spaces between your phrases.', 'Use only notes from the given scale.', 'Repeat an idea, then vary it slightly to build a pattern.'], 'A short improvised melody that fits the chords.'),
                tip('Composition tip: change one thing at a time, such as the rhythm, the pitch or the dynamics, to make a simple idea sound interesting.', 'Tip'),
              ],
            }),
            pg('ks3-music-perform-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-music-perform-p1', 'What is an ensemble?', ['A person who conducts an orchestra', 'A group of musicians who perform together', 'A type of microphone', 'A fast tempo'], 1, 'An **ensemble** is any group of musicians who perform together, such as a band, choir or orchestra.'),
                tf('xq-ks3-music-perform-p2', 'An ostinato is a short pattern that is repeated.', true, 'An **ostinato** is a repeated pattern, often used underneath a melody.'),
                fill('xq-ks3-music-perform-p3', 'Making up music on the spot within agreed rules is called [[1]].', [['improvisation', 'improvising']], '**Improvisation** means creating music as you perform it, within a set scale, rhythm or chord pattern.'),
              ],
            }),
            pg('ks3-music-perform-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-music-perform-q1', 'Which is the best thing to do in an ensemble performance?', ['Play as loudly as possible', 'Ignore the conductor', 'Listen to the other players and keep to the pulse', 'Play at a different speed from everyone else'], 2, 'In an ensemble, players listen to each other and keep to the same steady pulse.'),
                match('xq-ks3-music-perform-q2', 'Match each word to its meaning.', ['Melody', 'Pulse', 'Structure'], ['The steady beat', 'The tune', 'The order of the sections'], [1, 0, 2], 'The **melody** is the tune, the **pulse** is the steady beat and the **structure** is the order of the sections.'),
                fill('xq-ks3-music-perform-q3', 'A piece with section A, then a different section B, then section A again has an [[1]] structure.', [['aba', 'a-b-a']], 'An **ABA** structure goes back to the first section after a contrasting middle section.'),
              ],
              blocks: [key('Perform with a steady pulse and listen to others. Compose by choosing a melody, rhythm, chords and structure. Improvise within agreed rules.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing and composing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-music-perform-c1', 'Which of these is a musical structure?', ['A camera', 'Verse and chorus', 'A trumpet', 'A metronome'], 1, '**Verse and chorus** is a structure: sections of a song arranged in an order. The other answers are objects.'),
          tf('xq-ks3-music-perform-c2', 'In an ensemble, balancing your volume means making sure you can still hear others.', true, 'Balancing volume means no part is so loud that it drowns the others.'),
          fill('xq-ks3-music-perform-c3', 'The steady beat that all performers keep to is called the [[1]].', [['pulse', 'beat']], 'The **pulse** is the steady beat that holds a performance together.'),
          match('xq-ks3-music-perform-c4', 'Match each term to its meaning.', ['Solo', 'Compose', 'Improvise'], ['Make up music as you perform', 'Create your own music', 'Perform alone'], [2, 1, 0], '**Solo** = perform alone, **compose** = create your own music, **improvise** = make up music as you perform.'),
        ],
      },
      booster: [
        mcq('xq-ks3-music-perform-b1', 'Which of these helps a group start and finish together?', ['Watching the leader', 'Looking at the floor', 'Playing different speeds', 'Stopping to talk'], 0, 'Watching the leader or conductor gives everyone the same signal to start, change and stop.'),
        tf('xq-ks3-music-perform-b2', 'A chord is a group of notes sounded together.', true, 'A **chord** is two or more notes sounded at the same time, often used to accompany a melody.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-music',
    topic: {
      id: 'ks3-music-listen',
      title: 'Listening and musical traditions',
      strand: 'Listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe music using musical words, and recognise features of the Western classical tradition and music from around the world.',
      objectives: ['Listen to a wide range of music with increasing understanding.', 'Explore the Western classical tradition and music from around the world.'],
      lessons: [
        {
          id: 'xl-ks3-music-listen',
          title: 'Listening with musical understanding',
          subtitle: 'Musical dimensions, the Western classical tradition and world music',
          objective: 'Describe music using the inter-related dimensions of music and recognise features of Western classical and world traditions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Dynamics', meaning: 'How loud or quiet the music is.' },
            { term: 'Timbre', meaning: 'The tone colour that makes each instrument or voice sound different.' },
            { term: 'Texture', meaning: 'How the musical layers fit together, for example thin or thick.' },
          ],
          flashcards: [
            fc('What are dynamics?', 'How loud or quiet the music is.'),
            fc('What is timbre?', 'The tone colour or "voice" of an instrument or voice.'),
          ],
          pages: [
            pg('ks3-music-listen-1', 'teach', 'What to listen for', {
              tutorLine: "Listening carefully is a skill you can learn. Let's find out what to listen for.",
              blocks: [
                p('Musicians describe sound using the **inter-related dimensions of music**: pitch (high or low), duration (how long), dynamics (loud or quiet), tempo (fast or slow), timbre (tone colour), texture (layers: thin or thick) and structure (how sections are arranged).'),
                table(['Word', 'Meaning'], [['Dynamics', 'How loud or quiet the music is'], ['Tempo', 'How fast or slow the music is'], ['Texture', 'How many layers sound together'], ['Timbre', 'The tone colour of an instrument or voice']]),
                ul(['**Western classical tradition**: orchestras use families of instruments — strings, woodwind, brass and percussion. Well-known forms include the symphony, concerto and overture.', '**Music from around the world**: Indian classical music uses the sitar and tabla; West African drumming uses interlocking rhythms; Indonesian gamelan uses tuned metal percussion; Scottish and Irish folk music uses the fiddle and whistle.']),
                key('When you listen, use musical words: "The tempo gets faster and the dynamics change from piano (quiet) to forte (loud)."', 'Listening tip'),
                tip('Listen to a piece three times. First notice the mood, then the instruments, then one dimension like texture or structure.', 'Tip'),
              ],
            }),
            pg('ks3-music-listen-2', 'example', 'Describing what you hear', {
              blocks: [
                eg('Describe a quiet, slow string melody', ['Timbre: strings, played smoothly.', 'Tempo: slow.', 'Dynamics: quiet (piano).', 'Texture: a single melody, thin texture.'], 'A quiet, slow, thin texture played by strings.'),
                eg('Recognise a world music feature', ['A group plays several different drum rhythms at once that lock together.', 'This is interlocking polyrhythm, common in West African drumming.'], 'West African drumming with interlocking rhythms.'),
                tip('**Piano** also means "quiet" in music; **forte** means "loud". Do not confuse piano the instrument name with piano the dynamic.', 'Tip'),
              ],
            }),
            pg('ks3-music-listen-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-music-listen-p1', 'Which word describes how loud or quiet the music is?', ['Tempo', 'Dynamics', 'Pitch', 'Timbre'], 1, '**Dynamics** describes loudness, such as piano (quiet) and forte (loud).'),
                tf('xq-ks3-music-listen-p2', 'Tempo describes how fast or slow the music is.', true, '**Tempo** is the speed of the music. The Italian word **adagio**, for example, means slow.'),
                fill('xq-ks3-music-listen-p3', 'The tone colour of an instrument or voice is called its [[1]].', [['timbre']], '**Timbre** is the tone colour that makes a violin sound different from a flute even when they play the same note.'),
              ],
            }),
            pg('ks3-music-listen-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-music-listen-q1', 'Which instrument belongs to the string family of the orchestra?', ['Trumpet', 'Violin', 'Flute', 'Timpani'], 1, 'The **violin** is a string instrument. The trumpet is brass, the flute is woodwind and the timpani are percussion.'),
                match('xq-ks3-music-listen-q2', 'Match each word to its meaning.', ['Pitch', 'Texture', 'Structure'], ['How the sections are arranged', 'How high or low a note is', 'How many layers sound together'], [1, 2, 0], '**Pitch** = how high or low a note is, **texture** = how many layers sound together, **structure** = how the sections are arranged.'),
                fill('xq-ks3-music-listen-q3', 'An Indian classical instrument with a long neck and many strings is the [[1]].', [['sitar']], 'The **sitar** is a long-necked string instrument used in Indian classical music, often with the tabla drums.'),
              ],
              blocks: [key('Use the dimensions of music — pitch, duration, dynamics, tempo, timbre, texture and structure — to describe any music you hear.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Listening and musical traditions',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-music-listen-c1', 'Which family of the orchestra includes the trumpet, trombone and horn?', ['Strings', 'Brass', 'Woodwind', 'Percussion'], 1, 'The trumpet, trombone and horn are **brass** instruments: played by buzzing the lips into a mouthpiece.'),
          tf('xq-ks3-music-listen-c2', '**Forte** means loud.', true, '**Forte** (often written **f**) means loud; **piano** (often written **p**) means quiet.'),
          fill('xq-ks3-music-listen-c3', 'Indonesian tuned percussion ensembles are called [[1]].', [['gamelan']], 'A **gamelan** is an Indonesian ensemble of tuned percussion, such as metallophones and gongs.'),
          match('xq-ks3-music-listen-c4', 'Match each music tradition to an instrument.', ['West African drumming', 'Scottish folk music', 'Indian classical music'], ['Sitar', 'Talking drum or djembe', 'Fiddle'], [1, 2, 0], 'West African drumming uses drums such as the djembe and talking drum; Scottish folk music uses the fiddle; Indian classical music uses the sitar.'),
        ],
      },
      booster: [
        mcq('xq-ks3-music-listen-b1', 'What does tempo mean?', ['How loud the music is', 'How fast or slow the music is', 'The tone colour', 'The order of sections'], 1, '**Tempo** is the speed of the music: how fast or slow it is.'),
        tf('xq-ks3-music-listen-b2', 'Texture describes how many musical layers sound together.', true, '**Texture** describes whether the music is thin (one melody) or thick (several layers sounding together).'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-drama',
    topic: {
      id: 'ks3-drama-devise',
      title: 'Devising and performing',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Devise drama from ideas, create and sustain a character, and perform with clarity and confidence.',
      objectives: ['Devise and perform drama using a range of techniques.', 'Create and sustain a character.'],
      lessons: [
        {
          id: 'xl-ks3-drama-devise',
          title: 'Devising drama and creating characters',
          subtitle: 'Working from ideas, drama techniques and staying in role',
          objective: 'Devise and perform short drama pieces using techniques such as freeze-frame and hot-seating, and create and sustain a believable character.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Devising', meaning: 'Creating a piece of drama from your own ideas.' },
            { term: 'Freeze-frame', meaning: 'A moment frozen like a photograph to show a scene.' },
            { term: 'Hot-seating', meaning: 'A character is questioned in role by the group.' },
          ],
          flashcards: [
            fc('What is a freeze-frame?', 'A still image made by actors to show a moment in a scene.'),
            fc('What is hot-seating?', 'Questioning an actor in character to develop a role.'),
          ],
          pages: [
            pg('ks3-drama-devise-1', 'teach', 'From an idea to a performance', {
              tutorLine: "Hello, I'm Nova! Let's build drama from scratch, starting from just an idea.",
              blocks: [
                p('**Devising** means creating a piece of drama from your own ideas, often as a group. You might start from a story, a photograph, a newspaper headline or a single word.'),
                ul(['**Freeze-frame**: actors hold a still moment with clear faces and body shapes to show an important moment.', '**Thought-tracking**: in a freeze-frame, characters speak one thought aloud.', '**Hot-seating**: the group asks questions and the actor answers in character, staying in role.', '**Role play** and **improvisation**: acting out a scene without a script.']),
                p('A strong **character** has a clear voice, posture, gesture and **motivation** (what they want in the scene). Actors ask: who am I, where am I, and what do I want? Keep these the same throughout the scene so the character is believable and sustained.'),
                key('Use a drama technique only when it helps the story or character. Too many devices hide the drama itself.', 'Remember'),
                tip('In rehearsal, decide the beginning, middle and end first. Then add techniques to make one key moment stand out.', 'Tip'),
              ],
            }),
            pg('ks3-drama-devise-2', 'example', 'Devising a scene and hot-seating', {
              blocks: [
                eg('Devise a scene from a headline', ['Read the headline and decide who is involved.', 'Create three freeze-frames: the problem, the choice, the result.', 'Add thought-tracking in the middle frame.', 'Improvise dialogue between the frames; rehearse until the links are clear.'], 'A three-frame story with clear characters and a strong middle moment.'),
                eg('Hot-seat a character', ['Group asks: "Where were you last night?"', 'Actor answers in role: "I was at my sister\'s house. I didn\'t take the money."', 'Group asks: "Why should we believe you?"', 'Actor stays in role, using the character\'s voice and posture.'], 'A focused character who answers in role.'),
                tip('Show feelings with actions, not only words: fear can be shown by checking the door, fiddling with a sleeve or standing perfectly still.', 'Tip'),
              ],
            }),
            pg('ks3-drama-devise-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-drama-devise-p1', 'What is a freeze-frame?', ['Fast-forwarding a film', 'A still image made by actors to show a moment', 'A type of microphone', 'A scene with no ending'], 1, 'A **freeze-frame** is a still picture created with the actors\' bodies to show a moment in the story.'),
                tf('xq-ks3-drama-devise-p2', 'Hot-seating means questioning an actor while they stay in character.', true, 'In **hot-seating**, the group asks questions and the actor answers in role, staying in character.'),
                fill('xq-ks3-drama-devise-p3', 'Creating drama from your own ideas as a group is called [[1]].', [['devising', 'devised drama']], '**Devising** is creating drama from your own ideas rather than from a script.'),
              ],
            }),
            pg('ks3-drama-devise-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-drama-devise-q1', 'Which of these best helps an actor sustain a character?', ['Changing voice and posture every line', 'Keeping the same voice, posture and motivation', 'Reading the script cold', 'Standing still with a flat face'], 1, 'A character is **sustained** when the voice, posture and motivation stay consistent through the scene.'),
                match('xq-ks3-drama-devise-q2', 'Match each technique to what it does.', ['Thought-tracking', 'Hot-seating', 'Freeze-frame'], ['A still moment in a scene', "Hearing a character's inner thoughts", 'Answering questions in role'], [1, 2, 0], '**Thought-tracking** lets the audience hear a character\'s thoughts. **Hot-seating** means answering questions in role. A **freeze-frame** is a still moment in a scene.'),
                tf('xq-ks3-drama-devise-q3', 'Devised drama always starts from a written script.', false, 'Devised drama starts from ideas, images or stories, not from a script.'),
              ],
              blocks: [key('Devise from an idea, use techniques like freeze-frame and hot-seating, and keep your character\'s voice, posture and motivation consistent.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Devising and performing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-drama-devise-c1', "Which question would best help you build a character's motivation?", ['What colour is the costume?', 'What does my character want in this scene?', 'How many seats are in the theatre?', 'Who is the lighting designer?'], 1, '**Motivation** is what a character wants in the scene, so asking "What do I want?" builds it directly.'),
          tf('xq-ks3-drama-devise-c2', 'A freeze-frame gives the audience time to read an important moment.', true, 'Because nothing moves in a freeze-frame, the audience can look at faces, body shapes and levels.'),
          fill('xq-ks3-drama-devise-c3', 'Questioning an actor in role is called [[1]].', [['hot-seating', 'hot seating', 'hotseating']], '**Hot-seating** is when the group questions an actor who stays in character.'),
          order('xq-ks3-drama-devise-c4', 'Put the steps of devising a scene in the best order.', ['Rehearse and refine', 'Agree on the story and characters', 'Create freeze-frames or key moments', 'Perform the piece'], [1, 2, 0, 3], 'Agree the story and characters, create key moments, rehearse and refine, then perform.'),
        ],
      },
      booster: [
        mcq('xq-ks3-drama-devise-b1', 'What is role play?', ['Writing a play review', 'Acting out a scene without a script', 'Learning lines from a book', 'Building a set'], 1, '**Role play** means acting out a scene in role without a script.'),
        tf('xq-ks3-drama-devise-b2', "Saying a character's thoughts aloud during a freeze-frame is called thought-tracking.", true, '**Thought-tracking** lets the audience hear what a character is thinking.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-drama',
    topic: {
      id: 'ks3-drama-script',
      title: 'Scripted drama and theatre',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Bring a script to life using stage directions and cues, name key theatre roles, and evaluate live and recorded theatre.',
      objectives: ['Perform scripted drama and understand stagecraft roles.', 'Evaluate live and recorded theatre.'],
      lessons: [
        {
          id: 'xl-ks3-drama-script',
          title: 'From page to stage: scripted drama',
          subtitle: 'Using a script, stagecraft roles and evaluating theatre',
          objective: 'Perform a scripted scene using stage directions and cues, name key theatre roles, and evaluate live and recorded theatre.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Stage directions', meaning: 'Instructions in a script about movement, position and how lines are spoken.' },
            { term: 'Cue', meaning: 'A line, sound or light change that tells an actor when to speak or move.' },
            { term: 'Director', meaning: 'The person who shapes the production and guides the actors.' },
          ],
          flashcards: [
            fc('What are stage directions?', 'Instructions in a script about movement, position and how lines are spoken.'),
            fc('Who is the director?', 'The person who guides the actors and shapes the production.'),
          ],
          pages: [
            pg('ks3-drama-script-1', 'teach', 'Reading a script like an actor', {
              tutorLine: "A script is a set of clues for making theatre. Let's learn to read it like an actor.",
              blocks: [
                p('A **script** contains **dialogue** (the spoken lines), **character names** and **stage directions** (for example "Enter stage left", "She pauses", "angrily"). Stage directions tell actors where to move, how to speak and how to react.'),
                table(['Role', 'What they do'], [['Playwright', 'Writes the script'], ['Director', 'Shapes the production and guides the actors'], ['Actor', 'Creates the character and performs the lines'], ['Set designer', 'Plans the stage scenery and surroundings'], ['Lighting designer', 'Plans the lights to set mood and focus'], ['Stage manager', 'Runs rehearsals and the performance backstage']]),
                p('In performance, actors use **cues**: a line, a sound or a light change that tells them when to speak or move. They keep **clear focus** and **project** their voices so everyone can hear.'),
                key('A script is a starting point, not the whole play. Actors and directors make choices about voice, movement and staging to bring it to life.', 'Remember'),
                tip('When you evaluate a production, give a point and a reason: "The lighting changed to red, which showed the character\'s anger."', 'Tip'),
              ],
            }),
            pg('ks3-drama-script-2', 'example', 'Bringing lines to life and judging a show', {
              blocks: [
                eg('Read a stage direction like an actor', ['Script: "JAMIE (quietly, looking at the door): Did you hear that?"', 'How: quietly, checking the door, tense posture.', 'Why: the character is afraid; the voice and body show this to the audience.'], 'Play the line quietly with tense movement and a look at the door.'),
                eg('Evaluate a live or recorded performance', ['Point: The actor\'s voice.', 'Evidence: She slowed down and whispered the final line.', 'Effect: It made the moment feel sad and serious.'], 'A point-evidence-effect evaluation.'),
                tip('Watch a recording differently from live theatre: recorded performances let you pause and rewind to study close-ups, lighting and sound.', 'Tip'),
              ],
            }),
            pg('ks3-drama-script-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-drama-script-p1', 'What are stage directions in a script?', ['The lines the audience says', 'Instructions about movement, position and how lines are spoken', 'The names of the actors', 'The price of the tickets'], 1, '**Stage directions** tell actors where to move, where to stand and how to speak their lines.'),
                tf('xq-ks3-drama-script-p2', 'The director guides the actors and shapes the production.', true, 'The **director** leads rehearsals and makes decisions about how the play is performed.'),
                fill('xq-ks3-drama-script-p3', 'The person who writes the script is the [[1]].', [['playwright']], 'A **playwright** writes plays and scripts.'),
              ],
            }),
            pg('ks3-drama-script-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-drama-script-q1', 'An actor who speaks too quietly in a large theatre should improve their…', ['projection', 'costume', 'make-up', 'curtain call'], 0, '**Projection** means using your voice strongly enough for the whole audience to hear.'),
                match('xq-ks3-drama-script-q2', 'Match each role to its job.', ['Stage manager', 'Lighting designer', 'Set designer'], ['Plans the scenery', 'Runs rehearsals and backstage', 'Plans the lights'], [1, 2, 0], 'The **stage manager** runs rehearsals and backstage. The **lighting designer** plans the lights. The **set designer** plans the scenery.'),
                tf('xq-ks3-drama-script-q3', 'A cue tells an actor when to speak or move.', true, 'A **cue** is a signal, such as a line, sound or light change, that tells an actor to speak or move.'),
              ],
              blocks: [key('Actors use stage directions and cues, project their voices and stay in character. Theatre roles such as playwright, director, designer and stage manager each shape the show.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Scripted drama and theatre',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-drama-script-c1', 'Which is an example of a stage direction?', ['JAMIE: Hello.', 'SCENE ONE', 'JAMIE enters slowly and looks back at the door.', 'Act 1'], 2, '"JAMIE enters slowly and looks back at the door" tells the actor where and how to move, so it is a stage direction.'),
          tf('xq-ks3-drama-script-c2', 'A good evaluation of theatre should give a point and a reason.', true, 'Evaluations are stronger when they give a point, evidence from the performance and its effect on the audience.'),
          fill('xq-ks3-drama-script-c3', 'In a script, a note telling actors how to move or speak is a stage [[1]].', [['direction']], '**Stage directions** are the instructions in a script about movement, position and how lines are spoken.'),
          match('xq-ks3-drama-script-c4', 'Match each word to its meaning.', ['Dialogue', 'Projection', 'Cue'], ['Speaking so the audience can hear', 'The spoken lines', 'A signal to speak or move'], [1, 0, 2], '**Dialogue** = the spoken lines, **projection** = speaking so the audience can hear, **cue** = a signal to speak or move.'),
        ],
      },
      booster: [
        mcq('xq-ks3-drama-script-b1', 'Who writes the play?', ['The director', 'The stage manager', 'The playwright', 'The lighting designer'], 2, 'The **playwright** writes the play. The director and stage manager bring it to the stage.'),
        tf('xq-ks3-drama-script-b2', 'Live theatre and recorded theatre can be evaluated in the same way, using a point and evidence.', true, 'Both live and recorded theatre can be evaluated by giving a point, evidence from the performance and its effect.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-pe',
    topic: {
      id: 'ks3-pe-health',
      title: 'Physical health and fitness',
      strand: 'Health and fitness',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name the components of fitness, apply the principles of training and explain healthy active living.',
      objectives: ['Understand and apply the principles of training and healthy active living.', 'Develop components of fitness.'],
      lessons: [
        {
          id: 'xl-ks3-pe-health',
          title: 'Fitness, training and healthy living',
          subtitle: 'Components of fitness, the FITT principle and healthy choices',
          objective: 'Name the main components of fitness, apply the principles of training and explain healthy active living.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Fitness', meaning: 'The ability to meet the demands of a physical activity.' },
            { term: 'Component of fitness', meaning: 'A specific part of fitness, such as speed or cardiovascular endurance.' },
            { term: 'Overload', meaning: 'Making the body work harder than usual so that it adapts and improves.' },
          ],
          flashcards: [
            fc('Name three components of fitness.', 'For example: cardiovascular endurance, muscular strength and flexibility.'),
            fc('What does the FITT principle stand for?', 'Frequency, Intensity, Time and Type — the four ways to plan and change training.'),
          ],
          pages: [
            pg('ks3-pe-health-1', 'teach', 'What fitness really means', {
              tutorLine: "Hello, I'm Dash! Let's find out what fitness really means and how training makes the body stronger.",
              blocks: [
                p('**Fitness** is the ability to meet the demands of a physical activity. Different activities need different **components of fitness**:'),
                table(['Component', 'What it means', 'Example'], [['Cardiovascular endurance', 'The heart and lungs supply oxygen for long exercise', 'Running a 10-minute cross-country'], ['Muscular strength', 'The most force a muscle can produce', 'Lifting a heavy weight once'], ['Muscular endurance', 'A muscle working many times without tiring', 'Doing 20 press-ups'], ['Flexibility', 'The range of movement at a joint', 'Touching your toes'], ['Speed', 'Covering a distance in a short time', 'A 100 m sprint'], ['Balance and agility', 'Staying steady and changing direction quickly', 'Dodging in netball']]),
                p('Training works through **overload**: the body is pushed a little beyond its normal level and adapts. Plan it with **FITT**: **F**requency (how often), **I**ntensity (how hard), **T**ime (how long) and **T**ype (what activity). Progress slowly and rest between sessions so the body can recover.'),
                p('**Healthy active living** is more than training. Aim for about 60 minutes of moderate to vigorous activity every day, eat a balanced diet with fruit, vegetables, carbohydrates, protein and healthy fats, drink enough water and get enough sleep.'),
                key('Rest is part of training. The body gets fitter during recovery, not during the session itself.', 'Remember'),
              ],
            }),
            pg('ks3-pe-health-2', 'example', 'Planning training and choosing the right component', {
              blocks: [
                eg('Plan a simple training week', ['Frequency: train three times a week.', 'Intensity: jog at a pace where you can talk but not sing.', 'Time: 20 minutes each session.', 'Type: running, plus one session of strength work.'], 'Three 20-minute runs plus one strength session each week.'),
                eg('Match a component to a sport', ['A gymnast needs flexibility to stretch and balance to hold positions.', 'A long-distance swimmer needs cardiovascular endurance.', 'A 100 m sprinter needs speed and muscular power.'], 'Choose the component that matches the sport\'s main demand.'),
                tip('Warm up before exercise and cool down after it. A warm-up raises the pulse and prepares muscles and joints.', 'Tip'),
              ],
            }),
            pg('ks3-pe-health-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-pe-health-p1', 'Which component does running a long cross-country race mainly need?', ['Flexibility', 'Cardiovascular endurance', 'Balance', 'Reaction time'], 1, 'A long race needs the heart and lungs to keep supplying oxygen, which is **cardiovascular endurance**.'),
                tf('xq-ks3-pe-health-p2', 'Overload means training at exactly the same level every time, with no change.', false, '**Overload** means training a little harder than normal so the body adapts. Training at the same level every time gives no overload.'),
                fill('xq-ks3-pe-health-p3', 'The four letters of the FITT principle stand for Frequency, Intensity, Time and [[1]].', [['type']], '**FITT** stands for Frequency, Intensity, Time and **Type**.'),
              ],
            }),
            pg('ks3-pe-health-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-pe-health-q1', 'What does rest do in a training programme?', ['It makes you lose all fitness', 'It allows the body to recover and adapt', 'It replaces training completely', 'It has no effect'], 1, 'During **rest** the body repairs itself and adapts to the training, so it gets fitter.'),
                match('xq-ks3-pe-health-q2', 'Match each component to its meaning.', ['Flexibility', 'Speed', 'Balance'], ['Covering a distance in a short time', 'Staying steady without falling', 'The range of movement at a joint'], [2, 0, 1], '**Flexibility** = range of movement at a joint, **speed** = covering a distance in a short time, **balance** = staying steady without falling.'),
                fill('xq-ks3-pe-health-q3', 'In FITT, the "F" stands for [[1]].', [['frequency']], '**Frequency** means how often you train.'),
              ],
              blocks: [key('Match the component of fitness to the activity, apply overload using FITT, and rest so the body can adapt.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical health and fitness',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-pe-health-c1', 'Which is a healthy choice for an active teenager?', ['Skipping breakfast before every PE lesson', 'Drinking enough water and eating a balanced diet', 'Training seven days a week with no rest', 'Sleeping four hours a night'], 1, 'Water and a balanced diet support energy and recovery. Rest days, breakfast and enough sleep are also important.'),
          tf('xq-ks3-pe-health-c2', 'Muscular strength is the most force a muscle can produce.', true, '**Muscular strength** is the maximum force a muscle can produce in one effort.'),
          fill('xq-ks3-pe-health-c3', 'Training a little harder than normal so the body adapts is called [[1]].', [['overload']], '**Overload** is pushing the body a little beyond its normal level so it improves.'),
          match('xq-ks3-pe-health-c4', 'Match each FITT word to its meaning.', ['Frequency', 'Intensity', 'Time'], ['How hard', 'How long', 'How often'], [2, 0, 1], '**Frequency** = how often, **intensity** = how hard, **time** = how long.'),
        ],
      },
      booster: [
        mcq('xq-ks3-pe-health-b1', 'Which activity best develops flexibility?', ['Sprinting', 'Stretching', 'Bench press', 'Long run'], 1, '**Stretching** moves joints through their range of movement, which develops flexibility.'),
        tf('xq-ks3-pe-health-b2', 'A warm-up prepares the body for exercise.', true, 'A **warm-up** raises the pulse and prepares the muscles and joints for exercise.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-pe',
    topic: {
      id: 'ks3-pe-sports',
      title: 'Sports and outdoor activity',
      strand: 'Physical activity',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Apply techniques and tactics in team and individual sports, and take part safely in outdoor and adventurous activities.',
      objectives: ['Develop techniques and tactics in team and individual sports.', 'Take part in outdoor and adventurous activities.'],
      lessons: [
        {
          id: 'xl-ks3-pe-sports',
          title: 'Techniques, tactics and the outdoors',
          subtitle: 'Skills and tactics in sport, and outdoor and adventurous activity',
          objective: 'Describe and apply techniques and tactics in team and individual sports, and explain how outdoor and adventurous activities build teamwork and confidence.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Technique', meaning: 'The way you perform a skill, such as a pass or a shot.' },
            { term: 'Tactic', meaning: 'A plan to gain an advantage in a game.' },
            { term: 'Orienteering', meaning: 'Finding your way around a course using a map and compass.' },
          ],
          flashcards: [
            fc('What is a tactic?', 'A plan or decision used to gain an advantage during a game.'),
            fc('What is orienteering?', 'Moving around a course using a map and compass to find checkpoints.'),
          ],
          pages: [
            pg('ks3-pe-sports-1', 'teach', 'Skills, tactics and adventure', {
              tutorLine: "Sport is not only about running faster. Good players master skills and think tactically.",
              blocks: [
                p('A **technique** is how you perform a skill: for example, a football push pass with the inside of the foot, a netball shoulder pass, or a badminton overhead clear. Good technique has clear preparation, action and follow-through.'),
                p('A **tactic** is a decision or plan you use in a game. **Attacking tactics** aim to score: creating space, passing quickly and using width. **Defensive tactics** aim to stop the other team: marking a player, covering space and staying goal-side.'),
                ul(['**Team sports** (football, netball, hockey): communication, marking and creating space.', '**Individual sports** (athletics, badminton, tennis): pacing, consistency and choosing the right shot.', '**Outdoor and adventurous activities**: orienteering, climbing, canoeing, team problem-solving challenges.']),
                key('In outdoor activities, safety comes first: follow instructions, check the weather, know the route and work as a team.', 'Safety'),
                tip('Outdoor and adventurous activities build confidence, communication and trust. Reflect on what your team did well and what you would change.', 'Tip'),
              ],
            }),
            pg('ks3-pe-sports-2', 'example', 'Using tactics and finding the way', {
              blocks: [
                eg('Use a two-on-one attack in football', ['The player with the ball dribbles towards the defender.', 'One teammate moves wide to create space.', 'If the defender comes towards the ball, pass to the free teammate.', 'The free player shoots on goal.'], 'Draw the defender, then pass into space.'),
                eg('Plan a simple orienteering leg', ['Match the map symbols to the landmarks around you.', 'Hold the compass flat and line the map up with north.', 'Walk on the bearing and count your steps to the checkpoint.'], 'Use map, compass and landmarks to find the checkpoint.'),
                tip('Tactics work best when everyone knows the plan before play starts. Talk, point and listen.', 'Tip'),
              ],
            }),
            pg('ks3-pe-sports-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-pe-sports-p1', 'What is a tactic?', ['A type of shoe', 'A plan used to gain an advantage in a game', 'A warm-up exercise', 'A kind of whistle'], 1, 'A **tactic** is a plan or decision that helps you gain an advantage in a game.'),
                tf('xq-ks3-pe-sports-p2', 'Marking an opponent is an example of a defensive tactic.', true, '**Marking** an opponent stops them receiving the ball, so it is a defensive tactic.'),
                fill('xq-ks3-pe-sports-p3', 'Finding your way around a course with a map and compass is called [[1]].', [['orienteering']], '**Orienteering** is an outdoor activity where you find checkpoints using a map and compass.'),
              ],
            }),
            pg('ks3-pe-sports-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-pe-sports-q1', 'In a two-on-one attack, what should the player with the ball do?', ['Always shoot immediately from far away', 'Draw the defender and pass to the free teammate', 'Turn back towards own goal', 'Stop and wait without moving'], 1, 'In a two-on-one, drawing the defender creates space for the free teammate, who can then shoot.'),
                match('xq-ks3-pe-sports-q2', 'Match each activity to its type.', ['Badminton', 'Netball', 'Canoeing'], ['Outdoor and adventurous', 'Individual sport', 'Team sport'], [1, 2, 0], '**Badminton** is an individual sport, **netball** is a team sport and **canoeing** is an outdoor and adventurous activity.'),
                fill('xq-ks3-pe-sports-q3', 'A plan to gain an advantage during a game is a [[1]].', [['tactic', 'strategy']], 'A **tactic** is a plan used to gain an advantage during a game.'),
              ],
              blocks: [key('Technique is how you perform a skill; tactics are plans for attack and defence. Outdoor activities build teamwork, confidence and safety awareness.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Sports and outdoor activity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-pe-sports-c1', 'Which of these is a safety rule for outdoor activity?', ['Ignore the weather forecast', 'Follow instructions and know the route', 'Go off alone without telling anyone', 'Wear no suitable clothing'], 1, 'Outdoor safety means following instructions, knowing the route, checking the weather and wearing suitable clothing.'),
          tf('xq-ks3-pe-sports-c2', 'Creating space is an attacking tactic.', true, 'Moving into space makes it easier to receive the ball and create a scoring chance, so it is an attacking tactic.'),
          fill('xq-ks3-pe-sports-c3', 'In orienteering, you use a map and a [[1]] to find your way.', [['compass']], 'A **compass** shows direction so you can follow a bearing on the map.'),
          match('xq-ks3-pe-sports-c4', 'Match each skill to its sport.', ['Push pass', 'Shoulder pass', 'Overhead clear'], ['Badminton', 'Football', 'Netball'], [1, 2, 0], 'The **push pass** is a football skill, the **shoulder pass** is used in netball and the **overhead clear** is a badminton shot.'),
        ],
      },
      booster: [
        mcq('xq-ks3-pe-sports-b1', 'Which of these is an individual sport?', ['Football', 'Hockey', 'Tennis', 'Netball'], 2, '**Tennis** can be played by one player against one player, so it is an individual sport. The others are team sports.'),
        tf('xq-ks3-pe-sports-b2', 'Outdoor and adventurous activities cannot help build teamwork.', false, 'Outdoor and adventurous activities often need planning, trust and communication, so they build teamwork.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-dt',
    topic: {
      id: 'ks3-dt-design',
      title: 'Designing and making',
      strand: 'Design',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Turn a design problem into design criteria, develop and test a design idea, and select materials, tools and processes safely.',
      objectives: ['Identify and solve design problems, developing design criteria.', 'Select and use materials, tools and processes safely.'],
      lessons: [
        {
          id: 'xl-ks3-dt-design',
          title: 'From problem to product: designing and making',
          subtitle: 'Design criteria, ideas, materials and safe making',
          objective: 'Turn a design problem into design criteria, develop a design idea, and select materials, tools and processes safely.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Design criteria', meaning: 'The list of requirements a successful product must meet.' },
            { term: 'Prototype', meaning: 'A first working model used to test an idea.' },
            { term: 'Evaluate', meaning: 'Judge how well a product meets its design criteria.' },
          ],
          flashcards: [
            fc('What is a design criterion?', 'A requirement that a successful product must meet.'),
            fc('Why make a prototype?', 'To test and improve a design idea before making the final product.'),
          ],
          pages: [
            pg('ks3-dt-design-1', 'teach', 'The design process', {
              tutorLine: "Hello, I'm Sketch! Good products start with a clear problem and a careful plan.",
              blocks: [
                p('Designers follow a **design process**: identify the problem, research, write **design criteria**, generate ideas, develop a chosen idea, make a **prototype**, test and evaluate, then improve.'),
                p('**Design criteria** are the requirements the product must meet. Good criteria are specific and measurable: instead of "it must be strong", write "it must hold at least 2 kg without breaking". Think about the user, the purpose, safety, cost, materials and appearance. A helpful checklist is **ACCESSFM**: Aesthetics, Cost, Customer, Environment, Size, Safety, Function, Materials.'),
                ul(['**Generating ideas**: sketch several different solutions, label parts and add notes.', '**Choosing materials**: compare properties such as strength, weight, cost, workability and sustainability.', '**Safe making**: wear safety glasses for cutting and drilling, tie back long hair, use sharp tools away from your body and follow the machine rules.']),
                key('Tools and processes must suit the material: a tenon saw for wood, a hacksaw for metal, a craft knife with a safety ruler for card. Choose the right tool for the job.', 'Remember'),
                tip('Evaluate against your design criteria, not just your opinion: "It meets the size criterion because it fits in a school bag."', 'Tip'),
              ],
            }),
            pg('ks3-dt-design-2', 'example', 'Criteria for a desk tidy and safe cutting', {
              blocks: [
                eg('Write design criteria for a desk tidy', ['Purpose: hold pens, pencils and a ruler.', 'Size: no wider than 12 cm so it fits on a desk.', 'Cost: made from waste card and less than £2 of new materials.', 'Appearance: bright colours to encourage children to use it.'], 'A clear list the design can be judged against.'),
                eg('Make safely with a coping saw', ['Clamp the wood firmly in a vice.', 'Wear safety glasses and tie back hair.', 'Cut with smooth, steady strokes on the waste side of the line.', 'Smooth the edges with glasspaper.'], 'A straight cut, made safely with the waste side removed.'),
                tip('Always mark a waste side when cutting: the saw blade removes material, so cut slightly outside your line.', 'Tip'),
              ],
            }),
            pg('ks3-dt-design-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-dt-design-p1', 'Which is the best design criterion?', ['It must be nice.', 'It must hold 2 kg without breaking.', 'It should be good.', 'It must be a thing.'], 1, 'A good design criterion is specific and measurable. "Hold 2 kg without breaking" can be tested; "nice" cannot.'),
                tf('xq-ks3-dt-design-p2', 'Safety glasses should be worn when cutting and drilling.', true, 'Safety glasses protect the eyes from flying chips and dust during cutting and drilling.'),
                fill('xq-ks3-dt-design-p3', 'A first working model used to test a design idea is called a [[1]].', [['prototype']], 'A **prototype** is a first model made to test and improve an idea.'),
              ],
            }),
            pg('ks3-dt-design-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-dt-design-q1', 'Which tool is best for cutting a metal rod?', ['Tenon saw', 'Hacksaw', 'Craft knife', 'Glasspaper'], 1, 'A **hacksaw** has fine teeth and a frame made for cutting metal.'),
                match('xq-ks3-dt-design-q2', 'Match each word to its meaning.', ['Design criteria', 'Prototype', 'Evaluate'], ['Judge how well the product meets the criteria', 'Requirements a product must meet', 'A first model to test an idea'], [1, 2, 0], '**Design criteria** = requirements a product must meet, **prototype** = a first model to test an idea, **evaluate** = judge how well it meets the criteria.'),
                fill('xq-ks3-dt-design-q3', 'Tying back long hair is an important [[1]] rule in the workshop.', [['safety']], 'Tying back long hair is a workshop **safety** rule because loose hair can catch in tools and machines.'),
              ],
              blocks: [key('Follow the design process: clear criteria, sketched ideas, the right material and tool, safe making, and evaluation against the criteria.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Designing and making',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-dt-design-c1', 'Why do designers make a prototype first?', ['To waste materials', 'To test and improve the idea before the final product', 'To avoid drawing', 'To finish more quickly with no plan'], 1, 'A **prototype** lets the designer test the idea, spot problems and improve it before making the final product.'),
          tf('xq-ks3-dt-design-c2', 'Design criteria should be specific and measurable.', true, 'Specific, measurable criteria can be tested, so the designer can judge whether the product is a success.'),
          fill('xq-ks3-dt-design-c3', 'The checklist that prompts Aesthetics, Cost, Customer, Environment, Size, Safety, Function and Materials is called [[1]].', [['accessfm']], '**ACCESSFM** is a checklist used to write design criteria.'),
          match('xq-ks3-dt-design-c4', 'Match each material to a tool used to cut it.', ['Wood', 'Metal', 'Card'], ['Hacksaw', 'Craft knife', 'Tenon saw'], [2, 0, 1], '**Wood** is cut with a tenon saw, **metal** with a hacksaw and **card** with a craft knife.'),
        ],
      },
      booster: [
        mcq('xq-ks3-dt-design-b1', 'What should a designer do before generating ideas?', ['Start cutting materials', 'Research the problem and write design criteria', 'Sell the product', 'Throw away the brief'], 1, 'Designers **research the problem** and write **design criteria** first, so ideas meet the user\'s needs.'),
        tf('xq-ks3-dt-design-b2', 'You should evaluate a finished product against the design criteria.', true, 'Evaluation checks the finished product against the design criteria to see what worked and what could improve.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-dt',
    topic: {
      id: 'ks3-dt-knowledge',
      title: 'Materials, systems and food',
      strand: 'Technical knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain properties of materials, how simple mechanisms and electronic systems work, and cook safely and hygienically.',
      objectives: ['Understand materials, mechanical systems and electronics.', 'Cook a repertoire of savoury and sweet dishes.'],
      lessons: [
        {
          id: 'xl-ks3-dt-knowledge',
          title: 'Materials, mechanisms and food',
          subtitle: 'Properties, mechanical systems, electronics and cooking',
          objective: 'Describe properties of common materials, explain simple mechanical and electronic systems, and cook safely and hygienically.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Lever', meaning: 'A simple mechanism that turns around a fixed point to move a load.' },
            { term: 'Gear', meaning: 'A toothed wheel that turns another gear and can change speed or direction.' },
            { term: 'Cam', meaning: 'A rotating shape that turns motion into back-and-forth movement.' },
          ],
          flashcards: [
            fc('What does a lever do?', 'It turns around a fixed point called the fulcrum to move a load.'),
            fc('Name three parts of a simple electronic system.', 'Input, process and output.'),
          ],
          pages: [
            pg('ks3-dt-knowledge-1', 'teach', 'Materials, mechanisms and food', {
              tutorLine: "Materials and mechanisms are all around us. Let's see how they work, and then look at cooking.",
              blocks: [
                p('**Materials** are chosen for their properties. **Wood** is strong and easy to work with tools; **metal** is strong and conducts heat and electricity; **plastics** are light, waterproof and can be moulded; **smart materials** change in response to a condition (for example, thermochromic pigment changes colour with temperature).'),
                table(['Mechanism', 'What it does', 'Example'], [['Lever', 'Moves a load around a fulcrum', 'Scissors, wheelbarrow'], ['Linkage', 'Transfers movement from one place to another', 'Bicycle brake'], ['Gear', 'Transfers rotation and changes speed or direction', 'Bicycle gears, hand drill'], ['Cam', 'Turns rotation into back-and-forth motion', 'Engine valve']]),
                p('**Simple electronic systems** have three parts: **input** (switch, light sensor, thermistor), **process** (a circuit or microcontroller) and **output** (lamp, buzzer, motor). A **series** circuit has one path; if one bulb breaks, the circuit stops. A **parallel** circuit has separate paths.'),
                p('In **food**, cook safely and hygienically: wash your hands, tie back hair, use separate boards for raw meat and ready-to-eat food, and cook food until piping hot. The **Eatwell Guide** shows a balanced diet: fruit and vegetables, starchy carbohydrates, proteins, dairy, and small amounts of oils and spreads. Cooking methods include boiling, steaming, baking, grilling and frying.'),
                key('In a mechanism, the **effort** is the force you apply, the **load** is what moves, and the **fulcrum** is the pivot.', 'Remember'),
              ],
            }),
            pg('ks3-dt-knowledge-2', 'example', 'Systems in action and a balanced dish', {
              blocks: [
                eg('Identify input, process and output', ['A light-sensitive night light: the light sensor is the input.', 'A circuit board that switches the lamp is the process.', 'The LED lamp is the output.'], 'Input → process → output.'),
                eg('Plan a balanced savoury dish', ['Choose a protein: chicken, beans or eggs.', 'Add vegetables and a starchy carbohydrate such as rice or pasta.', 'Cook the chicken until piping hot throughout and check it is no longer pink.', 'Serve with herbs and a little seasoning.'], 'A chicken and vegetable stir-fry with rice.'),
                tip('Do not cross-contaminate: use a different board and knife for raw meat and for salad or cooked food.', 'Tip'),
              ],
            }),
            pg('ks3-dt-knowledge-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks3-dt-knowledge-p1', 'Which material conducts electricity well and is used for wires?', ['Wood', 'Metal', 'Card', 'Foam'], 1, '**Metal** conducts electricity well, which is why wires are made from metals such as copper.'),
                tf('xq-ks3-dt-knowledge-p2', 'A cam turns rotation into back-and-forth movement.', true, 'A **cam** is an off-centre rotating shape that pushes a follower back and forth.'),
                fill('xq-ks3-dt-knowledge-p3', 'In a lever, the fixed point it turns around is called the [[1]].', [['fulcrum', 'pivot']], 'The **fulcrum** (or pivot) is the fixed point a lever turns around.'),
              ],
            }),
            pg('ks3-dt-knowledge-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-dt-knowledge-q1', 'If one bulb breaks in a series circuit, what happens to the other bulbs?', ['They stay on', 'They go off because the circuit is broken', 'They get brighter', 'They change colour'], 1, 'A **series** circuit has only one path. If it breaks at one bulb, no current flows and all the bulbs go off.'),
                match('xq-ks3-dt-knowledge-q2', 'Match each part of an electronic system to an example.', ['Input', 'Process', 'Output'], ['Buzzer', 'Light sensor', 'Microcontroller'], [1, 2, 0], '**Input** = light sensor, **process** = microcontroller, **output** = buzzer.'),
                fill('xq-ks3-dt-knowledge-q3', 'A toothed wheel that turns another wheel and can change speed is a [[1]].', [['gear']], 'A **gear** is a toothed wheel that meshes with another gear to transfer rotation and change speed or direction.'),
              ],
              blocks: [key('Choose materials for their properties. Mechanisms change movement. Electronic systems have input, process and output. Cook hygienically and balance your diet.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Materials, systems and food',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-dt-knowledge-c1', 'Which is a correct hygiene rule when cooking?', ['Use the same board for raw meat and salad', 'Wash hands before cooking', 'Leave raw meat out of the fridge all day', 'Taste food with the same spoon you stir with, every time'], 1, 'Washing hands before cooking stops germs spreading to food. Raw meat needs a separate board and must be kept chilled.'),
          tf('xq-ks3-dt-knowledge-c2', 'A parallel circuit has separate paths so one bulb can work when another breaks.', true, 'In a **parallel** circuit each bulb has its own path, so a broken bulb does not stop the others.'),
          fill('xq-ks3-dt-knowledge-c3', 'Smart pigments that change colour with temperature are called [[1]] pigments.', [['thermochromic']], '**Thermochromic** pigments change colour as the temperature changes.'),
          match('xq-ks3-dt-knowledge-c4', 'Match each material to a typical property.', ['Plastic', 'Metal', 'Wood'], ['Strong and easy to saw and sand', 'Light and waterproof', 'Strong and conducts heat'], [1, 2, 0], '**Plastic** is light and waterproof, **metal** is strong and conducts heat, **wood** is strong and easy to saw and sand.'),
        ],
      },
      booster: [
        mcq('xq-ks3-dt-knowledge-b1', 'Which food group do beans, eggs and fish belong to?', ['Fruit and vegetables', 'Protein', 'Dairy', 'Oils and spreads'], 1, 'Beans, pulses, fish, eggs and meat are **protein** foods, which the body uses for growth and repair.'),
        tf('xq-ks3-dt-knowledge-b2', 'A linkage transfers movement from one place to another.', true, 'A **linkage** uses rods or levers joined together to move force or motion from one place to another, such as in a bicycle brake.'),
      ],
    },
  },
];
