import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Northern Ireland Key Stage 3 expansion file (N4):
 * Spanish (2), Art and Design, Music, Drama, PE, Religious Education and
 * Learning for Life and Work (Employability, Citizenship, Personal Development).
 */
export const expN4: TopicExpansion[] = [
  {
    courseId: 'ni-ks3-spanish',
    topic: {
      id: 'ni-ks3-spanish-basics',
      title: 'Talking about yourself',
      strand: 'Speaking and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Introduce yourself in Spanish, talk about family, school and hobbies, and give simple opinions.',
      objectives: [
        'Talk about yourself, family, hobbies and school in Spanish.',
        'Use the present tense and give opinions.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-spanish-basics',
          title: 'All about me in Spanish',
          subtitle: 'Introductions, family, school and opinions',
          objective: 'Introduce yourself, give your age and where you live, talk about school and hobbies, and give opinions using me gusta.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Me llamo…', meaning: 'My name is…' },
            { term: 'Tengo … años', meaning: 'I am … years old (literally: I have … years).' },
            { term: 'Me gusta…', meaning: 'I like…' },
          ],
          flashcards: [
            fc('How do you say “I am thirteen years old” in Spanish?', 'Tengo trece años.'),
            fc('How do you say “I live in Belfast”?', 'Vivo en Belfast.'),
          ],
          pages: [
            pg('ni-ks3-spanish-basics-1', 'teach', 'Introducing yourself', {
              tutorLine: '¡Hola! I am Mira. Let us build sentences to talk about yourself in Spanish.',
              blocks: [
                p('To introduce yourself, use **Me llamo…** (My name is…) and **Tengo … años** (I am … years old). To say where you live, use **Vivo en…**: *Vivo en Belfast.*'),
                table(['Person', 'Ser (to be)', 'Tener (to have)', 'Vivir (to live)'], [
                  ['yo', 'soy', 'tengo', 'vivo'],
                  ['tú', 'eres', 'tienes', 'vives'],
                  ['él / ella', 'es', 'tiene', 'vive'],
                  ['nosotros / nosotras', 'somos', 'tenemos', 'vivimos'],
                  ['vosotros / vosotras', 'sois', 'tenéis', 'vivís'],
                  ['ellos / ellas', 'son', 'tienen', 'viven'],
                ]),
                ul([
                  '**Family:** *Tengo un hermano y una hermana.* (I have a brother and a sister.)',
                  '**School:** *Voy a un colegio en Derry.* *Mi asignatura favorita es el español.* (My favourite subject is Spanish.)',
                  '**Hobbies:** *Juego al fútbol.* *Escucho música.* *Veo la televisión.*',
                ]),
                key('Use **tengo** for your age: *Tengo doce años.* For opinions, use **Me gusta** with one thing or an infinitive, and **Me gustan** with more than one thing.', 'Remember'),
                tip('Do not say “Soy doce años” for your age. In Spanish you literally “have” years: *Tengo doce años.*', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-spanish-basics-2', 'example', 'Building your own sentences', {
              blocks: [
                eg('Say: “My name is Ana. I am thirteen years old. I live in Belfast.”', ['Name: *Me llamo Ana.*', 'Age: *Tengo trece años.*', 'Where you live: *Vivo en Belfast.*', 'Put them together: *Me llamo Ana. Tengo trece años. Vivo en Belfast.*'], 'Me llamo Ana. Tengo trece años. Vivo en Belfast.'),
                eg('Say: “I like football but I do not like maths.”', ['Football is singular: *Me gusta el fútbol.*', 'Add “but”: *pero*.', 'Maths is plural in Spanish (“las matemáticas”), so use gustan: *no me gustan las matemáticas.*'], 'Me gusta el fútbol pero no me gustan las matemáticas.'),
                tip('To make an opinion negative, put **no** in front: *No me gusta el inglés.*', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-spanish-basics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-spanish-basics-p1', 'How do you say “I live in Belfast” in Spanish?', ['Tengo en Belfast', 'Vivo en Belfast', 'Me llamo Belfast', 'Voy a Belfast'], 1, 'Vivo en… means “I live in…”. Tengo is “I have” and me llamo is “my name is”.'),
                tf('xq-ni-ks3-spanish-basics-p2', 'To say your age in Spanish, you use a form of the verb tener.', true, 'Spanish says “I have … years”: Tengo doce años. The verb tener means “to have”.'),
                fill('xq-ni-ks3-spanish-basics-p3', 'Me [[1]] Marta. = My name is Marta.', [['llamo']], 'Me llamo… means “My name is…”.'),
              ],
            }),
            pg('ni-ks3-spanish-basics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-spanish-basics-q1', 'Which sentence means “I like football”?', ['Tengo el fútbol.', 'Vivo el fútbol.', 'No me gusta el fútbol.', 'Me gusta el fútbol.'], 3, 'Me gusta el fútbol means “I like football”. No me gusta means “I do not like”.'),
                match('xq-ni-ks3-spanish-basics-q2', 'Match each Spanish sentence to its English meaning.', ['Me llamo Ana', 'Tengo trece años', 'Vivo en Madrid'], ['I am 13 years old', 'I live in Madrid', 'My name is Ana'], [2, 0, 1], 'Me llamo Ana is “My name is Ana”, tengo trece años is “I am 13 years old”, and vivo en Madrid is “I live in Madrid”.'),
                fill('xq-ni-ks3-spanish-basics-q3', 'Tengo [[1]] años. = I am twelve years old.', [['doce']], 'Doce is the Spanish word for twelve.'),
              ],
              blocks: [key('Use me llamo, tengo … años and vivo en to introduce yourself. Use me gusta for one thing and me gustan for more than one.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Talking about yourself',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-spanish-basics-c1', 'Which verb means “to have”?', ['ser', 'tener', 'vivir', 'llamar'], 1, 'Tener means “to have”. Ser means “to be” and vivir means “to live”.'),
          tf('xq-ni-ks3-spanish-basics-c2', '“Me gustan las matemáticas” means “I like maths”.', true, 'Matemáticas is plural, so Spanish uses me gustan (literally “maths please me”).'),
          fill('xq-ni-ks3-spanish-basics-c3', 'Vivo [[1]] Belfast. = I live in Belfast.', [['en']], 'En means “in”. Vivo en Belfast is “I live in Belfast”.'),
          order('xq-ni-ks3-spanish-basics-c4', 'Put the words in the correct order to say “I like music”.', ['gusta', 'la música', 'Me'], [2, 0, 1], 'The sentence is Me gusta la música: Me, then gusta, then la música.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-spanish-basics-b1', 'How do you say “I do not like school” in Spanish?', ['Me gusta la escuela.', 'No me gusta el colegio.', 'Tengo el colegio.', 'Vivo en el colegio.'], 1, 'No me gusta el colegio means “I do not like school”. Colegio is the common word for school in Spain.'),
        fill('xq-ni-ks3-spanish-basics-b2', 'Me llamo Luis. Vivo [[1]] Madrid.', [['en']], 'Vivo en Madrid means “I live in Madrid”.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-spanish',
    topic: {
      id: 'ni-ks3-spanish-culture',
      title: 'Everyday life and culture',
      strand: 'Reading and listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read simple Spanish texts about daily life and explore festivals, food and traditions in Spanish-speaking countries.',
      objectives: [
        'Read and listen to Spanish texts on everyday topics and explore Hispanic culture.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-spanish-culture',
          title: 'Everyday life in the Spanish-speaking world',
          subtitle: 'Reading strategies, daily routines and culture',
          objective: 'Use reading strategies such as cognates to understand short Spanish texts, and describe everyday life and festivals in Spanish-speaking countries.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'El desayuno', meaning: 'Breakfast.' },
            { term: 'Hay', meaning: 'There is / there are.' },
            { term: 'Todos los días', meaning: 'Every day.' },
          ],
          flashcards: [
            fc('What does “hay” mean?', 'There is / there are.'),
            fc('Where did flamenco music and dance begin?', 'In Andalusia, in the south of Spain.'),
          ],
          pages: [
            pg('ni-ks3-spanish-culture-1', 'teach', 'Reading everyday Spanish', {
              tutorLine: '¡Hola! I am Mira. Let us read about everyday life and discover festivals and traditions.',
              blocks: [
                p('When you read Spanish, look for **cognates**: words that look similar to English words, such as *música* (music), *familia* (family) and *restaurante* (restaurant). Use the pictures and the words around an unfamiliar word to guess its meaning.'),
                table(['Spanish', 'English'], [
                  ['el desayuno', 'breakfast'],
                  ['el almuerzo (Spain)', 'lunch'],
                  ['la cena', 'dinner'],
                  ['hay', 'there is / there are'],
                  ['todos los días', 'every day'],
                ]),
                ul([
                  '**Meals:** in many Spanish-speaking countries the main meal is eaten in the middle of the day. In Spain, people often eat a light breakfast, a bigger lunch at around two o’clock and a later dinner. **Tapas** are small dishes served in bars, often shared with friends.',
                  '**Family names:** in many Spanish-speaking countries people have two surnames, first from their father and then from their mother.',
                  '**Flamenco:** a style of music and dance that began in Andalusia, in the south of Spain.',
                  '**La Tomatina:** a festival in Buñol, Spain, where people throw tomatoes in the street.',
                  '**Día de los Muertos:** the Day of the Dead, celebrated in Mexico on 1 and 2 November to remember and honour family members who have died.',
                ]),
                key('Read for the main idea first, then go back for details. One word you may not know often does not stop you understanding the sentence.', 'Reading tip'),
                tip('Avoid generalising about “Spanish” culture. Spain and the countries of Latin America each have their own customs, foods and festivals.', 'Remember'),
              ],
            }),
            pg('ni-ks3-spanish-culture-2', 'example', 'Reading a short text', {
              blocks: [
                eg('Read: “Me llamo Lucía. Vivo en Valencia. Todos los días desayuno fruta y voy al colegio en autobús. Los sábados voy a la playa con mi familia.” How does Lucía travel to school?', ['Cognates help: *familia* = family, *autobús* = bus? Look for the transport word.', '*Voy al colegio en autobús* = “I go to school by bus”.', 'So Lucía travels to school by bus.'], 'By bus'),
                eg('Say: “In my city there is a park. I have lunch at two o’clock.”', ['“There is” in Spanish is *hay*: *En mi ciudad hay un parque.*', '“I have lunch” is *Almuerzo* (from almorzar).', '“At two o’clock” is *a las dos.*'], 'En mi ciudad hay un parque. Almuerzo a las dos.'),
                tip('Numbers and times help you understand a text: *a las dos* means “at two o’clock”.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-spanish-culture-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-spanish-culture-p1', 'What does “hay” mean in “En mi ciudad hay un parque”?', ['there is / there are', 'I have', 'I like', 'I live'], 0, 'Hay means “there is” or “there are”. Tengo is “I have”.'),
                tf('xq-ni-ks3-spanish-culture-p2', 'Flamenco began in the south of Spain, in Andalusia.', true, 'Flamenco music and dance developed in Andalusia, in the south of Spain.'),
                fill('xq-ni-ks3-spanish-culture-p3', 'El [[1]] es la primera comida del día. = Breakfast is the first meal of the day.', [['desayuno']], 'El desayuno is breakfast. Desayuno is also the “I” form of the verb “to have breakfast”.'),
              ],
            }),
            pg('ni-ks3-spanish-culture-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-spanish-culture-q1', 'Which sentence means “I have lunch at two o’clock”?', ['Desayuno a las dos.', 'Ceno a las dos.', 'Almuerzo a las dos.', 'Vivo a las dos.'], 2, 'Almuerzo means “I have lunch”. Desayuno is breakfast and ceno is “I have dinner”.'),
                match('xq-ni-ks3-spanish-culture-q2', 'Match each Spanish word to its English meaning.', ['El desayuno', 'La cena', 'Todos los días'], ['Every day', 'Breakfast', 'Dinner'], [1, 2, 0], 'El desayuno is breakfast, la cena is dinner, and todos los días means “every day”.'),
                tf('xq-ni-ks3-spanish-culture-q3', 'In Mexico, Día de los Muertos (the Day of the Dead) is celebrated in early November.', true, 'Día de los Muertos takes place on 1 and 2 November, when families remember relatives who have died.'),
              ],
              blocks: [key('Use cognates and context to read Spanish. Everyday life and festivals vary across Spain and Latin America.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Everyday life and culture',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-spanish-culture-c1', 'In many Spanish-speaking countries, people have two surnames. Which surname usually comes first?', ['The mother’s surname', 'A nickname', 'The father’s surname', 'The first name'], 2, 'In many Spanish-speaking countries the first surname comes from the father and the second from the mother.'),
          tf('xq-ni-ks3-spanish-culture-c2', 'Tapas are small dishes of food served in many bars in Spain.', true, 'Tapas are small portions of food, often shared, served in bars across Spain.'),
          fill('xq-ni-ks3-spanish-culture-c3', 'En España, el zumo de [[1]] es una bebida popular para el desayuno. = In Spain, orange juice is a popular drink for breakfast.', [['naranja']], 'La naranja means “the orange”, so zumo de naranja is orange juice.'),
          order('xq-ni-ks3-spanish-culture-c4', 'Put these parts of the day in order from morning to night.', ['la noche', 'la mañana', 'la tarde'], [1, 2, 0], 'La mañana is morning, la tarde is afternoon, and la noche is night.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-spanish-culture-b1', 'What is a cognate?', ['A Spanish dance', 'A word that looks similar in Spanish and English', 'A type of food', 'A verb ending'], 1, 'Cognates are words in two languages that look or sound similar and have the same meaning, such as música and “music”.'),
        tf('xq-ni-ks3-spanish-culture-b2', 'In Spain, the main meal of the day is often eaten in the middle of the day.', true, 'In Spain the biggest meal is usually lunch, eaten in the middle of the day, and dinner comes later in the evening.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-art',
    topic: {
      id: 'ni-ks3-art-making',
      title: 'Creating and evaluating',
      strand: 'Art and design',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Develop ideas with a range of media and techniques, and evaluate creative work using the language of art.',
      objectives: [
        'Develop ideas using a range of media, techniques and processes.',
        'Evaluate creative work and relate it to artists and designers.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-art-making',
          title: 'Creating and evaluating art',
          subtitle: 'The creative process, formal elements and evaluation',
          objective: 'Plan and develop a piece of art through research, experimentation and refinement, and evaluate it using the formal elements and the work of artists and designers.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sketch', meaning: 'A quick, rough drawing used to try out ideas.' },
            { term: 'Tone', meaning: 'How light or dark an area of a picture is.' },
            { term: 'Composition', meaning: 'How the parts of an artwork are arranged.' },
          ],
          flashcards: [
            fc('Name four formal elements of art.', 'For example: line, tone, colour and texture (also shape, form, pattern and composition).'),
            fc('What are the four steps of a good evaluation?', 'Describe, analyse, interpret and judge.'),
          ],
          pages: [
            pg('ni-ks3-art-making-1', 'teach', 'From idea to final piece', {
              tutorLine: 'Hi, I am Pixel. Every artwork starts with an idea. Let us see how to develop one and judge the result.',
              blocks: [
                p('Artists and designers follow a **creative process**. First they **research** a theme and artists who have explored it. Then they **record ideas** in a sketchbook, **experiment** with media, **develop** the best idea and make a **final piece**. Finally they **evaluate** it and say what to improve next time.'),
                table(['Formal element', 'What it means'], [
                  ['Line', 'A mark made by a tool, which can be straight, curved, jagged or thick'],
                  ['Tone', 'The lightness or darkness of a colour, creating contrast and a sense of form'],
                  ['Colour', 'Hue (the name of a colour) and how colours are mixed and combined'],
                  ['Texture', 'How a surface feels, or looks like it feels'],
                  ['Shape and form', 'Flat 2D areas and 3D forms with volume'],
                  ['Pattern', 'A repeated design or arrangement'],
                ]),
                ul([
                  '**Media:** pencil, charcoal, ink, paint, collage, clay, printmaking and digital tools.',
                  '**Printmaking** uses a prepared block or plate. Ink is rolled onto it and pressed onto paper.',
                  '**Complementary colours** sit opposite each other on the colour wheel, such as blue and orange. They create strong contrast.',
                ]),
                key('To evaluate well, use four steps: **describe** what you see, **analyse** how the parts work together, **interpret** what it means or feels like, and **judge** how well it works, giving reasons.', 'Evaluation'),
                tip('Saying “I like it” is not an evaluation. Say what works, why it works, and what you would change.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-art-making-2', 'example', 'Developing and judging an idea', {
              blocks: [
                eg('Annotating a sketchbook idea for a poster about water', ['Describe the idea: draw a water drop made of blue and green lines, with a bold title at the top.', 'Explain the technique: ink lines of different thickness to show movement.', 'Link to an artist or designer: think about how graphic designers use bold shapes to grab attention.', 'Say what to try next: test a version with torn paper for the drop.'], 'A clear plan for the final piece'),
                eg('Evaluate a charcoal drawing of a tree', ['Describe: a dark tree trunk fills the left side, with thin branches against a pale sky.', 'Analyse: strong contrast between the dark trunk and light sky creates focus.', 'Interpret: the bare branches give a wintry, lonely mood.', 'Judge: the tonal contrast works well, but the branches on the right could be varied in thickness.'], 'A balanced evaluation with a reason'),
                tip('Use vocabulary words such as tone, contrast, composition, texture and media in your sketchbook notes.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-art-making-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-art-making-p1', 'Which formal element describes how light or dark an area is?', ['Line', 'Tone', 'Pattern', 'Shape'], 1, 'Tone is the lightness or darkness of an area. Contrast between light and dark tones helps to create depth.'),
                tf('xq-ni-ks3-art-making-p2', 'In an evaluation, “analyse” means explaining how the parts of the work work together.', true, 'Analysis looks at how the elements and techniques are used together to create an effect.'),
                fill('xq-ni-ks3-art-making-p3', 'A quick, rough drawing made to try out ideas is called a [[1]].', [['sketch', 'study']], 'A sketch is a quick drawing that helps an artist plan and test ideas.'),
              ],
            }),
            pg('ni-ks3-art-making-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-art-making-q1', 'What is the best first step in a creative project?', ['Choose the frame colour', 'Research and record ideas', 'Copy a friend’s finished work', 'Avoid looking at other artists'] , 1, 'Research and recording ideas come first. Looking at artists and trying ideas in a sketchbook helps you develop your own work.'),
                match('xq-ni-ks3-art-making-q2', 'Match each formal element to its meaning.', ['Line', 'Texture', 'Form'], ['How a surface feels or looks like it feels', 'A 3D shape with volume', 'A mark such as a straight, curved or jagged stroke'], [2, 0, 1], 'Line is a mark made by a tool, texture is the surface quality, and form is a 3D shape with volume.'),
                order('xq-ni-ks3-art-making-q3', 'Put the stages of a creative project in the correct order.', ['Develop the best idea', 'Evaluate the final piece', 'Record initial ideas', 'Experiment with materials'], [2, 3, 0, 1], 'Record initial ideas first, then experiment with materials, develop the best idea, and finally evaluate the final piece.'),
              ],
              blocks: [key('Develop ideas through research, experimenting and refining. Evaluate with describe, analyse, interpret and judge.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating and evaluating',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-art-making-c1', 'Which of these is a printmaking process?', ['Mixing paint with a brush on canvas', 'Carving a statue from stone', 'Using a roller to press ink from a block onto paper', 'Taking a photograph with a camera'], 2, 'Printmaking rolls ink onto a prepared block or plate and presses it onto paper to make a print.'),
          tf('xq-ni-ks3-art-making-c2', 'A designer and a fine artist both use sketchbooks to develop ideas.', true, 'Both artists and designers record, test and refine ideas in sketchbooks or design sheets.'),
          fill('xq-ni-ks3-art-making-c3', 'The surface quality of an artwork, such as rough or smooth, is called its [[1]].', [['texture']], 'Texture describes how a surface feels or looks like it feels.'),
          multi('xq-ni-ks3-art-making-c4', 'Which two are good ways to evaluate an artwork?', ['Describing what you see', 'Giving a judgement with reasons', 'Saying only “it is nice”', 'Refusing to mention the artist’s ideas'], [0, 1], 'A good evaluation describes what you see and gives reasons for your judgement. Saying only “it is nice” gives no reasons.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-art-making-b1', 'Which pair are complementary colours?', ['Red and orange', 'Blue and orange', 'Yellow and green', 'Black and white'], 1, 'Complementary colours sit opposite each other on the colour wheel, such as blue and orange.'),
        tf('xq-ni-ks3-art-making-b2', 'Tone means how light or dark something is.', true, 'Tone is the lightness or darkness of an area, and it helps to show form and depth.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-music',
    topic: {
      id: 'ni-ks3-music',
      title: 'Performing, composing and listening',
      strand: 'Music',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Perform and compose simple music, read note values, and describe music using the elements of music.',
      objectives: [
        'Perform and compose music in a range of styles.',
        'Analyse and appreciate music from different traditions.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-music',
          title: 'Performing, composing and listening',
          subtitle: 'The elements of music, note values and simple composition',
          objective: 'Describe music using its key elements, read simple note values, and compose and perform a short rhythm and melody.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pitch', meaning: 'How high or low a sound is.' },
            { term: 'Dynamics', meaning: 'How loud or quiet the music is.' },
            { term: 'Timbre', meaning: 'The quality of a sound that makes one instrument or voice different from another.' },
          ],
          flashcards: [
            fc('What is the difference between tempo and dynamics?', 'Tempo is how fast or slow the music is; dynamics is how loud or quiet it is.'),
            fc('How many crotchet beats are in a minim?', 'Two.'),
          ],
          pages: [
            pg('ni-ks3-music-1', 'teach', 'The elements of music', {
              tutorLine: 'Hello, I am Melody. Music is built from a few key elements. Learn them and you can describe any piece you hear.',
              blocks: [
                p('Musicians describe music using the **elements of music**. Once you know them, you can explain what you hear and use them in your own compositions.'),
                table(['Element', 'What it describes'], [
                  ['Pitch', 'How high or low a sound is'],
                  ['Rhythm and duration', 'The pattern of long and short sounds and silences'],
                  ['Tempo', 'How fast or slow the music is'],
                  ['Dynamics', 'How loud or quiet the music is'],
                  ['Timbre', 'The tone colour or quality of a sound'],
                  ['Texture', 'How many musical layers there are and how they combine'],
                  ['Structure', 'How a piece is organised into sections'],
                ]),
                p('A **melody** is a sequence of notes with pitch and rhythm. A **chord** is two or more notes sounding together. **Note values** tell you how long a note lasts. In a piece with a crotchet beat, a semibreve lasts 4 beats, a minim 2 beats, a crotchet 1 beat and a quaver half a beat.'),
                ul(['**Binary form** has two sections: A–B.', '**Ternary form** has three sections: A–B–A.', '**Rounds** such as “Frère Jacques” are sung by groups starting at different times.']),
                tip('Tempo is speed and dynamics is loudness, so do not confuse them: a slow piece can still be loud. A melody moves in pitch and rhythm; a chord sounds together.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-music-2', 'example', 'Reading rhythms and describing music', {
              blocks: [
                eg('Clap this rhythm: crotchet, two quavers, crotchet. How many beats is it?', ['A crotchet lasts 1 beat.', 'Two quavers last half a beat each: ½ + ½ = 1 beat.', 'Add the final crotchet: 1 + 1 + 1 = 3 beats.'], '3 beats'),
                eg('Describe a lullaby played quietly on a flute at a slow speed.', ['Instrument: flute gives a soft, breathy timbre.', 'Dynamics: quiet (piano) makes it gentle.', 'Tempo: slow gives a calm feeling.', 'Texture: one melody alone is thin and simple.'], 'Soft flute timbre, quiet dynamics, slow tempo, thin texture: calm and gentle'),
                tip('When you compose, start with a short rhythm you can clap, then add pitches from a scale you know.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-music-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-music-p1', 'Which element of music describes how loud or quiet the sound is?', ['Pitch', 'Tempo', 'Dynamics', 'Timbre'], 2, 'Dynamics describes loudness, from very quiet to very loud. Tempo is speed and timbre is tone colour.'),
                tf('xq-ni-ks3-music-p2', 'A crotchet lasts for one beat in a piece with a crotchet beat.', true, 'In a piece with a crotchet beat, a crotchet lasts exactly one beat.'),
                fill('xq-ni-ks3-music-p3', 'The element that describes how high or low a sound is is called [[1]].', [['pitch']], 'Pitch is how high or low a sound is. A higher pitch means a faster vibration.'),
              ],
            }),
            pg('ni-ks3-music-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-music-q1', 'A melody is mainly made from…', ['pitch and rhythm', 'volume and echo', 'silence only', 'stage lighting'], 0, 'A melody is a sequence of notes: each note has a pitch and a duration, and together they make the rhythm.'),
                match('xq-ni-ks3-music-q2', 'Match each element to its meaning.', ['Tempo', 'Timbre', 'Texture'], ['How fast or slow the music is', 'How many layers there are and how they combine', 'The quality of a sound that makes each instrument different'], [0, 2, 1], 'Tempo is speed, timbre is tone colour, and texture is how the musical layers combine.'),
                order('xq-ni-ks3-music-q3', 'Put these note values in order from longest to shortest.', ['Quaver', 'Semibreve', 'Crotchet', 'Minim'], [1, 3, 2, 0], 'A semibreve lasts 4 beats, a minim 2 beats, a crotchet 1 beat and a quaver half a beat.'),
              ],
              blocks: [key('Describe music with pitch, rhythm, tempo, dynamics, timbre, texture and structure. Note values tell you how long each note lasts.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing, composing and listening',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-music-c1', 'What is the difference between a melody and a chord?', ['A melody is loud; a chord is quiet', 'A melody is a rhythm; a chord is a beat', 'They are the same thing', 'A melody is a sequence of notes; a chord is notes sounding together'], 3, 'A melody is a line of notes played one after another. A chord is two or more notes sounding at the same time.'),
          tf('xq-ni-ks3-music-c2', 'Two crotchets are the same length as one minim.', true, 'Each crotchet lasts 1 beat and a minim lasts 2 beats, so two crotchets equal one minim.'),
          fill('xq-ni-ks3-music-c3', 'The pattern of long and short sounds in music is called [[1]].', [['rhythm']], 'Rhythm is the pattern of sounds and silences in time, shown by note lengths.'),
          multi('xq-ni-ks3-music-c4', 'Which two can a composer change to alter the mood of a piece?', ['The tempo', 'The dynamics', 'The names of the notes', 'Whether the piece has any rhythm at all'], [0, 1], 'Changing the tempo (speed) or the dynamics (loudness) can change the mood. Note names and rhythm are not simply switched off to change mood.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-music-b1', 'Which of these is a woodwind instrument?', ['Flute', 'Trumpet', 'Violin', 'Drum kit'], 0, 'The flute is a woodwind instrument because its sound is made by blowing air across an opening. A trumpet is brass and a violin is a string instrument.'),
        tf('xq-ni-ks3-music-b2', 'Ternary form has three sections: A–B–A.', true, 'Ternary form has an opening section A, a contrasting middle section B, and a return of section A.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-drama',
    topic: {
      id: 'ni-ks3-drama',
      title: 'Creating, performing and responding',
      strand: 'Drama',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Devise and perform drama using key conventions, explore scripted plays, and respond to performances.',
      objectives: [
        'Devise and perform drama and explore scripted plays.',
        'Respond to and evaluate drama performance.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-drama',
          title: 'Making, performing and responding to drama',
          subtitle: 'Conventions, scripts and evaluation',
          objective: 'Use drama conventions to devise and perform scenes, read a script accurately, and respond to drama with reasons.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Still image', meaning: 'A frozen moment created with bodies and faces, also called a freeze frame.' },
            { term: 'Hot-seating', meaning: 'Questioning a character while the actor stays in role.' },
            { term: 'Improvisation', meaning: 'Making up a scene as you perform, without a script.' },
          ],
          flashcards: [
            fc('What is hot-seating?', 'Asking questions to a character while the actor stays in role.'),
            fc('What are stage directions?', 'Notes in a script that tell actors how to move, speak or use the stage.'),
          ],
          pages: [
            pg('ni-ks3-drama-1', 'teach', 'Conventions and scripts', {
              tutorLine: 'Hello, I am Nova. Drama is made with three simple tools: your voice, your body and your imagination.',
              blocks: [
                p('Drama is created by **devising** (making up scenes from ideas) and by performing **scripted plays** written by playwrights. Actors use their **voice** (pitch, pace, volume, pause), **body** (posture, gesture, facial expression, movement) and **space** (levels, distance, stage positions).'),
                ul([
                  '**Still image (freeze frame):** everyone freezes at a key moment to show a scene.',
                  '**Thought tracking:** a character speaks their thoughts aloud at a chosen moment.',
                  '**Hot-seating:** the group asks questions to a character while the actor stays in role.',
                  '**Improvisation:** performers make up a scene without a script.',
                  '**Flashback:** a scene that shows something that happened earlier.',
                  '**Mime:** telling a story through movement and gesture without words.',
                ]),
                table(['Script term', 'What it means'], [
                  ['Dialogue', 'The lines spoken between characters'],
                  ['Monologue', 'A long speech by one character'],
                  ['Stage directions', 'Notes telling actors how to move or speak'],
                  ['Act and scene', 'Divisions of a play'],
                ]),
                key('A performance is created in rehearsal: explore, devise, rehearse, perform, respond. Stay in role while you are being hot-seated.', 'Remember'),
                tip('Do not read stage directions aloud: they are instructions for the actors. Only speak the dialogue lines.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-drama-2', 'example', 'Devising and evaluating a scene', {
              blocks: [
                eg('Create a still image showing a lost dog waiting at the door', ['Choose the key moment: the dog has returned and the owner opens the door.', 'Decide who is in the scene and their positions: owner kneeling, child hugging the dog.', 'Use levels and facial expressions: owner surprised, child relieved.', 'Add thought tracking from one character: “I thought we would never see him again.”'], 'A clear, expressive freeze frame with thought tracking'),
                eg('Respond to a group’s performance of a school-day scene', ['Describe: the scene showed four pupils in a corridor at the bell.', 'Analyse: two characters moved quickly while one froze: this showed who was in a hurry.', 'Evaluate: the changes of pace built tension well, but the last line was too quiet to hear from the back.'], 'A response with reasons and one improvement'),
                tip('Use the stem “The actor used … to show … because …” when evaluating.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-drama-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-drama-p1', 'What is hot-seating?', ['Asking questions to a character while the actor stays in role', 'Sitting on a warm chair to relax before a show', 'A lighting technique for the stage', 'Writing stage directions for a play'], 0, 'Hot-seating is a convention where the actor answers questions as their character, in role.'),
                tf('xq-ni-ks3-drama-p2', 'Stage directions tell the actors how to move or speak on stage.', true, 'Stage directions are the notes in a script that guide movement, expression, sound or lighting.'),
                fill('xq-ni-ks3-drama-p3', 'A frozen moment created with your body and face is called a still [[1]].', [['image', 'frame']], 'A still image (or freeze frame) is a frozen moment that shows a scene or idea.'),
              ],
            }),
            pg('ni-ks3-drama-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-drama-q1', 'Which convention is used to show an event that happened earlier?', ['Flashback', 'Contents page', 'Index', 'Chapter heading'], 0, 'A flashback is a scene that takes the audience back to an earlier event.'),
                match('xq-ni-ks3-drama-q2', 'Match each drama term to its meaning.', ['Monologue', 'Aside', 'Improvisation'], ['A scene made up without a script', 'A long speech by one character', 'A short remark to the audience that other characters on stage do not hear'], [1, 2, 0], 'A monologue is one character speaking at length, an aside is a brief remark to the audience, and improvisation is making up a scene as you go.'),
                tf('xq-ni-ks3-drama-q3', 'A freeze frame is held for a few seconds with everyone staying still.', true, 'In a freeze frame the performers hold their positions and expressions still for a few seconds so the audience can read the scene.'),
              ],
              blocks: [key('Drama uses conventions such as still image, thought tracking, hot-seating and flashback. Scripts contain dialogue and stage directions.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating, performing and responding',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-drama-c1', 'What does “in role” mean?', ['You are acting as a character rather than yourself', 'You have forgotten your lines', 'You are directing the scene', 'You are writing the script'], 0, 'To be in role means to speak and behave as your character, not as yourself.'),
          tf('xq-ni-ks3-drama-c2', 'Thought tracking lets the audience hear a character’s hidden thoughts at a chosen moment.', true, 'Thought tracking is when a performer says the character’s thoughts aloud, often during a still image.'),
          fill('xq-ni-ks3-drama-c3', 'A speech in which a character shares their thoughts aloud is called a [[1]].', [['monologue', 'soliloquy']], 'A monologue is a long speech by one character. A soliloquy is a speech where a character speaks their thoughts alone on stage.'),
          order('xq-ni-ks3-drama-c4', 'Put the stages of making a drama performance in order.', ['Rehearse with lines', 'Perform for an audience', 'Explore ideas with warm-up games', 'Devise scenes in groups'], [2, 3, 0, 1], 'First warm up and explore ideas, then devise scenes, rehearse with lines, and finally perform for an audience.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-drama-b1', 'What is physical theatre?', ['Theatre that tells a story through the body and movement', 'Theatre with no performers', 'A play about sport', 'Theatre performed only in a gym'], 0, 'Physical theatre uses movement, gesture and the body to tell stories, often with little or no speech.'),
        tf('xq-ni-ks3-drama-b2', 'Mime uses movement and gesture instead of words.', true, 'Mime tells a story or shows an idea through actions and expressions without speaking.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-pe',
    topic: {
      id: 'ni-ks3-pe',
      title: 'Healthy active lifestyles and sport',
      strand: 'Physical development',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Develop fitness components, training habits, skills and tactics for a range of sports and activities.',
      objectives: [
        'Develop fitness, skills and tactics in a range of sports and activities.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-pe',
          title: 'Fitness, skills and tactics for sport',
          subtitle: 'Components of fitness, training safely and simple tactics',
          objective: 'Name the components of fitness, apply safe training ideas, and use simple tactics in games.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Agility', meaning: 'The ability to change direction quickly and with control.' },
            { term: 'Cardiovascular endurance', meaning: 'The ability of the heart and lungs to keep supplying oxygen during long exercise.' },
            { term: 'Specificity', meaning: 'Training must match the activity or fitness you want to improve.' },
          ],
          flashcards: [
            fc('What does FITT stand for?', 'Frequency, Intensity, Time and Type.'),
            fc('Name three parts of a warm-up.', 'A pulse raiser, mobility or dynamic stretches, and skill-specific practice.'),
          ],
          pages: [
            pg('ni-ks3-pe-1', 'teach', 'Fitness for sport', {
              tutorLine: 'Hi, I am Dash. Being active is fun and good for you. Let us learn how to train safely and play smart.',
              blocks: [
                p('**Physical fitness** means having the qualities your body needs to take part in sport and daily life. Different sports need different **components of fitness**.'),
                table(['Component', 'What it means', 'Example in sport'], [
                  ['Cardiovascular endurance', 'Keeping going with steady oxygen supply', 'Running a cross-country race'],
                  ['Muscular strength', 'The force a muscle can exert', 'A rugby scrum'],
                  ['Muscular endurance', 'Using a muscle many times without tiring', 'Rowing a long race'],
                  ['Flexibility', 'The range of movement at a joint', 'A high kick in taekwondo'],
                  ['Agility', 'Changing direction quickly with control', 'Dodging in netball'],
                  ['Balance', 'Keeping your centre of mass steady over a base', 'Standing on one leg in dance'],
                  ['Coordination', 'Using senses and body parts together smoothly', 'Hitting a tennis ball'],
                  ['Power', 'Strength used quickly', 'A long jump take-off'],
                  ['Reaction time', 'How quickly you respond to a signal', 'A sprinter leaving the blocks'],
                ]),
                p('To improve fitness you use the **FITT** principle: **F**requency (how often), **I**ntensity (how hard), **T**ime (how long) and **T**ype (what kind of training). Training must also follow the principles of **overload** (working harder than normal), **progression** (increasing gradually) and **specificity** (matching the activity you want to improve).'),
                key('Children and young people aged 5 to 18 should aim for an average of at least 60 minutes of moderate-to-vigorous physical activity every day, and build in activities that strengthen muscles and bones a few days a week.', 'Being active'),
                tip('Always warm up before exercise and cool down after it. A warm-up raises heart rate and warms muscles; a cool-down helps heart rate return to normal more slowly.', 'Safety'),
              ],
            }),
            pg('ni-ks3-pe-2', 'example', 'Applying training ideas and tactics', {
              blocks: [
                eg('A footballer wants to improve her shooting power. Which training should she add?', ['Shooting needs strength used quickly, which is power.', 'Jumping, bounding and medicine-ball throws build power in the legs.', 'She should add these a few times a week and increase the effort gradually (progression).'], 'Power training, increased gradually'),
                eg('Your team is losing possession in a 3-a-side game. What tactic can help?', ['Spread out to create space and make the pitch bigger.', 'Pass ahead of your team-mate so they can run onto the ball.', 'Make space before you receive the ball rather than waiting for it.'], 'Create space and pass into the space'),
                tip('Tactics are decisions: think “where is the space?” and “who is free?” before you receive the ball.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-pe-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-pe-p1', 'Which component of fitness describes the ability to change direction quickly and with control?', ['Agility', 'Flexibility', 'Reaction time', 'Strength'], 0, 'Agility is changing direction quickly and under control, such as dodging an opponent. Flexibility is the range of movement at a joint.'),
                tf('xq-ni-ks3-pe-p2', 'A warm-up raises the heart rate and warms the muscles, which helps reduce the risk of injury.', true, 'A pulse raiser and gentle movement increase blood flow and muscle temperature before harder exercise.'),
                fill('xq-ni-ks3-pe-p3', 'FITT stands for Frequency, Intensity, [[1]] and Type.', [['time']], 'FITT stands for Frequency, Intensity, Time and Type. Time is how long the exercise lasts.'),
              ],
            }),
            pg('ni-ks3-pe-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-pe-q1', 'Which is the best example of muscular endurance?', ['Touching your toes while sitting', 'Doing many push-ups without stopping', 'Sprinting 10 metres once', 'Balancing on one leg'], 1, 'Muscular endurance is using a muscle many times without tiring, such as doing repeated push-ups.'),
                match('xq-ni-ks3-pe-q2', 'Match each component of fitness to its meaning.', ['Agility', 'Balance', 'Coordination'], ['Keeping your centre of mass steady over a base', 'Using senses and body parts together smoothly', 'Changing direction quickly with control'], [2, 0, 1], 'Agility is changing direction quickly, balance is keeping your centre of mass steady, and coordination is using senses and body parts together smoothly.'),
                order('xq-ni-ks3-pe-q3', 'Put these parts of a warm-up in the correct order.', ['Dynamic stretches', 'Pulse raiser', 'Skill-specific practice'], [1, 0, 2], 'A warm-up starts with a pulse raiser, then mobility or dynamic stretches, and finishes with practice of the skills for the activity.'),
              ],
              blocks: [key('Each sport needs different components of fitness. Train with FITT, overload, progression and specificity, and always warm up and cool down.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Healthy active lifestyles and sport',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-pe-c1', 'How much physical activity should young people aged 5 to 18 aim for each day, on average?', ['At least 60 minutes', 'At least 5 minutes', 'At least 15 minutes', 'No activity is needed'], 0, 'UK health guidance says young people aged 5 to 18 should average at least 60 minutes of moderate-to-vigorous activity each day.'),
          tf('xq-ni-ks3-pe-c2', 'Recovery time helps muscles repair and get stronger after exercise.', true, 'Rest lets muscles repair the small damage from exercise and rebuild stronger. Overtraining without rest can cause injury.'),
          fill('xq-ni-ks3-pe-c3', 'The training principle that says training must match the activity you want to improve is called [[1]].', [['specificity']], 'Specificity means choosing training that develops the exact fitness or skill your sport needs.'),
          multi('xq-ni-ks3-pe-c4', 'Which two tactical ideas help a team keep possession in invasion games?', ['Create space by spreading out', 'Move into space to receive a pass', 'All players stand still', 'Every player chases the ball at once'], [0, 1], 'Spreading out and moving into space make it easier to pass and keep the ball. Standing still or all chasing the ball leaves no passing options.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-pe-b1', 'What does a cool-down help to do?', ['Slowly lower heart rate and remove waste products', 'Raise heart rate quickly before exercise', 'Increase the risk of injury', 'Replace all future warm-ups'], 0, 'A cool-down uses gentle exercise and stretches to help the heart rate return to normal gradually.'),
        tf('xq-ni-ks3-pe-b2', 'Muscular strength is the amount of force a muscle can exert against a resistance.', true, 'Muscular strength is the maximum force a muscle can produce, for example in a heavy lift.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-re',
    topic: {
      id: 'ni-ks3-re',
      title: 'Beliefs, practices and ethics',
      strand: 'Religious education',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore the beliefs and practices of major world religions and learn to reason about ethical questions with respect.',
      objectives: [
        'Explore beliefs and practices of the main religions and ethical questions.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-re',
          title: 'Beliefs, practices and ethics',
          subtitle: 'World religions and reasoned ethical thinking',
          objective: 'Describe key beliefs and practices of major world religions, and explain how beliefs can guide ethical decisions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ethics', meaning: 'Thinking carefully about what is right and wrong.' },
            { term: 'Belief', meaning: 'Something a person accepts as true, often without proof.' },
            { term: 'Practice', meaning: 'An action that believers do as part of their religion, such as praying or giving to charity.' },
          ],
          flashcards: [
            fc('Name the holy book of Islam.', 'The Qur’an.'),
            fc('What is the Golden Rule?', 'Treat others as you would like them to treat you. Many religions teach a version of it.'),
          ],
          pages: [
            pg('ni-ks3-re-1', 'teach', 'Beliefs and practices', {
              tutorLine: 'Hello, I am Sage. We are going to learn about what people believe, how they practise their faith, and how beliefs shape decisions.',
              blocks: [
                p('In Northern Ireland and around the world, people follow many religions and also hold non-religious worldviews such as humanism. Learning about them helps us understand others. In religious education you **describe** beliefs fairly, **explain** how they shape life, and **evaluate** ideas with reasons; you do not have to agree with them.'),
                table(['Religion', 'Key text', 'Beliefs and practices'], [
                  ['Christianity', 'The Bible', 'Jesus is central. Many worship on Sundays in churches, and mark festivals such as Christmas and Easter.'],
                  ['Islam', 'The Qur’an', 'One God (Allah). The Five Pillars include praying five times a day, giving to the poor and fasting in Ramadan.'],
                  ['Judaism', 'The Torah', 'One God. The Sabbath (Shabbat) is a weekly day of rest from Friday evening to Saturday evening.'],
                  ['Hinduism', 'The Vedas', 'Beliefs include dharma (duty) and karma. Many celebrate Diwali, the festival of lights.'],
                  ['Sikhism', 'The Guru Granth Sahib', 'One God. The langar is a free community kitchen, and Vaisakhi is an important festival.'],
                  ['Buddhism', 'The Tripitaka (Pali canon)', 'Teachings include the Four Noble Truths and the Eightfold Path. Many meditate and celebrate Wesak.'],
                ]),
                ul([
                  'A **belief** is something a person trusts to be true, such as belief in one God.',
                  'A **practice** is an action believers do, such as praying, worship, fasting or charity.',
                  'A **festival** is a special time of celebration or remembrance.',
                ]),
                key('Many religions teach a version of the Golden Rule: treat others as you want them to treat you. This shows how beliefs can guide ethical choices.', 'Golden Rule'),
                tip('Respect does not mean avoiding questions. You can ask hard questions about beliefs as long as you treat people fairly and do not insult them.', 'Classroom tip'),
              ],
            }),
            pg('ni-ks3-re-2', 'example', 'Answering questions about religion and ethics', {
              blocks: [
                eg('Which religion shares free meals in a langar?', ['The langar is a free kitchen found in a gurdwara.', 'The gurdwara is the place of worship of Sikhs.', 'Sikhism teaches that everyone is equal and should be served food.'], 'Sikhism'),
                eg('Ethical question: “Should we help a neighbour who is hungry?” Give a reasoned answer.', ['Give a view: yes, we should help people in need.', 'Explain a belief: many religions teach charity and care for the poor.', 'Give another view: some people argue that help must be balanced with not creating dependence.', 'Reach a conclusion: caring for others is widely held to be right, so helping is a strong ethical choice.'], 'Help is a strong ethical choice, supported by many beliefs'),
                tip('Use the pattern: view, belief or reason, alternative view, conclusion.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-re-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-re-p1', 'Which religion follows the Five Pillars, including praying five times a day?', ['Buddhism', 'Islam', 'Judaism', 'Hinduism'], 1, 'The Five Pillars of Islam include the declaration of faith, prayer five times a day, charity, fasting in Ramadan and pilgrimage.'),
                tf('xq-ni-ks3-re-p2', 'The Guru Granth Sahib is the holy scripture of Sikhism.', true, 'The Guru Granth Sahib is the Sikh holy scripture and is respected as the final Guru.'),
                fill('xq-ni-ks3-re-p3', 'In Judaism, the weekly day of rest from Friday evening to Saturday evening is called [[1]].', [['shabbat', 'sabbath', 'shabbos']], 'Shabbat (Sabbath) is the Jewish day of rest and worship.'),
              ],
            }),
            pg('ni-ks3-re-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-re-q1', 'Which festival is celebrated by Hindus and Sikhs as a festival of lights?', ['Easter', 'Ramadan', 'Diwali', 'Wesak'], 2, 'Diwali is the festival of lights, celebrated by Hindus and Sikhs, and also by some Jains.'),
                match('xq-ni-ks3-re-q2', 'Match each religion to its holy text.', ['Islam', 'Judaism', 'Hinduism'], ['The Vedas', 'The Qur’an', 'The Torah'], [1, 2, 0], 'Islam’s holy book is the Qur’an, Judaism’s is the Torah, and Hinduism’s oldest scriptures are the Vedas.'),
                tf('xq-ni-ks3-re-q3', 'Many religions teach a version of the Golden Rule: treat others as you would like them to treat you.', true, 'The Golden Rule appears in many forms in Christianity, Islam, Judaism, Hinduism, Sikhism and Buddhism, among others.'),
              ],
              blocks: [key('Religions have their own holy texts, beliefs and practices. Ethics is about giving reasons for what is right and wrong, and considering other views.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Beliefs, practices and ethics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-re-c1', 'What is an ethical question?', ['A question only about the date of a festival', 'A question with no meaning', 'A mathematical question', 'A question about what is right and wrong'], 3, 'An ethical question asks what is right or wrong, fair or unfair, and good or bad.'),
          tf('xq-ni-ks3-re-c2', 'Freedom of religion means people are free to follow their own beliefs or to have no religion.', true, 'Freedom of religion is a human right: people may choose and practise their faith, or hold no religion.'),
          fill('xq-ni-ks3-re-c3', 'In Sikhism, a free community kitchen where people share a meal is called a [[1]].', [['langar']], 'A langar is a free community kitchen, usually in a gurdwara, where everyone sits together and shares food.'),
          order('xq-ni-ks3-re-c4', 'Put these steps in order for answering an ethics question well.', ['Give a reasoned conclusion', 'State one clear point of view', 'Explain a related belief or teaching', 'Describe a different viewpoint'], [1, 2, 3, 0], 'First state your view, then explain a belief or teaching that supports it, describe a different viewpoint, and finish with a reasoned conclusion.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-re-b1', 'Which is the holy book of Islam?', ['The Bible', 'The Vedas', 'The Torah', 'The Qur’an'], 3, 'The Qur’an is the holy book of Islam.'),
        tf('xq-ni-ks3-re-b2', 'Wesak is an important festival for Buddhists.', true, 'Wesak celebrates the birth, enlightenment and death (passing) of the Buddha.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-llw',
    topic: {
      id: 'ni-ks3-llw-employability',
      title: 'Employability',
      strand: 'Employability',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore careers, the skills employers value, how enterprise works, and how to apply for a job.',
      objectives: [
        'Explore careers, work and enterprise skills.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-llw-employability',
          title: 'Careers, skills and enterprise',
          subtitle: 'What employers look for and how to plan for work',
          objective: 'Identify employability and enterprise skills, describe how to apply for a job, and work out simple profit.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Entrepreneur', meaning: 'A person who takes a risk to set up a new business or project.' },
            { term: 'CV', meaning: 'A short written summary of your education, skills and experience.' },
            { term: 'Profit', meaning: 'Sales revenue minus costs: the money a business keeps.' },
          ],
          flashcards: [
            fc('Give three employability skills.', 'For example: communication, teamwork, problem-solving, time management, digital skills and resilience.'),
            fc('What is profit?', 'Sales revenue minus costs.'),
          ],
          pages: [
            pg('ni-ks3-llw-employability-1', 'teach', 'Skills for work', {
              tutorLine: 'Hello, I am Civic. Work is changing fast, but the skills that help you succeed are easy to understand and practise now.',
              blocks: [
                p('**Employability** is the set of skills and attitudes that help you get, keep and do well in a job. Some skills are specific to a job; **transferable skills** can be used in many different jobs.'),
                table(['Skill', 'What it looks like'], [
                  ['Communication', 'Listening carefully and explaining ideas clearly'],
                  ['Teamwork', 'Working well with others towards a shared goal'],
                  ['Problem-solving', 'Finding a way around a difficulty'],
                  ['Resilience', 'Keeping going after a setback'],
                  ['Time management', 'Planning your work to meet deadlines'],
                  ['Digital skills', 'Using computers and technology safely and confidently'],
                ]),
                p('**Enterprise** means spotting an opportunity and organising resources to make something happen. An **entrepreneur** takes a risk to start a business or project. Enterprise skills include creativity, planning, taking the initiative and managing money. **Profit = sales revenue − costs.**'),
                ul([
                  'A **CV** lists your education, skills and experience, and usually includes two references.',
                  'A **cover letter** or application form explains why you want the job and why you fit it.',
                  'In an **interview**, research the employer, prepare examples, dress smartly and arrive early.',
                  'Workers have **rights** such as fair pay (including the minimum wage for most jobs), safe working conditions and protection from unfair treatment.',
                  'Workers also have **responsibilities**, such as following health and safety rules, being reliable and treating colleagues fairly.',
                ]),
                tip('On a CV, do not just list a skill such as “teamwork”. Add a short example: “Captained the school netball team and organised practices”. Use evidence from school, clubs, volunteering or part-time work.', 'Common mistake'),
              ],
            }),
            pg('ni-ks3-llw-employability-2', 'example', 'Planning for work and enterprise', {
              blocks: [
                eg('Which skills would help in a job as a care assistant?', ['Care assistants talk to residents, so communication and listening are vital.', 'They work with nurses and families, so teamwork matters.', 'They follow routines and schedules, so time management is needed.', 'They need patience and resilience when days are busy.'], 'Communication, teamwork, time management and resilience'),
                eg('A group sells cakes at a school event. They sell 40 cakes at £1.50 each. Costs are £25. What is the profit?', ['Sales revenue = 40 × £1.50 = £60.', 'Profit = revenue − costs = £60 − £25.', 'Profit = £35.'], '£35 profit'),
                tip('When you plan an enterprise project, always list your fixed costs (equipment) and your costs per item before setting a price.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-llw-employability-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-llw-employability-p1', 'Which skill is shown when you listen carefully and explain your ideas clearly?', ['Flexibility', 'Stamina', 'Communication', 'Hand–eye coordination'], 2, 'Communication is about sharing and understanding information, including listening and speaking clearly.'),
                tf('xq-ni-ks3-llw-employability-p2', 'A CV should include your education, your skills and any experience.', true, 'Employers read a CV to find out about your qualifications, skills and experience, so all three should be included.'),
                num('xq-ni-ks3-llw-employability-p3', 'A stall takes £45 and its costs are £20. What is the profit, in pounds?', 25, 'Profit = sales revenue − costs = £45 − £20 = £25.', { unit: '£', hint: 'Subtract the costs from the money taken.' }),
              ],
            }),
            pg('ni-ks3-llw-employability-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-llw-employability-q1', 'Which of these is an enterprise skill?', ['Copying others without question', 'Taking the initiative', 'Ignoring customers', 'Avoiding planning'], 1, 'Taking the initiative means spotting what needs doing and starting it yourself, which is a key enterprise skill.'),
                match('xq-ni-ks3-llw-employability-q2', 'Match each skill to its example.', ['Teamwork', 'Problem-solving', 'Time management'], ['Finding a way around an obstacle', 'Working well with others towards a goal', 'Planning your day to meet a deadline'], [1, 0, 2], 'Teamwork is working with others towards a goal, problem-solving is finding a way around an obstacle, and time management is planning your time to meet deadlines.'),
                tf('xq-ni-ks3-llw-employability-q3', 'The minimum wage is the lowest amount per hour that most employers can legally pay a worker.', true, 'The national minimum wage sets the legal minimum hourly pay for most workers, depending on their age and status.'),
              ],
              blocks: [key('Employability skills are transferable. Enterprise means spotting opportunities and taking risks, and profit is sales revenue minus costs.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Employability',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-llw-employability-c1', 'What is an entrepreneur?', ['Someone who takes a risk to set up a new business', 'Only someone who works in a bank', 'A customer who buys things', 'A company rule about holidays'], 0, 'An entrepreneur takes the risk of starting and running a new business or enterprise.'),
          tf('xq-ni-ks3-llw-employability-c2', 'Equal opportunities at work mean people should be treated fairly regardless of their background.', true, 'Equal opportunities means people should have the same chances at work and not be treated unfairly because of their background.'),
          fill('xq-ni-ks3-llw-employability-c3', 'A short written summary of your education, skills and experience is called a [[1]].', [['cv', 'résumé', 'resume']], 'A CV (curriculum vitae) summarises your education, skills and experience for an employer.'),
          multi('xq-ni-ks3-llw-employability-c4', 'Which two statements show good preparation for a job interview?', ['Research the company', 'Prepare examples of your skills', 'Arrive without reading the job description', 'Forget the name of the business'], [0, 1], 'Researching the employer and preparing examples of your skills show you are interested and ready. Not reading the job description or forgetting the company name is poor preparation.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-llw-employability-b1', 'Profit is…', ['Sales revenue minus costs', 'Sales revenue plus costs', 'Always the same as costs', 'Money borrowed from a bank'], 0, 'Profit is what is left when costs are subtracted from sales revenue.'),
        fill('xq-ni-ks3-llw-employability-b2', 'Costs are £12 and sales are £30. Profit is £[[1]].', [['18']], 'Profit = £30 − £12 = £18.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-llw',
    topic: {
      id: 'ni-ks3-llw-citizenship',
      title: 'Local and Global Citizenship',
      strand: 'Citizenship',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore diversity, rights, equality, democracy and active citizenship in Northern Ireland and the wider world.',
      objectives: [
        'Explore diversity, rights, equality, democracy and active citizenship.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-llw-citizenship',
          title: 'Diversity, rights and democracy',
          subtitle: 'Rights and responsibilities and how citizens take action',
          objective: 'Explain diversity, rights and equality, describe how democracy works, and plan active citizenship actions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Democracy', meaning: 'A system where people have a say in how they are governed, usually by electing representatives.' },
            { term: 'Diversity', meaning: 'The mix of different people, cultures, beliefs and identities in a group.' },
            { term: 'Active citizenship', meaning: 'Taking action with others to bring about positive change.' },
          ],
          flashcards: [
            fc('What is diversity?', 'The mix of different people, cultures, beliefs and identities in a society.'),
            fc('Name three actions an active citizen can take.', 'For example: volunteering, campaigning, starting or signing a petition, contacting an elected representative, or raising money for a cause.'),
          ],
          pages: [
            pg('ni-ks3-llw-citizenship-1', 'teach', 'Rights, equality and democracy', {
              tutorLine: 'Hello, I am Civic. Being a citizen is about rights, responsibilities and taking action to make things better.',
              blocks: [
                p('Northern Ireland is a **diverse** society. People differ in religion, culture, nationality, language, age, ability, gender and family background. **Equality** means everyone should have the same rights and chances. Laws protect people from unfair discrimination because of factors such as religion, race, disability, sex and age.'),
                ul([
                  'The **UN Convention on the Rights of the Child** includes the right to education, to play and rest, to a voice in matters that affect you, and to be protected from harm.',
                  'The **European Convention on Human Rights** protects rights such as freedom of expression, freedom of thought and religion, and the right to a fair trial. The UK Human Rights Act 1998 brings these rights into UK law.',
                  'Rights come with **responsibilities**: we should respect other people’s rights too. Freedom of expression has limits, such as when speech threatens or harms others.',
                ]),
                table(['Level', 'What it does', 'Example'], [
                  ['School council', 'Gives pupils a say in school life', 'Suggesting changes to lunchtime clubs'],
                  ['Local council', 'Runs local services', 'Bins, parks, leisure centres'],
                  ['Northern Ireland Assembly', 'Makes laws on devolved matters', 'Meets at Stormont in Belfast'],
                  ['UK Parliament', 'Makes laws for the whole of the UK', 'Meets at Westminster in London'],
                ]),
                p('**Democracy** means people have a say in how they are governed, usually by electing representatives. In Northern Ireland, people vote in local council elections, Assembly elections and UK general elections.'),
                key('Active citizenship goes beyond knowing your rights: it means taking action such as volunteering, campaigning, signing a petition, contacting a representative or raising money for a cause. A good citizenship action is peaceful, legal and respectful of other people’s rights, even when you disagree with them.', 'Remember'),
              ],
            }),
            pg('ni-ks3-llw-citizenship-2', 'example', 'Planning a citizenship action', {
              blocks: [
                eg('Your group wants more litter bins in the local park. What should you do?', ['Identify the issue: litter is a problem because bins are too far apart.', 'Research: count the bins, record where litter collects, check what the council provides.', 'Plan: write a short letter or petition to the local council with your evidence.', 'Take action: collect signatures and ask to present your idea to a councillor.', 'Evaluate: did the council respond? What would you do differently next time?'], 'A researched, peaceful campaign aimed at the local council'),
                eg('A pupil posts a cruel joke about a classmate online. Which rights are involved?', ['The pupil has freedom of expression.', 'But other people have the right to dignity and to be protected from harm.', 'Freedom of expression does not protect threats or bullying, so the post is irresponsible.'], 'Free expression does not give a right to bully or threaten others'),
                tip('Link every action to the right it protects or the responsibility it shows.', 'Quick tip'),
              ],
            }),
            pg('ni-ks3-llw-citizenship-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-llw-citizenship-p1', 'What is meant by “active citizenship”?', ['Only voting once every few years', 'Reading about the news', 'Taking action to bring about positive change', 'Obeying every rule without question'], 2, 'Active citizenship means taking action, alone or with others, to make a positive difference in your school, community or the wider world.'),
                tf('xq-ni-ks3-llw-citizenship-p2', 'In a democracy, citizens elect representatives to make decisions on their behalf.', true, 'In a democracy people choose representatives through elections to make laws and decisions for them.'),
                fill('xq-ni-ks3-llw-citizenship-p3', 'The Northern Ireland Assembly meets at [[1]] in Belfast.', [['stormont']], 'The Northern Ireland Assembly sits at Stormont, in Belfast.'),
              ],
            }),
            pg('ni-ks3-llw-citizenship-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-llw-citizenship-q1', 'Which right is protected by equality laws in Northern Ireland?', ['The right to never pay tax', 'Freedom from discrimination because of religion or race', 'The right to ignore the law', 'Only the rights of landowners'], 1, 'Equality laws in Northern Ireland protect people from discrimination on grounds such as religion, race, disability, sex and age.'),
                match('xq-ni-ks3-llw-citizenship-q2', 'Match each action to what it involves.', ['Campaigning', 'Volunteering', 'Petition'], ['Giving your time for free to help others', 'Collecting signatures to ask for change', 'Working with others to raise awareness of an issue'], [2, 0, 1], 'Campaigning raises awareness and pressures for change, volunteering gives time for free, and a petition collects signatures to ask for change.'),
                tf('xq-ni-ks3-llw-citizenship-q3', 'The United Nations Convention on the Rights of the Child says children have the right to an education.', true, 'The Convention, adopted by the United Nations in 1989, recognises every child’s right to education.'),
              ],
              blocks: [key('Diversity is the mix of people in society. Rights come with responsibilities, democracy uses elections, and active citizens take peaceful action.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Local and Global Citizenship',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-llw-citizenship-c1', 'What is diversity?', ['The mix of different people, cultures and identities in a group', 'Everyone being exactly the same', 'A type of election', 'A law made by the Assembly'], 0, 'Diversity describes the range of different people, cultures, beliefs and identities in a group or society.'),
          tf('xq-ni-ks3-llw-citizenship-c2', 'Freedom of expression has limits, such as when speech makes threats or harms others.', true, 'Rights are balanced: freedom of expression does not include the right to threaten, bully or incite violence.'),
          fill('xq-ni-ks3-llw-citizenship-c3', 'A formal request signed by many people asking for a change is called a [[1]].', [['petition']], 'A petition is a list of signatures asking an authority to take action or change a decision.'),
          order('xq-ni-ks3-llw-citizenship-c4', 'Put the steps of a citizenship action project in the correct order.', ['Evaluate what happened', 'Identify the issue', 'Research the issue', 'Take action'], [1, 2, 3, 0], 'Start by identifying the issue, research it, take action, and finally evaluate what happened.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-llw-citizenship-b1', 'Taking part in an election by voting is an example of…', ['Breaking the law', 'A form of enterprise', 'A type of petition', 'Taking part in democracy'], 3, 'Voting is a way citizens take part in democracy and have a say in who represents them.'),
        tf('xq-ni-ks3-llw-citizenship-b2', 'Rights and responsibilities often go together.', true, 'For example, the right to free expression comes with the responsibility to respect the rights and reputation of others.'),
      ],
    },
  },
  {
    courseId: 'ni-ks3-llw',
    topic: {
      id: 'ni-ks3-llw-personal',
      title: 'Personal Development',
      strand: 'Personal development',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore health, positive relationships, emotional wellbeing and personal finance, and plan personal goals.',
      objectives: [
        'Explore health, relationships, emotional wellbeing and personal finance.',
      ],
      lessons: [
        {
          id: 'xl-ni-ks3-llw-personal',
          title: 'Health, relationships and managing money',
          subtitle: 'Looking after your body, mind and money',
          objective: 'Describe habits for physical and emotional health, positive relationships and budgeting, and set a SMART goal.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Budget', meaning: 'A plan that compares the money you receive with the money you spend.' },
            { term: 'Income', meaning: 'Money you receive, such as pocket money, wages or a gift.' },
            { term: 'Wellbeing', meaning: 'How you feel physically and emotionally, and how you cope with everyday life.' },
          ],
          flashcards: [
            fc('What is income?', 'Money you receive, such as pocket money, wages or earnings.'),
            fc('Who can you talk to if you feel unsafe or very worried?', 'A trusted adult, such as a parent, carer or teacher. Childline is free and private on 0800 1111.'),
          ],
          pages: [
            pg('ni-ks3-llw-personal-1', 'teach', 'Health and wellbeing', {
              tutorLine: 'Hello, I am Civic. Looking after your health, your relationships and your money helps you handle whatever life brings.',
              blocks: [
                p('**Health** has physical and emotional parts. To stay physically healthy: eat a balanced diet with plenty of fruit and vegetables; be active for about 60 minutes a day; sleep well; wash and keep clean; and avoid harmful substances such as tobacco, alcohol and illegal drugs.'),
                p('**Emotional wellbeing** is about understanding and managing your feelings. Everyone feels sad, angry or worried sometimes. Healthy ways to cope include talking to someone you trust, taking slow breaths, breaking work into small steps, being active, resting and spending time on hobbies. If you or a friend feels unsafe or very worried, tell a trusted adult, such as a parent, carer or teacher. **Childline** is free and private on **0800 1111**.'),
                table(['Positive relationship', 'Unhealthy relationship'], [
                  ['Listening to the other person’s point of view', 'Ignoring messages on purpose to cause worry'],
                  ['Respecting boundaries and privacy', 'Sharing private photos without permission'],
                  ['Being honest and kind', 'Making someone feel small or afraid'],
                  ['Sorting out arguments calmly', 'Threatening or bullying'],
                ]),
                key('People with a budget plan their **income** and their **spending**. **Needs** are things you must have to live safely and healthily; **wants** are nice to have but not essential. Save first, spend second.', 'Money'),
                tip('A good goal is **SMART**: Specific, Measurable, Achievable, Relevant and Time-bound. “I will run for 20 minutes three times a week for the next month” is SMART.', 'SMART goals'),
              ],
            }),
            pg('ni-ks3-llw-personal-2', 'example', 'Budgets and tricky situations', {
              blocks: [
                eg('Maya gets £15 pocket money and spends £9 on snacks and a magazine. How do you make a budget?', ['Income: £15.', 'Spending: £9.', 'Saved: £15 − £9 = £6. She could plan to save part of the £6 each month.'], 'Income £15, spending £9, saving £6'),
                eg('A friend tells you a secret that worries you: they are being bullied online. What should you do?', ['Listen and take it seriously. Do not promise to keep a secret that keeps someone at risk.', 'Say what the bullying is and why it is wrong: nobody deserves to be bullied.', 'Help your friend tell a trusted adult, or tell one yourself.'], 'Tell a trusted adult so your friend can get help'),
                tip('Keep money safe online: never share your PIN, passwords or bank details, and check an offer is genuine before paying.', 'Online safety'),
              ],
            }),
            pg('ni-ks3-llw-personal-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-ks3-llw-personal-p1', 'Which of these is a “need” rather than a “want”?', ['The latest phone', 'A safe place to live', 'A new video game', 'Designer trainers'], 1, 'A safe place to live is a need: you must have it to live safely and healthily. The others are nice to have but not essential.'),
                tf('xq-ni-ks3-llw-personal-p2', 'A budget compares your income with your spending.', true, 'A budget is a plan that sets out the money you receive (income) and the money you spend (spending).'),
                fill('xq-ni-ks3-llw-personal-p3', 'Money you receive is called your [[1]].', [['income', 'earnings']], 'Income is money you receive, for example pocket money, wages or a gift.'),
              ],
            }),
            pg('ni-ks3-llw-personal-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-ks3-llw-personal-q1', 'Which is a healthy way to manage stress before a test?', ['Stay up all night worrying', 'Skip meals and sleep', 'Avoid asking anyone for help', 'Break work into small steps and take short breaks'], 3, 'Breaking work into small steps, taking breaks and asking for help are healthy ways to manage stress.'),
                match('xq-ni-ks3-llw-personal-q2', 'Match each money word to its meaning.', ['Needs', 'Wants', 'Savings'], ['Things you could live without but would like', 'Money set aside for later', 'Things you must have to live safely and healthily'], [2, 0, 1], 'Needs are essential, wants are nice to have, and savings are money you keep for later.'),
                num('xq-ni-ks3-llw-personal-q3', 'Maya gets £15 pocket money and spends £9. How many pounds does she have left?', 6, '£15 − £9 = £6 left.', { unit: '£', hint: 'Subtract the spending from the income.' }),
              ],
              blocks: [key('Look after your body and mind, treat others with respect, tell a trusted adult if you feel unsafe, and plan your money with a budget.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Personal Development',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-ks3-llw-personal-c1', 'Which of these is a positive relationship behaviour?', ['Ignoring messages on purpose to create worry', 'Sharing private photos without permission', 'Listening to the other person’s point of view', 'Making someone feel small in front of others'], 2, 'Listening to the other person’s point of view shows respect and helps build trust. The other options are harmful behaviours.'),
          tf('xq-ni-ks3-llw-personal-c2', 'If you feel unsafe or very worried, telling a trusted adult is a good step.', true, 'A trusted adult such as a parent, carer or teacher can help you get support and keep you safe.'),
          fill('xq-ni-ks3-llw-personal-c3', 'A goal that is Specific, Measurable, Achievable, Relevant and Time-bound is called a [[1]] goal.', [['smart']], 'SMART stands for Specific, Measurable, Achievable, Relevant and Time-bound.'),
          multi('xq-ni-ks3-llw-personal-c4', 'Which two help to keep your money safe online?', ['Never sharing your PIN or passwords', 'Checking a website or offer is genuine before paying', 'Sharing your bank details in a message', 'Using the same simple password everywhere'], [0, 1], 'Never share your PIN or passwords, and check that a website or offer is genuine before you pay. Sharing bank details or using one simple password is unsafe.'),
        ],
      },
      booster: [
        mcq('xq-ni-ks3-llw-personal-b1', 'Which of these helps emotional wellbeing?', ['Bottling up feelings for years', 'Never resting', 'Talking to someone you trust', 'Hiding problems from everyone'], 2, 'Talking to someone you trust helps you understand and manage difficult feelings.'),
        tf('xq-ni-ks3-llw-personal-b2', 'Borrowing money means you have to pay it back, often with interest.', true, 'When you borrow money, you agree to repay it, and lenders usually charge interest, which is an extra amount on top.'),
      ],
    },
  },
];
