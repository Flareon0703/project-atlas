import { course, eg, fc, fill, key, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-business', 'edexcel-gcse-business'];
const SPEC_REFS = (aqa: string, edexcel: string) => ({ 'aqa-gcse-business': aqa, 'edexcel-gcse-business': edexcel });

export const engKs4Business: Course = course({
  id: 'eng-ks4-business',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'business',
  title: 'GCSE Business',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Enterprise and business aims, the marketing mix and operations, and finance, people and external influences. Mapped to the common core of AQA (8132) and Pearson Edexcel (1BS0) GCSE Business.',
  tutorId: 'penny',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'ks4-business-enterprise',
      title: 'Enterprise and entrepreneurship',
      strand: 'Business activity',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'What businesses do, why entrepreneurs start them, how aims and SMART objectives guide them, and how to calculate revenue, costs and profit.',
      objectives: [
        'Explain the purpose of business and the role of entrepreneurs.',
        'Analyse enterprise and business aims.',
        'Calculate revenue, total cost and profit for a simple business.',
      ],
      skills: ['Explaining business aims', 'Calculating revenue, costs and profit', 'Applying ideas to case studies'],
      specRefs: SPEC_REFS(
        'Theme 1: 1.1 Enterprise and entrepreneurship; 1.3 Putting a business idea into practice',
        'Theme 1: 1.1 Enterprise and entrepreneurship; 1.3 Putting a business idea into practice',
      ),
      lessons: [
        {
          id: 'g4b-enterprise',
          title: 'Enterprise and business aims',
          subtitle: 'Why start a business, and how to plan for success',
          objective: 'Explain why entrepreneurs start businesses, set SMART objectives, and calculate revenue, costs and profit.',
          minutes: 10,
          tutorId: 'penny',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Business', meaning: 'An organisation that makes or sells goods or services to satisfy customers’ needs and wants.' },
            { term: 'Entrepreneur', meaning: 'A person who takes the risk of setting up a new business.' },
            { term: 'Aim', meaning: 'The long-term goal of a business, such as to survive or to grow.' },
            { term: 'Objective', meaning: 'A measurable step that helps a business reach its aim.' },
            { term: 'Profit', meaning: 'The money left when total costs are taken away from revenue: profit = revenue − total cost.' },
          ],
          flashcards: [
            fc('What is the difference between an aim and an objective?', 'An aim is the long-term goal. An objective is a measurable step towards it.'),
            fc('What does SMART stand for?', 'Specific, Measurable, Achievable, Relevant and Time-bound.'),
            fc('How do you calculate profit?', 'Profit = revenue − total cost.'),
          ],
          pages: [
            pg('g4b-ent-p1', 'teach', 'What is a business?', {
              tutorLine: 'Hi, I’m Penny! A business solves a problem for a customer. Let’s see how entrepreneurs turn ideas into businesses.',
              blocks: [
                p('A **business** is an organisation that makes or sells **goods** or **services** to satisfy customers’ needs and wants. **Goods** are physical products, such as bread, bikes or books. **Services** are actions done for customers, such as a haircut, a bus journey or a repair.'),
                p('An **entrepreneur** is a person who takes the risk of setting up a new business. Entrepreneurs spot an opportunity, organise the resources they need and accept that the business might fail. They bring together the four **factors of production**: land, labour, capital and enterprise.'),
                table(['Reason to start a business', 'What it means', 'Example'], [
                  ['To make a profit', 'Earn more than the costs, as a reward for taking a risk', 'A family opens a bakery to earn a living'],
                  ['To fill a gap in the market', 'Provide a product or service that customers cannot easily buy', 'A mobile repair van for a small town with no repair shop'],
                  ['To follow a passion', 'Turn a skill or interest into work', 'A keen baker starts selling cakes at a market'],
                  ['To be your own boss', 'Control your own hours and decisions', 'A tutor sets up their own tutoring service'],
                ]),
                table(['Term', 'Meaning', 'Example'], [
                  ['Needs', 'Things people must have to live', 'Food, water, heating'],
                  ['Wants', 'Things people would like but do not need to survive', 'A games console, a takeaway pizza'],
                  ['Goods', 'Physical products that can be seen and touched', 'A pair of trainers'],
                  ['Services', 'Actions done for a customer', 'A dental check-up'],
                ]),
                key('A business meets customers’ needs and wants. An entrepreneur takes the risk of setting it up.', 'Remember'),
                tip('In case-study questions, link every point to the specific business. “A bicycle shop” is better than “a business”.', 'Exam tip'),
              ],
            }),
            pg('g4b-ent-p2', 'example', 'Aims, objectives and profit', {
              blocks: [
                p('An **aim** is the long-term goal of a business, such as to survive, to grow or to be environmentally friendly. An **objective** is a smaller, measurable target that helps the business reach its aim.'),
                p('Good objectives are **SMART**: **S**pecific, **M**easurable, **A**chievable, **R**elevant and **T**ime-bound.'),
                eg('Turning a vague wish into a SMART objective', [
                  'Vague wish: “Sell more sandwiches.”',
                  'Specific: sell more lunchtime sandwiches to office workers.',
                  'Measurable: increase lunchtime sandwich sales by 20%.',
                  'Achievable and Relevant: the shop already has spare counter space at lunchtime.',
                  'Time-bound: between 1 January and 31 March next year.',
                ], 'Increase lunchtime sandwich sales by 20% between January and March next year.'),
                p('Businesses also need to make money. Three key amounts are **revenue**, **total cost** and **profit**. **Fixed costs** stay the same whatever the output (rent, insurance). **Variable costs** change when output changes (materials, packaging).'),
                table(['Term', 'Formula', 'Example: a bike repair shop in one month'], [
                  ['Revenue', 'price × quantity sold', '£15 × 80 repairs = £1,200'],
                  ['Total cost', 'fixed costs + variable costs', '£700 rent + (80 × £4 of parts) = £1,020'],
                  ['Profit', 'revenue − total cost', '£1,200 − £1,020 = £180'],
                ]),
                eg('Fixed or variable?', [
                  'The shop pays £700 rent each month, however many repairs it does. Rent is a fixed cost.',
                  'Each repair uses £4 of spare parts. The number of repairs changes, so parts are a variable cost.',
                  'Total cost = fixed costs + variable costs = £700 + £320 = £1,020.',
                ], 'Rent is fixed; spare parts are variable.'),
                tip('Always show the formula, put in the numbers, then give the answer with its unit, such as £.', 'Exam tip'),
              ],
            }),
            pg('g4b-ent-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on enterprise and business finance. Take your time with the calculations.',
              questions: [
                mcq('g4b-ent-p1', 'Which of these is a service rather than a good?', ['A bicycle repair', 'A loaf of bread', 'A new bicycle', 'A bottle of water'], 0, 'A service is an action done for a customer. A bicycle repair is a service; the others are physical goods.'),
                mcq('g4b-ent-p2', 'What is the main role of an entrepreneur?', ['Taking the risk of setting up a new business', 'Paying all of the business’s tax', 'Working only for a fixed hourly wage', 'Guaranteeing that a business never fails'], 0, 'An entrepreneur takes the risk of starting and running a new business.'),
                multi('g4b-ent-p3', 'Select ALL the SMART criteria for a business objective.', ['Specific', 'Measurable', 'Achievable', 'Relevant to the business'], [0, 1, 2, 3], 'SMART stands for Specific, Measurable, Achievable, Relevant and Time-bound.'),
                num('g4b-ent-p4', 'A shop sells 300 candles in a month at £4 each. What is its total revenue for the month?', 1200, 'Revenue = price × quantity sold = £4 × 300 = £1,200.', { unit: '£', hint: 'Multiply the price by the number sold.' }),
                num('g4b-ent-p5', 'A business has revenue of £5,000 and total costs of £4,250 in a month. What is its profit?', 750, 'Profit = revenue − total cost = £5,000 − £4,250 = £750.', { unit: '£', hint: 'Take the total cost away from the revenue.' }),
              ],
            }),
            pg('g4b-ent-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4b-ent-q1', 'Variable costs change when the amount a business produces changes.', true, 'Variable costs rise or fall with output, for example raw materials and packaging.'),
                mcq('g4b-ent-q2', 'A café has fixed costs of £900, variable costs of £600 and revenue of £1,800 in a month. What is its profit?', ['£300', '£900', '£1,200', '£2,400'], 0, 'Total cost = £900 + £600 = £1,500. Profit = £1,800 − £1,500 = £300.'),
                fill('g4b-ent-q3', 'An [[1]] is a person who takes the risk of setting up a new business.', [['entrepreneur']], 'An entrepreneur sets up a business and takes the risk.'),
                fill('g4b-ent-q4', 'The long-term goal of a business is called its [[1]].', [['aim']], 'An aim is the overall long-term goal. Objectives are the measurable steps towards it.'),
              ],
              blocks: [key('Businesses provide goods and services. Entrepreneurs take risks. Aims are long-term goals, objectives are measurable steps, and profit = revenue − total costs.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Enterprise and entrepreneurship checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4b-ent-cp1', 'Which of these is a variable cost for a bakery?', ['Flour used to make the bread', 'Monthly rent for the shop', 'Yearly insurance', 'The manager’s annual salary'], 0, 'Flour is used up as more bread is made, so it varies with output. Rent, insurance and a salary are fixed costs.'),
          mcq('g4b-ent-cp2', 'Which of these is a SMART objective?', ['Increase sales by 10% by the end of December', 'Sell more things soon', 'Become the best business in the world', 'Make more money than last time'], 0, 'It is specific, measurable, achievable, relevant and time-bound (it has a deadline).'),
          num('g4b-ent-cp3', 'A business has revenue of £6,000 and total costs of £4,700 in a month. What is its profit?', 1300, 'Profit = revenue − total cost = £6,000 − £4,700 = £1,300.', { unit: '£' }),
          written('g4b-ent-cp4', 'Explain one reason why a person might start their own business.', 2, [
            { text: 'A valid reason, such as to make a profit, to be your own boss, to follow a passion or to fill a gap in the market.', accepted: ['profit', 'own boss', 'passion', 'gap in the market', 'independence', 'flexible hours', 'helps the community', 'solve a problem'] },
            { text: 'A development of that reason, such as earning more than from a job or having control over decisions.', accepted: ['reward', 'risk', 'control', 'decisions', 'hours', 'earn', 'income', 'customers', 'need', 'want', 'different', 'new'] },
          ], 'A person might start their own business to be their own boss, because they want control over their working hours and the decisions the business makes each day.', 'Give one clear reason, then explain what it means for the person.', { hint: 'Think about money, independence or a skill you could sell.' }),
          tf('g4b-ent-cp5', 'A business with £2,000 revenue and £2,000 total cost breaks even (it makes no profit and no loss).', true, 'When revenue equals total cost, profit is £0, so the business breaks even.'),
        ],
      },
      booster: [
        mcq('g4b-ent-b1', 'What are the four factors of production?', ['Land, labour, capital and enterprise', 'Product, price, place and promotion', 'Goods, services, needs and wants', 'Fixed costs, variable costs, revenue and profit'], 0, 'The four factors of production are land, labour, capital and enterprise.'),
        mcq('g4b-ent-b2', 'A business has fixed costs of £400, variable costs of £150 and revenue of £700. What is its profit?', ['£150', '£250', '£300', '£550'], 0, 'Total cost = £400 + £150 = £550. Profit = £700 − £550 = £150.'),
        tf('g4b-ent-b3', 'An objective should be measurable so that a business can tell whether it has been achieved.', true, 'Measurable objectives let a business check progress and know when the target is reached.'),
      ],
    },
    {
      id: 'ks4-business-marketing',
      title: 'Business operations and marketing',
      strand: 'Marketing',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The marketing mix, market research and segmentation, plus how production methods, suppliers and quality control turn inputs into products that customers want.',
      objectives: [
        'Explain the elements of the marketing mix and how market research and segmentation help a business.',
        'Explain how production processes, suppliers and quality control affect a business.',
      ],
      skills: ['Analysing the marketing mix', 'Interpreting market research', 'Explaining quality control'],
      specRefs: SPEC_REFS(
        'Theme 2: 2.2 Making marketing decisions; 2.3 Making operational decisions',
        'Theme 2: 2.2 Making marketing decisions; 2.3 Making operational decisions',
      ),
      lessons: [
        {
          id: 'g4b-marketing',
          title: 'Marketing mix and operations',
          subtitle: 'The four Ps, market research and making products well',
          objective: 'Explain the four Ps of the marketing mix, compare types of market research, and describe how production and quality control work.',
          minutes: 10,
          tutorId: 'penny',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Marketing mix', meaning: 'The combination of product, price, place and promotion used to sell to customers.' },
            { term: 'Market research', meaning: 'Collecting information about customers, competitors and the market.' },
            { term: 'Segmentation', meaning: 'Dividing customers into groups with similar characteristics, such as age or income.' },
            { term: 'Quality control', meaning: 'Checking products against standards, often at the end of production.' },
            { term: 'Supplier', meaning: 'A business that provides materials, parts or services to another business.' },
          ],
          flashcards: [
            fc('What are the four Ps of the marketing mix?', 'Product, price, place and promotion.'),
            fc('What is the difference between primary and secondary market research?', 'Primary research is new data collected first-hand. Secondary research uses data that already exists.'),
            fc('What is batch production?', 'Making a group of identical products together before moving on to the next group.'),
          ],
          pages: [
            pg('g4b-mkt-p1', 'teach', 'The marketing mix: the four Ps', {
              tutorLine: 'Hi again, I’m Penny! Marketing is not just adverts. It is everything a business does to find out what customers want and then sell it to them.',
              blocks: [
                p('**Marketing** is the process of finding out what customers want and meeting that need better than competitors. The **marketing mix** is the set of decisions a business makes about four elements, called the **four Ps**.'),
                table(['Element', 'The decision', 'Example: a family bakery'], [
                  ['Product', 'What the business sells, including its design, quality and unique selling point (USP)', 'Fresh bread baked each morning, including a gluten-free loaf that rivals do not make'],
                  ['Price', 'How much to charge and which pricing strategy to use', 'Premium prices for celebration cakes; lower prices than the supermarket for everyday rolls'],
                  ['Place', 'Where and how customers can buy it', 'The bakery shop, a market stall, home delivery and orders by phone'],
                  ['Promotion', 'How customers find out about it', 'A sign outside, a loyalty card, social media posts and free samples on Saturdays'],
                ]),
                p('Businesses choose a **pricing strategy** to match their aims. **Premium pricing** sets a high price to create a quality image. **Penetration pricing** sets a low price to attract customers quickly when entering a market. **Competitive pricing** sets a price similar to rivals. **Cost-plus pricing** adds a set mark-up to the cost of making the product.'),
                key('The marketing mix is the combination of product, price, place and promotion. A business mixes the four Ps to suit its target customers.', 'Remember'),
              ],
            }),
            pg('g4b-mkt-p2', 'example', 'Research, segmentation and operations', {
              blocks: [
                p('**Market research** collects information about customers and competitors. **Primary research** is new data collected first-hand, such as surveys, interviews, focus groups and observation. **Secondary research** uses data that already exists, such as government statistics, market reports and competitors’ websites.'),
                eg('Choosing the right research', [
                  'A new juice bar wants to know whether shoppers would buy a £3.50 fresh juice at lunchtime.',
                  'Primary research: ask 100 shoppers to taste a sample and complete a short survey. The answers are specific and up to date, but it takes time and effort.',
                  'Secondary research: look up footfall figures for the high street from the council. This is quick and cheap, but it does not say whether people want juice.',
                  'Best choice: use both. Start with secondary data to check the market, then run primary research for the exact question.',
                ], 'Use secondary data for a quick overview, and primary data for answers specific to your idea.'),
                p('**Market segmentation** divides customers into groups, such as by age, income, location or lifestyle. A gym might offer cheap off-peak student memberships, evening classes for workers and gentle daytime sessions for older adults. Each segment gets a marketing mix designed for it.'),
                p('**Operations** is how the business makes its products. **Job production** makes one unique item at a time (a wedding dress). **Batch production** makes a group of identical items together (a batch of bread). **Flow production** makes large numbers of identical items non-stop (bottled water). Operations also include choosing reliable **suppliers** and checking **quality**.'),
                tip('A reliable supplier delivers good materials on time, which reduces delays and waste. A cheap supplier that delivers late can cost a business more in the long run.', 'Exam tip'),
              ],
            }),
            pg('g4b-mkt-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on the marketing mix and operations.',
              questions: [
                mcq('g4b-mkt-p1', 'Which of these is one of the four Ps of the marketing mix?', ['Place', 'Profit', 'Partnership', 'Planning'], 0, 'The four Ps are product, price, place and promotion. Profit and planning are not part of the mix.'),
                multi('g4b-mkt-p2', 'Select ALL the examples of primary market research.', ['A survey the business runs itself', 'A focus group run by the business', 'Government population statistics', 'Watching customers in a shop'], [0, 1, 3], 'Primary research is new data collected first-hand. Government statistics already exist, so they are secondary research.'),
                mcq('g4b-mkt-p3', 'A new phone company sets a low price to attract customers quickly. Which pricing strategy is this?', ['Penetration pricing', 'Premium pricing', 'Competitive pricing', 'Cost-plus pricing'], 0, 'Penetration pricing sets a low price to attract customers quickly when entering a market.'),
                mcq('g4b-mkt-p4', 'A furniture workshop makes one bespoke kitchen at a time for each customer. Which method of production is this?', ['Job production', 'Batch production', 'Flow production', 'Mass production'], 0, 'Job production makes one unique item at a time to meet a customer’s exact needs.'),
              ],
            }),
            pg('g4b-mkt-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4b-mkt-q1', 'Primary market research is data collected first-hand for a specific purpose.', true, 'Primary research is new data collected by the business itself, for example through a survey.'),
                mcq('g4b-mkt-q2', 'A bakery makes only the number of loaves that sold the day before. What is this an example of?', ['Using sales data to plan production', 'Premium pricing', 'Market segmentation', 'Secondary research'], 0, 'The bakery uses its own sales records to plan how much to produce, which reduces waste.'),
                fill('g4b-mkt-q3', 'Checking products against standards at the end of production is called quality [[1]].', [['control']], 'Quality control checks goods against standards, often by sampling at the end of production.'),
              ],
              blocks: [key('Marketing mixes product, price, place and promotion. Primary research is new data; secondary research uses existing data. Operations turn inputs into goods using job, batch or flow production.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Business operations and marketing checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('g4b-mkt-cp1', 'Which of these is secondary market research?', ['A report published by the Office for National Statistics', 'A survey the business runs itself', 'A focus group organised by the business', 'Counting customers in the shop'], 0, 'Secondary research uses data that already exists, such as an official report. The other options are first-hand primary research.'),
          mcq('g4b-mkt-cp2', 'Which element of the marketing mix describes where customers can buy a product?', ['Place', 'Product', 'Price', 'Promotion'], 0, 'Place covers the shops, websites and other channels where customers can buy the product.'),
          multi('g4b-mkt-cp3', 'Select ALL the factors that could be used to segment a market.', ['Age', 'Income', 'Location', 'Number of products sold'], [0, 1, 2], 'Markets are often segmented by age, income, location, gender or lifestyle. The number of products sold is a sales result, not a way to group customers.'),
          written('g4b-mkt-cp4', 'Explain one advantage and one disadvantage of using secondary market research.', 4, [
            { text: 'Advantage: the data already exists, so secondary research is quick and cheap.', accepted: ['quick', 'cheap', 'fast', 'saves time', 'already exists', 'already collected', 'low cost', 'easy'] },
            { text: 'Development: the business can spend the time and money it saves on something else, such as promotion.', accepted: ['spend', 'saves time', 'saves money', 'other things', 'budget', 'promotion', 'start', 'plan'] },
            { text: 'Disadvantage: the data may be out of date or may not be specific to the business.', accepted: ['out of date', 'old', 'not specific', 'not relevant', 'general', 'may not answer', 'does not answer', 'does not fit'] },
            { text: 'Development: the business could make a poor decision if the data does not match its own customers or market.', accepted: ['wrong decision', 'poor decision', 'mistake', 'does not match', 'not match', 'misleading', 'customers', 'market'] },
          ], 'One advantage of secondary research is that it is quick and cheap because the data already exists, so the business can spend its time and money on other things such as promotion. One disadvantage is that the data may be out of date or not specific to the business, so the business could make a poor decision if the data does not match its own customers.', 'Give one advantage with a reason, then one disadvantage with a reason. Use words such as “because” and “so”.', { minWords: 20 }),
          mcq('g4b-mkt-cp5', 'What is the main purpose of quality control?', ['To check that products meet the required standards before customers buy them', 'To set the lowest possible price', 'To divide customers into groups', 'To choose which supplier is cheapest'], 0, 'Quality control checks products against standards, which reduces faults and protects the business’s reputation.'),
        ],
      },
      booster: [
        mcq('g4b-mkt-b1', 'Which pricing strategy adds a set mark-up to the cost of making a product?', ['Cost-plus pricing', 'Penetration pricing', 'Premium pricing', 'Competitive pricing'], 0, 'Cost-plus pricing adds a fixed mark-up to the cost of production to set the price.'),
        mcq('g4b-mkt-b2', 'A sports shop buys boots from a supplier who always delivers on time and in good condition. What is the main benefit?', ['Fewer delays and less waste in the business', 'Higher taxes for the shop', 'Lower quality products for customers', 'More expensive advertising'], 0, 'A reliable supplier keeps production and sales running smoothly, reducing delays and waste.'),
        tf('g4b-mkt-b3', 'Promotion includes advertising, special offers and social media.', true, 'Promotion covers all the ways a business tells customers about its products, including adverts, offers and social media.'),
      ],
    },
    {
      id: 'ks4-business-finance',
      title: 'Finance, human resources and influences',
      strand: 'Finance and people',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Cash-flow forecasts, break-even, profit margins, motivating staff, and how technology, legislation and the economy affect a business.',
      objectives: [
        'Interpret cash-flow data, calculate break-even and calculate profit margins.',
        'Explain how businesses can motivate and organise their employees.',
        'Explain the impact of technology, legislation and the economy on business.',
      ],
      skills: ['Calculating break-even and margins', 'Interpreting cash-flow data', 'Explaining motivation and external influences'],
      specRefs: SPEC_REFS(
        'Theme 2: 2.4 Making financial decisions; 2.5 Making human resource decisions; Theme 1: 1.5 Understanding external influences on business',
        'Theme 2: 2.4 Making financial decisions; 2.5 Making human resource decisions; Theme 1: 1.5 Understanding external influences on business',
      ),
      lessons: [
        {
          id: 'g4b-finance',
          title: 'Finance, people and external influences',
          subtitle: 'Cash flow, break-even, ratios, motivation and the business environment',
          objective: 'Interpret cash-flow forecasts, calculate break-even and profit margins, and explain how people and external influences affect a business.',
          minutes: 11,
          tutorId: 'penny',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Cash flow', meaning: 'The money moving into and out of a business over a period of time.' },
            { term: 'Cash-flow forecast', meaning: 'A month-by-month plan of expected cash inflows and outflows.' },
            { term: 'Break-even', meaning: 'The level of output where total revenue equals total costs, so there is no profit and no loss.' },
            { term: 'Gross profit margin', meaning: 'Gross profit as a percentage of revenue: (gross profit ÷ revenue) × 100%.' },
            { term: 'Motivation', meaning: 'The reasons why employees work hard and want to do a good job.' },
            { term: 'Legislation', meaning: 'Laws made by government that businesses must follow.' },
          ],
          flashcards: [
            fc('Give the break-even formula.', 'Break-even output = fixed costs ÷ (selling price per unit − variable cost per unit).'),
            fc('How do you calculate net cash flow?', 'Total cash inflows − total cash outflows.'),
            fc('Name two non-financial ways to motivate staff.', 'Any two of: praise, teamwork, more responsibility, training, promotion, job security.'),
          ],
          pages: [
            pg('g4b-fin-p1', 'teach', 'Cash flow and break-even', {
              tutorLine: 'I’m Penny! A profitable business can still run out of cash if money comes in at the wrong time. Let’s learn how to predict that and how to work out break-even.',
              blocks: [
                p('**Cash flow** is the money moving into and out of a business over a period of time. Money coming in is an **inflow** (sales, loans, money from selling an asset). Money going out is an **outflow** (rent, wages, materials, loan repayments).'),
                p('A **cash-flow forecast** predicts inflows and outflows month by month. It helps a business spot months when cash may run short, so it can arrange an overdraft or delay spending. **Net cash flow = total inflows − total outflows**, and **closing balance = opening balance + net cash flow**.'),
                table(['Item', 'January (£)', 'February (£)'], [
                  ['Opening balance', '1,000', '1,500'],
                  ['Cash inflows', '4,000', '4,800'],
                  ['Cash outflows', '3,500', '4,300'],
                  ['Net cash flow (inflows − outflows)', '500', '500'],
                  ['Closing balance (opening + net)', '1,500', '2,000'],
                ]),
                p('**Break-even** is the level of output where total revenue equals total costs, so the business makes neither a profit nor a loss. Each sale provides a **contribution** towards the fixed costs: contribution per unit = selling price per unit − variable cost per unit.'),
                key('Break-even output = fixed costs ÷ (selling price per unit − variable cost per unit).', 'Formula'),
                tip('If the question asks for break-even revenue, multiply the break-even output by the selling price.', 'Exam tip'),
              ],
            }),
            pg('g4b-fin-p2', 'example', 'Break-even, margins, people and influences', {
              blocks: [
                eg('Break-even for a candle maker', [
                  'Fixed costs: £600 per month. Selling price per candle: £8. Variable cost per candle: £5.',
                  'Contribution per candle = £8 − £5 = £3. This is the amount each sale puts towards the fixed costs.',
                  'Break-even output = £600 ÷ £3 = 200 candles per month.',
                  'Check: 200 × £8 = £1,600 revenue. Total cost = £600 + (200 × £5 = £1,000) = £1,600. Profit = £0, so 200 candles is break-even.',
                ], '200 candles per month.'),
                p('Two ratios help compare performance over time or against rivals:'),
                table(['Ratio', 'Formula', 'What it shows'], [
                  ['Gross profit margin', '(gross profit ÷ revenue) × 100%', 'The profit left after the cost of the goods sold, as a share of revenue'],
                  ['Net profit margin', '(net profit ÷ revenue) × 100%', 'The profit left after all expenses, as a share of revenue'],
                ]),
                eg('Calculating margins for a café', [
                  'Revenue is £20,000, gross profit is £8,000 and net profit is £2,000.',
                  'Gross profit margin = (8,000 ÷ 20,000) × 100% = 40%.',
                  'Net profit margin = (2,000 ÷ 20,000) × 100% = 10%.',
                  'For every £1 of sales, the café keeps 10p as net profit. A higher margin means more profit from each £1 of sales.',
                ], 'Gross profit margin 40%; net profit margin 10%.'),
                p('**Human resources**: staff are motivated by fair pay, job security, promotion and training. Non-financial methods, such as praise, teamwork and giving staff more responsibility, can motivate just as well. Motivated staff are more productive and less likely to leave.'),
                p('**External influences**: technology (online selling, automation), legislation (consumer protection, health and safety, employment law) and the economy (interest rates, inflation, unemployment, exchange rates) can raise costs or change demand.'),
              ],
            }),
            pg('g4b-fin-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on finance, people and external influences. Show your working for the calculations.',
              questions: [
                mcq('g4b-fin-p1', 'What is the break-even output if fixed costs are £900, the selling price is £12 and the variable cost per unit is £7?', ['180 units', '100 units', '75 units', '1,800 units'], 0, 'Contribution per unit = £12 − £7 = £5. Break-even output = £900 ÷ £5 = 180 units.'),
                num('g4b-fin-p2', 'A business has revenue of £40,000 and gross profit of £10,000. What is its gross profit margin as a percentage? Enter the number only.', 25, 'Gross profit margin = (gross profit ÷ revenue) × 100% = (10,000 ÷ 40,000) × 100% = 25%.', { unit: '%', hint: 'Divide gross profit by revenue, then multiply by 100.' }),
                mcq('g4b-fin-p3', 'Which of these is a non-financial way to motivate staff?', ['Giving public praise and more responsibility', 'Raising hourly pay', 'Paying a Christmas bonus', 'Offering a company car'], 0, 'Praise and responsibility cost little money and are non-financial motivators. Pay, bonuses and company cars are financial rewards.'),
                multi('g4b-fin-p4', 'Select ALL the external influences that could increase a business’s costs.', ['A rise in the National Minimum Wage set by law', 'Higher interest rates on a business loan', 'New health and safety rules that need extra training', 'A business deciding to change its logo'], [0, 1, 2], 'A legal pay rise, higher interest rates and new safety rules are external influences that raise costs. Changing a logo is the business’s own choice.'),
              ],
            }),
            pg('g4b-fin-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4b-fin-q1', 'A cash-flow forecast helps a business predict months when cash might run short.', true, 'A cash-flow forecast shows expected inflows and outflows month by month, so the business can plan ahead.'),
                mcq('g4b-fin-q2', 'A bakery sells 500 loaves at £2 each. Its total costs are £800. What is its profit?', ['£200', '£1,000', '£1,300', '£300'], 0, 'Revenue = 500 × £2 = £1,000. Profit = £1,000 − £800 = £200.'),
                mcq('g4b-fin-q3', 'Which of these is an example of legislation affecting a business?', ['A law requiring all staff to be paid at least the National Minimum Wage', 'A competitor lowering its prices', 'A business choosing a new supplier', 'A customer posting a review online'], 0, 'Legislation means laws made by government. The National Minimum Wage is set by law.'),
              ],
              blocks: [key('Cash-flow forecasts predict cash shortages. Break-even output = fixed costs ÷ (price − variable cost per unit). Higher margins mean more profit from each £1 of sales. Technology, legislation and the economy are external influences.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Finance, people and influences checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          num('g4b-fin-cp1', 'A business has fixed costs of £1,200, a selling price of £15 and variable costs of £9 per unit. What is its break-even output?', 200, 'Contribution per unit = £15 − £9 = £6. Break-even output = £1,200 ÷ £6 = 200 units.', { hint: 'First work out the contribution per unit.' }),
          mcq('g4b-fin-cp2', 'What does a net profit margin of 8% mean?', ['The business keeps 8p of net profit for every £1 of sales', 'The business made 8% more sales than last year', 'The business’s costs are 8% of revenue', 'The business has 8% of the market'], 0, 'Net profit margin = (net profit ÷ revenue) × 100%. A margin of 8% means 8p of every £1 of sales is net profit.'),
          mcq('g4b-fin-cp3', 'Which of these is most likely to reduce staff motivation?', ['Ignoring staff ideas and offering no training', 'Praising good work in team meetings', 'Offering a clear route to promotion', 'Paying a fair wage'], 0, 'Ignoring ideas and providing no training makes staff feel undervalued and is likely to reduce motivation.'),
          written('g4b-fin-cp4', 'Explain one way a rise in interest rates might affect a small business.', 2, [
            { text: 'Borrowing becomes more expensive, so loan and overdraft interest payments rise, which increases costs.', accepted: ['more expensive to borrow', 'loan repayments', 'interest on loans', 'cost of borrowing', 'higher interest', 'borrowing', 'repayments', 'overdraft', 'loans'] },
            { text: 'Customers may spend less, so demand for the business’s products could fall and sales decrease.', accepted: ['demand falls', 'demand could fall', 'spend less', 'less spending', 'lower sales', 'sales fall', 'sales decrease', 'customers spend less', 'demand', 'sales'] },
          ], 'A rise in interest rates makes borrowing more expensive, so the business pays more interest on its loans or overdraft, which increases its costs. Customers may also spend less, so demand for the business’s products could fall and sales may decrease.', 'Link the interest rate rise to either costs (borrowing) or demand (customers spending less).', { hint: 'Think about loans and about customers.' }),
          mcq('g4b-fin-cp5', 'What is the formula for break-even output?', ['Fixed costs ÷ (selling price per unit − variable cost per unit)', 'Total revenue − total costs', 'Fixed costs + variable costs', 'Profit ÷ revenue × 100'], 0, 'Break-even output = fixed costs ÷ contribution per unit, where contribution = selling price − variable cost per unit.'),
        ],
      },
      booster: [
        num('g4b-fin-b1', 'A business has fixed costs of £500 and a contribution of £4 per unit. What is its break-even output?', 125, 'Break-even output = fixed costs ÷ contribution per unit = £500 ÷ £4 = 125 units.'),
        mcq('g4b-fin-b2', 'Which of these is a financial method of motivating staff?', ['A bonus for meeting a sales target', 'A thank-you note from the manager', 'A team-building day', 'More interesting tasks'], 0, 'A bonus is money paid for good work, so it is a financial method. The other options are non-financial.'),
        tf('g4b-fin-b3', 'Legislation can force a business to change how it treats its employees and customers.', true, 'Laws on employment, health and safety and consumer protection set rules that businesses must follow.'),
      ],
    },
  ],
});
