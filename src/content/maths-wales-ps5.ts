import { course, eg, fc, fill, key, mcq, num, p, pg, REVIEW_DATE, table, tf, tip } from './builders';
import type { Course } from './types';

const WJEC_SOURCE = 'https://www.wjec.co.uk/qualifications/gcse-mathematics-and-numeracy-double-award-teaching-from-2025';
const PS5_NOTE = 'Progression step 5 · typically learners aged 14–16 preparing for GCSE examinations.';

/**
 * Full version of the Wales Progression Step 5 mathematics course.
 * Supersedes the mapped skeleton `walesPs5Maths` in maths-wales.ts.
 */
export const walesPs5MathsFull: Course = course({
  id: 'wales-ps5-maths',
  nation: 'wales',
  stageId: 'wales-ps5',
  subjectId: 'maths',
  title: 'GCSE Mathematics and Numeracy (Double Award)',
  subtitle: 'Progression Step 5 · WJEC made-for-Wales qualification',
  group: 'Mathematics and Numeracy',
  description: 'Four topics that build GCSE confidence: number and finance, algebra and sequences, geometry and measurement, and statistics and probability. ' + PS5_NOTE,
  tutorId: 'felix',
  qualification: 'gcse',
  specs: ['wjec-gcse-maths-numeracy'],
  yearHint: 'PS5 · suggested Years 10–11',
  sources: [WJEC_SOURCE],
  topics: [
    {
      id: 'wales-ps5-number',
      title: 'Number and finance',
      strand: 'Number',
      yearHint: 'PS5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use multipliers to find percentages, increases and decreases, compare fractions with percentages, and solve real-life money problems including simple and compound interest.',
      objectives: [
        'Use number skills in financial and real-life contexts.',
        'Calculate with percentages, fractions and decimals.',
      ],
      skills: ['Percentage multipliers', 'Simple and compound interest', 'Comparing fractions and percentages'],
      sources: [WJEC_SOURCE],
      lessons: [
        {
          id: 'w5m-number-finance',
          title: 'Percentages and money',
          subtitle: 'Multipliers, interest and real-life number skills',
          objective: 'Use a multiplier to find a percentage change and solve finance problems with simple and compound interest.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Multiplier', meaning: 'A single number you multiply by to find a percentage change. Increasing by 15% uses 1.15.' },
            { term: 'Simple interest', meaning: 'Interest worked out on the original amount only, each year.' },
            { term: 'Compound interest', meaning: 'Interest worked out on the original amount plus the interest already added.' },
          ],
          flashcards: [
            fc('What multiplier increases an amount by 8%?', '1.08'),
            fc('What multiplier decreases an amount by 15%?', '0.85'),
            fc('How do you find the original amount before a 20% increase gave £72?', 'Divide by 1.2: £72 ÷ 1.2 = £60.'),
          ],
          pages: [
            pg('w5m-num-p1', 'teach', 'Percentages as multipliers', {
              tutorLine: 'Let’s talk about percentages. A single multiplier can handle any percentage increase or decrease in one step.',
              blocks: [
                p('A percentage is a fraction out of 100. So **15%** is 0.15 and **108%** is 1.08. To increase an amount by a percentage, multiply by **1 + the decimal**: an increase of 15% is × 1.15. To decrease by a percentage, multiply by **1 − the decimal**: a decrease of 12% is × 0.88.'),
                table(['Change', 'Multiplier', 'Example on £240'], [
                  ['Increase by 15%', '× 1.15', '£240 × 1.15 = £276'],
                  ['Decrease by 12%', '× 0.88', '£240 × 0.88 = £211.20'],
                  ['Increase by 8%', '× 1.08', '£240 × 1.08 = £259.20'],
                ]),
                p('A multiplier also works backwards. If a price is **£72** after a **20% increase**, the original price was 72 ÷ 1.2 = **£60**.'),
                key('Increase by p%: multiply by 1 + p/100. Decrease by p%: multiply by 1 − p/100. To reverse a percentage change, divide by the multiplier.', 'Multipliers'),
                tip('Two changes can be combined by multiplying the multipliers. A 10% rise then a 5% rise is × 1.1 × 1.05 = × 1.155, which is a 15.5% rise in total.'),
              ],
            }),
            pg('w5m-num-p2', 'example', 'Interest and comparing amounts', {
              blocks: [
                eg('Simple interest: £500 at 4% for 3 years', ['Interest for one year: 4% of £500 = £20.', 'For 3 years: 3 × £20 = £60.', 'Total amount: £500 + £60 = £560.'], '£60 interest; £560 in total'),
                eg('Compound interest: £500 at 4% for 2 years', ['Year 1: £500 × 1.04 = £520.', 'Year 2: £520 × 1.04 = £540.80.', 'Or in one step: £500 × 1.04² = £540.80.'], '£540.80'),
                eg('Compare 3/5 and 62%', ['Change the fraction to a percentage: 3 ÷ 5 = 0.6 = 60%.', 'Compare 60% with 62%.', '62% is larger.'], '62% is larger than 3/5'),
                tip('Read the question carefully. “How much interest?” asks only for the interest. “How much in total?” asks for the original amount plus the interest.', 'Read the question'),
              ],
            }),
            pg('w5m-num-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w5m-num-1q', 'Increase £80 by 25%.', ['£100', '£105', '£20', '£125'], 0, '£80 × 1.25 = £100.'),
                num('w5m-num-2q', 'Find 15% of £260.', 39, '10% of £260 = £26 and 5% = £13. Add them: £26 + £13 = £39. Or £260 × 0.15 = £39.', { unit: '£', hint: 'Use 10% and 5% as building blocks.' }),
                fill('w5m-num-3q', 'A price of £70 is increased by 8%.', 'To increase £70 by 8%, multiply by [[1]].', [['1.08']], 'An increase of 8% means 108% of the original, which is a multiplier of 1.08.'),
                mcq('w5m-num-4q', 'A coat costs £45. In a sale it is reduced by 20%. What is the sale price?', ['£36', '£25', '£9', '£40'], 0, '£45 × 0.8 = £36. The £9 discount is already taken off.'),
              ],
            }),
            pg('w5m-num-p4', 'quiz', 'Check and recap', {
              questions: [
                num('w5m-num-q1', '£300 is invested at 2% compound interest each year. How much is the investment worth after 2 years?', 312.12, '£300 × 1.02² = £300 × 1.0404 = £312.12.', { tolerance: 0.01, unit: '£', hint: 'Use the multiplier 1.02 twice.' }),
                mcq('w5m-num-q2', 'Which is larger: 3/5 or 62%?', ['62%', '3/5', 'They are equal', 'You cannot compare them'], 0, '3/5 = 60%, which is less than 62%.'),
                tf('w5m-num-q3', 'A 10% decrease followed by a 10% increase always returns the original amount.', false, '100 × 0.9 = 90, then 90 × 1.1 = 99. The result is 99, not 100.'),
              ],
              blocks: [key('Use multipliers for percentage change. Interest questions often need the multiplier used more than once.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Number and finance checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('w5m-num-cp1', 'What is 2/5 written as a percentage?', ['40%', '25%', '52%', '20%'], 0, '2 ÷ 5 = 0.4 = 40%.'),
          num('w5m-num-cp2', 'Increase £420 by 15%.', 483, '£420 × 1.15 = £483.', { unit: '£' }),
          mcq('w5m-num-cp3', 'A jumper costs £60. In a sale it is reduced by 30%. What is the sale price?', ['£42', '£18', '£30', '£48'], 0, '£60 × 0.7 = £42.'),
          num('w5m-num-cp4', 'Maya puts £1500 in an account that pays 4% simple interest each year. How much interest does she earn in 3 years?', 180, '4% of £1500 = £60 each year. 3 × £60 = £180.', { unit: '£', hint: 'Simple interest is the same amount every year.' }),
          fill('w5m-num-cp5', 'After a 12% increase, a ticket costs £56.', 'The original price was £[[1]].', [['50']], '56 ÷ 1.12 = 50, so the original price was £50. Check: 50 × 1.12 = 56 ✓'),
        ],
      },
      booster: [
        mcq('w5m-num-b1', 'What is 25% of 240?', ['60', '25', '80', '48'], 0, '25% is a quarter: 240 ÷ 4 = 60.'),
        fill('w5m-num-b2', 'To decrease an amount by 15%, multiply it by [[1]].', [['0.85']], '100% − 15% = 85%, which is a multiplier of 0.85.'),
        num('w5m-num-b3', 'Increase £200 by 10%.', 220, '£200 × 1.1 = £220.', { unit: '£' }),
      ],
    },
    {
      id: 'wales-ps5-algebra',
      title: 'Algebra and sequences',
      strand: 'Algebra',
      yearHint: 'PS5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Simplify and expand expressions, solve linear equations, find the nth term of a linear sequence, and read gradients and intercepts from straight-line graphs.',
      objectives: [
        'Simplify expressions and solve equations.',
        'Recognise and use sequences and graphs.',
      ],
      skills: ['Expanding brackets', 'Solving linear equations', 'nth term of a sequence', 'Straight-line graphs'],
      sources: [WJEC_SOURCE],
      lessons: [
        {
          id: 'w5m-algebra-sequences',
          title: 'Expressions, sequences and graphs',
          subtitle: 'From algebra rules to straight lines',
          objective: 'Expand brackets, solve linear equations, find the nth term of a linear sequence and identify the gradient and y-intercept of a straight line.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Expand', meaning: 'Multiply out a bracket, for example 3(x + 4) = 3x + 12.' },
            { term: 'nth term', meaning: 'A rule with n in it that gives any term of a sequence from its position number n.' },
            { term: 'Gradient', meaning: 'The steepness of a straight line: the number of steps up for each step across.' },
            { term: 'y-intercept', meaning: 'The value of y where a graph crosses the y-axis.' },
          ],
          flashcards: [
            fc('Expand 3(x + 5).', '3x + 15'),
            fc('Find the nth term of 5, 8, 11, 14, …', '3n + 2'),
            fc('What are the gradient and y-intercept of y = 5x − 3?', 'Gradient 5, y-intercept −3.'),
          ],
          pages: [
            pg('w5m-alg-p1', 'teach', 'Expressions and equations', {
              tutorLine: 'Algebra lets us describe patterns and unknowns. Let’s warm up by simplifying, expanding and solving.',
              blocks: [
                p('To **simplify**, collect like terms: 3x + 2 − x + 5 = **2x + 7**. To **expand** a bracket, multiply each term inside by the number outside: 3(x + 4) = **3x + 12**.'),
                eg('Solve 4x − 5 = 23', ['Add 5 to both sides: 4x = 28.', 'Divide both sides by 4: x = 7.', 'Check: 4 × 7 − 5 = 23 ✓'], 'x = 7'),
                eg('Expand and simplify 2(x + 3) + 5x', ['Expand: 2x + 6 + 5x.', 'Collect like terms: 2x + 5x = 7x.', 'The simplified expression is 7x + 6.'], '7x + 6'),
                key('Only like terms can be collected. Multiply the number outside a bracket by every term inside it.', 'Rules of algebra'),
              ],
            }),
            pg('w5m-alg-p2', 'example', 'Sequences and straight-line graphs', {
              blocks: [
                eg('Find the nth term of 4, 7, 10, 13, …', ['The terms go up by 3 each time, so the rule starts 3n.', 'For n = 1, 3n = 3. The first term is 4, which is 1 more.', 'The nth term is 3n + 1. Check n = 4: 3 × 4 + 1 = 13 ✓'], '3n + 1'),
                eg('Find the nth term of 11, 8, 5, 2, …', ['The terms go down by 3 each time, so the rule starts −3n.', 'For n = 1, −3n = −3. The first term is 11, which is 14 more.', 'The nth term is −3n + 14, or 14 − 3n.'], '14 − 3n'),
                p('A straight-line graph has an equation in the form **y = mx + c**. The number **m** is the **gradient** (how steep the line is). The number **c** is the **y-intercept**, the point where the line crosses the y-axis at (0, c).'),
                eg('For y = 2x + 1, find y when x = 4', ['Substitute x = 4: y = 2 × 4 + 1.', 'y = 8 + 1 = 9. The point (4, 9) lies on the line.'], 'y = 9'),
                tip('In y = 5x − 3, the gradient is 5 and the y-intercept is −3, so the line crosses the y-axis at (0, −3).', 'Reading y = mx + c'),
              ],
            }),
            pg('w5m-alg-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w5m-alg-1q', 'Expand 3(x + 5).', ['3x + 15', '3x + 5', 'x + 15', '3x + 8'], 0, 'Multiply both terms inside the bracket by 3: 3 × x = 3x and 3 × 5 = 15.'),
                num('w5m-alg-2q', 'Solve 4x − 5 = 23.', 7, 'Add 5 to both sides: 4x = 28. Divide by 4: x = 7.', { hint: 'Add 5 first, then divide by 4.' }),
                fill('w5m-alg-3q', 'Find the nth term of 5, 8, 11, 14, …', 'The nth term is 3n + [[1]].', [['2']], 'The common difference is 3, so the rule is 3n. For n = 1, 3n = 3, and the first term is 5, so add 2: 3n + 2.'),
                mcq('w5m-alg-4q', 'What is the gradient of the line y = 5x − 3?', ['5', '−3', '3', '5x'], 0, 'In y = mx + c the gradient is m, the number multiplying x: 5.'),
              ],
            }),
            pg('w5m-alg-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w5m-alg-q1', 'What is the nth term of 2, 6, 10, 14, …?', ['4n − 2', '2n + 4', '4n + 2', 'n + 4'], 0, 'The difference is 4, so the rule starts 4n. For n = 1, 4n = 4 and the first term is 2, so subtract 2: 4n − 2.'),
                num('w5m-alg-q2', 'Solve 3(x + 2) = 21.', 5, 'Expand: 3x + 6 = 21. Subtract 6: 3x = 15. Divide by 3: x = 5.', { hint: 'You can expand the bracket, or divide both sides by 3 first.' }),
                tf('w5m-alg-q3', 'The graph of y = 2x + 3 crosses the y-axis at (0, 3).', true, 'The y-intercept is 3, so the line crosses the y-axis at (0, 3).'),
              ],
              blocks: [key('Expand by multiplying every term inside the bracket. Do the same to both sides to solve an equation. For y = mx + c: gradient m, y-intercept c.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Algebra and sequences checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('w5m-alg-cp1', 'Simplify 7a − 3a + 2.', ['4a + 2', '6a', '4a', '9a'], 0, '7a − 3a = 4a, and the 2 stays separate: 4a + 2.'),
          num('w5m-alg-cp2', 'Solve 6x = 54.', 9, 'Divide both sides by 6: x = 54 ÷ 6 = 9.', { hint: 'Divide by 6.' }),
          num('w5m-alg-cp3', 'The nth term of a sequence is 4n − 1. What is the 10th term?', 39, 'Substitute n = 10: 4 × 10 − 1 = 40 − 1 = 39.', { hint: 'Replace n with 10.' }),
          mcq('w5m-alg-cp4', 'Which point lies on the line y = 3x − 1?', ['(2, 5)', '(0, 1)', '(1, 3)', '(3, 7)'], 0, 'When x = 2, y = 3 × 2 − 1 = 5, so (2, 5) lies on the line.'),
          fill('w5m-alg-cp5', 'Expand 2(x + 7).', '2(x + 7) = 2x + [[1]]', [['14']], 'Multiply both terms by 2: 2 × x = 2x and 2 × 7 = 14.'),
        ],
      },
      booster: [
        num('w5m-alg-b1', 'If x = 4, find the value of 3x + 2.', 14, '3 × 4 + 2 = 12 + 2 = 14.'),
        mcq('w5m-alg-b2', 'What is the nth term of 6, 10, 14, 18, …?', ['4n + 2', '4n', '6n + 4', '2n + 4'], 0, 'The difference is 4, so the rule starts 4n. For n = 1, 4n = 4 and the first term is 6, so add 2: 4n + 2.'),
        tf('w5m-alg-b3', '5x means 5 + x.', false, '5x means 5 multiplied by x, not 5 plus x.'),
      ],
    },
    {
      id: 'wales-ps5-geometry',
      title: 'Geometry and measurement',
      strand: 'Geometry',
      yearHint: 'PS5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use angle facts in triangles and quadrilaterals, Pythagoras’ theorem and the trigonometric ratios, and calculate areas, surface areas and the volumes of prisms including cylinders.',
      objectives: [
        'Use angle facts and trigonometry in 2D and 3D shapes.',
        'Calculate area, surface area and volume.',
      ],
      skills: ['Angle facts', 'Pythagoras’ theorem', 'Trigonometric ratios', 'Area, surface area and volume'],
      sources: [WJEC_SOURCE],
      lessons: [
        {
          id: 'w5m-geometry-measure',
          title: 'Angles, triangles and volume',
          subtitle: 'Angle facts, Pythagoras, trigonometry and measures',
          objective: 'Find missing angles, use Pythagoras’ theorem and sin, cos and tan, and calculate the area, surface area and volume of common shapes.',
          minutes: 12,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hypotenuse', meaning: 'The longest side of a right-angled triangle. It is opposite the right angle.' },
            { term: 'Pythagoras’ theorem', meaning: 'In a right-angled triangle, a² + b² = c², where c is the hypotenuse.' },
            { term: 'Prism', meaning: 'A 3D shape with the same cross-section all the way along, such as a cuboid or a cylinder.' },
            { term: 'Surface area', meaning: 'The total area of all the faces of a 3D shape.' },
          ],
          flashcards: [
            fc('Angles in a triangle add up to…', '180°'),
            fc('Angles in a quadrilateral add up to…', '360°'),
            fc('State Pythagoras’ theorem.', 'a² + b² = c², where c is the hypotenuse.'),
            fc('How do you find the volume of a prism?', 'Area of cross-section × length.'),
          ],
          pages: [
            pg('w5m-geo-p1', 'teach', 'Angle facts and area', {
              tutorLine: 'Let’s start with angles and area. These facts come up again and again in GCSE questions.',
              blocks: [
                table(['Angle fact', 'Sum'], [
                  ['Angles on a straight line', '180°'],
                  ['Angles around a point', '360°'],
                  ['Angles in a triangle', '180°'],
                  ['Angles in a quadrilateral', '360°'],
                ]),
                eg('Find the third angle of a triangle', ['Two angles are 35° and 65°.', '35 + 65 = 100.', '180 − 100 = 80.'], '80°'),
                p('**Area formulas:** rectangle = length × width; triangle = ½ × base × perpendicular height; parallelogram = base × height; trapezium = ½(a + b) × h. For a circle, area = πr² and circumference = 2πr.'),
                eg('Area of a triangle', ['Base = 10 cm, perpendicular height = 6 cm.', 'Area = ½ × 10 × 6 = 30.'], '30 cm²'),
                key('Only use a height that is perpendicular (at right angles) to the base. For circles use area = πr² and circumference = 2πr.', 'Angles and area'),
              ],
            }),
            pg('w5m-geo-p2', 'example', 'Pythagoras, trigonometry and volume', {
              blocks: [
                eg('Pythagoras: find the hypotenuse', ['Legs a = 6 cm and b = 8 cm.', 'a² + b² = 36 + 64 = 100.', 'c = √100 = 10 cm.'], '10 cm'),
                eg('Pythagoras: find a shorter side', ['Hypotenuse c = 13 cm and one leg a = 5 cm.', 'b² = c² − a² = 169 − 25 = 144.', 'b = √144 = 12 cm.'], '12 cm'),
                p('**Trigonometry** works in right-angled triangles. Label the sides from the angle θ: **opposite** is across from θ, **adjacent** is next to θ, and the **hypotenuse** is the longest side. Remember **SOH CAH TOA**: sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, tan θ = opposite ÷ adjacent.'),
                eg('Find an angle with sin', ['The side opposite θ is 5 cm and the hypotenuse is 10 cm.', 'sin θ = 5 ÷ 10 = 0.5.', 'θ = 30°.'], '30°'),
                eg('Volume of a prism', ['Volume = area of cross-section × length.', 'Cuboid 5 cm × 3 cm × 4 cm: 5 × 3 × 4 = 60 cm³.', 'Cylinder, radius 3 cm and height 10 cm: π × 3² × 10 ≈ 282.6 cm³ (using π ≈ 3.14).'], '60 cm³; about 282.6 cm³'),
                eg('Surface area of a cuboid', ['5 cm × 3 cm × 4 cm has three pairs of faces.', 'Surface area = 2(lw + lh + wh) = 2(15 + 20 + 12) = 94 cm².'], '94 cm²'),
                tip('Check units: area is measured in square units (cm²), volume in cubic units (cm³).', 'Units'),
              ],
            }),
            pg('w5m-geo-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w5m-geo-1q', 'Find the area of a triangle with base 10 cm and perpendicular height 6 cm.', ['30 cm²', '60 cm²', '16 cm²', '36 cm²'], 0, 'Area = ½ × base × height = ½ × 10 × 6 = 30 cm².'),
                num('w5m-geo-2q', 'A right-angled triangle has legs of length 6 cm and 8 cm. How long is the hypotenuse?', 10, '6² + 8² = 36 + 64 = 100. √100 = 10 cm.', { unit: 'cm', hint: 'Use a² + b² = c².' }),
                mcq('w5m-geo-3q', 'Angles in a quadrilateral add up to…', ['360°', '180°', '270°', '540°'], 0, 'A quadrilateral can be split into two triangles, so its angles add to 2 × 180° = 360°.'),
                num('w5m-geo-4q', 'Find the volume of a cuboid measuring 5 cm by 3 cm by 4 cm.', 60, 'Volume = length × width × height = 5 × 3 × 4 = 60 cm³.', { unit: 'cm³' }),
              ],
            }),
            pg('w5m-geo-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w5m-geo-q1', 'In a right-angled triangle, which ratio gives sin θ?', ['Opposite ÷ hypotenuse', 'Adjacent ÷ hypotenuse', 'Opposite ÷ adjacent', 'Hypotenuse ÷ opposite'], 0, 'SOH: sin θ = opposite ÷ hypotenuse.'),
                fill('w5m-geo-q2', 'The circumference of a circle with radius r is 2π[[1]] (or π times the diameter).', [['r']], 'Circumference = 2πr, where r is the radius.'),
                num('w5m-geo-q3', 'Find the volume of a cylinder with radius 3 cm and height 10 cm. Use π ≈ 3.14 and give your answer in cm³.', 282.6, 'Volume = πr²h ≈ 3.14 × 9 × 10 = 282.6 cm³.', { tolerance: 0.5, unit: 'cm³', hint: 'Volume = π × r² × h.' }),
              ],
              blocks: [key('Angles: triangle 180°, quadrilateral 360°. Pythagoras: a² + b² = c². SOH CAH TOA for trigonometry. Volume of a prism = cross-section area × length.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Geometry and measurement checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('w5m-geo-cp1', 'Two angles of a triangle are 35° and 65°. What is the third angle?', ['80°', '100°', '90°', '70°'], 0, '35 + 65 = 100, and 180 − 100 = 80°.'),
          num('w5m-geo-cp2', 'A right-angled triangle has hypotenuse 13 cm and one leg 5 cm. How long is the other leg?', 12, 'b² = 13² − 5² = 169 − 25 = 144, so b = √144 = 12 cm.', { unit: 'cm', hint: 'Here you subtract because you are finding a shorter side.' }),
          mcq('w5m-geo-cp3', 'Find the area of a circle with radius 5 cm. Use π ≈ 3.14.', ['78.5 cm²', '31.4 cm²', '15.7 cm²', '157 cm²'], 0, 'Area = πr² ≈ 3.14 × 25 = 78.5 cm².'),
          num('w5m-geo-cp4', 'Find the surface area of a cuboid measuring 5 cm by 3 cm by 4 cm.', 94, 'Surface area = 2(lw + lh + wh) = 2(15 + 20 + 12) = 2 × 47 = 94 cm².', { unit: 'cm²' }),
          num('w5m-geo-cp5', 'In a right-angled triangle, the side opposite angle θ is 6 cm and the hypotenuse is 12 cm. Work out θ in degrees.', 30, 'sin θ = 6 ÷ 12 = 0.5, and sin⁻¹(0.5) = 30°, so θ = 30°.', { unit: '°', hint: 'First find sin θ, then ask which angle has that sine.' }),
        ],
      },
      booster: [
        mcq('w5m-geo-b1', 'Angles on a straight line add up to…', ['180°', '360°', '90°', '270°'], 0, 'A straight line is a half turn: 180°.'),
        num('w5m-geo-b2', 'Find the area of a rectangle 7 cm by 4 cm.', 28, 'Area = length × width = 7 × 4 = 28 cm².', { unit: 'cm²' }),
        tf('w5m-geo-b3', 'The volume of a prism is the area of its cross-section multiplied by its length.', true, 'Volume of a prism = area of cross-section × length.'),
      ],
    },
    {
      id: 'wales-ps5-stats',
      title: 'Statistics and probability',
      strand: 'Statistics and probability',
      yearHint: 'PS5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Calculate the mean, median, mode and range, compare data sets using averages and spread, find probabilities from equally likely outcomes and estimate probability from relative frequencies.',
      objectives: [
        'Interpret and compare data sets.',
        'Calculate and estimate probabilities.',
      ],
      skills: ['Averages and range', 'Comparing data sets', 'Probability and relative frequency'],
      sources: [WJEC_SOURCE],
      lessons: [
        {
          id: 'w5m-stats-probability',
          title: 'Averages, spread and probability',
          subtitle: 'Comparing data and measuring chance',
          objective: 'Find the mean, median, mode and range of a data set, use them to compare sets, and calculate or estimate probabilities.',
          minutes: 11,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Median', meaning: 'The middle value when the data is written in order. With an even number of values, it is the mean of the two middle values.' },
            { term: 'Mode', meaning: 'The value that appears most often.' },
            { term: 'Range', meaning: 'The largest value minus the smallest value. It measures the spread of the data.' },
            { term: 'Relative frequency', meaning: 'The number of times an event happens divided by the number of trials. It estimates probability.' },
          ],
          flashcards: [
            fc('How do you find the median?', 'Put the values in order and take the middle one (or the mean of the two middle ones).'),
            fc('What is the mode?', 'The value that appears most often.'),
            fc('Two coins are flipped. What is P(two heads)?', '1/4'),
            fc('How do you estimate probability from an experiment?', 'Number of successes ÷ total number of trials (relative frequency).'),
          ],
          pages: [
            pg('w5m-sta-p1', 'teach', 'Averages and range', {
              tutorLine: 'Let’s look at four ways to describe data: mean, median, mode and range.',
              blocks: [
                p('The **mean** is the total of the values divided by how many values there are. The **median** is the middle value in an ordered list. The **mode** is the most common value. The **range** is the largest value minus the smallest value.'),
                eg('Find the averages of 4, 7, 7, 9, 13', ['Mean: total = 40, and 40 ÷ 5 = 8.', 'Median: in order, the middle value is 7.', 'Mode: 7 appears most often.', 'Range: 13 − 4 = 9.'], 'mean 8 · median 7 · mode 7 · range 9'),
                p('Use averages and range together to **compare data sets**. Two classes might have the same mean score, but the class with the larger range has more spread out results. A smaller range often means the results are more consistent.'),
                eg('Compare two sets with an even number of values', ['Data: 2, 5, 8, 11. The two middle values are 5 and 8.', 'Median = (5 + 8) ÷ 2 = 6.5.'], 'Median 6.5'),
                key('Always put the data in order before finding the median. The range measures spread, not a typical value.', 'Averages'),
              ],
            }),
            pg('w5m-sta-p2', 'example', 'Probability and relative frequency', {
              blocks: [
                p('Probability is measured on a scale from **0** (impossible) to **1** (certain). For equally likely outcomes, P(event) = number of favourable outcomes ÷ total number of outcomes.'),
                eg('Rolling a fair six-sided die', ['P(rolling a 4) = 1/6.', 'P(rolling an even number) = 3/6 = 1/2.', 'P(rolling a number greater than 2) = 4/6 = 2/3.'], '1/6 · 1/2 · 2/3'),
                eg('Two fair coins are flipped', ['List all outcomes: HH, HT, TH, TT. There are 4.', 'P(two heads) = 1/4.', 'P(at least one head) = 3/4.', 'P(exactly one head) = 2/4 = 1/2.'], '1/4 · 3/4 · 1/2'),
                p('The probability that an event does **not** happen is **1 − P(event)**. If P(rain) = 0.3, then P(no rain) = 1 − 0.3 = 0.7.'),
                eg('Estimate probability from an experiment', ['A spinner lands on red 42 times in 200 spins.', 'Relative frequency = 42 ÷ 200 = 0.21.', 'So the estimated probability of red is 0.21.'], '0.21'),
                tip('A relative frequency from an experiment is only an estimate. More trials usually give a better estimate.', 'Estimating'),
              ],
            }),
            pg('w5m-sta-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w5m-sta-1q', 'What is the median of 3, 8, 5, 9 and 7?', ['7', '8', '5', '6'], 0, 'In order the values are 3, 5, 7, 8, 9. The middle value is 7.'),
                num('w5m-sta-2q', 'Find the mean of 4, 9, 11 and 14.', 9.5, '4 + 9 + 11 + 14 = 38, and 38 ÷ 4 = 9.5.', { hint: 'Add the values, then divide by 4.' }),
                fill('w5m-sta-3q', 'A fair six-sided die is rolled once. Write the probability of rolling a number greater than 2 as a fraction in its simplest form.', 'P(number greater than 2) = [[1]]', [['2/3']], 'The numbers greater than 2 are 3, 4, 5 and 6: 4 outcomes out of 6. 4/6 simplifies to 2/3.'),
                mcq('w5m-sta-4q', 'A bag has 4 red and 6 blue counters. One counter is picked at random. What is P(blue)?', ['3/5', '2/5', '1/6', '5/8'], 0, 'There are 10 counters and 6 are blue: 6/10 = 3/5.'),
              ],
            }),
            pg('w5m-sta-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w5m-sta-q1', 'Eight learners own 0, 1, 1, 2, 2, 2, 3 and 5 pets. What is the median number of pets?', ['2', '2.5', '1.5', '3'], 0, 'The values are already in order. The two middle values (4th and 5th) are both 2, so the median is 2.'),
                num('w5m-sta-q2', 'A spinner lands on red 42 times in 200 spins. Estimate the probability of red as a decimal.', 0.21, 'Relative frequency = 42 ÷ 200 = 0.21.', { hint: 'Divide the successes by the total number of spins.' }),
                tf('w5m-sta-q3', 'A probability can be greater than 1.', false, 'Probabilities are always between 0 and 1 inclusive.'),
              ],
              blocks: [key('Mean = total ÷ count. Median = middle in order. Mode = most common. Range = largest − smallest. P(not A) = 1 − P(A).', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Statistics and probability checkpoint',
        passMark: 0.7,
        minutes: 11,
        questions: [
          mcq('w5m-sta-cp1', 'What is the mode of 2, 5, 5, 7, 9, 9, 9 and 12?', ['9', '7', '6.75', '5'], 0, 'The value 9 appears four times, more often than any other value.'),
          num('w5m-sta-cp2', 'Find the range of 14, 9, 21, 16 and 11.', 12, 'Largest 21 minus smallest 9 gives 12.', { hint: 'Largest minus smallest.' }),
          num('w5m-sta-cp3', 'Find the mean of 7, 10, 13 and 18.', 12, '7 + 10 + 13 + 18 = 48, and 48 ÷ 4 = 12.'),
          mcq('w5m-sta-cp4', 'Two fair coins are flipped. What is the probability of getting two heads?', ['1/4', '1/2', '3/4', '1/3'], 0, 'The four equally likely outcomes are HH, HT, TH and TT. Only one is two heads, so the probability is 1/4.'),
          fill('w5m-sta-cp5', 'A fair six-sided die is rolled once.', 'The probability of rolling a 4 is [[1]].', [['1/6']], 'There are 6 equally likely outcomes and only one of them is a 4.'),
        ],
      },
      booster: [
        mcq('w5m-sta-b1', 'What is the mode of 4, 4, 1, 6, 1 and 4?', ['4', '1', '6', '3'], 0, 'The value 4 appears three times, more often than any other value.'),
        num('w5m-sta-b2', 'Find the median of 2, 9, 4, 7 and 5.', 5, 'In order: 2, 4, 5, 7, 9. The middle value is 5.'),
        tf('w5m-sta-b3', 'The range is the difference between the largest and smallest values.', true, 'Range = largest value − smallest value.'),
      ],
    },
  ],
});
