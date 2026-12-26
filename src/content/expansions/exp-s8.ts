import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Scotland Higher and Advanced Higher options (part 2):
 * Higher Business Management, Economics, Psychology and Sociology;
 * Advanced Higher Chemistry, Physics, English, Computing Science, History and Geography.
 */
export const expS8: TopicExpansion[] = [
  {
    courseId: 'scotland-higher-business',
    topic: {
      id: 'higher-bus-units',
      title: 'Understanding business and management of people and finance',
      strand: 'Business',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse business decisions using PESTEC, evaluate ways to manage people and finance, and calculate contribution and break-even output.',
      objectives: ['Analyse business decisions and evaluate management approaches.'],
      lessons: [
        {
          id: 'xl-higher-bus-units',
          title: 'Business decisions, people and finance',
          subtitle: 'PESTEC, managing people and finance, and break-even',
          objective: 'Analyse business decisions using PESTEC, evaluate approaches to managing people and finance, and calculate contribution and break-even output.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Contribution', meaning: 'The selling price minus the variable cost per unit.' },
            { term: 'Break-even output', meaning: 'The number of units a business must sell to cover all its costs.' },
            { term: 'PESTEC', meaning: 'A model for analysing external factors: Political, Economic, Social, Technological, Environmental and Competitive.' },
          ],
          flashcards: [
            fc('What is the formula for break-even output?', 'Fixed costs ÷ contribution per unit.'),
            fc('What does PESTEC stand for?', 'Political, Economic, Social, Technological, Environmental and Competitive.'),
          ],
          pages: [
            pg('higher-bus-units-1', 'teach', 'Business decisions, people and finance', {
              tutorLine: 'Hello, I am Penny. Let us look at how managers analyse decisions, manage people and keep track of money.',
              blocks: [
                p('Businesses combine **inputs** (land, labour, capital and enterprise) to add value and meet customers’ needs. Managers **plan, organise, lead and control** so that the business meets its aims.'),
                ul(['**External factors (PESTEC):** Political, Economic, Social, Technological, Environmental and Competitive forces shape decisions.', '**Managing people:** managers use financial rewards (pay, bonus, commission) and non-financial rewards (teamworking, job rotation, training) to motivate staff.', '**Managing finance:** managers choose between internal sources (retained profits, sale of assets) and external sources (bank loan, overdraft, share issue, grant, trade credit).']),
                table(['Financial statement', 'What it shows'], [['Income statement', 'Sales revenue, costs and profit over a period'], ['Statement of financial position', 'Assets, liabilities and equity at a point in time'], ['Cash flow statement', 'Money coming in and out over a period']]),
                key('Break-even output = fixed costs ÷ contribution per unit. Contribution per unit = selling price − variable cost per unit.', 'Remember'),
                tip('A business can make a profit and still run out of cash. Profit is revenue minus costs; cash is the money available to pay bills on time.', 'Common mistake'),
              ],
            }),
            pg('higher-bus-units-2', 'example', 'Working it out', {
              blocks: [
                eg('Find the break-even output', ['Fixed costs are £6,000. The selling price is £20 and the variable cost is £8 per unit.', 'Contribution per unit = £20 − £8 = £12.', 'Break-even output = £6,000 ÷ £12 = 500 units.', 'At 500 units the business covers all its costs and makes neither a profit nor a loss.'], '500 units'),
                eg('Choose a source of finance for a new oven', ['A bakery needs a new oven costing £40,000 that it will use for ten years.', 'This is a long-term need, so short-term finance such as an overdraft does not match it.', 'A long-term bank loan spreads the repayment over several years while the oven earns revenue.', 'Even so, the bakery must compare the interest cost with the expected extra profit before deciding.'], 'A long-term bank loan'),
                tip('In an evaluation, give reasons and a judgement: “A bank loan suits this need because…” is stronger than just naming a source.', 'Exam tip'),
              ],
            }),
            pg('higher-bus-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-bus-units-p1', 'What is contribution per unit?', ['Selling price + variable cost per unit', 'Selling price − variable cost per unit', 'Fixed costs ÷ output', 'Selling price × number of units sold'], 1, 'Contribution per unit is the selling price minus the variable cost per unit. It shows how much each sale adds towards covering fixed costs.'),
                tf('xq-higher-bus-units-p2', 'A profitable business can still run out of cash if its customers pay late.', true, 'Profit is not the same as cash. If customers pay late, cash inflows arrive late and the business may be unable to pay its bills on time.'),
                fill('xq-higher-bus-units-p3', 'Managers use PESTEC to analyse [[1]] factors that affect business decisions.', [['external']], 'PESTEC is a model for analysing external factors: Political, Economic, Social, Technological, Environmental and Competitive.'),
              ],
            }),
            pg('higher-bus-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-bus-units-q1', 'A business has a temporary cash shortage that will last two months. Which source of finance is most suitable?', ['Bank overdraft', 'Share issue', 'Sale of a factory', 'Ten-year bank loan'], 0, 'An overdraft is short-term finance for temporary cash shortages, so it matches a two-month need.'),
                match('xq-higher-bus-units-q2', 'Match each financial statement to what it shows.', ['Income statement', 'Statement of financial position', 'Cash flow statement'], ['Money coming in and going out over a period', 'Assets, liabilities and equity at a point in time', 'Profit made over a period'], [2, 1, 0], 'The income statement shows profit over a period, the statement of financial position shows assets, liabilities and equity at a point in time, and the cash flow statement shows money coming in and out.'),
                multi('xq-higher-bus-units-q3', 'Which two are non-financial methods of motivating staff?', ['Teamworking', 'Commission', 'Job rotation', 'Overtime pay'], [0, 2], 'Teamworking and job rotation motivate staff without direct payment. Commission and overtime pay are financial rewards.'),
              ],
              blocks: [key('Managers analyse PESTEC factors, choose finance to match needs, and use break-even to judge how much must be sold to cover costs.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Understanding business and management of people and finance',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-bus-units-c1', 'In the PESTEC model, which factor includes changes in interest rates and inflation?', ['Political', 'Economic', 'Social', 'Environmental'], 1, 'Interest rates and inflation are economic factors, so they belong under Economic in PESTEC.'),
          tf('xq-higher-bus-units-c2', 'A bank loan is an internal source of finance.', false, 'A bank loan comes from outside the business, so it is an external source of finance. Internal sources include retained profits and the sale of assets.'),
          order('xq-higher-bus-units-c3', 'Put the stages of recruitment and selection in order.', ['Interview and selection', 'Identify the vacancy and write a job description', 'Advertise the vacancy', 'Induction and training'], [1, 2, 0, 3], 'First identify the vacancy and describe the job, then advertise it, then interview and select, and finally induct and train the new employee.'),
          fill('xq-higher-bus-units-c4', 'Break-even output is fixed costs divided by [[1]] per unit.', [['contribution']], 'Break-even output equals fixed costs divided by contribution per unit.'),
        ],
      },
      booster: [
        mcq('xq-higher-bus-units-b1', 'What does adding value mean?', ['Reducing quality to cut costs', 'Increasing what customers will pay for a product above the cost of its inputs', 'Removing all fixed costs', 'Selling below cost price'], 1, 'Adding value means making a product worth more to customers than the cost of the inputs used to make it.'),
        fill('xq-higher-bus-units-b2', 'An overdraft, a loan and trade credit are all [[1]] sources of finance.', [['external']], 'All three come from outside the business, so they are external sources of finance.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-economics',
    topic: {
      id: 'higher-econ-units',
      title: 'Markets, the economy and government policy',
      strand: 'Economics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use demand and supply models to explain market equilibrium, compare government policies and evaluate market failure.',
      objectives: ['Apply economic models and evaluate government policies.'],
      lessons: [
        {
          id: 'xl-higher-econ-units',
          title: 'Markets, policy and market failure',
          subtitle: 'Demand, supply, government policy and evaluation',
          objective: 'Use demand and supply to explain changes in equilibrium, compare fiscal, monetary and supply-side policy, and evaluate government responses to market failure.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Equilibrium price', meaning: 'The price at which quantity demanded equals quantity supplied.' },
            { term: 'Inflation', meaning: 'A sustained rise in the general price level.' },
            { term: 'Market failure', meaning: 'When the free market gives an outcome that is not efficient, such as pollution from a factory.' },
          ],
          flashcards: [
            fc('What causes a movement along a demand curve?', 'A change in the price of the good itself.'),
            fc('What are the main government economic aims?', 'Economic growth, low inflation, low unemployment and a satisfactory balance of payments.'),
          ],
          pages: [
            pg('higher-econ-units-1', 'teach', 'Markets, policy and market failure', {
              tutorLine: 'I am Sterling. Let us see how prices guide markets and how governments try to steer the economy.',
              blocks: [
                p('Markets allocate resources through the **price mechanism**. As the price rises, quantity demanded falls and quantity supplied rises. **Equilibrium** is where demand equals supply; at any other price there is a shortage or a surplus.'),
                p('A change in price causes a **movement along** a demand or supply curve. Other factors **shift** the curve: incomes, tastes and the price of substitutes or complements shift demand; costs, technology, taxes and subsidies shift supply.'),
                ul(['Government aims: economic growth, low inflation, low unemployment and a satisfactory balance of payments.', 'Fiscal policy uses government spending and taxation.', 'Monetary policy uses interest rates and the money supply, usually through the central bank.', 'Supply-side policy aims to raise productive capacity through education, training, infrastructure and less regulation.']),
                table(['Market failure', 'Example', 'Government response'], [['Externalities', 'Pollution from a factory', 'Taxes, regulation or permits'], ['Public goods', 'Street lighting', 'Government provision funded by tax'], ['Monopoly power', 'One firm dominating a market', 'Competition policy and regulation']]),
                key('A rise in demand raises equilibrium price and quantity. A rise in supply lowers equilibrium price and raises quantity.', 'Remember'),
                tip('A common mistake is saying a price rise shifts the demand curve. A price change only moves you along the existing curve.', 'Common mistake'),
              ],
            }),
            pg('higher-econ-units-2', 'example', 'Working it out', {
              blocks: [
                eg('Analyse a rise in demand for electric cars', ['A government grant lowers the cost of buying an electric car, so demand increases.', 'The demand curve shifts to the right.', 'At the old price there is a shortage, so the price rises.', 'The higher price encourages firms to supply more, reaching a new equilibrium with higher price and quantity.'], 'Price rises and quantity rises'),
                eg('Evaluate raising income tax to reduce inflation', ['Higher income tax reduces households’ disposable income.', 'Consumers spend less, so demand falls and price pressure eases.', 'However, the effect depends on how much people cut spending when income falls, and some may borrow instead.', 'The policy may also slow growth, so the overall effect is uncertain.'], 'Likely to reduce demand-pull inflation, but the size of the effect is uncertain'),
                tip('For evaluation, ask: how large is the effect? How long does it take? What else is happening at the same time?', 'Evaluation tip'),
              ],
            }),
            pg('higher-econ-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-econ-units-p1', 'Inflation is best defined as:', ['A one-off rise in the price of one good', 'A sustained rise in the general price level', 'A fall in total output', 'A rise in the exchange rate'], 1, 'Inflation is a sustained rise in the general price level over time. It reduces the purchasing power of money.'),
                tf('xq-higher-econ-units-p2', 'A fall in the price of a good shifts its demand curve to the left.', false, 'A change in the good’s own price causes a movement along the demand curve, not a shift. A shift needs a change in another factor, such as income or tastes.'),
                fill('xq-higher-econ-units-p3', 'Fiscal policy uses government spending and [[1]].', [['taxation', 'taxes', 'tax']], 'Fiscal policy is the use of government spending and taxation to influence the economy.'),
              ],
            }),
            pg('higher-econ-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-econ-units-q1', 'Which of these is an example of fiscal policy?', ['Cutting interest rates', 'Increasing government spending on hospitals', 'Selling government bonds to reduce the money supply', 'Reducing the exchange rate'], 1, 'Fiscal policy uses government spending and taxation. Increasing spending on hospitals is a fiscal measure.'),
                match('xq-higher-econ-units-q2', 'Match each change to its effect on the market.', ['Rise in consumer incomes', 'Rise in production costs', 'New technology lowers costs'], ['Supply increases, lowering price and raising quantity', 'Demand increases, raising price and quantity', 'Supply decreases, raising price and lowering quantity'], [1, 2, 0], 'Higher incomes raise demand, higher costs reduce supply, and cheaper technology increases supply.'),
                multi('xq-higher-econ-units-q3', 'Which two are examples of market failure?', ['Externalities such as pollution', 'A competitive market with many buyers and sellers', 'Public goods that the free market would not provide', 'Firms earning normal profit'], [0, 2], 'Pollution is a negative externality and public goods are underprovided by the free market. Both are market failures; competition and normal profit are normal market outcomes.'),
              ],
              blocks: [key('Movements along curves come from price changes; shifts come from other factors. Evaluate policies by size, timing and side effects.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Markets, the economy and government policy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-econ-units-c1', 'When supply increases while demand stays the same, what happens to equilibrium price and quantity?', ['Price rises, quantity falls', 'Price falls, quantity rises', 'Price and quantity both rise', 'Price and quantity both fall'], 1, 'A rightward shift of supply moves the equilibrium down the demand curve: price falls and quantity rises.'),
          tf('xq-higher-econ-units-c2', 'Market equilibrium occurs where quantity demanded equals quantity supplied.', true, 'At equilibrium there is no shortage and no surplus, so the price has no reason to change.'),
          fill('xq-higher-econ-units-c3', 'A sustained fall in the general price level is called [[1]].', [['deflation']], 'Deflation is a sustained fall in the general price level, the opposite of inflation.'),
          order('xq-higher-econ-units-c4', 'Put the stages of the market response to a rise in demand in order.', ['Demand shifts to the right', 'At the old price there is a shortage, so price rises', 'Higher prices signal firms to supply more', 'A new equilibrium forms at a higher price and quantity'], [0, 1, 2, 3], 'First demand shifts, then a shortage pushes the price up, higher prices encourage firms to supply more, and finally a new higher-price, higher-quantity equilibrium is reached.'),
        ],
      },
      booster: [
        mcq('xq-higher-econ-units-b1', 'What does GDP measure?', ['The total value of goods and services produced in an economy over a period', 'The total money held in banks', 'The total value of imports', 'The rate of inflation'], 0, 'Gross domestic product (GDP) is the total value of goods and services produced in an economy over a period.'),
        tf('xq-higher-econ-units-b2', 'Lower interest rates usually encourage borrowing and spending.', true, 'Lower interest rates reduce the cost of borrowing and the return on saving, so borrowing and spending usually rise.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-psychology',
    topic: {
      id: 'higher-psych-units',
      title: 'Individual behaviour, social behaviour and research',
      strand: 'Psychology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain individual and social behaviour, evaluate research methods and ethics, and assess the strengths of psychological evidence.',
      objectives: ['Explain psychological topics and evaluate research methods and studies.'],
      lessons: [
        {
          id: 'xl-higher-psych-units',
          title: 'Behaviour, social influence and research',
          subtitle: 'Explaining individual and social behaviour with evidence',
          objective: 'Explain individual and social behaviour, evaluate research methods and ethics, and use evidence to judge psychological claims.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Conformity', meaning: 'Changing your behaviour or beliefs to match those of a group.' },
            { term: 'Independent variable', meaning: 'The variable the researcher deliberately changes in an experiment.' },
            { term: 'Ethics', meaning: 'Rules that protect the rights, dignity and safety of research participants.' },
          ],
          flashcards: [
            fc('What is the difference between conformity and obedience?', 'Conformity is matching the group; obedience is following an order from an authority figure.'),
            fc('Name two ethical requirements in psychology research.', 'Informed consent and protection from harm (also the right to withdraw, confidentiality and debriefing).'),
          ],
          pages: [
            pg('higher-psych-units-1', 'teach', 'Behaviour, social influence and research', {
              tutorLine: 'Hello, I am Echo. Psychology explains behaviour with evidence, so let us see how studies work and how to judge them.',
              blocks: [
                p('Psychology studies behaviour and mental processes using scientific methods. **Individual behaviour** includes memory, learning, motivation and personality. **Social behaviour** includes conformity, obedience, prejudice and group processes.'),
                p('**Conformity** is changing behaviour to match a group. It is stronger when the group is large, unanimous and seen as important. **Obedience** is following an order from an authority figure. In Stanley Milgram’s obedience studies, many participants continued when an experimenter told them to, even though they wanted to stop. In Solomon Asch’s line studies, many participants gave the wrong answer on at least one trial when the other group members gave the wrong answer too.'),
                table(['Research method', 'Strength', 'Limitation'], [['Controlled experiment', 'Can test cause and effect', 'May be artificial, with low ecological validity'], ['Naturalistic observation', 'Realistic behaviour', 'Hard to control extraneous variables'], ['Survey or questionnaire', 'Quick and collects lots of data', 'Answers may be biased or untrue'], ['Case study', 'Rich detail about one person or group', 'Hard to generalise to others']]),
                ul(['**Variables:** the independent variable is changed, the dependent variable is measured, and extraneous variables must be controlled.', '**Samples:** a representative sample reflects the wider population, and random sampling gives everyone an equal chance of selection.', '**Ethics:** informed consent, the right to withdraw, confidentiality, protection from harm and a full debrief.']),
                key('Correlation does not prove causation. Peer review and replication help to check whether findings can be trusted.', 'Remember'),
                tip('A common mistake is describing what a study found without evaluating it. Higher-level answers give strengths and limitations and reach a judgement.', 'Common mistake'),
              ],
            }),
            pg('higher-psych-units-2', 'example', 'Working it out', {
              blocks: [
                eg('Explain why people conformed in a group pressure study', ['The other group members all gave the same wrong answer, so the group was unanimous.', 'Participants did not want to look different or be left out, so they matched the group.', 'Uncertainty about the task made them trust the group more.', 'Evaluation: this explains group pressure, but it does not show that everyone conforms in every situation.'], 'Unanimity and the desire to fit in increase conformity'),
                eg('Design a simple experiment on music and memory', ['Aim: to test whether background music affects memory recall.', 'Independent variable: music playing or silence. Dependent variable: number of words recalled from a list.', 'Controlled variables: same word list, same time of day and same time to study.', 'Evaluation: the experiment tests cause and effect, but recalling word lists in silence is not like real life.'], 'A controlled experiment comparing words recalled with and without music'),
                tip('Use the stem “The study is strong because… however, it is limited because…” to build an evaluation.', 'Evaluation tip'),
              ],
            }),
            pg('higher-psych-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-psych-units-p1', 'In an experiment, the variable that the researcher deliberately changes is called the:', ['Dependent variable', 'Extraneous variable', 'Independent variable', 'Confounding variable'], 2, 'The researcher deliberately changes the independent variable and measures its effect on the dependent variable.'),
                tf('xq-higher-psych-units-p2', 'A positive correlation between two variables proves that one causes the other.', false, 'Correlation shows a relationship, not cause and effect. A third factor might explain both, or the link might be a coincidence.'),
                fill('xq-higher-psych-units-p3', 'After a study that used some deception, participants must take part in a [[1]] session.', [['debrief', 'debriefing']], 'A debrief explains the true purpose of the study and makes sure participants leave unharmed and informed.'),
              ],
            }),
            pg('higher-psych-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-psych-units-q1', 'Which research design gives the strongest evidence for cause and effect?', ['Case study', 'Controlled experiment', 'Naturalistic observation', 'Survey'], 1, 'A controlled experiment manipulates one variable while controlling others, so it can show cause and effect better than the other methods.'),
                match('xq-higher-psych-units-q2', 'Match each term to its meaning.', ['Conformity', 'Obedience', 'Prejudice'], ['Following an order from an authority figure', 'A fixed, unfair view of a group', 'Changing behaviour to match a group'], [2, 0, 1], 'Conformity is matching the group, obedience is following an order, and prejudice is a fixed, unfair view of a group.'),
                multi('xq-higher-psych-units-q3', 'Which two are ethical requirements in psychology research?', ['Informed consent', 'Keeping the true aim hidden from participants after the study', 'Protection from harm', 'Ignoring participants who want to stop'], [0, 2], 'Informed consent and protection from harm protect participants. Participants must be debriefed afterwards and allowed to withdraw at any time.'),
              ],
              blocks: [key('Explain behaviour with evidence, and evaluate every method and study by its strengths and limitations.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Individual behaviour, social behaviour and research',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-psych-units-c1', 'What is a limitation of naturalistic observation?', ['It has very low realism', 'The researcher cannot easily control extraneous variables', 'It cannot study behaviour', 'It always relies on questionnaires'], 1, 'Natural observation is realistic, but the researcher cannot easily control outside factors that might affect behaviour.'),
          tf('xq-higher-psych-units-c2', 'A representative sample should reflect the characteristics of the wider population.', true, 'A representative sample matches the wider population, for example in age, gender and background, so findings can be generalised more safely.'),
          fill('xq-higher-psych-units-c3', 'A testable statement predicting the outcome of a study is called a [[1]].', [['hypothesis']], 'A hypothesis is a clear, testable prediction about the relationship between variables.'),
          order('xq-higher-psych-units-c4', 'Put the stages of a study in a sensible order.', ['Collect the data', 'Analyse the data and draw conclusions', 'State the aim and hypothesis', 'Choose the method and design the study'], [2, 3, 0, 1], 'First state the aim and hypothesis, then design the method, then collect data, and finally analyse the data and draw conclusions.'),
        ],
      },
      booster: [
        mcq('xq-higher-psych-units-b1', 'Which sampling method gives every member of the population an equal chance of being selected?', ['Opportunity sampling', 'Random sampling', 'Volunteer sampling', 'Purposive sampling'], 1, 'Random sampling gives everyone in the population an equal chance of selection, which helps make the sample representative.'),
        fill('xq-higher-psych-units-b2', 'The variable that is measured in an experiment is called the [[1]] variable.', [['dependent']], 'The dependent variable is measured to see how it changes when the independent variable is altered.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-sociology',
    topic: {
      id: 'higher-soc-units',
      title: 'Human society, culture and research',
      strand: 'Sociology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare sociological perspectives, explain culture and socialisation, and evaluate sociological research methods.',
      objectives: ['Explain sociological theories of society and culture and evaluate research.'],
      lessons: [
        {
          id: 'xl-higher-soc-units',
          title: 'Society, culture and sociological research',
          subtitle: 'Perspectives, culture, socialisation and methods',
          objective: 'Explain functionalism, conflict theory and symbolic interactionism, explain how culture is learned, and evaluate sociological research methods.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Culture', meaning: 'The shared norms, values, beliefs, language and way of life of a society or group.' },
            { term: 'Socialisation', meaning: 'The process of learning the norms and values of society, mainly in childhood and through daily life.' },
            { term: 'Positivism', meaning: 'An approach that favours numerical data to find patterns and laws in society.' },
          ],
          flashcards: [
            fc('What is the difference between a norm and a value?', 'A value is a shared belief about what is important, such as honesty. A norm is a shared rule for behaviour, such as queueing in order.'),
            fc('Name the three main sociological perspectives.', 'Functionalism, conflict theory and symbolic interactionism.'),
          ],
          pages: [
            pg('higher-soc-units-1', 'teach', 'Society, culture and sociological research', {
              tutorLine: 'I am Socrates. Sociology asks how society shapes our lives, and how we can study it with evidence.',
              blocks: [
                p('Sociology studies how society shapes individual lives and how people shape society. **Culture** includes shared norms, values, beliefs, language and material goods. Norms are rules for behaviour; values are beliefs about what matters.'),
                table(['Perspective', 'Main idea', 'Typical criticism'], [['Functionalism', 'Society is based on shared norms and values; institutions perform functions that keep society stable', 'It often overlooks conflict and inequality'], ['Conflict theory', 'Society is shaped by power struggles between groups over resources', 'It can underestimate shared values and stability'], ['Symbolic interactionism', 'People create meaning and identity through everyday interaction', 'Small-scale studies can be hard to generalise']]),
                ul(['**Primary socialisation:** the family teaches a child the culture of society.', '**Secondary socialisation:** peers, schools, the media, religion and workplaces teach norms and values.', '**Research methods:** surveys, interviews, observation, experiments and official statistics.', '**Positivism** uses quantitative data to find social patterns; **interpretivism** uses qualitative data to understand the meaning people give to their actions.']),
                key('A strong answer links a study or example to a perspective or concept, such as class, gender, socialisation or power.', 'Remember'),
                tip('A common mistake is describing a study without linking it to sociological theory or concept.', 'Common mistake'),
              ],
            }),
            pg('higher-soc-units-2', 'example', 'Working it out', {
              blocks: [
                eg('Use functionalism to explain the role of education', ['Functionalists see schools as teaching shared values and the skills needed for work.', 'Education also sorts people into roles in the economy, according to functionalists.', 'Evaluation: this explains order, but it can ignore how pupils from poorer homes do worse because of their resources.'], 'Functionalism shows how schools build shared values and skills for work'),
                eg('Use conflict theory to explain health inequalities', ['Conflict theory points to unequal resources: wealthier groups have money, knowledge and power.', 'These resources help them stay healthy and get better care.', 'Evaluation: not all differences in health come from class alone; age, gender and lifestyle also matter.'], 'Conflict theory links health inequalities to unequal resources and power'),
                tip('Structure an evaluation with a positive point, a limitation and a clear judgement.', 'Evaluation tip'),
              ],
            }),
            pg('higher-soc-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-higher-soc-units-p1', 'Which perspective sees society as held together by shared norms and values, with institutions performing important functions?', ['Functionalism', 'Conflict theory', 'Symbolic interactionism', 'Feminist theory'], 0, 'Functionalism treats society like a body whose institutions each perform a function that helps keep it stable.'),
                tf('xq-higher-soc-units-p2', 'Symbolic interactionism focuses on how people create meaning through everyday social interaction.', true, 'Symbolic interactionism studies small-scale interaction and how people build shared meanings and identities.'),
                fill('xq-higher-soc-units-p3', 'Learning the culture of society from family in early childhood is called [[1]] socialisation.', [['primary']], 'Primary socialisation takes place in early childhood, mainly within the family.'),
              ],
            }),
            pg('higher-soc-units-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-soc-units-q1', 'Which research method collects mainly numerical data that can show patterns in society?', ['Unstructured interviews', 'Surveys with closed questions', 'Participant observation', 'Diaries'], 1, 'Closed questions produce numbers that can be analysed for patterns. Unstructured interviews, observation and diaries give qualitative data.'),
                match('xq-higher-soc-units-q2', 'Match each perspective to its main idea.', ['Functionalism', 'Conflict theory', 'Symbolic interactionism'], ['Day-to-day interaction creates shared meanings and identities', 'Society is based on shared norms and institutions that keep it stable', 'Society is shaped by power struggles between groups'], [1, 2, 0], 'Functionalism stresses shared norms and stable institutions, conflict theory stresses power struggles, and symbolic interactionism stresses everyday interaction.'),
                multi('xq-higher-soc-units-q3', 'Which two are agents of secondary socialisation?', ['Family', 'Peers', 'The media', 'Primary caregivers'], [1, 2], 'Peers and the media are agents of secondary socialisation. Family and primary caregivers are agents of primary socialisation.'),
              ],
              blocks: [key('Culture is learned through socialisation. Perspectives ask different questions about order, power and meaning.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Human society, culture and research',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-higher-soc-units-c1', 'Which of these is a value rather than a norm?', ['Holding a door open for someone', 'Honesty', 'Queueing in order', 'Saying please'], 1, 'Honesty is a shared belief about what is important. The others are norms: shared rules for how to behave.'),
          tf('xq-higher-soc-units-c2', 'Interpretivists prefer qualitative data to understand the meanings people give to their actions.', true, 'Interpretivism seeks meaning and understanding, so it favours detailed qualitative data such as interviews and observation.'),
          fill('xq-higher-soc-units-c3', 'The study of society and social behaviour is called [[1]].', [['sociology']], 'Sociology is the study of society, social behaviour and the structures that shape people’s lives.'),
          order('xq-higher-soc-units-c4', 'Put the research process in order.', ['Choose the research method', 'Identify a sociological question', 'Analyse and interpret the data', 'Review the literature and set aims'], [1, 3, 0, 2], 'First identify a sociological question, then review the literature and set aims, then choose the method, and finally analyse and interpret the data.'),
        ],
      },
      booster: [
        mcq('xq-higher-soc-units-b1', 'Which term means a shared belief about what is important or desirable?', ['Norm', 'Role', 'Value', 'Status'], 2, 'A value is a shared belief about what is important or desirable, such as honesty or fairness.'),
        tf('xq-higher-soc-units-b2', 'Official statistics are data collected by government bodies.', true, 'Official statistics are collected by government departments and agencies, for example the census.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-chemistry',
    topic: {
      id: 'ah-chem-units',
      title: 'Inorganic, physical and organic chemistry; research investigation',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain bonding and intermolecular forces, use thermodynamics to judge reactions, describe organic mechanisms and analytical techniques, and plan a research investigation.',
      objectives: ['Explain advanced bonding, thermodynamics, synthesis and analysis.'],
      lessons: [
        {
          id: 'xl-ah-chem-units',
          title: 'Bonding, thermodynamics, organic synthesis and analysis',
          subtitle: 'Polarity, free energy, reaction mechanisms and analytical techniques',
          objective: 'Explain polarity and intermolecular forces, use ΔG = ΔH − TΔS to judge feasibility, describe organic mechanisms, and explain how laboratory techniques analyse substances.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Electronegativity', meaning: 'The tendency of an atom to attract a shared pair of electrons in a covalent bond.' },
            { term: 'Enthalpy change (ΔH)', meaning: 'The heat energy change of a reaction at constant pressure. A negative value means the reaction is exothermic.' },
            { term: 'Chromatography', meaning: 'An analytical technique that separates substances by how far they travel through a stationary phase.' },
          ],
          flashcards: [
            fc('What does a negative ΔH mean?', 'The reaction is exothermic: it releases energy to the surroundings.'),
            fc('What does the rate-determining step mean?', 'The slowest step in a reaction mechanism, which controls the overall rate.'),
          ],
          pages: [
            pg('ah-chem-units-1', 'teach', 'Bonding, energy and analysis', {
              tutorLine: 'I am Newton. At Advanced Higher we link bonding to properties, use thermodynamics to judge reactions, and analyse substances with laboratory techniques.',
              blocks: [
                p('A covalent bond is **polar** when the atoms have different electronegativities, so the shared electrons are pulled towards the more electronegative atom. Polar molecules attract each other by **permanent dipole–dipole forces**. **Hydrogen bonds** are stronger dipole–dipole attractions between a hydrogen atom bonded to N, O or F and a lone pair on a neighbouring N, O or F atom.'),
                p('**Thermodynamics** explains whether a reaction is feasible. The standard free energy change is **ΔG = ΔH − TΔS**, where T is the temperature in kelvin. A reaction is feasible when ΔG is negative. This happens when ΔH is negative (exothermic) and ΔS is positive (entropy increases), or when T is high enough for the TΔS term to outweigh a positive ΔH. Entropy increases when a solid becomes a liquid or gas, or when the number of gas molecules increases.'),
                ul(['**Organic mechanisms:** haloalkanes undergo nucleophilic substitution with OH⁻ in aqueous alkali. Alkenes undergo electrophilic addition because the C=C double bond is electron-rich.', '**Isomerism:** structural isomers have different atom connections; geometric isomers arise when rotation is restricted by a C=C double bond.', '**Synthesis:** condensation polymerisation of a diol with a dicarboxylic acid makes a polyester; of a diamine with a dicarboxylic acid makes a polyamide.']),
                table(['Technique', 'What it tells you'], [
                  ['Titration', 'The concentration of an acid or alkali, using a standard solution'],
                  ['Chromatography', 'The Rf value, which helps to identify substances in a mixture'],
                  ['Mass spectrometry', 'The molecular mass from the molecular ion, and the fragmentation pattern'],
                  ['Infrared (IR) spectroscopy', 'Which functional groups are present, from absorption at characteristic wavenumbers'],
                  ['Proton NMR', 'The number of hydrogen environments, from the number of signals and their chemical shifts'],
                ]),
                key('A research investigation starts with a clear aim, uses a valid method with controlled variables, and is evaluated for accuracy and sources of error.', 'Remember'),
              ],
            }),
            pg('ah-chem-units-2', 'example', 'Working it out', {
              blocks: [
                eg('Use ΔG = ΔH − TΔS to judge whether a reaction is feasible at 298 K when ΔH = +50 kJ/mol and ΔS = +200 J/K/mol.', ['Convert entropy to kJ: ΔS = 200 J/K/mol = 0.200 kJ/K/mol.', 'TΔS = 298 × 0.200 = 59.6 kJ/mol.', 'ΔG = ΔH − TΔS = 50 − 59.6 = −9.6 kJ/mol.', 'ΔG is negative, so the reaction is feasible at 298 K.'], 'ΔG = −9.6 kJ/mol, so the reaction is feasible.'),
                eg('Predict the mechanism when bromoethane reacts with aqueous sodium hydroxide.', ['Identify the reactant: bromoethane is a haloalkane with a polar C–Br bond.', 'Identify the reagent: OH⁻ in aqueous alkali is a nucleophile, an electron-pair donor.', 'OH⁻ attacks the slightly positive carbon atom and the C–Br bond breaks.', 'Br⁻ leaves as the leaving group, and ethanol is formed.'], 'Nucleophilic substitution: OH⁻ replaces Br to form ethanol and bromide ions.'),
                tip('Always check the units of ΔH and ΔS before you calculate. ΔH is often in kJ/mol and ΔS in J/K/mol.', 'Calculation tip'),
              ],
            }),
            pg('ah-chem-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about bonding, energy and organic chemistry.',
              questions: [
                mcq('xq-ah-chem-units-p1', 'What is the strongest type of intermolecular force between water molecules?', ['London dispersion forces', 'Permanent dipole–dipole forces', 'Hydrogen bonds', 'Ionic bonds'], 2, 'Water has O–H bonds and lone pairs on oxygen, so hydrogen bonds form between its molecules.'),
                tf('xq-ah-chem-units-p2', 'A reaction with negative ΔH and positive ΔS is feasible at all temperatures.', true, 'With negative ΔH and positive ΔS, ΔG = ΔH − TΔS is negative at every temperature.'),
                fill('xq-ah-chem-units-p3', 'A haloalkane reacts with OH⁻ by nucleophilic [[1]].', [['substitution']], 'The nucleophile OH⁻ replaces the halogen in a nucleophilic substitution reaction.'),
              ],
            }),
            pg('ah-chem-units-4', 'quiz', 'Show what you know', {
              blocks: [key('Use electronegativity and intermolecular forces to explain properties, ΔG to judge feasibility, mechanisms for organic reactions and analytical techniques for identification.', 'Recap')],
              questions: [
                mcq('xq-ah-chem-units-q1', 'Which technique identifies functional groups using absorption at characteristic wavenumbers?', ['Mass spectrometry', 'Infrared spectroscopy', 'Titration', 'Chromatography'], 1, 'Infrared spectroscopy shows absorptions at wavenumbers that are characteristic of particular bonds and functional groups.'),
                match('xq-ah-chem-units-q2', 'Match each technique with what it measures.', ['Titration', 'Chromatography', 'Mass spectrometry'], ['Rf value', 'molecular ion mass', 'volume to reach the end point'], [2, 0, 1], 'Titration measures the volume of a standard solution to reach the end point, chromatography separates substances and gives Rf values, and mass spectrometry gives the mass of the molecular ion.'),
                tf('xq-ah-chem-units-q3', 'A catalyst increases the rate of a reaction by providing an alternative pathway with a lower activation energy.', true, 'Catalysts speed up reactions by lowering the activation energy of the pathway; they do not change the enthalpy of the reaction.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Inorganic, physical and organic chemistry; research investigation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ah-chem-units-c1', 'What does the condition ΔG < 0 tell you about a reaction?', ['It is feasible', 'It is impossible at all temperatures', 'It is at equilibrium', 'It is exothermic only'], 0, 'A negative free energy change means the reaction is feasible (thermodynamically possible).'),
          multi('xq-ah-chem-units-c2', 'Which two changes increase the entropy of a system?', ['A gas condensing to a liquid', 'A solid melting to a liquid', 'More gas molecules being produced', 'A gas being compressed into a smaller volume'], [1, 2], 'Melting increases disorder from solid to liquid, and producing more gas molecules increases the number of arrangements.'),
          fill('xq-ah-chem-units-c3', 'The bond in HCl is polar because chlorine has a higher [[1]] than hydrogen.', [['electronegativity']], 'Chlorine attracts the shared pair of electrons more strongly, so the bond is polar.'),
          order('xq-ah-chem-units-c4', 'Put the steps of a titration in the correct order.', ['Record the volume of acid added', 'Rinse and fill the burette with the standard solution', 'Add an indicator to the conical flask', 'Add acid until the indicator changes colour'], [1, 2, 3, 0], 'Fill the burette, add indicator to the flask, then add acid until the end point and read the volume.'),
        ],
      },
      booster: [
        tf('xq-ah-chem-units-b1', 'A hydrogen bond can form between a hydrogen atom bonded to oxygen and a lone pair on another oxygen atom.', true, 'Hydrogen bonds form between H bonded to N, O or F and a lone pair on a neighbouring N, O or F atom.'),
        mcq('xq-ah-chem-units-b2', 'Which polymer forms when a diol reacts with a dicarboxylic acid?', ['Polyamide', 'Polyester', 'Starch', 'PVC'], 1, 'A diol and a dicarboxylic acid condense to form a polyester, with ester links.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-physics',
    topic: {
      id: 'ah-phys-units',
      title: 'Rotational motion, fields, waves and investigation',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Apply rotational motion, gravitational and electric fields and wave physics, and plan and evaluate a physics investigation.',
      objectives: ['Apply advanced mechanics, electromagnetism and wave physics.'],
      lessons: [
        {
          id: 'xl-ah-phys-units',
          title: 'Rotational motion, fields, waves and investigation',
          subtitle: 'Angular motion, field equations, wave properties and investigation',
          objective: 'Use rotational equations, field relationships and wave equations, and evaluate a physics investigation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Angular velocity (ω)', meaning: 'The angle turned each second, measured in radians per second (rad/s).' },
            { term: 'Gravitational field strength (g)', meaning: 'The gravitational force per unit mass at a point, measured in newtons per kilogram (N/kg).' },
            { term: 'Diffraction', meaning: 'The spreading of waves as they pass through a gap or around an obstacle.' },
          ],
          flashcards: [
            fc('What is the relationship between linear speed and angular velocity?', 'v = rω, where r is the radius and ω the angular velocity.'),
            fc('State the principle of superposition.', 'When two or more waves meet, the resultant displacement is the sum of the displacements of the individual waves.'),
          ],
          pages: [
            pg('ah-phys-units-1', 'teach', 'Rotational motion, fields and waves', {
              tutorLine: 'I am Volt. At Advanced Higher we describe rotation with angular quantities, use field equations, and apply wave ideas including superposition.',
              blocks: [
                p('**Rotational motion:** angular displacement is measured in radians. Angular velocity is **ω = Δθ ÷ t** (rad/s), and linear speed is **v = rω**. Angular acceleration is **α = Δω ÷ t**. The equations of motion for constant angular acceleration have the same form as linear motion, with θ, ω and α in place of s, v and a. The torque on an object is **τ = Fr**, and the moment of inertia depends on the mass and how it is distributed: **I = ½mr²** for a solid disc about its centre.'),
                p('**Gravitational fields:** Newton’s law of gravitation gives the force **F = Gm₁m₂ ÷ r²**. The gravitational field strength of a point mass is **g = GM ÷ r²**. The gravitational potential energy of two masses is **E = −Gm₁m₂ ÷ r**, and the gravitational potential is **V = −GM ÷ r**. A satellite in a circular orbit has the speed **v = √(GM ÷ r)** and the period **T = 2π√(r³ ÷ GM)**.'),
                p('**Electric fields:** the force between two point charges is **F = kQ₁Q₂ ÷ r²**, where k = 1 ÷ (4πε₀). The electric field strength is **E = kQ ÷ r²** around a point charge, and the field between parallel plates is uniform: **E = V ÷ d**. The energy gained by a charge moving through a potential difference is **E = qV**.'),
                ul(['**Waves:** the wave equation is **v = fλ**. Points in phase vibrate together. **Diffraction** is the spreading of waves at a gap or obstacle, most noticeable when the gap is about the same size as the wavelength.', '**Interference:** when two coherent waves meet, they superpose. Constructive interference gives a larger displacement (path difference nλ); destructive interference gives zero (path difference (n + ½)λ).', '**Polarisation:** light can be polarised, which shows that it is a transverse wave.']),
                key('In an investigation, identify the independent and dependent variables, take repeated readings, check uncertainties and evaluate the sources of error.', 'Remember'),
              ],
            }),
            pg('ah-phys-units-2', 'example', 'Working it out', {
              blocks: [
                eg('A wheel of radius 0.25 m rotates at 4.0 rad/s. Find the linear speed of a point on its rim.', ['Use v = rω.', 'v = 0.25 × 4.0.', 'v = 1.0 m/s.'], '1.0 m/s'),
                eg('A wave has frequency 50 Hz and wavelength 0.60 m. Find its speed.', ['Use v = fλ.', 'v = 50 × 0.60.', 'v = 30 m/s.'], '30 m/s'),
                tip('Check units before you calculate: convert to metres, seconds, radians and kelvin where needed.', 'Calculation tip'),
              ],
            }),
            pg('ah-phys-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about rotation, fields and waves.',
              questions: [
                mcq('xq-ah-phys-units-p1', 'Which equation links linear speed v, radius r and angular velocity ω?', ['v = r ÷ ω', 'v = rω', 'v = ω ÷ r', 'v = rω²'], 1, 'Linear speed equals radius multiplied by angular velocity: v = rω.'),
                tf('xq-ah-phys-units-p2', 'Diffraction is most noticeable when the gap is about the same size as the wavelength.', true, 'A gap similar in size to the wavelength lets waves spread out strongly after passing through.'),
                fill('xq-ah-phys-units-p3', 'Two waves in phase meet and add to give a larger displacement. This is called [[1]] interference.', [['constructive']], 'Constructive interference happens when coherent waves arrive in phase and their displacements add.'),
              ],
            }),
            pg('ah-phys-units-4', 'quiz', 'Show what you know', {
              blocks: [key('Rotational motion uses radians and v = rω, fields follow inverse-square laws, and waves obey v = fλ and superposition.', 'Recap')],
              questions: [
                mcq('xq-ah-phys-units-q1', 'What is the unit of angular velocity?', ['m/s', 'rad/s', 'N', 'Hz'], 1, 'Angular velocity is the angle turned each second, measured in radians per second (rad/s).'),
                fill('xq-ah-phys-units-q2', 'The speed of light in a vacuum is about 3.00 × 10⁸ [[1]]/s.', [['m', 'metres', 'meters']], 'The speed of light in a vacuum is about 3.00 × 10⁸ m/s.'),
                tf('xq-ah-phys-units-q3', 'The gravitational field strength of a point mass is inversely proportional to the square of the distance from the mass.', true, 'g = GM ÷ r², so it decreases with the square of the distance.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Rotational motion, fields, waves and investigation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ah-phys-units-c1', 'A point on a wheel of radius 0.50 m moves at 2.0 m/s. What is the angular velocity?', ['1.0 rad/s', '4.0 rad/s', '2.5 rad/s', '0.25 rad/s'], 1, 'ω = v ÷ r = 2.0 ÷ 0.50 = 4.0 rad/s.'),
          multi('xq-ah-phys-units-c2', 'Which two statements about gravitational field strength g = GM ÷ r² are correct?', ['It is directly proportional to the mass M.', 'It is directly proportional to r².', 'It is inversely proportional to r².', 'It does not depend on M.'], [0, 2], 'g increases with the mass M (directly proportional) and decreases with r² (inversely proportional).'),
          fill('xq-ah-phys-units-c3', 'When two waves arrive in antiphase with a path difference of half a wavelength, they produce destructive [[1]].', [['interference']], 'Destructive interference gives zero displacement when waves arrive in antiphase (path difference (n + ½)λ).'),
          order('xq-ah-phys-units-c4', 'Put the stages of a physics investigation in order.', ['Evaluate uncertainties and errors', 'Take repeated readings', 'Choose the variables and method', 'Analyse the results with a graph or calculation'], [2, 1, 3, 0], 'Choose the method and variables, take repeat readings, analyse the results, then evaluate errors and uncertainties.'),
        ],
      },
      booster: [
        tf('xq-ah-phys-units-b1', 'Light can be polarised, which shows that it is a transverse wave.', true, 'Only transverse waves can be polarised, so polarisation is evidence that light is transverse.'),
        mcq('xq-ah-phys-units-b2', 'What is the speed of a wave with frequency 20 Hz and wavelength 3.0 m?', ['6.7 m/s', '60 m/s', '23 m/s', '0.15 m/s'], 1, 'v = fλ = 20 × 3.0 = 60 m/s.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-english',
    topic: {
      id: 'ah-eng-units',
      title: 'Literary study and portfolio',
      strand: 'English',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse complex literary texts in depth and plan, draft and edit an independent writing portfolio.',
      objectives: ['Analyse complex texts and produce an independent writing portfolio.'],
      lessons: [
        {
          id: 'xl-ah-eng-units',
          title: 'Literary study and the writing portfolio',
          subtitle: 'Close analysis and independent writing',
          objective: 'Analyse complex literary texts with precise evidence, and plan, draft and edit an independent writing portfolio.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Register', meaning: 'The level of formality of language, chosen to suit the purpose and audience.' },
            { term: 'Cohesion', meaning: 'The links that hold a text together, such as connectives, repeated ideas and referring words.' },
            { term: 'Portfolio', meaning: 'A collection of the learner’s own writing, planned, drafted and edited independently.' },
          ],
          flashcards: [
            fc('What is the difference between drafting and editing?', 'Drafting writes the first full version; editing improves structure, wording, accuracy and effect.'),
            fc('What three things should a close reading comment link?', 'The technique, the evidence from the text, and the effect on the reader.'),
          ],
          pages: [
            pg('ah-eng-units-1', 'teach', 'Literary study and the writing portfolio', {
              tutorLine: 'I am Lex. Advanced Higher English asks for close analysis of complex texts and for independent, well-crafted writing of your own.',
              blocks: [
                p('Advanced Higher English has two parts: **literary study** of complex texts and an independent **writing portfolio**. In literary study you analyse how the writer uses language, structure and form to create meaning and effect, using close reference to the text and, where appropriate, the views of critics.'),
                ul(['**Analysis:** name the technique, quote briefly and precisely, explain the effect on the reader, and link to the wider theme or to the question.', '**Critics’ views:** use critical readings to support or challenge your own interpretation. Always explain whether you agree and why.', '**Portfolio:** plan, draft and edit your own pieces for different purposes and audiences. Show technical control, structure and a clear voice.']),
                table(['Portfolio skill', 'What markers look for'], [
                  ['Structure', 'A clear opening, linked paragraphs and an effective ending'],
                  ['Wording', 'Precise, varied vocabulary and appropriate register'],
                  ['Technical accuracy', 'Correct spelling, punctuation and grammar'],
                  ['Personal voice', 'Original ideas and a confident style'],
                ]),
                key('In both literary study and the portfolio, make every point specific: technique + evidence + effect.', 'Remember'),
                tip('A common mistake is describing what happens in a text. Analysis explains how the writer shapes the reader’s response.', 'Common mistake'),
              ],
            }),
            pg('ah-eng-units-2', 'example', 'Writing analysis and planning a portfolio piece', {
              blocks: [
                eg('Write an analysis paragraph on a short sentence at a tense moment.', ['State the technique: the writer uses a short, simple sentence to break the flow of a long, descriptive passage.', 'Give the evidence: quote the short sentence exactly.', 'Explain the effect: the sudden break jolts the reader and makes the moment feel shocking.', 'Link to theme: this reflects the loss of control that the character feels.'], 'Technique, evidence, effect and theme are all present, so the paragraph is analysis, not description.'),
                eg('Plan a persuasive portfolio piece.', ['Decide on the purpose (to persuade) and audience (for example, the readers of a local newspaper).', 'Choose a clear central argument and three supporting points.', 'Select a structure: a striking opening, three developed paragraphs and a strong closing call to action.', 'Draft, then edit for register, accuracy and effect.'], 'A clear purpose, audience, argument and structure, improved by editing.'),
                tip('Read your draft aloud. It helps you find sentences that are too long, repeated words, and places where the tone changes unexpectedly.', 'Editing tip'),
              ],
            }),
            pg('ah-eng-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about analysis and the writing portfolio.',
              questions: [
                mcq('xq-ah-eng-units-p1', 'Which sentence is analysis rather than description?', ['The narrator walks into the room.', 'The narrator uses the word “cage” to suggest that the room feels like a prison.', 'The room has a window on the left.', 'The story is set in a house.'], 1, 'Analysis explains how a word choice creates an effect; the others only describe what happens or what is there.'),
                tf('xq-ah-eng-units-p2', 'The register of a text should suit its purpose and audience.', true, 'A formal letter and a friendly message need different register, chosen to fit purpose and audience.'),
                fill('xq-ah-eng-units-p3', 'The links between sentences that hold a text together are called [[1]].', [['cohesion']], 'Cohesion is the linking of ideas through connectives, repeated words and referring words.'),
              ],
            }),
            pg('ah-eng-units-4', 'quiz', 'Show what you know', {
              blocks: [key('Analyse technique, evidence, effect and theme, and draft and edit your portfolio pieces for purpose and audience.', 'Recap')],
              questions: [
                mcq('xq-ah-eng-units-q1', 'What is the correct order of the analysis chain?', ['Evidence, technique, theme, effect', 'Technique, evidence, effect, theme', 'Theme, evidence, technique, effect', 'Effect, theme, evidence, technique'], 1, 'First name the technique, then quote evidence, explain the effect on the reader, and link to the theme.'),
                match('xq-ah-eng-units-q2', 'Match each portfolio skill with what it involves.', ['Structure', 'Register', 'Technical accuracy'], ['spelling, punctuation and grammar', 'a clear opening, linked paragraphs and ending', 'language suited to purpose and audience'], [1, 2, 0], 'Structure organises the text, register suits the audience, and technical accuracy covers spelling, punctuation and grammar.'),
                tf('xq-ah-eng-units-q3', 'Editing means improving a draft after it has been written.', true, 'Editing improves structure, wording, accuracy and effect after the first full draft.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Literary study and portfolio',
        passMark: 70,
        minutes: 5,
        questions: [
          multi('xq-ah-eng-units-c1', 'Which two are features of strong analytical writing?', ['Retelling the plot in detail', 'Short, precise quotations as evidence', 'Explaining the effect on the reader', 'Avoiding any reference to the question'], [1, 2], 'Analysis uses brief evidence and explains the effect; retelling the plot and ignoring the question are weaker.'),
          tf('xq-ah-eng-units-c2', 'A portfolio piece should be written for a clear purpose and audience.', true, 'Purpose and audience shape the structure, register and style of the piece.'),
          fill('xq-ah-eng-units-c3', 'The level of formality of language that suits a purpose is called [[1]].', [['register']], 'Register is the level of formality of a text, chosen to suit purpose and audience.'),
          order('xq-ah-eng-units-c4', 'Put the stages of producing a portfolio piece in order.', ['Edit for accuracy and effect', 'Plan the structure and main points', 'Write a full first draft', 'Choose a purpose and audience'], [3, 1, 2, 0], 'First choose the purpose and audience, plan the structure, write a full draft, then edit.'),
        ],
      },
      booster: [
        mcq('xq-ah-eng-units-b1', 'What does a critic’s view offer the Advanced Higher student?', ['A replacement for their own analysis', 'An interpretation to consider, agree with or challenge', 'A plot summary', 'The correct answer to memorise'], 1, 'Critical readings are interpretations that help you develop and support your own line of argument.'),
        tf('xq-ah-eng-units-b2', 'Register is the level of formality of language.', true, 'Register is the level of formality of language, chosen to suit the purpose and audience.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-computing',
    topic: {
      id: 'ah-cs-units',
      title: 'Software development, information systems and project',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Design and develop complex software, describe databases and information systems, and complete an individual project with testing and evaluation.',
      objectives: ['Design and develop complex software and complete an individual project.'],
      lessons: [
        {
          id: 'xl-ah-cs-units',
          title: 'Software development, information systems and the project',
          subtitle: 'Complex data structures, databases, testing and the individual project',
          objective: 'Design and develop complex software with standard algorithms and data structures, describe databases and information systems, and complete an individual project.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Data structure', meaning: 'A way of organising data so it can be stored and used efficiently, such as an array, queue or stack.' },
            { term: 'Foreign key', meaning: 'A field in one table that links to the primary key of another table.' },
            { term: 'Test table', meaning: 'A table that records each test input, the expected output and the actual output.' },
          ],
          flashcards: [
            fc('What is the difference between a stack and a queue?', 'A stack is last in, first out (LIFO); a queue is first in, first out (FIFO).'),
            fc('What is a primary key?', 'A field that uniquely identifies each record in a table.'),
          ],
          pages: [
            pg('ah-cs-units-1', 'teach', 'Software development, databases and the project', {
              tutorLine: 'I am Byte. At Advanced Higher you build complex software, explain how databases and information systems work, and manage your own project.',
              blocks: [
                p('At Advanced Higher you **design and develop complex software**, explain **information systems**, and complete an **individual project**. The project lets you build a solution to a problem you choose, using a range of process skills: analysis, design, implementation, testing, evaluation and project management.'),
                ul(['**Data structures:** arrays, records and 2D arrays store data. A **stack** is last in, first out (LIFO); a **queue** is first in, first out (FIFO). **Linked lists** and **trees** can grow and shrink and link items with pointers; a **binary search tree** keeps smaller values on the left and larger values on the right.', '**Algorithms:** standard algorithms include linear search, binary search (on sorted data), bubble sort, insertion sort, and recursive algorithms that call themselves with a smaller problem until a base case is reached.', '**Efficiency:** the time an algorithm takes can grow with the number of items n. Binary search is much faster than linear search on large sorted lists, and bubble sort is slow on large lists compared with more efficient sorting.']),
                table(['Database concept', 'Meaning'], [
                  ['Entity', 'A thing the database stores data about, such as a pupil or a product'],
                  ['Primary key', 'A field that uniquely identifies each record'],
                  ['Foreign key', 'A field in one table that links to the primary key of another table'],
                  ['One-to-many relationship', 'One record in a table links to many records in another table'],
                ]),
                p('**Testing and evaluation:** plan tests that cover normal, boundary and erroneous data. Use a test table with the input, expected output and actual output. Evaluate the finished project against the original requirements, and comment on what works, what could be improved and how the project was managed.'),
                key('The individual project is worth a large share of the grade. Choose a problem you can finish, keep a clear plan and test as you build.', 'Remember'),
              ],
            }),
            pg('ah-cs-units-2', 'example', 'Tracing a search and designing a table', {
              blocks: [
                eg('Trace a binary search for 7 in the sorted list [1, 3, 5, 7, 9, 11, 13].', ['Find the middle item: 7, at index 3.', 'Compare the middle item with the target: 7 equals 7, so the search ends.', 'If the middle item had been 5, the target is greater than 5, so the search would continue only in the right half.'], 'The target is the middle item, so it is found at once; binary search checks the middle first, then moves left or right.'),
                eg('Design a database table to store loans in a school library.', ['Each loan is an entity, so create a table called Loans.', 'Choose fields: LoanID (primary key), BookID, PupilID, DateOut and DateDue.', 'Add foreign keys BookID (links to Books) and PupilID (links to Pupils).', 'One pupil can have many loans, and one book can be borrowed many times: these are one-to-many relationships.'], 'A Loans table with a primary key and foreign keys stores each loan and links to Books and Pupils.'),
                tip('Test with normal, boundary and erroneous data. A test that uses only typical data misses many errors.', 'Testing tip'),
              ],
            }),
            pg('ah-cs-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about data structures, databases and testing.',
              questions: [
                mcq('xq-ah-cs-units-p1', 'Which data structure operates last in, first out (LIFO)?', ['Queue', 'Stack', 'Array', 'Record'], 1, 'A stack is LIFO: the item added last is removed first.'),
                tf('xq-ah-cs-units-p2', 'Binary search can be used on any list, even an unsorted one.', false, 'Binary search only works on a list that is already sorted, because it relies on comparing with the middle item.'),
                fill('xq-ah-cs-units-p3', 'A field in one table that links to the primary key of another table is called a [[1]] key.', [['foreign']], 'A foreign key links a record in one table to the primary key in another table.'),
              ],
            }),
            pg('ah-cs-units-4', 'quiz', 'Show what you know', {
              blocks: [key('Complex software combines suitable data structures, efficient algorithms, sound testing and a clear evaluation.', 'Recap')],
              questions: [
                mcq('xq-ah-cs-units-q1', 'Which part of a project checks the finished program against the original requirements?', ['Design', 'Evaluation', 'Implementation', 'Testing'], 1, 'Evaluation judges how well the finished project meets the original requirements and what could be improved.'),
                match('xq-ah-cs-units-q2', 'Match each database term with its meaning.', ['Primary key', 'Foreign key', 'Entity'], ['a thing the database stores data about', 'a field that uniquely identifies each record', 'a field that links to another table'], [1, 2, 0], 'A primary key uniquely identifies a record, a foreign key links tables, and an entity is something the database stores data about.'),
                tf('xq-ah-cs-units-q3', 'A queue is first in, first out (FIFO).', true, 'In a queue, the item added first is removed first.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Software development, information systems and project',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ah-cs-units-c1', 'In binary search for the list [2, 4, 6, 8, 10, 12, 14], which item is checked first?', ['4', '6', '8', '10'], 2, 'The middle of seven sorted items is the fourth item, 8. Binary search checks the middle first.'),
          multi('xq-ah-cs-units-c2', 'Which two are examples of standard algorithms?', ['Bubble sort', 'Primary key', 'Binary search', 'Normalisation'], [0, 2], 'Bubble sort and binary search are standard algorithms; primary keys and normalisation belong to databases.'),
          fill('xq-ah-cs-units-c3', 'A data structure that operates first in, first out (FIFO) is called a [[1]].', [['queue']], 'A queue removes the item that was added first, so it is FIFO.'),
          order('xq-ah-cs-units-c4', 'Put the stages of a project in the order they usually happen.', ['Evaluation', 'Design', 'Testing', 'Analysis of the problem'], [3, 1, 2, 0], 'Analyse the problem, design a solution, implement and test it, then evaluate the result.'),
        ],
      },
      booster: [
        tf('xq-ah-cs-units-b1', 'A foreign key links one table to the primary key in another table.', true, 'A foreign key in one table refers to the primary key of another table to create a relationship.'),
        mcq('xq-ah-cs-units-b2', 'Which test data is invalid and checks that a program rejects bad input?', ['Normal', 'Boundary', 'Erroneous', 'Typical'], 2, 'Erroneous test data is invalid and checks that the program rejects bad input correctly.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-history',
    topic: {
      id: 'ah-hist-units',
      title: 'Historical study and extended essay',
      strand: 'History',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Evaluate historical sources and interpretations, and research and write an extended essay on a historical issue.',
      objectives: ['Evaluate sources and write a dissertation-style essay on a historical issue.'],
      lessons: [
        {
          id: 'xl-ah-hist-units',
          title: 'Historical research and the extended essay',
          subtitle: 'Researching a historical issue and building a reasoned argument',
          objective: 'Plan, research and write an extended essay that evaluates sources and historians’ interpretations and reaches a reasoned conclusion.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Historiography', meaning: 'The study of how historians have interpreted the past.' },
            { term: 'Interpretation', meaning: 'A historian’s explanation of what happened and why.' },
            { term: 'Extended essay', meaning: 'A long piece of independent research in which an issue is introduced, analysed and evaluated.' },
          ],
          flashcards: [
            fc('What is historiography?', 'The study of how historians have interpreted and debated the past.'),
            fc('What must an extended essay do?', 'Answer a clear issue with a reasoned argument, evaluated evidence and a conclusion.'),
          ],
          pages: [
            pg('ah-hist-units-1', 'teach', 'Researching a historical issue', {
              tutorLine: 'I am Chronos. The extended essay lets you research a historical debate in depth and reach your own reasoned judgement.',
              blocks: [
                p('The Advanced Higher History **extended essay** lets you research a historical issue in depth and write a dissertation-style essay. You choose an issue that historians debate, study the evidence and the views of historians, and reach your own **reasoned conclusion**.'),
                ul(['**Choose an issue**, not just a topic. “Why did support for this policy grow?” is an issue; a decade or a country is only a topic.', '**Use primary sources** as evidence: examine their origin, purpose, content and context, and their usefulness and limits.', '**Use historians’ interpretations:** show where historians agree and disagree, explain why, and say which view you find more convincing and why.', '**Plan an argument:** each section should make a point, give evidence, evaluate it and link to the issue.']),
                table(['Essay part', 'What to include'], [
                  ['Introduction', 'Define the issue, the period and your line of argument'],
                  ['Sections', 'Point, evidence, evaluation, link'],
                  ['Historical debate', 'Compare interpretations and explain why they differ'],
                  ['Conclusion', 'Weigh the arguments and reach a reasoned judgement'],
                  ['Reference list', 'Full details of the sources used'],
                ]),
                key('An extended essay should not just describe the past. It must evaluate evidence and interpretations and answer the issue with reasoning.', 'Remember'),
                tip('A common mistake is listing sources without judging them. Always say whether a source is reliable, why, and what it tells you that other sources do not.', 'Common mistake'),
              ],
            }),
            pg('ah-hist-units-2', 'example', 'Writing an introduction and evaluating a source', {
              blocks: [
                eg('Write an introduction for an extended-essay issue about how far a factor mattered.', ['Define the issue: this essay examines how far one factor caused a change, in a stated period and place.', 'Set the limits: the period, the group and the region you will study.', 'State the line of argument: the essay argues that the factor was important but not the only cause.', 'Map the structure in one sentence: the essay will consider the economic, social and political factors.'], 'An introduction that defines the issue, sets limits, states a line of argument and maps the structure.'),
                eg('Evaluate the usefulness of a political speech as a source.', ['Origin: who gave the speech, when, and to which audience?', 'Purpose: was it meant to persuade, reassure or justify a decision?', 'Content and context: what does it say, and what was happening at the time?', 'Usefulness and limits: it shows the speaker’s aims and arguments, but it may be one-sided; corroborate it with other sources.'], 'The speech is useful for the speaker’s aims and arguments, but its persuasive purpose limits it, so compare it with other sources.'),
                tip('Use signposting in every section: “The evidence shows…”, “However, a different interpretation argues…”, “This suggests that…”.', 'Writing tip'),
              ],
            }),
            pg('ah-hist-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about research, sources and the extended essay.',
              questions: [
                mcq('xq-ah-hist-units-p1', 'Which sentence states a historical issue rather than a topic?', ['Britain in the 1950s', 'How far did economic change cause a rise in support for a party?', 'The 1950s', 'Sources from the 1950s'], 1, 'An issue is a question about causes, consequences or significance that can be argued and evaluated.'),
                tf('xq-ah-hist-units-p2', 'An extended essay must discuss historians’ interpretations of the issue.', true, 'Evaluating competing interpretations is a key part of the extended essay.'),
                fill('xq-ah-hist-units-p3', 'The study of how historians have interpreted the past is called [[1]].', [['historiography']], 'Historiography is the study of historians’ interpretations and debates.'),
              ],
            }),
            pg('ah-hist-units-4', 'quiz', 'Show what you know', {
              blocks: [key('A strong extended essay answers a clear issue with evaluated evidence, historians’ interpretations and a reasoned conclusion.', 'Recap')],
              questions: [
                mcq('xq-ah-hist-units-q1', 'What is the purpose of the introduction of an extended essay?', ['To list every source used', 'To define the issue and state the line of argument', 'To tell the story of the period', 'To give the conclusion in full'], 1, 'The introduction defines the issue, sets the limits and states the line of argument.'),
                match('xq-ah-hist-units-q2', 'Match each source type with what it is often useful for.', ['Speech by a politician', 'Private diary', 'Official record'], ['a personal view of events', 'facts and official decisions', 'the speaker’s aims and arguments'], [2, 0, 1], 'A speech shows aims and arguments, a diary gives a personal view, and an official record gives facts and decisions.'),
                tf('xq-ah-hist-units-q3', 'A historian should evaluate a source’s origin and purpose before deciding how useful it is.', true, 'Origin, purpose and context shape what a source can tell us and what its limits are.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Historical study and extended essay',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ah-hist-units-c1', 'Which is the best example of evaluating a source rather than describing it?', ['“The speech was given in 1950.”', '“The speech is ten pages long.”', '“The speech is useful for the speaker’s aims, but it is persuasive, so it must be corroborated.”', '“The speech was printed in a newspaper.”'], 2, 'Evaluation judges usefulness, limits and reliability, rather than listing facts about the source.'),
          multi('xq-ah-hist-units-c2', 'Which two should the conclusion of an extended essay do?', ['Weigh the evidence for different factors', 'Introduce a completely new topic', 'Reach a reasoned judgement on the issue', 'Repeat the introduction word for word'], [0, 2], 'The conclusion weighs the arguments and reaches a reasoned judgement on the issue.'),
          fill('xq-ah-hist-units-c3', 'A historian’s explanation of what happened and why is called an [[1]].', [['interpretation']], 'An interpretation is a historian’s explanation and judgement about the past.'),
          order('xq-ah-hist-units-c4', 'Put the stages of research for an extended essay in order.', ['Write the essay with a clear argument', 'Choose and refine the issue', 'Evaluate the sources and interpretations', 'Research sources and historians’ views'], [1, 3, 2, 0], 'Refine the issue, research the sources, evaluate them, then write the essay.'),
        ],
      },
      booster: [
        mcq('xq-ah-hist-units-b1', 'Which word describes a historian’s explanation of the past?', ['Fact', 'Interpretation', 'Chronology', 'Source'], 1, 'An interpretation is a historian’s explanation of what happened and why.'),
        tf('xq-ah-hist-units-b2', '“How far” questions ask for a reasoned judgement.', true, '“How far” questions require you to weigh factors and reach a reasoned judgement.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-geography',
    topic: {
      id: 'ah-geog-units',
      title: 'Geographical issues, study and investigation',
      strand: 'Geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse complex geographical issues, use fieldwork and statistical methods, and plan and evaluate a geographical investigation.',
      objectives: ['Analyse complex geographical issues and complete a fieldwork investigation.'],
      lessons: [
        {
          id: 'xl-ah-geog-units',
          title: 'Geographical issues and the fieldwork investigation',
          subtitle: 'Analysing issues and planning a geographical investigation',
          objective: 'Analyse complex geographical issues and plan, carry out and evaluate a geographical investigation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hypothesis', meaning: 'A testable statement that an investigation aims to support or reject.' },
            { term: 'Spearman’s rank correlation', meaning: 'A statistical test that shows the strength and direction of a relationship between two ranked variables, giving a coefficient between −1 and +1.' },
            { term: 'Reliability', meaning: 'How far repeated measurements give consistent results.' },
          ],
          flashcards: [
            fc('What does a Spearman’s rank coefficient of −1 mean?', 'A perfect negative correlation: as one variable increases, the other decreases exactly.'),
            fc('What is the difference between an aim and a hypothesis?', 'An aim says what the investigation is about; a hypothesis is a testable statement that the investigation will test.'),
          ],
          pages: [
            pg('ah-geog-units-1', 'teach', 'Geographical issues and investigation design', {
              tutorLine: 'I am Terra. At Advanced Higher you analyse complex geographical issues and plan, carry out and evaluate your own fieldwork investigation.',
              blocks: [
                p('Advanced Higher Geography studies **complex geographical issues** and develops the skills of a geographer: interpreting maps and data, using statistical methods, and planning and carrying out a **fieldwork investigation**.'),
                ul(['**Geographical issues** have physical and human causes and impacts, and often involve conflict between different groups. Analyse them at different scales (local, national and global) and evaluate different responses.', '**Investigation design:** state an aim and a testable **hypothesis**, choose a suitable **sampling** method (random, systematic or stratified), and collect data with valid techniques.', '**Data analysis:** use maps, graphs, measures of average (mean, median, mode) and measures of spread, and statistical tests such as **Spearman’s rank correlation** to show relationships.']),
                table(['Fieldwork term', 'What it means', 'Example'], [
                  ['Hypothesis', 'A testable statement', '“Vegetation height decreases with distance from the path.”'],
                  ['Systematic sampling', 'Sites chosen at fixed intervals', 'Measure every 5 metres along a transect'],
                  ['Random sampling', 'Every site has an equal chance of selection', 'Random coordinates on a map'],
                  ['Reliability', 'Repeated measurements give consistent results', 'Repeat each measurement three times'],
                ]),
                p('**Evaluation** is essential. Comment on the **validity** of the method (does it measure what it claims?), the **reliability** of the data (was it repeated and consistent?), and **bias** in sampling or recording. Identify sources of error and suggest how the investigation could be improved.'),
                key('A geographical investigation must have a clear aim and hypothesis, a valid method, suitable sampling, careful analysis and an honest evaluation.', 'Remember'),
              ],
            }),
            pg('ah-geog-units-2', 'example', 'Planning a transect and interpreting a correlation', {
              blocks: [
                eg('Plan a fieldwork investigation into how vegetation changes along a sand dune transect.', ['Aim: to investigate how vegetation changes from the shore inland across a sand dune.', 'Hypothesis: vegetation cover increases with distance from the sea.', 'Sampling: systematic sampling, placing a quadrat every 5 metres along a measured transect.', 'Data collection: estimate percentage cover of each species in each quadrat, record the distance, and repeat three times.'], 'A clear aim, a testable hypothesis, systematic sampling along a transect and repeat readings for reliability.'),
                eg('Interpret a Spearman’s rank result of +0.78.', ['The sign is positive, so as one variable increases, the other also increases.', 'The value 0.78 is close to +1, so the relationship is strong.', 'Compare it with a critical value table, using the number of pairs and the significance level (for example 0.05), to decide whether the relationship is significant.', 'State what this means for the hypothesis: the evidence supports the predicted relationship.'], 'A strong positive correlation; compare it with the critical value to check whether it is statistically significant.'),
                tip('Write the hypothesis before you collect data, and make sure it can be tested with numbers.', 'Fieldwork tip'),
              ],
            }),
            pg('ah-geog-units-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about geographical investigation and statistics.',
              questions: [
                mcq('xq-ah-geog-units-p1', 'A Spearman’s rank coefficient of −0.85 shows what?', ['A strong positive correlation', 'A strong negative correlation', 'No relationship', 'A weak negative correlation'], 1, 'The minus sign shows a negative correlation, and 0.85 is close to 1, so the relationship is strong.'),
                tf('xq-ah-geog-units-p2', 'Systematic sampling chooses sites at fixed intervals, such as every 10 metres along a line.', true, 'Systematic sampling selects sites at regular intervals along a line, transect or grid.'),
                fill('xq-ah-geog-units-p3', 'A testable statement that an investigation aims to test is called a [[1]].', [['hypothesis']], 'A hypothesis is a testable prediction about the relationship between variables.'),
              ],
            }),
            pg('ah-geog-units-4', 'quiz', 'Show what you know', {
              blocks: [key('Plan a valid investigation with an aim, hypothesis and sampling method, analyse data statistically, and evaluate validity and reliability.', 'Recap')],
              questions: [
                mcq('xq-ah-geog-units-q1', 'Which pair of factors shows evaluation of an investigation?', ['The date and the weather', 'Validity, reliability and sources of error', 'The names of the group members', 'The cost of the equipment'], 1, 'Evaluation judges validity, reliability, bias and sources of error, and suggests improvements.'),
                match('xq-ah-geog-units-q2', 'Match the sampling method with its description.', ['Random sampling', 'Systematic sampling', 'Stratified sampling'], ['sites at fixed intervals', 'every site has an equal chance', 'the area is split into groups and each is sampled'], [1, 0, 2], 'Random sampling gives every site an equal chance, systematic sampling uses fixed intervals, and stratified sampling samples each group.'),
                tf('xq-ah-geog-units-q3', 'Repeating a measurement helps to check the reliability of data.', true, 'Repeated readings show whether the measurements are consistent, which is a check on reliability.'),
              ],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Geographical issues, study and investigation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ah-geog-units-c1', 'Hypothesis: “Vegetation height decreases with distance from the path.” What is the independent variable?', ['Vegetation height', 'Distance from the path', 'The number of quadrats', 'The time of day'], 1, 'The hypothesis predicts that distance from the path affects vegetation height, so distance is the independent variable.'),
          multi('xq-ah-geog-units-c2', 'Which two improve the reliability of fieldwork data?', ['Taking each measurement once', 'Repeating readings and calculating a mean', 'Using the same method at every site', 'Changing the method at every site'], [1, 2], 'Repeated readings averaged and consistent methods make the data more reliable.'),
          fill('xq-ah-geog-units-c3', 'A Spearman’s rank coefficient close to −1 shows a strong [[1]] correlation.', [['negative']], 'The minus sign shows a negative correlation, and a value close to −1 means it is strong.'),
          order('xq-ah-geog-units-c4', 'Put the stages of an investigation in order.', ['Collect the data', 'Evaluate the results', 'State the hypothesis', 'Analyse the data'], [2, 0, 3, 1], 'State the hypothesis, collect the data, analyse it, then evaluate the results.'),
        ],
      },
      booster: [
        tf('xq-ah-geog-units-b1', 'A hypothesis should be testable with data.', true, 'A hypothesis is a testable statement that can be supported or rejected by evidence.'),
        mcq('xq-ah-geog-units-b2', 'Which sampling method gives every site an equal chance of being chosen?', ['Systematic', 'Stratified', 'Random', 'Convenience'], 2, 'Random sampling gives every site or person an equal chance of selection.'),
      ],
    },
  },
];
