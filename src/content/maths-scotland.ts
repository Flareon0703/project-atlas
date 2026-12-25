import { course, eg, fc, fill, key, mcq, mt, num, p, pg, REVIEW_DATE, tf, tip, ul, vocab, written } from './builders';
import type { Course } from './types';

const CFE = 'https://education.gov.scot/curriculum-for-excellence/';
const SQA_N5 = 'https://www.sqa.org.uk/sqa/47441.html';

export const scotlandN5Maths: Course = course({
  id: 'scotland-n5-maths',
  nation: 'scotland',
  stageId: 'scotland-senior',
  subjectId: 'maths',
  qualification: 'national-5',
  title: 'National 5 Mathematics',
  subtitle: 'Senior Phase · SQA / Qualifications Scotland · C847 75',
  description: 'National 5 Mathematics: percentages and finance, algebraic skills, geometric skills, trigonometry, and statistics. Clear teaching, worked examples and exam-style practice. Usually taken in S4, but you can study it in any year.',
  tutorId: 'felix',
  yearHint: 'Senior Phase · usually S4',
  specs: ['sqa-n5-maths'],
  sources: [SQA_N5],
  topics: [
    {
      id: 'n5-percentages-finance',
      title: 'Percentages and finance',
      strand: 'Applications — number and measure',
      yearHint: 'National 5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use multipliers with confidence for percentage change, compound interest, appreciation and depreciation.',
      objectives: [
        'Calculate a percentage increase or decrease using a multiplier.',
        'Calculate compound interest and the appreciation or depreciation of an amount.',
        'Solve real-life financial problems involving percentages.',
      ],
      skills: ['Using multipliers', 'Repeated percentage change', 'Financial problem solving'],
      specRefs: { 'sqa-n5-maths': 'Mathematics: Applications — percentage calculations, compound interest, appreciation and depreciation' },
      lessons: [
        {
          id: 'n5-percentage-multipliers',
          title: 'Percentages: the multiplier method',
          subtitle: 'Increase and decrease in one step',
          objective: 'Calculate a percentage increase or decrease using a single multiplier.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Multiplier', meaning: 'A single number you multiply by to find a percentage change. For a 15% increase the multiplier is 1.15.' },
            { term: 'Percentage increase', meaning: 'An amount added on, such as a 20% rise in price.' },
            { term: 'Percentage decrease', meaning: 'An amount taken away, such as a 25% discount.' },
          ],
          flashcards: [fc('What multiplier increases an amount by 15%?', '1.15'), fc('What multiplier decreases an amount by 12%?', '0.88'), fc('Increase 80 by 15%.', '92')],
          pages: [
            pg('s1-p1', 'teach', 'One number does the whole job', {
              tutorLine: 'Hello! I’m Felix. For percentage change, a multiplier saves time and reduces mistakes. Let’s see where it comes from.',
              blocks: [
                p('To increase an amount by 15%, you keep 100% of it and add 15%, giving 115% of the original. As a decimal, 115% is 115 ÷ 100 = **1.15**.'),
                eg('Increase 80 by 15%', ['100% + 15% = 115%.', 'The multiplier is 115 ÷ 100 = 1.15.', '80 × 1.15 = 92.'], '80 increased by 15% is 92.'),
                p('To decrease by 15%, you keep 85% of the amount (100% − 15%). The multiplier is 0.85.'),
                key('For an increase of r%, multiply by 1 + r/100. For a decrease of r%, multiply by 1 − r/100.', 'Multipliers'),
              ],
            }),
            pg('s1-p2', 'teach', 'Choosing the right multiplier', {
              blocks: [
                eg('Decrease 60 by 12%', ['100% − 12% = 88%.', 'Multiplier = 88 ÷ 100 = 0.88.', '60 × 0.88 = 52.8.'], '60 decreased by 12% is 52.8.'),
                eg('A coat costs £40. It is reduced by 25%.', ['Decrease of 25%: multiplier = 1 − 0.25 = 0.75.', '£40 × 0.75 = £30.'], 'The sale price is £30.'),
                tip('Check your multiplier makes sense: an increase needs a multiplier greater than 1, and a decrease needs a multiplier less than 1.'),
                vocab([['+5%', 'multiply by 1.05'], ['+100%', 'multiply by 2'], ['−10%', 'multiply by 0.9'], ['−50%', 'multiply by 0.5']]),
              ],
            }),
            pg('s1-p3', 'practice', 'Your turn', {
              questions: [
                num('s1-p1q', 'Increase 50 by 20%.', 60, 'Multiplier = 1 + 0.20 = 1.20. 50 × 1.20 = 60.', { hint: 'Use the multiplier 1.2.' }),
                fill('s1-p2q', 'To decrease an amount by 15%, multiply by [[1]].', [['0.85']], '100% − 15% = 85%, and 85 ÷ 100 = 0.85.'),
                mcq('s1-p3q', 'A coat costs £40. It is reduced by 25%. What is the new price?', ['£30', '£10', '£35', '£50'], 0, 'Multiplier = 0.75. £40 × 0.75 = £30.'),
              ],
            }),
            pg('s1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('s1-q1', 'To increase an amount by 8%, you multiply by 1.08.', true, '100% + 8% = 108%, and 108 ÷ 100 = 1.08.'),
                num('s1-q2', 'Decrease 240 by 10%.', 216, 'Multiplier = 0.9. 240 × 0.9 = 216.', { hint: '0.9 × 240' }),
              ],
              blocks: [key('Increase of r% → multiplier 1 + r/100. Decrease of r% → multiplier 1 − r/100.', 'Remember')],
            }),
          ],
        },
        {
          id: 'n5-compound-interest',
          title: 'Compound interest and appreciation',
          subtitle: 'Repeated percentage change',
          objective: 'Use powers of a multiplier to calculate compound interest, appreciation and depreciation.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Compound interest', meaning: 'Interest added to the account each year, so that later interest is calculated on the new, larger balance.' },
            { term: 'Appreciation', meaning: 'An increase in value over time.' },
            { term: 'Depreciation', meaning: 'A decrease in value over time.' },
          ],
          flashcards: [fc('What is the formula for compound interest?', 'Final amount = starting amount × multiplier^n, where n is the number of years.'), fc('£1000 at 3% compound interest for 2 years?', '£1000 × 1.03² = £1060.90')],
          pages: [
            pg('s2-p1', 'teach', 'Interest on interest', {
              tutorLine: 'With compound interest, the interest itself earns interest. Multipliers and powers handle this neatly.',
              blocks: [
                p('Simple interest adds the same amount each year. **Compound interest** is different: each year’s interest stays in the account and earns interest too.'),
                eg('£1000 at 3% compound interest for 2 years', ['Year 1 multiplier: 1.03.', 'After 1 year: £1000 × 1.03 = £1030.', 'Year 2 uses the new balance: £1030 × 1.03 = £1060.90.', 'Shortcut: £1000 × 1.03 × 1.03 = £1000 × 1.03².'], '£1060.90'),
                key('For repeated percentage change: final amount = starting amount × multiplier^n, where n is the number of years (or periods).', 'The formula'),
                tip('Use the power button on your calculator, or type 1.03 × 1.03 for two years.'),
              ],
            }),
            pg('s2-p2', 'example', 'Appreciation and depreciation', {
              blocks: [
                eg('A house worth £180,000 appreciates by 4% each year for 3 years', ['Multiplier for +4% is 1.04.', 'After 3 years: £180,000 × 1.04³.', '£180,000 × 1.124864 = £202,475.52 (to the nearest penny).'], 'About £202,475.52'),
                eg('A car worth £12,000 depreciates by 15% each year for 2 years', ['Multiplier for −15% is 0.85.', 'After 2 years: £12,000 × 0.85².', '£12,000 × 0.7225 = £8,670.'], '£8,670'),
                vocab([['Appreciation', 'value goes up → multiplier greater than 1'], ['Depreciation', 'value goes down → multiplier less than 1']]),
              ],
            }),
            pg('s2-p3', 'practice', 'Your turn', {
              questions: [
                num('s2-p1q', '£500 is invested at 2% compound interest per year. How much is it worth after 2 years? Give your answer in pounds to the nearest penny.', 520.2, 'Multiplier = 1.02. £500 × 1.02² = £500 × 1.0404 = £520.20.', { tolerance: 0.011, hint: '£500 × 1.02²' }),
                mcq('s2-p2q', 'Which multiplier gives 4% depreciation each year?', ['0.96', '1.04', '0.4', '1.4'], 0, 'Depreciation of 4% leaves 96%, which is 0.96 as a decimal.'),
                fill('s2-p3q', 'After one year, a population of 200 grows by 10%. It becomes [[1]].', [['220']], '200 × 1.10 = 220.'),
              ],
            }),
            pg('s2-p4', 'quiz', 'Check and recap', {
              questions: [
                num('s2-q1', '£1000 is invested at 3% compound interest for 2 years. What is it worth? Give your answer in pounds to the nearest penny.', 1060.9, '£1000 × 1.03² = £1000 × 1.0609 = £1060.90.', { tolerance: 0.011, hint: 'Use 1.03².' }),
                tf('s2-q2', 'Depreciation means the value of an item goes down over time.', true, 'Depreciation is a repeated percentage decrease.'),
              ],
              blocks: [key('Compound change: starting amount × multiplier^n. Appreciation uses a multiplier above 1; depreciation uses a multiplier below 1.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Percentages and finance checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('s5cp-1', 'What is the multiplier for a 30% increase?', ['1.3', '0.7', '1.03', '3'], 0, '100% + 30% = 130%, and 130 ÷ 100 = 1.3.'),
          fill('s5cp-2', 'What multiplier represents a 25% decrease? [[1]]', [['0.75']], '100% − 25% = 75%, and 75 ÷ 100 = 0.75.'),
          num('s5cp-3', 'Increase 140 by 15%.', 161, '140 × 1.15 = 161.', { hint: 'Multiply by 1.15.' }),
          mcq('s5cp-4', 'A jacket costs £64 and is reduced by 25% in a sale. What is the sale price?', ['£48', '£16', '£39', '£80'], 0, 'Multiplier = 0.75. £64 × 0.75 = £48.'),
          num('s5cp-5', '£2000 is invested at 4% compound interest per year. What is it worth after 2 years? Give your answer in pounds.', 2163.2, '£2000 × 1.04² = £2000 × 1.0816 = £2163.20.', { tolerance: 0.011, hint: '£2000 × 1.04²' }),
          mcq('s5cp-6', 'A machine worth £8000 depreciates by 10% each year. What is it worth after 2 years?', ['£6480', '£6400', '£7200', '£8000'], 0, '£8000 × 0.9² = £8000 × 0.81 = £6480.'),
          fill('s5cp-7', 'A population of 1500 grows by 2% in one year. It becomes [[1]].', [['1530']], '1500 × 1.02 = 1530.'),
          written('s5cp-8', 'Explain the difference between simple interest and compound interest.', 2, [
            { text: 'Simple interest is calculated only on the original amount each year.', accepted: ['original amount', 'only on the original', 'starting amount', 'same amount each year', 'does not earn interest'] },
            { text: 'Compound interest is calculated on the original amount plus previously added interest, so the interest earns interest.', accepted: ['interest on interest', 'earns interest', 'previous interest', 'added interest', 'new balance', 'on interest'] },
          ], 'Simple interest is calculated only on the original amount every year. Compound interest is calculated on the original amount plus any interest already added, so interest earns interest and the total grows faster.', 'Refer to what the interest is calculated on in each case.'),
        ],
      },
      booster: [
        mcq('s5b-1', 'What is the multiplier for a 10% increase?', ['1.1', '0.9', '1.01', '10'], 0, '100% + 10% = 110%, so the multiplier is 1.1.'),
        num('s5b-2', 'Increase 30 by 10%.', 33, '30 × 1.1 = 33.', { hint: 'Multiply by 1.1.' }),
        fill('s5b-3', 'A 20% decrease uses the multiplier [[1]].', [['0.8']], '100% − 20% = 80%, so the multiplier is 0.8.'),
        num('s5b-4', '£100 is invested at 10% compound interest for 2 years. What is it worth?', 121, '£100 × 1.1² = £100 × 1.21 = £121.', { tolerance: 0.011, hint: '£100 × 1.1²' }),
      ],
    },
    {
      id: 'n5-algebra',
      title: 'Algebraic skills',
      strand: 'Algebra and reasoning',
      yearHint: 'National 5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Simplify and factorise expressions, then solve linear and quadratic equations.',
      objectives: [
        'Simplify and factorise algebraic expressions.',
        'Solve linear equations, simultaneous equations and quadratic equations.',
      ],
      skills: ['Factorising', 'Expanding brackets', 'Solving equations'],
      specRefs: { 'sqa-n5-maths': 'Mathematics: Expressions and functions — algebraic skills' },
      lessons: [
        {
          id: 'n5m-algebraic-skills',
          title: 'Factorising and solving equations',
          subtitle: 'From brackets to solutions',
          objective: 'Factorise algebraic expressions and use factorising to solve quadratic equations.',
          minutes: 12,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Factorise', meaning: 'Write an expression as a product of factors, such as 6x + 9 = 3(2x + 3).' },
            { term: 'Quadratic equation', meaning: 'An equation where the highest power of the variable is 2, such as x² + 5x + 6 = 0.' },
            { term: 'Roots', meaning: 'The solutions of an equation. The roots of (x − 2)(x + 3) = 0 are x = 2 and x = −3.' },
          ],
          flashcards: [
            fc('Factorise x² − 25.', '(x − 5)(x + 5)'),
            fc('Solve (x − 3)(x + 4) = 0.', 'x = 3 or x = −4'),
            fc('Factorise 8x + 12.', '4(2x + 3)'),
          ],
          pages: [
            pg('n5m-alg-p1', 'teach', 'Factorising: putting brackets back in', {
              tutorLine: 'Hi, I’m Felix. Factorising is the reverse of expanding brackets. Look for a common factor first, then look for special patterns.',
              blocks: [
                p('**Expanding** removes brackets: 3(2x + 3) = 6x + 9. **Factorising** does the opposite. To factorise 6x + 9, take out the highest common factor of 6x and 9, which is 3.'),
                eg('Factorise 6x + 9', ['The highest common factor of 6x and 9 is 3.', '6x ÷ 3 = 2x and 9 ÷ 3 = 3.', 'So 6x + 9 = 3(2x + 3).'], '3(2x + 3)'),
                p('Some quadratics have a special pattern. A **difference of two squares** takes the form a² − b² and factorises to (a − b)(a + b).'),
                eg('Factorise x² − 16', ['x² is the square of x, and 16 is the square of 4.', 'So x² − 16 = (x − 4)(x + 4).'], '(x − 4)(x + 4)'),
                key('Always check by expanding your answer. 3(2x + 3) expands back to 6x + 9.', 'Check it'),
                tip('A common factor can be a number, a letter, or both. For example, 5x² + 10x = 5x(x + 2).'),
              ],
            }),
            pg('n5m-alg-p2', 'teach', 'Solving quadratics by factorising', {
              tutorLine: 'Once a quadratic is factorised, solving it is quick. If two things multiply to give zero, at least one of them must be zero.',
              blocks: [
                p('To solve a quadratic equation by factorising, first rearrange it so that one side is zero. Then factorise the other side.'),
                eg('Solve x² + 5x + 6 = 0', ['Look for two numbers that multiply to 6 and add to 5: they are 2 and 3.', 'Factorise: (x + 2)(x + 3) = 0.', 'So x + 2 = 0 or x + 3 = 0.', 'The solutions are x = −2 or x = −3.'], 'x = −2 or x = −3'),
                p('When there is no constant term, take the common factor out first.'),
                eg('Solve x² − 7x = 0', ['Factorise: x(x − 7) = 0.', 'So x = 0 or x − 7 = 0.', 'The solutions are x = 0 or x = 7.'], 'x = 0 or x = 7'),
                key('If two factors multiply to give zero, then at least one factor must be zero. Set each factor equal to zero and solve it.', 'The zero product rule'),
                tip('A quadratic can have two solutions, one solution or none in the real numbers. With this method, always check for both solutions.'),
              ],
            }),
            pg('n5m-alg-p3', 'practice', 'Your turn', {
              questions: [
                fill('n5m-alg-p1q', 'Complete the factorisation: x² − 9 = (x − 3)(x + [[1]]).', [['3']], 'x² − 9 is a difference of two squares: (x − 3)(x + 3). Expanding checks it: x² + 3x − 3x − 9 = x² − 9.'),
                mcq('n5m-alg-p2q', 'Which expression is 4x + 12 fully factorised?', ['4(x + 3)', '4(x + 12)', '2(2x + 6)', 'x(4 + 12)'], 0, 'The highest common factor of 4x and 12 is 4. Dividing both terms by 4 gives 4(x + 3). 2(2x + 6) still has a common factor of 2 inside the bracket.'),
                num('n5m-alg-p3q', 'Solve 3x + 7 = 22.', 5, 'Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5.', { hint: 'Subtract 7 first, then divide by 3.' }),
                fill('n5m-alg-p4q', 'The solutions of (x − 5)(x + 2) = 0 are x = 5 and x = [[1]].', [['-2', '−2']], 'Set each factor equal to zero: x − 5 = 0 gives x = 5, and x + 2 = 0 gives x = −2.'),
              ],
            }),
            pg('n5m-alg-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('n5m-alg-q1q', 'Factorise x² + 7x.', ['x(x + 7)', 'x(x + 7x)', '(x + 7)(x + 1)', 'x²(1 + 7)'], 0, 'Both terms share a factor of x. Dividing each term by x gives x(x + 7).'),
                num('n5m-alg-q2q', 'Solve 5x − 4 = 26.', 6, 'Add 4 to both sides: 5x = 30. Divide by 5: x = 6.', { hint: 'Add 4 first, then divide by 5.' }),
                tf('n5m-alg-q3q', 'The solutions of (x − 1)(x + 4) = 0 are x = 1 and x = −4.', true, 'Setting each factor to zero gives x − 1 = 0, so x = 1, and x + 4 = 0, so x = −4.'),
              ],
              blocks: [key('Factorise, set each factor equal to zero, then solve. Check by expanding.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Algebraic skills checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('n5m-alg-cp1', 'Factorise x² + 8x + 15.', ['(x + 3)(x + 5)', '(x + 1)(x + 15)', '(x + 8)(x + 15)', '(x − 3)(x − 5)'], 0, 'Two numbers that multiply to 15 and add to 8 are 3 and 5, so x² + 8x + 15 = (x + 3)(x + 5).'),
          fill('n5m-alg-cp2', 'The solutions of x² = 49 are x = 7 and x = [[1]].', [['-7', '−7']], 'Take the square root of both sides. Remember both the positive and negative roots: x = 7 or x = −7.'),
          num('n5m-alg-cp3', 'Solve 4x + 9 = 33.', 6, 'Subtract 9: 4x = 24. Divide by 4: x = 6.', { hint: 'Subtract 9 first.' }),
          mcq('n5m-alg-cp4', 'Solve x² − 6x = 0.', ['x = 0 or x = 6', 'x = 6 only', 'x = −6 or x = 0', 'x = 3 or x = 2'], 0, 'Factorise: x(x − 6) = 0. So x = 0 or x − 6 = 0, giving x = 0 or x = 6.'),
          written('n5m-alg-cp5', 'Solve x² + 2x − 15 = 0 by factorising. Show your working.', 2, [
            { text: 'Factorises the quadratic, e.g. (x + 5)(x − 3) = 0.', accepted: ['(x + 5)(x - 3)', '(x+5)(x-3)', '(x-3)(x+5)', '(x - 3)(x + 5)', '(x + 5)(x − 3)', '(x − 3)(x + 5)', 'x + 5', 'x+5'] },
            { text: 'States both solutions: x = −5 or x = 3.', accepted: ['x = -5', 'x=-5', 'x = −5', 'x=−5', 'x = 3', 'x=3', '-5 and 3', '3 and -5'] },
          ], 'x² + 2x − 15 = (x + 5)(x − 3) = 0, so x + 5 = 0 or x − 3 = 0. Therefore x = −5 or x = 3.', 'Find two numbers that multiply to −15 and add to 2. Then set each bracket equal to zero and give both solutions.', { hint: 'The two numbers are 5 and −3.' }),
        ],
      },
      booster: [
        mcq('n5m-alg-b1', 'Expand (x + 3)(x − 3).', ['x² − 9', 'x² + 9', 'x² − 6x + 9', 'x² − 3'], 0, 'This is a difference of two squares: (x + 3)(x − 3) = x² − 3x + 3x − 9 = x² − 9.'),
        fill('n5m-alg-b2', 'If x + 4 = 10, then x = [[1]].', [['6']], 'Subtract 4 from both sides: x = 6.'),
        num('n5m-alg-b3', 'Solve 2x = 18.', 9, 'Divide both sides by 2: x = 9.', { hint: 'Divide by 2.' }),
      ],
    },
    {
      id: 'n5-geometry',
      title: 'Geometric skills',
      strand: 'Geometry and measures',
      yearHint: 'National 5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use Pythagoras’ theorem, then find arc lengths and the areas of sectors of circles.',
      objectives: [
        'Use Pythagoras’ theorem and trigonometry in right-angled triangles.',
        'Calculate arc lengths, sectors and volumes of standard shapes.',
      ],
      skills: ['Pythagoras’ theorem', 'Arc length', 'Sector area', 'Working with π'],
      specRefs: { 'sqa-n5-maths': 'Mathematics: Applications — geometric skills, Pythagoras, arc length and sector area' },
      lessons: [
        {
          id: 'n5m-pythagoras',
          title: 'Pythagoras’ theorem',
          subtitle: 'Finding sides in right-angled triangles',
          objective: 'Use Pythagoras’ theorem to find the hypotenuse or a shorter side of a right-angled triangle.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hypotenuse', meaning: 'The longest side of a right-angled triangle. It is opposite the right angle.' },
            { term: 'Pythagoras’ theorem', meaning: 'In a right-angled triangle, a² + b² = c², where c is the hypotenuse.' },
            { term: 'Square root', meaning: 'The opposite of squaring. For example, √144 = 12 because 12² = 144.' },
          ],
          flashcards: [
            fc('State Pythagoras’ theorem.', 'a² + b² = c², where c is the hypotenuse.'),
            fc('A right-angled triangle has shorter sides 6 cm and 8 cm. Find the hypotenuse.', '√(6² + 8²) = √100 = 10 cm'),
            fc('How do you find a shorter side using Pythagoras’ theorem?', 'Subtract the square of the known shorter side from the square of the hypotenuse, then take the square root.'),
          ],
          pages: [
            pg('n5m-geo-pyth-p1', 'teach', 'Finding the hypotenuse', {
              tutorLine: 'Pythagoras’ theorem links the three sides of any right-angled triangle. Start by spotting the hypotenuse, the side opposite the right angle.',
              blocks: [
                p('A right-angled triangle has one angle of 90°. The side opposite the right angle is the **hypotenuse**. It is always the longest side.'),
                p('**Pythagoras’ theorem** says that the square of the hypotenuse equals the sum of the squares of the other two sides.'),
                eg('Find the hypotenuse when the shorter sides are 6 cm and 8 cm', ['a² + b² = c²', '6² + 8² = 36 + 64 = 100', 'c = √100 = 10'], 'c = 10 cm'),
                key('Pythagoras’ theorem: a² + b² = c², where c is the hypotenuse.', 'Learn it'),
                tip('Write the formula first, then substitute. It keeps your working clear and helps you avoid mistakes.'),
              ],
            }),
            pg('n5m-geo-pyth-p2', 'example', 'Finding a shorter side', {
              blocks: [
                p('When you know the hypotenuse and one shorter side, rearrange the formula to find the other shorter side. Subtract instead of add.'),
                eg('Find the shorter side when the hypotenuse is 13 cm and one side is 5 cm', ['a² + 5² = 13²', 'a² + 25 = 169', 'a² = 169 − 25 = 144', 'a = √144 = 12'], 'a = 12 cm'),
                eg('A ladder 5 m long leans against a wall. Its foot is 3 m from the wall. How high up the wall does the ladder reach?', ['The ladder is the hypotenuse: c = 5 m. One shorter side is a = 3 m.', 'b² = c² − a² = 5² − 3² = 25 − 9 = 16', 'b = √16 = 4'], '4 m up the wall'),
                tip('Ask yourself: do I know the hypotenuse, or am I finding it? Add when finding the hypotenuse. Subtract when finding a shorter side.'),
              ],
            }),
            pg('n5m-geo-pyth-p3', 'practice', 'Your turn', {
              questions: [
                num('n5m-geo-pyth-p1q', 'A right-angled triangle has shorter sides 9 cm and 12 cm. Find the length of the hypotenuse in centimetres.', 15, '9² + 12² = 81 + 144 = 225, and √225 = 15.', { unit: 'cm', hint: 'Square both sides, add, then take the square root.' }),
                num('n5m-geo-pyth-p2q', 'A right-angled triangle has hypotenuse 17 cm and one shorter side 8 cm. Find the other shorter side in centimetres.', 15, '17² − 8² = 289 − 64 = 225, and √225 = 15.', { unit: 'cm', hint: 'Subtract because you are finding a shorter side.' }),
                mcq('n5m-geo-pyth-p3q', 'Which side of a right-angled triangle is the hypotenuse?', ['The side opposite the right angle', 'The shortest side', 'The side next to the right angle', 'The side opposite the smallest angle'], 0, 'The hypotenuse is opposite the right angle and is the longest side.'),
                fill('n5m-geo-pyth-p4q', 'Pythagoras’ theorem states that a² + b² = [[1]].', [['c²', 'c^2']], 'In a right-angled triangle with hypotenuse c, a² + b² = c².'),
              ],
            }),
            pg('n5m-geo-pyth-p4', 'quiz', 'Check and recap', {
              questions: [
                num('n5m-geo-pyth-q1q', 'A right-angled triangle has shorter sides 5 cm and 12 cm. Find the hypotenuse in centimetres.', 13, '5² + 12² = 25 + 144 = 169, and √169 = 13.', { unit: 'cm' }),
                tf('n5m-geo-pyth-q2q', 'The hypotenuse is always the longest side of a right-angled triangle.', true, 'The hypotenuse is opposite the 90° angle, the largest angle, so it is the longest side.'),
                num('n5m-geo-pyth-q3q', 'The hypotenuse of a right-angled triangle is 10 cm and one shorter side is 6 cm. Find the other shorter side in centimetres.', 8, '10² − 6² = 100 − 36 = 64, and √64 = 8.', { unit: 'cm' }),
              ],
              blocks: [key('a² + b² = c². Add to find the hypotenuse; subtract to find a shorter side.', 'Remember')],
            }),
          ],
        },
        {
          id: 'n5m-arcs-sectors',
          title: 'Arc length and sector area',
          subtitle: 'A fraction of the circle',
          objective: 'Calculate the length of an arc and the area of a sector using the fraction θ/360 of a circle.',
          minutes: 11,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Arc', meaning: 'A part of the circumference of a circle.' },
            { term: 'Sector', meaning: 'The region of a circle enclosed by two radii and an arc, like a slice of pizza.' },
            { term: 'Angle at the centre', meaning: 'The angle between the two radii that bound a sector.' },
          ],
          flashcards: [
            fc('Write the formula for arc length.', 'Arc length = θ/360 × 2πr'),
            fc('Write the formula for the area of a sector.', 'Sector area = θ/360 × πr²'),
            fc('What fraction of a circle is a 90° sector?', '90/360 = 1/4'),
          ],
          pages: [
            pg('n5m-geo-arc-p1', 'teach', 'Arcs and sectors as fractions of a circle', {
              tutorLine: 'An arc or a sector is just part of a circle. The angle at the centre tells you what fraction of the whole circle you have.',
              blocks: [
                p('A full circle has circumference C = 2πr and area A = πr². A full turn is 360°.'),
                p('If the angle at the centre of a sector is θ degrees, the sector is the fraction **θ/360** of the whole circle.'),
                eg('Find the arc length when r = 9 cm and θ = 80°', ['Fraction of the circle: 80/360 = 2/9.', 'Circumference: 2 × π × 9 = 18π cm.', 'Arc length: 2/9 × 18π = 4π ≈ 12.57 cm.'], 'Arc length = 4π ≈ 12.57 cm'),
                key('Arc length = θ/360 × 2πr. Sector area = θ/360 × πr².', 'Formulas'),
                tip('Leave π in your answer when the question asks for an exact value. Otherwise round to a sensible number of decimal places.'),
              ],
            }),
            pg('n5m-geo-arc-p2', 'example', 'Sector area and working backwards', {
              blocks: [
                p('Use the same fraction θ/360, but multiply it by the area of the whole circle.'),
                eg('Find the area of a sector with r = 5 cm and θ = 72°', ['Fraction: 72/360 = 1/5.', 'Area of the whole circle: π × 5² = 25π cm².', 'Sector area: 1/5 × 25π = 5π ≈ 15.71 cm².'], '5π ≈ 15.71 cm²'),
                eg('An arc has length 10π cm and radius 12 cm. Find the angle at the centre.', ['Arc length = θ/360 × 2π × 12 = θ/360 × 24π.', 'Set θ/360 × 24π = 10π.', 'θ/360 = 10/24 = 5/12.', 'θ = 5/12 × 360 = 150°.'], '150°'),
                tip('When you work backwards, write the formula with θ in it, substitute what you know, then solve for θ.'),
              ],
            }),
            pg('n5m-geo-arc-p3', 'practice', 'Your turn', {
              questions: [
                num('n5m-geo-arc-p1q', 'Find the arc length of a sector with radius 6 cm and angle 60°. Give your answer in centimetres to 1 decimal place.', 6.28, '60/360 = 1/6. Arc length = 1/6 × 2π × 6 = 2π ≈ 6.28 cm.', { tolerance: 0.05, unit: 'cm', hint: 'Find 60/360 of the circumference 2πr.' }),
                mcq('n5m-geo-arc-p2q', 'What fraction of a circle is a sector with an angle of 90° at the centre?', ['1/4', '1/2', '1/3', '1/90'], 0, '90/360 = 1/4.'),
                num('n5m-geo-arc-p3q', 'Find the area of a sector with radius 10 cm and angle 36°. Give your answer in square centimetres to 1 decimal place.', 31.42, '36/360 = 1/10. Sector area = 1/10 × π × 10² = 10π ≈ 31.42 cm².', { tolerance: 0.05, unit: 'cm²', hint: 'Find 36/360 of the area πr².' }),
                num('n5m-geo-arc-p4q', 'A sector has radius 8 cm and arc length 4π cm. Find the angle at the centre in degrees.', 90, 'θ/360 × 2π × 8 = θ/360 × 16π. Set θ/360 × 16π = 4π, so θ/360 = 4/16 = 1/4 and θ = 90°.', { unit: '°', hint: 'Write θ/360 × 2πr = arc length and solve.' }),
              ],
            }),
            pg('n5m-geo-arc-p4', 'quiz', 'Check and recap', {
              questions: [
                fill('n5m-geo-arc-q1q', 'Arc length = θ/360 × [[1]]πr.', [['2']], 'The circumference of a circle is 2πr, so an arc is θ/360 of 2πr.'),
                num('n5m-geo-arc-q2q', 'Find the arc length of a sector with radius 8 cm and angle 90°. Give your answer in centimetres to 1 decimal place.', 12.57, '90/360 = 1/4. Arc length = 1/4 × 2π × 8 = 4π ≈ 12.57 cm.', { tolerance: 0.05, unit: 'cm' }),
                num('n5m-geo-arc-q3q', 'Find the area of a sector with radius 6 cm and angle 120°. Give your answer in square centimetres to 1 decimal place.', 37.7, '120/360 = 1/3. Sector area = 1/3 × π × 6² = 12π ≈ 37.70 cm².', { tolerance: 0.05, unit: 'cm²' }),
              ],
              blocks: [key('Take the fraction θ/360 of the whole circumference (2πr) or the whole area (πr²).', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Geometric skills checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          num('n5m-geo-cp1', 'A right-angled triangle has shorter sides 7 cm and 24 cm. Find the hypotenuse in centimetres.', 25, '7² + 24² = 49 + 576 = 625, and √625 = 25.', { unit: 'cm' }),
          num('n5m-geo-cp2', 'A right-angled triangle has hypotenuse 26 cm and one shorter side 10 cm. Find the other shorter side in centimetres.', 24, '26² − 10² = 676 − 100 = 576, and √576 = 24.', { unit: 'cm' }),
          num('n5m-geo-cp3', 'Find the arc length of a sector with radius 10 cm and angle 72°. Give your answer in centimetres to 1 decimal place.', 12.57, '72/360 = 1/5. Arc length = 1/5 × 2π × 10 = 4π ≈ 12.57 cm.', { tolerance: 0.05, unit: 'cm' }),
          num('n5m-geo-cp4', 'Find the area of a sector with radius 9 cm and angle 40°. Give your answer in square centimetres to 1 decimal place.', 28.27, '40/360 = 1/9. Sector area = 1/9 × π × 9² = 9π ≈ 28.27 cm².', { tolerance: 0.05, unit: 'cm²' }),
          mcq('n5m-geo-cp5', 'A sector has radius 5 cm and area 10π cm². What is the angle at the centre?', ['144°', '72°', '120°', '90°'], 0, 'Sector area = θ/360 × π × 5² = θ/360 × 25π. So θ/360 = 10/25 = 0.4, and θ = 0.4 × 360 = 144°.'),
        ],
      },
      booster: [
        num('n5m-geo-b1', 'A right-angled triangle has shorter sides 3 cm and 4 cm. Find the hypotenuse in centimetres.', 5, '3² + 4² = 9 + 16 = 25, and √25 = 5.', { unit: 'cm' }),
        mcq('n5m-geo-b2', 'Which formula gives the length of an arc with radius r and angle θ at the centre?', ['θ/360 × 2πr', 'θ/360 × πr²', '2πr', '½rθ'], 0, 'An arc is the fraction θ/360 of the whole circumference, which is 2πr.'),
        num('n5m-geo-b3', 'Find the area of a semicircle with radius 10 cm. Give your answer in square centimetres to 1 decimal place.', 157.08, 'A semicircle has angle 180°, so the fraction is 180/360 = 1/2. Area = 1/2 × π × 10² = 50π ≈ 157.08 cm².', { tolerance: 0.1, unit: 'cm²' }),
      ],
    },
    {
      id: 'n5-trigonometry',
      title: 'Trigonometric skills',
      strand: 'Trigonometry',
      yearHint: 'National 5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the sine rule, the cosine rule and the triangle area formula for triangles that are not right-angled, and work with bearings.',
      objectives: [
        'Use the sine and cosine rules and the area of a triangle formula.',
        'Work with angles in triangles and bearings.',
      ],
      skills: ['Sine rule', 'Cosine rule', 'Area of a triangle', 'Bearings'],
      specRefs: { 'sqa-n5-maths': 'Mathematics: Applications — trigonometric skills, sine rule, cosine rule and triangle area' },
      lessons: [
        {
          id: 'n5m-trigonometry',
          title: 'Sine rule, cosine rule and triangle area',
          subtitle: 'Trigonometry for any triangle',
          objective: 'Use the sine rule, cosine rule and the area formula ½ab sin C in triangles that are not right-angled.',
          minutes: 13,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sine rule', meaning: 'In any triangle, a/sin A = b/sin B = c/sin C, where each side is opposite its matching capital-letter angle.' },
            { term: 'Cosine rule', meaning: 'In any triangle, a² = b² + c² − 2bc cos A.' },
            { term: 'Included angle', meaning: 'The angle between two named sides. In ½ab sin C, angle C is between sides a and b.' },
          ],
          flashcards: [
            fc('State the sine rule.', 'a/sin A = b/sin B = c/sin C'),
            fc('State the cosine rule for side a.', 'a² = b² + c² − 2bc cos A'),
            fc('Write the formula for the area of a triangle using two sides and the included angle.', 'Area = ½ab sin C'),
            fc('What is the area of a triangle with sides 6 cm and 10 cm and included angle 30°?', '½ × 6 × 10 × sin 30° = 15 cm²'),
          ],
          pages: [
            pg('n5m-trig-p1', 'teach', 'The sine rule', {
              tutorLine: 'Not every triangle has a right angle. For other triangles, the sine rule and cosine rule take over. Label sides a, b and c opposite angles A, B and C.',
              blocks: [
                p('In any triangle, label each side with the lower-case letter of the angle opposite it. Side a is opposite angle A, side b is opposite angle B, and side c is opposite angle C.'),
                p('The **sine rule** compares each side with the sine of the angle opposite it. Use it when you know a side and its opposite angle, plus one more side or angle.'),
                eg('Find side a when A = 40°, B = 75° and b = 9 cm', ['Sine rule: a / sin A = b / sin B.', 'a = b × sin A / sin B.', 'a = 9 × sin 40° / sin 75°.', 'a = 5.989… = 5.99 cm (3 significant figures).'], 'a ≈ 5.99 cm'),
                key('Sine rule: a/sin A = b/sin B = c/sin C.', 'Learn it'),
                tip('Check that your calculator is in degree mode before you start. You can tell from sin 30°: it should give 0.5.'),
              ],
            }),
            pg('n5m-trig-p2', 'example', 'The cosine rule and triangle area', {
              blocks: [
                p('The **cosine rule** is used when you know two sides and the angle between them (to find the third side), or when you know all three sides (to find an angle).'),
                eg('Find side a when b = 7 cm, c = 9 cm and A = 60°', ['Cosine rule: a² = b² + c² − 2bc cos A.', 'a² = 7² + 9² − 2 × 7 × 9 × cos 60°.', 'a² = 49 + 81 − 126 × 0.5 = 130 − 63 = 67.', 'a = √67 ≈ 8.19 cm.'], 'a ≈ 8.19 cm'),
                p('You can also find the area of any triangle using two sides and the angle between them.'),
                eg('Find the area of a triangle with b = 8 cm, c = 11 cm and A = 35°', ['Area = ½bc sin A.', 'Area = ½ × 8 × 11 × sin 35°.', 'Area = 44 × 0.5736 ≈ 25.2 cm².'], 'Area ≈ 25.2 cm²'),
                key('Cosine rule: a² = b² + c² − 2bc cos A. Area of a triangle = ½ab sin C, where C is the angle between sides a and b.', 'Formulas'),
                p('A **bearing** gives a direction. It is measured clockwise from north and written with three figures, for example 045°.'),
              ],
            }),
            pg('n5m-trig-p3', 'practice', 'Your turn', {
              questions: [
                num('n5m-trig-p1q', 'In a triangle, A = 30°, B = 80° and b = 10 cm. Find side a in centimetres to 2 decimal places.', 5.08, 'a = b × sin A / sin B = 10 × sin 30° / sin 80° = 5.077… ≈ 5.08 cm.', { tolerance: 0.02, unit: 'cm', hint: 'Use a/sin A = b/sin B.' }),
                num('n5m-trig-p2q', 'In a triangle, b = 5 cm, c = 8 cm and A = 60°. Find side a in centimetres to 2 decimal places.', 7, 'a² = b² + c² − 2bc cos A = 25 + 64 − 2 × 5 × 8 × cos 60° = 89 − 40 = 49, so a = √49 = 7 cm.', { tolerance: 0.01, unit: 'cm', hint: 'Use the cosine rule.' }),
                num('n5m-trig-p3q', 'Find the area of a triangle in square centimetres when b = 6 cm, c = 10 cm and A = 30°.', 15, 'Area = ½ × 6 × 10 × sin 30° = ½ × 60 × 0.5 = 15 cm².', { tolerance: 0.05, unit: 'cm²', hint: 'Use ½bc sin A.' }),
                mcq('n5m-trig-p4q', 'Which rule should you use to find the third side when you know two sides and the angle between them?', ['Cosine rule', 'Sine rule', 'Pythagoras’ theorem', 'Area formula'], 0, 'When you know two sides and the included angle, use the cosine rule a² = b² + c² − 2bc cos A.'),
              ],
            }),
            pg('n5m-trig-p4', 'quiz', 'Check and recap', {
              questions: [
                fill('n5m-trig-q1q', 'The sine rule states that a / sin A = b / sin [[1]].', [['B']], 'Each side is divided by the sine of the angle opposite it: a/sin A = b/sin B = c/sin C.'),
                num('n5m-trig-q2q', 'In a triangle, A = 90°, B = 30° and b = 6 cm. Find side a in centimetres.', 12, 'a = b × sin A / sin B = 6 × sin 90° / sin 30° = 6 × 1 / 0.5 = 12 cm.', { unit: 'cm' }),
                num('n5m-trig-q3q', 'Find the area of a triangle in square centimetres when a = 4 cm, b = 9 cm and C = 30°.', 9, 'Area = ½ × 4 × 9 × sin 30° = ½ × 36 × 0.5 = 9 cm².', { unit: 'cm²' }),
              ],
              blocks: [key('Sine rule for a side with its opposite angle. Cosine rule for two sides with the included angle, or three sides. Area = ½ab sin C.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Trigonometric skills checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          num('n5m-trig-cp1', 'In a triangle, A = 50°, B = 70° and a = 8 cm. Find side b in centimetres to 2 decimal places.', 9.81, 'b = a × sin B / sin A = 8 × sin 70° / sin 50° = 9.813… ≈ 9.81 cm.', { tolerance: 0.02, unit: 'cm' }),
          num('n5m-trig-cp2', 'In a triangle, b = 6 cm, c = 10 cm and A = 60°. Find side a in centimetres to 2 decimal places.', 8.72, 'a² = 6² + 10² − 2 × 6 × 10 × cos 60° = 36 + 100 − 60 = 76, so a = √76 ≈ 8.72 cm.', { tolerance: 0.02, unit: 'cm' }),
          num('n5m-trig-cp3', 'Find the area of a triangle in square centimetres when two sides are 5 cm and 12 cm and the angle between them is 30°.', 15, 'Area = ½ × 5 × 12 × sin 30° = 30 × 0.5 = 15 cm².', { unit: 'cm²' }),
          mcq('n5m-trig-cp4', 'A triangle has sides a = 7 cm, b = 8 cm and c = 9 cm. Which rule do you use to find angle C?', ['Cosine rule', 'Sine rule', 'Pythagoras’ theorem', 'Area formula'], 0, 'All three sides are known, so use the cosine rule rearranged for cos C.'),
          mcq('n5m-trig-cp5', 'How is a bearing measured and written?', ['Measured clockwise from north, using three figures', 'Measured anticlockwise from north, using two figures', 'Measured clockwise from east, using two figures', 'Measured anticlockwise from south, using three figures'], 0, 'Bearings are measured clockwise from north and written with three figures, such as 045°.'),
        ],
      },
      booster: [
        fill('n5m-trig-b1', 'Area of a triangle = ½ab sin [[1]].', [['C']], 'The angle C is the angle between sides a and b.'),
        num('n5m-trig-b2', 'In a triangle, b = 4 cm, c = 6 cm and A = 90°. Find side a in centimetres to 2 decimal places.', 7.21, 'a² = 4² + 6² − 2 × 4 × 6 × cos 90° = 16 + 36 − 0 = 52, so a = √52 ≈ 7.21 cm. (cos 90° = 0)', { tolerance: 0.02, unit: 'cm' }),
        mcq('n5m-trig-b3', 'When is the sine rule the best choice?', ['You know a side and the angle opposite it, plus one more side or angle', 'You know all three sides and no angles', 'You know two sides and the angle between them and want the third side', 'You know only the area of the triangle'], 0, 'The sine rule pairs each side with the sine of its opposite angle, so you need a known side-and-opposite-angle pair.'),
      ],
    },
    {
      id: 'n5-statistics',
      title: 'Statistics and data',
      strand: 'Statistics',
      yearHint: 'National 5',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare data sets using averages and measures of spread, and use a best-fit line on a scatter graph to make estimates.',
      objectives: [
        'Interpret and compare data sets using averages, spread and graphs.',
        'Draw and interpret a best-fit line for scatter graphs.',
      ],
      skills: ['Averages', 'Range and interquartile range', 'Scatter graphs', 'Best-fit lines'],
      specRefs: { 'sqa-n5-maths': 'Mathematics: Applications — statistics, comparing data sets and scatter graphs' },
      lessons: [
        {
          id: 'n5m-statistics',
          title: 'Comparing data and best-fit lines',
          subtitle: 'Averages, spread and scatter graphs',
          objective: 'Compare data sets using averages and spread, and use a best-fit line on a scatter graph to estimate a value.',
          minutes: 12,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Median', meaning: 'The middle value when the data are in order. If there are two middle values, it is the number halfway between them.' },
            { term: 'Interquartile range (IQR)', meaning: 'The difference between the upper quartile and the lower quartile: IQR = Q3 − Q1.' },
            { term: 'Correlation', meaning: 'How closely two variables are related on a scatter graph: positive, negative or none.' },
            { term: 'Best-fit line', meaning: 'A straight line drawn through the middle of the points on a scatter graph, used to estimate values.' },
          ],
          flashcards: [
            fc('How do you find the interquartile range?', 'IQR = Q3 − Q1, the upper quartile minus the lower quartile.'),
            fc('What is the semi-interquartile range?', 'Half of the interquartile range: (Q3 − Q1) ÷ 2.'),
            fc('What type of correlation is shown when points go down from left to right?', 'Negative correlation.'),
            fc('Find the median of 3, 5, 8, 10, 12.', '8'),
          ],
          pages: [
            pg('n5m-stat-p1', 'teach', 'Averages and spread', {
              tutorLine: 'Hi, I’m Felix. To compare two data sets properly, use an average to describe the middle and a measure of spread to describe how varied the data are.',
              blocks: [
                p('An **average** describes a typical value. A **measure of spread** describes how different the values are from each other.'),
                ul(['**Mean**: add all the values and divide by how many there are.', '**Median**: the middle value when the data are in order.', '**Mode**: the value that appears most often.', '**Range**: highest value minus lowest value.', '**Interquartile range (IQR)**: Q3 − Q1. It describes the middle half of the data.', '**Semi-interquartile range**: IQR ÷ 2.']),
                eg('Find the median, range and interquartile range of 3, 5, 6, 8, 10, 12, 15, 18', ['The data are in order. There are 8 values, so the median is halfway between the 4th and 5th: (8 + 10) ÷ 2 = 9.', 'Lower half: 3, 5, 6, 8 → Q1 = (5 + 6) ÷ 2 = 5.5.', 'Upper half: 10, 12, 15, 18 → Q3 = (12 + 15) ÷ 2 = 13.5.', 'IQR = 13.5 − 5.5 = 8. Range = 18 − 3 = 15.'], 'Median = 9, range = 15, IQR = 8'),
                key('Median = middle value. IQR = Q3 − Q1. Semi-interquartile range = IQR ÷ 2. Range = highest − lowest.', 'Remember'),
                tip('Always put the data in order before finding the median or quartiles.'),
              ],
            }),
            pg('n5m-stat-p2', 'example', 'Scatter graphs and best-fit lines', {
              blocks: [
                p('A **scatter graph** plots pairs of numerical values. If the points rise from left to right, there is **positive correlation**. If they fall, there is **negative correlation**. If there is no pattern, there is no correlation.'),
                p('A **best-fit line** is a straight line drawn through the middle of the points. It shows the overall trend and lets you estimate values.'),
                eg('A best-fit line on a scatter graph passes through (2, 40) and (8, 70), where x is hours revised and y is test score. Estimate the score for 5 hours of revision.', ['The line rises 70 − 40 = 30 marks over 8 − 2 = 6 hours, so the gradient is 30 ÷ 6 = 5 marks per hour.', 'From x = 2 to x = 5 is 3 hours, so the score rises by 3 × 5 = 15 marks.', '40 + 15 = 55.'], 'An estimated score of 55'),
                tip('The best-fit line does not need to pass through every point, or even any point. It shows the overall trend.'),
                ul(['Use the line to estimate values inside the range of the data.', 'Correlation does not prove that one variable causes the other.']),
              ],
            }),
            pg('n5m-stat-p3', 'practice', 'Your turn', {
              questions: [
                num('n5m-stat-p1q', 'Find the mean of 4, 7, 9 and 12.', 8, 'Add: 4 + 7 + 9 + 12 = 32. There are 4 values, so the mean is 32 ÷ 4 = 8.', { hint: 'Add the values, then divide by how many there are.' }),
                num('n5m-stat-p2q', 'Find the interquartile range of 2, 4, 5, 7, 8, 9, 11, 13.', 5.5, 'The median is (7 + 8) ÷ 2 = 7.5. Q1 is the median of 2, 4, 5, 7 = (4 + 5) ÷ 2 = 4.5. Q3 is the median of 8, 9, 11, 13 = (9 + 11) ÷ 2 = 10. IQR = 10 − 4.5 = 5.5.', { hint: 'Split the ordered data into a lower half and an upper half.' }),
                mcq('n5m-stat-p3q', 'On a scatter graph, the points go down from left to right. What type of correlation is this?', ['Negative correlation', 'Positive correlation', 'No correlation', 'Zero spread'], 0, 'When one variable increases and the other tends to decrease, the correlation is negative.'),
                num('n5m-stat-p4q', 'A best-fit line passes through (0, 20) and (5, 45). What value does the line predict when x = 8?', 60, 'The gradient is (45 − 20) ÷ (5 − 0) = 5. At x = 8, y = 20 + 5 × 8 = 60.', { hint: 'Work out the rise for each step of 1 on the x-axis.' }),
              ],
            }),
            pg('n5m-stat-p4', 'quiz', 'Check and recap', {
              questions: [
                num('n5m-stat-q1q', 'Find the range of 6, 11, 4, 19 and 8.', 15, 'Highest − lowest = 19 − 4 = 15.', { hint: 'You do not need to put the data in order for the range.' }),
                fill('n5m-stat-q2q', 'The semi-interquartile range is the interquartile range divided by [[1]].', [['2']], 'Semi-interquartile range = (Q3 − Q1) ÷ 2.'),
                tf('n5m-stat-q3q', 'A best-fit line must pass through every data point.', false, 'A best-fit line shows the overall trend. It does not need to pass through every point, or any point.'),
              ],
              blocks: [key('Compare data with an average and a measure of spread. Use a best-fit line to estimate values from a trend.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Statistics and data checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          num('n5m-stat-cp1', 'Find the mean of 5, 8, 11 and 16.', 10, '5 + 8 + 11 + 16 = 40, and 40 ÷ 4 = 10.', { hint: 'Add, then divide by 4.' }),
          num('n5m-stat-cp2', 'Find the median of 3, 4, 8, 10 and 12.', 8, 'The values are in order and there are 5 of them, so the median is the 3rd value: 8.', { hint: 'The median is the middle value.' }),
          num('n5m-stat-cp3', 'Find the interquartile range of 1, 3, 4, 6, 7, 9, 10, 12.', 6, 'Median = (6 + 7) ÷ 2 = 6.5. Q1 = (3 + 4) ÷ 2 = 3.5 and Q3 = (9 + 10) ÷ 2 = 9.5. IQR = 9.5 − 3.5 = 6.', { hint: 'Find Q1 and Q3 first.' }),
          num('n5m-stat-cp4', 'A best-fit line passes through (1, 10) and (4, 22). What value does the line predict when x = 6?', 30, 'The gradient is (22 − 10) ÷ (4 − 1) = 12 ÷ 3 = 4. From x = 1 to x = 6 is 5 steps, so y = 10 + 5 × 4 = 30.', { hint: 'Find the increase in y for each step of 1 in x.' }),
          mcq('n5m-stat-cp5', 'Which statement about correlation is true?', ['Correlation does not prove that one variable causes the other', 'Positive correlation means that as one variable increases, the other decreases', 'A best-fit line must join the first and last data points', 'Correlation can only be shown on a pie chart'], 0, 'A strong correlation shows a relationship between two variables, but it does not prove that one causes the other.'),
        ],
      },
      booster: [
        mcq('n5m-stat-b1', 'Which average is most affected by a single very large outlier?', ['Mean', 'Median', 'Mode', 'None of them'], 0, 'The mean uses every value, so a very large outlier pulls it up. The median and mode are not affected in the same way.'),
        num('n5m-stat-b2', 'Find the mean of 2, 6 and 10.', 6, '2 + 6 + 10 = 18, and 18 ÷ 3 = 6.', { hint: 'Add the three values and divide by 3.' }),
        num('n5m-stat-b3', 'A best-fit line passes through (0, 5) and (2, 13). What value does the line predict when x = 5?', 25, 'The gradient is (13 − 5) ÷ (2 − 0) = 4. At x = 5, y = 5 + 4 × 5 = 25.', { hint: 'Work out the rise for each step of 1 in x.' }),
      ],
    },
  ],
});

/* ------------------------- Other Scottish maths courses ------------------------- */

export const scotlandFirstMaths: Course = course({
  id: 'scotland-first-maths', nation: 'scotland', stageId: 'scotland-first', subjectId: 'maths',
  title: 'Numeracy and Mathematics — First Level', subtitle: 'Curriculum for Excellence · P2–P4',
  description: 'Early primary numeracy, mapped to Curriculum for Excellence First Level experiences and outcomes.',
  tutorId: 'felix', yearHint: 'First Level · P2–P4', sources: [CFE],
  topics: [
    mt('sco-first-number', 'Number and place value', 'Number', ['Count, read, write and order whole numbers.', 'Use place value to partition numbers.'], { yearHint: 'First Level', kind: 'statutory' }),
    mt('sco-first-add-sub', 'Addition and subtraction', 'Number', ['Add and subtract within 100 using mental and written strategies.', 'Use number bonds to help calculate.'], { yearHint: 'First Level', kind: 'statutory' }),
    mt('sco-first-mult-div', 'Multiplication and division', 'Number', ['Understand multiplication as equal groups and arrays.', 'Use simple division in sharing contexts.'], { yearHint: 'First Level', kind: 'statutory' }),
    mt('sco-first-measure', 'Measurement and shape', 'Measurement and geometry', ['Measure and compare length, mass and capacity.', 'Recognise, name and describe common 2D and 3D shapes.'], { yearHint: 'First Level', kind: 'statutory' }),
  ],
});

export const scotlandSecondMaths: Course = course({
  id: 'scotland-second-maths', nation: 'scotland', stageId: 'scotland-second', subjectId: 'maths',
  title: 'Numeracy and Mathematics — Second Level', subtitle: 'Curriculum for Excellence · P5–P7',
  description: 'Upper primary numeracy and mathematics, mapped to Curriculum for Excellence Second Level.',
  tutorId: 'felix', yearHint: 'Second Level · P5–P7', sources: [CFE],
  topics: [
    mt('sco-second-number', 'Number and place value', 'Number', ['Read, write and order numbers to 1,000,000.', 'Round numbers and use negative numbers in context.'], { yearHint: 'Second Level', kind: 'statutory' }),
    mt('sco-second-fractions', 'Fractions, decimals and percentages', 'Number', ['Use fractions, decimal fractions and percentages in everyday contexts.', 'Find simple equivalent forms.'], { yearHint: 'Second Level', kind: 'statutory' }),
    mt('sco-second-four-ops', 'The four operations', 'Number', ['Use efficient written methods to add, subtract, multiply and divide.', 'Solve problems with more than one step.'], { yearHint: 'Second Level', kind: 'statutory' }),
    mt('sco-second-algebra', 'Patterns and algebra', 'Algebra', ['Use simple equations and expressions to describe patterns.', 'Explore sequences and function machines.'], { yearHint: 'Second Level', kind: 'statutory' }),
    mt('sco-second-data', 'Information handling and probability', 'Data and probability', ['Collect, organise and display data using charts and graphs.', 'Interpret data and discuss chance.'], { yearHint: 'Second Level', kind: 'statutory' }),
  ],
});

export const scotlandThirdMaths: Course = course({
  id: 'scotland-third-maths', nation: 'scotland', stageId: 'scotland-third', subjectId: 'maths',
  title: 'Mathematics — Third Level', subtitle: 'Broad General Education · S1–S3',
  description: 'Third Level mathematics experiences and outcomes for the Broad General Education. Learners progress at their own rate.',
  tutorId: 'felix', yearHint: 'Third Level · S1–S3', sources: [CFE],
  topics: [
    mt('sco-third-number', 'Number and numeracy', 'Number', ['Use powers, scientific notation and rounding.', 'Apply the four operations to fractions, decimals and percentages.'], { yearHint: 'Third Level', kind: 'statutory' }),
    mt('sco-third-algebra', 'Algebra', 'Algebra', ['Simplify expressions and solve linear equations.', 'Use coordinates and graphs to describe relationships.'], { yearHint: 'Third Level', kind: 'statutory' }),
    mt('sco-third-geometry', 'Geometry and measurement', 'Geometry', ['Calculate area, perimeter and volume of standard shapes.', 'Use angle facts in triangles, quadrilaterals and parallel lines.'], { yearHint: 'Third Level', kind: 'statutory' }),
    mt('sco-third-data', 'Information handling and probability', 'Data and probability', ['Interpret and compare data using averages and spread.', 'Use tree diagrams and the probability scale.'], { yearHint: 'Third Level', kind: 'statutory' }),
  ],
});

export const scotlandFourthMaths: Course = course({
  id: 'scotland-fourth-maths', nation: 'scotland', stageId: 'scotland-fourth', subjectId: 'maths',
  title: 'Mathematics — Fourth Level', subtitle: 'Broad General Education · S1–S3',
  description: 'Fourth Level mathematics, preparing for National 4 and National 5. Learners progress at their own rate.',
  tutorId: 'felix', yearHint: 'Fourth Level · S1–S3', sources: [CFE],
  topics: [
    mt('sco-fourth-number', 'Number and numeracy', 'Number', ['Calculate compound percentages and use significant figures.', 'Use indices and surds.'], { yearHint: 'Fourth Level', kind: 'statutory' }),
    mt('sco-fourth-algebra', 'Algebra', 'Algebra', ['Factorise expressions and solve simultaneous equations.', 'Use straight-line equations and quadratic expressions.'], { yearHint: 'Fourth Level', kind: 'statutory' }),
    mt('sco-fourth-geometry', 'Geometry and measures', 'Geometry', ['Use Pythagoras’ theorem and trigonometry in right-angled triangles.', 'Calculate arc length, sector area and volume.'], { yearHint: 'Fourth Level', kind: 'statutory' }),
    mt('sco-fourth-data', 'Data and probability', 'Data and probability', ['Analyse data and evaluate statistical claims.', 'Calculate probabilities of combined events.'], { yearHint: 'Fourth Level', kind: 'statutory' }),
  ],
});

export const scotlandN4Maths: Course = course({
  id: 'scotland-n4-maths', nation: 'scotland', stageId: 'scotland-senior', subjectId: 'maths', qualification: 'national-4',
  title: 'National 4 Mathematics', subtitle: 'Senior Phase · SQA / Qualifications Scotland · C847 74',
  description: 'Curriculum mapping for National 4 Mathematics. Lessons are in development.',
  tutorId: 'felix', yearHint: 'Senior Phase · usually S4', specs: ['sqa-n4-maths'], sources: ['https://www.sqa.org.uk/sqa/47440.html'],
  topics: [
    mt('n4-expressions', 'Expressions and formulae', 'Expressions and formulae', ['Use algebraic expressions and formulae in real-life contexts.', 'Simplify expressions and solve simple equations.'], { yearHint: 'National 4' }),
    mt('n4-relationships', 'Relationships', 'Relationships', ['Use straight-line graphs, Pythagoras and trigonometry.', 'Interpret mathematical relationships.'], { yearHint: 'National 4' }),
    mt('n4-numeracy', 'Numeracy', 'Numeracy', ['Work confidently with number, measure, shape and data in everyday contexts.'], { yearHint: 'National 4' }),
  ],
});

export const scotlandHigherMaths: Course = course({
  id: 'scotland-higher-maths', nation: 'scotland', stageId: 'scotland-senior', subjectId: 'maths', qualification: 'higher',
  title: 'Higher Mathematics', subtitle: 'Senior Phase · SQA / Qualifications Scotland · C847 76',
  description: 'Curriculum mapping for Higher Mathematics. Usually taken in S5. Lessons are in development.',
  tutorId: 'felix', yearHint: 'Senior Phase · usually S5', specs: ['sqa-higher-maths'], sources: ['https://www.sqa.org.uk/sqa/47442.html'],
  topics: [
    mt('higher-algebra', 'Algebra and functions', 'Expressions and functions', ['Work with quadratics, polynomials and functions.', 'Use logarithmic and exponential functions.'], { yearHint: 'Higher' }),
    mt('higher-differentiation', 'Differentiation', 'Calculus', ['Differentiate functions and use derivatives to find rates of change and stationary points.'], { yearHint: 'Higher' }),
    mt('higher-integration', 'Integration', 'Calculus', ['Integrate functions and use definite integrals to find areas.'], { yearHint: 'Higher' }),
    mt('higher-straight-line', 'Straight line and circles', 'Relationships', ['Use the equation of a straight line and properties of circles.'], { yearHint: 'Higher' }),
    mt('higher-trigonometry', 'Trigonometry', 'Relationships', ['Use trigonometric identities and solve trigonometric equations.'], { yearHint: 'Higher' }),
    mt('higher-sequences', 'Sequences', 'Relationships', ['Use recurrence relations and find the sum of a geometric series.'], { yearHint: 'Higher' }),
    mt('higher-vectors', 'Vectors', 'Applications', ['Use vectors in two and three dimensions to solve geometric problems.'], { yearHint: 'Higher' }),
  ],
});

export const scotlandAhMaths: Course = course({
  id: 'scotland-ah-maths', nation: 'scotland', stageId: 'scotland-senior', subjectId: 'maths', qualification: 'advanced-higher',
  title: 'Advanced Higher Mathematics', subtitle: 'Senior Phase · SQA / Qualifications Scotland · C847 77',
  description: 'Curriculum mapping for Advanced Higher Mathematics. Usually taken in S6. Lessons are in development.',
  tutorId: 'felix', yearHint: 'Senior Phase · usually S6', specs: ['sqa-ah-maths'], sources: ['https://www.sqa.org.uk/sqa/47443.html'],
  topics: [
    mt('ah-calculus', 'Calculus', 'Calculus', ['Differentiate and integrate more complex functions.', 'Use further calculus techniques including the chain rule and integration by substitution.'], { yearHint: 'Advanced Higher' }),
    mt('ah-algebra', 'Algebra and matrices', 'Expressions and functions', ['Use partial fractions, the binomial theorem and matrices.'], { yearHint: 'Advanced Higher' }),
    mt('ah-geometry', 'Geometry and vectors', 'Relationships and calculus', ['Use vectors, lines and planes in three dimensions.'], { yearHint: 'Advanced Higher' }),
    mt('ah-number-theory', 'Number theory and methods', 'Applications', ['Use proof by induction and number theory methods.'], { yearHint: 'Advanced Higher' }),
  ],
});
