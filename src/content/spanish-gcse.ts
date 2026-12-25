import { course, eg, fc, fill, key, match, mcq, p, pg, REVIEW_DATE, table, tf, tip, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-spanish', 'edexcel-gcse-spanish'];
const SPEC_REFS = (aqa: string, edexcel: string) => ({ 'aqa-gcse-spanish': aqa, 'edexcel-gcse-spanish': edexcel });

export const engKs4Spanish: Course = course({
  id: 'eng-ks4-spanish',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'spanish',
  title: 'GCSE Spanish',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Four lessons for GCSE Spanish: the present tense and opinions, speaking about yourself and future plans, and past, future and other grammar. Mapped to the current AQA (8692) and Pearson Edexcel (1SP1) specifications.',
  tutorId: 'mira',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-spanish-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'gcse-spanish-present-opinions',
      title: 'Present tense and opinions',
      strand: 'Grammar and vocabulary — my life at school and free time',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn to talk about what you do with regular -ar verbs, then give opinions and reasons about school subjects.',
      objectives: [
        'Conjugate regular -ar verbs in the present tense.',
        'Give opinions using me gusta / me gustan and me encanta(n).',
        'Give reasons for opinions using porque + adjective.',
      ],
      skills: ['Grammar patterns', 'Speaking and writing short sentences', 'Listening for gist'],
      specRefs: SPEC_REFS('Present tense: regular verbs; opinions and reasons; school and free time', 'Present tense: regular verbs; opinions and reasons; school and free time'),
      lessons: [
        {
          id: 'spanish-ar-verbs',
          title: 'The present tense of regular -ar verbs',
          subtitle: 'hablar, estudiar, escuchar',
          objective: 'Conjugate regular -ar verbs in the present tense and use them to talk about everyday activities.',
          minutes: 9,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'hablar', meaning: 'to speak' },
            { term: 'estudiar', meaning: 'to study' },
            { term: 'escuchar', meaning: 'to listen' },
            { term: 'trabajar', meaning: 'to work' },
            { term: 'Verb ending (inflection)', meaning: 'The letters added to the stem that show who does the action.' },
          ],
          flashcards: [fc('Conjugate hablar in the present tense.', 'hablo, hablas, habla, hablamos, habláis, hablan'), fc('How do you say “I study Spanish”?', 'Estudio español.'), fc('What is the stem of trabajar?', 'trabaj-')],
          pages: [
            pg('sp1-p1', 'teach', 'One pattern, many verbs', {
              tutorLine: '¡Hola! I’m Mira. Spanish verbs follow clear patterns. Learn one pattern and you can use hundreds of verbs.',
              blocks: [
                p('In Spanish, verbs change their endings to show **who** is doing the action. For regular **-ar** verbs, remove -ar to find the **stem**, then add the ending for the person.'),
                table(['Pronoun', 'Ending', 'hablar (to speak)', 'Meaning'], [['yo', '-o', 'hablo', 'I speak'], ['tú', '-as', 'hablas', 'you speak (informal)'], ['él / ella / usted', '-a', 'habla', 'he / she speaks, you speak (formal)'], ['nosotros / nosotras', '-amos', 'hablamos', 'we speak'], ['vosotros / vosotras', '-áis', 'habláis', 'you all speak'], ['ellos / ellas / ustedes', '-an', 'hablan', 'they speak, you all speak']]),
                key('Find the stem (habl-), then add -o, -as, -a, -amos, -áis or -an.', 'The pattern'),
                p('The same endings work with other regular -ar verbs: **estudiar** (to study) → estudio, estudias, estudia…; **escuchar** (to listen) → escucho, escuchas…; **trabajar** (to work) → trabajo, trabajas…'),
              ],
            }),
            pg('sp1-p2', 'example', 'Using the pattern', {
              blocks: [
                eg('Nosotros escuchamos música.', ['Verb: escuchar (to listen).', 'Stem: escuch-.', 'Nosotros takes -amos → escuchamos.', 'Meaning: We listen to music.'], 'escuchamos = we listen'),
                eg('¿Estudias español?', ['Verb: estudiar. Stem: estudi-.', 'Tú takes -as → estudias.', 'Meaning: Do you study Spanish?'], 'estudias = you study'),
                tip('The pronoun (yo, tú, él…) is often dropped in Spanish because the verb ending already shows who is doing the action. “Hablo español” means “I speak Spanish”.', 'Good to know'),
              ],
            }),
            pg('sp1-p3', 'practice', 'Your turn', {
              questions: [
                fill('sp1-p1q', 'Complete with the correct form of hablar.', 'Yo [[1]] español.', [['hablo']], 'For yo, add -o to the stem habl-: hablo.'),
                mcq('sp1-p2q', 'Choose the correct form: Nosotros ___ música en clase.', ['escuchamos', 'escucho', 'escucha', 'escucháis'], 0, 'Nosotros takes the ending -amos: escuchamos.'),
                match('sp1-p3q', 'Match each pronoun to its -ar verb ending.', ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'], ['-amos', '-o', '-an', '-as', '-áis', '-a'], [1, 3, 5, 0, 4, 2], 'yo → -o, tú → -as, él/ella → -a, nosotros → -amos, vosotros → -áis, ellos/ellas → -an.'),
              ],
            }),
            pg('sp1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('sp1-q1', 'For regular -ar verbs, the ending -o means “I”.', true, 'Yo hablo, yo estudio, yo trabajo: the ending -o means “I”.'),
                fill('sp1-q2', 'Complete with the correct form of trabajar.', 'Tú [[1]] mucho.', [['trabajas']], 'Tú takes the ending -as: trabajas.'),
              ],
              blocks: [key('Remove -ar to find the stem. Add -o, -as, -a, -amos, -áis, -an for yo, tú, él/ella, nosotros, vosotros, ellos/ellas.', 'Remember')],
            }),
          ],
        },
        {
          id: 'spanish-opinions',
          title: 'Opinions and reasons',
          subtitle: 'Me gusta… porque…',
          objective: 'Give opinions about school subjects and free-time activities using me gusta(n), me encanta(n) and reasons with porque.',
          minutes: 9,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Me gusta…', meaning: 'I like… (followed by a singular noun or an infinitive)' },
            { term: 'Me gustan…', meaning: 'I like… (followed by a plural noun)' },
            { term: 'Me encanta(n)…', meaning: 'I love…' },
            { term: 'No me gusta nada…', meaning: 'I don’t like… at all' },
            { term: 'porque', meaning: 'because' },
            { term: 'divertido / aburrido', meaning: 'fun / boring' },
            { term: 'interesante / difícil', meaning: 'interesting / difficult' },
          ],
          flashcards: [fc('How do you say “I like maths because it is interesting”?', 'Me gusta las matemáticas? No — “Me gustan las matemáticas porque son interesantes.” For a singular subject: “Me gusta el inglés porque es interesante.”'), fc('When do you use “me gustan”?', 'Before a plural noun, e.g. me gustan los animales.'), fc('What does “porque” mean?', 'because')],
          pages: [
            pg('sp2-p1', 'teach', 'Liking and loving', {
              tutorLine: 'Now let’s share what you like. In Spanish, the verb changes with what you are talking about.',
              blocks: [
                p('Use **me gusta** with a singular noun or an infinitive: *Me gusta el inglés.* (I like English.) *Me gusta leer.* (I like reading.)'),
                p('Use **me gustan** with a plural noun: *Me gustan las ciencias.* (I like science.) *Me gustan los animales.* (I like animals.)'),
                table(['Spanish', 'English'], [['Me gusta la música.', 'I like music.'], ['Me gustan las matemáticas.', 'I like maths.'], ['Me encanta el español.', 'I love Spanish.'], ['Me encantan los deportes.', 'I love sports.'], ['No me gusta nada el arte.', 'I don’t like art at all.']]),
                key('The subject decides the form: singular → me gusta / me encanta; plural → me gustan / me encantan.', 'Watch the endings'),
              ],
            }),
            pg('sp2-p2', 'teach', 'Giving reasons', {
              blocks: [
                p('Add **porque** (because) and a reason to make your opinion stronger. Adjectives change to match the noun:'),
                table(['Reason (singular)', 'Reason (plural)', 'English'], [['porque es divertido', 'porque son divertidos', 'because it is / they are fun'], ['porque es aburrido', 'porque son aburridos', 'because it is / they are boring'], ['porque es interesante', 'porque son interesantes', 'because it is / they are interesting'], ['porque es difícil', 'porque son difíciles', 'because it is / they are difficult'], ['porque es fácil', 'porque son fáciles', 'because it is / they are easy']]),
                eg('Me gusta el inglés porque es interesante.', ['Opinion: Me gusta el inglés (singular → gusta).', 'Reason: porque es interesante (singular → es).'], 'I like English because it is interesting.'),
                eg('Me gustan las ciencias porque son divertidas.', ['Opinion: Me gustan las ciencias (plural → gustan).', 'Reason: porque son divertidas (plural → son + -s on the adjective).'], 'I like science because it is fun.'),
                tip('To give a more advanced answer, add a second reason: “porque es interesante y divertido”.', 'Stretch yourself'),
              ],
            }),
            pg('sp2-p3', 'practice', 'Your turn', {
              questions: [
                mcq('sp2-p1q', 'Which sentence means “I like English because it is interesting”?', ['Me gusta el inglés porque es interesante.', 'Me gusta el inglés porque es aburrido.', 'No me gusta el inglés porque es interesante.', 'Me gustan el inglés porque es interesante.'], 0, '“Me gusta el inglés porque es interesante” uses gusta (singular) and the correct adjective.'),
                fill('sp2-p2q', 'Complete with the correct form of gustar.', 'Me [[1]] los animales.', [['gustan']], '“Los animales” is plural, so use me gustan.'),
                written('sp2-p3q', 'Write two Spanish sentences saying what school subjects you like or dislike and why.', 2, [
                  { text: 'A correct opinion phrase such as “me gusta”, “me gustan”, “me encanta”, “no me gusta”.', accepted: ['me gusta', 'me gustan', 'me encanta', 'me encantan', 'no me gusta', 'no me gustan'] },
                  { text: 'A reason using “porque” with an adjective (es/son divertido/a/os/as, aburrido/a/os/as, interesante/s, difícil/es, fácil/es).', accepted: ['porque', 'divertid', 'aburrid', 'interesante', 'dificil', 'difícil', 'facil', 'fácil'] },
                ], 'Me gustan las matemáticas porque son interesantes y divertidas. No me gusta el arte porque es aburrido.', 'Use “Me gusta(n) … porque es/son …” for each sentence.', { hint: 'Singular subject → gusta + es; plural subject → gustan + son.' }),
              ],
            }),
            pg('sp2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('sp2-q1', 'Use “me gustan” with a plural noun.', true, 'Me gustan is used before plural nouns: me gustan los deportes.'),
                mcq('sp2-q2', 'How do you say “because it is difficult”?', ['porque es difícil', 'porque es fácil', 'porque son difíciles', 'porque estoy difícil'], 0, '“porque es difícil” means “because it is difficult”.'),
              ],
              blocks: [key('Me gusta(n) + noun. Add porque + reason. Match es/son and the adjective to singular or plural.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Present tense and opinions checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          fill('spcp-1', 'Complete with the correct form of estudiar.', 'Yo [[1]] español.', [['estudio']], 'For yo, add -o to the stem estudi-: estudio.'),
          mcq('spcp-2', 'Which form is correct? Ella ___ en un colegio.', ['trabaja', 'trabajo', 'trabajan', 'trabajas'], 0, 'Ella takes the ending -a: trabaja.'),
          match('spcp-3', 'Match each pronoun to its -ar ending.', ['nosotros', 'ellos / ellas', 'tú', 'vosotros'], ['-an', '-amos', '-áis', '-as'], [1, 0, 3, 2], 'nosotros → -amos; ellos/ellas → -an; tú → -as; vosotros → -áis.'),
          mcq('spcp-4', 'Which sentence means “I love sports”?', ['Me encantan los deportes.', 'Me encanta los deportes.', 'Me gustan el deporte.', 'No me gustan los deportes.'], 0, '“Los deportes” is plural, so me encantan is correct.'),
          fill('spcp-5', 'Complete with the correct form of gustar.', 'Me [[1]] la música.', [['gusta']], '“La música” is singular, so use me gusta.'),
          mcq('spcp-6', 'Which sentence is correct Spanish for “I don’t like art because it is boring”?', ['No me gusta el arte porque es aburrido.', 'No me gusta el arte porque es divertido.', 'No me gustan el arte porque es aburrido.', 'Me gusta nada el arte porque es aburrido.'], 0, '“No me gusta el arte porque es aburrido” is correct: singular noun → gusta, singular adjective → aburrido.'),
          tf('spcp-7', 'The pronoun “nosotros” takes the ending -amos for regular -ar verbs.', true, 'Nosotros hablamos, nosotros estudiamos, nosotros trabajamos.'),
          written('spcp-8', 'Write a short paragraph in Spanish (2–3 sentences) about a school subject you like and a subject you dislike. Give a reason for each.', 4, [
            { text: 'An opinion with me gusta / me gustan / me encanta / no me gusta.', accepted: ['me gusta', 'me gustan', 'me encanta', 'me encantan', 'no me gusta', 'no me gustan'] },
            { text: 'A subject name in Spanish (el inglés, las matemáticas, la música, el arte, las ciencias, el español…).', accepted: ['ingles', 'inglés', 'matematicas', 'matemáticas', 'musica', 'música', 'arte', 'ciencias', 'espanol', 'español', 'historia', 'geografia', 'geografía', 'educacion', 'educación', 'fisica', 'física', 'tecnologia', 'tecnología'] },
            { text: 'A reason using porque.', accepted: ['porque'] },
            { text: 'A correct reason adjective: divertido/a, aburrido/a, interesante, difícil, fácil.', accepted: ['divertid', 'aburrid', 'interesante', 'dificil', 'difícil', 'facil', 'fácil'] },
          ], 'Me gusta el inglés porque es interesante y divertido. No me gustan las matemáticas porque son difíciles. Me encanta la música porque es fácil.', 'Mention two subjects, an opinion for each and a reason with “porque”. Check es/son and the adjective endings.', { hint: 'Singular: “Me gusta el arte porque es divertido.” Plural: “Me gustan las ciencias porque son interesantes.”' }),
        ],
      },
      booster: [
        mcq('spb-1', 'How do you say “I speak Spanish”?', ['Hablo español.', 'Hablas español.', 'Habla español.', 'Hablan español.'], 0, 'For yo, hablar becomes hablo: Hablo español.'),
        fill('spb-2', 'Complete: Yo [[1]] música. (escuchar)', [['escucho']], 'Escuchar → stem escuch- + -o = escucho.'),
        mcq('spb-3', 'What does “me gustan” need after it?', ['A plural noun', 'A singular noun only', 'A verb in the infinitive only', 'An adjective only'], 0, 'Me gustan goes with a plural noun, such as los animales.'),
        fill('spb-4', 'Complete: Me gusta el inglés [[1]] es interesante.', [['porque']], '“Porque” means “because”.'),
      ],
    },
    {
      id: 'gcse-spanish-themes',
      title: 'GCSE Spanish themes: identity, local area, school and future plans',
      strand: 'Themes and vocabulary',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk and write about yourself, your family, free time, school, where you live and your plans for the future.',
      objectives: [
        'Talk about identity, family, free time, school, local area and future plans.',
        'Understand spoken and written Spanish on these themes.',
      ],
      skills: ['Describing yourself and others', 'Talking about the future', 'Giving opinions with reasons'],
      specRefs: SPEC_REFS('Themes: people and lifestyle; popular culture; communication and the world around us', 'Themes: identity and culture; local area, holiday and travel; school; future aspirations'),
      lessons: [
        {
          id: 'g4s-themes-identity-plans',
          title: 'Talking about yourself and your plans',
          subtitle: 'Family, school, free time and the future',
          objective: 'Describe yourself, your school and free time, and talk about future plans using ir a, querer and me gustaría.',
          minutes: 10,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Me llamo…', meaning: 'My name is…' },
            { term: 'Vivo en…', meaning: 'I live in…' },
            { term: 'Tengo … años', meaning: 'I am … years old' },
            { term: 'En mi tiempo libre…', meaning: 'In my free time…' },
            { term: 'Voy a + infinitive', meaning: 'I am going to… (near future)' },
            { term: 'Me gustaría + infinitive', meaning: 'I would like to…' },
          ],
          flashcards: [
            fc('How do you say “I am fifteen years old”?', 'Tengo quince años.'),
            fc('How do you say “I am going to study science”?', 'Voy a estudiar ciencias.'),
            fc('How do you say “I would like to live in Spain”?', 'Me gustaría vivir en España.'),
          ],
          pages: [
            pg('g4s-th-p1', 'teach', 'Who you are and where you live', {
              tutorLine: '¡Hola! In this lesson we put the GCSE themes together: you, your family, school, free time and your plans.',
              blocks: [
                p('GCSE speaking and writing tasks often start with **you**. Learn a few reliable sentence starters and you can answer many questions at once.'),
                table(['Spanish', 'English'], [
                  ['Me llamo Ana y tengo dieciséis años.', 'My name is Ana and I am sixteen years old.'],
                  ['Vivo en Manchester con mi familia.', 'I live in Manchester with my family.'],
                  ['Mi instituto es grande y moderno.', 'My school is big and modern.'],
                  ['En mi tiempo libre juego al fútbol y escucho música.', 'In my free time I play football and listen to music.'],
                  ['Mi asignatura favorita es el español porque es interesante.', 'My favourite subject is Spanish because it is interesting.'],
                ]),
                key('A strong answer gives a fact, an opinion and a reason: “Me gusta mi instituto porque los profesores son simpáticos.”', 'Build longer answers'),
                tip('Use **tengo** for age: “Tengo quince años” means “I am fifteen years old”, not “I have fifteen years”.', 'Age'),
              ],
            }),
            pg('g4s-th-p2', 'teach', 'Talking about the future', {
              blocks: [
                p('Use the **near future** to say what you are going to do: **ir** (to go) + **a** + infinitive.'),
                table(['Person', 'ir', 'Example', 'English'], [
                  ['yo', 'voy', 'Voy a estudiar ciencias.', 'I am going to study science.'],
                  ['tú', 'vas', '¿Vas a salir este fin de semana?', 'Are you going to go out this weekend?'],
                  ['él / ella', 'va', 'Ella va a trabajar en un hospital.', 'She is going to work in a hospital.'],
                  ['nosotros / nosotras', 'vamos', 'Vamos a viajar a España.', 'We are going to travel to Spain.'],
                  ['ellos / ellas', 'van', 'Van a aprender francés.', 'They are going to learn French.'],
                ]),
                p('You can also use **querer** (to want) and **me gustaría** (I would like) with an infinitive: *Quiero ser médico.* (I want to be a doctor.) *Me gustaría vivir cerca del mar.* (I would like to live near the sea.)'),
                eg('¿Qué vas a hacer después del instituto?', ['Read the question: it asks about plans after school.', 'Choose a phrase: “Voy a estudiar…” or “Me gustaría trabajar…”.', 'Add a reason: “porque me gustan las ciencias”.', 'Full answer: Voy a estudiar ciencias porque me gustan mucho.'], 'Voy a estudiar ciencias porque me gustan mucho.'),
                tip('“Me gustaría” is followed by an infinitive: “Me gustaría viajar a México.”', 'Polite plans'),
              ],
            }),
            pg('g4s-th-p3', 'practice', 'Your turn', {
              tutorLine: 'Now use the phrases to talk about yourself. Check your spelling and accents.',
              questions: [
                fill('g4s-th-p1q', 'Complete with the correct form of vivir.', 'Yo [[1]] en Madrid con mi familia.', [['vivo']], 'For yo, regular -ir verbs end in -o: vivo.'),
                mcq('g4s-th-p2q', 'Which sentence means “I am going to study Spanish next year”?', ['El año que viene voy a estudiar español.', 'El año pasado estudié español.', 'El año que viene estudio español ayer.', 'Me gusta estudiar español el año que viene.'], 0, '“El año que viene” means next year, and voy a + infinitive gives the near future.'),
                match('g4s-th-p3q', 'Match each Spanish phrase to its English meaning.', ['Me llamo Lucía.', 'Vivo en Cardiff.', 'En mi tiempo libre leo.', 'Me gustaría ser profesora.'], ['I live in Cardiff.', 'I would like to be a teacher.', 'My name is Lucía.', 'In my free time I read.'], [2, 0, 3, 1], 'Me llamo → My name is; Vivo en → I live in; En mi tiempo libre leo → In my free time I read; Me gustaría ser profesora → I would like to be a teacher.'),
                written('g4s-th-p4q', 'Write two Spanish sentences about yourself: one about your free time and one about a future plan.', 2, [
                  { text: 'A free-time activity in Spanish, e.g. “En mi tiempo libre juego al fútbol”.', accepted: ['tiempo libre', 'juego', 'jugar', 'escucho', 'escuchar', 'leo', 'leer', 'veo', 'salgo', 'salir', 'practico'] },
                  { text: 'A future plan using “voy a + infinitive”, “quiero + infinitive” or “me gustaría + infinitive”.', accepted: ['voy a', 'quiero', 'me gustaría', 'me gustaria', 'vas a', 'vamos a'] },
                ], 'En mi tiempo libre juego al fútbol y escucho música. El año que viene voy a estudiar ciencias porque me gustan mucho.', 'Use “En mi tiempo libre…” for the first sentence and “Voy a…” or “Me gustaría…” for the second.', { hint: 'Free time: “En mi tiempo libre…”. Future: “El año que viene voy a…”' }),
              ],
            }),
            pg('g4s-th-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4s-th-q1', '“Me gustaría vivir en España” means “I would like to live in Spain”.', true, 'Me gustaría + infinitive expresses a wish: I would like to live in Spain.'),
                fill('g4s-th-q2', 'Complete the near future with the correct form of ir.', 'Nosotros [[1]] a viajar en verano.', [['vamos']], 'The nosotros form of ir is vamos: Vamos a viajar.'),
                mcq('g4s-th-q3', 'Which question asks “What do you like doing in your free time?”', ['¿Qué te gusta hacer en tu tiempo libre?', '¿Dónde vives?', '¿Cómo es tu instituto?', '¿Qué vas a hacer mañana?'], 0, '“¿Qué te gusta hacer en tu tiempo libre?” asks what you like doing in your free time.'),
              ],
              blocks: [key('Give a fact, an opinion and a reason. Use ir + a + infinitive for future plans, and me gustaría + infinitive for wishes.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'GCSE Spanish themes checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4s-th-cp1', 'How do you say “I live in Bilbao”?', ['Vivo en Bilbao.', 'Vives en Bilbao.', 'Vive en Bilbao.', 'Vivir en Bilbao.'], 0, 'For yo, vivir becomes vivo: Vivo en Bilbao.'),
          fill('g4s-th-cp2', 'Complete with the correct form of ser.', 'Mi instituto [[1]] muy grande.', [['es']], 'Use es to describe your school: Mi instituto es muy grande.'),
          mcq('g4s-th-cp3', 'Which sentence is about the future?', ['Voy a estudiar arte.', 'Estudié arte.', 'Me gusta el arte.', 'Estoy estudiando arte.'], 0, '“Voy a estudiar” is the near future: I am going to study.'),
          match('g4s-th-cp4', 'Match the Spanish to the English.', ['Tengo quince años.', 'En mi tiempo libre', 'Me gustaría viajar.', 'Mi asignatura favorita'], ['In my free time', 'My favourite subject', 'I am fifteen years old', 'I would like to travel.'], [2, 0, 3, 1], 'Tengo quince años → I am fifteen; En mi tiempo libre → In my free time; Me gustaría viajar → I would like to travel; Mi asignatura favorita → My favourite subject.'),
          written('g4s-th-cp5', 'You are writing to a Spanish penfriend. Write three sentences: where you live, what you like doing in your free time, and what you are going to do after school.', 3, [
            { text: 'Where you live: “Vivo en …”.', accepted: ['vivo en'] },
            { text: 'A free-time activity: “Me gusta…” or “En mi tiempo libre…”.', accepted: ['me gusta', 'tiempo libre', 'juego', 'escucho', 'leo', 'veo'] },
            { text: 'A future plan: “Voy a…”, “Quiero…” or “Me gustaría…”.', accepted: ['voy a', 'quiero', 'me gustaría', 'me gustaria'] },
          ], 'Vivo en Leeds con mi familia. En mi tiempo libre me gusta leer y jugar al baloncesto. El año que viene voy a estudiar informática porque me gustan los ordenadores.', 'Use one sentence for each part of the task.', { hint: 'Vivo en… / En mi tiempo libre… / El año que viene voy a…' }),
        ],
      },
      booster: [
        mcq('g4s-th-b1', 'Which phrase means “I am going to travel”?', ['Voy a viajar.', 'Viajé.', 'Viajo.', 'Me gusta viajar.'], 0, 'Voy a + infinitive is the near future: Voy a viajar.'),
        fill('g4s-th-b2', 'Complete with the correct form of ir.', '¿[[1]] a salir esta noche? (tú)', [['Vas', 'vas']], 'The tú form of ir is vas: ¿Vas a salir esta noche?'),
        fill('g4s-th-b3', 'Write the missing number word.', 'Tengo [[1]] años. (14)', [['catorce']], 'Catorce means fourteen.'),
      ],
    },
    {
      id: 'gcse-spanish-grammar',
      title: 'Spanish grammar: past, future and other tenses',
      strand: 'Grammar',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the preterite and imperfect to talk about the past, the near future for plans, and comparatives, modal verbs and object pronouns.',
      objectives: [
        'Use the preterite, imperfect and near future tenses.',
        'Use comparatives, object pronouns and modal verbs.',
      ],
      skills: ['Choosing the right tense', 'Using time markers', 'Building accurate sentences'],
      specRefs: SPEC_REFS('Grammar: tenses including preterite and near future; grammar requirements', 'Grammar: past, present and future tenses; grammar requirements'),
      lessons: [
        {
          id: 'g4s-tenses-past-future',
          title: 'The preterite and the near future',
          subtitle: 'Talking about the past and the future',
          objective: 'Use the preterite for completed past actions, the imperfect for habitual past actions, and the near future for plans.',
          minutes: 11,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'preterite', meaning: 'A past tense used for completed actions, e.g. ayer hablé (yesterday I spoke).' },
            { term: 'imperfect', meaning: 'A past tense used for habitual actions and descriptions, e.g. siempre jugaba (I always played).' },
            { term: 'near future', meaning: 'ir + a + infinitive, e.g. voy a estudiar (I am going to study).' },
            { term: 'ayer', meaning: 'yesterday' },
            { term: 'el año pasado', meaning: 'last year' },
          ],
          flashcards: [
            fc('What are the preterite endings for regular -ar verbs?', '-é, -aste, -ó, -amos, -asteis, -aron'),
            fc('What are the preterite endings for regular -er and -ir verbs?', '-í, -iste, -ió, -imos, -isteis, -ieron'),
            fc('How do you form the near future?', 'ir (voy, vas, va, vamos, vais, van) + a + infinitive.'),
          ],
          pages: [
            pg('g4s-te-p1', 'teach', 'The preterite: completed actions', {
              tutorLine: '¡Hola! Let’s travel to the past. The preterite tells us what happened and finished.',
              blocks: [
                p('Use the **preterite** for actions that are finished. Time markers such as **ayer** (yesterday), **anoche** (last night), **el año pasado** (last year) and **la semana pasada** (last week) often show that you need it.'),
                table(['Pronoun', '-ar: hablar', '-er: comer', '-ir: vivir'], [
                  ['yo', 'hablé', 'comí', 'viví'],
                  ['tú', 'hablaste', 'comiste', 'viviste'],
                  ['él / ella / usted', 'habló', 'comió', 'vivió'],
                  ['nosotros / nosotras', 'hablamos', 'comimos', 'vivimos'],
                  ['vosotros / vosotras', 'hablasteis', 'comisteis', 'vivisteis'],
                  ['ellos / ellas / ustedes', 'hablaron', 'comieron', 'vivieron'],
                ]),
                key('Regular preterite endings: -ar verbs take -é, -aste, -ó, -amos, -asteis, -aron. -er and -ir verbs take -í, -iste, -ió, -imos, -isteis, -ieron.', 'Endings to learn'),
                tip('The nosotros form looks the same in the present and the preterite: “hablamos” can mean “we speak” or “we spoke”. The time marker tells you which: “Ayer hablamos con el profesor.”', 'Watch out'),
              ],
            }),
            pg('g4s-te-p2', 'teach', 'The imperfect and the near future', {
              blocks: [
                p('Use the **imperfect** for things that used to happen, or to describe what something was like in the past: *Cuando era pequeño, jugaba al fútbol.* (When I was little, I used to play football.)'),
                table(['Pronoun', '-ar: jugar', '-er: comer', '-ir: vivir'], [
                  ['yo', 'jugaba', 'comía', 'vivía'],
                  ['tú', 'jugabas', 'comías', 'vivías'],
                  ['él / ella / usted', 'jugaba', 'comía', 'vivía'],
                  ['nosotros / nosotras', 'jugábamos', 'comíamos', 'vivíamos'],
                  ['ellos / ellas / ustedes', 'jugaban', 'comían', 'vivían'],
                ]),
                p('Use the **near future** for what you are going to do: **ir** + **a** + infinitive. *Mañana voy a estudiar.* (Tomorrow I am going to study.) *El verano que viene vamos a viajar a España.* (Next summer we are going to travel to Spain.)'),
                eg('Ayer comí en un restaurante.', ['Time marker: ayer → finished past.', 'Verb: comer, yo form in the preterite → comí.', 'Meaning: Yesterday I ate in a restaurant.'], 'comí = I ate'),
                eg('Cuando era niño, siempre jugaba al parque.', ['Time marker: cuando era niño, siempre → habitual past.', 'Verb: jugar, yo form in the imperfect → jugaba.', 'Meaning: When I was a boy, I always used to play in the park.'], 'jugaba = I used to play'),
                tip('Ask yourself: Is it finished? → preterite. Did it happen again and again? → imperfect. Is it a plan? → near future.', 'Which tense?'),
              ],
            }),
            pg('g4s-te-p3', 'practice', 'Your turn', {
              questions: [
                fill('g4s-te-p1q', 'Complete with the preterite of hablar for yo.', 'Ayer [[1]] con mi profesora.', [['hablé', 'hable']], 'For yo, regular -ar verbs take -é in the preterite: hablé.'),
                mcq('g4s-te-p2q', 'Which sentence means “Last year we travelled to Spain”?', ['El año pasado viajamos a España.', 'El año que viene vamos a España.', 'El año pasado vamos a España.', 'El año pasado viajar a España.'], 0, '“El año pasado” needs the preterite: viajamos (we travelled).'),
                fill('g4s-te-p3q', 'Complete with the correct form of ir.', 'Mañana [[1]] a estudiar en la biblioteca.', [['voy']], 'The yo form of ir is voy: Mañana voy a estudiar.'),
                mcq('g4s-te-p4q', 'Choose the correct form: Cuando era pequeño, siempre ___ al parque con mi abuelo.', ['jugaba', 'jugué', 'juego', 'jugar'], 0, 'A repeated action in the past uses the imperfect: jugaba (I used to play).'),
              ],
            }),
            pg('g4s-te-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4s-te-q1', 'The near future is formed with ir + a + infinitive.', true, 'For example: Voy a estudiar (I am going to study).'),
                fill('g4s-te-q2', 'Complete with the preterite of comer for ellos.', 'Anoche mis abuelos [[1]] en casa.', [['comieron']], 'For ellos, regular -er verbs take -ieron: comieron.'),
                mcq('g4s-te-q3', 'Which time marker usually needs the preterite?', ['Ayer', 'Mañana', 'Ahora', 'Todos los días'], 0, 'Ayer (yesterday) points to a finished past action, so use the preterite.'),
              ],
              blocks: [key('Preterite = finished action (ayer, anoche, el año pasado). Imperfect = habitual or descriptive past (siempre, cuando era niño). Near future = ir + a + infinitive.', 'Remember')],
            }),
          ],
        },
        {
          id: 'g4s-compmods-pronouns',
          title: 'Comparatives, modal verbs and object pronouns',
          subtitle: 'Comparing things and saying what you can, want and must do',
          objective: 'Make comparisons, use modal verbs followed by infinitives, and use direct object pronouns correctly.',
          minutes: 10,
          tutorId: 'mira',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'más … que', meaning: 'more … than' },
            { term: 'menos … que', meaning: 'less … than' },
            { term: 'tan … como', meaning: 'as … as' },
            { term: 'mejor / peor', meaning: 'better / worse' },
            { term: 'puedo', meaning: 'I can / I am able to' },
            { term: 'tengo que', meaning: 'I have to' },
          ],
          flashcards: [
            fc('How do you say “Maths is more interesting than art”?', 'Las matemáticas son más interesantes que el arte.'),
            fc('Which verb means “must” when followed by an infinitive?', 'deber: debo, debes, debe, debemos, debéis, deben + infinitive.'),
            fc('Where does the direct object pronoun go in “Lo veo”?', 'Before the conjugated verb: lo veo (I see it / him).'),
          ],
          pages: [
            pg('g4s-cm-p1', 'teach', 'Making comparisons', {
              tutorLine: 'Hola again! Today we compare things and say what we can, want and must do.',
              blocks: [
                table(['Structure', 'Example', 'English'], [
                  ['más + adjective + que', 'El español es más fácil que el francés.', 'Spanish is easier than French.'],
                  ['menos + adjective + que', 'El arte es menos difícil que las ciencias.', 'Art is less difficult than science.'],
                  ['tan + adjective + como', 'La música es tan interesante como el cine.', 'Music is as interesting as the cinema.'],
                  ['tanto/a/os/as + noun + como', 'Tengo tanto trabajo como mi hermana.', 'I have as much homework as my sister.'],
                ]),
                p('Some comparatives are irregular: **mejor** (better), **peor** (worse), **mayor** (older), **menor** (younger). *Mi hermano mayor tiene veinte años.* (My older brother is twenty.)'),
                eg('El inglés es más útil que el latín.', ['Comparative structure: más + adjective + que.', 'Adjective agreement: útil has one form for both genders.', 'Meaning: English is more useful than Latin.'], 'más útil que = more useful than'),
                tip('Make the adjective agree: singular noun → singular adjective, plural noun → plural adjective. “Las ciencias son más difíciles que el arte.”', 'Agreement'),
              ],
            }),
            pg('g4s-cm-p2', 'teach', 'Modal verbs and object pronouns', {
              blocks: [
                p('**Modal verbs** are followed directly by an infinitive. The common ones are **poder** (can, to be able to), **querer** (to want) and **deber** (must, to have to).'),
                table(['Pronoun', 'poder', 'querer', 'deber'], [
                  ['yo', 'puedo', 'quiero', 'debo'],
                  ['tú', 'puedes', 'quieres', 'debes'],
                  ['él / ella / usted', 'puede', 'quiere', 'debe'],
                  ['nosotros / nosotras', 'podemos', 'queremos', 'debemos'],
                  ['vosotros / vosotras', 'podéis', 'queréis', 'debéis'],
                  ['ellos / ellas / ustedes', 'pueden', 'quieren', 'deben'],
                ]),
                p('**Direct object pronouns** replace the thing or person that receives the action: **lo, la, los, las** (it, him, her, them). They usually go **before** the conjugated verb: *¿Tienes el libro? — Sí, lo tengo.* (Do you have the book? — Yes, I have it.)'),
                p('With an infinitive, the pronoun can go before the verb or be attached to the end of the infinitive: *Lo quiero ver.* or *Quiero verlo.* (I want to see it.)'),
                key('poder / querer / deber + infinitive; object pronoun (lo, la, los, las) before the conjugated verb or attached to an infinitive.', 'Two patterns'),
                tip('“Tener que + infinitive” also means “to have to”: “Tengo que estudiar” = I have to study.', 'Another way to say “must”'),
              ],
            }),
            pg('g4s-cm-p3', 'practice', 'Your turn', {
              questions: [
                fill('g4s-cm-p1q', 'Complete the comparison with the correct word.', 'El español es más interesante [[1]] el arte.', [['que']], 'Use “más + adjective + que” to compare two things.'),
                mcq('g4s-cm-p2q', 'Which sentence means “I can’t come”?', ['No puedo venir.', 'No quiero vienes.', 'No debo venido.', 'No puedo vengo.'], 0, 'poder + infinitive: No puedo venir (I can’t come).'),
                mcq('g4s-cm-p3q', 'Choose the correct pronoun: ¿Tienes las llaves? — Sí, ___ tengo en mi mochila.', ['las', 'los', 'lo', 'la'], 0, '“Las llaves” is feminine plural, so the pronoun is las.'),
                fill('g4s-cm-p4q', 'Complete with the correct form of deber.', 'Tú [[1]] estudiar más para el examen.', [['debes']], 'The tú form of deber is debes: Tú debes estudiar.'),
              ],
            }),
            pg('g4s-cm-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4s-cm-q1', '“Mejor” means “better”.', true, 'Mejor is the irregular comparative of bueno: better.'),
                fill('g4s-cm-q2', 'Complete with the correct form of tener.', 'Mi hermana [[1]] que hacer los deberes.', [['tiene']], 'The ella form of tener is tiene: Mi hermana tiene que hacer los deberes.'),
                mcq('g4s-cm-q3', 'Where does the object pronoun go in a sentence with one conjugated verb?', ['Before the conjugated verb', 'After the conjugated verb', 'At the end of the sentence', 'Before the subject'], 0, 'Lo, la, los and las go before the conjugated verb: “Lo tengo.”'),
              ],
              blocks: [key('Comparatives: más/menos … que, tan … como, tanto … como. Modals: poder, querer, deber + infinitive. Pronouns: lo, la, los, las before the verb or attached to an infinitive.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Spanish grammar checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('g4s-gr-cp1', 'Which sentence means “Yesterday I ate in a restaurant”?', ['Ayer comí en un restaurante.', 'Mañana como en un restaurante.', 'Ayer como en un restaurante.', 'Todos los días comí en un restaurante.'], 0, '“Ayer” needs the preterite: comí (I ate).'),
          fill('g4s-gr-cp2', 'Complete with the imperfect of jugar for yo.', 'Cuando era niño, siempre [[1]] al fútbol.', [['jugaba']], 'A repeated action in the past uses the imperfect: jugaba.'),
          fill('g4s-gr-cp3', 'Complete with ir + a + infinitive.', 'Esta noche [[1]] a ver una película. (nosotros)', [['vamos']], 'The nosotros form of ir is vamos: Esta noche vamos a ver una película.'),
          mcq('g4s-gr-cp4', 'Which sentence is correct?', ['Mi hermano es mayor que yo.', 'Mi hermano es más mayor que yo.', 'Mi hermano es mayor como yo.', 'Mi hermano es tan mayor que yo.'], 0, '“Mayor” is already a comparative, so do not add “más”. Use “que” to compare: mayor que yo.'),
          mcq('g4s-gr-cp5', 'Choose the correct pronoun: ¿Tienes el libro? — Sí, ___ tengo.', ['lo', 'la', 'los', 'las'], 0, '“El libro” is masculine singular, so the pronoun is lo.'),
          written('g4s-gr-cp6', 'Write two sentences in Spanish about what you did last weekend. Use the preterite.', 2, [
            { text: 'A past time marker such as “el fin de semana pasado”, “el sábado” or “ayer”.', accepted: ['fin de semana', 'ayer', 'el sábado', 'el sabado', 'el domingo', 'anoche', 'la semana pasada'] },
            { text: 'At least one preterite verb, e.g. fui, jugué, vi, comí, hablé, estudié, salí, hice.', accepted: ['fui', 'fuimos', 'jugué', 'jugue', 'jugamos', 'vi', 'vimos', 'comí', 'comi', 'comimos', 'hablé', 'hable', 'hablamos', 'estudié', 'estudie', 'estudiamos', 'salí', 'sali', 'salimos', 'hice', 'hicimos', 'escuché', 'escuche', 'escuchamos', 'visité', 'visite', 'visitaste', 'comiste', 'hablaste', 'estudiaste'] },
          ], 'El fin de semana pasado fui al parque con mis amigos y jugué al fútbol. Por la noche comí pizza con mi familia.', 'Use a past time marker and at least one preterite verb.', { hint: 'El sábado pasado… / Ayer…' }),
        ],
      },
      booster: [
        fill('g4s-gr-b1', 'Complete with the preterite of estudiar for yo.', 'Anoche yo [[1]] mucho para el examen.', [['estudié', 'estudie']], 'For yo, regular -ar verbs take -é in the preterite: estudié.'),
        mcq('g4s-gr-b2', 'What does “Quiero estudiar” mean?', ['I want to study', 'I can study', 'I must study', 'I am going to study'], 0, 'querer + infinitive means “to want to”: Quiero estudiar = I want to study.'),
        fill('g4s-gr-b3', 'Complete with the correct form of the adjective.', 'Las ciencias son más [[1]] que el arte. (interesante)', [['interesantes']], '“Las ciencias” is plural, so the adjective is interesantes.'),
      ],
    },
  ],
});
