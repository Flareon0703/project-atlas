import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Northern Ireland GCSE: Mathematics, English Language, Biology, Chemistry and Physics. */
export const expN5: TopicExpansion[] = [
  {
    courseId: 'ni-ks4-maths',
    topic: {
      id: 'ni-gcse-number',
      title: 'Number and algebra',
      strand: 'Number, algebra and graphs',
      yearHint: 'Years 11–12',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use index laws and standard form, solve equations and inequalities, and read straight-line graphs.',
      objectives: ['Use number operations, indices and standard form.', 'Solve equations and inequalities and work with graphs.'],
      lessons: [
        {
          id: 'xl-ni-gcse-number',
          title: 'Indices, standard form and equations',
          subtitle: 'Working with powers and solving for x',
          objective: 'Apply the index laws, write numbers in standard form, and solve linear equations and inequalities.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Index', meaning: 'The small raised number that shows how many times a base is multiplied by itself.' },
            { term: 'Standard form', meaning: 'A number written as A × 10ⁿ, where A is between 1 and 10.' },
            { term: 'Inequality', meaning: 'A statement that compares two expressions, using <, >, ≤ or ≥.' },
          ],
          flashcards: [
            fc('What is 2³ × 2⁴ as a single power?', '2⁷. Add the indices when the bases are the same.'),
            fc('Write 0.0056 in standard form.', '5.6 × 10⁻³.'),
          ],
          pages: [
            pg('ni-gcse-number-1', 'teach', 'Powers, standard form and equations', {
              tutorLine: 'Hi, I am Felix. Let us simplify powers, write very large and small numbers, and solve for x.',
              blocks: [
                p('**Index laws** help you simplify powers with the same base. When you multiply, add the indices. When you divide, subtract them. When you raise a power to a power, multiply the indices. Remember that a⁰ = 1 for any non-zero a, and a⁻ⁿ = 1/aⁿ.'),
                table(['Rule', 'Example'], [
                  ['aᵐ × aⁿ = aᵐ⁺ⁿ', '2³ × 2⁴ = 2⁷'],
                  ['aᵐ ÷ aⁿ = aᵐ⁻ⁿ', '5⁶ ÷ 5² = 5⁴'],
                  ['(aᵐ)ⁿ = aᵐⁿ', '(3²)³ = 3⁶'],
                  ['a⁰ = 1 and a⁻ⁿ = 1/aⁿ', '7⁰ = 1 and 2⁻³ = 1/8'],
                ]),
                p('**Standard form** writes a number as A × 10ⁿ, where A is between 1 and 10. For example, 3,400 = 3.4 × 10³ and 0.0072 = 7.2 × 10⁻³. On a straight-line graph y = mx + c, the gradient is m and the y-intercept is c.'),
                key('To solve an equation or inequality, do the same to both sides until the letter is alone. Reverse the inequality sign if you multiply or divide by a negative number.', 'Solving'),
                tip('A common mistake is to add the indices when the bases are different. 2³ × 3⁴ cannot be simplified using the index laws.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-number-2', 'example', 'Working it out', {
              blocks: [
                eg('Simplify 2⁵ × 2³ ÷ 2⁴', ['Multiply: add the indices. 2⁵ × 2³ = 2⁸.', 'Divide: subtract the indices. 2⁸ ÷ 2⁴ = 2⁴.', '2⁴ = 2 × 2 × 2 × 2 = 16.'], '16'),
                eg('Solve 3x − 5 = 16', ['Add 5 to both sides: 3x = 21.', 'Divide both sides by 3: x = 7.', 'Check: 3 × 7 − 5 = 21 − 5 = 16.'], 'x = 7'),
                tip('Always check an equation solution by putting it back into the original equation.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-number-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-number-p1', 'What is 2³ × 2²?', ['2⁵', '2⁶', '4⁵', '2¹'], 0, 'When you multiply powers with the same base, add the indices: 2³ × 2² = 2⁵.'),
                tf('xq-ni-gcse-number-p2', '0.0045 written in standard form is 4.5 × 10⁻³.', true, '0.0045 = 4.5 ÷ 1000, and dividing by 1000 gives a power of 10⁻³.'),
                fill('xq-ni-gcse-number-p3', 'Solve x + 7 = 12. x = [[1]]', [['5']], 'Subtract 7 from both sides: x = 12 − 7 = 5.'),
              ],
            }),
            pg('ni-gcse-number-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-number-q1', 'Which is the solution of 4x + 3 = 19?', ['x = 5', 'x = 4', 'x = 16', 'x = 6.5'], 1, 'Subtract 3: 4x = 16. Divide by 4: x = 4.'),
                order('xq-ni-gcse-number-q2', 'Put these steps for solving 5x − 2 > 13 in order.', ['Divide both sides by 5 to get x > 3', 'Add 2 to both sides to get 5x > 15', 'Start with 5x − 2 > 13'], [2, 1, 0], 'Start with the inequality, add 2 to both sides, then divide by 5. Dividing by a positive number keeps the sign the same.'),
                fill('xq-ni-gcse-number-q3', 'Write 7,200 in standard form: [[1]] × 10³.', [['7.2']], '7,200 = 7.2 × 1000, and 1000 = 10³, so 7,200 = 7.2 × 10³.'),
              ],
              blocks: [key('Use index laws for powers of the same base, write numbers as A × 10ⁿ, and keep equations balanced.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Number and algebra',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-number-c1', 'Simplify (3²)³.', ['3⁵', '3⁶', '9⁵', '3⁸'], 1, 'When a power is raised to a power, multiply the indices: 3²ˣ³ = 3⁶.'),
          tf('xq-ni-gcse-number-c2', 'When you divide both sides of an inequality by −2, the inequality sign stays the same.', false, 'Dividing or multiplying by a negative number reverses the inequality sign.'),
          order('xq-ni-gcse-number-c3', 'Put these numbers in order from smallest to largest.', ['3.1 × 10²', '2.9 × 10³', '1.5 × 10⁻¹', '4.0 × 10¹'], [2, 3, 0, 1], '1.5 × 10⁻¹ = 0.15, 4.0 × 10¹ = 40, 3.1 × 10² = 310 and 2.9 × 10³ = 2900.'),
          fill('xq-ni-gcse-number-c4', 'Solve 2(x + 3) = 14. x = [[1]]', [['4']], 'Expand the brackets: 2x + 6 = 14. Subtract 6: 2x = 8. Divide by 2: x = 4.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-number-b1', 'What is the value of 5⁰?', ['0', '1', '5', '50'], 1, 'Any non-zero number raised to the power 0 is equal to 1.'),
        fill('xq-ni-gcse-number-b2', 'Solve 3x = 21. x = [[1]]', [['7']], 'Divide both sides by 3: x = 21 ÷ 3 = 7.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-maths',
    topic: {
      id: 'ni-gcse-geometry',
      title: 'Geometry, measures and trigonometry',
      strand: 'Geometry and measures',
      yearHint: 'Years 11–12',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use angle facts, circle theorems, Pythagoras and trigonometry, and find areas and volumes.',
      objectives: ['Use angle facts, circle theorems and trigonometry.', 'Calculate areas, surface areas and volumes.'],
      lessons: [
        {
          id: 'xl-ni-gcse-geometry',
          title: 'Angles, circles and trigonometry',
          subtitle: 'Angle facts, circle theorems and right-angled triangles',
          objective: 'Use angle facts and circle theorems, apply Pythagoras and trigonometric ratios, and work out areas and volumes.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hypotenuse', meaning: 'The longest side of a right-angled triangle, opposite the right angle.' },
            { term: 'Opposite side', meaning: 'The side directly across from the angle you are working with.' },
            { term: 'Prism', meaning: 'A solid with the same cross-section all the way along its length.' },
          ],
          flashcards: [
            fc('What is Pythagoras’ theorem?', 'a² + b² = c², where c is the hypotenuse.'),
            fc('What are the three trigonometric ratios?', 'sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent.'),
          ],
          pages: [
            pg('ni-gcse-geometry-1', 'teach', 'Angle facts and trigonometry', {
              tutorLine: 'I am Felix. Let us work with angles, circles and right-angled triangles, then measure areas and volumes.',
              blocks: [
                p('**Angle facts:** angles on a straight line add up to 180°, angles around a point add up to 360°, and the angles in a triangle add up to 180°. **Circle theorems** include: the angle at the centre is twice the angle at the circumference subtended by the same arc, and the angle in a semicircle is 90°.'),
                p('For **right-angled triangles**, use Pythagoras: a² + b² = c², where c is the hypotenuse. For angles, use **SOH CAH TOA**: sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, tan θ = opposite ÷ adjacent. Label the sides from the angle you are using.'),
                table(['Shape', 'Formula'], [
                  ['Rectangle', 'area = length × width'],
                  ['Triangle', 'area = ½ × base × height'],
                  ['Circle', 'area = πr², circumference = 2πr'],
                  ['Prism or cylinder', 'volume = area of cross-section × length'],
                ]),
                key('In a right-angled triangle, always label the hypotenuse, the side opposite the angle and the side adjacent to the angle before you choose a ratio.', 'Remember'),
                tip('A common mistake is to call the slanted side the adjacent side. The adjacent side is one of the two sides that meet at the right angle.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-geometry-2', 'example', 'Working it out', {
              blocks: [
                eg('Find the hypotenuse of a right-angled triangle with legs 6 cm and 8 cm.', ['Use Pythagoras: c² = a² + b².', 'c² = 6² + 8² = 36 + 64 = 100.', 'c = √100 = 10.'], '10 cm'),
                eg('A right-angled triangle has an opposite side of 5 cm and a hypotenuse of 10 cm. Find angle x.', ['You know the opposite side and the hypotenuse, so use sin.', 'sin x = 5 ÷ 10 = 0.5.', 'x = sin⁻¹(0.5) = 30°.'], '30°'),
                tip('Write the formula first, then substitute the numbers, then give the unit.', 'Exam tip'),
              ],
            }),
            pg('ni-gcse-geometry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-geometry-p1', 'Work out the area of a circle with radius 5 cm. Use π = 3.14.', ['15.7 cm²', '31.4 cm²', '78.5 cm²', '157 cm²'], 2, 'Area = πr² = 3.14 × 5² = 3.14 × 25 = 78.5 cm².'),
                tf('xq-ni-gcse-geometry-p2', 'In a right-angled triangle, the hypotenuse is the side opposite the right angle.', true, 'The hypotenuse is always the longest side and lies opposite the 90° angle.'),
                fill('xq-ni-gcse-geometry-p3', 'Angles on a straight line add up to [[1]] degrees.', [['180']], 'A straight line makes a half turn, which is 180°.'),
              ],
            }),
            pg('ni-gcse-geometry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-geometry-q1', 'An angle at the centre of a circle is 110°. What is the angle at the circumference subtended by the same arc?', ['110°', '55°', '220°', '70°'], 1, 'The angle at the centre is twice the angle at the circumference, so the angle at the circumference is 110° ÷ 2 = 55°.'),
                match('xq-ni-gcse-geometry-q2', 'Match each solid to its volume formula.', ['Cuboid', 'Cylinder', 'Prism'], ['area of cross-section × length', 'length × width × height', 'πr²h'], [1, 2, 0], 'A cuboid has volume length × width × height, a cylinder has volume πr²h, and any prism has volume area of cross-section × length.'),
                fill('xq-ni-gcse-geometry-q3', 'A right-angled triangle has legs of 3 cm and 4 cm. The hypotenuse is [[1]] cm.', [['5']], 'c² = 3² + 4² = 9 + 16 = 25, so c = √25 = 5 cm.'),
              ],
              blocks: [key('Use angle facts and circle theorems, Pythagoras for sides, and SOH CAH TOA for angles in right-angled triangles.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Geometry, measures and trigonometry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-geometry-c1', 'In a right-angled triangle the opposite side is 4 cm and the adjacent side is 4 cm. What is angle x, given tan x = opposite ÷ adjacent?', ['30°', '45°', '60°', '90°'], 1, 'tan x = 4 ÷ 4 = 1, and the angle whose tangent is 1 is 45°.'),
          tf('xq-ni-gcse-geometry-c2', 'The angle in a semicircle is 90°.', true, 'An angle at the circumference made by a diameter is always a right angle.'),
          order('xq-ni-gcse-geometry-c3', 'Put these volumes in order from smallest to largest.', ['1 m³', '1 cm³', '1 litre (1000 cm³)', '1 mm³'], [3, 1, 2, 0], '1 mm³ is smallest, then 1 cm³, then 1 litre (1000 cm³), then 1 m³ (1,000,000 cm³).'),
          fill('xq-ni-gcse-geometry-c4', 'Angles around a point add up to [[1]] degrees.', [['360']], 'A full turn around a point is 360°.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-geometry-b1', 'What is the area of a rectangle 6 cm by 4 cm?', ['10 cm²', '20 cm²', '24 cm²', '28 cm²'], 2, 'Area = length × width = 6 × 4 = 24 cm².'),
        fill('xq-ni-gcse-geometry-b2', 'A circle has diameter 10 cm. Using π = 3.14, its circumference is [[1]] cm.', [['31.4']], 'Circumference = π × diameter = 3.14 × 10 = 31.4 cm.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-maths',
    topic: {
      id: 'ni-gcse-handling',
      title: 'Handling data and probability',
      strand: 'Handling data',
      yearHint: 'Years 11–12',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare data sets with averages and range, and find probabilities of single and combined events.',
      objectives: ['Interpret and compare statistical data.', 'Calculate probabilities of combined events.'],
      lessons: [
        {
          id: 'xl-ni-gcse-handling',
          title: 'Averages, spread and probability',
          subtitle: 'Summarising data and calculating chance',
          objective: 'Find the mean, median, mode and range, compare data sets, and calculate probabilities of combined events.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mean', meaning: 'The total of all the values divided by how many values there are.' },
            { term: 'Median', meaning: 'The middle value when the data are put in order.' },
            { term: 'Range', meaning: 'The largest value minus the smallest value.' },
          ],
          flashcards: [
            fc('How do you find the range of a data set?', 'Largest value minus smallest value.'),
            fc('For independent events A and B, what is P(A and B)?', 'P(A) × P(B).'),
          ],
          pages: [
            pg('ni-gcse-handling-1', 'teach', 'Averages and probability', {
              tutorLine: 'I am Felix. Let us summarise data sets and work out the chance of events happening together.',
              blocks: [
                p('To describe a data set, use an **average** and a measure of spread. The **mean** is the total divided by how many values there are. The **median** is the middle value when the data are in order. The **mode** is the most common value. The **range** is the largest value minus the smallest.'),
                table(['Average', 'How to find it', 'Best used when'], [
                  ['Mean', 'Add all values, divide by how many', 'Data are fairly spread out with no extreme values'],
                  ['Median', 'Put in order, pick the middle', 'There are outliers or extreme values'],
                  ['Mode', 'Most frequent value', 'The data are categories or you want the most popular'],
                ]),
                p('**Probability** measures how likely an event is, from 0 (impossible) to 1 (certain). For equally likely outcomes, P(event) = number of favourable outcomes ÷ total number of outcomes. The probabilities of an event happening and not happening add up to 1.'),
                key('For independent events, P(A and B) = P(A) × P(B). For mutually exclusive events, which cannot happen together, P(A or B) = P(A) + P(B).', 'Combined events'),
                tip('A common mistake is to multiply probabilities of mutually exclusive events. If the events cannot both happen, add the probabilities instead.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-handling-2', 'example', 'Working it out', {
              blocks: [
                eg('Find the mean, median, mode and range of 2, 3, 3, 6, 11.', ['Mean = (2 + 3 + 3 + 6 + 11) ÷ 5 = 25 ÷ 5 = 5.', 'In order, the middle value is 3, so the median is 3.', 'The mode is 3 (it appears most) and the range is 11 − 2 = 9.'], 'Mean 5, median 3, mode 3, range 9'),
                eg('A fair coin is flipped twice. Find the probability of two heads.', ['Each flip is independent, and P(head) = 1/2.', 'P(two heads) = 1/2 × 1/2.', '= 1/4.'], '1/4'),
                tip('Always put the data in order before finding the median.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-handling-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-handling-p1', 'Find the median of 7, 2, 9, 4, 5.', ['4', '5', '6', '7'], 1, 'In order the data are 2, 4, 5, 7, 9. The middle value is 5.'),
                tf('xq-ni-gcse-handling-p2', 'The probability of an event happening and the probability of it not happening add up to 1.', true, 'The event either happens or it does not, so the two probabilities add up to 1.'),
                fill('xq-ni-gcse-handling-p3', 'A fair six-sided die is rolled once. P(rolling a 3) = [[1]] (write as a fraction a/b).', [['1/6']], 'There is 1 favourable outcome (a 3) out of 6 equally likely outcomes, so the probability is 1/6.'),
              ],
            }),
            pg('ni-gcse-handling-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-handling-q1', 'A bag has 4 red, 3 blue and 5 green sweets. One sweet is picked at random. What is P(blue)?', ['3/12', '4/12', '5/12', '3/9'], 0, 'There are 3 blue sweets out of 12 sweets in total, so P(blue) = 3/12 (which simplifies to 1/4).'),
                match('xq-ni-gcse-handling-q2', 'Match each average to its meaning.', ['Mean', 'Median', 'Mode'], ['The middle value when the data are ordered', 'The value that appears most often', 'The total divided by how many values there are'], [2, 0, 1], 'The mean is the total divided by the number of values, the median is the middle value in order, and the mode is the most frequent value.'),
                fill('xq-ni-gcse-handling-q3', 'Two fair coins are flipped. P(one head and one tail) = [[1]] (as a fraction).', [['1/2', '2/4']], 'The outcomes are HH, HT, TH and TT. Two of the four outcomes have one head and one tail, so the probability is 2/4 = 1/2.'),
              ],
              blocks: [key('Use the mean, median, mode and range to compare data, and multiply probabilities for independent events.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Handling data and probability',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-handling-c1', 'The range of 4, 8, 15, 10 and 3 is:', ['5', '11', '12', '15'], 2, 'Range = largest − smallest = 15 − 3 = 12.'),
          tf('xq-ni-gcse-handling-c2', 'Relative frequency from an experiment always gives exactly the theoretical probability.', false, 'Relative frequency is an estimate. It usually gets closer to the theoretical probability as the number of trials increases.'),
          order('xq-ni-gcse-handling-c3', 'Put these probabilities in order from least likely to most likely.', ['0.3', '1/4', '0.5', '1/10'], [3, 1, 0, 2], '1/10 = 0.1, 1/4 = 0.25, 0.3 is 0.3, and 0.5 is 0.5.'),
          fill('xq-ni-gcse-handling-c4', 'If P(rain) = 0.3, the probability that it will not rain is [[1]].', [['0.7']], 'The two probabilities add up to 1, so P(no rain) = 1 − 0.3 = 0.7.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-handling-b1', 'What is the mode of 1, 2, 2, 5, 7?', ['1', '2', '5', '7'], 1, 'The mode is the most frequent value. The number 2 appears twice, more often than any other value.'),
        fill('xq-ni-gcse-handling-b2', 'A fair die is rolled once. P(even) = [[1]] (as a fraction a/b).', [['1/2', '3/6']], 'The even numbers on a die are 2, 4 and 6: 3 outcomes out of 6, so P(even) = 3/6 = 1/2.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-english',
    topic: {
      id: 'ni-gcse-eng-reading',
      title: 'Reading and analysing texts',
      strand: 'Reading',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse language, structure and form in fiction and non-fiction, and compare texts with evidence.',
      objectives: ['Analyse language, structure and form in literary and non-fiction texts.', 'Compare texts and evaluate writers’ craft.'],
      lessons: [
        {
          id: 'xl-ni-gcse-eng-reading',
          title: 'Analysing language, structure and form',
          subtitle: 'Techniques, effects and comparison',
          objective: 'Identify language and structural techniques, explain their effect on the reader, and compare two texts with evidence.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Technique', meaning: 'A deliberate way a writer uses language for effect, such as a simile or a metaphor.' },
            { term: 'Structure', meaning: 'How a text is organised from its opening to its ending.' },
            { term: 'Tone', meaning: 'The writer’s attitude or feeling in the writing, shown through word choice.' },
          ],
          flashcards: [
            fc('What four steps make a strong analysis point?', 'Quote, name the technique, explain the effect, link to purpose or audience.'),
            fc('What is a simile?', 'A comparison that uses like or as.'),
          ],
          pages: [
            pg('ni-gcse-eng-reading-1', 'teach', 'Reading closely', {
              tutorLine: 'I am Lex. Good readers notice how writers choose words and shape texts to make us think and feel.',
              blocks: [
                p('To **analyse** a text, quote a short phrase, name the technique and explain the **effect** on the reader. Link every point to the writer’s **purpose** and **audience**.'),
                table(['Technique', 'What it does', 'Example'], [
                  ['Simile', 'Compares using like or as', 'as quiet as a mouse'],
                  ['Metaphor', 'Says one thing is another', 'her smile was sunshine'],
                  ['Personification', 'Gives human qualities to things', 'the wind clawed at the shutters'],
                  ['Alliteration', 'Repeats the same sound at the start of nearby words', 'the busy bees buzzed'],
                ]),
                p('**Structure** is how a text is organised: its opening, turning point, paragraph lengths and ending. **Form** is the type of text, such as an article, speech, letter or poem. Short sentences can build tension, and repeated phrases can stress an idea. When you **compare** texts, compare purpose, audience, language and structure, and use connectives such as whereas, similarly and in contrast.'),
                key('A strong analysis point follows this pattern: quote → technique → effect → link to purpose or audience.', 'Remember'),
                tip('A common mistake is to name a technique and stop. The marks come from explaining what it makes the reader think or feel.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-eng-reading-2', 'example', 'Quoting and explaining', {
              blocks: [
                eg('Analyse “The wind clawed at the shutters.”', ['Quote: “clawed at the shutters”.', 'Technique: personification – the wind is given claws.', 'Effect: it makes the wind seem fierce and threatening, as if it is attacking the house.'], 'Personification creates a threatening, attacking wind.'),
                eg('Why might a writer open a speech with a rhetorical question?', ['A rhetorical question does not need an answer.', 'It makes the audience think about the topic.', 'It draws the audience in and raises curiosity about what comes next.'], 'It engages the audience and makes them think.'),
                tip('Use the stem “This suggests… because…” to push your explanation further.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-eng-reading-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-eng-reading-p1', '“Her smile was sunshine on a rainy day.” Which technique is used?', ['Simile', 'Metaphor', 'Alliteration', 'Onomatopoeia'], 1, 'The smile is said to be sunshine, without using like or as, so this is a metaphor.'),
                tf('xq-ni-gcse-eng-reading-p2', 'A simile compares two things using the words like or as.', true, 'Similes make a comparison using like or as, for example “as quiet as a mouse”.'),
                fill('xq-ni-gcse-eng-reading-p3', 'A comparison that uses like or as is called a [[1]].', [['simile']], 'A simile compares two things using like or as.'),
              ],
            }),
            pg('ni-gcse-eng-reading-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-eng-reading-q1', 'Why might a writer use a one-word sentence in a tense moment?', ['To slow the story down', 'To create impact and tension', 'To explain a complex idea', 'To add extra detail'], 1, 'A short, sudden sentence speeds up the pace and creates impact or tension.'),
                match('xq-ni-gcse-eng-reading-q2', 'Match each term to its meaning.', ['Alliteration', 'Structure', 'Tone'], ['How a text is organised from opening to ending', 'The writer’s attitude or feeling in the writing', 'The repetition of the same sound at the start of nearby words'], [2, 0, 1], 'Alliteration repeats the same sound at the start of nearby words, structure is how the text is organised, and tone is the writer’s attitude.'),
                fill('xq-ni-gcse-eng-reading-q3', 'The writer’s attitude towards the subject, shown through their choice of words, is called [[1]].', [['tone']], 'Tone is the writer’s attitude or feeling in the writing.'),
              ],
              blocks: [key('Quote → technique → effect → link. When you compare texts, compare purpose, audience, language and structure.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Reading and analysing texts',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-eng-reading-c1', 'What should come straight after quoting the exact words in an analysis?', ['Explain the effect on the reader', 'Name the technique used', 'Copy the whole paragraph', 'Give your personal opinion only'], 1, 'The steps are: quote, name the technique, then explain the effect on the reader.'),
          tf('xq-ni-gcse-eng-reading-c2', 'In a comparison, the connective “whereas” shows a difference.', true, '“Whereas” links two ideas by showing how they differ.'),
          match('xq-ni-gcse-eng-reading-c3', 'Match each form to its usual purpose.', ['Newspaper article', 'Speech', 'Letter of complaint'], ['To persuade a reader to change their mind', 'To inform readers about a current event', 'To present ideas clearly to an audience'], [1, 2, 0], 'An article informs readers about events, a speech presents ideas to an audience, and a letter of complaint tries to persuade the reader to act or change.'),
          order('xq-ni-gcse-eng-reading-c4', 'Put these steps of a strong analysis paragraph in order.', ['Explain the effect on the reader', 'Quote the exact words', 'Link to the writer’s purpose', 'Name the technique'], [1, 3, 0, 2], 'Quote the words, name the technique, explain the effect, then link to the writer’s purpose.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-eng-reading-b1', 'Which is an example of alliteration?', ['The busy bees buzzed', 'As brave as a lion', 'The sun smiled on us', 'A mountain of work'], 0, '“The busy bees buzzed” repeats the same “b” sound at the start of nearby words.'),
        fill('xq-ni-gcse-eng-reading-b2', 'Giving non-human things human qualities is called [[1]].', [['personification']], 'Personification gives human qualities to non-human things.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-english',
    topic: {
      id: 'ni-gcse-eng-writing',
      title: 'Writing and spoken language',
      strand: 'Writing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Write accurately for purpose and audience, organise paragraphs, and take part in spoken language tasks.',
      objectives: ['Write accurately and effectively for purpose and audience.', 'Take part in spoken language activities.'],
      lessons: [
        {
          id: 'xl-ni-gcse-eng-writing',
          title: 'Writing with purpose and speaking with confidence',
          subtitle: 'Purpose, audience, paragraphs and accuracy',
          objective: 'Choose language to suit purpose and audience, structure paragraphs around topic sentences, use persuasive techniques, and present ideas clearly in speech.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Purpose', meaning: 'The reason a writer writes, such as to persuade, inform, describe or entertain.' },
            { term: 'Audience', meaning: 'The person or group the writer is writing for.' },
            { term: 'Register', meaning: 'The style of language used, from formal to informal.' },
          ],
          flashcards: [
            fc('Name three persuasive techniques.', 'For example: rule of three, a rhetorical question and direct address.'),
            fc('What is a topic sentence?', 'The sentence that states the main idea of a paragraph, usually near its start.'),
          ],
          pages: [
            pg('ni-gcse-eng-writing-1', 'teach', 'Purpose, audience and structure', {
              tutorLine: 'I am Lex. Good writers and speakers always know why they are communicating and who is listening.',
              blocks: [
                p('Before you write, decide on your **purpose** (to persuade, inform, describe or entertain) and your **audience**. Both shape your vocabulary, tone and sentence structure. A formal letter needs a formal **register** with no slang or contractions.'),
                table(['Purpose', 'What the writer tries to do'], [
                  ['Describe', 'Create a vivid picture using the five senses'],
                  ['Argue', 'Put forward a point of view with reasons and evidence'],
                  ['Inform', 'Explain facts clearly to the reader'],
                  ['Entertain', 'Engage the reader with story, character or humour'],
                ]),
                ul(['**Paragraphs:** start with a topic sentence, give evidence, explain it, then link to the next point.', '**Sentence variety:** mix short and long sentences for effect.', '**Show, don’t tell:** describe actions and details instead of naming a feeling.', '**Spoken language:** signpost your points (“First…”, “Another point…”), speak clearly and finish with a short summary.']),
                key('Every paragraph needs a topic sentence, evidence or an example, an explanation, and a link.', 'Paragraphs'),
                tip('A common mistake is using an apostrophe in a plural word, such as writing “two dog’s” when you mean “two dogs”. Apostrophes show possession or a contraction.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-eng-writing-2', 'example', 'Working it out', {
              blocks: [
                eg('Rewrite “She was angry” using show, don’t tell.', ['Describe how anger looks and sounds.', 'Write: “Her fists clenched and her voice turned to ice.”', 'The reader works out the feeling from the actions.'], '“Her fists clenched and her voice turned to ice.”'),
                eg('Make this sentence persuasive: “You should recycle more.”', ['Use direct address to speak to the reader as “you”.', 'Add the rule of three: reduce, reuse, recycle.', '“Reduce, reuse and recycle today — our planet needs you.”'], '“Reduce, reuse and recycle today — our planet needs you.”'),
                tip('Vary sentence lengths. A short sentence after a long one grabs attention.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-eng-writing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-eng-writing-p1', 'Which sentence uses the apostrophe correctly for one dog and its lead?', ['The dogs lead was by the door.', 'The dog’s lead was by the door.', 'The dogs’ lead was by the door.', 'The dog’s lead was by door.'], 1, 'The lead belongs to one dog, so add ’s to dog: “The dog’s lead was by the door.” “Dogs’” would mean the lead belongs to more than one dog.'),
                tf('xq-ni-gcse-eng-writing-p2', 'A rhetorical question is used to make the reader or listener think.', true, 'A rhetorical question is asked for effect, not for an answer, so it makes the audience think.'),
                fill('xq-ni-gcse-eng-writing-p3', 'An apostrophe can show possession or a [[1]] (for example, don’t = do not).', [['contraction']], 'As well as possession, an apostrophe can mark a contraction, such as don’t for do not.'),
              ],
            }),
            pg('ni-gcse-eng-writing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-eng-writing-q1', 'What is the best opening for a persuasive letter to your local council asking for a new park?', ['I am writing to ask you to support our plan for a new park; a park would improve our town for everyone.', 'I am writing about the park.', 'I think a park is good and I want one.', 'Maybe you could put a park somewhere.'], 0, 'This opening states the purpose clearly, addresses the audience politely and gives a persuasive reason.'),
                match('xq-ni-gcse-eng-writing-q2', 'Match each technique to its effect.', ['Rule of three', 'Direct address', 'Emotive language'], ['Makes the reader feel part of the message by speaking to “you”', 'Makes key points memorable by giving them in a group of three', 'Stirs strong feelings such as hope or concern'], [1, 2, 0], 'The rule of three groups points in threes, direct address speaks to “you”, and emotive language stirs strong feelings.'),
                fill('xq-ni-gcse-eng-writing-q3', '“Show, don’t [[1]]” means describing actions and details rather than naming a feeling.', [['tell']], '“Show, don’t tell” means showing a feeling through actions and details instead of naming it.'),
              ],
              blocks: [key('Plan for purpose and audience, open paragraphs with a topic sentence, and check punctuation and apostrophes.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Writing and spoken language',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-eng-writing-c1', 'Which of these is a topic sentence?', ['It was raining.', 'There are three reasons why our school should start later.', 'For example, students are tired.', 'In conclusion, this is a good idea.'], 1, 'A topic sentence states the main idea of a paragraph. “There are three reasons why our school should start later” does this clearly.'),
          tf('xq-ni-gcse-eng-writing-c2', 'Using a formal register means using slang and contractions.', false, 'A formal register avoids slang and contractions and uses standard English.'),
          order('xq-ni-gcse-eng-writing-c3', 'Put the parts of a paragraph in the best order.', ['Explain what the evidence shows', 'Make a point linked to the question', 'Give evidence or an example', 'Link to the next paragraph'], [1, 2, 0, 3], 'Make a point, give evidence, explain it, then link to the next paragraph.'),
          fill('xq-ni-gcse-eng-writing-c4', 'In a speech, a question asked for effect rather than answered is called a [[1]] question.', [['rhetorical']], 'A rhetorical question is asked for effect, not for an answer.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-eng-writing-b1', 'Which sentence uses “show, don’t tell”?', ['He was nervous.', 'His hands shook as he reached for the microphone.', 'Nervousness is a feeling.', 'He felt very nervous indeed.'], 1, '“His hands shook as he reached for the microphone” shows the feeling through an action.'),
        tf('xq-ni-gcse-eng-writing-b2', 'A new paragraph should start when a different character begins speaking.', true, 'Starting a new paragraph for each new speaker helps the reader follow the dialogue.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-biology',
    topic: {
      id: 'ni-gcse-bio-cells',
      title: 'Cells, living processes and biodiversity',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Cells, photosynthesis, respiration, enzymes, nutrition and biodiversity, with food chains and classification.',
      objectives: ['Describe cells, living processes, nutrition and biodiversity.'],
      lessons: [
        {
          id: 'xl-ni-gcse-bio-cells',
          title: 'Cells, energy and biodiversity',
          subtitle: 'Cell structure, photosynthesis, respiration and food chains',
          objective: 'Describe plant and animal cells, explain photosynthesis and respiration, and explain how enzymes and food chains work.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Chlorophyll', meaning: 'The green pigment in chloroplasts that traps light energy for photosynthesis.' },
            { term: 'Enzyme', meaning: 'A biological catalyst that speeds up reactions in living things.' },
            { term: 'Biodiversity', meaning: 'The variety of different species living in an area.' },
          ],
          flashcards: [
            fc('Which parts do plant cells have that animal cells do not?', 'A cell wall, chloroplasts and a large permanent vacuole.'),
            fc('What is the word equation for photosynthesis?', 'Carbon dioxide + water → glucose + oxygen (using light energy and chlorophyll).'),
          ],
          pages: [
            pg('ni-gcse-bio-cells-1', 'teach', 'Cells and energy', {
              tutorLine: 'I am Ivy. Let us look at what cells are made of, how they get energy, and how living things depend on each other.',
              blocks: [
                p('Cells are the building blocks of living things. Animal cells have a **nucleus**, **cytoplasm**, **cell membrane**, **mitochondria** and **ribosomes**. Plant cells also have a **cell wall**, **chloroplasts** and a permanent **vacuole**. Bacterial cells have no nucleus, so their DNA lies loose in the cytoplasm.'),
                table(['Cell part', 'Job'], [
                  ['Nucleus', 'Controls the cell and holds the DNA'],
                  ['Mitochondrion', 'Site of aerobic respiration'],
                  ['Ribosome', 'Site of protein synthesis'],
                  ['Chloroplast', 'Contains chlorophyll for photosynthesis'],
                ]),
                p('**Photosynthesis** takes place in plant cells: carbon dioxide + water → glucose + oxygen, using light energy trapped by chlorophyll. **Respiration** releases energy from glucose in all living cells: glucose + oxygen → carbon dioxide + water.'),
                p('**Enzymes** are biological catalysts. Each enzyme has an active site that fits its substrate. High temperatures **denature** enzymes, changing the shape of the active site so they stop working. **Biodiversity** is the variety of living things in an area. In a food chain, producers make their own food by photosynthesis, consumers eat other organisms, and decomposers break down dead material.'),
                key('Photosynthesis stores energy in glucose; respiration releases energy from glucose. Plants respire all the time, day and night.', 'Remember'),
              ],
            }),
            pg('ni-gcse-bio-cells-2', 'example', 'Working it out', {
              blocks: [
                eg('Why does a plant cell have chloroplasts but an animal cell does not?', ['Chloroplasts contain chlorophyll.', 'Chlorophyll traps light energy for photosynthesis.', 'Animals do not photosynthesise, so they do not need chloroplasts.'], 'Chloroplasts are needed for photosynthesis, which plants do but animals do not.'),
                eg('Give two ways to increase the rate of photosynthesis.', ['Provide more light.', 'Increase the carbon dioxide concentration, or raise the temperature towards the optimum.'], 'More light and more carbon dioxide.'),
                tip('Bacterial cells have no nucleus. Their DNA lies loose in the cytoplasm.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-bio-cells-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-bio-cells-p1', 'Which part of a plant cell stores cell sap and keeps the cell firm?', ['Nucleus', 'Chloroplast', 'Vacuole', 'Cell membrane'], 2, 'The permanent vacuole is filled with cell sap and helps keep the cell firm.'),
                tf('xq-ni-gcse-bio-cells-p2', 'Energy is released from glucose during respiration.', true, 'Respiration releases the energy stored in glucose so that cells can use it.'),
                fill('xq-ni-gcse-bio-cells-p3', 'The green substance that traps light energy in plant cells is called [[1]].', [['chlorophyll']], 'Chlorophyll, found in chloroplasts, traps light energy for photosynthesis.'),
              ],
            }),
            pg('ni-gcse-bio-cells-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-bio-cells-q1', 'Which gas is produced during photosynthesis?', ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'], 2, 'Photosynthesis uses carbon dioxide and water and produces glucose and oxygen.'),
                match('xq-ni-gcse-bio-cells-q2', 'Match each cell part to its job.', ['Nucleus', 'Mitochondrion', 'Ribosome'], ['Site of protein synthesis', 'Contains the DNA that controls the cell', 'Site of aerobic respiration'], [1, 2, 0], 'The nucleus holds the DNA and controls the cell, mitochondria are the site of aerobic respiration, and ribosomes make proteins.'),
                fill('xq-ni-gcse-bio-cells-q3', 'An organism that makes its own food in a food chain is called a [[1]].', [['producer']], 'Producers, such as green plants, make their own food by photosynthesis and start every food chain.'),
              ],
              blocks: [key('Plant cells have chloroplasts, a cell wall and a vacuole. Photosynthesis stores energy in glucose and respiration releases it.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cells, living processes and biodiversity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-bio-cells-c1', 'Why do enzymes stop working at very high temperatures?', ['They run out of substrate', 'They are denatured, so their active site changes shape', 'They become larger', 'They turn into glucose'], 1, 'At very high temperatures an enzyme is denatured: the shape of its active site changes, so the substrate no longer fits.'),
          tf('xq-ni-gcse-bio-cells-c2', 'The variety of different species living in an ecosystem is called biodiversity.', true, 'Biodiversity is the variety of living things in an area.'),
          order('xq-ni-gcse-bio-cells-c3', 'Put these parts of a food chain in order, from producer to top carnivore.', ['Fox', 'Grass', 'Rabbit'], [1, 2, 0], 'Grass is the producer, the rabbit is the consumer that eats it, and the fox is the top carnivore.'),
          fill('xq-ni-gcse-bio-cells-c4', 'The process that releases energy from glucose using oxygen is called aerobic [[1]].', [['respiration']], 'Aerobic respiration uses oxygen to release energy from glucose.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-bio-cells-b1', 'Which structure is found in plant cells but not in animal cells?', ['Nucleus', 'Cell wall', 'Cell membrane', 'Cytoplasm'], 1, 'Plant cells have a cell wall made of cellulose, which animal cells do not have.'),
        tf('xq-ni-gcse-bio-cells-b2', 'Plants respire all the time, day and night.', true, 'Plants respire all the time to release energy. They also photosynthesise during daylight.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-biology',
    topic: {
      id: 'ni-gcse-bio-systems',
      title: 'Body systems, genetics, microorganisms and health',
      strand: 'Biology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Body systems, inheritance and Punnett squares, microorganisms, immunity and keeping healthy.',
      objectives: ['Explain body systems, inheritance, microorganisms and health.'],
      lessons: [
        {
          id: 'xl-ni-gcse-bio-systems',
          title: 'Body systems, inheritance and health',
          subtitle: 'Blood, digestion, genes, microbes and immunity',
          objective: 'Describe the circulatory and digestive systems, use a Punnett square to predict inheritance, and explain how microorganisms and the immune system affect health.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Allele', meaning: 'Different versions of the same gene, such as B and b for eye colour.' },
            { term: 'Antibody', meaning: 'A protein made by white blood cells that targets a specific pathogen.' },
            { term: 'Villi', meaning: 'Finger-like projections in the small intestine that increase the surface area for absorbing nutrients.' },
          ],
          flashcards: [
            fc('Which blood vessels carry blood away from the heart?', 'Arteries.'),
            fc('Why do antibiotics not work on viruses?', 'Viruses are not bacteria: they reproduce inside host cells, so antibiotics that target bacteria do not affect them.'),
          ],
          pages: [
            pg('ni-gcse-bio-systems-1', 'teach', 'Systems, genes and health', {
              tutorLine: 'I am Ivy. Let us look at how the body moves blood and food around, how genes are passed on, and how we fight disease.',
              blocks: [
                p('The **circulatory system** moves substances around the body. The heart pumps blood: **arteries** carry blood away from the heart, **veins** return it, and tiny **capillaries** exchange substances with the tissues. The **digestive system** breaks down food with enzymes so it can be absorbed through **villi** in the small intestine.'),
                table(['Blood component', 'Job'], [
                  ['Red blood cells', 'Carry oxygen to the cells'],
                  ['White blood cells', 'Fight pathogens by making antibodies and engulfing them'],
                  ['Platelets', 'Help the blood to clot'],
                  ['Plasma', 'Carries nutrients, waste products and other substances'],
                ]),
                p('**Genetics:** DNA is stored in the **nucleus** in long strands called chromosomes. Human body cells have 23 pairs. A **gene** codes for a characteristic, and different versions are called **alleles**. A **dominant** allele shows even when only one copy is present; a **recessive** allele shows only when both copies are recessive. A **Punnett square** shows the possible combinations.'),
                p('**Microorganisms** include bacteria, viruses and fungi. Some cause communicable diseases. Viruses can reproduce only inside living host cells. White blood cells make **antibodies** that target specific pathogens and help the body become immune. A **vaccine** contains dead or weakened pathogens, so the body makes antibodies and memory cells without becoming ill.'),
                key('Antibiotics kill bacteria but do not work against viruses. Vaccination gives immunity without the disease.', 'Remember'),
              ],
            }),
            pg('ni-gcse-bio-systems-2', 'example', 'Working it out', {
              blocks: [
                eg('Two heterozygous brown-eyed parents (Bb) have a child. What is the chance the child has blue eyes (bb)?', ['Each parent can pass on B or b.', 'A Punnett square gives the outcomes BB, Bb, Bb and bb.', 'Only bb gives blue eyes: 1 out of 4.'], '25% (1 in 4)'),
                eg('How does a vaccination protect you from a disease?', ['A vaccine contains dead or weakened pathogens, or parts of them.', 'White blood cells make antibodies and memory cells in response.', 'If the real pathogen enters later, antibodies are made faster and in greater numbers.'], 'It makes the body immune, so it can fight the disease quickly.'),
                tip('In a Punnett square, write one parent’s alleles across the top and the other parent’s alleles down the side.', 'Quick tip'),
              ],
            }),
            pg('ni-gcse-bio-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-bio-systems-p1', 'Which blood vessels carry blood away from the heart?', ['Veins', 'Arteries', 'Capillaries', 'Villi'], 1, 'Arteries carry blood away from the heart. Veins return blood to the heart.'),
                tf('xq-ni-gcse-bio-systems-p2', 'Antibiotics are effective against viruses.', false, 'Antibiotics kill bacteria. Viruses reproduce inside host cells, so antibiotics do not work against them.'),
                fill('xq-ni-gcse-bio-systems-p3', 'A section of DNA that carries the code for a characteristic is called a [[1]].', [['gene']], 'A gene is a section of DNA that codes for a characteristic or a protein.'),
              ],
            }),
            pg('ni-gcse-bio-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-bio-systems-q1', 'A homozygous recessive (bb) parent is crossed with a homozygous dominant (BB) parent. What percentage of the offspring are BB?', ['0%', '25%', '50%', '100%'], 0, 'Every offspring receives B from the BB parent and b from the bb parent, so all are Bb. No offspring are BB.'),
                match('xq-ni-gcse-bio-systems-q2', 'Match each blood component to its job.', ['Red blood cell', 'White blood cell', 'Platelet'], ['Helps blood to clot', 'Carries oxygen', 'Fights infection'], [1, 2, 0], 'Red blood cells carry oxygen, white blood cells fight infection, and platelets help blood to clot.'),
                fill('xq-ni-gcse-bio-systems-q3', 'The small finger-like structures in the small intestine that absorb nutrients are called [[1]].', [['villi']], 'Villi increase the surface area of the small intestine so nutrients are absorbed faster.'),
              ],
              blocks: [key('Arteries carry blood away from the heart, vaccines give immunity, and Punnett squares predict the chance of inherited characteristics.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Body systems, genetics, microorganisms and health',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-bio-systems-c1', 'Which organ system transports oxygen and nutrients around the body?', ['Digestive', 'Circulatory', 'Nervous', 'Respiratory'], 1, 'The circulatory system, driven by the heart and blood vessels, transports oxygen and nutrients around the body.'),
          tf('xq-ni-gcse-bio-systems-c2', 'A recessive characteristic only shows when both alleles are recessive.', true, 'A recessive allele is hidden when a dominant allele is present, so it only shows when both alleles are recessive.'),
          order('xq-ni-gcse-bio-systems-c3', 'Put the steps in order to show how a vaccination protects you.', ['Memory cells make antibodies quickly if the real pathogen enters', 'White blood cells make antibodies', 'A vaccine with dead or weakened pathogens is given', 'The body becomes immune'], [2, 1, 0, 3], 'First the vaccine is given, then white blood cells make antibodies, memory cells remain, and the body becomes immune.'),
          fill('xq-ni-gcse-bio-systems-c4', 'Human body cells contain [[1]] pairs of chromosomes.', [['23']], 'Human body cells have 23 pairs of chromosomes (46 in total).'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-bio-systems-b1', 'What do we call an organism with two identical alleles for a gene?', ['Heterozygous', 'Homozygous', 'Haploid', 'Phenotype'], 1, 'Homozygous means having two identical alleles for a gene, such as BB or bb.'),
        fill('xq-ni-gcse-bio-systems-b2', 'The process by which white blood cells engulf and digest pathogens is called [[1]].', [['phagocytosis']], 'Phagocytosis is when white blood cells engulf and digest microorganisms.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-chemistry',
    topic: {
      id: 'ni-gcse-chem-atoms',
      title: 'Atomic structure, bonding and the periodic table',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Atomic structure, isotopes, electron shells, groups of the periodic table, and ionic, covalent and metallic bonding.',
      objectives: ['Explain atomic structure, bonding and periodic trends.'],
      lessons: [
        {
          id: 'xl-ni-gcse-chem-atoms',
          title: 'Atoms, the periodic table and bonding',
          subtitle: 'Protons, neutrons, electrons and how atoms join',
          objective: 'Describe atomic structure and isotopes, explain trends in groups of the periodic table, and compare ionic, covalent and metallic bonding.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Atomic number', meaning: 'The number of protons in an atom. It identifies the element.' },
            { term: 'Isotopes', meaning: 'Atoms of the same element with the same number of protons but different numbers of neutrons.' },
            { term: 'Ion', meaning: 'A charged particle formed when an atom loses or gains electrons.' },
          ],
          flashcards: [
            fc('What is the mass number of an atom?', 'The number of protons plus the number of neutrons.'),
            fc('How does ionic bonding differ from covalent bonding?', 'Ionic bonding transfers electrons from a metal to a non-metal. Covalent bonding shares pairs of electrons between non-metals.'),
          ],
          pages: [
            pg('ni-gcse-chem-atoms-1', 'teach', 'Atoms, groups and bonds', {
              tutorLine: 'I am Newton. Let us look inside the atom, then see how atoms bond and how the periodic table is arranged.',
              blocks: [
                p('An **atom** has a tiny central **nucleus** containing **protons** (charge +1) and **neutrons** (no charge). **Electrons** (charge −1) move around the nucleus in shells. The **atomic number** is the number of protons. The **mass number** is the number of protons plus neutrons. **Isotopes** are atoms of the same element with different numbers of neutrons.'),
                table(['Particle', 'Relative mass', 'Relative charge'], [
                  ['Proton', '1', '+1'],
                  ['Neutron', '1', '0'],
                  ['Electron', 'Very small (about 1/1840)', '−1'],
                ]),
                p('In the **periodic table**, the group number tells you how many electrons are in the outer shell. **Group 1** alkali metals have one outer electron, are very reactive and form +1 ions. **Group 7** halogens need one electron to fill their outer shell, form −1 ions and become less reactive down the group. **Group 0** noble gases have full outer shells and are unreactive.'),
                p('**Ionic bonding** happens between metals and non-metals: electrons are transferred and oppositely charged ions attract strongly in a lattice. **Covalent bonding** happens between non-metals: atoms share pairs of electrons. **Metallic bonding** is the attraction between positive ions and a sea of delocalised electrons. Ionic compounds conduct electricity when molten or dissolved, and graphite conducts because of its delocalised electrons.'),
                key('Ionic bonding transfers electrons; covalent bonding shares pairs of electrons. Ionic compounds have high melting points because of the strong attraction between oppositely charged ions.', 'Remember'),
              ],
            }),
            pg('ni-gcse-chem-atoms-2', 'example', 'Working it out', {
              blocks: [
                eg('A sodium atom has 11 protons and 12 neutrons. Give its atomic number and mass number.', ['Atomic number = number of protons = 11.', 'Mass number = protons + neutrons = 11 + 12 = 23.'], 'Atomic number 11, mass number 23'),
                eg('Describe the bonding in sodium chloride (NaCl).', ['Sodium is a metal and chlorine is a non-metal.', 'Sodium donates one electron to chlorine.', 'Na⁺ and Cl⁻ ions form and are held in a lattice by strong electrostatic attraction.'], 'Ionic bonding with Na⁺ and Cl⁻ ions.'),
                tip('A common mistake is to think isotopes are different elements. Isotopes are the same element because they have the same number of protons.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-chem-atoms-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-chem-atoms-p1', 'What is the charge of an electron?', ['+1', '0', '−1', '+2'], 2, 'An electron carries a charge of −1.'),
                tf('xq-ni-gcse-chem-atoms-p2', 'Isotopes of an element have the same number of protons but different numbers of neutrons.', true, 'Isotopes have the same proton number but different neutron numbers, so they have different mass numbers.'),
                fill('xq-ni-gcse-chem-atoms-p3', 'Group 0 elements are called the [[1]] gases.', [['noble']], 'Group 0 contains the noble gases, which have full outer electron shells.'),
              ],
            }),
            pg('ni-gcse-chem-atoms-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-chem-atoms-q1', 'Which type of bonding involves sharing a pair of electrons?', ['Ionic', 'Covalent', 'Metallic', 'Magnetic'], 1, 'Covalent bonds form when non-metal atoms share pairs of electrons.'),
                match('xq-ni-gcse-chem-atoms-q2', 'Match each group to its property.', ['Group 1 (alkali metals)', 'Group 7 (halogens)', 'Group 0 (noble gases)'], ['Unreactive because their outer shell is full', 'Very reactive metals that form +1 ions', 'Non-metals that need one electron to fill their outer shell'], [1, 2, 0], 'Group 1 metals have one outer electron and form +1 ions, Group 7 halogens need one electron, and Group 0 gases have full outer shells.'),
                fill('xq-ni-gcse-chem-atoms-q3', 'A chlorine atom has an atomic number of 17, so it has [[1]] protons.', [['17']], 'The atomic number equals the number of protons, so chlorine has 17 protons.'),
              ],
              blocks: [key('Proton number is the atomic number; mass number counts protons and neutrons; the group number gives the electrons in the outer shell.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Atomic structure, bonding and the periodic table',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-chem-atoms-c1', 'An atom has 6 protons and 7 neutrons. What is its mass number?', ['6', '7', '13', '14'], 2, 'Mass number = protons + neutrons = 6 + 7 = 13.'),
          tf('xq-ni-gcse-chem-atoms-c2', 'Graphite conducts electricity because it has delocalised electrons between its layers.', true, 'In graphite each carbon atom forms three bonds, leaving one delocalised electron per atom to move between the layers.'),
          order('xq-ni-gcse-chem-atoms-c3', 'Put the electron shells in order as they fill for the first 20 elements, starting with the shell nearest the nucleus.', ['third shell fills (up to 8 electrons)', 'first shell fills (2 electrons)', 'second shell fills (8 electrons)'], [1, 2, 0], 'The first shell holds 2 electrons, the second holds 8, and then the third shell fills.'),
          fill('xq-ni-gcse-chem-atoms-c4', 'Metallic bonding is the attraction between positive ions and a sea of [[1]] electrons.', [['delocalised', 'free']], 'In a metal, outer electrons become delocalised and form a sea of electrons around the positive ions.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-chem-atoms-b1', 'Which particle has no charge?', ['Proton', 'Neutron', 'Electron', 'Ion'], 1, 'A neutron has no charge. Protons are positive and electrons are negative.'),
        tf('xq-ni-gcse-chem-atoms-b2', 'Ionic compounds conduct electricity when they are dissolved in water.', true, 'When ionic compounds dissolve, the ions are free to move and carry an electric current.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-chemistry',
    topic: {
      id: 'ni-gcse-chem-reactions',
      title: 'Chemical reactions, rates and organic chemistry',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Reaction rates, acids and alkalis, energy changes, and organic chemistry including alkanes, alkenes and cracking.',
      objectives: ['Explain rates, acids and bases, energy changes and organic chemistry.'],
      lessons: [
        {
          id: 'xl-ni-gcse-chem-reactions',
          title: 'Rates, acids and organic chemistry',
          subtitle: 'Collision theory, neutralisation and hydrocarbons',
          objective: 'Explain how factors affect reaction rates, describe acid reactions and energy changes, and distinguish alkanes from alkenes.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Activation energy', meaning: 'The minimum energy that colliding particles need for a reaction to happen.' },
            { term: 'Exothermic', meaning: 'A reaction that transfers energy to the surroundings, so the temperature rises.' },
            { term: 'Alkene', meaning: 'An unsaturated hydrocarbon that contains a carbon–carbon double bond.' },
          ],
          flashcards: [
            fc('Give three ways to increase the rate of a chemical reaction.', 'Raise the temperature, increase the concentration or pressure, or increase the surface area. A catalyst also increases the rate.'),
            fc('What is the difference between alkanes and alkenes?', 'Alkanes are saturated with only single bonds. Alkenes are unsaturated and contain a carbon–carbon double bond.'),
          ],
          pages: [
            pg('ni-gcse-chem-reactions-1', 'teach', 'Rates, acids and hydrocarbons', {
              tutorLine: 'I am Newton. Let us see what speeds up reactions, how acids behave, and what the molecules in fuels look like.',
              blocks: [
                p('**Collision theory:** a reaction happens when particles collide with at least the **activation energy**. The rate increases if particles collide more often or with more energy.'),
                table(['Factor', 'Why it increases the rate'], [
                  ['Higher temperature', 'Particles move faster, so they collide more often and with more energy'],
                  ['Higher concentration or pressure', 'There are more particles in a given volume, so collisions are more frequent'],
                  ['Smaller particle size (more surface area)', 'More particles are exposed, so more collisions can happen'],
                  ['Catalyst', 'Lowers the activation energy, giving more successful collisions'],
                ]),
                p('**Acids and alkalis:** the pH scale runs from below 7 (acidic) through 7 (neutral) to above 7 (alkaline). Litmus turns red in acid and blue in alkali. Reaction rules: acid + base or alkali → salt + water (neutralisation); acid + metal → salt + hydrogen; acid + metal carbonate → salt + water + carbon dioxide.'),
                p('**Energy changes:** **exothermic** reactions transfer energy to the surroundings, so the temperature rises (combustion and neutralisation are examples). **Endothermic** reactions absorb energy, so the temperature falls (thermal decomposition is an example).'),
                p('**Organic chemistry:** **alkanes** are saturated hydrocarbons with only single bonds and the general formula CₙH₂ₙ₊₂ (for example methane, CH₄). **Alkenes** are unsaturated, contain a carbon–carbon double bond and have the formula CₙH₂ₙ (for example ethene, C₂H₄). **Cracking** uses heat and a catalyst to break long-chain hydrocarbons into smaller alkanes and alkenes. Alkenes join together to make polymers, and burning hydrocarbons completely gives carbon dioxide and water.'),
              ],
            }),
            pg('ni-gcse-chem-reactions-2', 'example', 'Working it out', {
              blocks: [
                eg('Explain why increasing the temperature increases the rate of a reaction.', ['Particles move faster and collide more often.', 'More collisions have at least the activation energy.', 'So more successful collisions happen each second.'], 'More frequent, more energetic collisions.'),
                eg('Methane burns completely in oxygen. Name the two products.', ['Complete combustion of a hydrocarbon produces carbon dioxide and water.', 'CH₄ + 2O₂ → CO₂ + 2H₂O.'], 'Carbon dioxide and water'),
                tip('A common mistake is to say energy is “used up” in an exothermic reaction. Energy is transferred to the surroundings.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-chem-reactions-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-chem-reactions-p1', 'Which gas is produced when an acid reacts with a metal?', ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Chlorine'], 1, 'Acid + metal → salt + hydrogen. Hydrogen gives a squeaky pop with a lit splint.'),
                tf('xq-ni-gcse-chem-reactions-p2', 'Exothermic reactions release energy to the surroundings and cause the temperature to rise.', true, 'Exothermic reactions transfer energy to the surroundings, so the surroundings get warmer.'),
                fill('xq-ni-gcse-chem-reactions-p3', 'Acid + alkali → salt + [[1]].', [['water']], 'The reaction between an acid and an alkali is neutralisation. It forms a salt and water.'),
              ],
            }),
            pg('ni-gcse-chem-reactions-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-chem-reactions-q1', 'Which of these is an alkene?', ['Methane', 'Ethane', 'Ethene', 'Propane'], 2, 'Ethene, C₂H₄, is an alkene. It contains a carbon–carbon double bond.'),
                match('xq-ni-gcse-chem-reactions-q2', 'Match each term to its meaning.', ['Alkane', 'Alkene', 'Cracking'], ['Breaks long-chain hydrocarbons into smaller molecules', 'Hydrocarbon with a carbon–carbon double bond', 'Saturated hydrocarbon with only single bonds'], [2, 1, 0], 'Alkanes are saturated hydrocarbons with single bonds, alkenes contain a C=C double bond, and cracking splits long chains into smaller molecules.'),
                fill('xq-ni-gcse-chem-reactions-q3', 'The general formula of the alkanes is CₙH₂ₙ₊[[1]].', [['2']], 'Alkanes have the general formula CₙH₂ₙ₊₂. For example, ethane is C₂H₆.'),
              ],
              blocks: [key('Rates rise with temperature, concentration, surface area and catalysts. Alkanes are saturated; alkenes contain a C=C double bond.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Chemical reactions, rates and organic chemistry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-chem-reactions-c1', 'A reaction absorbs energy from the surroundings. What type of reaction is it?', ['Exothermic', 'Endothermic', 'Neutralisation', 'Combustion'], 1, 'Endothermic reactions absorb energy from the surroundings, so the temperature falls.'),
          tf('xq-ni-gcse-chem-reactions-c2', 'Adding a catalyst lowers the activation energy needed for a reaction.', true, 'A catalyst provides an alternative pathway with a lower activation energy, so more collisions are successful.'),
          multi('xq-ni-gcse-chem-reactions-c3', 'Which two changes increase the rate of reaction between marble chips and hydrochloric acid?', ['Using smaller marble chips', 'Cooling the acid', 'Increasing the acid concentration', 'Adding water'], [0, 2], 'Smaller chips have more surface area and a higher acid concentration means more frequent collisions. Cooling and diluting would slow the reaction down.'),
          fill('xq-ni-gcse-chem-reactions-c4', 'A solution with pH 2 is an [[1]] (acid or alkali).', [['acid']], 'A pH below 7 means the solution is acidic; a pH above 7 means it is alkaline.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-chem-reactions-b1', 'What is the pH of a neutral solution?', ['0', '7', '14', '3'], 1, 'A neutral solution, such as pure water, has a pH of 7.'),
        fill('xq-ni-gcse-chem-reactions-b2', 'Alkenes have the general formula CₙH₂ₙ and contain a carbon–carbon [[1]] bond.', [['double']], 'Alkenes contain a carbon–carbon double bond, which makes them unsaturated.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-physics',
    topic: {
      id: 'ni-gcse-phys-motion',
      title: 'Motion, forces and energy',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Speed, acceleration, forces, momentum and energy stores, with worked calculations for motion and forces.',
      objectives: ['Apply kinematics, forces, momentum and energy.'],
      lessons: [
        {
          id: 'xl-ni-gcse-phys-motion',
          title: 'Motion, forces, momentum and energy',
          subtitle: 'Graphs, equations and conservation laws',
          objective: 'Use motion graphs and equations, apply F = ma and momentum conservation, and calculate kinetic and gravitational energy.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Acceleration', meaning: 'The change in velocity each second, measured in metres per second squared (m/s²).' },
            { term: 'Resultant force', meaning: 'The single force that has the same effect as all the forces acting on an object combined.' },
            { term: 'Momentum', meaning: 'Mass multiplied by velocity (p = mv), measured in kg m/s.' },
          ],
          flashcards: [
            fc('Give the equation for acceleration.', 'Acceleration = change in velocity ÷ time taken.'),
            fc('What is the law of conservation of momentum?', 'In a closed system, total momentum before a collision or explosion equals total momentum after it.'),
          ],
          pages: [
            pg('ni-gcse-phys-motion-1', 'teach', 'Motion, forces and energy', {
              tutorLine: 'I am Volt. Let us describe motion with equations and graphs, link force and mass, and follow energy and momentum.',
              blocks: [
                p('**Speed** = distance ÷ time. **Acceleration** = change in velocity ÷ time. On a **distance–time graph**, the gradient is speed. On a **speed–time graph**, the gradient is acceleration and the area under the line is the distance travelled.'),
                p('**Forces:** the resultant force equals mass × acceleration (**F = ma**). Weight is the force of gravity on a mass: **W = mg**, where g is about 9.8 N/kg on Earth. When the forces on an object are balanced, its velocity stays constant. Friction always acts against motion.'),
                p('**Momentum** = mass × velocity (**p = mv**). In a closed system, total momentum is conserved: momentum before a collision or explosion equals momentum after it. Momentum is a vector, so direction matters.'),
                table(['Quantity', 'Unit'], [
                  ['Speed', 'm/s'],
                  ['Acceleration', 'm/s²'],
                  ['Force', 'N'],
                  ['Momentum', 'kg m/s'],
                  ['Energy', 'J'],
                ]),
                p('**Energy** is stored in different ways and transferred between stores, never created or destroyed. The kinetic store of a moving object is **E = ½mv²**. The gravitational store gains **mgh** when an object is lifted. **Efficiency** = useful energy output ÷ total energy input.'),
              ],
            }),
            pg('ni-gcse-phys-motion-2', 'example', 'Working it out', {
              blocks: [
                eg('A car speeds up from 0 m/s to 20 m/s in 4 s. Find its acceleration.', ['a = (v − u) ÷ t.', 'a = (20 − 0) ÷ 4.', 'a = 5 m/s².'], '5 m/s²'),
                eg('A 2 kg trolley moves at 3 m/s and collides with a stationary 1 kg trolley. They stick together. Find their velocity after the collision.', ['Momentum before = 2 × 3 = 6 kg m/s.', 'Momentum after = (2 + 1) × v = 3v.', 'By conservation of momentum: 3v = 6, so v = 2 m/s.'], '2 m/s'),
                tip('Write the formula, substitute the values with units, then calculate and give the unit.', 'Exam tip'),
              ],
            }),
            pg('ni-gcse-phys-motion-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-phys-motion-p1', 'What is the momentum of a 4 kg object moving at 3 m/s?', ['7 kg m/s', '12 kg m/s', '1.3 kg m/s', '48 kg m/s'], 1, 'Momentum = mass × velocity = 4 × 3 = 12 kg m/s.'),
                tf('xq-ni-gcse-phys-motion-p2', 'On a distance–time graph, a horizontal line means the object is stationary.', true, 'A horizontal line means the distance is not changing, so the object is not moving.'),
                num('xq-ni-gcse-phys-motion-p3', 'A 2 kg ball moves at 5 m/s. Find its kinetic energy in joules.', 25, 'E = ½mv² = ½ × 2 × 5² = ½ × 2 × 25 = 25 J.', { tolerance: 0.01, unit: 'J', hint: 'Use E = ½mv².' }),
              ],
            }),
            pg('ni-gcse-phys-motion-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-phys-motion-q1', 'What does the area under a speed–time graph show?', ['Acceleration', 'Distance travelled', 'Mass', 'Force'], 1, 'The area under a speed–time graph is the distance travelled.'),
                match('xq-ni-gcse-phys-motion-q2', 'Match each quantity to its unit.', ['Force', 'Energy', 'Acceleration'], ['m/s²', 'J', 'N'], [2, 1, 0], 'Force is measured in newtons (N), energy in joules (J) and acceleration in m/s².'),
                fill('xq-ni-gcse-phys-motion-q3', 'Weight is calculated as W = m × [[1]], where g is about 9.8 N/kg on Earth.', [['g']], 'Weight = mass × gravitational field strength: W = mg.'),
              ],
              blocks: [key('F = ma, momentum p = mv is conserved in a closed system, and energy is transferred between stores.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Motion, forces and energy',
        passMark: 70,
        minutes: 5,
        questions: [
          num('xq-ni-gcse-phys-motion-c1', 'A trolley of mass 5 kg accelerates at 2 m/s². Find the resultant force in newtons.', 10, 'F = ma = 5 × 2 = 10 N.', { tolerance: 0.01, unit: 'N' }),
          tf('xq-ni-gcse-phys-motion-c2', 'In a closed system, total momentum is conserved in a collision.', true, 'In a closed system no external forces act, so total momentum before equals total momentum after.'),
          order('xq-ni-gcse-phys-motion-c3', 'Put these steps in order to calculate speed from a distance–time graph.', ['Divide the change in distance by the change in time', 'Pick two points on the straight part of the line', 'Read the distance and time for each point', 'State the speed with its unit'], [1, 2, 0, 3], 'Pick two points, read their coordinates, divide the change in distance by the change in time, then give the speed with units.'),
          mcq('xq-ni-gcse-phys-motion-c4', 'A machine takes 200 J of energy input and gives 150 J of useful energy output. What is its efficiency?', ['25%', '50%', '75%', '150%'], 2, 'Efficiency = useful output ÷ total input = 150 ÷ 200 = 0.75 = 75%.'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-phys-motion-b1', 'Which equation links force, mass and acceleration?', ['F = m ÷ a', 'F = ma', 'F = m + a', 'a = Fm'], 1, 'Newton’s second law gives the equation F = ma.'),
        fill('xq-ni-gcse-phys-motion-b2', 'Energy cannot be created or destroyed, only [[1]] from one store to another.', [['transferred']], 'Energy is transferred between stores; it is never created or destroyed.'),
      ],
    },
  },
  {
    courseId: 'ni-ks4-physics',
    topic: {
      id: 'ni-gcse-phys-waves',
      title: 'Waves, electricity and nuclear physics',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Waves, the electromagnetic spectrum, circuits, magnetism and radioactivity including half-life.',
      objectives: ['Explain waves, electricity, magnetism and radioactivity.'],
      lessons: [
        {
          id: 'xl-ni-gcse-phys-waves',
          title: 'Waves, circuits and radioactivity',
          subtitle: 'Wave properties, Ohm’s law and nuclear decay',
          objective: 'Describe wave properties and the electromagnetic spectrum, use V = IR in circuits, and explain radioactivity and half-life.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Frequency', meaning: 'The number of waves that pass a point each second, measured in hertz (Hz).' },
            { term: 'Resistance', meaning: 'How much a component opposes the flow of current, measured in ohms (Ω).' },
            { term: 'Half-life', meaning: 'The time taken for half the radioactive nuclei in a sample to decay.' },
          ],
          flashcards: [
            fc('Give the wave equation.', 'Speed = frequency × wavelength (v = fλ).'),
            fc('What is Ohm’s law?', 'Voltage = current × resistance (V = IR).'),
          ],
          pages: [
            pg('ni-gcse-phys-waves-1', 'teach', 'Waves, electricity and radioactivity', {
              tutorLine: 'I am Volt. Let us look at waves, the electromagnetic spectrum, electric circuits and radioactive decay.',
              blocks: [
                p('**Waves** transfer energy without transferring matter. In a **transverse wave** the vibrations are perpendicular to the wave direction (light, water waves). In a **longitudinal wave** the vibrations are parallel to the wave direction (sound). The wave equation is **v = fλ**. Sound needs a material to travel through, but light can travel through a vacuum.'),
                p('The **electromagnetic spectrum** runs from radio waves (longest wavelength, lowest frequency) through microwaves, infrared, visible light, ultraviolet and X-rays to gamma rays (shortest wavelength, highest frequency). All electromagnetic waves travel at the same speed in a vacuum and transfer energy.'),
                ul(['**Current** (A) is the rate of flow of charge. **Voltage** (V) is the energy transferred per unit charge. **Resistance** (Ω) opposes current. **Ohm’s law:** V = IR.', '**Series circuit:** one path, so the current is the same at every point and the voltages add up.', '**Parallel circuit:** the voltage across each branch is the same, and the currents split between branches.', '**Power:** P = VI, measured in watts (W).']),
                table(['Radiation', 'What stops it', 'Ionising power'], [
                  ['Alpha (helium nuclei)', 'A sheet of paper', 'Strongest'],
                  ['Beta (fast electrons)', 'A few millimetres of aluminium', 'Medium'],
                  ['Gamma (electromagnetic waves)', 'Thick lead', 'Weakest'],
                ]),
                p('**Radioactivity:** unstable nuclei decay at random, emitting alpha, beta or gamma radiation. **Half-life** is the time taken for half the radioactive nuclei in a sample to decay; it is the same for a given isotope. **Nuclear fission** splits a heavy nucleus and releases energy; **nuclear fusion** joins light nuclei and releases energy.'),
              ],
            }),
            pg('ni-gcse-phys-waves-2', 'example', 'Working it out', {
              blocks: [
                eg('A wave has frequency 5 Hz and wavelength 2 m. Find its speed.', ['Use v = fλ.', 'v = 5 × 2.', 'v = 10 m/s.'], '10 m/s'),
                eg('A 12 V supply is connected to a resistor of 4 Ω. Find the current.', ['Use V = IR, so I = V ÷ R.', 'I = 12 ÷ 4.', 'I = 3 A.'], '3 A'),
                tip('A common mistake is to think sound travels through space. Sound needs particles to travel through, and space is a vacuum.', 'Watch out'),
              ],
            }),
            pg('ni-gcse-phys-waves-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ni-gcse-phys-waves-p1', 'Which type of radiation is stopped by a sheet of paper?', ['Alpha', 'Beta', 'Gamma', 'X-rays'], 0, 'Alpha particles are large and strongly ionising, so they are stopped by a sheet of paper.'),
                tf('xq-ni-gcse-phys-waves-p2', 'In a parallel circuit, the voltage across each branch is the same.', true, 'In a parallel circuit every branch is connected across the same two points, so each branch has the same voltage.'),
                fill('xq-ni-gcse-phys-waves-p3', 'The unit of electrical resistance is the [[1]] (symbol Ω).', [['ohm']], 'Resistance is measured in ohms, shown by the symbol Ω.'),
              ],
            }),
            pg('ni-gcse-phys-waves-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ni-gcse-phys-waves-q1', 'Which of these can travel through a vacuum?', ['Sound', 'Water waves', 'Light', 'A wave on a spring'], 2, 'Light is an electromagnetic wave, so it can travel through a vacuum. The others need a material.'),
                match('xq-ni-gcse-phys-waves-q2', 'Match each radiation to what stops it.', ['Alpha', 'Beta', 'Gamma'], ['A few millimetres of aluminium', 'A sheet of paper', 'Thick lead'], [1, 2, 0], 'Alpha is stopped by paper, beta by a few millimetres of aluminium and gamma by thick lead.'),
                fill('xq-ni-gcse-phys-waves-q3', 'The time taken for half the radioactive nuclei in a sample to decay is called its [[1]].', [['half-life', 'half life']], 'Half-life is the time for half of the radioactive nuclei in a sample to decay.'),
              ],
              blocks: [key('Waves obey v = fλ, circuits obey V = IR, and alpha, beta and gamma radiation have different penetrating powers.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Waves, electricity and nuclear physics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ni-gcse-phys-waves-c1', 'Which electromagnetic radiation has the highest frequency?', ['Radio waves', 'Infrared', 'Visible light', 'Gamma rays'], 3, 'Gamma rays are at the high-frequency, short-wavelength end of the electromagnetic spectrum.'),
          tf('xq-ni-gcse-phys-waves-c2', 'Nuclear fission joins light nuclei together to release energy.', false, 'Joining light nuclei is nuclear fusion. Fission splits a heavy nucleus into smaller nuclei.'),
          multi('xq-ni-gcse-phys-waves-c3', 'Which two changes increase the resistance of a wire?', ['Making the wire longer', 'Making the wire thicker', 'Choosing a material with a higher resistivity', 'Doubling the cross-sectional area'], [0, 2], 'A longer wire and a material with higher resistivity increase resistance. A thicker wire or larger cross-sectional area lowers resistance.'),
          fill('xq-ni-gcse-phys-waves-c4', 'Voltage = current × [[1]].', [['resistance']], 'Ohm’s law states that voltage = current × resistance (V = IR).'),
        ],
      },
      booster: [
        mcq('xq-ni-gcse-phys-waves-b1', 'In a series circuit, what is the same at every point?', ['Voltage', 'Current', 'Resistance', 'Power'], 1, 'A series circuit has only one path, so the current is the same at every point.'),
        fill('xq-ni-gcse-phys-waves-b2', 'The wave equation is speed = frequency × [[1]].', [['wavelength']], 'The wave equation is v = fλ: speed equals frequency multiplied by wavelength.'),
      ],
    },
  },
];
