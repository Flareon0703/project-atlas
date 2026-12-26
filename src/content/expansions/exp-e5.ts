import { code, eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip } from '../builders';
import type { TopicExpansion } from './types';

/**
 * England KS3: History, Geography, Computing and Art & Design.
 * One compact lesson per topic (teach, example, practice, quiz), plus checkpoint and booster.
 */
export const expE5: TopicExpansion[] = [
  {
    courseId: 'eng-ks3-history',
    topic: {
      id: 'ks3-history-medieval',
      title: 'Britain 1066–1509',
      strand: 'British history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How the Norman Conquest, the medieval Church, Magna Carta and the Black Death changed England between 1066 and 1509.',
      objectives: [
        'The Norman Conquest, medieval society, the Church and the Black Death.',
        'Magna Carta and the development of Parliament.',
      ],
      lessons: [
        {
          id: 'xl-ks3-history-medieval',
          title: 'Conquest, Church and crisis',
          subtitle: 'England 1066–1509',
          objective: 'Explain how the Norman Conquest changed England and describe the impact of the Church, Magna Carta and the Black Death.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Conquest', meaning: 'Taking control of a country by force.' },
            { term: 'Feudal system', meaning: 'A hierarchy in which the king granted land to lords in return for service and loyalty.' },
            { term: 'Magna Carta', meaning: 'The charter of 1215 in which King John accepted that the king was subject to the law.' },
          ],
          flashcards: [
            fc('Who became king of England after the Battle of Hastings?', 'William of Normandy, known as William the Conqueror.'),
            fc('Why was Magna Carta important?', 'It limited the king’s power and said the king had to obey the law.'),
          ],
          pages: [
            pg('ks3-history-medieval-1', 'teach', 'The Norman Conquest and medieval England', {
              tutorLine: 'Let us travel back to 1066. A single battle changed England’s rulers, language and landscape.',
              blocks: [
                p('In January 1066 King Edward the Confessor died without a clear heir. Several men claimed the throne. Harold Godwinson was crowned king, but Duke William of Normandy in France also claimed that Edward had promised him the crown. William invaded, and on 14 October 1066 his army defeated Harold at the **Battle of Hastings**. Harold was killed. William was crowned king on Christmas Day 1066.'),
                p('The Normans took control of a country where they were a small minority. They built castles across England to guard against rebellion. Under the **feudal system**, the king granted land to lords and barons. In return, those lords provided soldiers and loyalty. Peasants farmed the land and had few rights.'),
                table(['Event', 'Year', 'Why it mattered'], [
                  ['Battle of Hastings', '1066', 'William of Normandy defeated King Harold and became king.'],
                  ['Domesday Book', '1086', 'A huge survey of land and property, used to record who held what and to raise taxes.'],
                  ['Magna Carta', '1215', 'King John accepted limits on royal power and promised fair treatment under the law.'],
                  ['Black Death', '1348–1349', 'A deadly plague that killed a very large share of the population.'],
                ]),
                p('The **Church** was at the centre of medieval life. Parish churches, monasteries and cathedrals organised worship, charity and education. The Church owned large amounts of land and its leaders were powerful. In 1170 Archbishop Thomas Becket was murdered in Canterbury Cathedral after a long quarrel with King Henry II.'),
                p('In 1348 the **Black Death** reached England. This plague spread through fleas on rats and from person to person. It killed a very large part of the population, often estimated at around a third to a half. Surviving workers were now fewer, so many asked for higher wages and more freedom. These tensions helped spark the Peasants’ Revolt of 1381.'),
                key('Magna Carta (1215) did not create democracy. It mainly protected the rights of barons and the Church. Its lasting importance is the idea that even the king is under the law.', 'Remember'),
                tip('A good explanation links cause and consequence: the Conquest led to castles and the feudal system; the Black Death led to labour shortages and social change.', 'Exam tip'),
              ],
            }),
            pg('ks3-history-medieval-2', 'example', 'Working with evidence', {
              blocks: [
                eg('Why did William the Conqueror order the Domesday Book in 1086?', ['After 1066 William wanted firm control of the land he had won.', 'He needed to know who held each piece of land and what it was worth.', 'That information let him raise taxes and settle arguments about land ownership.'], 'To record land and property so the king could tax it and control it.'),
                eg('How did Magna Carta limit the power of the king?', ['King John had raised heavy taxes and quarrelled with his barons.', 'The barons forced him to agree to a charter in 1215.', 'Magna Carta said the king could not simply do as he pleased: he had to accept the law and the rights of free men.'], 'It made the king subject to the law instead of above it.'),
                tip('When a question asks "why", answer with a reason. When it asks "how far", weigh evidence on both sides.', 'Quick tip'),
              ],
            }),
            pg('ks3-history-medieval-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on medieval Britain. Take your time.',
              questions: [
                mcq('xq-ks3-history-medieval-p1', 'In which year was the Battle of Hastings fought?', ['1066', '1086', '1215', '1348'], 0, 'The Battle of Hastings was fought in October 1066. William of Normandy defeated King Harold.'),
                tf('xq-ks3-history-medieval-p2', 'The Domesday Book was a survey of land and property ordered by William the Conqueror.', true, 'William ordered the Domesday Book in 1086 to record land, property and who held it.'),
                fill('xq-ks3-history-medieval-p3', 'King John agreed to Magna Carta in the year [[1]].', [['1215']], 'Magna Carta was agreed in 1215 after a revolt by powerful barons.'),
              ],
            }),
            pg('ks3-history-medieval-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-history-medieval-q1', 'What was the Black Death?', ['A war between England and France', 'A deadly plague that reached England in 1348', 'A new law about land ownership', 'A castle built by William the Conqueror'], 1, 'The Black Death was a deadly plague. It reached England in 1348 and killed a very large share of the population.'),
                match('xq-ks3-history-medieval-q2', 'Match each term to its meaning.', ['Feudal system', 'Magna Carta', 'Domesday Book'], ['A charter that limited the king’s power', 'A survey of land and property', 'A system of land held in return for service and loyalty'], [2, 0, 1], 'The feudal system was based on land held in return for service. Magna Carta limited the king’s power. The Domesday Book was a survey of land and property.'),
                fill('xq-ks3-history-medieval-q3', 'The deadly plague that reached England in 1348 is called the Black [[1]].', [['death']], 'The Black Death reached England in 1348 and spread through fleas on rats and from person to person.'),
              ],
              blocks: [key('1066 brought a new ruling class, castles and the feudal system. The Church shaped daily life, Magna Carta limited royal power, and the Black Death shook society.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Britain 1066–1509',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-history-medieval-c1', 'Who became king of England after the Battle of Hastings?', ['Harold Godwinson', 'William of Normandy', 'King John', 'Henry II'], 1, 'William of Normandy defeated Harold at Hastings in 1066 and became king.'),
          tf('xq-ks3-history-medieval-c2', 'Magna Carta gave every adult the right to vote.', false, 'Magna Carta protected the rights of barons and the Church and limited the king. It did not give ordinary people the vote.'),
          order('xq-ks3-history-medieval-c3', 'Put these events in order, earliest first.', ['Magna Carta is agreed', 'The Battle of Hastings', 'The Black Death reaches England', 'The Domesday Book is completed'], [1, 3, 0, 2], 'The Battle of Hastings was in 1066, the Domesday Book in 1086, Magna Carta in 1215 and the Black Death in 1348.'),
          fill('xq-ks3-history-medieval-c4', 'The king forced to agree Magna Carta in 1215 was King [[1]].', [['john']], 'King John agreed to Magna Carta in 1215.'),
        ],
      },
      booster: [
        mcq('xq-ks3-history-medieval-b1', 'What did William the Conqueror order in 1086 to record land and property?', ['Magna Carta', 'The Domesday Book', 'A new Parliament', 'A survey of castles only'], 1, 'The Domesday Book was ordered in 1086 to record land and property.'),
        fill('xq-ks3-history-medieval-b2', 'The Battle of Hastings took place in the year [[1]].', [['1066']], 'The Battle of Hastings was fought in 1066.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-history',
    topic: {
      id: 'ks3-history-early-modern',
      title: 'Britain 1509–1745',
      strand: 'British history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The Reformation, Tudor and Stuart monarchs, the Civil War, the Glorious Revolution and the Union with Scotland.',
      objectives: ['The Reformation, Tudor and Stuart monarchs, civil war and revolution.'],
      lessons: [
        {
          id: 'xl-ks3-history-early-modern',
          title: 'Tudors, Stuarts and revolution',
          subtitle: 'Britain 1509–1745',
          objective: 'Describe how the Reformation changed religion in England and explain why monarchy and Parliament clashed in the 1600s.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Reformation', meaning: 'The movement that challenged the authority of the Pope and led to Protestant churches.' },
            { term: 'Civil War', meaning: 'A war between groups of people inside the same country.' },
            { term: 'Bill of Rights', meaning: 'The 1689 law that limited the monarch and set out the rights of Parliament.' },
          ],
          flashcards: [
            fc('When did Henry VIII break with Rome?', 'In the 1530s, when Parliament made him head of the Church of England.'),
            fc('What did the Bill of Rights of 1689 do?', 'It limited the power of the monarch and strengthened Parliament.'),
          ],
          pages: [
            pg('ks3-history-early-modern-1', 'teach', 'Reformation, civil war and union', {
              tutorLine: 'From Henry VIII to the Act of Union, this is a story about who holds power: the king, the Church or Parliament.',
              blocks: [
                p('**Henry VIII** became king in 1509. He wanted a son to inherit the throne and wanted to end his first marriage. When the Pope refused to allow a divorce, Henry broke with the Roman Church. In the 1530s Parliament made the king head of the **Church of England**. This break is called the **Reformation** in England. Henry then closed the monasteries and took their land and wealth.'),
                p('His children pulled the country in different directions. Edward VI pushed Protestant changes, Mary I restored Roman Catholic worship, and **Elizabeth I** settled a Protestant Church of England. In 1588 the Spanish Armada, a huge fleet sent to invade England, was defeated.'),
                p('In 1603 James VI of Scotland became **James I** of England, joining the crowns of Scotland and England. His son Charles I believed kings ruled by divine right, meaning God had given them power. He raised money without Parliament and argued about religion. In 1642 **Civil War** broke out between supporters of the king and supporters of Parliament. Parliament won, and in 1649 **Charles I was executed**. England became a republic led by Oliver Cromwell as Lord Protector. In 1660 the monarchy was restored under Charles II.'),
                p('In 1688 the **Glorious Revolution** removed James II from the throne. William III and Mary II accepted the crown on Parliament’s terms. The **Bill of Rights of 1689** limited the monarch and protected the rights of Parliament, such as freedom of speech in debate and control over taxes.'),
                p('In 1707 the **Act of Union** joined the kingdoms of England and Scotland into the Kingdom of Great Britain with one Parliament. The 1745 Jacobite rising was the last major attempt to restore the Stuart line.'),
                key('After 1689 the monarch ruled with Parliament, not above it. Britain became a constitutional monarchy rather than an absolute one.', 'Remember'),
                tip('Follow the chain: Henry VIII broke with Rome, so religion became a political issue. Charles I quarrelled with Parliament, which led to civil war. The Bill of Rights settled that Parliament had real power.', 'Exam tip'),
              ],
            }),
            pg('ks3-history-early-modern-2', 'example', 'Cause and consequence', {
              blocks: [
                eg('Why did Henry VIII break with Rome?', ['Henry wanted a divorce, which the Pope would not grant.', 'He also wanted control of Church wealth and authority in England.', 'Parliament passed laws making the king head of the Church of England.'], 'Because the Pope would not grant his divorce and Henry wanted control of the Church in England.'),
                eg('Why did civil war break out in 1642?', ['Charles I believed kings ruled by divine right and could raise taxes without Parliament.', 'Parliament wanted a greater say in money and religion.', 'Both sides raised armies, and war began in 1642.'], 'A dispute over power: who should govern, and how.'),
                tip('"Because" and "so" show causal links. Use them to turn a list of facts into an explanation.', 'Quick tip'),
              ],
            }),
            pg('ks3-history-early-modern-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on early modern Britain.',
              questions: [
                mcq('xq-ks3-history-early-modern-p1', 'Which monarch broke with the Roman Church in the 1530s?', ['Henry VIII', 'Edward VI', 'Mary I', 'James I'], 0, 'Henry VIII broke with Rome in the 1530s when Parliament made him head of the Church of England.'),
                tf('xq-ks3-history-early-modern-p2', 'The Spanish Armada was defeated in 1588 during the reign of Elizabeth I.', true, 'A large Spanish fleet sent to invade England was defeated in 1588, during Elizabeth I’s reign.'),
                fill('xq-ks3-history-early-modern-p3', 'In 1707 the Act of [[1]] joined England and Scotland to form Great Britain.', [['union']], 'The Act of Union of 1707 joined the kingdoms of England and Scotland.'),
              ],
            }),
            pg('ks3-history-early-modern-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-history-early-modern-q1', 'What happened in 1649?', ['The Civil War began', 'Charles I was executed', 'The monarchy was restored', 'The Act of Union was passed'], 1, 'Parliament won the Civil War, and Charles I was executed in 1649.'),
                match('xq-ks3-history-early-modern-q2', 'Match each event to its year.', ['Spanish Armada defeated', 'Civil War begins', 'Monarchy restored', 'Bill of Rights'], ['1660', '1588', '1689', '1642'], [1, 3, 0, 2], 'The Armada was defeated in 1588, the Civil War began in 1642, the monarchy was restored in 1660 and the Bill of Rights was passed in 1689.'),
                fill('xq-ks3-history-early-modern-q3', 'After the Civil War, England was a republic led by Oliver [[1]].', [['cromwell']], 'Oliver Cromwell led the republic as Lord Protector from 1653 until his death in 1658.'),
              ],
              blocks: [key('The Reformation changed religion, the Civil War and the Glorious Revolution limited the monarch, and the Act of Union created Great Britain.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Britain 1509–1745',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-history-early-modern-c1', 'Who became king of England in 1603, joining the crowns of Scotland and England?', ['Charles I', 'James VI of Scotland', 'Henry VIII', 'William III'], 1, 'James VI of Scotland became James I of England in 1603.'),
          tf('xq-ks3-history-early-modern-c2', 'The Bill of Rights of 1689 gave the monarch the power to make laws alone.', false, 'The Bill of Rights limited the monarch and strengthened Parliament. Laws are made by Parliament.'),
          order('xq-ks3-history-early-modern-c3', 'Put these events in order, earliest first.', ['The Civil War begins', 'The Act of Union', 'Henry VIII breaks with Rome', 'The monarchy is restored'], [2, 0, 3, 1], 'Henry VIII broke with Rome in the 1530s, the Civil War began in 1642, the monarchy was restored in 1660 and the Act of Union was passed in 1707.'),
          fill('xq-ks3-history-early-modern-c4', 'Henry VIII closed the monasteries in a period called the [[1]] of the monasteries.', [['dissolution']], 'Henry VIII closed the monasteries in the 1530s, an event called the dissolution of the monasteries.'),
        ],
      },
      booster: [
        mcq('xq-ks3-history-early-modern-b1', 'Which queen defeated the Spanish Armada in 1588?', ['Mary I', 'Elizabeth I', 'Anne', 'Victoria'], 1, 'Elizabeth I was queen when the Spanish Armada was defeated in 1588.'),
        fill('xq-ks3-history-early-modern-b2', 'The Act of Union of 1707 created the kingdom of Great [[1]].', [['britain']], 'The Act of Union joined England and Scotland into the Kingdom of Great Britain.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-history',
    topic: {
      id: 'ks3-history-industrial',
      title: 'Britain 1745–1901',
      strand: 'British history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How industrialisation, empire and reform campaigns reshaped British society between 1745 and 1901.',
      objectives: ['The Industrial Revolution, the British Empire and social reform.'],
      lessons: [
        {
          id: 'xl-ks3-history-industrial',
          title: 'Industry, empire and reform',
          subtitle: 'Britain 1745–1901',
          objective: 'Explain why Britain industrialised, how the British Empire grew, and how reformers changed working conditions and voting rights.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Industrial Revolution', meaning: 'The shift from farming and handwork to factory production powered by machines.' },
            { term: 'Urbanisation', meaning: 'The growth of towns and cities as people move there to live and work.' },
            { term: 'Empire', meaning: 'A group of territories ruled by one country.' },
          ],
          flashcards: [
            fc('When did the first public steam railway open?', 'In 1825, between Stockton and Darlington.'),
            fc('What did the Factory Act of 1833 do?', 'It limited the hours children could work in textile mills and required some schooling.'),
          ],
          pages: [
            pg('ks3-history-industrial-1', 'teach', 'Factories, empire and reform', {
              tutorLine: 'In just over a hundred years Britain changed from a farming country into the world’s first industrial nation. Let us see who gained and who struggled.',
              blocks: [
                p('From the late 1700s, Britain had plenty of coal and iron, new machines, and investors willing to build factories. James Watt improved the steam engine, and steam power began to drive factory machines. Canals and then railways carried coal, goods and people quickly. The first public steam railway opened between Stockton and Darlington in 1825.'),
                p('Towns grew very quickly as people left the countryside for factory work. This is called **urbanisation**. Many towns had crowded housing, dirty water and disease. Children as young as five or six worked long hours in mills and mines. Reformers campaigned for laws to protect workers. The **Factory Act of 1833** stopped children under nine working in textile mills and limited the hours of older children. The **Mines Act of 1842** stopped women and young children working underground.'),
                p('Political reform moved slowly. The **Reform Act of 1832** gave more men in towns the vote, but most working men and all women still could not vote. The **Chartists** campaigned in the late 1830s and 1840s for wider voting rights and other changes in their People’s Charter. Later Reform Acts in 1867 and 1884 extended the vote to more men.'),
                p('Britain built a huge **empire**. Campaigners such as William Wilberforce pressed Parliament to end the slave trade, which was abolished in 1807. The **Slavery Abolition Act of 1833** ended slavery in most of the British Empire. After the Indian Rebellion of 1857, India came under direct British rule in 1858. Colonies in Africa, Asia, the Caribbean, Canada and Australia supplied raw materials and bought British goods. Empire brought wealth to some and great suffering to many.'),
                key('The Industrial Revolution created huge wealth, but many workers, including children, faced long hours and dangerous conditions. Reform laws and campaigns slowly improved working and voting rights.', 'Remember'),
                tip('When a question says "how far", give both sides: growth and wealth on one hand, poor conditions and empire on the other.', 'Exam tip'),
              ],
            }),
            pg('ks3-history-industrial-2', 'example', 'Explaining change', {
              blocks: [
                eg('Why did towns grow so quickly during the Industrial Revolution?', ['New factories opened in towns and needed many workers.', 'People moved from the countryside to find jobs and higher wages.', 'So the population of towns rose rapidly.'], 'Because factory jobs drew workers from the countryside into towns.'),
                eg('How did the Factory Act of 1833 help children?', ['It stopped children under nine from working in textile mills.', 'It limited the daily hours of children aged nine to thirteen.', 'It required child workers to receive some schooling.'], 'It reduced child labour and required some education for working children.'),
                tip('Use specific facts such as names, dates and laws to support an explanation.', 'Quick tip'),
              ],
            }),
            pg('ks3-history-industrial-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on industrial and imperial Britain.',
              questions: [
                mcq('xq-ks3-history-industrial-p1', 'Who improved the steam engine so it could power factory machines more efficiently?', ['James Watt', 'George Stephenson', 'William Wilberforce', 'Charles Darwin'], 0, 'James Watt improved the steam engine in the 1760s and 1770s. Steam power then drove factory machines and trains.'),
                tf('xq-ks3-history-industrial-p2', 'The first public steam railway opened between Stockton and Darlington in 1825.', true, 'The Stockton and Darlington Railway opened in 1825 and carried goods and passengers using steam locomotives.'),
                fill('xq-ks3-history-industrial-p3', 'The movement that demanded wider voting rights in the 1830s and 1840s was called [[1]].', [['chartism', 'the chartists']], 'The Chartists campaigned for the People’s Charter, which called for wider voting rights for men and other reforms.'),
              ],
            }),
            pg('ks3-history-industrial-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-history-industrial-q1', 'In which year was the Slavery Abolition Act passed?', ['1801', '1833', '1848', '1901'], 1, 'The Slavery Abolition Act was passed in 1833 and ended slavery in most of the British Empire.'),
                match('xq-ks3-history-industrial-q2', 'Match each reform to what it did.', ['Factory Act 1833', 'Reform Act 1832', 'Mines Act 1842'], ['Gave more men in towns the vote', 'Stopped women and young children working underground in mines', 'Limited the hours children could work in textile mills'], [2, 0, 1], 'The Factory Act limited children’s hours in textile mills. The Reform Act gave more men in towns the vote. The Mines Act stopped women and young children working underground.'),
                fill('xq-ks3-history-industrial-q3', 'By 1901 the British [[1]] covered large parts of the world.', [['empire']], 'By 1901 the British Empire ruled large territories in Africa, Asia, the Caribbean and elsewhere.'),
              ],
              blocks: [key('Industry made Britain rich but crowded and unhealthy for many workers. Empire expanded, and reformers slowly won limits on child labour and wider voting rights for men.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Britain 1745–1901',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-history-industrial-c1', 'Which of these was a major cause of the Industrial Revolution in Britain?', ['Abundant coal and iron', 'The invention of the internet', 'The end of the British Empire', 'A shortage of workers'], 0, 'Britain had large supplies of coal and iron, which powered factories and built machines.'),
          tf('xq-ks3-history-industrial-c2', 'The Chartists demanded votes for women as well as men.', false, 'The People’s Charter called for votes for all men, secret ballots and other reforms, but not votes for women.'),
          order('xq-ks3-history-industrial-c3', 'Put these events in order, earliest first.', ['The Slavery Abolition Act is passed', 'The Mines Act is passed', 'The Reform Act extends the vote in towns', 'The first public steam railway opens'], [3, 2, 0, 1], 'The railway opened in 1825, the Reform Act passed in 1832, the Slavery Abolition Act in 1833 and the Mines Act in 1842.'),
          fill('xq-ks3-history-industrial-c4', 'Towns grew quickly during the Industrial Revolution. This growth is called [[1]].', [['urbanisation', 'urbanization']], 'Urbanisation is the growth of towns and cities as people move there.'),
        ],
      },
      booster: [
        mcq('xq-ks3-history-industrial-b1', 'Who campaigned in Parliament for the abolition of the slave trade?', ['William Wilberforce', 'James Watt', 'Robert Peel', 'Oliver Cromwell'], 0, 'William Wilberforce led the campaign in Parliament that helped end the British slave trade in 1807.'),
        fill('xq-ks3-history-industrial-b2', 'The first public steam railway opened in [[1]].', [['1825']], 'The Stockton and Darlington Railway opened in 1825.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-history',
    topic: {
      id: 'ks3-history-world',
      title: 'The twentieth century world',
      strand: 'World history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The two World Wars, the Holocaust, the Cold War and the end of colonial rule in the twentieth century.',
      objectives: [
        'The First and Second World Wars and the Holocaust.',
        'The Cold War and decolonisation.',
      ],
      lessons: [
        {
          id: 'xl-ks3-history-world',
          title: 'War, Holocaust and the Cold War',
          subtitle: 'The world in the twentieth century',
          objective: 'Describe the main events of the World Wars, the Holocaust, the Cold War and decolonisation.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Armistice', meaning: 'An agreement to stop fighting, such as the one that ended the First World War in 1918.' },
            { term: 'Holocaust', meaning: 'The mass murder of about six million Jews by Nazi Germany and its collaborators.' },
            { term: 'Cold War', meaning: 'The rivalry between the USA and the Soviet Union after 1945, fought without a direct large war between them.' },
          ],
          flashcards: [
            fc('When did the First World War end?', 'On 11 November 1918.'),
            fc('When did the Berlin Wall fall?', 'In 1989.'),
          ],
          pages: [
            pg('ks3-history-world-1', 'teach', 'A century of conflict and change', {
              tutorLine: 'The twentieth century saw two world wars, the Holocaust, a long Cold War and the end of colonial empires. Let us look at how these events connect.',
              blocks: [
                p('The **First World War** lasted from 1914 to 1918. It began after the assassination of Archduke Franz Ferdinand in Sarajevo in June 1914, as rival alliances pulled country after country into war. Fighting on the Western Front was dominated by trenches. Millions of soldiers and civilians died. The war ended with an **armistice** on 11 November 1918, and the Treaty of Versailles followed in 1919.'),
                p('The **Second World War** began in September 1939 when Nazi Germany, led by Adolf Hitler, invaded Poland. Britain and its allies fought Germany, Italy and Japan. Winston Churchill became Prime Minister in 1940. The Battle of Britain was fought in the air in 1940. On **D-Day**, 6 June 1944, Allied forces landed in Normandy, and Germany surrendered in May 1945.'),
                p('During the Second World War, Nazi Germany and its collaborators carried out the **Holocaust**. They murdered about six million Jews, as well as Roma, disabled people, gay people and others. This was a planned, state-organised genocide. Learning about it helps us understand the dangers of hatred and prejudice, and why we must remember its victims.'),
                p('After 1945 the **Cold War** divided the world. The USA and its allies stood against the Soviet Union and its allies. They did not fight each other directly in a large war, but they built huge nuclear weapons and competed for influence. The Cuban Missile Crisis of 1962 brought the world close to nuclear war. The Berlin Wall, built in 1961, became a symbol of division; it fell in 1989, and the Soviet Union dissolved in 1991.'),
                p('At the same time, colonial empires **decolonised**. India and Pakistan became independent in 1947. Many African countries became independent in the late 1950s and 1960s. Former British colonies often joined the Commonwealth.'),
                key('Two world wars reshaped national borders and killed millions. The Holocaust is a central part of this history. The Cold War divided the world until 1989–1991, and decolonisation created many new nations.', 'Remember'),
                tip('Use clear, careful language for the Holocaust. Name the victims, avoid casual comparisons, and focus on facts and their meaning.', 'Learning tip'),
              ],
            }),
            pg('ks3-history-world-2', 'example', 'Making sense of causes', {
              blocks: [
                eg('Why is the Cold War called "cold"?', ['The USA and the Soviet Union were rivals after 1945.', 'They never fought each other directly in a large war.', 'Instead they competed through alliances, weapons, space and influence in other countries.'], 'Because the conflict mostly stopped short of direct war between the two superpowers.'),
                eg('How did the Second World War end in Europe?', ['Germany invaded Poland in September 1939, starting the war.', 'The Allies landed in Normandy on D-Day in June 1944.', 'Germany surrendered in May 1945.'], 'Germany surrendered in May 1945 after the Allied advance into Germany.'),
                tip('Date order helps: 1914–1918, 1939–1945, Cold War 1945–1991.', 'Quick tip'),
              ],
            }),
            pg('ks3-history-world-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on the twentieth century world.',
              questions: [
                mcq('xq-ks3-history-world-p1', 'In which year did the First World War end?', ['1914', '1917', '1918', '1939'], 2, 'The First World War ended with an armistice on 11 November 1918.'),
                tf('xq-ks3-history-world-p2', 'The Second World War began when Germany invaded Poland in 1939.', true, 'Germany invaded Poland on 1 September 1939, starting the Second World War.'),
                fill('xq-ks3-history-world-p3', 'The Second World War ended in Europe in May [[1]].', [['1945']], 'Germany surrendered in May 1945 and the war in Europe ended.'),
              ],
            }),
            pg('ks3-history-world-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-history-world-q1', 'How many Jews were murdered in the Holocaust?', ['About six hundred', 'About six thousand', 'About six million', 'About sixty million'], 2, 'Nazi Germany and its collaborators murdered about six million Jews, along with millions of other victims.'),
                match('xq-ks3-history-world-q2', 'Match each event to its year.', ['Start of the First World War', 'Start of the Second World War', 'Fall of the Berlin Wall', 'Indian independence'], ['1947', '1914', '1989', '1939'], [1, 3, 2, 0], 'The First World War began in 1914, the Second World War in 1939, the Berlin Wall fell in 1989 and India became independent in 1947.'),
                fill('xq-ks3-history-world-q3', 'India and Pakistan became independent in [[1]].', [['1947']], 'India and Pakistan became independent in 1947 at the end of British rule.'),
              ],
              blocks: [key('The World Wars reshaped the world, the Holocaust is a central part of that history, the Cold War divided nations until 1989–1991 and decolonisation created many new countries.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: The twentieth century world',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-history-world-c1', 'Which event helped trigger the First World War in 1914?', ['Germany invaded Poland', 'The assassination of Archduke Franz Ferdinand', 'The fall of the Berlin Wall', 'The Treaty of Versailles'], 1, 'Archduke Franz Ferdinand was assassinated in Sarajevo in June 1914, helping trigger the First World War.'),
          tf('xq-ks3-history-world-c2', 'The Cuban Missile Crisis took place in 1962 during the Cold War.', true, 'The Cuban Missile Crisis of 1962 was a tense stand-off between the USA and the Soviet Union during the Cold War.'),
          order('xq-ks3-history-world-c3', 'Put these events in order, earliest first.', ['The Second World War ends', 'The First World War ends', 'The Soviet Union dissolves', 'India gains independence'], [1, 0, 3, 2], 'The First World War ended in 1918, the Second World War in 1945, India became independent in 1947 and the Soviet Union dissolved in 1991.'),
          fill('xq-ks3-history-world-c4', 'The rivalry between the USA and the Soviet Union after 1945 is called the [[1]] War.', [['cold']], 'The rivalry between the USA and the Soviet Union was called the Cold War.'),
        ],
      },
      booster: [
        mcq('xq-ks3-history-world-b1', 'Which day in 1944 marked the Allied landings in Normandy?', ['D-Day', 'VE Day', 'Armistice Day', 'VJ Day'], 0, 'On D-Day, 6 June 1944, Allied forces landed in Normandy in France.'),
        fill('xq-ks3-history-world-b2', 'The First World War ended with an armistice on 11 November [[1]].', [['1918']], 'The armistice that ended the fighting in the First World War came into effect on 11 November 1918.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-geography',
    topic: {
      id: 'ks3-geog-uk',
      title: 'UK geography and fieldwork',
      strand: 'Place knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The countries, cities, mountains and rivers of the UK, and how to plan and carry out a geographical fieldwork enquiry.',
      objectives: [
        'Describe and understand key aspects of the UK’s physical and human geography.',
        'Undertake geographical fieldwork in the local area.',
      ],
      lessons: [
        {
          id: 'xl-ks3-geog-uk',
          title: 'The UK and fieldwork',
          subtitle: 'Places, landscapes and enquiry',
          objective: 'Locate the UK’s countries and major physical features and describe how to carry out a fieldwork enquiry.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Fieldwork', meaning: 'Collecting information about a place by going out and observing or measuring it.' },
            { term: 'Primary data', meaning: 'Information you collect yourself, such as a traffic count or a questionnaire.' },
            { term: 'Secondary data', meaning: 'Information that someone else has already collected, such as census figures or a map.' },
          ],
          flashcards: [
            fc('Which is the highest mountain in the UK?', 'Ben Nevis in Scotland, 1,345 metres high.'),
            fc('What is the difference between primary and secondary data?', 'Primary data is collected by you; secondary data was collected by someone else.'),
          ],
          pages: [
            pg('ks3-geog-uk-1', 'teach', 'The United Kingdom and its landscapes', {
              tutorLine: 'Hello! I am Terra. Let us explore the United Kingdom, from its highest peaks to the street outside your school.',
              blocks: [
                p('The **United Kingdom (UK)** is made up of four countries: **England**, **Scotland**, **Wales** and **Northern Ireland**. England, Scotland and Wales are on the island of **Great Britain**. Northern Ireland is on the neighbouring island of Ireland. The UK is surrounded by the Atlantic Ocean, the North Sea, the English Channel and the Irish Sea.'),
                table(['Country', 'Capital city', 'Highest peak'], [
                  ['England', 'London', 'Scafell Pike'],
                  ['Scotland', 'Edinburgh', 'Ben Nevis'],
                  ['Wales', 'Cardiff', 'Snowdon (Yr Wyddfa)'],
                  ['Northern Ireland', 'Belfast', 'Slieve Donard'],
                ]),
                p('The UK’s longest river is the **River Severn**. The **River Thames** flows through London. Most of the UK’s population lives in towns and cities, and England has the largest population of the four countries.'),
                p('In **fieldwork**, geographers go out to collect evidence about a place. They follow an enquiry: ask a question, plan the study, collect data, present the data, analyse it, draw a conclusion and evaluate the work. **Primary data** is collected first-hand, such as counting cars or people on a street. **Secondary data** comes from existing sources, such as maps, census tables or weather records.'),
                key('Fieldwork is a cycle: question → plan → collect → present → analyse → conclude → evaluate. Always think about risks and get permission before you collect data.', 'Remember'),
                tip('A common mistake is treating one observation as a rule. A traffic count at one time of day only shows a pattern for that time, so collect data at several times.', 'Exam tip'),
              ],
            }),
            pg('ks3-geog-uk-2', 'example', 'Fieldwork in action', {
              blocks: [
                eg('Is Ben Nevis higher than Scafell Pike?', ['Ben Nevis in Scotland is 1,345 metres above sea level.', 'Scafell Pike in England is 978 metres above sea level.', '1,345 is greater than 978.'], 'Yes. Ben Nevis is the highest mountain in the UK.'),
                eg('Which is primary data: a traffic count you do yourself or a census table from a website?', ['Primary data is collected by you, first-hand.', 'Secondary data is collected by someone else.', 'You collect the traffic count yourself.'], 'The traffic count you do yourself is primary data.'),
                tip('Give each graph or map a title, and label its axes or key. That makes data easier to read and explain.', 'Quick tip'),
              ],
            }),
            pg('ks3-geog-uk-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on UK geography and fieldwork.',
              questions: [
                mcq('xq-ks3-geog-uk-p1', 'Which is the highest mountain in Wales?', ['Ben Nevis', 'Snowdon (Yr Wyddfa)', 'Scafell Pike', 'Slieve Donard'], 1, 'Snowdon (Yr Wyddfa) is the highest mountain in Wales. Ben Nevis is in Scotland, Scafell Pike in England and Slieve Donard in Northern Ireland.'),
                tf('xq-ks3-geog-uk-p2', 'The River Severn is the longest river in the UK.', true, 'The River Severn, which flows through Wales and England, is the UK’s longest river.'),
                fill('xq-ks3-geog-uk-p3', 'The capital city of Northern Ireland is [[1]].', [['belfast']], 'Belfast is the capital city of Northern Ireland.'),
              ],
            }),
            pg('ks3-geog-uk-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-geog-uk-q1', 'Which country of the UK is NOT on the island of Great Britain?', ['England', 'Scotland', 'Wales', 'Northern Ireland'], 3, 'Northern Ireland lies on the island of Ireland. England, Scotland and Wales are on Great Britain.'),
                match('xq-ks3-geog-uk-q2', 'Match each country to its capital city.', ['England', 'Scotland', 'Wales'], ['Cardiff', 'London', 'Edinburgh'], [1, 2, 0], 'The capital of England is London, the capital of Scotland is Edinburgh and the capital of Wales is Cardiff.'),
                fill('xq-ks3-geog-uk-q3', 'Data that you collect yourself, such as a traffic count, is called [[1]] data.', [['primary']], 'Primary data is collected first-hand by the geographer.'),
              ],
              blocks: [key('The UK has four countries with capital cities and distinct landscapes. Fieldwork turns a geographical question into a plan, data and a conclusion.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: UK geography and fieldwork',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-geog-uk-c1', 'Which sea lies between Great Britain and Ireland?', ['North Sea', 'Irish Sea', 'English Channel', 'Atlantic Ocean'], 1, 'The Irish Sea lies between the islands of Great Britain and Ireland.'),
          tf('xq-ks3-geog-uk-c2', 'Secondary data is information that someone else has already collected, such as census figures.', true, 'Secondary data comes from existing sources, such as census records, maps and weather tables.'),
          match('xq-ks3-geog-uk-c3', 'Match each fieldwork stage to an example.', ['Question', 'Collect data', 'Evaluate'], ['Deciding whether the enquiry worked and what could improve', 'Asking "How has traffic changed on our high street?"', 'Counting cars for ten minutes at two times of day'], [1, 2, 0], 'Asking a question comes first, collecting data follows, and evaluation comes at the end.'),
          fill('xq-ks3-geog-uk-c4', 'The capital city of Wales is [[1]].', [['cardiff']], 'Cardiff is the capital city of Wales.'),
        ],
      },
      booster: [
        mcq('xq-ks3-geog-uk-b1', 'Which of these is a secondary data source?', ['A questionnaire you hand out', 'A traffic count you record', 'Census data from a website', 'A sketch map you draw on a field trip'], 2, 'Census data was collected by someone else, so it is secondary data. The other three are collected by you.'),
        fill('xq-ks3-geog-uk-b2', 'The longest river in the UK is the River [[1]].', [['severn']], 'The River Severn is the UK’s longest river.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-geography',
    topic: {
      id: 'ks3-geog-physical',
      title: 'Physical geography',
      strand: 'Physical geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How weather, rivers, waves and ice shape landscapes, and how living things depend on each other in ecosystems.',
      objectives: [
        'Weather and climate, rivers, coasts, glaciation and ecosystems.',
        'Understand the processes that shape landscapes.',
      ],
      lessons: [
        {
          id: 'xl-ks3-geog-physical',
          title: 'Processes that shape our land',
          subtitle: 'Weather, rivers, coasts, ice and ecosystems',
          objective: 'Explain the difference between weather and climate and describe how rivers, coasts, ice and ecosystems work.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Erosion', meaning: 'The wearing away of rock and soil by water, ice, wind or waves.' },
            { term: 'Deposition', meaning: 'The dropping of material by water, ice or wind when it loses energy.' },
            { term: 'Ecosystem', meaning: 'A community of living things and the non-living parts of their environment.' },
          ],
          flashcards: [
            fc('What is the difference between weather and climate?', 'Weather is the day-to-day condition of the atmosphere; climate is the average pattern over many years.'),
            fc('What landform is made by a glacier?', 'A corrie (also called a cirque), or an arête or U-shaped valley.'),
          ],
          pages: [
            pg('ks3-geog-physical-1', 'teach', 'Water, ice and living things at work', {
              tutorLine: 'Landscapes are always changing. Rivers, waves, ice and living things take materials away from one place and drop them somewhere else.',
              blocks: [
                p('**Weather** is the day-to-day state of the atmosphere: sunshine, rain, wind or snow. **Climate** is the average weather pattern of a place over many years, usually about 30 years.'),
                p('Rivers erode, transport and deposit material. **Erosion** wears rock away, **transport** moves it and **deposition** drops it when the river slows. A **waterfall** forms where a river crosses hard rock above soft rock. The soft rock is eroded more quickly, leaving an overhang of hard rock. The overhang collapses and the waterfall moves upstream.'),
                p('The sea erodes the coast through hydraulic action (water forcing air into cracks), abrasion (pebbles scraping rock) and solution (dissolving rock). Waves create headlands and bays, then caves, arches, stacks and stumps. **Longshore drift** moves sand and pebbles along the coast, building spits and beaches.'),
                p('**Glaciers** are slow-moving rivers of ice. They erode rock by **plucking** (freezing and pulling rock away) and **abrasion** (rock in the ice scraping the ground). They leave landforms such as **corries** (bowl-shaped hollows), sharp ridges called **arêtes** and wide **U-shaped valleys**. Much of Britain’s upland landscape was shaped by ice in past ice ages.'),
                p('An **ecosystem** includes living things and the non-living parts of their environment, such as soil, water and air. **Producers** such as green plants make their own food using sunlight. **Consumers** eat plants or other animals. **Decomposers** break down dead material and return nutrients to the soil. Species depend on each other, which we call interdependence.'),
                key('Erosion removes material, transport moves it and deposition drops it. Each landform tells a story about which process was at work.', 'Remember'),
                tip('Use the correct process word in answers. Writing "the sea wears away the rock" is weaker than naming the process: erosion by hydraulic action.', 'Exam tip'),
              ],
            }),
            pg('ks3-geog-physical-2', 'example', 'Tracing processes', {
              blocks: [
                eg('How does a waterfall form?', ['A river flows over a band of hard rock above softer rock.', 'The soft rock is eroded more quickly, so an overhang of hard rock is left.', 'The unsupported overhang collapses into the plunge pool.', 'The waterfall retreats upstream, leaving a steep-sided gorge.'], 'A hard overhang collapses and the waterfall moves upstream.'),
                eg('Weather or climate? "It rained all day in Leeds yesterday."', ['The sentence describes one day in one place.', 'Weather is the day-to-day condition of the atmosphere.', 'Climate is the average pattern over many years.'], 'Weather.'),
                tip('When describing a sequence, use words like first, then and so. That shows the examiner you understand the process.', 'Quick tip'),
              ],
            }),
            pg('ks3-geog-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on physical processes.',
              questions: [
                mcq('xq-ks3-geog-physical-p1', 'What is the average pattern of weather in a place over many years called?', ['Weather', 'Climate', 'Erosion', 'Relief'], 1, 'Climate is the average pattern of weather over many years, usually about 30 years.'),
                tf('xq-ks3-geog-physical-p2', 'Longshore drift moves material along a coastline.', true, 'Longshore drift carries sand and pebbles along the coast in the direction of the waves.'),
                fill('xq-ks3-geog-physical-p3', 'When a river drops its load because it slows down, this is called [[1]].', [['deposition']], 'Deposition happens when moving water loses energy and drops the material it is carrying.'),
              ],
            }),
            pg('ks3-geog-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-geog-physical-q1', 'Which landform is made by a glacier?', ['Waterfall', 'Corrie', 'Spit', 'Meander'], 1, 'A corrie is a bowl-shaped hollow eroded by a glacier. Waterfalls, spits and meanders are made by rivers and waves.'),
                match('xq-ks3-geog-physical-q2', 'Match each process to what it means.', ['Erosion', 'Transport', 'Deposition'], ['Dropping material when energy reduces', 'Wearing away rock and soil', 'Carrying material from one place to another'], [1, 2, 0], 'Erosion wears material away, transport carries it and deposition drops it.'),
                fill('xq-ks3-geog-physical-q3', 'An [[1]] is a community of living things and the place where they live.', [['ecosystem']], 'An ecosystem is a community of living things and the non-living parts of their environment.'),
              ],
              blocks: [key('Weather is short term and climate is long term. Rivers, sea and ice erode, transport and deposit rock to create distinctive landforms, and ecosystems work through feeding links.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical geography',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-geog-physical-c1', 'What is formed when waves cut through a headland and the roof of the arch collapses?', ['A stack', 'A bay', 'A beach', 'A floodplain'], 0, 'When the roof of an arch collapses, a tall isolated pillar of rock called a stack is left behind.'),
          tf('xq-ks3-geog-physical-c2', 'Climate is the day-to-day condition of the atmosphere.', false, 'That describes weather. Climate is the average pattern of weather over many years.'),
          order('xq-ks3-geog-physical-c3', 'Put the stages of a coastal cave in order.', ['Arch', 'Cave', 'Stump', 'Stack'], [1, 0, 3, 2], 'Waves erode a cave, which grows into an arch. The arch collapses into a stack, which erodes to a stump.'),
          fill('xq-ks3-geog-physical-c4', 'Glaciers erode rock by plucking and [[1]].', [['abrasion']], 'Glaciers erode by plucking and abrasion.'),
        ],
      },
      booster: [
        mcq('xq-ks3-geog-physical-b1', 'What do we call the wearing away of rock by a river or the sea?', ['Deposition', 'Erosion', 'Precipitation', 'Evaporation'], 1, 'Erosion is the wearing away of rock and soil by water, ice, wind or waves.'),
        fill('xq-ks3-geog-physical-b2', 'In a food chain, green plants are called [[1]].', [['producers']], 'Green plants are producers: they make their own food using sunlight.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-geography',
    topic: {
      id: 'ks3-geog-human',
      title: 'Human geography',
      strand: 'Human geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Where and why people live in towns and cities, how economies are organised, and how we measure development.',
      objectives: ['Population, urbanisation, economic activity and development.'],
      lessons: [
        {
          id: 'xl-ks3-geog-human',
          title: 'People, cities and economies',
          subtitle: 'Population, urbanisation and development',
          objective: 'Describe population patterns, explain why cities grow and compare ways of measuring development.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Population density', meaning: 'The average number of people in each square kilometre of land.' },
            { term: 'Urbanisation', meaning: 'The growth of the share of people living in towns and cities.' },
            { term: 'Development', meaning: 'Improvements in people’s quality of life, such as income, education and health.' },
          ],
          flashcards: [
            fc('What is a megacity?', 'A city with more than ten million people.'),
            fc('What three things does the Human Development Index measure?', 'Income, education and life expectancy.'),
          ],
          pages: [
            pg('ks3-geog-human-1', 'teach', 'Population, cities and development', {
              tutorLine: 'People are not spread evenly across the world. Let us find out why, why cities grow, and how we measure how well people live.',
              blocks: [
                p('**Population density** measures how many people live in each square kilometre. Places with good water, fertile soil, jobs and services are usually densely populated. Places with extreme cold, deserts or steep mountains are often sparsely populated. The world’s population is now over eight billion and is still growing.'),
                p('People **migrate** (move) for many reasons. **Push factors** make people want to leave a place, such as a lack of jobs, conflict or drought. **Pull factors** attract people to a new place, such as work, schools, safety or family. The movement of people from the countryside to towns and cities is called **urbanisation**. A city with more than ten million people is a **megacity**.'),
                p('Urbanisation brings opportunities, such as jobs, education and healthcare, but it can also put pressure on housing, water and transport, and create informal settlements.'),
                table(['Economic sector', 'What it does', 'Example'], [
                  ['Primary', 'Takes raw materials from the Earth', 'Farming, fishing, mining'],
                  ['Secondary', 'Makes or manufactures goods', 'Car factory, bakery'],
                  ['Tertiary', 'Provides services', 'Nurse, teacher, shop worker'],
                  ['Quaternary', 'Research, information and technology', 'Software designer, scientist'],
                ]),
                p('**Development** means improvements in people’s lives. One measure is **GDP per capita** (total national income divided by the population), but it hides inequality and says nothing about health or education. The **Human Development Index (HDI)** combines income, education and life expectancy into one number between 0 and 1. No single measure is perfect, so geographers use several together. **Sustainable development** meets the needs of today without stopping future generations from meeting theirs.'),
                key('Push factors drive people away; pull factors draw people in. Development is about quality of life, not just money.', 'Remember'),
                tip('When asked to evaluate a development measure, say what it shows and what it misses. GDP per capita, for example, misses inequality and wellbeing.', 'Exam tip'),
              ],
            }),
            pg('ks3-geog-human-2', 'example', 'Explaining population patterns', {
              blocks: [
                eg('Which country is more urbanised: one where 20% of people live in towns or one where 80% do?', ['Urbanisation is the share of people living in towns and cities.', '80% is a larger share than 20%.'], 'The country where 80% of people live in towns is more urbanised.'),
                eg('Why might a young person move from the countryside to a city?', ['Few jobs or limited services may push them out of the countryside.', 'Work, college and healthcare may pull them to the city.', 'The move is part of urbanisation.'], 'To find work and better services: urbanisation.'),
                tip('Add a specific example, such as a city or country, to strengthen your answer.', 'Quick tip'),
              ],
            }),
            pg('ks3-geog-human-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on human geography.',
              questions: [
                mcq('xq-ks3-geog-human-p1', 'What does population density measure?', ['The total number of people in a country', 'The average number of people per square kilometre', 'The number of births each year', 'The total area of a country'], 1, 'Population density is the average number of people in each square kilometre.'),
                tf('xq-ks3-geog-human-p2', 'A megacity has a population of more than ten million people.', true, 'A megacity is a city with more than ten million people.'),
                fill('xq-ks3-geog-human-p3', 'The growth of towns and cities is called [[1]].', [['urbanisation', 'urbanization']], 'Urbanisation is the growth of the share of people living in towns and cities.'),
              ],
            }),
            pg('ks3-geog-human-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-geog-human-q1', 'Which sector of the economy includes farming and mining?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 0, 'The primary sector takes raw materials from the Earth, as in farming and mining.'),
                match('xq-ks3-geog-human-q2', 'Match each sector to an example.', ['Primary', 'Secondary', 'Tertiary'], ['A hospital nurse', 'A wheat farmer', 'A car factory worker'], [1, 2, 0], 'A wheat farmer is primary, a car factory worker is secondary and a hospital nurse is tertiary.'),
                fill('xq-ks3-geog-human-q3', 'The Human Development Index measures income, education and [[1]] expectancy.', [['life']], 'The HDI combines income, education and life expectancy.'),
              ],
              blocks: [key('Population is unevenly spread. Cities grow through urbanisation, economies have primary to quaternary sectors, and development is best measured in more than one way.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Human geography',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-geog-human-c1', 'A remote region with low rainfall and poor soils is likely to have which population density?', ['High', 'Low', 'Zero', 'Doubling every year'], 1, 'Harsh, dry and remote regions usually have a low population density because it is harder to grow food and find work.'),
          tf('xq-ks3-geog-human-c2', 'Sustainable development means meeting present needs without preventing future generations from meeting theirs.', true, 'That is the widely used definition of sustainable development.'),
          multi('xq-ks3-geog-human-c3', 'Which of these are push factors that make people leave an area?', ['A lack of jobs', 'War or conflict', 'Better schools elsewhere', 'Drought'], [0, 1, 3], 'A lack of jobs, conflict and drought push people away. Better schools elsewhere are a pull factor.'),
          fill('xq-ks3-geog-human-c4', 'People moving from one place to another to live is called [[1]].', [['migration']], 'Migration is the movement of people from one place to live in another.'),
        ],
      },
      booster: [
        mcq('xq-ks3-geog-human-b1', 'Which measure of development has the weakness that it ignores inequality?', ['GDP per capita', 'Human Development Index', 'Population density', 'Birth rate'], 0, 'GDP per capita is an average income and does not show how income is shared or how healthy people are.'),
        fill('xq-ks3-geog-human-b2', 'A city with more than 10 million people is called a [[1]].', [['megacity']], 'A megacity is a city with more than 10 million people.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-geography',
    topic: {
      id: 'ks3-geog-world',
      title: 'World regions',
      strand: 'Locational knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Key features of Africa, Asia, the Middle East and Russia, and how globalisation links countries and people together.',
      objectives: [
        'Study regions of Africa, Asia, the Middle East and Russia.',
        'Understand globalisation and its impacts.',
      ],
      lessons: [
        {
          id: 'xl-ks3-geog-world',
          title: 'Regions and global links',
          subtitle: 'Africa, Asia, the Middle East, Russia and globalisation',
          objective: 'Locate major world regions and explain the benefits and costs of globalisation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Globalisation', meaning: 'The growing links between countries through trade, travel, technology and culture.' },
            { term: 'Transnational company', meaning: 'A business that operates in more than one country.' },
            { term: 'Continent', meaning: 'One of the very large land areas of the world, such as Africa or Asia.' },
          ],
          flashcards: [
            fc('Which desert is the largest hot desert in the world?', 'The Sahara in Africa.'),
            fc('What does a transnational company do?', 'It operates in more than one country.'),
          ],
          pages: [
            pg('ks3-geog-world-1', 'teach', 'Africa, Asia, the Middle East and Russia', {
              tutorLine: 'Let us travel across four huge regions and see how they are linked to the rest of the world.',
              blocks: [
                p('**Africa** is the second-largest continent and has 54 recognised countries. It is enormously varied: the **Sahara** is the world’s largest hot desert, the **River Nile** is one of the world’s longest rivers, and there are tropical rainforests near the equator and savanna grasslands. Africa has rich mineral and energy resources and a young, fast-growing population.'),
                p('**Asia** is the largest continent and the most populous. It contains the **Himalayas**, including **Mount Everest**, the highest mountain in the world. China and India are the two most populous countries on Earth. Asia includes deserts, rainforests, steppes and huge cities.'),
                p('The **Middle East** is where Africa, Asia and Europe meet. It holds a large share of the world’s oil and gas. In Egypt, the **Suez Canal** links the Mediterranean Sea to the Red Sea and is one of the world’s busiest shipping routes.'),
                p('**Russia** is the largest country in the world by area. It stretches across Europe and Asia, divided by the **Ural Mountains**. Much of it has a long, cold winter. The Trans-Siberian Railway crosses the country, and Russia is a major producer of oil and gas.'),
                p('**Globalisation** is the process that makes countries more connected through trade, travel, communication and culture. **Transnational companies** operate in many countries, making goods and selling them worldwide. Globalisation can create jobs, spread ideas and give people more choice. It can also bring low pay, unsafe working conditions, environmental damage and the loss of local cultures. Fair trade aims to give producers in poorer countries a fairer share of the profits.'),
                key('Globalisation has winners and losers. A strong answer explains both benefits and costs, with an example.', 'Remember'),
                tip('Check locations on a map. Knowing continents, oceans and major features helps you answer locational questions accurately.', 'Exam tip'),
              ],
            }),
            pg('ks3-geog-world-2', 'example', 'Weighing globalisation', {
              blocks: [
                eg('Why do oil-rich Middle Eastern countries matter to the world economy?', ['Many countries need oil for transport, electricity and plastics.', 'The Middle East holds a large share of world oil reserves.', 'Changes in oil supply affect prices around the world.'], 'Because oil from the region is bought by countries across the world.'),
                eg('Is globalisation good or bad?', ['It can create jobs and spread new ideas and technology.', 'It can also bring low pay, environmental damage and loss of local culture.', 'Most geographers say it has both benefits and costs.'], 'It has both benefits and costs.'),
                tip('Use the word "however" to balance your answer and show both sides.', 'Quick tip'),
              ],
            }),
            pg('ks3-geog-world-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on world regions and globalisation.',
              questions: [
                mcq('xq-ks3-geog-world-p1', 'Which is the largest hot desert in the world?', ['Gobi', 'Sahara', 'Kalahari', 'Atacama'], 1, 'The Sahara, in North Africa, is the world’s largest hot desert.'),
                tf('xq-ks3-geog-world-p2', 'Russia is the largest country in the world by area.', true, 'Russia is the largest country in the world by area, stretching across Europe and Asia.'),
                fill('xq-ks3-geog-world-p3', 'The [[1]] Canal in Egypt links the Mediterranean Sea to the Red Sea.', [['suez']], 'The Suez Canal in Egypt links the Mediterranean Sea and the Red Sea.'),
              ],
            }),
            pg('ks3-geog-world-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-geog-world-q1', 'Which mountain range contains Mount Everest, the highest mountain in the world?', ['Andes', 'Alps', 'Himalayas', 'Urals'], 2, 'Mount Everest is part of the Himalayas in Asia.'),
                match('xq-ks3-geog-world-q2', 'Match each region to a key feature.', ['Africa', 'Russia', 'The Middle East'], ['Spans Europe and Asia and holds large energy reserves', 'Contains the Sahara and the River Nile', 'Much of the world’s oil and a crossroads of three continents'], [1, 0, 2], 'Africa has the Sahara and the Nile, Russia spans Europe and Asia, and the Middle East is a crossroads with much of the world’s oil.'),
                fill('xq-ks3-geog-world-q3', 'The process of growing links between countries through trade, travel and technology is called [[1]].', [['globalisation', 'globalization']], 'Globalisation is the growing connection between countries through trade, travel, technology and culture.'),
              ],
              blocks: [key('Africa, Asia, the Middle East and Russia each have distinctive physical and human features. Globalisation links them to the world with both benefits and costs.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: World regions',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-geog-world-c1', 'How many recognised countries are in Africa?', ['About 10', 'About 25', '54', 'Over 200'], 2, 'Africa has 54 recognised countries.'),
          tf('xq-ks3-geog-world-c2', 'A transnational company (TNC) is a business that operates in only one country.', false, 'A transnational company operates in more than one country.'),
          multi('xq-ks3-geog-world-c3', 'Which of these are positive effects of globalisation?', ['More jobs in some countries', 'Access to more goods and services', 'Spread of new ideas and technology', 'Always higher wages for all workers'], [0, 1, 2], 'Globalisation can create jobs, widen choice and spread ideas, but it does not always raise wages for everyone.'),
          fill('xq-ks3-geog-world-c4', 'The [[1]] Mountains divide Russia between Europe and Asia.', [['ural']], 'The Ural Mountains run through Russia and are often used to divide Europe from Asia.'),
        ],
      },
      booster: [
        mcq('xq-ks3-geog-world-b1', 'Which two countries have the largest populations in the world?', ['China and India', 'Russia and Canada', 'Brazil and Egypt', 'Japan and Germany'], 0, 'India and China are the two most populous countries in the world.'),
        fill('xq-ks3-geog-world-b2', 'Much of the world’s oil is found in the [[1]] East.', [['middle']], 'The Middle East holds a large share of the world’s oil reserves.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-computing',
    topic: {
      id: 'ks3-comp-algorithms',
      title: 'Computational thinking and algorithms',
      strand: 'Algorithms',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Break problems into clear steps, use decomposition and abstraction, and present algorithms as flowcharts and pseudocode.',
      objectives: [
        'Use abstraction, decomposition and logic to design algorithms.',
        'Represent algorithms with flowcharts and pseudocode.',
      ],
      lessons: [
        {
          id: 'xl-ks3-comp-algorithms',
          title: 'Algorithms: thinking in clear steps',
          subtitle: 'Decomposition, abstraction, flowcharts and pseudocode',
          objective: 'Design an algorithm, explain decomposition and abstraction, and read flowchart symbols and pseudocode.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A precise, ordered list of steps that solves a problem.' },
            { term: 'Decomposition', meaning: 'Breaking a big problem into smaller, easier problems.' },
            { term: 'Abstraction', meaning: 'Removing details you do not need and keeping only what matters.' },
          ],
          flashcards: [
            fc('Which flowchart symbol shows a decision?', 'A diamond.'),
            fc('What does abstraction mean?', 'Keeping only the important details and ignoring the rest.'),
          ],
          pages: [
            pg('ks3-comp-algorithms-1', 'teach', 'Thinking like a computer scientist', {
              tutorLine: 'Hello, I am Byte. Computers need instructions that are clear and in the right order. Let us learn how to write them.',
              blocks: [
                p('An **algorithm** is a precise list of steps for solving a problem. A good algorithm is clear, has a fixed order and always finishes. A recipe or a set of directions are everyday algorithms.'),
                p('**Decomposition** means breaking a large problem into smaller parts. Planning a school trip, for example, splits into choosing a date, working out the cost, booking transport and writing to parents. Each small part is easier to solve on its own.'),
                p('**Abstraction** means ignoring details that do not matter for the problem and keeping only the important ones. A tube map is a good example: it shows lines and stations but not the exact streets above ground.'),
                p('Logic helps us make decisions. **AND** is true only when both parts are true. **OR** is true when at least one part is true. **NOT** reverses true and false. For example: go outside IF it is dry AND you have finished your homework.'),
                table(['Flowchart symbol', 'Meaning'], [
                  ['Oval', 'Start or stop'],
                  ['Parallelogram', 'Input or output'],
                  ['Rectangle', 'Process or instruction'],
                  ['Diamond', 'Decision (yes/no)'],
                ]),
                p('**Pseudocode** writes an algorithm in structured English that is not tied to one programming language. It uses keywords such as INPUT, OUTPUT, IF ... THEN ... ELSE, FOR ... ENDFOR and WHILE ... ENDWHILE.'),
                key('Decomposition breaks a problem up. Abstraction strips away detail. Algorithms put the steps in order, and flowcharts or pseudocode record them.', 'Remember'),
                tip('A common mistake is writing steps that are vague, such as "sort the list". An algorithm must say exactly how, step by step.', 'Exam tip'),
              ],
            }),
            pg('ks3-comp-algorithms-2', 'example', 'Writing an algorithm', {
              blocks: [
                eg('Write an algorithm to make a cup of tea.', ['1. Boil water.', '2. Put a tea bag in a mug.', '3. Pour the hot water into the mug.', '4. Wait three minutes.', '5. Remove the tea bag and serve.'], 'Five clear steps in a fixed order.'),
                eg('Draw a flowchart that checks whether a password is long enough.', ['Start (oval).', 'Input the password (parallelogram).', 'Decision (diamond): is the password at least 8 characters long?', 'If yes: output "Accepted". If no: output "Too short".', 'Stop (oval).'], 'A diamond splits the flow into yes and no branches.'),
                tip('Always test an algorithm with example inputs, including unusual ones, to check it works every time.', 'Quick tip'),
              ],
            }),
            pg('ks3-comp-algorithms-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on algorithms.',
              questions: [
                mcq('xq-ks3-comp-algorithms-p1', 'What is an algorithm?', ['A programming language', 'A clear sequence of steps that solves a problem', 'A type of computer screen', 'A piece of hardware'], 1, 'An algorithm is a precise sequence of steps that solves a problem.'),
                tf('xq-ks3-comp-algorithms-p2', 'Abstraction means keeping every single detail of a problem.', false, 'Abstraction means removing unnecessary detail and keeping only what matters.'),
                fill('xq-ks3-comp-algorithms-p3', 'Breaking a big problem into smaller problems is called [[1]].', [['decomposition']], 'Decomposition breaks a problem into smaller parts that are easier to solve.'),
              ],
            }),
            pg('ks3-comp-algorithms-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-comp-algorithms-q1', 'Which flowchart symbol is used for a decision?', ['Rectangle', 'Diamond', 'Oval', 'Parallelogram'], 1, 'A diamond shows a decision, with branches such as yes and no.'),
                match('xq-ks3-comp-algorithms-q2', 'Match each flowchart symbol to its job.', ['Oval', 'Rectangle', 'Parallelogram'], ['Input or output', 'Start or stop', 'Process or instruction'], [1, 2, 0], 'An oval starts or stops a flowchart, a rectangle is a process and a parallelogram is input or output.'),
                fill('xq-ks3-comp-algorithms-q3', 'A yes/no question in a flowchart is called a [[1]].', [['decision']], 'A decision is a yes/no question and is shown as a diamond in a flowchart.'),
              ],
              blocks: [key('Algorithms are clear steps in order. Decomposition breaks problems down, abstraction removes detail, and flowcharts and pseudocode record the solution.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Computational thinking and algorithms',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-comp-algorithms-c1', 'A recipe for baking a cake is like an algorithm because it…', ['has no fixed order', 'gives clear steps in order', 'uses only numbers', 'cannot be repeated'], 1, 'An algorithm gives clear steps in a fixed order, just like a recipe.'),
          tf('xq-ks3-comp-algorithms-c2', 'Pseudocode is a way of writing an algorithm in structured English rather than in a particular programming language.', true, 'Pseudocode uses structured English keywords and is not tied to one programming language.'),
          order('xq-ks3-comp-algorithms-c3', 'Put these steps in the order of the algorithm for making tea.', ['Pour the water into the mug', 'Boil the water', 'Put the tea bag in the mug', 'Stir and remove the tea bag'], [1, 2, 0, 3], 'First boil the water, then put the tea bag in the mug, pour the water and finally remove the tea bag.'),
          fill('xq-ks3-comp-algorithms-c4', 'In a flowchart, a [[1]] has two branches, usually labelled yes and no.', [['decision']], 'A decision is shown as a diamond and has two branches, usually yes and no.'),
        ],
      },
      booster: [
        mcq('xq-ks3-comp-algorithms-b1', 'Which step removes detail that is not needed for the problem?', ['Decomposition', 'Abstraction', 'Iteration', 'Debugging'], 1, 'Abstraction removes unnecessary detail and keeps only what matters.'),
        fill('xq-ks3-comp-algorithms-b2', 'A precise list of steps that solves a problem is called an [[1]].', [['algorithm']], 'An algorithm is a precise, ordered list of steps that solves a problem.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-computing',
    topic: {
      id: 'ks3-comp-programming',
      title: 'Programming and debugging',
      strand: 'Programming',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use sequence, selection and iteration to write programs, and find and fix mistakes with testing and debugging.',
      objectives: [
        'Write programs using sequence, selection and iteration.',
        'Test, debug and refine programs.',
      ],
      lessons: [
        {
          id: 'xl-ks3-comp-programming',
          title: 'Writing and fixing programs',
          subtitle: 'Sequence, selection, iteration and debugging',
          objective: 'Identify and use sequence, selection and iteration, and describe how to test and debug a program.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Variable', meaning: 'A named store whose value can change while a program runs.' },
            { term: 'Iteration', meaning: 'Repeating instructions, using a loop.' },
            { term: 'Debugging', meaning: 'Finding and fixing errors in a program.' },
          ],
          flashcards: [
            fc('What is the difference between a syntax error and a logic error?', 'A syntax error breaks the rules of the language; a logic error lets the program run but gives the wrong result.'),
            fc('How many times does for i in range(1, 5): repeat?', 'Four times: for i = 1, 2, 3 and 4.'),
          ],
          pages: [
            pg('ks3-comp-programming-1', 'teach', 'Building blocks of programs', {
              tutorLine: 'Every program is built from a few basic ideas. Once you know them, you can read and fix almost any code.',
              blocks: [
                p('**Sequence** means instructions run in order, one after another. **Selection** lets a program choose between paths, using IF ... THEN ... ELSE. **Iteration** repeats instructions, using loops.'),
                p('A **for** loop repeats a set number of times (count-controlled). A **while** loop repeats while a condition is true (condition-controlled). If the condition never becomes false, the loop runs forever: an infinite loop.'),
                p('A **variable** is a named store that holds a value which can change. The main data types are **integer** (whole number), **real** or float (decimal number), **string** (text) and **Boolean** (true or false).'),
                code('total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)', 'Trace this loop: it adds 1 + 2 + 3 + 4 and prints 10.'),
                p('Errors come in two main types. A **syntax error** breaks the grammar of the language, such as a missing bracket or quote. A **logic error** lets the program run but gives the wrong result. Debug a program by reading the code, adding print statements, using a **trace table** and testing with normal, boundary and erroneous data.'),
                key('Sequence, selection and iteration are the three control structures. Trace tables show how variable values change step by step.', 'Remember'),
                tip('Read error messages carefully. They often tell you the line where the problem is and what kind of error it is.', 'Exam tip'),
              ],
            }),
            pg('ks3-comp-programming-2', 'example', 'Tracing and debugging', {
              blocks: [
                eg('Trace the loop in the teach page.', ['Start with total = 0.', 'i = 1: total becomes 1. i = 2: total becomes 3.', 'i = 3: total becomes 6. i = 4: total becomes 10.', 'range(1, 5) stops before 5, so the loop ends and prints 10.'], '10'),
                eg('Find and fix the error: print("Hello"', ['The line is missing a closing bracket.', 'The language cannot understand the instruction, so it stops with an error.', 'Add the missing bracket: print("Hello")'], 'A syntax error: add the closing bracket.'),
                tip('Change one thing at a time when debugging, then run the program again to see the effect.', 'Quick tip'),
              ],
            }),
            pg('ks3-comp-programming-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on programming and debugging.',
              questions: [
                mcq('xq-ks3-comp-programming-p1', 'Which control structure repeats instructions?', ['Sequence', 'Selection', 'Iteration', 'Variable'], 2, 'Iteration repeats instructions using a loop.'),
                tf('xq-ks3-comp-programming-p2', 'A syntax error means a program breaks the rules of the programming language.', true, 'A syntax error breaks the grammar of the language, such as a missing bracket or quote.'),
                fill('xq-ks3-comp-programming-p3', 'A named store whose value can change while a program runs is called a [[1]].', [['variable']], 'A variable is a named store whose value can change.'),
              ],
            }),
            pg('ks3-comp-programming-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-comp-programming-q1', 'Which instruction is an example of selection?', ['Set score to 0.', 'Ask for your name.', 'IF the number is over 10 THEN print "Big".', 'Print "Hello" three times.'], 2, 'Selection chooses a path based on a condition, as in an IF statement.'),
                match('xq-ks3-comp-programming-q2', 'Match each data type to an example.', ['Integer', 'String', 'Boolean'], ['"Tuesday"', 'true', '42'], [2, 0, 1], 'Integer 42 is a whole number, "Tuesday" is a string of text and true is a Boolean value.'),
                fill('xq-ks3-comp-programming-q3', 'A count-controlled loop in many languages uses the keyword [[1]].', [['for']], 'A for loop is count-controlled: it repeats for each value in a range.'),
              ],
              blocks: [key('Programs combine sequence, selection and iteration. Variables store values, and testing and trace tables help find syntax and logic errors.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Programming and debugging',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-comp-programming-c1', 'A program runs without crashing but prints the wrong total. What kind of error is this?', ['Syntax error', 'Logic error', 'Hardware fault', 'Spelling mistake in a comment'], 1, 'A logic error lets the program run but produces the wrong result.'),
          tf('xq-ks3-comp-programming-c2', 'Good test data should include normal, boundary and erroneous values.', true, 'Testing normal, boundary and erroneous data helps find errors and check the program works in all cases.'),
          multi('xq-ks3-comp-programming-c3', 'Which of these help you find a logic error?', ['A trace table', 'Printing variable values during the run', 'Reading the code carefully', 'Deleting the program'], [0, 1, 2], 'Trace tables, printed values and careful reading all help find logic errors. Deleting the program solves nothing.'),
          fill('xq-ks3-comp-programming-c4', 'A table that records each variable’s value after each step is called a [[1]] table.', [['trace']], 'A trace table records the values of variables step by step.'),
        ],
      },
      booster: [
        mcq('xq-ks3-comp-programming-b1', 'How many times does this loop repeat? for i in range(1, 5):', ['3', '4', '5', 'Forever'], 1, 'range(1, 5) gives 1, 2, 3 and 4, which is four repeats.'),
        fill('xq-ks3-comp-programming-b2', 'A loop that repeats while a condition is true is called a [[1]] loop.', [['while']], 'A while loop repeats while its condition is true.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-computing',
    topic: {
      id: 'ks3-comp-systems',
      title: 'Computer systems and networks',
      strand: 'Computer systems',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'What is inside a computer, how data is stored in binary, and how devices communicate over networks.',
      objectives: ['Understand hardware, software, data representation and networks.'],
      lessons: [
        {
          id: 'xl-ks3-comp-systems',
          title: 'Inside the machine and the network',
          subtitle: 'Hardware, binary and networks',
          objective: 'Describe the main parts of a computer system, represent numbers in binary and explain how networks work.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'CPU', meaning: 'The central processing unit, which fetches, decodes and executes instructions.' },
            { term: 'RAM', meaning: 'Temporary working memory that loses its contents when the power is turned off.' },
            { term: 'Binary', meaning: 'A number system that uses only the digits 0 and 1.' },
          ],
          flashcards: [
            fc('What does DNS do?', 'It translates domain names, such as example.com, into IP addresses.'),
            fc('How many bits are in one byte?', 'Eight bits.'),
          ],
          pages: [
            pg('ks3-comp-systems-1', 'teach', 'Hardware, binary and networks', {
              tutorLine: 'Let us open up a computer and see what makes it work, then connect it to the internet.',
              blocks: [
                p('**Hardware** is the physical equipment: the CPU, memory, storage, screen, keyboard and network adapter. **Software** is the set of programs that tell the hardware what to do. A computer system takes **input**, **processes** it, gives **output** and may **store** data.'),
                p('The **CPU** carries out instructions using the fetch–decode–execute cycle: it fetches an instruction from memory, decodes what it means and executes it. **RAM** is fast working memory that holds the program and data in use. It is volatile, so it loses its contents when the power goes off. **Secondary storage**, such as an SSD or hard disk drive, keeps data permanently.'),
                p('Computers store all data in **binary**: digits made of only 0 and 1. Each 0 or 1 is a **bit**, and 8 bits make one **byte**. Four bits can show the numbers 0 to 15.'),
                table(['Denary', 'Binary (4 bits)'], [
                  ['1', '0001'],
                  ['2', '0010'],
                  ['5', '0101'],
                  ['8', '1000'],
                ]),
                p('A **network** connects computers so they can share data and resources. A **LAN** (local area network) covers one site, such as a school or office. A **WAN** (wide area network) covers a large area; the internet is the largest WAN. A **router** directs data between networks. Every device has an **IP address**, and **DNS** translates readable domain names into IP addresses. **Protocols** are agreed rules for communication, such as HTTP and HTTPS for web pages and TCP/IP for the internet.'),
                key('The CPU processes instructions, RAM holds current data temporarily and secondary storage keeps data permanently. Networks use addresses, protocols and hardware to move data.', 'Remember'),
                tip('A common mistake is saying RAM stores files permanently. It does not: RAM is volatile. Files are kept in secondary storage.', 'Exam tip'),
              ],
            }),
            pg('ks3-comp-systems-2', 'example', 'Binary and networks in action', {
              blocks: [
                eg('Convert the denary number 5 to binary.', ['Use the place values 8, 4, 2, 1.', '5 = 4 + 1, so put a 1 in the 4 and 1 columns and 0 in the others.', 'That gives 0101.'], '0101'),
                eg('Why is RAM called volatile?', ['RAM holds the programs and data currently in use.', 'It needs power to keep its contents.', 'When the computer is switched off, everything in RAM is lost.'], 'Because it loses its data when the power is turned off.'),
                tip('When converting binary, write out the place values 8, 4, 2, 1 above the bits.', 'Quick tip'),
              ],
            }),
            pg('ks3-comp-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on computer systems and networks.',
              questions: [
                mcq('xq-ks3-comp-systems-p1', 'Which part of a computer carries out instructions?', ['RAM', 'CPU', 'Monitor', 'Router'], 1, 'The CPU fetches, decodes and executes instructions.'),
                tf('xq-ks3-comp-systems-p2', 'A LAN covers a single site such as a school or an office.', true, 'A local area network (LAN) covers one site, such as a school or office.'),
                fill('xq-ks3-comp-systems-p3', '8 bits make one [[1]].', [['byte']], 'A byte is made of 8 bits.'),
              ],
            }),
            pg('ks3-comp-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-comp-systems-q1', 'Which of these is an input device?', ['Monitor', 'Microphone', 'Printer', 'Speaker'], 1, 'A microphone takes sound in, so it is an input device. Monitors, printers and speakers are output devices.'),
                match('xq-ks3-comp-systems-q2', 'Match each term to its meaning.', ['RAM', 'DNS', 'Router'], ['Temporary working memory that clears when the power is off', 'A device that directs data between networks', 'A system that turns domain names into IP addresses'], [0, 2, 1], 'RAM is temporary working memory, DNS turns domain names into IP addresses, and a router directs data between networks.'),
                fill('xq-ks3-comp-systems-q3', 'The network protocol used to load secure web pages is [[1]].', [['https']], 'HTTPS is the secure version of HTTP, used for encrypted web pages.'),
              ],
              blocks: [key('Hardware and software work together. The CPU follows fetch–decode–execute, data is stored in binary, and LANs and WANs use protocols and hardware to share data.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Computer systems and networks',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-comp-systems-c1', 'What does DNS do?', ['Stores files permanently', 'Translates domain names into IP addresses', 'Cools the CPU', 'Prints documents'], 1, 'DNS translates readable domain names into the IP addresses that computers use.'),
          tf('xq-ks3-comp-systems-c2', 'ROM is temporary memory that loses its contents when the power is turned off.', false, 'RAM is temporary memory that loses its contents without power. ROM keeps its contents.'),
          order('xq-ks3-comp-systems-c3', 'Put these stages of the fetch–decode–execute cycle in order.', ['Execute', 'Fetch', 'Decode'], [1, 2, 0], 'The CPU first fetches the instruction, then decodes it, then executes it.'),
          fill('xq-ks3-comp-systems-c4', 'The denary number 10 in binary is [[1]].', [['1010']], '10 = 8 + 2, so in 4-bit binary it is 1010.'),
        ],
      },
      booster: [
        mcq('xq-ks3-comp-systems-b1', 'Which storage keeps data when the power is switched off?', ['RAM', 'SSD', 'CPU registers', 'Cache'], 1, 'An SSD is secondary storage and keeps its data without power. RAM, registers and cache are volatile.'),
        fill('xq-ks3-comp-systems-b2', 'A network that spans a large area, like the internet, is called a [[1]].', [['wan', 'wide area network']], 'A WAN, or wide area network, covers a large area. The internet is the largest WAN.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-computing',
    topic: {
      id: 'ks3-comp-safety',
      title: 'Safe and responsible use',
      strand: 'Online safety',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Protect your accounts, data and wellbeing online, and act responsibly towards other people.',
      objectives: ['Use technology safely and responsibly, protecting data and wellbeing.'],
      lessons: [
        {
          id: 'xl-ks3-comp-safety',
          title: 'Safe, secure and respectful online',
          subtitle: 'Passwords, phishing, privacy and wellbeing',
          objective: 'Describe how to protect accounts and personal data and how to respond responsibly to online risks.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Phishing', meaning: 'A fake message that tries to trick you into giving personal details or clicking a harmful link.' },
            { term: 'Digital footprint', meaning: 'The trail of information you leave behind when you use the internet.' },
            { term: 'Malware', meaning: 'Software designed to damage a device or steal data, such as viruses and ransomware.' },
          ],
          flashcards: [
            fc('What should you do with a suspicious email that asks you to click a link urgently?', 'Do not click it. Check the service through its official app or website and report the message.'),
            fc('What is a digital footprint?', 'The trail of information you leave online, which can last a long time.'),
          ],
          pages: [
            pg('ks3-comp-safety-1', 'teach', 'Protecting yourself and others online', {
              tutorLine: 'The internet is a great place to learn and share, but you need to keep your accounts, your data and yourself safe. Let us see how.',
              blocks: [
                p('**Passwords**: use a long passphrase that is hard to guess, and never reuse the same password on different accounts. A **password manager** can store strong, unique passwords for you. **Multi-factor authentication** adds a second check, such as a code sent to your phone, so a stolen password alone is not enough.'),
                p('**Phishing** messages pretend to be from a service you trust and push you to act fast: "Your account will close! Click here now!" Do not click the link. Check the account through its official app or website, and report the message.'),
                p('**Malware** is harmful software such as viruses, spyware and ransomware. Keep your software updated with security patches, avoid unknown downloads and attachments, and keep backups of important work. Be careful on public Wi-Fi, which may not be secure.'),
                p('Your **digital footprint** is the trail of data you leave online. Posts, photos and comments can be copied and may stay online for years. Personal data includes your full name, address, school, phone number and location. Use privacy settings, and ask permission before you post a photo or video of someone else.'),
                p('**Cyberbullying** is bullying that happens online. If it happens to you: do not reply, save the evidence, block and report the person, and tell a trusted adult. **Wellbeing**: balance screen time with sleep, exercise and time offline. Respect **copyright**: do not copy other people’s work, and give credit to the creator when you use their material.'),
                key('Strong unique passwords, multi-factor authentication and a careful check before clicking protect your accounts. Think before you post: your digital footprint can last.', 'Remember'),
                tip('A common mistake is replying to a rude message. Replying often makes things worse. Save the evidence, report it and tell a trusted adult.', 'Exam tip'),
              ],
            }),
            pg('ks3-comp-safety-2', 'example', 'What would you do?', {
              blocks: [
                eg('You get a message: "URGENT: your account will close. Click this link now!" What do you do?', ['The message tries to make you panic and act fast.', 'Do not click the link.', 'Open the service through its official app or website, and report the message.'], 'Treat it as possible phishing: do not click, check officially and report it.'),
                eg('Is it okay to share a photo of your friend without asking?', ['A photo is personal data and part of your friend’s digital footprint.', 'You should ask permission before posting photos of other people.'], 'No — always ask permission first.'),
                tip('If something online makes you feel unsafe or upset, tell a trusted adult such as a parent, carer or teacher.', 'Quick tip'),
              ],
            }),
            pg('ks3-comp-safety-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on staying safe and responsible online.',
              questions: [
                mcq('xq-ks3-comp-safety-p1', 'What is phishing?', ['A way to make passwords stronger', 'A fake message that tries to trick you into giving personal details', 'A type of video game', 'A kind of firewall'], 1, 'Phishing is a fake message or website that tries to trick you into giving personal details or clicking a harmful link.'),
                tf('xq-ks3-comp-safety-p2', 'You should use the same password for every account so you never forget it.', false, 'If one account is hacked, criminals could use the same password on your other accounts. Use a different strong password for each account.'),
                fill('xq-ks3-comp-safety-p3', 'Software designed to damage a device or steal data is called [[1]].', [['malware']], 'Malware is software designed to damage or steal data, such as viruses, spyware and ransomware.'),
              ],
            }),
            pg('ks3-comp-safety-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-comp-safety-q1', 'Which of these is the strongest password?', ['password123', '1234', 'Purple-Hedgehog-Bakes-42!', 'your first name'], 2, 'A long passphrase mixing letters, numbers and symbols is much harder to guess than a short or common password.'),
                match('xq-ks3-comp-safety-q2', 'Match each risk to the safest response.', ['Cyberbullying', 'Phishing email', 'Unknown file attachment'], ['Do not open it and tell a trusted adult', 'Do not reply, save the evidence and report it', 'Do not click the link; check the official site'], [1, 2, 0], 'Cyberbullying: do not reply, save the evidence and report it. Phishing: do not click; check the official site. Unknown attachments: do not open them and tell a trusted adult.'),
                fill('xq-ks3-comp-safety-q3', 'The trail of information you leave online is called your digital [[1]].', [['footprint']], 'Your digital footprint is the trail of information you leave online.'),
              ],
              blocks: [key('Protect accounts with strong passwords and multi-factor authentication, check messages before clicking, guard your personal data and treat others with respect online.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Safe and responsible use',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-comp-safety-c1', 'What should you do if you see something upsetting online?', ['Keep it secret', 'Tell a trusted adult and report it', 'Share it with everyone', 'Reply angrily'], 1, 'Tell a trusted adult and report the content. You do not have to deal with it alone.'),
          tf('xq-ks3-comp-safety-c2', 'Multi-factor authentication adds a second check, such as a code on your phone, when you log in.', true, 'Multi-factor authentication asks for a second proof, such as a code, as well as your password.'),
          multi('xq-ks3-comp-safety-c3', 'Which of these are personal data you should be careful about sharing?', ['Your full name and home address', 'Your school name and class', 'Your favourite colour', 'Photos that show your location'], [0, 1, 3], 'Your full name, address, school details and location photos can help someone find or identify you online. Your favourite colour is not personal data.'),
          fill('xq-ks3-comp-safety-c4', 'If someone sends you an unkind message, you should save the [[1]] before you report it.', [['evidence']], 'Save the evidence, such as screenshots, before you report the message.'),
        ],
      },
      booster: [
        mcq('xq-ks3-comp-safety-b1', 'Why should you keep your software updated?', ['It makes the screen smaller', 'Updates fix security problems', 'It deletes all your files', 'It makes passwords shorter'], 1, 'Updates patch security weaknesses that malware could use to attack your device.'),
        fill('xq-ks3-comp-safety-b2', 'When you use a picture from a website in your project, you should give [[1]] to the creator.', [['credit']], 'Giving credit respects copyright and the creator’s work.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-art',
    topic: {
      id: 'ks3-art-skills',
      title: 'Creating: techniques and ideas',
      strand: 'Creating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Core drawing, painting and sculpture skills: line, tone, colour mixing, form and working in a sketchbook.',
      objectives: [
        'Use a range of techniques to record observations and develop ideas.',
        'Increase control and mastery of drawing, painting and sculpture.',
      ],
      lessons: [
        {
          id: 'xl-ks3-art-skills',
          title: 'Drawing, painting and making',
          subtitle: 'Line, tone, colour and form',
          objective: 'Use tone and colour skills in drawing and painting, and describe how sculptures are built or carved.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Tone', meaning: 'How light or dark a colour or area is.' },
            { term: 'Complementary colours', meaning: 'Pairs of colours opposite each other on the colour wheel, such as red and green.' },
            { term: 'Armature', meaning: 'A frame inside a sculpture that supports it while it is built.' },
          ],
          flashcards: [
            fc('Which colours are primary colours in paint?', 'Red, yellow and blue.'),
            fc('What is the difference between a tint and a shade?', 'A tint adds white to make a colour lighter; a shade adds black to make it darker.'),
          ],
          pages: [
            pg('ks3-art-skills-1', 'teach', 'Skills in drawing, painting and sculpture', {
              tutorLine: 'Hello, I am Pixel. Every artist builds a toolkit of skills. Let us look at the basics of drawing, colour and sculpture.',
              blocks: [
                p('**Drawing** starts with careful looking. Begin with light outlines to get the proportions right, then add detail and tone. A **sketchbook** records what you observe, your experiments and short notes about what worked. The formal elements you use include line, tone, shape, form, texture, pattern and colour.'),
                p('**Tone** is how light or dark something is. Pencils are graded: **H** pencils are hard and give light lines, **B** pencils are soft and give dark lines, and **HB** sits in the middle. A light source creates highlights and shadows. Try shading techniques such as **hatching** (parallel lines), **cross-hatching** (criss-cross lines) and **stippling** (small dots).'),
                p('In painting, the **primary colours** are red, yellow and blue. Mixing two primaries gives the **secondary colours**: orange, green and violet. **Complementary colours** sit opposite each other on the colour wheel, such as red and green, and create strong contrast. Adding white makes a **tint**; adding black makes a **shade**.'),
                p('**Sculpture** can be **additive**, building up material such as clay, or **subtractive**, carving material away such as wood or stone. An **armature** is a support frame inside a sculpture. A **maquette** is a small model made to plan a larger piece. Look after tools and materials, and keep your work area safe.'),
                key('Draw lightly first, then add tone. Mix paint from primaries, use tints and shades, and choose additive or subtractive methods for sculpture.', 'Remember'),
                tip('A common mistake is pressing too hard at the start of a drawing. Light lines are easy to adjust; heavy lines are hard to remove.', 'Exam tip'),
              ],
            }),
            pg('ks3-art-skills-2', 'example', 'Skills in action', {
              blocks: [
                eg('How do you make orange paint?', ['Orange is a secondary colour.', 'Secondary colours are made by mixing two primary colours.', 'Mix red and yellow together.'], 'Red + yellow = orange.'),
                eg('Which pencil is darker, 2B or 2H?', ['B grades are soft and give dark lines.', 'H grades are hard and give light lines.', 'So 2B gives a darker tone than 2H.'], '2B is darker.'),
                tip('Make a tone strip in your sketchbook from light to dark. It helps you judge contrast in your drawings.', 'Quick tip'),
              ],
            }),
            pg('ks3-art-skills-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on art skills.',
              questions: [
                mcq('xq-ks3-art-skills-p1', 'Which colours are the primary colours in paint?', ['Red, yellow and blue', 'Red, green and blue', 'Orange, green and violet', 'Black, white and grey'], 0, 'In painting, the primary colours are red, yellow and blue. Mixing them makes the secondary colours.'),
                tf('xq-ks3-art-skills-p2', 'Adding white to a colour makes a tint.', true, 'Adding white makes a colour lighter, and this is called a tint. Adding black makes a shade.'),
                fill('xq-ks3-art-skills-p3', 'The shading technique that builds up tone with many small dots is called [[1]].', [['stippling']], 'Stippling uses many small dots to build up tone.'),
              ],
            }),
            pg('ks3-art-skills-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-art-skills-q1', 'Which pair of colours are complementary?', ['Red and green', 'Red and yellow', 'Blue and yellow', 'Black and white'], 0, 'Red and green sit opposite each other on the colour wheel, so they are complementary colours.'),
                match('xq-ks3-art-skills-q2', 'Match each term to its meaning.', ['Armature', 'Maquette', 'Carving'], ['A small scale model', 'A removable frame that supports a sculpture', 'A subtractive method that cuts material away'], [1, 0, 2], 'An armature supports a sculpture, a maquette is a small model, and carving is a subtractive method.'),
                fill('xq-ks3-art-skills-q3', 'A soft, dark pencil is graded with the letter [[1]].', [['b']], 'B pencils are soft and give dark lines. H pencils are hard and light.'),
              ],
              blocks: [key('Use line, tone and colour with control: draw lightly, build tone, mix primaries to make secondaries, and choose additive or subtractive methods for sculpture.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating: techniques and ideas',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-art-skills-c1', 'Which shading technique uses parallel lines?', ['Hatching', 'Stippling', 'Blending', 'Casting'], 0, 'Hatching uses parallel lines to build up tone. Stippling uses dots.'),
          tf('xq-ks3-art-skills-c2', 'Sculpture can be made by adding material or by carving material away.', true, 'Additive sculpture builds up material, such as clay. Subtractive sculpture carves material away, such as wood or stone.'),
          order('xq-ks3-art-skills-c3', 'Put these steps in a sensible drawing process.', ['Add tone and detail', 'Draw light outlines first', 'Look carefully at the subject', 'Check proportions and adjust'], [2, 1, 3, 0], 'Look carefully first, then draw light outlines, check the proportions and adjust them, and finally add tone and detail.'),
          fill('xq-ks3-art-skills-c4', 'Adding black to a colour makes a [[1]].', [['shade']], 'Adding black to a colour makes a darker shade.'),
        ],
      },
      booster: [
        mcq('xq-ks3-art-skills-b1', 'Which pencil grade is the hardest and gives the lightest lines?', ['6B', 'HB', '2H', 'B'], 2, 'H pencils are hard and give light lines. 2H is harder and lighter than HB or B grades.'),
        fill('xq-ks3-art-skills-b2', 'A small model made before a large sculpture is called a [[1]].', [['maquette']], 'A maquette is a small scale model used to plan a sculpture.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-art',
    topic: {
      id: 'ks3-art-contexts',
      title: 'Artists, movements and evaluation',
      strand: 'Evaluating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse artworks using the formal elements and context, meet major art movements, and evaluate your own work.',
      objectives: [
        'Analyse the work of artists and designers from different periods and cultures.',
        'Evaluate your own work and make improvements.',
      ],
      lessons: [
        {
          id: 'xl-ks3-art-contexts',
          title: 'Reading art and improving your own',
          subtitle: 'Artists, movements and evaluation',
          objective: 'Analyse an artwork using the formal elements and context, name key art movements, and evaluate your own work.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Composition', meaning: 'The way the parts of an artwork are arranged.' },
            { term: 'Formal elements', meaning: 'The visual building blocks of art: line, tone, colour, shape, form, texture and pattern.' },
            { term: 'Evaluation', meaning: 'Judging how well a piece of work meets its purpose and saying how it could improve.' },
          ],
          flashcards: [
            fc('Which movement is linked to Monet and visible brushstrokes?', 'Impressionism.'),
            fc('What is the difference between describing and evaluating?', 'Describing says what is there; evaluating judges how well it works and why.'),
          ],
          pages: [
            pg('ks3-art-contexts-1', 'teach', 'Artists, movements and making judgements', {
              tutorLine: 'Art is not only made; it is also read. Let us look at how to analyse an artwork and how to judge your own work fairly.',
              blocks: [
                p('To **analyse** an artwork, start with the **formal elements**: line, tone, colour, shape, form, texture and pattern. Then look at the **composition**: what is placed where, and where your eye is drawn. Always back up your points with evidence from the work itself.'),
                p('**Context** means the conditions in which the work was made: who made it, when, where, for what purpose and in what culture. The same image can mean different things in different times and places.'),
                p('Major European movements include the **Renaissance** (15th–16th centuries), when artists revived classical ideas and developed linear perspective; **Impressionism** (1870s France), with loose brushstrokes capturing light, as in Claude Monet; **Cubism** (early 1900s), which broke forms into fragments and multiple viewpoints, as in Pablo Picasso and Georges Braque; and **Pop Art** (1950s–60s), which used images from everyday life and mass media, as in Andy Warhol.'),
                p('Artworks come from many cultures and traditions. Examples include Islamic geometric patterns and calligraphy, Japanese woodblock prints (ukiyo-e), West African masks and textiles, and Aboriginal Australian art. Describe each tradition accurately and respectfully, and avoid treating one culture’s art as the standard for all.'),
                p('To **evaluate** your own work: describe what you did, judge it against your intention, name strengths, name areas to improve, and plan your next step. Use feedback from others and act on it. Designers evaluate in the same way, asking whether a product meets the needs of its user.'),
                key('Analyse with the formal elements and context. Evaluate with evidence: what works, what could improve and what you will do next.', 'Remember'),
                tip('A common mistake is writing "I like it" without a reason. Always say what in the artwork makes you say that.', 'Exam tip'),
              ],
            }),
            pg('ks3-art-contexts-2', 'example', 'Analysing and evaluating', {
              blocks: [
                eg('How would you describe Monet’s brushwork?', ['Look closely at the surface: short, visible brushstrokes.', 'Colours are applied in small touches to catch changing light.', 'This is typical of Impressionist technique.'], 'Loose, visible brushstrokes that capture light and atmosphere.'),
                eg('You evaluate your own drawing and decide it looks flat. What next?', ['Check whether your drawing has a range of tone.', 'Add darker shadows on one side and lighter highlights on the other.', 'Record the change as your next step.'], 'Add a wider range of tone, then note the improvement.'),
                tip('Use the structure: describe, analyse, interpret, evaluate. Each step builds on the one before.', 'Quick tip'),
              ],
            }),
            pg('ks3-art-contexts-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on artists, movements and evaluation.',
              questions: [
                mcq('xq-ks3-art-contexts-p1', 'Which movement is famous for visible brushstrokes and changing effects of light?', ['Cubism', 'Impressionism', 'Pop Art', 'The Renaissance'], 1, 'Impressionism, linked to artists such as Claude Monet, used visible brushstrokes to capture changing light.'),
                tf('xq-ks3-art-contexts-p2', 'Pop Art often used images from everyday life and mass media.', true, 'Pop Art, linked to artists such as Andy Warhol, used imagery from everyday life and mass media.'),
                fill('xq-ks3-art-contexts-p3', 'Artists of the [[1]] in Europe revived classical ideas and developed linear perspective.', [['renaissance']], 'Renaissance artists revived classical ideas and developed linear perspective.'),
              ],
            }),
            pg('ks3-art-contexts-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-art-contexts-q1', 'Who broke forms into fragments and multiple viewpoints as a founder of Cubism?', ['Claude Monet', 'Pablo Picasso', 'Andy Warhol', 'Leonardo da Vinci'], 1, 'Pablo Picasso, with Georges Braque, founded Cubism, which used fragmented forms and multiple viewpoints.'),
                match('xq-ks3-art-contexts-q2', 'Match each artist to the movement.', ['Claude Monet', 'Pablo Picasso', 'Andy Warhol'], ['Pop Art', 'Impressionism', 'Cubism'], [1, 2, 0], 'Monet is linked to Impressionism, Picasso to Cubism and Warhol to Pop Art.'),
                fill('xq-ks3-art-contexts-q3', 'The arrangement of parts in an artwork is called its [[1]].', [['composition']], 'Composition is the way the parts of an artwork are arranged.'),
              ],
              blocks: [key('Use the formal elements and context to analyse art. Name movements fairly, respect art from all cultures, and evaluate your own work against your intentions.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Artists, movements and evaluation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-art-contexts-c1', 'Which list names formal elements of art?', ['Line, tone, colour, shape, texture', 'Phishing, malware, firewall', 'Sequence, selection, iteration', 'Erosion, deposition, transport'], 0, 'Line, tone, colour, shape and texture are formal elements of art.'),
          tf('xq-ks3-art-contexts-c2', 'Context in art includes when, where and why an artwork was made.', true, 'Context covers who made the work, when, where, why and in what culture.'),
          multi('xq-ks3-art-contexts-c3', 'Which of these are good ways to evaluate your own artwork?', ['Say what worked and why', 'Say what you would change next time', 'Ask for feedback and act on it', 'Say it is perfect and change nothing'], [0, 1, 2], 'Good evaluation names strengths, suggests improvements and uses feedback. Saying work is perfect and changing nothing does not help you improve.'),
          fill('xq-ks3-art-contexts-c4', 'The art movement that began in France in the 1870s with a focus on light is called [[1]].', [['impressionism']], 'Impressionism began in France in the 1870s and focused on capturing light and colour.'),
        ],
      },
      booster: [
        mcq('xq-ks3-art-contexts-b1', 'Japanese woodblock prints are also known as…', ['Ukiyo-e', 'Cubism', 'Maquettes', 'Armatures'], 0, 'Ukiyo-e is the name for Japanese woodblock prints, such as Hokusai’s famous wave print.'),
        fill('xq-ks3-art-contexts-b2', 'Stating the strengths, weaknesses and next steps of your work is called [[1]].', [['evaluation', 'evaluating']], 'Evaluation judges strengths, weaknesses and next steps.'),
      ],
    },
  },
];
