import { course, eg, fc, fill, key, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip, written } from './builders';
import type { Course } from './types';

const SOURCE = 'https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives';

export const engKs4Economics: Course = course({
  id: 'eng-ks4-economics',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'economics',
  title: 'GCSE Economics',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Scarcity and choice, how markets set prices and when they fail, and how the national economy is measured and managed. Mapped to the common core of AQA GCSE Economics (8136).',
  tutorId: 'sterling',
  yearHint: 'Years 10–11',
  specs: ['aqa-gcse-economics'],
  sources: [SOURCE],
  topics: [
    {
      id: 'ks4-econ-intro',
      title: 'Introduction to economics',
      strand: 'Economic foundations',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The basic economic problem, opportunity cost, the factors of production, the three sectors of the economy and how economists use models and statements.',
      objectives: [
        'Explain scarcity, choice and opportunity cost.',
        'Use economic models and data.',
      ],
      skills: ['Explaining opportunity cost', 'Classifying factors of production and economic sectors', 'Distinguishing positive and normative statements'],
      specRefs: { 'aqa-gcse-economics': '3.1 Economic foundations: the basic economic problem, factors of production, economic models and data' },
      lessons: [
        {
          id: 'g4ec-scarcity',
          title: 'Scarcity, choice and opportunity cost',
          subtitle: 'Why every choice has a cost',
          objective: 'Explain the basic economic problem, identify the factors of production, and work out the opportunity cost of a choice.',
          minutes: 10,
          tutorId: 'sterling',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Scarcity', meaning: 'When there are not enough resources to produce everything that people want.' },
            { term: 'Opportunity cost', meaning: 'The next best alternative that is given up when a choice is made.' },
            { term: 'Factors of production', meaning: 'The resources used to produce goods and services: land, labour, capital and enterprise.' },
            { term: 'Capital', meaning: 'Man-made resources, such as machines, tools and factories, that are used to produce other goods and services.' },
          ],
          flashcards: [
            fc('What is the basic economic problem?', 'Resources are scarce, but people’s wants are unlimited, so choices must be made.'),
            fc('What is opportunity cost?', 'The next best alternative given up when a choice is made.'),
            fc('Name the four factors of production.', 'Land, labour, capital and enterprise.'),
          ],
          pages: [
            pg('g4ec-intro-p1', 'teach', 'The basic economic problem', {
              tutorLine: 'Hello, I’m Sterling. Economics starts with one simple problem: we cannot have everything we want. Let’s see how people, businesses and governments make choices.',
              blocks: [
                p('**Economics** is the study of how people, businesses and governments choose to use **scarce resources** to satisfy their wants. **Scarcity** means there are not enough resources to produce everything that everyone would like. Even a wealthy country has limited land, workers, machines and time.'),
                p('Wants are unlimited, but resources are limited. So every person, business and government has to make a **choice**. Every choice has a cost, because choosing one thing means giving up something else. This gives us the **basic economic problem**: what to produce, how to produce it, and for whom.'),
                p('**Opportunity cost** is the next best alternative that is given up when a choice is made. It is not the money you spend. It is the value of the best thing you could have done instead.'),
                table(['Factor of production', 'What it is', 'Example'], [
                  ['Land', 'Natural resources used in production', 'Farmland, coal, fish in the sea, wind for turbines'],
                  ['Labour', 'The human effort used to produce goods and services', 'A nurse, a builder, a delivery driver'],
                  ['Capital', 'Man-made resources used to produce other goods and services', 'Machines, tools, lorries, factories'],
                  ['Enterprise', 'The risk-taking and ideas that organise the other factors', 'An entrepreneur who starts a new business'],
                ]),
                key('Scarcity forces choice. The opportunity cost of a choice is the value of the next best alternative you gave up.', 'Remember'),
                tip('In exam answers, name the single best alternative that was given up. Do not just list every option that was not chosen.', 'Exam tip'),
              ],
            }),
            pg('g4ec-intro-p2', 'example', 'Using models, sectors and statements', {
              blocks: [
                p('Economists study three main groups of **economic agents**: **consumers** (who buy goods and services), **producers** (businesses that make goods and services) and the **government** (which collects taxes, spends money and makes rules). People have **needs** (things needed to survive, such as food and heating) and **wants** (things people would like but do not need, such as a games console).'),
                eg('Opportunity cost for a town council', [
                  'A town council has £2 million to spend. Its three best options are: a new leisure centre, repairs to five schools, or new cycle lanes.',
                  'The council ranks the options. Its first choice is the leisure centre. Its next best option is repairing the schools.',
                  'The opportunity cost of building the leisure centre is the school repairs that the council can no longer afford.',
                ], 'The school repairs, because they are the next best alternative that was given up.'),
                p('Goods and services are produced in three **sectors** of the economy:'),
                table(['Sector', 'What it does', 'Examples'], [
                  ['Primary', 'Extracts raw materials from nature', 'Farming, fishing, mining, forestry'],
                  ['Secondary', 'Manufactures and processes raw materials into goods', 'Car factories, bakeries, furniture workshops'],
                  ['Tertiary', 'Provides services', 'Schools, hospitals, shops, banks, transport'],
                ]),
                p('Economists use **models** to simplify the real world. A model such as the demand and supply diagram keeps only the most important features so that we can explain what happens and make predictions. Economists test models with **data**, such as prices, sales figures and government statistics.'),
                p('A **positive statement** is a statement about facts that can be tested with evidence. “The price of bread rose by 4% last year” is positive. A **normative statement** is a value judgement or opinion about what should happen. “The government should give more money to schools” is normative.'),
                tip('Look for words such as “should”, “ought” or “fair” to spot a normative statement.', 'Exam tip'),
              ],
            }),
            pg('g4ec-intro-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on scarcity, opportunity cost and the factors of production. Take your time.',
              questions: [
                mcq('g4ec-intro-p1q', 'Which statement best defines opportunity cost?', ['The next best alternative given up when a choice is made', 'The money paid for a good or service', 'The total of all the prices of the choices available', 'The amount of tax charged on a product'], 0, 'Opportunity cost is the value of the next best alternative that is given up. It is about the choice forgone, not the money spent.'),
                multi('g4ec-intro-p2q', 'Select ALL the factors of production.', ['Land', 'Money', 'Labour', 'Enterprise'], [0, 2, 3], 'The factors of production are land, labour, capital and enterprise. Money is not a factor of production. Capital means man-made resources such as machines and tools.'),
                fill('g4ec-intro-p3q', 'The basic economic problem is that resources are [[1]], but wants are unlimited.', [['scarce', 'limited']], 'Resources are scarce (or limited), so choices have to be made.'),
                mcq('g4ec-intro-p4q', '“The government should spend more money on hospitals.” This statement is best described as:', ['A normative statement, because it is a value judgement', 'A positive statement, because it can be tested with data', 'A factual statement about government spending', 'A statement about supply and demand'], 0, 'The word “should” shows a value judgement about what ought to happen, so the statement is normative.'),
              ],
            }),
            pg('g4ec-intro-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ec-intro-q1', 'Capital, as a factor of production, means man-made resources such as machines and tools.', true, 'In economics, capital means man-made resources used to produce other goods and services, such as machines, tools and factories.'),
                mcq('g4ec-intro-q2', 'A farmer uses a field to grow wheat instead of keeping sheep. What is the opportunity cost of the farmer’s choice?', ['The sheep that could have been kept on the field', 'The cost of the wheat seeds', 'The farmer’s own wages', 'The money earned from selling the wheat'], 0, 'The next best alternative given up was keeping sheep, so that is the opportunity cost.'),
                mcq('g4ec-intro-q3', 'Which sector of the economy extracts raw materials such as coal, oil and fish?', ['Primary', 'Secondary', 'Tertiary', 'Public'], 0, 'The primary sector extracts raw materials from nature. The secondary sector manufactures goods and the tertiary sector provides services.'),
              ],
              blocks: [key('Resources are scarce, so people must choose. Opportunity cost is the next best alternative given up. The factors of production are land, labour, capital and enterprise.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Introduction to economics checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4ec-intro-cp1', 'A baker has £5,000 to spend on either a new oven or a delivery van. She buys the oven. What is the opportunity cost of her choice?', ['The delivery van she did not buy', 'The £5,000 she spent', 'The bread she will bake in the oven', 'The wages of the bakery staff'], 0, 'The next best alternative given up was the delivery van, so that is the opportunity cost.'),
          mcq('g4ec-intro-cp2', 'Which of these is a want rather than a need?', ['A games console', 'Clean drinking water', 'Heating for a home in winter', 'Basic food for a family'], 0, 'A games console is something a person would like but does not need to survive. The others are needs.'),
          fill('g4ec-intro-cp3', 'Land, labour, capital and [[1]] are the four factors of production.', [['enterprise']], 'Enterprise is the fourth factor of production: the risk-taking and ideas that organise the others.'),
          mcq('g4ec-intro-cp4', '“Prices rose by 3% last year.” This statement is:', ['Positive, because it is a factual claim that can be tested with data', 'Normative, because it is an opinion', 'Neither positive nor normative', 'Both positive and normative'], 0, 'It is a factual claim about prices that can be checked against price data, so it is positive.'),
          written('g4ec-intro-cp5', 'Explain why choices have to be made in an economy.', 2, [
            { text: 'Resources are scarce or limited, but people’s wants are unlimited.', accepted: ['scarce', 'limited', 'not enough resources', 'finite', 'resources are limited'] },
            { text: 'So people, businesses and governments must choose what to produce, and every choice has an opportunity cost.', accepted: ['choose', 'choices', 'opportunity cost', 'give up', 'next best alternative', 'decide'] },
          ], 'Resources are scarce while people’s wants are unlimited. This means people, businesses and governments cannot have everything, so they must choose what to produce and give up the next best alternative (the opportunity cost).', 'Start with scarcity, then say what it forces people to do.', { hint: 'Think about what is limited and what is unlimited.' }),
        ],
      },
      booster: [
        mcq('g4ec-intro-b1', 'Which of these is an example of capital as a factor of production?', ['A factory machine', 'A coal mine', 'A factory worker', 'A river'], 0, 'Capital means man-made resources used to produce other goods, such as machines and tools. A coal mine and a river are land; a worker is labour.'),
        tf('g4ec-intro-b2', 'The primary sector includes businesses that provide services such as banking and teaching.', false, 'The primary sector extracts raw materials. Banking and teaching are services in the tertiary sector.'),
        fill('g4ec-intro-b3', 'The next best alternative given up when a choice is made is called the [[1]] cost.', [['opportunity']], 'Opportunity cost is the next best alternative given up when a choice is made.'),
      ],
    },
    {
      id: 'ks4-econ-markets',
      title: 'How markets work',
      strand: 'Microeconomics',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Demand and supply, equilibrium price, competition, market failure and how governments intervene to correct it.',
      objectives: [
        'Explain supply, demand, price determination, competition and market failure.',
      ],
      skills: ['Explaining movements along and shifts of demand and supply curves', 'Analysing equilibrium price changes', 'Explaining market failure and government intervention'],
      specRefs: { 'aqa-gcse-economics': '3.2 How markets work: demand, supply, price determination, competition and market failure' },
      lessons: [
        {
          id: 'g4ec-markets',
          title: 'Demand, supply and market failure',
          subtitle: 'How prices are set, and when markets go wrong',
          objective: 'Explain how demand and supply determine price, why demand and supply curves shift, and why markets sometimes fail.',
          minutes: 11,
          tutorId: 'sterling',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Demand', meaning: 'The quantity of a good or service that consumers are willing and able to buy at each price.' },
            { term: 'Supply', meaning: 'The quantity of a good or service that producers are willing and able to sell at each price.' },
            { term: 'Equilibrium price', meaning: 'The price at which the quantity demanded equals the quantity supplied.' },
            { term: 'Market failure', meaning: 'When the market on its own does not use resources efficiently, so society loses out.' },
            { term: 'Externality', meaning: 'A cost or benefit from production or consumption that falls on people who are not part of the transaction.' },
          ],
          flashcards: [
            fc('What happens to quantity demanded when the price of a good rises?', 'It falls. This is a movement along the demand curve.'),
            fc('What happens when a market has a surplus?', 'Unsold stock builds up, so sellers cut the price until quantity demanded equals quantity supplied.'),
            fc('Give two examples of market failure.', 'Any two of: negative externalities such as pollution, public goods not provided by the market, merit goods under-consumed, demerit goods over-consumed, monopoly power.'),
          ],
          pages: [
            pg('g4ec-mkt-p1', 'teach', 'Demand, supply and equilibrium', {
              tutorLine: 'I’m Sterling. A market is simply buyers and sellers meeting. Watch how the price settles where buyers and sellers agree.',
              blocks: [
                p('**Demand** is the quantity of a good that consumers are willing and able to buy at each price. The **law of demand** says that, all other things being equal, when the price rises, the quantity demanded falls. That is why the demand curve slopes downwards.'),
                p('**Supply** is the quantity of a good that producers are willing and able to sell at each price. The **law of supply** says that, all other things being equal, when the price rises, the quantity supplied rises. Higher prices make production more profitable, so firms offer more. That is why the supply curve slopes upwards.'),
                p('A change in the good’s **own price** causes a **movement along** the curve. Other factors shift the whole curve:'),
                table(['Shifts DEMAND (right = increase)', 'Shifts SUPPLY (right = increase)'], [
                  ['A rise in incomes (for most goods)', 'A fall in the cost of raw materials'],
                  ['A successful advertising campaign or a change in tastes', 'New technology that makes production cheaper'],
                  ['A rise in the price of a substitute good', 'A government subsidy for producers'],
                  ['A rise in the price of a complement (a good used together with it)', 'An increase in the number of firms in the market'],
                  ['A larger population', 'Bad weather or a poor harvest (this reduces supply)'],
                ]),
                p('The **equilibrium price** is where the quantity demanded equals the quantity supplied. If the price is below equilibrium, there is a **shortage** (excess demand): buyers compete for limited goods, pushing the price up. If the price is above equilibrium, there is a **surplus** (excess supply): sellers are left with unsold stock and cut the price.'),
                key('At equilibrium, quantity demanded equals quantity supplied. A shortage pushes price up; a surplus pushes price down.', 'Remember'),
              ],
            }),
            pg('g4ec-mkt-p2', 'example', 'Equilibrium in action, competition and market failure', {
              blocks: [
                eg('A price above equilibrium: a surplus', [
                  'A bakery usually sells 150 loaves a day at £2.20, where demand equals supply.',
                  'It raises the price to £3.00. At £3.00, it is willing to supply 180 loaves, but customers want only 100.',
                  'Surplus: 180 − 100 = 80 loaves left unsold. There is excess supply.',
                  'Unsold bread is waste, so the bakery lowers the price. The price falls towards £2.20, where demand equals supply again.',
                ], 'A surplus produces downward pressure on the price.'),
                eg('A demand curve shift: rising incomes', [
                  'A town’s workers receive a pay rise, so households have more income.',
                  'For most goods, higher income increases demand, so the demand curve shifts to the right.',
                  'At the old equilibrium price there is now a shortage. The price rises and firms increase the quantity supplied until demand equals supply again.',
                  'Result: both the equilibrium price and the equilibrium quantity rise.',
                ], 'A shift of demand to the right raises both price and quantity.'),
                p('**Competition**: when many firms compete for customers, they compete on price, quality and service. Competition can lower prices, improve quality and encourage innovation. When one firm has **monopoly power** (it is the only, or by far the biggest, seller), it may charge higher prices, offer less choice and be less efficient.'),
                p('**Market failure** occurs when the market on its own does not allocate resources efficiently. Common causes:'),
                table(['Cause of market failure', 'What happens', 'Example'], [
                  ['Negative externality', 'A cost falls on people outside the transaction', 'A factory pollutes a river; the local community pays for the clean-up and loses out'],
                  ['Public good', 'Private firms cannot charge for it because it is non-excludable and non-rival', 'Street lighting, flood defences, national defence'],
                  ['Merit good', 'It is under-consumed because buyers underestimate the benefits', 'Education and healthcare'],
                  ['Demerit good', 'It is over-consumed because buyers ignore the harm', 'Cigarettes and alcohol'],
                  ['Monopoly power', 'One seller restricts output and keeps prices high', 'A single bus company in an isolated town'],
                ]),
                p('Governments intervene to reduce market failure. They can tax goods that create negative externalities (such as pollution or tobacco), subsidise goods with positive externalities (such as training or public transport), provide public goods through taxes, and regulate or use laws to promote competition. Intervention can also fail, for example if a tax is too high or a regulation is badly designed.'),
              ],
            }),
            pg('g4ec-mkt-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on demand, supply, equilibrium and market failure.',
              questions: [
                mcq('g4ec-mkt-p1q', 'The price of coffee rises. Tea is a substitute for coffee. What is the most likely effect on the market for tea?', ['Demand for tea increases, shifting the demand curve to the right', 'Demand for tea decreases, shifting the demand curve to the left', 'The supply of tea decreases', 'The price of tea falls'], 0, 'When the price of a substitute rises, some consumers switch to tea, so demand for tea increases and the demand curve shifts right.'),
                mcq('g4ec-mkt-p2q', 'In a market, the price is set above the equilibrium price. What is the result?', ['A surplus (excess supply), which tends to push the price down', 'A shortage (excess demand), which tends to push the price up', 'Demand exactly equals supply', 'The supply curve shifts to the right'], 0, 'Above equilibrium, quantity supplied is greater than quantity demanded. The unsold surplus pushes the price down towards equilibrium.'),
                fill('g4ec-mkt-p3q', 'The price at which quantity demanded equals quantity supplied is called the [[1]] price.', [['equilibrium', 'market clearing', 'market-clearing']], 'At the equilibrium price, quantity demanded equals quantity supplied.'),
                mcq('g4ec-mkt-p4q', 'Which of these is the best example of market failure?', ['A factory polluting a river while making chemicals', 'A shop lowering its prices to attract customers', 'Consumers buying more clothes when their incomes rise', 'A farmer selling vegetables at a local market'], 0, 'The pollution is a negative externality: a cost imposed on third parties who are not part of the transaction. The market alone does not make the factory pay that cost.'),
              ],
            }),
            pg('g4ec-mkt-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ec-mkt-q1', 'A government subsidy lowers a firm’s costs and can increase supply.', true, 'A subsidy is a payment from the government that reduces costs of production, so firms are willing to supply more at each price.'),
                mcq('g4ec-mkt-q2', 'Which of these is a public good?', ['Street lighting', 'A cinema ticket', 'A pair of football boots', 'A taxi journey'], 0, 'Street lighting is non-rival and non-excludable: one person’s use does not reduce it for others, and people cannot easily be stopped from using it.'),
                fill('g4ec-mkt-q3', 'A market dominated by a single seller is called a [[1]].', [['monopoly']], 'A monopoly has one dominant seller, which can lead to higher prices and less choice.'),
              ],
              blocks: [key('Demand and supply meet at the equilibrium price. Price changes move you along the curves; other influences shift them. Market failure happens when markets ignore costs, benefits or access, and governments can intervene.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'How markets work checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('g4ec-mkt-cp1', 'The price of bread falls from £2.00 to £1.50. What happens to the quantity of bread demanded?', ['It increases: a movement along the demand curve', 'It decreases: a movement along the demand curve', 'The demand curve shifts to the right', 'The demand curve shifts to the left'], 0, 'A change in the good’s own price causes a movement along the demand curve. A lower price increases the quantity demanded.'),
          mcq('g4ec-mkt-cp2', 'New technology makes it cheaper for farms to produce milk. What is the most likely effect in the milk market?', ['Supply increases, so the equilibrium price falls and quantity rises', 'Supply decreases, so the equilibrium price rises', 'Demand increases, so the price rises', 'Demand decreases, so the price falls'], 0, 'Lower production costs increase supply, shifting the supply curve right. This lowers the equilibrium price and raises the quantity traded.'),
          fill('g4ec-mkt-cp3', 'The cost of pollution that affects people who are not part of a transaction is called a negative [[1]].', [['externality']], 'A negative externality is a cost imposed on third parties, such as pollution from a factory.'),
          written('g4ec-mkt-cp4', 'Explain how a tax on a product that creates pollution can reduce market failure.', 2, [
            { text: 'The tax raises the firm’s costs, so supply falls and the price rises; less of the polluting product is produced and bought, so pollution falls.', accepted: ['cost', 'supply', 'price', 'expensive', 'less', 'quantity', 'demand', 'consume less', 'reduce production', 'produce less'] },
            { text: 'The tax makes the polluter pay for the cost it imposes on others, or the tax revenue can pay for reducing the damage (for example clean-up or healthcare).', accepted: ['polluter pays', 'pay for', 'revenue', 'clean', 'health', 'damage', 'external cost', 'subsidise', 'subsidy'] },
          ], 'The tax raises the cost of producing the polluting product, so firms supply less and the price rises. Fewer units are bought and produced, so less pollution is created. The tax also makes the polluter pay for the external cost it imposes on others, and the revenue can be spent on cleaning up the damage.', 'Explain the effect on costs, price and quantity, then say how it makes the polluter pay.', { hint: 'Think about what a tax does to costs and to how much people buy.' }),
          mcq('g4ec-mkt-cp5', 'Which of these is a demerit good?', ['Cigarettes', 'A school education', 'Street lighting', 'A bus service'], 0, 'A demerit good is a good whose consumption is considered harmful to the consumer or to others, such as tobacco or alcohol. Education is a merit good and street lighting is a public good.'),
        ],
      },
      booster: [
        mcq('g4ec-mkt-b1', 'If demand increases and supply stays the same, what happens to the equilibrium price and quantity?', ['Price rises and quantity rises', 'Price falls and quantity rises', 'Price rises and quantity falls', 'Price and quantity both stay the same'], 0, 'A rightward shift in demand at the old price creates a shortage, pushing the price up. Higher prices encourage firms to supply more, so the quantity traded rises too.'),
        mcq('g4ec-mkt-b2', 'What is a negative externality?', ['A cost of production or consumption that falls on people who are not involved in the transaction', 'A benefit enjoyed by people who are not involved in a transaction', 'A tax paid by a business to the government', 'A fall in the price of a substitute good'], 0, 'A negative externality is a cost imposed on third parties, such as pollution from a factory or noise from an airport.'),
        tf('g4ec-mkt-b3', 'Competition between firms can lead to lower prices and better quality for consumers.', true, 'When firms compete for customers, they often cut prices and improve quality to win business.'),
      ],
    },
    {
      id: 'ks4-econ-national',
      title: 'The national economy and global trade',
      strand: 'Macroeconomics',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The main aims of government policy, how GDP, inflation and unemployment are measured, fiscal and monetary policy, and how international trade, exchange rates and globalisation affect the UK economy.',
      objectives: [
        'Explain inflation, employment, GDP, fiscal and monetary policy.',
        'Explore globalisation and international trade.',
      ],
      skills: ['Interpreting macroeconomic indicators', 'Comparing fiscal and monetary policy', 'Explaining the effects of trade and exchange rates'],
      specRefs: { 'aqa-gcse-economics': '3.3 The national economy: government objectives, GDP, inflation, employment and policies; 3.4 The international economy: trade, exchange rates and globalisation' },
      lessons: [
        {
          id: 'g4ec-national',
          title: 'Measuring and managing the national economy',
          subtitle: 'GDP, inflation, jobs, policy and world trade',
          objective: 'Explain how GDP, inflation and unemployment are measured, how fiscal and monetary policy work, and how trade and globalisation affect an economy.',
          minutes: 12,
          tutorId: 'sterling',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'GDP', meaning: 'Gross Domestic Product: the total value of goods and services produced in an economy over a period of time.' },
            { term: 'Inflation', meaning: 'A sustained rise in the general price level over time.' },
            { term: 'Fiscal policy', meaning: 'The government’s use of taxation and government spending to influence the economy.' },
            { term: 'Monetary policy', meaning: 'The central bank’s use of interest rates and the money supply to influence the economy.' },
            { term: 'Globalisation', meaning: 'The growing integration of the world’s economies through trade, investment, technology and migration.' },
          ],
          flashcards: [
            fc('What does GDP measure?', 'The total value of goods and services produced in an economy over a period of time.'),
            fc('What are the two tools of fiscal policy?', 'Taxation and government spending.'),
            fc('What is the main tool of monetary policy in the UK?', 'The interest rate (the Bank of England’s Bank Rate), set by the Monetary Policy Committee.'),
          ],
          pages: [
            pg('g4ec-nat-p1', 'teach', 'The national economy: aims and measures', {
              tutorLine: 'I’m Sterling. A country’s economy is the sum of millions of choices. Governments watch a few key numbers to see how it is doing. Let’s learn what they measure.',
              blocks: [
                p('Governments have several **macroeconomic aims**: **economic growth** (a rising level of output), **low unemployment**, **stable prices** (low inflation), a balanced **balance of payments** (trade with other countries), and a fairer **distribution of income**. These aims can conflict: for example, very fast growth can cause inflation.'),
                p('**GDP (Gross Domestic Product)** is the total value of goods and services produced in an economy over a period of time, usually a year or a quarter. **Real GDP** is adjusted to remove the effect of price rises, so it shows whether output has really grown. **GDP per capita** is GDP divided by the population. **GDP growth** is used to measure economic growth: a **recession** is commonly defined as a fall in real GDP for at least two consecutive quarters.'),
                p('GDP has limits as a measure of living standards. It does not show how income is shared, unpaid work such as caring, environmental damage, or whether people feel secure. Economists also look at other data, such as health, education and leisure time.'),
                p('**Inflation** is a sustained rise in the general price level over time. In the UK it is usually measured by the **Consumer Prices Index (CPI)**. **Deflation** is a fall in the general price level. **Demand-pull inflation** happens when total demand exceeds what the economy can supply. **Cost-push inflation** happens when costs of production, such as energy or wages, rise. The Bank of England’s Monetary Policy Committee aims for inflation of **2%** (measured by CPIH) over the medium term.'),
                p('**Employment and unemployment**: unemployed people are those who are willing and able to work but cannot find a job. Types of unemployment include **frictional** (between jobs), **structural** (skills no longer match the jobs available), **seasonal** (for example in tourism in winter) and **cyclical** (caused by low demand in a recession).'),
                key('GDP measures output; inflation is a rise in the general price level; unemployment is the share of the labour force without work but wanting it.', 'Remember'),
              ],
            }),
            pg('g4ec-nat-p2', 'example', 'Policy in action and the international economy', {
              blocks: [
                table(['Policy', 'Who sets it', 'Main tools', 'Aim when the economy needs a boost'], [
                  ['Fiscal policy', 'The government (the Budget)', 'Taxation and government spending', 'Cut taxes or raise spending to increase demand'],
                  ['Monetary policy', 'The Bank of England', 'Interest rates and the money supply', 'Cut interest rates to make borrowing cheaper and encourage spending'],
                ]),
                eg('Monetary policy: raising interest rates to reduce inflation', [
                  'Inflation is above the 2% target, so the Bank of England raises the interest rate.',
                  'Borrowing becomes more expensive and savings earn more interest.',
                  'Households and firms borrow and spend less; some save more.',
                  'Lower demand reduces demand-pull pressure on prices. The risk is slower growth and fewer jobs.',
                ], 'Higher interest rates aim to slow spending and bring inflation down.'),
                eg('Fiscal policy: cutting taxes', [
                  'A government cuts income tax to support demand in a slowdown.',
                  'Households keep more take-home pay, so consumer spending tends to rise.',
                  'Firms see more demand and may increase output and hire more workers.',
                  'Risk: if demand rises faster than supply, inflation may increase, and the government may have to borrow more.',
                ], 'A tax cut aims to raise demand; it can also add to inflation and government borrowing.'),
                p('**Supply-side policies** aim to increase the economy’s productive capacity rather than just demand. Examples include improving education and training, spending on infrastructure, and cutting regulation. They work over a longer time.'),
                p('**International trade**: countries trade because no country can produce everything efficiently. **Specialisation** means focusing on the goods and services a country produces at the lowest opportunity cost. Countries import goods they cannot produce cheaply and export what they produce well. A **tariff** is a tax on imports; a **quota** is a limit on the quantity imported; a **subsidy** is a payment to domestic producers. The **current account** of the balance of payments records trade in goods and services: a deficit means imports are worth more than exports.'),
                p('**Exchange rates**: a **stronger pound** makes imports cheaper for UK buyers and UK exports more expensive for foreign buyers. A **weaker pound** makes imports more expensive and UK exports cheaper abroad.'),
                p('**Globalisation** is the growing integration of economies through trade, investment, technology and migration. It can bring lower prices, wider choice, new markets and the spread of technology. It can also cost jobs in industries that cannot compete, put pressure on some wages, increase transport emissions, and spread shocks quickly across the world.'),
              ],
            }),
            pg('g4ec-nat-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on measuring and managing the economy. Show your working for the GDP per capita question.',
              questions: [
                mcq('g4ec-nat-p1q', 'What does GDP measure?', ['The total value of goods and services produced in an economy over a period of time', 'The total amount of money held in banks', 'The rate at which the general price level rises', 'The number of people claiming unemployment benefit'], 0, 'GDP (Gross Domestic Product) is the total value of goods and services produced in an economy over a period, usually a year or a quarter.'),
                num('g4ec-nat-p2q', 'A country has a GDP of £500 million and a population of 25 million. What is its GDP per capita in pounds? Enter the number only.', 20, 'GDP per capita = £500,000,000 ÷ 25,000,000 = £20 per person.', { unit: '£', hint: 'Divide GDP by the population.' }),
                mcq('g4ec-nat-p3q', 'Which policy involves changing interest rates?', ['Monetary policy', 'Fiscal policy', 'Supply-side policy', 'Trade policy'], 0, 'Monetary policy is set by the central bank and uses interest rates and the money supply. Fiscal policy uses taxation and government spending.'),
                mcq('g4ec-nat-p4q', 'A government cuts income tax and increases spending on new roads. What is the most likely effect in the short run?', ['Demand in the economy rises, which may raise growth and inflation', 'Demand in the economy falls, which reduces inflation', 'The supply of money falls', 'Unemployment must rise immediately'], 0, 'Cutting tax raises households’ take-home pay and spending, and extra government spending adds demand directly. This expansionary fiscal policy can raise growth but also demand-pull inflation.'),
              ],
            }),
            pg('g4ec-nat-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ec-nat-q1', 'Inflation means a sustained rise in the general price level.', true, 'Inflation is a sustained rise in the general price level over time, measured in the UK by the Consumer Prices Index (CPI).'),
                mcq('g4ec-nat-q2', 'Which of these is an example of expansionary fiscal policy?', ['Cutting income tax', 'Raising interest rates', 'Raising income tax', 'Cutting government spending on schools'], 0, 'Cutting income tax leaves households with more money to spend, which aims to increase demand. Raising interest rates is monetary policy, while raising tax or cutting spending is contractionary.'),
                fill('g4ec-nat-q3', 'The Bank of England uses [[1]] policy when it changes the interest rate.', [['monetary']], 'Monetary policy is the central bank’s use of interest rates and the money supply.'),
              ],
              blocks: [key('GDP measures output, CPI measures inflation, and unemployment measures people wanting work without a job. Fiscal policy uses tax and spending. Monetary policy uses interest rates.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'The national economy and global trade checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('g4ec-nat-cp1', 'Unemployment caused by the decline of an industry and a mismatch between workers’ skills and the jobs available is called:', ['Structural unemployment', 'Frictional unemployment', 'Seasonal unemployment', 'Voluntary unemployment'], 0, 'Structural unemployment happens when the structure of the economy changes and workers’ skills no longer match the jobs available.'),
          mcq('g4ec-nat-cp2', 'A stronger pound is most likely to:', ['Make imports cheaper and exports more expensive for foreign buyers', 'Make imports more expensive and exports cheaper for foreign buyers', 'Reduce the rate of inflation immediately to zero', 'Reduce the size of the population'], 0, 'A stronger pound buys more foreign currency, so imports cost less in pounds, while UK exports cost more to foreign buyers.'),
          fill('g4ec-nat-cp3', 'The two main tools of fiscal policy are taxation and government [[1]].', [['spending', 'spend']], 'Fiscal policy is the government’s use of taxation and government spending.'),
          written('g4ec-nat-cp4', 'Explain one benefit and one drawback of globalisation for consumers in the UK.', 2, [
            { text: 'A benefit such as lower prices or wider choice, because cheaper imports and more competition give consumers more options.', accepted: ['lower prices', 'cheaper', 'wider choice', 'more choice', 'variety', 'more goods', 'competition', 'imports', 'new products'] },
            { text: 'A drawback such as job losses in UK industries that cannot compete, lower wages in some jobs, environmental costs from transport, or shortages caused by global shocks.', accepted: ['job', 'unemploy', 'environment', 'pollution', 'emissions', 'transport', 'shock', 'shortage', 'low wage', 'exploit', 'volatile'] },
          ], 'One benefit is wider choice and lower prices, because UK consumers can buy cheaper imports and competition encourages firms to offer better value. One drawback is that some UK industries cannot compete with cheaper imports, so workers in those industries may lose their jobs or face lower pay.', 'Give one benefit and one drawback, each with a short explanation.', { hint: 'Think about prices and choice, then about jobs and the environment.' }),
          mcq('g4ec-nat-cp5', 'Which of these is a supply-side policy?', ['Improving education and training to raise the skills of workers', 'Raising interest rates to reduce spending', 'Increasing income tax to reduce demand', 'Increasing unemployment benefit'], 0, 'Supply-side policies aim to increase the productive capacity of the economy, for example by improving education and training. Raising interest rates and taxes to reduce demand are demand-side policies.'),
        ],
      },
      booster: [
        tf('g4ec-nat-b1', 'In the UK, inflation is usually measured using the Consumer Prices Index (CPI).', true, 'The CPI tracks the prices of a basket of goods and services and is the main measure of inflation in the UK.'),
        mcq('g4ec-nat-b2', 'What is a tariff?', ['A tax on imported goods', 'A limit on the amount of a good that can be imported', 'A payment to exporters', 'A type of interest rate'], 0, 'A tariff is a tax on imports, which raises their price and can protect domestic producers. A limit on imports is a quota.'),
        mcq('g4ec-nat-b3', 'A recession is best described as:', ['A period when real GDP falls for at least two consecutive quarters', 'A period of rapid inflation', 'A rise in the exchange rate', 'A fall in the number of people employed in farming only'], 0, 'A recession is commonly defined as a fall in real GDP for at least two consecutive quarters (six months).'),
      ],
    },
  ],
});
