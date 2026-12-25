import { course, eg, fc, fill, key, mcq, num, ol, p, pg, REVIEW_DATE, tf, tip, ul, vocab, written } from './builders';
import type { Course } from './types';

const NC_MATHS = 'https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study';

export const engKs3Maths: Course = course({
  id: 'eng-ks3-maths',
  nation: 'england',
  stageId: 'eng-ks3',
  subjectId: 'maths',
  title: 'KS3 Mathematics',
  subtitle: 'Key Stage 3 · Years 7–9',
  description: 'A clear introduction to algebra: using letters, collecting like terms and solving equations, with practice after every step.',
  tutorId: 'felix',
  yearHint: 'Years 7–9',
  sources: [NC_MATHS],
  topics: [
    {
      id: 'algebra-basics',
      title: 'Algebra basics',
      strand: 'Algebra — notation, expressions and equations',
      yearHint: 'Year 7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Three lessons that turn letters into a useful tool for describing and solving problems.',
      objectives: [
        'Use and interpret algebraic notation, such as 3a instead of 3 × a.',
        'Simplify algebraic expressions by collecting like terms.',
        'Solve one-step and simple two-step linear equations.',
      ],
      skills: ['Writing expressions', 'Substitution', 'Solving equations', 'Checking answers'],
      sources: [NC_MATHS],
      lessons: [
        {
          id: 'algebra-notation',
          title: 'Using letters for numbers',
          subtitle: 'What 3a really means',
          objective: 'Use and interpret algebraic notation, including expressions such as 3a and expressions written in words.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Variable', meaning: 'A letter that stands for a number that can change or is not yet known.' },
            { term: 'Expression', meaning: 'A group of numbers, letters and operations, such as 3a + 2, with no equals sign.' },
            { term: 'Substitute', meaning: 'Replace a letter with a number.' },
          ],
          flashcards: [fc('What does 4x mean?', '4 multiplied by x.'), fc('Write “5 more than n” as an expression.', 'n + 5')],
          pages: [
            pg('a1-p1', 'teach', 'Letters stand for numbers', {
              tutorLine: 'Hello again! I’m Felix. Algebra looks like letters, but it works just like numbers. Let’s see how.',
              blocks: [
                p('In algebra, a **letter** stands for a number that can change or that we do not know yet. A letter like this is called a **variable**.'),
                p('**3a** is a short way of writing 3 × a. We do not write the × sign between a number and a letter, because it can look like the letter x.'),
                vocab([['n + 5', '5 more than n'], ['n - 3', '3 less than n'], ['2n', 'double n, or 2 × n'], ['n ÷ 4, written n/4', 'n divided by 4']]),
                key('A number next to a letter means multiply. So 4x means 4 × x, and 7y means 7 × y.', 'Notation'),
                tip('An **expression** has no equals sign. “3a + 2” is an expression. “3a + 2 = 14” is an equation.'),
              ],
            }),
            pg('a1-p2', 'example', 'Writing and using expressions', {
              blocks: [
                eg('A taxi journey', [
                  'A taxi charges £2 to start, plus £3 for every mile.',
                  'Let m be the number of miles.',
                  'The cost of the miles is £3m.',
                  'Add the £2 start charge: the total cost is 3m + 2 pounds.',
                  'For a 4-mile journey, substitute m = 4: 3 × 4 + 2 = 14.',
                ], 'The journey costs £14.'),
                eg('Substitution', [
                  'If a = 5, find the value of 2a + 3.',
                  'Replace a with 5: 2 × 5 + 3.',
                  'Multiply first: 10 + 3 = 13.',
                ], '2a + 3 = 13 when a = 5'),
              ],
            }),
            pg('a1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these. Remember to multiply before you add.',
              questions: [
                mcq('a1-p1q', 'Which expression means “5 more than n”?', ['n + 5', '5n', 'n - 5', '5 - n'], 0, '“More than” means add. 5 more than n is n + 5.'),
                mcq('a1-p2q', 'Which expression means “double n, then add 1”?', ['2n + 1', '2(n + 1)', 'n² + 1', '2 + n + 1'], 0, 'Double n is 2n. Then add 1: 2n + 1.'),
                fill('a1-p3q', 'If x = 4, work out 3x + 2.', '3x + 2 = [[1]]', [['14']], 'Substitute x = 4: 3 × 4 + 2 = 12 + 2 = 14.'),
              ],
            }),
            pg('a1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('a1-q1', 'In algebra, 4a means 4 + a.', false, '4a means 4 × a, not 4 + a.'),
                fill('a1-q2', 'If y = 6, work out 2y.', '2y = [[1]]', [['12']], '2y means 2 × y. With y = 6: 2 × 6 = 12.'),
              ],
              blocks: [key('A letter stands for a number. 3a means 3 × a. To substitute, replace the letter with its value and calculate.', 'Remember')],
            }),
          ],
        },
        {
          id: 'algebra-like-terms',
          title: 'Collecting like terms',
          subtitle: 'Simplifying expressions',
          objective: 'Simplify algebraic expressions by collecting like terms.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [{ term: 'Like terms', meaning: 'Terms that have exactly the same letter part, such as 3a and 2a.' }, { term: 'Simplify', meaning: 'Write an expression in a shorter, tidier way.' }],
          flashcards: [fc('Simplify 3a + 2a.', '5a'), fc('Are 4x and 4y like terms?', 'No. They have different letters.')],
          pages: [
            pg('a2-p1', 'teach', 'Like terms are the same kind', {
              tutorLine: 'Imagine 3 apples plus 2 apples. That is 5 apples. Algebra works the same way.',
              blocks: [
                p('**Like terms** have exactly the same letter part. 3a and 2a are like terms. 4x and 4y are not, because one has x and the other has y.'),
                eg('3a + 2a', ['3a means 3 lots of a.', '2a means 2 more lots of a.', '3 lots + 2 lots = 5 lots, so 3a + 2a = 5a.'], '3a + 2a = 5a'),
                key('To collect like terms, add or subtract the numbers in front (the coefficients). The letter part stays the same.', 'The rule'),
                p('Unlike terms cannot be combined. 4x + 2y is already as simple as it gets: it is not 6xy and it is not 6x + y.'),
              ],
            }),
            pg('a2-p2', 'example', 'Tidying longer expressions', {
              blocks: [
                eg('Simplify 4x + 3 + 2x - 1', [
                  'Collect the x terms: 4x + 2x = 6x.',
                  'Collect the number terms: 3 - 1 = 2.',
                  'Answer: 6x + 2.',
                ], '6x + 2'),
                eg('Simplify 7a - 2a + 3b', [
                  '7a and 2a are like terms: 7a - 2a = 5a.',
                  '3b has no other b terms to join.',
                  'Answer: 5a + 3b.',
                ], '5a + 3b'),
              ],
            }),
            pg('a2-p3', 'practice', 'Your turn', {
              questions: [
                mcq('a2-p1q', 'Simplify 3x + 5x.', ['8x', '15x', '8x²', '8'], 0, '3 lots of x plus 5 lots of x is 8 lots of x: 8x.'),
                mcq('a2-p2q', 'Simplify 5a + 2b + 3a.', ['8a + 2b', '10ab', '10a + b', '8a + 5b'], 0, 'Collect the a terms: 5a + 3a = 8a. The 2b stays as it is: 8a + 2b.'),
                fill('a2-p3q', 'Simplify 9m - 4m.', '9m - 4m = [[1]]', [['5m']], '9 lots of m minus 4 lots of m is 5 lots of m: 5m.'),
              ],
            }),
            pg('a2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('a2-q1', '6x and 6y are like terms.', false, 'They have different letters, so they are not like terms.'),
                mcq('a2-q2', 'Simplify 4n + 3 - n + 2.', ['3n + 5', '4n + 5', '3n + 6', '5n + 3'], 0, '4n - n = 3n and 3 + 2 = 5, so the answer is 3n + 5.'),
              ],
              blocks: [key('Only like terms can be collected. Add or subtract the numbers in front and keep the letter part.', 'Remember')],
            }),
          ],
        },
        {
          id: 'algebra-one-step-equations',
          title: 'Solving one-step equations',
          subtitle: 'Keeping the balance',
          objective: 'Solve one-step linear equations using the idea of a balance.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [{ term: 'Equation', meaning: 'A statement that two expressions are equal, such as x + 4 = 9.' }, { term: 'Solve', meaning: 'Find the value of the letter that makes the equation true.' }, { term: 'Inverse operation', meaning: 'The operation that undoes another, such as adding and subtracting.' }],
          flashcards: [fc('Solve x + 4 = 9.', 'x = 5'), fc('Solve 3x = 12.', 'x = 4'), fc('What do you do to both sides when solving an equation?', 'Whatever you do to one side, do to the other.')],
          pages: [
            pg('a3-p1', 'teach', 'An equation is a balance', {
              tutorLine: 'An equation is like a balanced set of scales. To find the letter, keep both sides balanced.',
              blocks: [
                p('An **equation** says two things are equal. The equals sign is the middle of a balance. Whatever you do to one side, you must do to the other side.'),
                eg('Solve x + 4 = 9', ['x + 4 means “x plus 4”. To undo adding 4, subtract 4.', 'Subtract 4 from both sides: x + 4 - 4 = 9 - 4.', 'x = 5.'], 'x = 5. Check: 5 + 4 = 9 ✓'),
                eg('Solve 3x = 12', ['3x means 3 × x. To undo multiplying by 3, divide by 3.', 'Divide both sides by 3: 3x ÷ 3 = 12 ÷ 3.', 'x = 4.'], 'x = 4. Check: 3 × 4 = 12 ✓'),
                key('Use the inverse operation on both sides, and always check your answer by substituting it back in.', 'Method'),
              ],
            }),
            pg('a3-p2', 'example', 'Subtracting and dividing', {
              blocks: [
                eg('Solve y - 3 = 10', ['To undo subtracting 3, add 3 to both sides.', 'y - 3 + 3 = 10 + 3', 'y = 13.'], 'y = 13. Check: 13 - 3 = 10 ✓'),
                eg('Solve m/4 = 5', ['m/4 means m ÷ 4. To undo dividing by 4, multiply by 4.', 'm/4 × 4 = 5 × 4', 'm = 20.'], 'm = 20. Check: 20 ÷ 4 = 5 ✓'),
                tip('The letter does not have to be x. It can be y, m, n or any letter. The method is the same.', 'Tip'),
              ],
            }),
            pg('a3-p3', 'practice', 'Your turn', {
              questions: [
                num('a3-p1q', 'Solve x + 7 = 15.', 8, 'Subtract 7 from both sides: x = 15 - 7 = 8.', { hint: 'Undo adding 7.' }),
                mcq('a3-p2q', 'Solve 4x = 20.', ['x = 5', 'x = 16', 'x = 24', 'x = 80'], 0, 'Divide both sides by 4: x = 20 ÷ 4 = 5.'),
                fill('a3-p3q', 'To solve y - 3 = 10, add [[1]] to both sides.', [['3']], 'Subtracting 3 is undone by adding 3 to both sides.'),
              ],
            }),
            pg('a3-p4', 'quiz', 'Check and recap', {
              questions: [
                num('a3-q1', 'Solve 6x = 42.', 7, 'Divide both sides by 6: x = 42 ÷ 6 = 7.', { hint: 'Divide by 6.' }),
                fill('a3-q2', 'Solve x - 5 = 12.', 'x = [[1]]', [['17']], 'Add 5 to both sides: x = 12 + 5 = 17.'),
              ],
              blocks: [key('Undo the operation with its inverse on both sides. Then substitute your answer back in to check.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Algebra basics checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('acp-1', 'Which expression means “3 less than n”?', ['n - 3', '3 - n', '3n', 'n/3'], 0, '3 less than n is n - 3.'),
          fill('acp-2', 'If a = 3, work out 4a + 1.', '4a + 1 = [[1]]', [['13']], '4 × 3 + 1 = 12 + 1 = 13.'),
          mcq('acp-3', 'Simplify 2x + 6x.', ['8x', '12x', '8x²', '8'], 0, '2 lots of x plus 6 lots of x is 8x.'),
          tf('acp-4', '5a and 2a are like terms.', true, 'Both have the same letter part, a.'),
          fill('acp-5', 'Simplify 7y - 3y.', '7y - 3y = [[1]]', [['4y']], '7 lots of y minus 3 lots of y is 4y.'),
          mcq('acp-6', 'Simplify 3a + 4 + 2a - 1.', ['5a + 3', '5a + 5', '9a', '6a + 3'], 0, '3a + 2a = 5a and 4 - 1 = 3, so 5a + 3.'),
          num('acp-7', 'Solve x + 9 = 14.', 5, 'Subtract 9 from both sides: x = 5.', { hint: 'Subtract 9.' }),
          fill('acp-8', 'Solve 5x = 35.', 'x = [[1]]', [['7']], 'Divide both sides by 5: x = 7.'),
          written('acp-9', 'Explain how you would solve 2x = 18 and give the answer.', 2, [
            { text: 'Divide both sides by 2 (the inverse of multiplying by 2).', accepted: ['divide', 'divided by 2', 'divide by 2', 'inverse'] },
            { text: 'x = 9.', accepted: ['x = 9', 'x=9', '9'] },
          ], 'Divide both sides by 2, because dividing undoes multiplying by 2. 2x ÷ 2 = 18 ÷ 2, so x = 9.', 'Say what you do to both sides, then give the value of x.'),
        ],
      },
      booster: [
        mcq('ab-1', 'What does 5x mean?', ['5 × x', '5 + x', '5 - x', 'x ÷ 5'], 0, 'A number next to a letter means multiply: 5 × x.'),
        fill('ab-2', 'Simplify 4a + 3a.', '4a + 3a = [[1]]', [['7a']], '4 lots of a plus 3 lots of a is 7a.'),
        mcq('ab-3', 'Solve x + 2 = 9.', ['x = 7', 'x = 11', 'x = 9', 'x = 4'], 0, 'Subtract 2 from both sides: x = 7.'),
        mcq('ab-4', 'Simplify 6m - 2m.', ['4m', '8m', '4m²', '3m'], 0, '6 lots of m minus 2 lots of m is 4m.'),
      ],
    },
    {
      id: 'ks3-number',
      title: 'Number and calculation',
      strand: 'Number',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on the rules that hold number work together: the order of operations with negative numbers, and percentages together with standard form.',
      objectives: [
        'Use the four operations with integers, decimals and fractions.',
        'Work with percentages, including percentage increase and decrease.',
        'Use standard form for very large and very small numbers.',
      ],
      skills: ['Order of operations', 'Calculating with negative numbers', 'Finding percentages', 'Writing numbers in standard form'],
      sources: [NC_MATHS],
      lessons: [
        {
          id: 'ks3m-order-negatives',
          title: 'Order of operations and negative numbers',
          subtitle: 'BIDMAS and the number line',
          objective: 'Use the order of operations with integers and decimals, and calculate confidently with negative numbers.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Integer', meaning: 'A whole number, positive, negative or zero, such as -4, 0 or 17.' },
            { term: 'Negative number', meaning: 'A number less than zero.' },
            { term: 'Order of operations', meaning: 'The agreed order for doing calculations: brackets, indices, division and multiplication, then addition and subtraction.' },
          ],
          flashcards: [fc('What does BIDMAS stand for?', 'Brackets, Indices, Division and Multiplication, Addition and Subtraction.'), fc('What is (-3) × (-4)?', '12. A negative times a negative is positive.'), fc('Work out 2 + 3 × 4.', '14. Multiply first: 3 × 4 = 12, then 2 + 12 = 14.')],
          pages: [
            pg('ks3m-ord-p1', 'teach', 'The rules that keep number work tidy', {
              tutorLine: 'I’m Felix. When a calculation has several operations, everyone needs to get the same answer. BIDMAS gives us that agreement.',
              blocks: [
                p('**BIDMAS** tells you the order to work in: **B**rackets, **I**ndices (powers such as 5²), **D**ivision and **M**ultiplication (left to right), then **A**ddition and **S**ubtraction (left to right).'),
                eg('2 + 3 × 4', ['Multiply before you add: 3 × 4 = 12.', 'Then add: 2 + 12 = 14.'], '14, not 20'),
                p('The **number line** helps with negative numbers. Adding moves right. Subtracting moves left.'),
                vocab([['Adding a negative', '3 + (-5) is the same as 3 - 5 = -2'], ['Subtracting a negative', '3 - (-5) is the same as 3 + 5 = 8'], ['Same signs multiplied', '(-4) × (-3) = 12 and 4 × 3 = 12'], ['Different signs multiplied', '(-4) × 3 = -12 and 4 × (-3) = -12']]),
                key('Do indices before multiplying, and multiply before adding. For multiplication and division, two signs the same give a positive answer, and two different signs give a negative answer.', 'Remember'),
                tip('A square applies only to the number or bracket just before it. In 10 - 2², square the 2 first: 10 - 4 = 6.'),
              ],
            }),
            pg('ks3m-ord-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Work out 5 + 2 × (-3)', ['Multiply first: 2 × (-3) = -6.', 'Then add: 5 + (-6) = 5 - 6 = -1.'], '-1'),
                eg('Work out (6 - 2)² ÷ 8', ['Brackets first: 6 - 2 = 4.', 'Indices next: 4² = 16.', 'Divide: 16 ÷ 8 = 2.'], '2'),
                eg('Work out -3 - (-5)', ['Subtracting a negative is the same as adding: -3 + 5.', 'Start at -3 and move 5 steps right on the number line: 2.'], '2'),
                tip('If division and multiplication appear together, work from left to right. 12 ÷ 3 × 2 means (12 ÷ 3) × 2 = 8.', 'Tip'),
              ],
            }),
            pg('ks3m-ord-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these. Ask yourself: which operation comes first?',
              questions: [
                mcq('ks3m-ord-p1q', 'Work out 2 + 3 × 4.', ['14', '20', '24', '9'], 0, 'Multiply first: 3 × 4 = 12. Then add: 2 + 12 = 14.'),
                num('ks3m-ord-p2q', 'Work out (-5) + 8.', 3, 'Start at -5 on the number line and move 8 steps right. You land on 3.', { hint: 'Move right from -5.' }),
                mcq('ks3m-ord-p3q', 'Work out (-3) × (-6).', ['18', '-18', '-9', '9'], 0, 'A negative multiplied by a negative gives a positive answer: 3 × 6 = 18.'),
                fill('ks3m-ord-p4q', 'Work out 10 - 2².', '10 - 2² = [[1]]', [['6']], 'Square first: 2² = 4. Then subtract: 10 - 4 = 6.'),
              ],
            }),
            pg('ks3m-ord-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3m-ord-q1', '(-2) × 5 = -10.', true, 'A negative times a positive gives a negative answer: -2 × 5 = -10.'),
                num('ks3m-ord-q2', 'Work out (8 - 3) × 2.', 10, 'Brackets first: 8 - 3 = 5. Then multiply: 5 × 2 = 10.', { hint: 'Start with the brackets.' }),
                fill('ks3m-ord-q3', 'Work out -7 + 3.', '-7 + 3 = [[1]]', [['-4']], 'Start at -7 and move 3 steps right to reach -4.'),
              ],
              blocks: [key('Brackets, indices, then division and multiplication, then addition and subtraction. Two like signs give a positive; two different signs give a negative.', 'Remember')],
            }),
          ],
        },
        {
          id: 'ks3m-percentages-standard-form',
          title: 'Percentages and standard form',
          subtitle: 'A percentage of an amount, and very big or very small numbers',
          objective: 'Find percentages of amounts, increase and decrease by a percentage, and write numbers in standard form.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Percentage', meaning: 'A part of 100. For example, 15% means 15 out of every 100.' },
            { term: 'Standard form', meaning: 'Writing a number as a × 10ⁿ, where a is at least 1 and less than 10, and n is a whole number.' },
          ],
          flashcards: [fc('How do you find 15% of 80?', '15% = 0.15. Multiply: 0.15 × 80 = 12.'), fc('What is 0.0045 in standard form?', '4.5 × 10⁻³'), fc('What multiplier increases a price by 20%?', '1.2')],
          pages: [
            pg('ks3m-pct-p1', 'teach', 'Percentages and powers of ten', {
              tutorLine: 'Percentages, standard form: both are about multiplying by the right amount. Let’s see how.',
              blocks: [
                p('A **percentage** is a fraction of 100. To find a percentage of an amount, turn the percentage into a decimal and multiply. For example, 15% = 0.15, so 15% of £80 is 0.15 × £80 = £12.'),
                p('For a **percentage increase**, add the percentage to 100% first. A 20% increase uses 120% = 1.2. For a **percentage decrease**, subtract it from 100%. A 25% decrease uses 75% = 0.75.'),
                p('**Standard form** writes a number as a × 10ⁿ, where a is at least 1 and less than 10. A positive power of 10 is a big number, and a negative power is a small number between 0 and 1.'),
                eg('Writing in standard form', ['4500 = 4.5 × 1000 = 4.5 × 10³.', '0.0072 = 7.2 × 0.001 = 7.2 × 10⁻³.'], '4.5 × 10³ and 7.2 × 10⁻³'),
                key('Percentage increase: multiply by 1 + the percentage as a decimal. Percentage decrease: multiply by 1 - the percentage as a decimal. In standard form, a must be between 1 and 10.', 'Remember'),
                tip('Find 10% by dividing by 10, and 5% by halving 10%. You can build many percentages from these.'),
              ],
            }),
            pg('ks3m-pct-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Find 15% of 80', ['Write 15% as a decimal: 0.15.', 'Multiply: 0.15 × 80 = 12.'], '12'),
                eg('Increase 60 by 10%', ['100% + 10% = 110%, so the multiplier is 1.1.', '60 × 1.1 = 66.'], '66'),
                eg('Write 0.00062 in standard form', ['Move the decimal point until the number is 6.2, which is between 1 and 10.', 'The point moved 4 places to the right, so the power of 10 is -4.', '0.00062 = 6.2 × 10⁻⁴.'], '6.2 × 10⁻⁴'),
                eg('Write 3.4 × 10⁵ as an ordinary number', ['10⁵ = 100000.', '3.4 × 100000 = 340000.'], '340000'),
              ],
            }),
            pg('ks3m-pct-p3', 'practice', 'Your turn', {
              questions: [
                num('ks3m-pct-p1q', 'What is 15% of 80?', 12, '15% = 0.15. 0.15 × 80 = 12.', { hint: 'Find 10% and 5%, then add them.' }),
                num('ks3m-pct-p2q', 'Increase 50 by 20%.', 60, 'The multiplier is 1.2. 50 × 1.2 = 60.', { hint: '20% of 50 is 10. Add it on.' }),
                mcq('ks3m-pct-p3q', 'Which of these is 0.0034 written in standard form?', ['3.4 × 10⁻³', '3.4 × 10³', '34 × 10⁻⁴', '0.34 × 10⁻²'], 0, 'The number between 1 and 10 is 3.4. The point moves 3 places, so it is 3.4 × 10⁻³.'),
                fill('ks3m-pct-p4q', 'Write 4.5 × 10³ as an ordinary number.', '4.5 × 10³ = [[1]]', [['4500']], '10³ = 1000, so 4.5 × 1000 = 4500.'),
              ],
            }),
            pg('ks3m-pct-p4', 'quiz', 'Check and recap', {
              questions: [
                num('ks3m-pct-q1', 'Decrease 80 by 25%.', 60, 'A 25% decrease uses the multiplier 0.75. 80 × 0.75 = 60.', { hint: 'Find 25% of 80 and subtract it.' }),
                tf('ks3m-pct-q2', '2.5 × 10⁴ = 25000.', true, '10⁴ = 10000, so 2.5 × 10000 = 25000.'),
                mcq('ks3m-pct-q3', 'Which of these is 0.00072 written in standard form?', ['7.2 × 10⁻⁴', '7.2 × 10⁴', '72 × 10⁻⁵', '7.2 × 10⁻³'], 0, 'The point moves 4 places to turn 0.00072 into 7.2, so the power is -4.'),
              ],
              blocks: [key('Use a multiplier for increase and decrease: 1 + r for increase, 1 - r for decrease. Standard form is a × 10ⁿ with 1 ≤ a < 10.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Number and calculation checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ks3m-num-cp1', 'Work out 4 + 6 ÷ 2.', ['7', '5', '10', '12'], 0, 'Divide before adding: 6 ÷ 2 = 3, then 4 + 3 = 7.'),
          num('ks3m-num-cp2', 'Work out (-9) + 4.', -5, 'Start at -9 and move 4 steps right to reach -5.', { hint: 'Move right from -9.' }),
          mcq('ks3m-num-cp3', 'Work out (-6) × (-7).', ['42', '-42', '-13', '13'], 0, 'A negative times a negative is positive: 6 × 7 = 42.'),
          fill('ks3m-num-cp4', 'Work out 3² + 1.', '3² + 1 = [[1]]', [['10']], 'Square first: 3² = 9. Then add 1 to get 10.'),
          tf('ks3m-num-cp5', 'Subtracting a negative number makes the answer smaller.', false, 'Subtracting a negative is the same as adding, so the answer gets bigger. For example, 4 - (-2) = 6.'),
          num('ks3m-num-cp6', 'Increase 50 by 20%.', 60, '20% of 50 is 10. Add it on: 50 + 10 = 60. Or multiply by 1.2: 50 × 1.2 = 60.', { hint: 'Find 20% first, then add it on.' }),
        ],
      },
      booster: [
        mcq('ks3m-num-b1', 'Work out 6 + 2 × 5.', ['16', '40', '13', '20'], 0, 'Multiply first: 2 × 5 = 10, then 6 + 10 = 16.'),
        num('ks3m-num-b2', 'Work out 4 - 9.', -5, 'Start at 4 and move 9 steps left to reach -5.', { hint: 'Move left from 4.' }),
        fill('ks3m-num-b3', 'Write 3.2 × 10³ as an ordinary number.', '3.2 × 10³ = [[1]]', [['3200']], '10³ = 1000, so 3.2 × 1000 = 3200.'),
      ],
    },
    {
      id: 'ks3-ratio',
      title: 'Ratio, proportion and rates of change',
      strand: 'Ratio and proportion',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Share amounts in a ratio and use direct and inverse proportion to solve real problems.',
      objectives: [
        'Use ratio notation and divide a quantity into a given ratio.',
        'Solve problems involving direct and inverse proportion.',
      ],
      skills: ['Simplifying ratios', 'Sharing in a ratio', 'Direct proportion', 'Inverse proportion'],
      sources: [NC_MATHS],
      lessons: [
        {
          id: 'ks3m-ratio-sharing',
          title: 'Sharing in a ratio and proportion',
          subtitle: 'From recipes to work rates',
          objective: 'Divide a quantity into a given ratio, and solve simple direct and inverse proportion problems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ratio', meaning: 'A way to compare amounts, such as 3 : 2, which means 3 parts to 2 parts.' },
            { term: 'Direct proportion', meaning: 'When one amount grows, the other grows at the same rate. Doubling one doubles the other.' },
            { term: 'Inverse proportion', meaning: 'When one amount grows, the other shrinks. Doubling the workers halves the time.' },
          ],
          flashcards: [fc('Share 24 in the ratio 1 : 3. What is the smaller share?', '6. There are 4 parts, and 24 ÷ 4 = 6.'), fc('What does it mean if two quantities are in direct proportion?', 'Doubling one doubles the other, and halving one halves the other.'), fc('Four workers build a wall in 6 hours. How long do eight workers take?', '3 hours. Twice as many workers take half the time.')],
          pages: [
            pg('ks3m-rat-p1', 'teach', 'Ratios and proportion', {
              tutorLine: 'I’m Felix. Ratios compare parts. Proportion compares whole amounts as they change. Both are tools for sharing fairly.',
              blocks: [
                p('A **ratio** compares amounts in parts. In the ratio 3 : 2, there are 3 parts of the first amount for every 2 parts of the second. The ratio 3 : 2 is the same as 6 : 4, because both amounts are doubled.'),
                ol(['Add the parts: 3 + 2 = 5 parts in total.', 'Find the value of one part: divide the total amount by 5.', 'Multiply by each number in the ratio.']),
                eg('Share £40 in the ratio 3 : 2', ['Total parts: 3 + 2 = 5.', 'One part: £40 ÷ 5 = £8.', 'First share: 3 × £8 = £24. Second share: 2 × £8 = £16.', 'Check: £24 + £16 = £40 ✓'], '£24 and £16'),
                p('In **direct proportion**, both amounts grow together. If 4 cakes need 200 g of flour, 12 cakes (three times as many) need 600 g. In **inverse proportion**, one amount grows while the other shrinks. If 4 workers take 6 hours, 8 workers (twice as many) take 3 hours.'),
                key('To share in a ratio, find the value of one part first. Direct proportion: multiply both amounts by the same number. Inverse proportion: doubling one amount halves the other.', 'Remember'),
              ],
            }),
            pg('ks3m-rat-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Share 36 sweets in the ratio 4 : 5. How many is the larger share?', ['Total parts: 4 + 5 = 9.', 'One part: 36 ÷ 9 = 4.', 'Larger share: 5 × 4 = 20.'], '20 sweets'),
                eg('3 pens cost £1.50. What do 5 pens cost?', ['Find the cost of 1 pen: £1.50 ÷ 3 = £0.50.', 'Multiply by 5: £0.50 × 5 = £2.50.'], '£2.50'),
                eg('It takes 6 people 4 hours to paint a hall. How long would 12 people take?', ['Twice as many people means half the time.', '4 hours ÷ 2 = 2 hours.'], '2 hours'),
              ],
            }),
            pg('ks3m-rat-p3', 'practice', 'Your turn', {
              questions: [
                mcq('ks3m-rat-p1q', 'Which ratio is equivalent to 2 : 3?', ['4 : 6', '2 : 6', '3 : 2', '5 : 6'], 0, 'Multiply both parts by 2: 2 : 3 is the same as 4 : 6.'),
                fill('ks3m-rat-p2q', 'Simplify the ratio 10 : 15.', '10 : 15 = [[1]]', [['2:3', '2 : 3']], 'Divide both parts by 5 to get 2 : 3.'),
                num('ks3m-rat-p3q', 'Share 36 sweets in the ratio 4 : 5. How many sweets are in the larger share?', 20, 'There are 9 parts, so one part is 36 ÷ 9 = 4. The larger share is 5 × 4 = 20.', { hint: 'Find the value of one part first.' }),
                num('ks3m-rat-p4q', '3 pens cost £1.50. What do 5 pens cost, in pounds?', 2.5, 'One pen costs £1.50 ÷ 3 = £0.50. Five pens cost £0.50 × 5 = £2.50.', { hint: 'Find the cost of one pen first.' }),
              ],
            }),
            pg('ks3m-rat-p4', 'quiz', 'Check and recap', {
              questions: [
                num('ks3m-rat-q1', 'Share 24 in the ratio 1 : 3. What is the smaller share?', 6, 'There are 4 parts in total, so one part is 24 ÷ 4 = 6. The smaller share is 1 part: 6.', { hint: 'How many parts are there altogether?' }),
                tf('ks3m-rat-q2', 'If twice as many workers share a job equally, the time taken is halved.', true, 'This is inverse proportion: more workers means less time.'),
              ],
              blocks: [key('Ratio: find one part, then multiply. Direct proportion: both amounts change by the same multiplier. Inverse proportion: one goes up as the other goes down.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Ratio and proportion checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          fill('ks3m-rat-cp1', 'Simplify the ratio 6 : 9.', '6 : 9 = [[1]]', [['2:3', '2 : 3']], 'Divide both parts by 3 to get 2 : 3.'),
          num('ks3m-rat-cp2', 'Share £60 in the ratio 2 : 3. What is the larger share, in pounds?', 36, 'There are 5 parts, so one part is £60 ÷ 5 = £12. The larger share is 3 × £12 = £36.', { hint: 'Find the value of one part first.' }),
          mcq('ks3m-rat-cp3', 'A recipe for 4 people needs 300 g of rice. How much rice is needed for 12 people?', ['900 g', '600 g', '1200 g', '75 g'], 0, '12 people is 3 times as many as 4, so use 3 × 300 g = 900 g.'),
          num('ks3m-rat-cp4', '6 machines fill a tank in 10 minutes. How many minutes would 12 machines take?', 5, 'Twice as many machines take half the time: 10 ÷ 2 = 5 minutes.', { hint: 'This is inverse proportion.' }),
          written('ks3m-rat-cp5', 'Explain how to share £45 in the ratio 4 : 5, and give both shares.', 2, [
            { text: 'Add the parts to get 9 and find one part: £45 ÷ 9 = £5.', accepted: ['9 parts', 'add the parts', '45 ÷ 9', '45 / 9', 'one part', '£5'] },
            { text: 'The shares are 4 × £5 = £20 and 5 × £5 = £25.', accepted: ['20', '25', '£20', '£25'] },
          ], 'Add the parts: 4 + 5 = 9. One part is £45 ÷ 9 = £5. The shares are 4 × £5 = £20 and 5 × £5 = £25. Check: £20 + £25 = £45.', 'Say how many parts there are, find one part, then give both shares.'),
        ],
      },
      booster: [
        fill('ks3m-rat-b1', 'Simplify the ratio 8 : 12.', '8 : 12 = [[1]]', [['2:3', '2 : 3']], 'Divide both parts by 4 to get 2 : 3.'),
        num('ks3m-rat-b2', 'Share 30 in the ratio 2 : 3. What is the smaller share?', 12, 'There are 5 parts, so one part is 30 ÷ 5 = 6. The smaller share is 2 × 6 = 12.', { hint: 'Find one part first.' }),
        mcq('ks3m-rat-b3', '5 books cost £20. What do 8 books cost?', ['£32', '£28', '£40', '£16'], 0, 'One book costs £20 ÷ 5 = £4. Eight books cost 8 × £4 = £32.'),
      ],
    },
    {
      id: 'ks3-geometry',
      title: 'Geometry and measures',
      strand: 'Geometry and measures',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on the facts that let you find missing angles and work out perimeter, area and volume.',
      objectives: [
        'Use angle facts to find missing angles.',
        'Calculate areas, perimeters and volumes of standard shapes.',
      ],
      skills: ['Angle facts', 'Reasoning with triangles and quadrilaterals', 'Perimeter', 'Area', 'Volume'],
      sources: [NC_MATHS],
      lessons: [
        {
          id: 'ks3m-angle-facts',
          title: 'Angle facts',
          subtitle: 'Triangles, straight lines and points',
          objective: 'Use the standard angle facts to calculate missing angles, giving a reason for each step.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Acute angle', meaning: 'An angle less than 90°.' },
            { term: 'Obtuse angle', meaning: 'An angle between 90° and 180°.' },
            { term: 'Isosceles triangle', meaning: 'A triangle with two equal sides and two equal angles.' },
          ],
          flashcards: [fc('What do the angles in a triangle add up to?', '180°'), fc('What do the angles on a straight line add up to?', '180°'), fc('What do the angles around a point add up to?', '360°')],
          pages: [
            pg('ks3m-geo-p1', 'teach', 'The angle facts you need to know', {
              tutorLine: 'I’m Felix. Angles follow a few simple rules. Learn the rules and you can find any missing angle step by step.',
              blocks: [
                p('These facts are true for every shape and every diagram. You do not need to measure. You can work out the missing angle by reasoning.'),
                ul(['Angles on a straight line add up to **180°**.', 'Angles around a point add up to **360°**.', 'Angles in a triangle add up to **180°**.', 'Angles in a quadrilateral add up to **360°**.', 'Vertically opposite angles are equal.', 'The two base angles of an isosceles triangle are equal.']),
                eg('Triangle with 65° and 48°', ['Angles in a triangle add to 180°.', '65 + 48 = 113.', 'Third angle: 180 - 113 = 67°.'], '67°'),
                key('Always give a reason for each step, such as “angles in a triangle sum to 180°”. A reason turns a guess into a proof.', 'Reasoning'),
                tip('An angle of exactly 90° is a right angle. Look out for the small square symbol in diagrams.'),
              ],
            }),
            pg('ks3m-geo-p2', 'example', 'Worked examples', {
              blocks: [
                eg('A straight line split by a ray', ['Two angles sit on a straight line. One is 130°.', 'Angles on a straight line add to 180°.', 'Missing angle: 180 - 130 = 50°.'], '50°'),
                eg('Angles around a point', ['Three angles meet at a point: 90°, 120° and x.', 'Angles around a point add to 360°.', '90 + 120 = 210. So x = 360 - 210 = 150°.'], '150°'),
                eg('A quadrilateral', ['Three angles are 90°, 90° and 120°.', 'Angles in a quadrilateral add to 360°.', '90 + 90 + 120 = 300. So the fourth angle is 360 - 300 = 60°.'], '60°'),
              ],
            }),
            pg('ks3m-geo-p3', 'practice', 'Your turn', {
              questions: [
                num('ks3m-geo-p1q', 'A triangle has angles of 40° and 70°. What is the third angle, in degrees?', 70, '40 + 70 = 110. Angles in a triangle add to 180°, so 180 - 110 = 70°.', { unit: '°', hint: 'Angles in a triangle add to 180°.' }),
                num('ks3m-geo-p2q', 'Two angles sit on a straight line. One is 125°. What is the other, in degrees?', 55, 'Angles on a straight line add to 180°. 180 - 125 = 55°.', { unit: '°', hint: 'Angles on a straight line add to 180°.' }),
                mcq('ks3m-geo-p3q', 'Three angles meet at a point: 90°, 120° and 60°. What is the fourth angle?', ['90°', '80°', '60°', '120°'], 0, 'Angles around a point add to 360°. 90 + 120 + 60 = 270, so the fourth angle is 360 - 270 = 90°.'),
                fill('ks3m-geo-p4q', 'The angles in a quadrilateral add up to [[1]] degrees.', [['360']], 'The interior angles of any quadrilateral add up to 360°.'),
              ],
            }),
            pg('ks3m-geo-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks3m-geo-q1', 'An isosceles triangle has two equal angles.', true, 'The angles opposite the two equal sides are equal.'),
                num('ks3m-geo-q2', 'Two angles of a triangle are 50° and 50°. What is the third angle, in degrees?', 80, '50 + 50 = 100, so the third angle is 180 - 100 = 80°.', { unit: '°' }),
                fill('ks3m-geo-q3', 'Vertically opposite angles are [[1]].', [['equal']], 'When two straight lines cross, the angles opposite each other are equal.'),
              ],
              blocks: [key('Straight line 180°, point 360°, triangle 180°, quadrilateral 360°. Vertically opposite angles are equal.', 'Remember')],
            }),
          ],
        },
        {
          id: 'ks3m-area-perimeter',
          title: 'Perimeter, area and volume',
          subtitle: 'Measuring the boundary, the surface and the space inside',
          objective: 'Calculate the perimeter and area of rectangles, triangles and parallelograms, and the volume of cuboids.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Perimeter', meaning: 'The distance all the way around the edge of a shape.' },
            { term: 'Area', meaning: 'The amount of flat space inside a shape, measured in square units such as cm².' },
            { term: 'Volume', meaning: 'The amount of space a solid takes up, measured in cubic units such as cm³.' },
          ],
          flashcards: [fc('How do you find the area of a rectangle?', 'Multiply the length by the width.'), fc('What is the area of a triangle with base 10 cm and height 6 cm?', '½ × 10 × 6 = 30 cm²'), fc('How do you find the volume of a cuboid?', 'Multiply length × width × height.')],
          pages: [
            pg('ks3m-area-p1', 'teach', 'Boundary, surface and space', {
              tutorLine: 'Let’s measure shapes. Perimeter is the fence around a garden. Area is the grass inside it. Volume is a box you could fill with water.',
              blocks: [
                p('**Perimeter** is the distance around the edge. For a rectangle with length l and width w, perimeter = 2(l + w).'),
                p('**Area** is the space inside a flat shape. Area of a rectangle = length × width. Area of a triangle = ½ × base × height. The height is the perpendicular distance from the base to the opposite corner. Area of a parallelogram = base × height.'),
                p('**Volume** is the space inside a solid. Volume of a cuboid = length × width × height.'),
                eg('A rectangle 8 cm by 5 cm', ['Perimeter = 2 × (8 + 5) = 2 × 13 = 26 cm.', 'Area = 8 × 5 = 40 cm².'], 'Perimeter 26 cm, area 40 cm²'),
                eg('A triangle with base 10 cm and height 6 cm', ['Area = ½ × base × height.', 'Area = ½ × 10 × 6 = 30 cm².'], '30 cm²'),
                key('Perimeter is measured in cm, area in cm² and volume in cm³. Always write the unit in your answer.', 'Units'),
                tip('The area of a triangle is half the area of the rectangle that fits around it. That is where the ½ comes from.'),
              ],
            }),
            pg('ks3m-area-p2', 'example', 'Worked examples', {
              blocks: [
                eg('A cuboid 3 cm by 4 cm by 5 cm', ['Volume = length × width × height.', 'Volume = 3 × 4 × 5 = 60 cm³.'], '60 cm³'),
                eg('Area of a parallelogram', ['Base = 9 cm and perpendicular height = 4 cm.', 'Area = base × height = 9 × 4.'], '36 cm²'),
                eg('A square with side 6 cm', ['Perimeter = 4 × 6 = 24 cm.', 'Area = 6 × 6 = 36 cm².'], 'Perimeter 24 cm, area 36 cm²'),
                tip('The slant side of a parallelogram is not its height. Always use the perpendicular height.', 'Tip'),
              ],
            }),
            pg('ks3m-area-p3', 'practice', 'Your turn', {
              questions: [
                num('ks3m-area-p1q', 'Find the area of a rectangle 7 cm by 4 cm, in cm².', 28, 'Area = length × width = 7 × 4 = 28 cm².', { unit: 'cm²', hint: 'Multiply the two sides.' }),
                num('ks3m-area-p2q', 'Find the perimeter of a rectangle 7 cm by 4 cm, in cm.', 22, 'Perimeter = 7 + 4 + 7 + 4 = 22 cm.', { unit: 'cm', hint: 'Add all four sides.' }),
                num('ks3m-area-p3q', 'Find the area of a triangle with base 12 cm and height 5 cm, in cm².', 30, 'Area = ½ × base × height = ½ × 12 × 5 = 30 cm².', { unit: 'cm²', hint: 'Use ½ × base × height.' }),
                fill('ks3m-area-p4q', 'Find the volume of a cuboid 2 cm by 3 cm by 6 cm.', 'Volume = [[1]] cm³', [['36']], 'Volume = 2 × 3 × 6 = 36 cm³.'),
              ],
            }),
            pg('ks3m-area-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('ks3m-area-q1', 'What is the area of a parallelogram with base 9 cm and perpendicular height 4 cm?', ['36 cm²', '18 cm²', '13 cm²', '26 cm²'], 0, 'Area of a parallelogram = base × height = 9 × 4 = 36 cm².'),
                tf('ks3m-area-q2', 'Area is measured in square units such as cm².', true, 'Area is flat space, so it is measured in square units.'),
                num('ks3m-area-q3', 'Find the volume of a cuboid 5 cm by 2 cm by 3 cm, in cm³.', 30, 'Volume = 5 × 2 × 3 = 30 cm³.', { unit: 'cm³' }),
              ],
              blocks: [key('Perimeter adds the sides. Area of a rectangle = l × w, triangle = ½ × b × h, parallelogram = b × h. Volume of a cuboid = l × w × h.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Geometry and measures checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          num('ks3m-geo-cp1', 'A triangle has angles of 35° and 60°. What is the third angle, in degrees?', 85, '35 + 60 = 95. Then 180 - 95 = 85°.', { unit: '°' }),
          num('ks3m-geo-cp2', 'Two angles on a straight line are equal. What is each angle, in degrees?', 90, '180 ÷ 2 = 90°. Two right angles make a straight line.', { unit: '°' }),
          mcq('ks3m-geo-cp3', 'Two angles around a point are 140° and 110°. What is the remaining angle?', ['110°', '70°', '110° and 140°', '180°'], 0, '140 + 110 = 250. Angles around a point add to 360°, so 360 - 250 = 110°.'),
          num('ks3m-geo-cp4', 'A rectangle has sides 8 cm and 5 cm. What is its perimeter, in cm?', 26, 'Perimeter = 8 + 5 + 8 + 5 = 26 cm. Or use 2 × (8 + 5) = 26 cm.', { unit: 'cm' }),
          num('ks3m-geo-cp5', 'A rectangle is 8 cm by 5 cm. What is its area, in cm²?', 40, 'Area of a rectangle = length × width = 8 × 5 = 40 cm².', { unit: 'cm²' }),
        ],
      },
      booster: [
        num('ks3m-geo-b1', 'Two angles in a triangle are 25° and 65°. What is the third angle, in degrees?', 90, '25 + 65 = 90, so 180 - 90 = 90°.', { unit: '°' }),
        fill('ks3m-geo-b2', 'Angles around a point add up to [[1]] degrees.', [['360']], 'A full turn is 360°.'),
        num('ks3m-geo-b3', 'A triangle has base 10 cm and height 4 cm. What is its area, in cm²?', 20, 'Area of a triangle = ½ × base × height = ½ × 10 × 4 = 20 cm².', { unit: 'cm²' }),
      ],
    },
    {
      id: 'ks3-probability',
      title: 'Probability',
      strand: 'Probability',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the probability scale from 0 to 1 and calculate probabilities for equally likely outcomes.',
      objectives: [
        'Record, describe and analyse the frequency of outcomes of simple probability experiments.',
        'Understand that probabilities range from 0 to 1.',
      ],
      skills: ['Probability scale', 'Calculating probability', 'Using the complement'],
      sources: [NC_MATHS],
      lessons: [
        {
          id: 'ks3m-probability-scale',
          title: 'The probability scale',
          subtitle: 'From impossible to certain',
          objective: 'Describe probabilities on the scale from 0 to 1 and calculate the probability of an event with equally likely outcomes.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Probability', meaning: 'A number from 0 to 1 that tells how likely an event is. 0 means impossible and 1 means certain.' },
            { term: 'Outcome', meaning: 'One possible result of an experiment, such as rolling a 4 on a dice.' },
            { term: 'Equally likely', meaning: 'When every outcome has the same chance, such as each face of a fair dice.' },
          ],
          flashcards: [fc('What is the probability of an impossible event?', '0'), fc('What is the probability of a certain event?', '1'), fc('A fair dice is rolled. What is the probability of rolling an even number?', '3/6 = 1/2, because 2, 4 and 6 are even.')],
          pages: [
            pg('ks3m-prob-p1', 'teach', 'Measuring chance', {
              tutorLine: 'I’m Felix. Probability puts a number on how likely something is. The scale runs from 0 to 1, and every probability sits somewhere on it.',
              blocks: [
                p('**Probability** is measured on a scale from **0** to **1**. An event that is impossible has probability 0. An event that is certain has probability 1. An even chance has probability ½.'),
                p('When all outcomes are equally likely, use this formula:'),
                key('Probability = number of favourable outcomes ÷ total number of outcomes.', 'Formula'),
                eg('Rolling a fair six-sided dice', ['P(rolling a 4) = 1/6, because only one face shows 4.', 'P(rolling an even number) = 3/6 = 1/2, because 2, 4 and 6 are even.', 'P(not rolling a 6) = 5/6, because five faces are not 6.'], '1/6, 1/2 and 5/6'),
                p('Probabilities always add up to 1 when you list all possible outcomes. That gives a quick way to find “not” probabilities: P(not A) = 1 - P(A).'),
                tip('A probability can be written as a fraction, a decimal or a percentage. ½ = 0.5 = 50%.'),
              ],
            }),
            pg('ks3m-prob-p2', 'example', 'Worked examples', {
              blocks: [
                eg('A bag has 3 red and 5 blue counters', ['Total counters: 3 + 5 = 8.', 'P(red) = 3/8.', 'P(blue) = 5/8.', 'Check: 3/8 + 5/8 = 1 ✓'], '3/8 and 5/8'),
                eg('P(not rolling a 6)', ['P(rolling a 6) = 1/6.', 'P(not 6) = 1 - 1/6 = 5/6.'], '5/6'),
                eg('Which events have probability 0 or 1?', ['Rolling a 7 on a fair six-sided dice is impossible: probability 0.', 'Rolling a whole number from 1 to 6 is certain: probability 1.'], '0 and 1'),
              ],
            }),
            pg('ks3m-prob-p3', 'practice', 'Your turn', {
              questions: [
                mcq('ks3m-prob-p1q', 'What is the probability of an impossible event?', ['0', '1', '1/2', '100'], 0, 'An impossible event cannot happen, so its probability is 0.'),
                fill('ks3m-prob-p2q', 'A fair six-sided dice is rolled. What is the probability of rolling a 2? Give your answer as a fraction.', [['1/6']], 'Only one face shows 2, out of 6 equally likely faces. The probability is 1/6.'),
                mcq('ks3m-prob-p3q', 'A bag has 3 red and 5 blue counters. A counter is picked at random. What is the probability that it is red?', ['3/8', '5/8', '3/5', '1/2'], 0, 'There are 3 red counters out of 8 counters in total, so P(red) = 3/8.'),
                tf('ks3m-prob-p4q', 'A probability can be greater than 1.', false, 'Probabilities range from 0 to 1. A value greater than 1 is not possible.'),
              ],
            }),
            pg('ks3m-prob-p4', 'quiz', 'Check and recap', {
              questions: [
                fill('ks3m-prob-q1', 'A fair six-sided dice is rolled. What is the probability of NOT rolling a 6? Give your answer as a fraction.', [['5/6']], 'P(rolling a 6) = 1/6, so P(not 6) = 1 - 1/6 = 5/6.'),
                mcq('ks3m-prob-q2', 'Which probability describes an even chance?', ['1/2', '0', '1', '1/4'], 0, 'An even chance means the event is just as likely to happen as not, so the probability is 1/2.'),
              ],
              blocks: [key('Probability runs from 0 (impossible) to 1 (certain). P(event) = favourable outcomes ÷ total outcomes. P(not A) = 1 - P(A).', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Probability checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ks3m-prob-cp1', 'What is the probability of a certain event?', ['1', '0', '1/2', '10'], 0, 'A certain event always happens, so its probability is 1.'),
          fill('ks3m-prob-cp2', 'A fair six-sided dice is rolled. What is the probability of rolling an odd number? Give your answer as a fraction.', [['1/2', '3/6']], 'The odd numbers are 1, 3 and 5: 3 outcomes out of 6, so 3/6 = 1/2.'),
          mcq('ks3m-prob-cp3', 'A bag has 4 green and 6 yellow counters. A counter is picked at random. What is the probability that it is yellow?', ['6/10', '4/10', '6/4', '1/6'], 0, 'There are 6 yellow counters out of 10 counters in total, so P(yellow) = 6/10 (which simplifies to 3/5).'),
          fill('ks3m-prob-cp4', 'A fair six-sided dice is rolled. What is the probability of rolling a number greater than 4? Give your answer as a fraction.', [['1/3', '2/6']], 'The numbers greater than 4 are 5 and 6: 2 outcomes out of 6, so 2/6 = 1/3.'),
          tf('ks3m-prob-cp5', 'If the probability that it rains tomorrow is 0.3, the probability that it does not rain is 0.7.', true, 'The two probabilities must add up to 1, so 1 - 0.3 = 0.7.'),
        ],
      },
      booster: [
        mcq('ks3m-prob-b1', 'A fair coin is flipped. What is the probability of getting tails?', ['1/2', '1/4', '1', '0'], 0, 'There are 2 equally likely outcomes, heads and tails, and 1 is tails: 1/2.'),
        fill('ks3m-prob-b2', 'A fair six-sided dice is rolled. What is the probability of rolling a 5? Give your answer as a fraction.', [['1/6']], 'One face out of six shows 5, so the probability is 1/6.'),
        tf('ks3m-prob-b3', 'The probability of an event and the probability of it not happening add up to 1.', true, 'An event either happens or it does not, so the two probabilities sum to 1.'),
      ],
    },
    {
      id: 'ks3-statistics',
      title: 'Statistics',
      strand: 'Statistics',
      yearHint: 'Years 7–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find and compare the mode, median, mean and range, and choose the best average for a set of data.',
      objectives: [
        'Describe, interpret and compare data using averages and range.',
        'Construct and interpret charts, tables and graphs.',
      ],
      skills: ['Finding the mode', 'Finding the median', 'Calculating the mean', 'Finding the range'],
      sources: [NC_MATHS],
      lessons: [
        {
          id: 'ks3m-averages-range',
          title: 'Averages and range',
          subtitle: 'Mode, median, mean and range',
          objective: 'Calculate the mode, median, mean and range of a small data set, and explain what each one shows.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mode', meaning: 'The value that appears most often in a data set.' },
            { term: 'Median', meaning: 'The middle value when the data is put in order.' },
            { term: 'Mean', meaning: 'The total of the values divided by how many values there are.' },
            { term: 'Range', meaning: 'The difference between the largest and the smallest value. It is a measure of spread, not an average.' },
          ],
          flashcards: [fc('How do you find the median?', 'Put the values in order and choose the middle one.'), fc('How do you find the mean?', 'Add all the values and divide by how many there are.'), fc('What is the range of 4, 9 and 15?', '15 - 4 = 11')],
          pages: [
            pg('ks3m-stat-p1', 'teach', 'Four ways to describe data', {
              tutorLine: 'I’m Felix. A list of numbers tells a story. Averages tell you the typical value, and the range tells you how spread out the data is.',
              blocks: [
                p('The **mode** is the most common value. The **median** is the middle value when the numbers are in order. The **mean** is the total divided by the number of values. The **range** is the largest value minus the smallest value.'),
                eg('Data: 4, 7, 7, 9, 13', ['Mode: 7 appears most often.', 'Median: in order, the middle value is 7.', 'Mean: 4 + 7 + 7 + 9 + 13 = 40. There are 5 values, so 40 ÷ 5 = 8.', 'Range: 13 - 4 = 9.'], 'Mode 7, median 7, mean 8, range 9'),
                p('The mean uses every value. The mode and median are not affected much by one very large or very small value.'),
                key('Mode = most common. Median = middle in order. Mean = total ÷ how many. Range = largest - smallest.', 'Remember'),
                tip('Always put the numbers in order before finding the median. When there is an even number of values, the median is halfway between the two middle values.'),
              ],
            }),
            pg('ks3m-stat-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Find the mean of 2, 6 and 10', ['Add: 2 + 6 + 10 = 18.', 'Divide by the number of values: 18 ÷ 3 = 6.'], '6'),
                eg('Find the median of 3, 8, 4, 9, 1', ['Put in order: 1, 3, 4, 8, 9.', 'There are 5 values, so the middle one is the third: 4.'], '4'),
                eg('Find the range of 12, 5, 9 and 20', ['Largest value: 20. Smallest value: 5.', 'Range: 20 - 5 = 15.'], '15'),
                tip('Check your mean is sensible. It must lie between the smallest and the largest value.', 'Tip'),
              ],
            }),
            pg('ks3m-stat-p3', 'practice', 'Your turn', {
              questions: [
                num('ks3m-stat-p1q', 'Find the mean of 2, 6 and 10.', 6, 'Add the values: 2 + 6 + 10 = 18. Divide by 3: 18 ÷ 3 = 6.', { hint: 'Add them, then divide by how many there are.' }),
                mcq('ks3m-stat-p2q', 'Find the median of 3, 8, 4, 9, 1.', ['4', '8', '5', '3'], 0, 'In order the data is 1, 3, 4, 8, 9. The middle value is 4.'),
                num('ks3m-stat-p3q', 'Find the range of 12, 5, 9 and 20.', 15, 'Range = largest - smallest = 20 - 5 = 15.', { hint: 'Subtract the smallest from the largest.' }),
                fill('ks3m-stat-p4q', 'The value that appears most often in a data set is called the [[1]].', [['mode']], 'The mode is the most common value.'),
              ],
            }),
            pg('ks3m-stat-p4', 'quiz', 'Check and recap', {
              questions: [
                num('ks3m-stat-q1', 'Find the mean of 5, 5, 8 and 10.', 7, 'Add: 5 + 5 + 8 + 10 = 28. There are 4 values: 28 ÷ 4 = 7.', { hint: 'Divide the total by 4.' }),
                tf('ks3m-stat-q2', 'The range is the difference between the largest and the smallest value.', true, 'Range measures spread: largest value minus smallest value.'),
                mcq('ks3m-stat-q3', 'What is the mode of 2, 3, 3, 3, 7 and 8?', ['3', '7', '4', '3 and 7'], 0, 'The value 3 appears three times, more often than any other value.'),
              ],
              blocks: [key('Mode = most common. Median = middle in order. Mean = total ÷ count. Range = largest - smallest.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Statistics checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          num('ks3m-stat-cp1', 'Find the mean of 4, 8 and 12.', 8, '4 + 8 + 12 = 24. There are 3 values, so 24 ÷ 3 = 8.', { hint: 'Add, then divide by 3.' }),
          mcq('ks3m-stat-cp2', 'Find the median of 6, 2, 9, 4, 7.', ['6', '4', '7', '9'], 0, 'In order: 2, 4, 6, 7, 9. The middle value is 6.'),
          num('ks3m-stat-cp3', 'Find the range of 3, 18, 7 and 11.', 15, 'Range = 18 - 3 = 15.', { hint: 'Largest minus smallest.' }),
          mcq('ks3m-stat-cp4', 'What is the mode of 5, 2, 2, 9, 5 and 5?', ['5', '2', '3', '9'], 0, 'The value 5 appears three times, more than any other value.'),
          num('ks3m-stat-cp5', 'The mean of 4 numbers is 6. What is the total of the 4 numbers?', 24, 'Mean = total ÷ count, so total = mean × count = 6 × 4 = 24.', { hint: 'Multiply the mean by how many values there are.' }),
        ],
      },
      booster: [
        num('ks3m-stat-b1', 'Find the mean of 10, 20 and 30.', 20, '10 + 20 + 30 = 60. Divide by 3: 60 ÷ 3 = 20.', { hint: 'Add, then divide by 3.' }),
        fill('ks3m-stat-b2', 'Find the range of 4, 15 and 9.', 'Range = [[1]]', [['11']], 'Largest minus smallest: 15 - 4 = 11.'),
        mcq('ks3m-stat-b3', 'Find the median of 3, 1, 6 and 8.', ['4.5', '4', '6', '5'], 0, 'In order: 1, 3, 6, 8. The median is halfway between 3 and 6: 4.5.'),
      ],
    },
  ],
});
