import { eg, fc, fill, key, match, mcq, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Scotland National 5 and Higher expansion file (S6):
 * N5 French, Spanish, Business Management, Economics, Psychology, Sociology;
 * Higher Biology (2 topics), Chemistry (2 topics) and Physics (2 topics).
 */
export const expS6: TopicExpansion[] = [
  {
    courseId: 'scotland-n5-french',
    topic: {
      id: 'n5-french-using',
      title: 'Using French in everyday contexts',
      strand: 'Speaking, reading and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk and write about yourself, school, free time and holidays in French using the present tense and opinions.',
      objectives: ['Talk about yourself, school, free time and holidays in French.', 'Write accurate texts and understand spoken French.'],
      lessons: [
        {
          id: 'xl-n5-french-using',
          title: 'French for everyday life',
          subtitle: 'Talking about yourself, school, free time and holidays',
          objective: 'Talk and write about yourself, school, free time and holidays in French, and use the present tense accurately.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Je m’appelle…', meaning: 'My name is…' },
            { term: 'J’habite à…', meaning: 'I live in…' },
            { term: 'J’aime…', meaning: 'I like…' },
          ],
          flashcards: [
            fc('How do you say “I live in Glasgow” in French?', 'J’habite à Glasgow.'),
            fc('How do you say “I do not like maths” in French?', 'Je n’aime pas les maths.'),
          ],
          pages: [
            pg('n5-french-using-1', 'teach', 'Talking about yourself and your life', {
              tutorLine: 'Bonjour! Je suis Mira. Let us build sentences you can use about yourself, school, free time and holidays.',
              blocks: [
                p('To say who you are, use **Je m’appelle…**. To say where you live, use **J’habite à…** for a town: *J’habite à Édimbourg.* For a country, use **en** for feminine countries: *J’habite en Écosse.*'),
                table(['Subject', 'Jouer (to play)', 'Regarder (to watch)'], [
                  ['je', 'joue', 'regarde'],
                  ['tu', 'joues', 'regardes'],
                  ['il / elle / on', 'joue', 'regarde'],
                  ['nous', 'jouons', 'regardons'],
                  ['vous', 'jouez', 'regardez'],
                  ['ils / elles', 'jouent', 'regardent'],
                ]),
                ul(['**Free time:** *Je joue au football.* *Je regarde un film.* *J’écoute de la musique.*', '**Opinions:** *J’aime le français.* *Je n’aime pas les maths.* *J’adore le sport.*', '**Holidays:** *Je vais à Paris.* *En été, je visite le musée.* *Je vais à la plage.*']),
                key('Regular -er verbs drop -er and add e, es, e, ons, ez, ent to match the subject. « Je » uses the ending -e.', 'Remember'),
                tip('To make a sentence negative, put **ne … pas** around the verb. Before a vowel or a mute h, ne becomes **n’**: *Je n’aime pas le sport.*', 'Common mistake'),
              ],
            }),
            pg('n5-french-using-2', 'example', 'Building accurate sentences', {
              blocks: [
                eg('Say what you do at the weekend', ['Start with the subject: **Je**.', 'Choose the verb: regarder. Remove -er and add -e → regarde.', 'Add the rest: **Je regarde la télé le samedi.**'], 'Je regarde la télé le samedi.'),
                eg('Make a sentence negative', ['Positive: **J’aime le sport.**', 'Put ne… pas around the verb: *Je ne aime pas…*', 'Ne shortens to n’ before a vowel: **Je n’aime pas le sport.**'], 'Je n’aime pas le sport.'),
                tip('School subjects take the article: *J’aime le français*, *J’aime les maths*, *J’aime l’anglais* (before a vowel).', 'Quick tip'),
              ],
            }),
            pg('n5-french-using-3', 'practice', 'Your turn', {
              tutorLine: 'À toi! Try these on your own. Check the verb ending carefully.',
              questions: [
                mcq('xq-n5-french-using-p1', 'Which sentence correctly says “I live in Glasgow”?', ['J’habites à Glasgow.', 'Je habite à Glasgow.', 'J’habite à Glasgow.', 'J’habite Glasgow.'], 2, 'With « je », -er verbs end in -e (habite), and « à » is needed before a town: J’habite à Glasgow.'),
                fill('xq-n5-french-using-p2', 'Complete with the correct form of « jouer »: « Le week-end, je [[1]] au football. »', [['joue']], 'Jouer is a regular -er verb, so the je form is joue.'),
                tf('xq-n5-french-using-p3', '« J’aime le français » means “I do not like French”.', false, '« J’aime le français » means “I like French”. To say you do not like it, use « Je n’aime pas le français ».'),
              ],
            }),
            pg('n5-french-using-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-french-using-q1', 'Which sentence means “I am going to Paris”?', ['Je vais Paris.', 'Je vais à Paris.', 'J’habite à Paris.', 'Je vais au Paris.'], 1, '« Aller » means “to go”: Je vais à Paris. Use « à » before a town.'),
                match('xq-n5-french-using-q2', 'Match each French sentence to its English meaning.', ['J’étudie l’anglais.', 'Je regarde la télé.', 'Le week-end, je joue au tennis.'], ['I watch TV.', 'At the weekend, I play tennis.', 'I study English.'], [2, 0, 1], 'J’étudie l’anglais = I study English; Je regarde la télé = I watch TV; Le week-end, je joue au tennis = At the weekend, I play tennis.'),
                fill('xq-n5-french-using-q3', 'Complete with the correct form of « aller »: « Je [[1]] à l’école. »', [['vais']], 'The verb « aller » is irregular: je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont.'),
              ],
              blocks: [key('Use the right -er verb ending for each subject, put ne… pas around the verb for negatives, and use à for towns or en for feminine countries.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Using French in everyday contexts',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-french-using-c1', 'Which sentence correctly means “I do not like maths”?', ['J’aime les maths.', 'Je n’aime pas les maths.', 'Je n’aime les maths pas.', 'Je aime pas les maths.'], 1, 'Ne… pas goes around the verb, and ne shortens to n’ before a vowel: Je n’aime pas les maths.'),
          tf('xq-n5-french-using-c2', '« Nous jouons au football » means “We play football”.', true, 'Jouer with « nous » takes the ending -ons: nous jouons = we play.'),
          order('xq-n5-french-using-c3', 'Put the words in order to make the sentence “I watch TV on Saturdays”.', ['regarde', 'Je', 'la télé', 'le samedi'], [1, 0, 2, 3], 'The sentence is: Je regarde la télé le samedi. Time phrases such as « le samedi » usually go at the end.'),
          fill('xq-n5-french-using-c4', 'Complete with the correct form of « aller »: « Ils [[1]] au cinéma. »', [['vont']], 'Aller is irregular: with « ils » the correct form is vont.'),
        ],
      },
      booster: [
        mcq('xq-n5-french-using-b1', 'Which phrase means “My name is…”?', ['Je vais…', 'J’habite…', 'Je m’appelle…', 'J’aime…'], 2, '« Je m’appelle… » means “My name is…”.'),
        fill('xq-n5-french-using-b2', '« J’habite [[1]] Écosse. » (I live in Scotland)', [['en']], 'Écosse is a feminine country name, so French uses « en »: J’habite en Écosse.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-spanish',
    topic: {
      id: 'n5-spanish-using',
      title: 'Using Spanish in everyday contexts',
      strand: 'Speaking, reading and writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Talk and write about yourself, school, free time and holidays in Spanish using the present tense and opinions.',
      objectives: ['Talk about yourself, school, free time and holidays in Spanish.', 'Write accurate texts and understand spoken Spanish.'],
      lessons: [
        {
          id: 'xl-n5-spanish-using',
          title: 'Spanish for everyday life',
          subtitle: 'Talking about yourself, school, free time and holidays',
          objective: 'Talk and write about yourself, school, free time and holidays in Spanish, and use the present tense accurately.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Me llamo…', meaning: 'My name is…' },
            { term: 'Vivo en…', meaning: 'I live in…' },
            { term: 'Me gusta…', meaning: 'I like…' },
          ],
          flashcards: [
            fc('How do you say “I live in Madrid” in Spanish?', 'Vivo en Madrid.'),
            fc('How do you say “I like books” in Spanish?', 'Me gustan los libros.'),
          ],
          pages: [
            pg('n5-spanish-using-1', 'teach', 'Talking about yourself and your life', {
              tutorLine: '¡Hola! Soy Mira. Let us build sentences about yourself, school, free time and holidays in Spanish.',
              blocks: [
                p('To say who you are, use **Me llamo…**. To say where you live, use **Vivo en…**: *Vivo en Edimburgo.* *Vivo en Escocia.*'),
                table(['Subject', 'Hablar (to speak)', 'Estudiar (to study)'], [
                  ['yo', 'hablo', 'estudio'],
                  ['tú', 'hablas', 'estudias'],
                  ['él / ella / usted', 'habla', 'estudia'],
                  ['nosotros / nosotras', 'hablamos', 'estudiamos'],
                  ['vosotros / vosotras', 'habláis', 'estudiáis'],
                  ['ellos / ellas / ustedes', 'hablan', 'estudian'],
                ]),
                ul(['**Free time:** *Juego al fútbol.* *Escucho música.* *Veo una película.*', '**Opinions:** *Me gusta el español.* *No me gusta el inglés.* *Me encanta el deporte.*', '**Holidays:** *Voy a España.* *En verano, voy a la playa.* *Los fines de semana, visito la ciudad.*']),
                key('Regular -ar verbs drop -ar and add o, as, a, amos, áis, an to match the subject. « Yo » uses the ending -o.', 'Remember'),
                tip('Use **me gusta** with one thing (*Me gusta el fútbol*) and **me gustan** with more than one (*Me gustan los libros*). To say you do not like something, put **no** in front: *No me gusta el inglés.*', 'Common mistake'),
              ],
            }),
            pg('n5-spanish-using-2', 'example', 'Building accurate sentences', {
              blocks: [
                eg('Talk about a hobby', ['Start with « Me gusta » or a verb.', 'jugar is irregular in the yo form: juego.', 'Add “al fútbol”: **Juego al fútbol.**', 'Add a time phrase: **Los sábados juego al fútbol.**'], 'Los sábados juego al fútbol.'),
                eg('Talk about school', ['Subject: **Yo**.', 'Estudiar → drop -ar, add -o → estudio.', 'Add the subject with its article: **Estudio español.**'], 'Estudio español.'),
                tip('The verb « ir » (to go) is irregular: voy, vas, va, vamos, vais, van. Use **a** or **al** for where you go: *Voy a la playa*, *Voy al instituto.*', 'Quick tip'),
              ],
            }),
            pg('n5-spanish-using-3', 'practice', 'Your turn', {
              tutorLine: '¡Vamos! Try these on your own. Check each verb ending carefully.',
              questions: [
                mcq('xq-n5-spanish-using-p1', 'Which sentence correctly says “I study Spanish”?', ['Estudias español.', 'Estudio español.', 'Estudian español.', 'Estudiar español.'], 1, 'With « yo », the regular -ar verb estudiar ends in -o: Estudio español.'),
                fill('xq-n5-spanish-using-p2', 'Complete: « Me [[1]] Ana. » (My name is Ana)', [['llamo']], 'The phrase is « Me llamo Ana »: llamarse with « me » uses the form llamo.'),
                tf('xq-n5-spanish-using-p3', '« Me gusta el fútbol » means “I do not like football”.', false, '« Me gusta el fútbol » means “I like football”. Add « no » in front to say you do not like it: « No me gusta el fútbol ».'),
              ],
            }),
            pg('n5-spanish-using-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-spanish-using-q1', 'Which sentence correctly means “We speak Spanish”?', ['Hablmos español.', 'Hablan español.', 'Hablamos español.', 'Hablas español.'], 2, 'Hablar with « nosotros » takes the ending -amos: Hablamos español.'),
                match('xq-n5-spanish-using-q2', 'Match each Spanish sentence to its English meaning.', ['Me llamo Lucía.', 'Los fines de semana voy a la playa.', 'No me gusta el inglés.'], ['I do not like English.', 'My name is Lucía.', 'At weekends I go to the beach.'], [1, 2, 0], 'Me llamo Lucía = My name is Lucía; Los fines de semana voy a la playa = At weekends I go to the beach; No me gusta el inglés = I do not like English.'),
                fill('xq-n5-spanish-using-q3', 'Complete with the correct form of « ir »: « En verano, [[1]] a España. »', [['voy']], 'Ir is irregular: voy, vas, va, vamos, vais, van. With « yo » use voy.'),
              ],
              blocks: [key('Match the -ar verb ending to the subject, use me gusta or me gustan for opinions, and learn the irregular forms of ir.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Using Spanish in everyday contexts',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-spanish-using-c1', 'Which sentence correctly means “I like books”?', ['Me gusta los libros.', 'Me gustan los libros.', 'Me gustan el libro.', 'No me gustan los libros.'], 1, 'Libros is plural, so Spanish uses « me gustan »: Me gustan los libros.'),
          tf('xq-n5-spanish-using-c2', '« Estudiamos inglés » means “We study English”.', true, 'Estudiar with « nosotros » takes -amos: estudiamos = we study.'),
          order('xq-n5-spanish-using-c3', 'Put the words in order to make the sentence “I like music”.', ['la música', 'gusta', 'Me'], [2, 1, 0], 'The sentence is: Me gusta la música.'),
          fill('xq-n5-spanish-using-c4', 'Complete with the correct form of « ir »: « Mis amigos [[1]] al instituto. »', [['van']], 'Ir is irregular: with « mis amigos » (they) the correct form is van.'),
        ],
      },
      booster: [
        mcq('xq-n5-spanish-using-b1', 'Which phrase means “I live in…”?', ['Me llamo…', 'Vivo en…', 'Me gusta…', 'Voy a…'], 1, '« Vivo en… » means “I live in…”.'),
        fill('xq-n5-spanish-using-b2', '« Me gusta [[1]] música. » (I like music)', [['la']], '« Música » is a feminine singular noun, so it takes the article « la »: Me gusta la música.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-business',
    topic: {
      id: 'n5-bus-units',
      title: 'Understanding business and management',
      strand: 'Business',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How businesses start, grow and are managed through marketing, finance, operations and people.',
      objectives: ['Explain how businesses start and grow and the factors that affect them.', 'Describe management of marketing, finance, operations and people.'],
      lessons: [
        {
          id: 'xl-n5-bus-units',
          title: 'How businesses work',
          subtitle: 'Starting, growing and managing a business',
          objective: 'Explain how businesses start and grow, and describe how marketing, finance, operations and people are managed.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Entrepreneur', meaning: 'A person who takes the risk of starting a new business.' },
            { term: 'Market research', meaning: 'Gathering information about customers and competitors before launching a product.' },
            { term: 'Profit', meaning: 'The money left after costs are subtracted from sales revenue.' },
          ],
          flashcards: [
            fc('What is the difference between goods and services?', 'Goods are things you can touch and buy; services are actions done for a customer.'),
            fc('Name the four parts of the marketing mix.', 'Product, price, place and promotion.'),
          ],
          pages: [
            pg('n5-bus-units-1', 'teach', 'What businesses do', {
              tutorLine: 'Hello, I am Penny. Let us look at how a business starts, grows and is managed.',
              blocks: [
                p('A business makes **goods** (things you can touch, like bread or phones) or provides **services** (actions, like hairdressing or delivery). Businesses meet customers’ needs and wants, create jobs and aim to make a profit.'),
                table(['Sector', 'What it does', 'Example'], [
                  ['Primary', 'Takes raw materials from nature', 'A farm, a fishing boat or a mine'],
                  ['Secondary', 'Turns raw materials into finished goods', 'A bakery or a car factory'],
                  ['Tertiary', 'Provides services', 'A hair salon, a bank or a delivery firm'],
                ]),
                ul(['**Starting a business:** an idea, market research, a business plan and finance from savings, a bank loan or a grant.', '**Growing a business:** attracting more customers, selling new products, entering new markets, or merging with another firm.', '**Factors that affect businesses:** competitors, technology, the economy, new laws, and customer views on ethics and the environment.']),
                key('Businesses exist to meet customers’ needs and wants while making a profit. Profit = sales revenue − costs.', 'Remember'),
                tip('When explaining an answer, give a reason. “The price should fall because competitors offer a cheaper product” is stronger than “The price should fall”.', 'Exam tip'),
              ],
            }),
            pg('n5-bus-units-2', 'example', 'Classifying and calculating', {
              blocks: [
                eg('Classify a business by sector', ['A bakery buys flour from a mill and bakes bread.', 'Baking turns raw materials into a finished product.', 'So the bakery is mainly a secondary sector business.', 'If it also delivers bread to cafés, the delivery is a service.'], 'A bakery is a secondary sector business.'),
                eg('Work out profit', ['Sales revenue is £20,000.', 'Costs are £14,500.', 'Profit = revenue − costs = £20,000 − £14,500.', 'Profit is £5,500.'], '£5,500'),
                tip('The four functions of management are marketing, finance, operations and people. Each one has a clear job to do.', 'Quick tip'),
              ],
            }),
            pg('n5-bus-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Read each question twice before you answer.',
              questions: [
                mcq('xq-n5-bus-units-p1', 'Which of these businesses is in the tertiary sector?', ['A farm growing wheat', 'A car factory', 'A hair salon', 'A furniture workshop'], 2, 'A hair salon provides a service, so it is in the tertiary sector. The others make or grow products.'),
                tf('xq-n5-bus-units-p2', 'Market research can help a business understand its customers before it launches a product.', true, 'Market research gathers information about customers’ wants and competitors’ offerings, which helps a firm make better decisions.'),
                fill('xq-n5-bus-units-p3', 'Profit = sales revenue − [[1]].', [['costs', 'cost', 'total costs', 'expenses']], 'Profit is the money left from sales revenue after all costs have been paid.'),
              ],
            }),
            pg('n5-bus-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-bus-units-q1', 'What is an entrepreneur?', ['A person who checks company accounts', 'A person who takes the risk of starting a new business', 'A customer who buys shares', 'A manager who runs a shop for another firm'], 1, 'An entrepreneur spots an opportunity, takes a risk and sets up a new business.'),
                match('xq-n5-bus-units-q2', 'Match each management function to its main job.', ['Marketing', 'Finance', 'Operations'], ['Planning budgets and monitoring cash flow', 'Finding out what customers want and selling the product', 'Making goods and keeping quality high'], [1, 0, 2], 'Marketing looks at customer needs and selling; finance plans budgets and cash flow; operations makes goods and controls quality.'),
                fill('xq-n5-bus-units-q3', 'A furniture maker buys wood from a forestry company. The forestry company is in the [[1]] sector.', [['primary']], 'The primary sector obtains raw materials such as wood from nature.'),
              ],
              blocks: [key('Businesses start with an idea, research and finance. Managers use marketing, finance, operations and people skills to help the business meet customer needs and grow.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Understanding business and management',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-bus-units-c1', 'Which of these is a source of finance for a business?', ['Retained profit', 'Job description', 'Quality control', 'Market segment'], 0, 'Retained profit is money kept from earlier profits and used to fund the business. The others are business tools or ideas, not sources of finance.'),
          tf('xq-n5-bus-units-c2', 'Good staff training can improve customer service and staff motivation.', true, 'Training helps staff do their jobs well and shows them that the business values them.'),
          order('xq-n5-bus-units-c3', 'Put these steps for launching a new product in a sensible order.', ['Launch the product', 'Carry out market research', 'Write a business plan', 'Check the sales results'], [1, 2, 0, 3], 'Research comes first, then a plan, then the launch, and finally checking how well it sold.'),
          match('xq-n5-bus-units-c4', 'Match each key term to its meaning.', ['Goods', 'Service', 'Profit'], ['The money left after costs are paid', 'Something you can touch and buy', 'An action done for a customer'], [1, 2, 0], 'Goods are physical products; a service is an action; profit is the money left after costs.'),
        ],
      },
      booster: [
        mcq('xq-n5-bus-units-b1', 'What is the main aim of a business in the private sector?', ['To make a profit', 'To give away goods for free', 'To write new laws', 'To remove all competition'], 0, 'Private sector businesses aim to make a profit by meeting customer needs.'),
        fill('xq-n5-bus-units-b2', 'The four parts of the marketing mix are product, price, [[1]] and promotion.', [['place']], 'The marketing mix is product, price, place and promotion. Place is how and where customers buy the product.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-economics',
    topic: {
      id: 'n5-econ-units',
      title: 'Economics of the market and the Scottish economy',
      strand: 'Economics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Scarcity, how supply and demand set prices, and how government taxes, spending and policy affect the Scottish economy.',
      objectives: ['Explain scarcity, markets and supply and demand.', 'Explain government income, spending and economic policies.'],
      lessons: [
        {
          id: 'xl-n5-econ-units',
          title: 'Markets, scarcity and the Scottish economy',
          subtitle: 'Supply, demand, government and policy',
          objective: 'Explain scarcity, how markets set prices through supply and demand, and how government income, spending and policy affect the economy.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Scarcity', meaning: 'When resources are limited but people’s wants are unlimited.' },
            { term: 'Demand', meaning: 'The quantity of a good that buyers are willing and able to buy at a given price.' },
            { term: 'Supply', meaning: 'The quantity of a good that producers are willing to sell at a given price.' },
          ],
          flashcards: [
            fc('What happens to price when demand rises and supply stays the same?', 'The price rises.'),
            fc('Give an example of an indirect tax.', 'VAT, charged on spending on goods and services.'),
          ],
          pages: [
            pg('n5-econ-units-1', 'teach', 'Scarcity, markets and government', {
              tutorLine: 'Hello, I am Sterling. Let us see how choices, markets and government shape the economy.',
              blocks: [
                p('**Scarcity** means resources are limited while wants are unlimited. Because of scarcity, people, firms and governments must make choices. The **opportunity cost** is the value of the next best option you give up.'),
                p('In a market, **demand** falls as price rises and **supply** rises as price rises. The **equilibrium price** is where the amount demanded equals the amount supplied. If demand increases, a shortage pushes the price up. If supply increases, a surplus pushes the price down.'),
                ul(['**Government income:** taxes. Direct taxes are taken from income and wealth (for example income tax). Indirect taxes are charged on spending (for example VAT).', '**Government spending:** public services such as the NHS, schools, roads and police, plus welfare benefits.', '**Economic policies:** fiscal policy (tax and spending), monetary policy (interest rates set by the central bank) and supply-side policy (training, infrastructure and education to raise productivity).']),
                p('The **Scottish economy** includes renewable energy, food and drink, tourism, oil and gas, digital technology and financial services. Economists measure its health by growth, unemployment and inflation.'),
                key('At equilibrium, the quantity demanded equals the quantity supplied. A shortage pushes price up; a surplus pushes price down.', 'Remember'),
              ],
            }),
            pg('n5-econ-units-2', 'example', 'Explaining cause and effect', {
              blocks: [
                eg('Why do prices rise?', ['A new trend makes a pair of trainers very popular.', 'Demand increases at each price.', 'At the old price there is a shortage.', 'Sellers raise the price until demand matches supply again.'], 'The equilibrium price rises.'),
                eg('Direct or indirect tax?', ['Income tax is taken from wages before you receive them.', 'VAT is added when you buy goods and services.', 'Income tax is a direct tax; VAT is an indirect tax.'], 'Income tax is direct; VAT is indirect.'),
                tip('Use a chain of cause and effect in your answers: “Because … people buy more, so … firms raise prices, therefore …”.', 'Exam tip'),
              ],
            }),
            pg('n5-econ-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about what happens at the old price first.',
              questions: [
                mcq('xq-n5-econ-units-p1', 'What happens to the price of a product if demand increases and supply stays the same?', ['It rises', 'It falls', 'It stays the same', 'It becomes zero'], 0, 'Extra demand at the old price creates a shortage, so sellers raise the price until demand matches supply again.'),
                tf('xq-n5-econ-units-p2', 'Scarcity means that all resources are unlimited.', false, 'Scarcity means the opposite: resources are limited while wants are unlimited, so choices must be made.'),
                fill('xq-n5-econ-units-p3', 'A tax paid directly on earnings is called [[1]] tax.', [['direct', 'income']], 'Income tax is a direct tax taken from wages. VAT is an example of an indirect tax on spending.'),
              ],
            }),
            pg('n5-econ-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-econ-units-q1', 'Which of these is government spending?', ['VAT on a coat', 'Money for new schools and hospitals', 'Interest on a bank loan', 'A firm buying new machines'], 1, 'Building and running schools and hospitals is public spending. VAT is a tax, and the other two are private sector actions.'),
                match('xq-n5-econ-units-q2', 'Match each term to its meaning.', ['Demand', 'Supply', 'Equilibrium price'], ['The price at which quantity demanded equals quantity supplied', 'The amount buyers are willing and able to buy at a given price', 'The amount producers are willing to sell at a given price'], [1, 2, 0], 'Demand is what buyers will buy at a price; supply is what sellers will sell; equilibrium is where the two are equal.'),
                fill('xq-n5-econ-units-q3', 'If supply increases and demand stays the same, the equilibrium price will [[1]].', [['fall', 'decrease', 'drop', 'go down']], 'More supply at the old price creates a surplus, which pushes the equilibrium price down.'),
              ],
              blocks: [key('Scarcity forces choices. Demand and supply set the equilibrium price. Government raises money through taxes, spends it on public services and uses policy to guide the economy.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Economics of the market and the Scottish economy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-econ-units-c1', 'Which of these is an indirect tax?', ['Income tax', 'VAT', 'Wages', 'Benefits'], 1, 'VAT is charged on spending on goods and services, so it is an indirect tax. Income tax is direct.'),
          tf('xq-n5-econ-units-c2', 'The opportunity cost of a choice is the value of the next best thing you gave up.', true, 'Opportunity cost is the value of the best alternative you did not choose.'),
          order('xq-n5-econ-units-c3', 'Put these events in a logical order to show cause and effect.', ['The price falls', 'The firm finds cheaper materials', 'Supply increases'], [1, 2, 0], 'Cheaper materials lower costs, so the firm supplies more at each price, and the extra supply pushes the price down.'),
          match('xq-n5-econ-units-c4', 'Match each policy to what it involves.', ['Fiscal policy', 'Monetary policy', 'Supply-side policy'], ['Training and infrastructure to raise productivity', 'Changes in interest rates', 'Government changes to taxes and spending'], [2, 1, 0], 'Fiscal policy uses tax and spending; monetary policy uses interest rates; supply-side policy aims to raise productivity.'),
        ],
      },
      booster: [
        mcq('xq-n5-econ-units-b1', 'What is scarcity?', ['Resources are unlimited', 'Limited resources meet unlimited wants', 'There are no goods to sell', 'Taxes are too high'], 1, 'Scarcity means resources are limited while wants are unlimited.'),
        fill('xq-n5-econ-units-b2', 'The price where quantity demanded equals quantity supplied is called the [[1]] price.', [['equilibrium']], 'Equilibrium is the price where demand equals supply.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-psychology',
    topic: {
      id: 'n5-psych-units',
      title: 'Individual and social behaviour',
      strand: 'Psychology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Memory, learning, conformity and obedience, plus the research methods and ethics psychologists use.',
      objectives: ['Describe topics such as memory, learning, conformity and obedience.', 'Explain research methods and key studies.'],
      lessons: [
        {
          id: 'xl-n5-psych-units',
          title: 'Memory, learning and social influence',
          subtitle: 'How psychologists explain behaviour and study it',
          objective: 'Describe memory, learning, conformity and obedience, and explain the research methods and ethics used to study them.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Conformity', meaning: 'Changing your behaviour or beliefs to match those of a group.' },
            { term: 'Obedience', meaning: 'Following the orders of an authority figure.' },
            { term: 'Ethics', meaning: 'Rules that protect the rights, dignity and safety of research participants.' },
          ],
          flashcards: [
            fc('What is the difference between conformity and obedience?', 'Conformity is matching the group; obedience is following an order from an authority figure.'),
            fc('Name two ethical rules for psychology research.', 'Informed consent and the right to withdraw (also confidentiality, protection from harm and debriefing).'),
          ],
          pages: [
            pg('n5-psych-units-1', 'teach', 'Memory, learning and social influence', {
              tutorLine: 'Hello, I am Echo. Let us look at how memory works, how people learn, and why people follow others.',
              blocks: [
                p('**Memory** has short-term and long-term stores. Short-term memory holds a small amount of information for a short time. Rehearsal (repeating information) and chunking help move information into long-term memory, which stores large amounts for a long time.'),
                p('**Learning** can happen by association (classical conditioning, such as a bell paired with food), by consequences (operant conditioning, where rewards and punishments shape behaviour), or by watching and copying others (observational learning).'),
                p('**Conformity** is matching the group. In Solomon Asch’s line-judgement study, many participants gave the wrong answer on at least one trial when the other people in the room gave the wrong answer too. **Obedience** is following orders. In Stanley Milgram’s study, many participants continued to give what they believed were electric shocks when an experimenter told them to, even when they wanted to stop.'),
                table(['Type of study', 'What it does', 'Strength or limit'], [
                  ['Controlled experiment', 'Changes one variable and measures the effect', 'Can test cause and effect, but may lack realism'],
                  ['Observation', 'Watches behaviour in a natural setting', 'Realistic, but hard to control'],
                  ['Questionnaire or survey', 'Asks people questions', 'Quick and broad, but people may not answer honestly'],
                  ['Case study', 'Studies one person or group in depth', 'Rich detail, but hard to generalise'],
                ]),
                key('Ethics in psychology: informed consent, right to withdraw, confidentiality, protection from harm and a full debrief.', 'Remember'),
              ],
            }),
            pg('n5-psych-units-2', 'example', 'Explaining studies and methods', {
              blocks: [
                eg('Explain why participants conformed in Asch’s study', ['The other people in the room gave the same wrong answer.', 'Participants did not want to look different from the group.', 'So many went along with the majority answer.', 'This is called normative social influence.'], 'Participants wanted to fit in with the group.'),
                eg('Choose a research method', ['Question: how do stress levels change before an exam?', 'A questionnaire before and after the exam measures stress quickly for many students.', 'A controlled experiment could compare a relaxing task with a stressful task.'], 'Use a questionnaire for real exam stress, or an experiment to test cause and effect.'),
                tip('In your answers, name the concept, define it briefly and then give an example.', 'Exam tip'),
              ],
            }),
            pg('n5-psych-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Read every option carefully.',
              questions: [
                mcq('xq-n5-psych-units-p1', 'What is conformity?', ['Changing behaviour or beliefs to match the group', 'Following direct orders from an authority figure', 'Learning by association', 'Storing information over a long time'], 0, 'Conformity means changing to match the group. Following direct orders is obedience.'),
                tf('xq-n5-psych-units-p2', 'In Milgram’s obedience study, many participants obeyed an authority figure even when they felt uncomfortable.', true, 'Milgram found that many participants continued when the experimenter, an authority figure, told them to carry on.'),
                fill('xq-n5-psych-units-p3', 'Learning by watching and copying other people is called [[1]] learning.', [['observational', 'social', 'vicarious']], 'Observational learning happens when a person learns by watching a model and copying the behaviour.'),
              ],
            }),
            pg('n5-psych-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-psych-units-q1', 'Which research method tests cause and effect most directly?', ['Questionnaire', 'Case study', 'Controlled experiment', 'Naturalistic observation'], 2, 'A controlled experiment changes one variable while keeping others the same, so it can show cause and effect.'),
                match('xq-n5-psych-units-q2', 'Match each research term to its meaning.', ['Independent variable', 'Ethics', 'Sample'], ['Rules protecting participants from harm and protecting their rights', 'The variable the researcher changes', 'The group of participants taking part'], [1, 0, 2], 'The independent variable is changed by the researcher; ethics protect participants; the sample is the group who take part.'),
                fill('xq-n5-psych-units-q3', 'The variable that the researcher changes is called the [[1]] variable.', [['independent']], 'The independent variable is changed by the researcher; the dependent variable is measured.'),
              ],
              blocks: [key('Memory has short-term and long-term stores. Learning can be by association, consequences or observation. Conformity is matching the group; obedience is following an authority figure. Good research follows ethical rules.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Individual and social behaviour',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-psych-units-c1', 'Which of these is a feature of short-term memory?', ['It stores information forever', 'It has a limited capacity', 'It needs no rehearsal to keep information', 'It cannot be distracted'], 1, 'Short-term memory holds only a small amount of information for a short time unless it is rehearsed.'),
          tf('xq-n5-psych-units-c2', 'Rehearsing information helps move it from short-term memory into long-term memory.', true, 'Repeating or practising information helps it transfer into the long-term store.'),
          order('xq-n5-psych-units-c3', 'Put these stages of a psychology study in a sensible order.', ['Debrief participants', 'Report findings', 'Obtain informed consent', 'Carry out the procedure'], [2, 3, 0, 1], 'Participants give informed consent first, then the procedure runs, then they are debriefed, and finally the findings are reported.'),
          match('xq-n5-psych-units-c4', 'Match each concept to its meaning.', ['Obedience', 'Conformity', 'Classical conditioning'], ['Learning by association', 'Following the orders of an authority figure', 'Changing to match the group'], [1, 2, 0], 'Obedience is following orders; conformity is matching the group; classical conditioning is learning by association.'),
        ],
      },
      booster: [
        mcq('xq-n5-psych-units-b1', 'In Asch’s conformity study, what did participants judge?', ['Line lengths', 'Electric shocks', 'Prison roles', 'Memory of words'], 0, 'Asch asked participants to judge which comparison line matched a standard line.'),
        fill('xq-n5-psych-units-b2', 'A psychologist who wants to test cause and effect should use an [[1]].', [['experiment']], 'An experiment changes one variable and measures the effect while controlling other factors.'),
      ],
    },
  },
  {
    courseId: 'scotland-n5-sociology',
    topic: {
      id: 'n5-soc-units',
      title: 'Social structures and issues',
      strand: 'Sociology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Key sociological ideas about families, education and crime, and the research methods sociologists use.',
      objectives: ['Explore topics such as families, education and crime.', 'Apply sociological research methods and explain key concepts.'],
      lessons: [
        {
          id: 'xl-n5-soc-units',
          title: 'Society, research and social issues',
          subtitle: 'Families, education, crime and how sociologists study them',
          objective: 'Explain key sociological ideas about families, education and crime, and describe the research methods and concepts sociologists use.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Socialisation', meaning: 'The process of learning the norms and values of a society.' },
            { term: 'Norms', meaning: 'Shared rules of behaviour in a society.' },
            { term: 'Social control', meaning: 'The ways society encourages people to follow its rules.' },
          ],
          flashcards: [
            fc('What is the difference between primary and secondary socialisation?', 'Primary socialisation happens in the family in early childhood; secondary socialisation happens later through school, peers, media and religion.'),
            fc('Why can official crime statistics be misleading?', 'Many crimes are never reported, so official statistics under-record crime.'),
          ],
          pages: [
            pg('n5-soc-units-1', 'teach', 'How society shapes our lives', {
              tutorLine: 'Hello, I am Socrates. Let us explore how families, schools and the law shape the way people behave.',
              blocks: [
                p('Sociology studies how society shapes people’s lives. Through **socialisation**, people learn the **norms** (rules of behaviour) and **values** of their society. **Primary socialisation** happens in the family in early childhood. **Secondary socialisation** happens later through school, friends, the media and religion.'),
                ul(['**Families:** there are many family types, including nuclear (two parents and children), lone-parent, extended (relatives beyond parents and children) and reconstituted (step-families). The family is the main agent of primary socialisation.', '**Education:** schools teach knowledge and skills, but also norms such as punctuality and teamwork. Sociologists study labelling, where teachers’ expectations can shape a pupil’s progress (a self-fulfilling prophecy).', '**Crime:** sociologists ask why some people break the law. Formal social control comes from the police, courts and laws. Informal social control comes from family, friends and disapproval.']),
                table(['Research method', 'Main strength', 'Main limitation'], [
                  ['Survey or questionnaire', 'Reaches many people quickly', 'Answers may not be fully honest'],
                  ['Interviews', 'Detailed, in-depth answers', 'Time-consuming; small sample'],
                  ['Observation', 'Sees behaviour in real life', 'The observer may change behaviour'],
                  ['Official statistics', 'Large amount of data', 'Under-records unreported crime'],
                ]),
                key('Primary socialisation happens in the family. Secondary socialisation happens through school, peers, media and religion.', 'Remember'),
              ],
            }),
            pg('n5-soc-units-2', 'example', 'Applying concepts and methods', {
              blocks: [
                eg('Apply the idea of labelling', ['A teacher expects a pupil to do well, so gives extra encouragement.', 'The pupil works harder and does better.', 'The label helped create the outcome: this is a self-fulfilling prophecy.'], 'Labelling can lead to a self-fulfilling prophecy.'),
                eg('Choose a research method', ['Question: how common is homework in local schools?', 'A survey of pupils from several schools is quick and gives numbers.', 'Interviews give depth but are harder to generalise.'], 'Use a survey for breadth and interviews for depth.'),
                tip('In your answers, define the concept, then give a clear example from families, education or crime.', 'Exam tip'),
              ],
            }),
            pg('n5-soc-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about what each concept means before you choose.',
              questions: [
                mcq('xq-n5-soc-units-p1', 'What is socialisation?', ['The process of learning the norms and values of society', 'A law passed by parliament', 'The study of wealth and trade', 'The way people earn money'], 0, 'Socialisation is how people learn the norms and values of their society.'),
                tf('xq-n5-soc-units-p2', 'Informal social control includes disapproval from family and friends.', true, 'Family and friends shape behaviour through approval and disapproval, which is informal social control.'),
                fill('xq-n5-soc-units-p3', 'Learning the rules of society within the family in early childhood is called [[1]] socialisation.', [['primary']], 'Primary socialisation takes place in the family during early childhood.'),
              ],
            }),
            pg('n5-soc-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n5-soc-units-q1', 'Which of these is an agent of formal social control?', ['A peer group', 'The courts', 'A close friend', 'A television programme'], 1, 'The courts have official authority to enforce the law, so they are a formal agent of social control.'),
                match('xq-n5-soc-units-q2', 'Match each family type to its description.', ['Nuclear family', 'Lone-parent family', 'Extended family'], ['Relatives beyond parents and children living together or close by', 'Two parents and their children', 'One parent with their children'], [1, 2, 0], 'A nuclear family is two parents and their children; a lone-parent family is one parent with children; an extended family includes wider relatives.'),
                fill('xq-n5-soc-units-q3', 'Research that collects detailed answers by asking open questions is called an [[1]].', [['interview', 'interview method']], 'Interviews ask open questions and allow follow-up questions, giving detailed answers.'),
              ],
              blocks: [key('Socialisation teaches norms and values. Families, schools and the law shape behaviour. Sociologists choose methods carefully and judge their validity, reliability and ethics.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Social structures and issues',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n5-soc-units-c1', 'Why can official crime statistics be misleading?', ['They are never collected', 'Some crimes are not reported to the police', 'They only record civil cases', 'They are gathered by sociologists only'], 1, 'Many crimes are never reported or recorded (the “dark figure”), so official statistics under-record crime.'),
          tf('xq-n5-soc-units-c2', 'Schools act as agents of secondary socialisation.', true, 'Schools teach norms such as punctuality and teamwork, so they are agents of secondary socialisation.'),
          match('xq-n5-soc-units-c3', 'Match each research term to its meaning.', ['Validity', 'Reliability', 'Representative sample'], ['A group that reflects the wider population', 'How accurately a method measures what it claims to', 'Whether repeating the research gives similar results'], [1, 2, 0], 'Validity is accuracy; reliability is consistency when repeated; a representative sample reflects the wider population.'),
          order('xq-n5-soc-units-c4', 'Put these research steps in a sensible order.', ['Analyse the results', 'Choose a method and sample', 'Report the findings', 'Collect the data'], [1, 3, 0, 2], 'Choose the method and sample first, then collect data, analyse the results and report the findings.'),
        ],
      },
      booster: [
        mcq('xq-n5-soc-units-b1', 'Which concept explains how a label given to a pupil can affect their results?', ['Social control', 'Self-fulfilling prophecy', 'Kinship', 'Dark figure'], 1, 'A self-fulfilling prophecy happens when a label leads a person to behave in the way expected.'),
        fill('xq-n5-soc-units-b2', 'Norms are shared [[1]] of behaviour in a society.', [['rules', 'expectations']], 'Norms are the shared rules or expectations of behaviour in a society.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-biology',
    topic: {
      id: 'higher-bio-dna',
      title: 'DNA and the genome',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'DNA structure, how genes are expressed as proteins, how mutations happen and how natural selection drives evolution.',
      objectives: ['Explain DNA structure, gene expression, mutation and evolution.'],
      lessons: [
        {
          id: 'xl-higher-bio-dna',
          title: 'DNA, genes and the genome',
          subtitle: 'Structure, gene expression, mutation and evolution',
          objective: 'Describe DNA structure, explain how genes are expressed, and explain how mutation and natural selection lead to evolution.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Genome', meaning: 'All the DNA of an organism.' },
            { term: 'Gene expression', meaning: 'The process of using a gene to make a protein, through transcription and translation.' },
            { term: 'Codon', meaning: 'A sequence of three bases in mRNA that codes for one amino acid.' },
          ],
          flashcards: [
            fc('Which bases pair together in DNA?', 'Adenine pairs with thymine (A–T); cytosine pairs with guanine (C–G).'),
            fc('Which base replaces thymine in RNA?', 'Uracil (U).'),
          ],
          pages: [
            pg('higher-bio-dna-1', 'teach', 'DNA, genes and gene expression', {
              tutorLine: 'Hello, I am Ivy. Let us start with the structure of DNA and how a gene becomes a protein.',
              blocks: [
                p('**DNA** is a double helix made of two strands of nucleotides. Each nucleotide has a deoxyribose sugar, a phosphate group and one base: adenine (A), thymine (T), cytosine (C) or guanine (G). The strands are held together by hydrogen bonds between complementary bases: **A pairs with T** and **C pairs with G**. A **gene** is a section of DNA that codes for a polypeptide (protein). The **genome** is all the DNA of an organism.'),
                table(['Process', 'Where it happens', 'What happens'], [
                  ['Transcription', 'Nucleus', 'A copy of the gene is made as mRNA'],
                  ['Translation', 'Ribosome', 'tRNA brings amino acids that join into a polypeptide, following the mRNA codons'],
                ]),
                p('**Gene expression** happens in two stages. In **transcription**, the DNA unwinds and one strand acts as a template for making mRNA. mRNA is single-stranded and has uracil instead of thymine. In **translation**, the mRNA attaches to a ribosome. Each **codon** (three bases) codes for one amino acid, and the amino acids join up to form a polypeptide.'),
                p('**Mutation** is a random change in the DNA sequence, such as a substitution, insertion or deletion of a base. A mutation can change a codon, which may change the amino acid sequence and therefore the protein. This may alter the phenotype and can be neutral, harmful or beneficial.'),
                key('Natural selection acts on variation. A beneficial mutation gives a variant a survival advantage, so it is more likely to survive and reproduce and pass the allele to its offspring. Over generations, the allele becomes more common in the population.', 'Evolution by natural selection'),
              ],
            }),
            pg('higher-bio-dna-2', 'example', 'Working with DNA and selection', {
              blocks: [
                eg('Write the complementary DNA strand', ['Template strand: A T G C A', 'Pair each base: A with T, T with A, G with C and C with G.', 'Complement: T A C G T.'], 'T A C G T'),
                eg('How does a mutation cause a new trait?', ['A base substitution changes one codon in the gene.', 'A different amino acid is added to the polypeptide.', 'The protein may work differently, which can change the phenotype.'], 'Altered amino acid sequence → changed protein → possible new phenotype.'),
                tip('Explain “why” with a cause-and-effect chain: mutation → changed codon → altered protein → changed phenotype → effect on survival.', 'Exam tip'),
              ],
            }),
            pg('higher-bio-dna-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Use the base-pairing rule carefully.',
              questions: [
                mcq('xq-higher-bio-dna-p1', 'Which base pairs with guanine in DNA?', ['Adenine', 'Thymine', 'Cytosine', 'Uracil'], 2, 'In DNA, guanine pairs with cytosine, held together by three hydrogen bonds.'),
                tf('xq-higher-bio-dna-p2', 'In transcription, mRNA is made in the nucleus.', true, 'Transcription takes place in the nucleus, where the DNA template is copied into mRNA.'),
                fill('xq-higher-bio-dna-p3', 'A section of DNA that codes for a polypeptide is called a [[1]].', [['gene']], 'A gene is a section of DNA that codes for a polypeptide.'),
              ],
            }),
            pg('higher-bio-dna-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-bio-dna-q1', 'Which molecule carries the genetic message from the nucleus to the ribosome?', ['DNA', 'mRNA', 'ATP', 'Glucose'], 1, 'Messenger RNA (mRNA) carries the copy of the genetic code from the nucleus to the ribosome.'),
                match('xq-higher-bio-dna-q2', 'Match each process to its description.', ['Transcription', 'Translation', 'DNA replication'], ['Joining amino acids into a polypeptide at a ribosome', 'Making mRNA from a DNA template', 'Making two identical DNA molecules before cell division'], [1, 0, 2], 'Transcription makes mRNA from DNA; translation joins amino acids into a polypeptide; replication makes two identical DNA molecules.'),
                fill('xq-higher-bio-dna-q3', 'In RNA, the base [[1]] replaces thymine.', [['uracil']], 'RNA contains uracil (U) instead of thymine (T).'),
              ],
              blocks: [key('DNA is a double helix with complementary base pairing. Genes are expressed through transcription and translation. Mutations create variation, and natural selection can change allele frequencies over generations.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: DNA and the genome',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-bio-dna-c1', 'A base substitution changes a codon in a gene. What is the most direct possible effect?', ['The DNA can no longer replicate', 'One amino acid in the protein may change', 'All proteins in the cell are destroyed', 'The shape of the nucleus changes'], 1, 'A changed codon can code for a different amino acid, altering the polypeptide.'),
          tf('xq-higher-bio-dna-c2', 'Mutations happen at random and can change the amino acid sequence of a protein.', true, 'Mutations are random changes in DNA that can alter codons and therefore the amino acid sequence.'),
          order('xq-higher-bio-dna-c3', 'Put the steps of evolution by natural selection in order.', ['The new allele becomes more common in the population', 'A mutation gives a variant a survival advantage', 'The variant is more likely to survive and reproduce', 'The advantageous allele is passed to offspring'], [1, 2, 3, 0], 'A beneficial mutation appears first, then the variant survives and reproduces more, passes on the allele, and over generations the allele becomes more common.'),
          fill('xq-higher-bio-dna-c4', 'Different genes are [[1]] on in different specialised cells.', [['switched', 'turned']], 'Cells with the same genome become specialised because different genes are switched (turned) on or off.'),
        ],
      },
      booster: [
        mcq('xq-higher-bio-dna-b1', 'What is the genome?', ['A single gene', 'All the DNA of an organism', 'A type of protein', 'One chromosome only'], 1, 'The genome is the complete set of DNA of an organism.'),
        fill('xq-higher-bio-dna-b2', 'A codon is made of [[1]] bases.', [['three', '3']], 'Each codon is a sequence of three bases and codes for one amino acid.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-biology',
    topic: {
      id: 'higher-bio-metabolism',
      title: 'Metabolism, sustainability and heredity',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Metabolic pathways and enzymes, sustainable use of resources, and why complex traits are controlled by many genes.',
      objectives: ['Explain metabolism, sustainability and the inheritance of complex traits.'],
      lessons: [
        {
          id: 'xl-higher-bio-metabolism',
          title: 'Metabolism, enzymes and inheritance',
          subtitle: 'Catabolic and anabolic pathways, sustainability and complex traits',
          objective: 'Describe metabolic pathways, explain how enzymes control them, and explain why complex traits show continuous variation.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Metabolism', meaning: 'All the enzyme-controlled chemical reactions in a cell.' },
            { term: 'Anabolic pathway', meaning: 'A pathway that builds larger molecules from smaller ones and needs energy.' },
            { term: 'Polygenic trait', meaning: 'A trait controlled by many genes, each with a small effect.' },
          ],
          flashcards: [
            fc('What is the difference between catabolic and anabolic pathways?', 'Catabolic pathways break molecules down and release energy; anabolic pathways build molecules up and use energy.'),
            fc('Why does height show continuous variation?', 'It is polygenic (controlled by many genes) and is also affected by the environment.'),
          ],
          pages: [
            pg('higher-bio-metabolism-1', 'teach', 'Metabolic pathways and enzymes', {
              tutorLine: 'Hello again, I am Ivy. Let us look at how enzymes control metabolism and how complex traits are inherited.',
              blocks: [
                p('**Metabolism** is the sum of all the chemical reactions in a cell. It is made of **catabolic** pathways, which break larger molecules down into smaller ones and release energy (for example, respiration), and **anabolic** pathways, which build larger molecules from smaller ones and need energy (for example, protein synthesis).'),
                p('Every step of these pathways is controlled by **enzymes**. Enzymes are proteins that are biological catalysts: they speed up reactions by lowering the **activation energy**. Each enzyme has an **active site** that is complementary in shape to its substrate. A high temperature or the wrong pH changes the shape of the active site. The enzyme is then **denatured** and cannot work.'),
                table(['Stage of respiration', 'Where it happens', 'Energy released'], [
                  ['Glycolysis', 'Cytoplasm', 'A small yield of ATP'],
                  ['Citric acid cycle', 'Mitochondria', 'A larger yield of ATP'],
                ]),
                p('**Sustainability** means using resources in a way that meets today’s needs without spoiling the planet for future generations. Examples include conserving biodiversity, reducing waste, recycling, and using microorganisms in biotechnology to make products such as medicines and fuels.'),
                key('Complex traits such as height and body mass are **polygenic**: they are controlled by many genes, each with a small effect, and are also influenced by the environment. This gives continuous variation rather than clear-cut categories.', 'Heredity of complex traits'),
              ],
            }),
            pg('higher-bio-metabolism-2', 'example', 'Classifying pathways and traits', {
              blocks: [
                eg('Is it catabolic or anabolic?', ['Photosynthesis builds glucose from carbon dioxide and water.', 'It builds a larger molecule from smaller ones and needs light energy.', 'So it is an anabolic pathway.'], 'Anabolic'),
                eg('Why does height vary continuously?', ['Height is controlled by many genes.', 'Each gene has a small effect.', 'Nutrition and health (the environment) also affect growth.', 'So height shows a continuous range, not distinct groups.'], 'Polygenic inheritance plus environment gives continuous variation.'),
                tip('Use the exact terms: denatured, active site, activation energy, catabolic, anabolic, polygenic.', 'Exam tip'),
              ],
            }),
            pg('higher-bio-metabolism-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Look for the key word in each question.',
              questions: [
                mcq('xq-higher-bio-metabolism-p1', 'Which of these is an anabolic pathway?', ['Glycolysis', 'Protein synthesis', 'Digestion of starch', 'Lactate formation'], 1, 'Protein synthesis builds larger molecules from amino acids and uses energy, so it is anabolic. The others are catabolic.'),
                tf('xq-higher-bio-metabolism-p2', 'An enzyme is denatured when the shape of its active site changes.', true, 'Denaturing changes the shape of the active site, so the substrate no longer fits.'),
                fill('xq-higher-bio-metabolism-p3', 'Respiration breaks down glucose. This is an example of a [[1]] pathway.', [['catabolic']], 'Catabolic pathways break larger molecules down into smaller ones.'),
              ],
            }),
            pg('higher-bio-metabolism-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-bio-metabolism-q1', 'Where does glycolysis take place in a cell?', ['Nucleus', 'Cytoplasm', 'Mitochondria', 'Ribosome'], 1, 'Glycolysis happens in the cytoplasm and does not need oxygen.'),
                match('xq-higher-bio-metabolism-q2', 'Match each term to its meaning.', ['Enzyme', 'Metabolism', 'Polygenic trait'], ['A trait controlled by many genes', 'A protein that speeds up a chemical reaction', 'All the chemical reactions in a cell'], [1, 2, 0], 'An enzyme speeds up a reaction; metabolism is all the chemical reactions in a cell; a polygenic trait is controlled by many genes.'),
                tf('xq-higher-bio-metabolism-q3', 'A complex trait such as height is usually controlled by a single gene.', false, 'Height is polygenic and also affected by the environment, so many genes and factors are involved.'),
              ],
              blocks: [key('Metabolism is built from catabolic and anabolic pathways controlled by enzymes. Enzymes can be denatured by high temperature or wrong pH. Complex traits are polygenic and influenced by the environment.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Metabolism, sustainability and heredity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-bio-metabolism-c1', 'Why does an enzyme stop working at a very high temperature?', ['It gets used up', 'Its active site changes shape (it denatures)', 'It becomes a different type of molecule', 'The substrate gets bigger'], 1, 'High temperature breaks bonds in the enzyme, so the active site changes shape and the substrate no longer fits.'),
          tf('xq-higher-bio-metabolism-c2', 'Enzymes lower the activation energy of a reaction.', true, 'Enzymes provide an alternative pathway with a lower activation energy.'),
          order('xq-higher-bio-metabolism-c3', 'Put the steps of an enzyme-controlled reaction in order.', ['Products are released', 'Substrate binds to the active site', 'The reaction is catalysed', 'The enzyme is free to work again'], [1, 2, 0, 3], 'The substrate binds, the reaction is catalysed, products are released and the enzyme is free again.'),
          fill('xq-higher-bio-metabolism-c4', 'Enzymes are biological [[1]].', [['catalysts']], 'Enzymes are biological catalysts: they speed up reactions without being used up.'),
        ],
      },
      booster: [
        mcq('xq-higher-bio-metabolism-b1', 'What is the main function of an enzyme?', ['To increase the activation energy', 'To lower the activation energy', 'To change the product of a reaction', 'To provide energy for the cell'], 1, 'Enzymes lower the activation energy so reactions happen faster.'),
        fill('xq-higher-bio-metabolism-b2', 'A trait controlled by many genes is called [[1]].', [['polygenic']], 'Polygenic traits are controlled by many genes and often show continuous variation.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-chemistry',
    topic: {
      id: 'higher-chem-structure',
      title: 'Chemical changes and structure',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Bonding and intermolecular forces, exothermic and endothermic reactions, reaction rates and chemical equilibria.',
      objectives: ['Explain bonding, energetics, kinetics and equilibria.'],
      lessons: [
        {
          id: 'xl-higher-chem-structure',
          title: 'Bonding, energy and reactions',
          subtitle: 'Bonding, energetics, kinetics and equilibria',
          objective: 'Explain bonding and intermolecular forces, exothermic and endothermic changes, reaction rates, and how equilibria respond to change.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Exothermic', meaning: 'A reaction that releases energy to the surroundings and raises their temperature.' },
            { term: 'Activation energy', meaning: 'The minimum energy that colliding particles need for a reaction to happen.' },
            { term: 'Dynamic equilibrium', meaning: 'A state in a closed system where the forward and reverse reactions happen at equal rates.' },
          ],
          flashcards: [
            fc('Give three ways to increase the rate of a reaction.', 'Raise the temperature, increase concentration (or pressure for gases), or use a catalyst (also smaller particles give more surface area).'),
            fc('What does a catalyst do to the position of equilibrium?', 'Nothing: it speeds up the forward and reverse reactions equally, so equilibrium is reached faster but its position does not change.'),
          ],
          pages: [
            pg('higher-chem-structure-1', 'teach', 'Bonding, energy and rates', {
              tutorLine: 'Hello, I am Newton. Let us see how atoms bond, where reaction energy comes from and what controls the speed of a reaction.',
              blocks: [
                p('Atoms bond to gain a stable arrangement of electrons. **Ionic bonding** is the electrostatic attraction between oppositely charged ions in a lattice (metal and non-metal). **Covalent bonding** is a shared pair of electrons (non-metals). **Metallic bonding** is a lattice of positive ions surrounded by a sea of delocalised electrons.'),
                p('Molecules are also held together by weak **intermolecular forces**: London dispersion forces (in all molecules), permanent dipole–dipole forces (in polar molecules) and **hydrogen bonds** (between H and N, O or F). Stronger intermolecular forces mean a higher boiling point.'),
                table(['Change', 'Energy flow', 'Temperature of surroundings'], [
                  ['Exothermic', 'Energy is released to the surroundings', 'Rises'],
                  ['Endothermic', 'Energy is absorbed from the surroundings', 'Falls'],
                ]),
                ul(['**Collision theory:** a reaction happens when particles collide with at least the activation energy.', '**Rate increases** with higher temperature (more frequent, more energetic collisions), higher concentration or pressure, smaller particle size and a catalyst.', '**Bond breaking absorbs energy. Bond making releases energy.** A catalyst lowers the activation energy.']),
                key('Le Chatelier’s principle: if a change is made to a system at equilibrium, the equilibrium shifts in the direction that opposes the change. More reactant shifts it towards products; higher temperature shifts it in the endothermic direction; higher pressure shifts it towards the side with fewer gas molecules.', 'Equilibrium'),
              ],
            }),
            pg('higher-chem-structure-2', 'example', 'Energy, rates and equilibrium', {
              blocks: [
                eg('Why does a reaction speed up when heated?', ['The particles gain kinetic energy and move faster.', 'They collide more often and with more energy.', 'More collisions reach the activation energy.', 'So the rate of reaction increases.'], 'The rate increases.'),
                eg('Predict the shift when pressure increases', ['Reaction: N₂(g) + 3H₂(g) ⇌ 2NH₃(g).', 'Left side: 1 + 3 = 4 moles of gas. Right side: 2 moles of gas.', 'Increasing pressure shifts the equilibrium to the side with fewer gas molecules.', 'Equilibrium shifts to the right, making more ammonia.'], 'Shift to the right (fewer gas molecules)'),
                tip('Before predicting a pressure shift, count the moles of gas on each side. Only gases count.', 'Quick tip'),
              ],
            }),
            pg('higher-chem-structure-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check every option against the rules above.',
              questions: [
                mcq('xq-higher-chem-structure-p1', 'Which of these reactions is exothermic?', ['Combustion of methane', 'Thermal decomposition of calcium carbonate', 'Photosynthesis', 'Cracking of long-chain alkanes'], 0, 'Combustion releases energy to the surroundings, so it is exothermic. The other three absorb energy.'),
                tf('xq-higher-chem-structure-p2', 'A catalyst increases the rate of a reaction by lowering the activation energy.', true, 'A catalyst provides an alternative pathway with a lower activation energy, so more collisions are successful.'),
                fill('xq-higher-chem-structure-p3', 'A reaction that absorbs energy from its surroundings is called [[1]].', [['endothermic']], 'Endothermic reactions absorb energy, so the surroundings become cooler.'),
              ],
            }),
            pg('higher-chem-structure-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-chem-structure-q1', 'Which type of bonding involves a sea of delocalised electrons?', ['Ionic', 'Covalent', 'Metallic', 'Hydrogen bonding'], 2, 'In metallic bonding, positive ions are held together by a sea of delocalised electrons.'),
                match('xq-higher-chem-structure-q2', 'Match each change to its effect on the equilibrium position.', ['Adding more reactant', 'Increasing temperature (the forward reaction is exothermic)', 'Adding a catalyst'], ['Shifts to the left (endothermic direction)', 'No change in position of equilibrium', 'Shifts towards products'], [2, 0, 1], 'More reactant shifts the equilibrium to the products. Higher temperature favours the endothermic (reverse) direction. A catalyst does not change the position of equilibrium.'),
                fill('xq-higher-chem-structure-q3', 'The minimum energy that colliding particles need to react is called the [[1]] energy.', [['activation']], 'Activation energy is the minimum energy needed for a successful collision.'),
              ],
              blocks: [key('Bonding and intermolecular forces explain properties. Exothermic changes release energy; endothermic changes absorb it. Rates rise with temperature, concentration, surface area and catalysts. Equilibria shift to oppose changes.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Chemical changes and structure',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-chem-structure-c1', 'Which is the strongest of these intermolecular forces?', ['London dispersion forces', 'Permanent dipole–dipole forces', 'Hydrogen bonds', 'Metallic bonds'], 2, 'Hydrogen bonds are the strongest of the intermolecular forces listed. Metallic bonds are chemical bonds, not intermolecular forces.'),
          tf('xq-higher-chem-structure-c2', 'Breaking bonds releases energy, while making bonds absorbs energy.', false, 'It is the other way round: breaking bonds absorbs energy and making bonds releases energy.'),
          fill('xq-higher-chem-structure-c3', 'A reaction that releases energy to the surroundings is called [[1]].', [['exothermic']], 'Exothermic reactions release energy and raise the temperature of the surroundings.'),
          order('xq-higher-chem-structure-c4', 'Put these steps in order as a reaction reaches dynamic equilibrium.', ['A reaction reaches dynamic equilibrium', 'Reactants are mixed in a closed container', 'The forward reaction starts, making products', 'The reverse reaction speeds up until the rates are equal'], [1, 2, 3, 0], 'Reactants are mixed, the forward reaction starts, the reverse reaction speeds up, and at equilibrium both rates are equal.'),
        ],
      },
      booster: [
        mcq('xq-higher-chem-structure-b1', 'What does a catalyst do to the position of equilibrium?', ['Shifts it to the products', 'Shifts it to the reactants', 'Leaves it unchanged', 'Stops the reaction'], 2, 'A catalyst speeds up both the forward and reverse reactions equally, so the position of equilibrium does not change.'),
        fill('xq-higher-chem-structure-b2', 'Increasing the concentration of a reactant shifts the equilibrium towards the [[1]].', [['right', 'products', 'product side', 'products side']], 'More reactant makes the forward reaction faster, so the equilibrium shifts towards the products (to the right).'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-chemistry',
    topic: {
      id: 'higher-chem-research',
      title: 'Researching chemistry and applied chemistry',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Homologous series, key organic reactions, isomerism, and how mass spectrometry and infrared spectroscopy identify substances.',
      objectives: ['Describe organic chemistry, instrumental analysis and applied topics.'],
      lessons: [
        {
          id: 'xl-higher-chem-research',
          title: 'Organic chemistry and chemical analysis',
          subtitle: 'Homologous series, reactions and instrumental methods',
          objective: 'Describe homologous series and key organic reactions, and explain how mass spectrometry and infrared spectroscopy identify substances.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Homologous series', meaning: 'A family of organic compounds with the same general formula, the same functional group and similar chemical properties.' },
            { term: 'Isomers', meaning: 'Compounds with the same molecular formula but different structural arrangements.' },
            { term: 'Molecular ion', meaning: 'The ion formed when a molecule loses one electron in a mass spectrometer; its peak gives the relative molecular mass.' },
          ],
          flashcards: [
            fc('What happens when bromine water is added to an alkene?', 'The orange-brown colour is lost (decolourised), because the alkene reacts with bromine.'),
            fc('How does a mass spectrometer help identify a compound?', 'The molecular ion peak gives its relative molecular mass, and the fragmentation pattern helps identify its structure.'),
          ],
          pages: [
            pg('higher-chem-research-1', 'teach', 'Organic families and analysis', {
              tutorLine: 'Hello, I am Newton. Let us meet the organic families and two instruments that chemists use to identify them.',
              blocks: [
                p('A **homologous series** is a family of organic compounds with the same general formula, the same functional group and similar chemical reactions. Each member differs from the next by a CH₂ unit, and the physical properties change gradually along the series.'),
                table(['Family', 'General formula', 'Key feature'], [
                  ['Alkanes', 'CₙH₂ₙ₊₂', 'Only single C–C bonds'],
                  ['Alkenes', 'CₙH₂ₙ', 'Contains a C=C double bond'],
                  ['Alcohols', 'CₙH₂ₙ₊₁OH', 'Contains an OH group'],
                  ['Carboxylic acids', 'CₙH₂ₙ₊₁COOH', 'Contains a COOH group'],
                ]),
                ul(['**Alkanes** burn completely in oxygen to make carbon dioxide and water.', '**Alkenes** undergo addition reactions: with hydrogen they form an alkane; with bromine water the orange-brown colour is lost (decolourised).', '**Isomers** have the same molecular formula but different structures. For example, butane and methylpropane are both C₄H₁₀, but the branched isomer has a lower boiling point.']),
                p('Chemists use instruments to identify substances. In **mass spectrometry**, a molecule loses an electron to form a **molecular ion**. The molecular ion peak gives the relative molecular mass, and the pattern of fragment ions helps identify the structure. In **infrared spectroscopy**, bonds absorb infrared radiation at characteristic frequencies and vibrate more strongly. The absorption pattern shows which functional groups are present.'),
                key('Test for an alkene: add bromine water. An alkene decolourises the orange-brown bromine water; an alkane does not react in the dark.', 'Remember'),
              ],
            }),
            pg('higher-chem-research-2', 'example', 'Testing and identifying', {
              blocks: [
                eg('Test an unknown liquid', ['Add orange-brown bromine water to the unknown and shake.', 'The colour is lost (it goes colourless).', 'This means a C=C double bond is present, so the compound is an alkene.'], 'Bromine water is decolourised: the compound is an alkene.'),
                eg('Use the molecular ion peak', ['A mass spectrum shows a molecular ion peak at m/z = 46.', 'The molecular ion is the whole molecule minus one electron.', 'So the relative molecular mass of the compound is about 46.'], 'Relative molecular mass 46'),
                tip('Mass spectrometry gives mass and fragments. Infrared spectroscopy tells you which bonds or functional groups are present. Use both together.', 'Quick tip'),
              ],
            }),
            pg('higher-chem-research-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check spellings and formulas carefully.',
              questions: [
                mcq('xq-higher-chem-research-p1', 'What is the general formula of alkenes?', ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₊₁OH', 'CₙH₂ₙO'], 1, 'Alkenes have the general formula CₙH₂ₙ and contain one C=C double bond.'),
                tf('xq-higher-chem-research-p2', 'Bromine water is decolourised by an alkene.', true, 'The alkene reacts with bromine in an addition reaction, so the orange-brown colour disappears.'),
                fill('xq-higher-chem-research-p3', 'Compounds with the same molecular formula but different structural arrangements are called [[1]].', [['isomers', 'isomer', 'structural isomers']], 'Isomers have the same molecular formula but different structural arrangements.'),
              ],
            }),
            pg('higher-chem-research-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-chem-research-q1', 'Which technique gives the relative molecular mass of a compound from its molecular ion peak?', ['Infrared spectroscopy', 'Mass spectrometry', 'Paper chromatography', 'Flame test'], 1, 'In mass spectrometry, the molecular ion peak gives the relative molecular mass of the compound.'),
                match('xq-higher-chem-research-q2', 'Match each organic family to its key feature.', ['Alkane', 'Alkene', 'Carboxylic acid'], ['Contains a C=C double bond', 'Contains a COOH group', 'Contains only single C–C bonds'], [2, 0, 1], 'Alkanes have only single C–C bonds; alkenes contain a C=C double bond; carboxylic acids contain a COOH group.'),
                fill('xq-higher-chem-research-q3', 'In infrared spectroscopy, the energy absorbed makes covalent bonds [[1]] more strongly.', [['vibrate', 'stretch']], 'Bonds absorb infrared radiation at characteristic frequencies and vibrate (stretch and bend) more strongly.'),
              ],
              blocks: [key('Homologous series share a general formula and functional group. Alkenes undergo addition reactions and decolourise bromine water. Mass spectrometry gives relative molecular mass; infrared spectroscopy identifies bonds and functional groups.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Researching chemistry and applied chemistry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-chem-research-c1', 'Which pair are structural isomers?', ['Ethane and ethene', 'Butane and methylpropane', 'Methane and methanol', 'Propene and propane'], 1, 'Butane and methylpropane both have the molecular formula C₄H₁₀ but different structures: one is straight-chain and one is branched.'),
          tf('xq-higher-chem-research-c2', 'Members of a homologous series differ from each other by a CH₂ unit.', true, 'Each member of a homologous series differs from the next by CH₂.'),
          match('xq-higher-chem-research-c3', 'Match each substance or feature to its product or property.', ['Alkene + hydrogen', 'Complete combustion of methane', 'Alcohol group'], ['Produces carbon dioxide and water', 'Produces an alkane', 'Contains an OH group'], [1, 0, 2], 'Hydrogen adds across the double bond to make an alkane; complete combustion makes carbon dioxide and water; alcohols contain an OH group.'),
          fill('xq-higher-chem-research-c4', 'Alkanes have the general formula CₙH₂ₙ₊[[1]].', [['2']], 'Alkanes have the general formula CₙH₂ₙ₊₂.'),
        ],
      },
      booster: [
        mcq('xq-higher-chem-research-b1', 'What does infrared spectroscopy help identify?', ['The relative molecular mass', 'Functional groups and bonds', 'The number of neutrons', 'The boiling point'], 1, 'Different bonds absorb infrared radiation at characteristic frequencies, so the spectrum shows which bonds and functional groups are present.'),
        fill('xq-higher-chem-research-b2', 'Alkenes decolourise [[1]] water.', [['bromine']], 'Alkenes react with bromine water and decolourise it.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-physics',
    topic: {
      id: 'higher-phys-particles',
      title: 'Our dynamic universe and particles',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Kinematics and momentum for motion, forces, and the particles of the Standard Model including quarks and beta decay.',
      objectives: ['Apply kinematics, forces, momentum and particle physics.'],
      lessons: [
        {
          id: 'xl-higher-phys-particles',
          title: 'Motion, forces and particles',
          subtitle: 'Kinematics, momentum and the Standard Model',
          objective: 'Apply kinematics and momentum to motion, explain forces, and describe particles, quarks and beta decay.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Acceleration', meaning: 'The rate of change of velocity, measured in metres per second squared (m/s²).' },
            { term: 'Momentum', meaning: 'Mass multiplied by velocity (p = mv). It is a vector, so direction matters.' },
            { term: 'Baryon', meaning: 'A hadron made of three quarks, such as a proton or a neutron.' },
          ],
          flashcards: [
            fc('Give the quark composition of a proton and a neutron.', 'Proton: uud (two up, one down). Neutron: udd (one up, two down).'),
            fc('What is the equation for momentum, and what are its units?', 'p = mv, measured in kg m/s (or N s).'),
          ],
          pages: [
            pg('higher-phys-particles-1', 'teach', 'Motion, momentum and matter', {
              tutorLine: 'Hello, I am Volt. Let us describe motion, calculate momentum and look inside the atom.',
              blocks: [
                p('For motion with constant acceleration, use the kinematics equations: **v = u + at**, **s = ut + ½at²** and **v² = u² + 2as**. On a velocity–time graph, the gradient is the acceleration and the area under the line is the displacement. Acceleration is the rate of change of velocity.'),
                p('Forces change motion. **Newton’s second law:** F = ma. The weight of an object is W = mg, where g is about 9.8 N/kg on Earth. Friction opposes motion, and a falling object reaches terminal velocity when air resistance equals its weight. In projectile motion, the horizontal velocity stays constant while the vertical motion accelerates at g.'),
                ul(['**Momentum:** p = mv (kg m/s).', '**Conservation of momentum:** in a closed system, total momentum before a collision or explosion equals total momentum after it.', '**Impulse:** FΔt = change in momentum.']),
                p('Matter is made of fundamental particles. **Quarks** and **leptons** are the fundamental particles. Quarks combine to form **hadrons**: **baryons** are made of three quarks and **mesons** are made of a quark and an antiquark. A **proton** is uud (charge +1) and a **neutron** is udd (charge 0). Leptons include the electron and the neutrino.'),
                key('In beta-minus decay, a neutron changes into a proton, emitting an electron and an antineutrino: n → p + e⁻ + ν̄. Charge, baryon number and lepton number are conserved.', 'Beta decay'),
              ],
            }),
            pg('higher-phys-particles-2', 'example', 'Solving motion and momentum problems', {
              blocks: [
                eg('Find the final speed', ['A cyclist starts at u = 4 m/s and accelerates at a = 2 m/s² for t = 3 s.', 'Use v = u + at.', 'v = 4 + 2 × 3 = 10.'], '10 m/s'),
                eg('Momentum in a collision', ['A 2 kg trolley moves at 3 m/s and collides with a stationary 1 kg trolley. They stick together.', 'Total momentum before = 2 × 3 = 6 kg m/s.', 'Total momentum after = (2 + 1) × v = 3v.', '3v = 6, so v = 2 m/s.'], '2 m/s'),
                tip('Always state the direction when you give a momentum answer, because momentum is a vector.', 'Quick tip'),
              ],
            }),
            pg('higher-phys-particles-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Write down the quantities you know first.',
              questions: [
                mcq('xq-higher-phys-particles-p1', 'A car accelerates from 10 m/s to 20 m/s in 4 s. What is its acceleration?', ['2.5 m/s²', '5 m/s²', '10 m/s²', '40 m/s²'], 0, 'a = (v − u) / t = (20 − 10) / 4 = 2.5 m/s².'),
                num('xq-higher-phys-particles-p2', 'A 3 kg object moves at 4 m/s. What is its momentum in kg m/s?', 12, 'p = mv = 3 × 4 = 12 kg m/s.', { unit: 'kg m/s' }),
                tf('xq-higher-phys-particles-p3', 'A proton is a baryon made of two up quarks and one down quark.', true, 'A proton is uud: two up quarks (+2/3 each) and one down quark (−1/3), giving a total charge of +1.'),
              ],
            }),
            pg('higher-phys-particles-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-phys-particles-q1', 'What is the quark composition of a neutron?', ['uud', 'udd', 'uuu', 'ddd'], 1, 'A neutron is udd: one up quark (+2/3) and two down quarks (−1/3 each), giving charge 0.'),
                match('xq-higher-phys-particles-q2', 'Match each quantity to its meaning.', ['Momentum', 'Acceleration', 'Weight'], ['Rate of change of velocity', 'Mass × velocity', 'Mass × gravitational field strength'], [1, 0, 2], 'Momentum is mass × velocity; acceleration is the rate of change of velocity; weight is mass × gravitational field strength.'),
                fill('xq-higher-phys-particles-q3', 'In beta-minus decay, a neutron changes into a proton, an electron and an [[1]].', [['antineutrino', 'anti-neutrino']], 'Beta-minus decay emits an electron and an electron antineutrino to conserve energy, momentum, charge and lepton number.'),
              ],
              blocks: [key('Use v = u + at, s = ut + ½at² and v² = u² + 2as for constant acceleration. Total momentum is conserved in a closed system. Protons (uud) and neutrons (udd) are baryons. Beta-minus decay emits an electron and an antineutrino.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Our dynamic universe and particles',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-phys-particles-c1', 'A force of 20 N acts on a 5 kg mass. What is the acceleration?', ['4 m/s²', '0.25 m/s²', '25 m/s²', '100 m/s²'], 0, 'From F = ma, a = F / m = 20 / 5 = 4 m/s².'),
          tf('xq-higher-phys-particles-c2', 'For a projectile with no air resistance, the horizontal component of velocity stays constant.', true, 'With no horizontal force, the horizontal velocity does not change. Only the vertical velocity changes, due to gravity.'),
          order('xq-higher-phys-particles-c3', 'Put these steps for solving a kinematics problem in a sensible order.', ['Substitute the values and solve', 'List the quantities you know (u, a, t)', 'Choose the equation that links them', 'Check the unit and size of the answer'], [1, 2, 0, 3], 'List what you know, choose the right equation, substitute and solve, then check the units and whether the answer is sensible.'),
          fill('xq-higher-phys-particles-c4', 'The total momentum of a closed system stays [[1]] in a collision.', [['constant', 'conserved', 'the same']], 'By conservation of momentum, the total momentum before a collision equals the total momentum after it.'),
        ],
      },
      booster: [
        mcq('xq-higher-phys-particles-b1', 'Which particle is a lepton?', ['Proton', 'Neutron', 'Electron', 'Pion'], 2, 'The electron is a lepton. Protons, neutrons and pions are hadrons made of quarks.'),
        num('xq-higher-phys-particles-b2', 'A car of mass 1000 kg travels at 15 m/s. What is its momentum in kg m/s?', 15000, 'p = mv = 1000 × 15 = 15000 kg m/s.', { unit: 'kg m/s' }),
      ],
    },
  },
  {
    courseId: 'scotland-higher-physics',
    topic: {
      id: 'higher-phys-waves',
      title: 'Waves and electricity',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Wave properties, refraction and total internal reflection, the electromagnetic spectrum, and circuit rules with power and energy.',
      objectives: ['Explain waves, electromagnetism and electric circuits.'],
      lessons: [
        {
          id: 'xl-higher-phys-waves',
          title: 'Waves, light and electric circuits',
          subtitle: 'Wave properties, refraction and circuit rules',
          objective: 'Apply wave equations, explain refraction and total internal reflection, and use circuit rules and power equations.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Frequency', meaning: 'The number of waves that pass a point each second, measured in hertz (Hz).' },
            { term: 'Refraction', meaning: 'The change of direction of a wave when its speed changes on entering a new medium.' },
            { term: 'Total internal reflection', meaning: 'When a wave inside a denser medium hits the boundary at more than the critical angle and reflects back inside.' },
          ],
          flashcards: [
            fc('State the wave equation.', 'v = fλ (speed = frequency × wavelength).'),
            fc('What happens to the current and voltage in a series circuit?', 'The current is the same at every point, and the voltages across the components add up to the supply voltage.'),
          ],
          pages: [
            pg('higher-phys-waves-1', 'teach', 'Waves, light and circuits', {
              tutorLine: 'Hello, I am Volt. Let us look at waves, how light bends, and how to solve circuit problems.',
              blocks: [
                p('A wave transfers energy. The **wave equation** is **v = fλ**, where v is speed (m/s), f is frequency (Hz) and λ is wavelength (m). In a **transverse** wave the vibrations are at right angles to the direction of travel; in a **longitudinal** wave they are parallel to it.'),
                ul(['**Electromagnetic spectrum**, from lowest to highest frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.', 'All electromagnetic waves travel at about **3 × 10⁸ m/s** in a vacuum.', '**Refraction:** light slows down on entering glass or water and bends towards the normal. The refractive index is n = sin θ₁ / sin θ₂.', '**Total internal reflection** happens when light inside a denser medium hits the boundary at an angle greater than the critical angle. sin θc = 1 / n.']),
                p('In an electric circuit, current is the rate of flow of charge: **I = Q / t**. In a **series** circuit the current is the same everywhere, the voltages add up and the total resistance is R₁ + R₂. In a **parallel** circuit the voltage is the same across each branch, the currents add up, and the total resistance is less than the smallest resistor: 1/R = 1/R₁ + 1/R₂.'),
                key('For an ohmic conductor at constant temperature, V = IR. Power is P = IV (also P = I²R = V²/R), and energy is E = Pt.', 'Remember'),
                tip('Check units before you calculate: frequency in Hz, wavelength in m, time in seconds, so power × time gives energy in joules.', 'Exam tip'),
              ],
            }),
            pg('higher-phys-waves-2', 'example', 'Wave and circuit calculations', {
              blocks: [
                eg('Find the speed of a wave', ['A wave has frequency f = 50 Hz and wavelength λ = 4 m.', 'Use v = fλ.', 'v = 50 × 4 = 200 m/s.'], '200 m/s'),
                eg('A series circuit', ['A 6 V battery is connected to two resistors in series: 4 Ω and 8 Ω.', 'Total resistance = 4 + 8 = 12 Ω.', 'Current I = V / R = 6 / 12 = 0.5 A.', 'The same 0.5 A flows through both resistors.'], '0.5 A'),
                tip('For resistors in parallel, the total resistance is always less than the smallest resistor. Use it as a quick check.', 'Quick tip'),
              ],
            }),
            pg('higher-phys-waves-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Write the equation first, then substitute.',
              questions: [
                mcq('xq-higher-phys-waves-p1', 'Which is the correct order from lowest to highest frequency in the electromagnetic spectrum?', ['Radio, infrared, visible, ultraviolet', 'Gamma, X-ray, visible, radio', 'Visible, infrared, radio, microwave', 'Ultraviolet, visible, infrared, radio'], 0, 'Frequency increases from radio to microwave, infrared, visible, ultraviolet, X-ray and gamma.'),
                num('xq-higher-phys-waves-p2', 'A wave has frequency 20 Hz and wavelength 3 m. What is its speed in m/s?', 60, 'v = fλ = 20 × 3 = 60 m/s.', { unit: 'm/s' }),
                fill('xq-higher-phys-waves-p3', 'When light passes from air into glass, it slows down and bends towards the [[1]].', [['normal']], 'Light travelling from a less dense medium (air) into a denser medium (glass) slows down and bends towards the normal.'),
              ],
            }),
            pg('higher-phys-waves-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-phys-waves-q1', 'Two identical 6 Ω resistors are connected in parallel. What is the total resistance?', ['12 Ω', '6 Ω', '3 Ω', '0.33 Ω'], 2, '1/R = 1/6 + 1/6 = 2/6, so R = 3 Ω. The total is less than the smallest resistor, 6 Ω.'),
                match('xq-higher-phys-waves-q2', 'Match each quantity to its unit.', ['Charge', 'Power', 'Frequency'], ['Watt (W)', 'Coulomb (C)', 'Hertz (Hz)'], [1, 0, 2], 'Charge is measured in coulombs (C), power in watts (W) and frequency in hertz (Hz).'),
                fill('xq-higher-phys-waves-q3', 'Total internal reflection happens when the angle of incidence is greater than the [[1]] angle.', [['critical']], 'Total internal reflection occurs when light inside a denser medium meets the boundary at an angle greater than the critical angle.'),
              ],
              blocks: [key('Use v = fλ. Light bends towards the normal when it slows down. Total internal reflection happens above the critical angle. In series, current is the same and voltages add; in parallel, voltage is the same and currents add. P = IV and E = Pt.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Waves and electricity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-phys-waves-c1', 'A lamp has current 2 A and voltage 6 V. What is its power?', ['3 W', '8 W', '12 W', '24 W'], 2, 'P = IV = 2 × 6 = 12 W.'),
          tf('xq-higher-phys-waves-c2', 'In a series circuit, the current is the same at every point.', true, 'In a series circuit there is only one path, so the current is the same at every point.'),
          fill('xq-higher-phys-waves-c3', 'The number of waves that pass a point each second is the [[1]] of the wave.', [['frequency']], 'Frequency is the number of complete waves per second, measured in hertz (Hz).'),
          order('xq-higher-phys-waves-c4', 'Put these electromagnetic waves in order from lowest to highest frequency.', ['Visible light', 'Radio waves', 'Ultraviolet', 'Gamma rays'], [1, 0, 2, 3], 'Frequency increases in the order radio waves, visible light, ultraviolet, gamma rays.'),
        ],
      },
      booster: [
        mcq('xq-higher-phys-waves-b1', 'What happens to light when it passes from glass into air at an angle?', ['It speeds up and bends away from the normal', 'It slows down and bends towards the normal', 'Its speed stays the same', 'It stops'], 0, 'Glass is denser than air. Light speeds up when leaving glass and bends away from the normal.'),
        fill('xq-higher-phys-waves-b2', 'Power is the product of current and [[1]]: P = I × V.', [['voltage', 'potential difference', 'pd', 'v']], 'Power P = IV: power equals current multiplied by voltage (potential difference).'),
      ],
    },
  },
];
