import { course, eg, fc, fill, key, mcq, mt, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul, vocab, warn, written } from './builders';
import type { Course } from './types';

const NI_CURRICULUM = 'https://ccea.org.uk/curriculum/overview';

export const niKs3Maths: Course = course({
  id: 'ni-ks3-maths',
  nation: 'ni',
  stageId: 'ni-ks3',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Key Stage 3',
  subtitle: 'Northern Ireland Curriculum · Years 8–10',
  group: 'Mathematics and Numeracy',
  description: 'Key Stage 3 mathematics: algebra, number skills, ratio and proportion, geometry and measures, data and probability, with practice after every step.',
  tutorId: 'felix',
  yearHint: 'Years 8–10',
  sources: [NI_CURRICULUM],
  topics: [
    {
      id: 'ni-ks3-algebra',
      title: 'Algebra: expressions and equations',
      strand: 'Algebra',
      yearHint: 'Year 8–9',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons that introduce algebra through patterns and balance, then solve simple equations.',
      objectives: [
        'Use letters to represent unknowns and write simple algebraic expressions.',
        'Substitute values into expressions.',
        'Solve simple linear equations and check the solution.',
      ],
      skills: ['Using symbols', 'Substitution', 'Solving equations'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni-algebra-letters',
          title: 'Letters for unknown numbers',
          subtitle: 'From patterns to algebra',
          objective: 'Use letters to stand for unknown numbers, write expressions and substitute values.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Unknown', meaning: 'A number we do not know yet, often shown by a letter.' },
            { term: 'Expression', meaning: 'Numbers, letters and operations together, such as 2n + 3, with no equals sign.' },
            { term: 'Substitute', meaning: 'Replace a letter with a number.' },
          ],
          flashcards: [fc('What does 2n mean?', '2 multiplied by n.'), fc('If n = 5, what is 2n + 3?', '13')],
          pages: [
            pg('n1-p1', 'teach', 'Letters stand for numbers', {
              tutorLine: 'Hi, I’m Felix! Algebra starts with a simple idea: a letter can stand for a number. Let’s see it in a pattern.',
              blocks: [
                p('Imagine a pattern of matchstick squares. Each new square adds 3 matchsticks. For s squares, the number of matchsticks is 3s + 1. The letter s stands for the number of squares.'),
                p('A letter that stands for a number we do not know yet is called an **unknown**. In **2n + 3**, the letter n is the unknown.'),
                vocab([['n + 4', '4 more than n'], ['3n', '3 multiplied by n'], ['n - 2', '2 less than n'], ['n/5', 'n divided by 5']]),
                key('We do not write the × sign between a number and a letter. 3n means 3 × n, and 5y means 5 × y.', 'Notation'),
              ],
            }),
            pg('n1-p2', 'example', 'Substituting values', {
              blocks: [
                eg('If n = 5, find 2n + 3', ['Replace n with 5: 2 × 5 + 3.', 'Multiply first: 10 + 3.', 'Add: 13.'], '2n + 3 = 13 when n = 5'),
                eg('If y = 4, find 2y + 3', ['Replace y with 4: 2 × 4 + 3.', '8 + 3 = 11.'], '11'),
                tip('Always multiply before you add. 2n + 3 with n = 5 is 2 × 5 + 3, not 2 × 8.'),
              ],
            }),
            pg('n1-p3', 'practice', 'Your turn', {
              questions: [
                num('n1-p1q', 'If x = 5, find the value of 3x.', 15, '3x means 3 × x. 3 × 5 = 15.', { hint: '3x means 3 × x.' }),
                mcq('n1-p2q', 'Which expression means “double n, then add 4”?', ['2n + 4', '2(n + 4)', 'n² + 4', '2 + n + 4'], 0, 'Double n is 2n. Then add 4 gives 2n + 4.'),
                fill('n1-p3q', 'If y = 4, work out 2y + 3.', '2y + 3 = [[1]]', [['11']], '2 × 4 + 3 = 8 + 3 = 11.'),
              ],
            }),
            pg('n1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('n1-q1', '5a means 5 + a.', false, '5a means 5 × a.'),
                fill('n1-q2', 'If a = 7, work out 2a.', '2a = [[1]]', [['14']], '2 × 7 = 14.'),
              ],
              blocks: [key('A letter stands for a number. 3x means 3 × x. Substitute by replacing the letter with its value.', 'Remember')],
            }),
          ],
        },
        {
          id: 'ni-algebra-equations',
          title: 'Solving equations',
          subtitle: 'Balancing both sides',
          objective: 'Solve simple one-step and two-step linear equations and check the answer.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Equation', meaning: 'A statement that two expressions are equal, such as x + 6 = 14.' },
            { term: 'Inverse operation', meaning: 'The operation that undoes another, such as subtracting to undo adding.' },
          ],
          flashcards: [fc('Solve x + 6 = 14.', 'x = 8'), fc('Solve 2x - 3 = 9.', 'x = 6'), fc('Why do you do the same thing to both sides?', 'To keep the equation balanced.')],
          pages: [
            pg('n2-p1', 'teach', 'Keep the balance', {
              tutorLine: 'An equation is like a set of scales. Whatever you do to one side, you must do to the other.',
              blocks: [
                p('An **equation** says two expressions are equal. To solve it, we find the value of the letter that keeps both sides balanced.'),
                eg('Solve x + 6 = 14', ['Undo adding 6 by subtracting 6 from both sides.', 'x + 6 - 6 = 14 - 6.', 'x = 8.'], 'x = 8. Check: 8 + 6 = 14 ✓'),
                eg('Solve 3x = 18', ['Undo multiplying by 3 by dividing both sides by 3.', '3x ÷ 3 = 18 ÷ 3.', 'x = 6.'], 'x = 6. Check: 3 × 6 = 18 ✓'),
                key('Do the inverse operation to both sides. Then substitute your answer back in to check.', 'Method'),
              ],
            }),
            pg('n2-p2', 'example', 'Two steps', {
              blocks: [
                eg('Solve 2x + 1 = 11', ['Subtract 1 from both sides: 2x = 10.', 'Divide both sides by 2: x = 5.'], 'x = 5. Check: 2 × 5 + 1 = 11 ✓'),
                eg('Solve 2x - 3 = 9', ['Add 3 to both sides: 2x = 12.', 'Divide both sides by 2: x = 6.'], 'x = 6. Check: 2 × 6 - 3 = 9 ✓'),
                warn('2x + 1 = 11 does not mean 3x = 11. Only like terms can be collected. Undo the +1 first.', 'Watch out'),
              ],
            }),
            pg('n2-p3', 'practice', 'Your turn', {
              questions: [
                num('n2-p1q', 'Solve 5x = 35.', 7, 'Divide both sides by 5: x = 35 ÷ 5 = 7.', { hint: 'Divide by 5.' }),
                fill('n2-p2q', 'Solve x + 9 = 20.', 'x = [[1]]', [['11']], 'Subtract 9 from both sides: x = 11.'),
                mcq('n2-p3q', 'Solve 2x - 3 = 9.', ['x = 6', 'x = 3', 'x = 12', 'x = 4.5'], 0, 'Add 3: 2x = 12. Divide by 2: x = 6.'),
              ],
            }),
            pg('n2-p4', 'quiz', 'Check and recap', {
              questions: [
                num('n2-q1', 'Solve 3x + 2 = 14.', 4, 'Subtract 2: 3x = 12. Divide by 3: x = 4.', { hint: 'Subtract 2 first.' }),
                tf('n2-q2', 'x = 5 is a solution of 2x + 1 = 11.', true, '2 × 5 + 1 = 11, so it is true.'),
              ],
              blocks: [key('Undo operations in reverse order on both sides. Check by substituting.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Expressions and equations checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('nkcp-1', 'Which expression means “3 more than n”?', ['n + 3', '3n', 'n - 3', '3 - n'], 0, '3 more than n is n + 3.'),
          fill('nkcp-2', 'If x = 6, work out 2x + 1.', '2x + 1 = [[1]]', [['13']], '2 × 6 + 1 = 12 + 1 = 13.'),
          mcq('nkcp-3', 'Which expression means “double n, then add 4”?', ['2n + 4', '2(n + 4)', 'n² + 4', '2 + n + 4'], 0, 'Double n is 2n, then add 4: 2n + 4.'),
          tf('nkcp-4', 'x = 7 is a solution of x + 4 = 11.', true, '7 + 4 = 11, so x = 7 is correct.'),
          num('nkcp-5', 'Solve 4x = 32.', 8, 'Divide both sides by 4: x = 8.', { hint: 'Divide by 4.' }),
          fill('nkcp-6', 'Solve x - 7 = 5.', 'x = [[1]]', [['12']], 'Add 7 to both sides: x = 12.'),
          mcq('nkcp-7', 'Solve 2x + 3 = 13.', ['x = 5', 'x = 8', 'x = 6.5', 'x = 10'], 0, 'Subtract 3: 2x = 10. Divide by 2: x = 5.'),
          written('nkcp-8', 'Explain how to solve 3x - 2 = 13 and give the answer.', 2, [
            { text: 'Add 2 to both sides to get 3x = 15.', accepted: ['add 2', '3x = 15', '3x=15', '15'] },
            { text: 'Divide by 3: x = 5.', accepted: ['x = 5', 'x=5', 'divide by 3', 'divide', '5'] },
          ], 'Add 2 to both sides: 3x = 15. Then divide both sides by 3: x = 5. Check: 3 × 5 - 2 = 13.', 'Say what you do to both sides, in order, then give x.'),
        ],
      },
      booster: [
        mcq('nkb-1', 'What does 4n mean?', ['4 × n', '4 + n', '4 - n', 'n ÷ 4'], 0, 'A number next to a letter means multiply: 4 × n.'),
        fill('nkb-2', 'If n = 3, work out 4n.', '4n = [[1]]', [['12']], '4 × 3 = 12.'),
        mcq('nkb-3', 'Solve x + 5 = 12.', ['x = 7', 'x = 17', 'x = 5', 'x = 2'], 0, 'Subtract 5: x = 7.'),
        fill('nkb-4', 'Solve 2x = 10.', 'x = [[1]]', [['5']], 'Divide both sides by 2: x = 5.'),
      ],
    },
    {
      id: 'ni-ks3-number',
      title: 'Number and numeracy',
      strand: 'Number',
      yearHint: 'Years 8–10',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Place value, rounding, negative numbers and the order of operations, with sensible estimation.',
      objectives: [
        'Use the four operations with whole numbers, fractions, decimals and percentages.',
        'Use place value, rounding and estimation.',
      ],
      skills: ['Order of operations', 'Rounding and estimating', 'Calculating with negative numbers'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni3m-number-skills',
          title: 'Number skills: order of operations, rounding and negatives',
          subtitle: 'Getting the basics right',
          objective: 'Use the order of operations, round and estimate with place value, and calculate with negative numbers.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Order of operations', meaning: 'The rule that brackets come first, then powers, then × and ÷, then + and −.' },
            { term: 'Estimate', meaning: 'Find a value that is close enough by rounding numbers first.' },
            { term: 'Integer', meaning: 'A whole number, positive, negative or zero.' },
          ],
          flashcards: [
            fc('What is 2 + 3 × 4?', '14, because 3 × 4 = 12 comes before adding 2.'),
            fc('Round 3,468 to the nearest 100.', '3,500'),
            fc('What is 5 − (−3)?', '8, because subtracting a negative is the same as adding.'),
          ],
          pages: [
            pg('ni3m-n1-p1', 'teach', 'Rules for numbers', {
              tutorLine: 'Let’s tighten up the rules for number work: which operation goes first, how to round, and how negative numbers behave.',
              blocks: [
                p('When a calculation has more than one operation, we all need to get the same answer. The **order of operations** tells us what to do first: brackets, then powers (indices), then multiplication and division from left to right, then addition and subtraction from left to right.'),
                table(['Calculation', 'First step', 'Answer'], [
                  ['4 + 3 × 5', '3 × 5 = 15', '19'],
                  ['(4 + 3) × 5', '4 + 3 = 7', '35'],
                  ['20 − 12 ÷ 4', '12 ÷ 4 = 3', '17'],
                  ['2 + 3²', '3² = 9', '11'],
                ]),
                p('**Rounding** uses place value. To round to the nearest 100, look at the tens digit. If it is 5 or more, round up; if it is 4 or less, round down. For example, 3,468 rounds to 3,500 to the nearest 100, and to 3,000 to the nearest 1,000.'),
                p('**Negative numbers** sit below zero on the number line. Adding a negative moves left and subtracting a negative moves right: 6 + (−2) = 4 and 6 − (−2) = 8. When you multiply or divide, two alike signs give a positive answer and two different signs give a negative answer.'),
                key('Brackets, powers, × and ÷, then + and −. Estimate first by rounding to easy numbers, then check that your answer is reasonable.', 'Remember'),
              ],
            }),
            pg('ni3m-n1-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Work out 5 + 2 × (8 − 3)', ['Brackets first: 8 − 3 = 5.', 'Multiply: 2 × 5 = 10.', 'Add: 5 + 10 = 15.'], '15'),
                eg('Estimate 39 × 21', ['Round each number to the nearest 10: 40 × 20.', 'Multiply: 40 × 20 = 800.', 'The exact answer is 819, so 800 is a sensible estimate.'], 'About 800'),
                eg('Work out (−4) × 3 + 10', ['Multiply first: (−4) × 3 = −12.', 'Add 10: −12 + 10 = −2.'], '−2'),
                tip('In an estimate question, show the rounded numbers you used. In an exact calculation, do not round until the final answer unless asked.'),
              ],
            }),
            pg('ni3m-n1-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these. Remember the order of operations and show your working.',
              questions: [
                num('ni3m-num-p1q1', 'Work out 6 + 2 × 5.', 16, 'Multiply first: 2 × 5 = 10. Then add: 6 + 10 = 16.', { hint: 'Do the multiplication before the addition.' }),
                mcq('ni3m-num-p1q2', 'Round 3,468 to the nearest 100.', ['3,500', '3,400', '3,460', '3,000'], 0, 'The tens digit is 6, which is 5 or more, so round up to 3,500.'),
                fill('ni3m-num-p1q3', 'Work out (−3) + 8.', '(−3) + 8 = [[1]]', [['5']], 'Start at −3 on the number line and move 8 places right to reach 5.'),
                mcq('ni3m-num-p1q4', 'Which is the best estimate for 59 × 31?', ['1,800', '1,200', '2,400', '600'], 0, 'Round to 60 × 30 = 1,800. The exact answer is 1,829.'),
              ],
            }),
            pg('ni3m-n1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni3m-num-q1', '7 − (−2) equals 5.', false, 'Subtracting a negative is the same as adding: 7 + 2 = 9.'),
                mcq('ni3m-num-q2', 'Which number is the smallest?', ['−5', '−2', '0', '3'], 0, 'On the number line, −5 is further left than −2, 0 or 3.'),
                mcq('ni3m-num-q3', 'Work out 3² + 4.', ['13', '10', '17', '36'], 0, '3² = 9, then 9 + 4 = 13.'),
              ],
              blocks: [key('Brackets first, then powers, then × and ÷, then + and −. Subtracting a negative adds.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Number and numeracy checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ni3m-num-cp1', 'Work out 10 − 2 × 3.', ['4', '24', '8', '16'], 0, 'Multiply first: 2 × 3 = 6. Then 10 − 6 = 4.'),
          fill('ni3m-num-cp2', 'Round 5,682 to the nearest 1,000.', '[[1]]', [['6000', '6,000']], 'The hundreds digit is 6, so round up to 6,000.'),
          mcq('ni3m-num-cp3', 'Work out (−6) × 3.', ['−18', '18', '−9', '−3'], 0, 'A negative times a positive is negative: 6 × 3 = 18, so the answer is −18.'),
          mcq('ni3m-num-cp4', 'Which is the best estimate for 19 × 31?', ['600', '500', '900', '100'], 0, 'Round to 20 × 30 = 600. The exact answer is 589.'),
          multi('ni3m-num-cp5', 'Select ALL the numbers that round to 60 to the nearest 10.', ['55', '64', '65', '54'], [0, 1], '55 rounds up to 60 and 64 rounds down to 60. 65 rounds up to 70 and 54 rounds down to 50.'),
        ],
      },
      booster: [
        mcq('ni3m-num-b1', 'Work out 4 + 6 ÷ 2.', ['7', '5', '10', '8'], 0, 'Divide first: 6 ÷ 2 = 3. Then 4 + 3 = 7.'),
        fill('ni3m-num-b2', 'Work out 9 − (−4).', '9 − (−4) = [[1]]', [['13']], 'Subtracting a negative adds: 9 + 4 = 13.'),
        mcq('ni3m-num-b3', 'Round 2,749 to the nearest 100.', ['2,700', '2,800', '2,750', '3,000'], 0, 'The tens digit is 4, so round down to 2,700.'),
      ],
    },
    {
      id: 'ni-ks3-ratio',
      title: 'Ratio and proportion',
      strand: 'Number',
      yearHint: 'Years 8–10',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Simplify ratios, share amounts in a given ratio and solve direct proportion problems with the unitary method.',
      objectives: [
        'Use ratio and proportion to solve problems.',
        'Understand direct proportion.',
      ],
      skills: ['Simplifying ratios', 'Sharing in a ratio', 'Unitary method'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni3m-ratio-proportion',
          title: 'Ratio and direct proportion',
          subtitle: 'Sharing and scaling amounts',
          objective: 'Simplify ratios, divide a quantity in a given ratio and solve direct proportion problems.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ratio', meaning: 'A comparison of two or more amounts, written with a colon such as 2:3.' },
            { term: 'Equivalent ratios', meaning: 'Ratios that show the same comparison, such as 2:3 and 4:6.' },
            { term: 'Direct proportion', meaning: 'When one amount doubles, the other doubles too.' },
          ],
          flashcards: [
            fc('Simplify 10:15.', '2:3'),
            fc('Share £20 in the ratio 2:3. What are the shares?', '£8 and £12'),
            fc('What is the unitary method?', 'Find the value of one unit first, then multiply to find the value you need.'),
          ],
          pages: [
            pg('ni3m-r1-p1', 'teach', 'Comparing amounts with ratio', {
              tutorLine: 'Ratios compare amounts. Once you know the value of one part, you can share or scale any amount.',
              blocks: [
                p('A **ratio** compares amounts of the same kind. If a drink is made by mixing 2 parts squash with 5 parts water, the ratio is 2:5. The order matters: 2:5 is not the same as 5:2.'),
                p('To **simplify** a ratio, divide every part by the same number. Divide 8:12 by 4 to get 2:3. To check whether two ratios are equivalent, simplify both or multiply both parts by the same number.'),
                p('To **share** an amount in a ratio, add the parts to find the total number of parts, divide the amount by that total to find the value of one part, then multiply by each share.'),
                eg('Share £20 in the ratio 2:3', ['Total parts: 2 + 3 = 5.', 'One part: £20 ÷ 5 = £4.', 'Shares: 2 × £4 = £8 and 3 × £4 = £12.'], '£8 and £12'),
                p('In **direct proportion**, both amounts increase at the same rate. If 3 pens cost £1.50, then 1 pen costs 50p and 7 pens cost £3.50. Finding the value of one first is called the unitary method.'),
                key('Ratio: total parts → value of one part → multiply. Direct proportion: find the value of one, then multiply.', 'Method'),
              ],
            }),
            pg('ni3m-r1-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Simplify 18:24', ['Find a number that divides both parts: 6.', '18 ÷ 6 = 3 and 24 ÷ 6 = 4.'], '3:4'),
                eg('A recipe uses flour and sugar in the ratio 3:1. How much sugar goes with 300 g of flour?', ['3 parts of flour = 300 g, so 1 part = 100 g.', 'Sugar is 1 part: 100 g.'], '100 g'),
                eg('A car travels 120 miles in 2 hours at a steady speed. How far does it travel in 5 hours?', ['2 hours → 120 miles, so 1 hour → 60 miles.', '5 hours → 5 × 60 = 300 miles.'], '300 miles'),
                tip('Always check that you have answered the question. If it asks for each share, write both amounts.'),
              ],
            }),
            pg('ni3m-r1-p3', 'practice', 'Your turn', {
              questions: [
                fill('ni3m-rat-p1q1', 'Simplify the ratio 6:9. Write your answer in the form a:b.', '[[1]]', [['2:3', '2 : 3', '2 to 3']], 'Divide both parts by 3: 6 ÷ 3 = 2 and 9 ÷ 3 = 3, so the ratio is 2:3.'),
                num('ni3m-rat-p1q2', 'Share 20 sweets in the ratio 2:3. What is the larger share?', 12, 'Total parts: 2 + 3 = 5. One part is 20 ÷ 5 = 4 sweets. The larger share is 3 × 4 = 12.', { hint: 'Find the value of one part first.' }),
                mcq('ni3m-rat-p1q3', '3 pens cost £1.50. Work out the cost of 7 pens.', ['£3.50', '£3.00', '£4.50', '£10.50'], 0, '1 pen costs £1.50 ÷ 3 = 50p. 7 pens cost 7 × 50p = £3.50.'),
                mcq('ni3m-rat-p1q4', 'Which ratio is equivalent to 2:3?', ['4:6', '3:2', '2:4', '5:6'], 0, 'Multiply both parts by 2: 2 × 2 = 4 and 3 × 2 = 6, so 2:3 = 4:6.'),
              ],
            }),
            pg('ni3m-r1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni3m-rat-q1', 'In the ratio 2:5, the first part is 2/5 of the total.', false, 'There are 2 + 5 = 7 parts in total, so the first part is 2/7 of the total.'),
                fill('ni3m-rat-q2', 'Simplify the ratio 10:15. Write your answer in the form a:b.', '[[1]]', [['2:3', '2 : 3', '2 to 3']], 'Divide both parts by 5: 10 ÷ 5 = 2 and 15 ÷ 5 = 3.'),
              ],
              blocks: [key('To share in a ratio: add the parts, find one part, then multiply. To simplify: divide both parts by the same number.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Ratio and proportion checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ni3m-rat-cp1', 'Which ratio is equivalent to 3:4?', ['9:12', '4:3', '6:9', '3:7'], 0, 'Multiply both parts by 3: 3 × 3 = 9 and 4 × 3 = 12, so 9:12 is equivalent to 3:4.'),
          fill('ni3m-rat-cp2', 'Share £24 in the ratio 1:3. What is the larger share?', '[[1]]', [['18', '£18']], 'Total parts: 1 + 3 = 4. One part is £24 ÷ 4 = £6. The larger share is 3 × £6 = £18.'),
          num('ni3m-rat-cp3', 'A recipe uses flour and sugar in the ratio 3:1. How many grams of sugar are needed with 300 g of flour?', 100, '3 parts of flour is 300 g, so 1 part is 100 g. Sugar is 1 part, so 100 g.', { hint: 'Find the value of one part.' }),
          mcq('ni3m-rat-cp4', 'A car travels 120 miles in 2 hours at a steady speed. How far does it travel in 5 hours?', ['300 miles', '240 miles', '360 miles', '60 miles'], 0, 'In 1 hour it travels 120 ÷ 2 = 60 miles. In 5 hours it travels 5 × 60 = 300 miles.'),
          multi('ni3m-rat-cp5', 'Select ALL the ratios that are equivalent to 1:2.', ['2:4', '5:10', '3:6', '4:5'], [0, 1, 2], 'Doubling or tripling both parts keeps the ratio the same: 2:4, 5:10 and 3:6 all simplify to 1:2. 4:5 does not.'),
        ],
      },
      booster: [
        fill('ni3m-rat-b1', 'Simplify the ratio 8:12. Write your answer in the form a:b.', '[[1]]', [['2:3', '2 : 3', '2 to 3']], 'Divide both parts by 4: 8 ÷ 4 = 2 and 12 ÷ 4 = 3.'),
        mcq('ni3m-rat-b2', 'Share 20 sweets in the ratio 2:3. What is the larger share?', ['12', '8', '10', '15'], 0, 'One part is 20 ÷ 5 = 4, so the larger share is 3 × 4 = 12.'),
        tf('ni3m-rat-b3', 'In direct proportion, when one amount doubles, the other doubles too.', true, 'That is what direct proportion means: both amounts scale by the same factor.'),
      ],
    },
    {
      id: 'ni-ks3-geometry',
      title: 'Geometry and measures',
      strand: 'Geometry',
      yearHint: 'Years 8–10',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Angle facts for lines, points, triangles and quadrilaterals, and how to find the area of triangles and parallelograms and the volume of cuboids.',
      objectives: [
        'Use angle facts and properties of shapes.',
        'Calculate area, perimeter and volume.',
      ],
      skills: ['Angle facts', 'Area of triangles and parallelograms', 'Volume of cuboids'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni3m-geometry-angles-area',
          title: 'Angles, area and volume',
          subtitle: 'Facts you can rely on',
          objective: 'Use angle facts to find missing angles and calculate the area and volume of common shapes.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Vertically opposite angles', meaning: 'Angles opposite each other where two straight lines cross. They are equal.' },
            { term: 'Area', meaning: 'The amount of space inside a flat shape, measured in square units.' },
            { term: 'Volume', meaning: 'The amount of space inside a solid shape, measured in cubic units.' },
          ],
          flashcards: [
            fc('What do angles on a straight line add up to?', '180°'),
            fc('What is the area of a triangle with base 10 cm and height 6 cm?', '30 cm²'),
            fc('What is the volume of a cuboid measuring 4 cm by 3 cm by 5 cm?', '60 cm³'),
          ],
          pages: [
            pg('ni3m-g1-p1', 'teach', 'Angle facts and measuring space', {
              tutorLine: 'Geometry is full of facts that always work. Learn these few, and you can find any missing angle, area or volume.',
              blocks: [
                p('An **angle** measures turn. These facts are always true:'),
                ul([
                  'Angles on a straight line add up to 180°.',
                  'Angles around a point add up to 360°.',
                  'The angles in a triangle add up to 180°.',
                  'The angles in a quadrilateral add up to 360°.',
                  'Vertically opposite angles are equal.',
                ]),
                table(['Shape', 'Area', 'Remember'], [
                  ['Rectangle', 'length × width', 'Perimeter is the distance all the way round.'],
                  ['Triangle', '½ × base × height', 'The height is perpendicular to the base.'],
                  ['Parallelogram', 'base × height', 'Use the perpendicular height, not the sloping side.'],
                ]),
                p('The **volume** of a cuboid is length × width × height. Volume is measured in cubic units, such as cm³.'),
                key('Angles: 180° on a line or in a triangle, 360° around a point. Area is in square units; volume is in cubic units.', 'Remember'),
              ],
            }),
            pg('ni3m-g1-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Two angles of a triangle are 65° and 48°. Find the third angle.', ['The angles in a triangle add to 180°.', '65 + 48 = 113.', '180 − 113 = 67.'], '67°'),
                eg('Find the area of a triangle with base 10 cm and height 6 cm.', ['Area = ½ × base × height.', '½ × 10 × 6 = ½ × 60.'], '30 cm²'),
                eg('Find the volume of a cuboid measuring 4 cm by 3 cm by 5 cm.', ['Volume = length × width × height.', '4 × 3 = 12, then 12 × 5 = 60.'], '60 cm³'),
                warn('Do not mix up area and perimeter. Area is the space inside (cm²); perimeter is the distance around the edge (cm).', 'Watch out'),
              ],
            }),
            pg('ni3m-g1-p3', 'practice', 'Your turn', {
              questions: [
                num('ni3m-geo-p1q1', 'Two angles of a triangle are 65° and 48°. What is the third angle, in degrees?', 67, '65 + 48 = 113, and 180 − 113 = 67.', { hint: 'The angles in a triangle add up to 180°.' }),
                num('ni3m-geo-p1q2', 'A triangle has base 10 cm and perpendicular height 6 cm. What is its area, in cm²?', 30, 'Area = ½ × base × height = ½ × 10 × 6 = 30.', { hint: 'Use ½ × base × height.' }),
                num('ni3m-geo-p1q3', 'A cuboid measures 4 cm by 3 cm by 5 cm. What is its volume, in cm³?', 60, 'Volume = 4 × 3 × 5 = 60.', { hint: 'Multiply length × width × height.' }),
                mcq('ni3m-geo-p1q4', 'Three angles meet at a point. Two of them are 130° and 90°. What is the third angle?', ['140°', '40°', '50°', '230°'], 0, 'Angles around a point add up to 360°. 360 − 130 − 90 = 140.'),
              ],
            }),
            pg('ni3m-g1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni3m-geo-q1', 'The area of a parallelogram is base × perpendicular height.', true, 'A parallelogram has the same area as a rectangle with the same base and perpendicular height.'),
                fill('ni3m-geo-q2', 'Angles on a straight line add up to [[1]] degrees.', [['180']], 'A straight line is a half turn, which is 180°.'),
                mcq('ni3m-geo-q3', 'Two straight lines cross. One angle is 110°. What is the angle vertically opposite to it?', ['110°', '70°', '90°', '180°'], 0, 'Vertically opposite angles are equal, so it is also 110°.'),
              ],
              blocks: [key('Subtract known angles from 180° or 360°. For a triangle, area = ½ × base × height. For a cuboid, volume = length × width × height.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Geometry and measures checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ni3m-geo-cp1', 'Two angles on a straight line are 125° and x°. What is x?', ['55', '65', '75', '45'], 0, 'Angles on a straight line add to 180°. 180 − 125 = 55.'),
          num('ni3m-geo-cp2', 'A rectangle is 8 cm long and 5 cm wide. What is its area, in cm²?', 40, 'Area of a rectangle = length × width = 8 × 5 = 40.', { hint: 'Multiply length by width.' }),
          num('ni3m-geo-cp3', 'A triangle has base 12 cm and height 7 cm. What is its area, in cm²?', 42, 'Area = ½ × 12 × 7 = 42.', { hint: '½ × base × height.' }),
          mcq('ni3m-geo-cp4', 'What is the sum of the angles in a quadrilateral?', ['360°', '180°', '270°', '540°'], 0, 'A quadrilateral can be split into two triangles, so its angles add to 2 × 180° = 360°.'),
          num('ni3m-geo-cp5', 'A cuboid is 6 cm long, 2 cm wide and 10 cm high. What is its volume, in cm³?', 120, 'Volume = 6 × 2 × 10 = 120.', { hint: 'Multiply all three dimensions.' }),
        ],
      },
      booster: [
        fill('ni3m-geo-b1', 'Angles around a point add up to [[1]] degrees.', [['360']], 'A full turn is 360°.'),
        mcq('ni3m-geo-b2', 'A triangle has angles 90° and 35°. What is the third angle?', ['55°', '65°', '45°', '145°'], 0, '180 − 90 − 35 = 55.'),
        num('ni3m-geo-b3', 'A square has sides of 9 cm. What is its area, in cm²?', 81, 'Area = 9 × 9 = 81.', { hint: 'All sides of a square are equal.' }),
      ],
    },
    {
      id: 'ni-ks3-data',
      title: 'Handling data',
      strand: 'Data',
      yearHint: 'Years 8–10',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find the mean, median, mode and range of a data set and use them to compare sets of data.',
      objectives: [
        'Collect, represent and interpret data.',
        'Use averages and range to compare data sets.',
      ],
      skills: ['Calculating averages', 'Finding the range', 'Comparing data sets'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni3m-data-averages',
          title: 'Averages and range',
          subtitle: 'Mean, median, mode and range',
          objective: 'Calculate the mean, median, mode and range of a data set and use them to compare two sets of data.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mean', meaning: 'Add all the values and divide by how many there are.' },
            { term: 'Median', meaning: 'The middle value when the data are written in order.' },
            { term: 'Mode', meaning: 'The value that appears most often.' },
            { term: 'Range', meaning: 'The highest value minus the lowest value. It measures spread, not average.' },
          ],
          flashcards: [
            fc('How do you find the mean?', 'Add all the values, then divide by the number of values.'),
            fc('Find the median of 3, 9, 4, 7, 5.', '5, after ordering them: 3, 4, 5, 7, 9.'),
            fc('What is the range of 12, 4, 19, 7, 15?', '15'),
          ],
          pages: [
            pg('ni3m-d1-p1', 'teach', 'Three averages and a range', {
              tutorLine: 'An average describes a typical value. Each average tells you something different, and the range tells you how spread out the data are.',
              blocks: [
                p('An **average** is a single value that describes a whole set of data. There are three averages you need to know.'),
                ul([
                  '**Mean** = the total of all the values ÷ the number of values.',
                  '**Median** = the middle value when the data are in order. With an even number of values, it is halfway between the two middle values.',
                  '**Mode** = the value that appears most often. There can be more than one mode, or none.',
                ]),
                p('The **range** is the highest value minus the lowest value. It is not an average. It tells you how spread out the data are: a large range means the values are very different from each other.'),
                tip('Always put the data in order before you find the median. For the mean, count carefully how many values there are.'),
                key('Mean: total ÷ count. Median: middle in order. Mode: most common. Range: highest − lowest.', 'Remember'),
              ],
            }),
            pg('ni3m-d1-p2', 'example', 'Comparing two sets', {
              blocks: [
                eg('Find the mean of 4, 8, 6, 10, 2', ['Add: 4 + 8 + 6 + 10 + 2 = 30.', 'There are 5 values.', 'Mean = 30 ÷ 5.'], '6'),
                eg('Find the median of 3, 9, 4, 7, 5', ['Put in order: 3, 4, 5, 7, 9.', 'There are 5 values, so the middle one is the third.'], '5'),
                eg('Class A has a mean score of 12 and a range of 3. Class B has a mean score of 12 and a range of 9.', ['Both classes have the same typical score.', 'Class A has the smaller range, so its scores are more consistent.'], 'Class A is more consistent.'),
                tip('When you compare two sets of data, compare an average and the range. Say what each one tells you.'),
              ],
            }),
            pg('ni3m-d1-p3', 'practice', 'Your turn', {
              questions: [
                num('ni3m-dat-p1q1', 'Find the mean of 4, 8, 6, 10 and 2.', 6, '4 + 8 + 6 + 10 + 2 = 30. 30 ÷ 5 = 6.', { hint: 'Add the values, then divide by 5.' }),
                mcq('ni3m-dat-p1q2', 'Find the median of 3, 9, 4, 7 and 5.', ['5', '4', '7', '9'], 0, 'In order: 3, 4, 5, 7, 9. The middle value is 5.'),
                fill('ni3m-dat-p1q3', 'What is the mode of 2, 5, 3, 5, 1?', '[[1]]', [['5']], '5 appears twice and every other value appears once.'),
                num('ni3m-dat-p1q4', 'What is the range of 12, 4, 19, 7 and 15?', 15, 'Highest − lowest = 19 − 4 = 15.', { hint: 'Subtract the lowest value from the highest.' }),
              ],
            }),
            pg('ni3m-d1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni3m-dat-q1', 'The mode is always the middle value.', false, 'The median is the middle value. The mode is the most common value.'),
                mcq('ni3m-dat-q2', 'A shoe shop wants to restock the size it sells most often. Which average should it use?', ['Mode', 'Mean', 'Median', 'Range'], 0, 'The shop wants the most common size, which is the mode.'),
              ],
              blocks: [key('Mean = total ÷ count. Median = middle in order. Mode = most common. Range = spread.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Handling data checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          num('ni3m-dat-cp1', 'Find the mean of 5, 9, 4, 10 and 2.', 6, '5 + 9 + 4 + 10 + 2 = 30. 30 ÷ 5 = 6.', { hint: 'Add them, then divide by 5.' }),
          mcq('ni3m-dat-cp2', 'Find the median of 8, 3, 6, 10 and 5.', ['6', '8', '5', '6.5'], 0, 'In order: 3, 5, 6, 8, 10. The middle value is 6.'),
          fill('ni3m-dat-cp3', 'What is the mode of 4, 7, 4, 2, 9, 4?', '[[1]]', [['4']], '4 appears three times, more than any other value.'),
          mcq('ni3m-dat-cp4', 'What is the range of 14, 6, 21, 9 and 17?', ['15', '21', '12', '7'], 0, 'Highest − lowest = 21 − 6 = 15.'),
          tf('ni3m-dat-cp5', 'Two data sets with the same mean must have the same range.', false, 'They can have quite different spreads. The range shows how spread out the data are.'),
        ],
      },
      booster: [
        fill('ni3m-dat-b1', 'The median of 2, 7, 3, 9 and 4 is [[1]].', [['4']], 'In order: 2, 3, 4, 7, 9. The middle value is 4.'),
        num('ni3m-dat-b2', 'Find the mean of 6, 8 and 10.', 8, '6 + 8 + 10 = 24. 24 ÷ 3 = 8.', { hint: 'Total ÷ 3.' }),
        mcq('ni3m-dat-b3', 'How do you calculate the range?', ['Highest value minus lowest value', 'Add all the values and divide by the count', 'Pick the middle value', 'Pick the most common value'], 0, 'Range = highest − lowest.'),
      ],
    },
    {
      id: 'ni-ks3-probability',
      title: 'Probability',
      strand: 'Data',
      yearHint: 'Years 8–10',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the probability scale from 0 to 1, list outcomes and calculate simple probabilities.',
      objectives: [
        'Use the language of probability and the probability scale.',
        'Calculate simple probabilities.',
      ],
      skills: ['Probability scale', 'Listing outcomes', 'Calculating probabilities as fractions'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni3m-probability-scale',
          title: 'The probability scale',
          subtitle: 'How likely is it?',
          objective: 'Describe likelihood on the probability scale and calculate simple probabilities as fractions, decimals or percentages.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Probability', meaning: 'A number that measures how likely an event is, from 0 to 1.' },
            { term: 'Outcome', meaning: 'One possible result of an experiment, such as rolling a 3.' },
            { term: 'Equally likely', meaning: 'When every outcome has the same chance, such as each face of a fair die.' },
          ],
          flashcards: [
            fc('What is the probability of an impossible event?', '0'),
            fc('What is the probability of rolling a 4 on a fair six-sided die?', '1/6'),
            fc('The probability that it rains is 0.3. What is the probability that it does not rain?', '0.7'),
          ],
          pages: [
            pg('ni3m-p1-p1', 'teach', 'The probability scale', {
              tutorLine: 'Probability puts chance on a scale from 0 to 1. Let’s see how to read it and how to calculate it.',
              blocks: [
                p('**Probability** measures how likely an event is. It is always a number from 0 to 1.'),
                ul([
                  '0 means the event is impossible, such as rolling a 7 on a fair six-sided die.',
                  '0.5 (or ½) means the event is as likely as not, such as getting heads when you flip a fair coin.',
                  '1 means the event is certain, such as rolling a number less than 7 on a fair six-sided die.',
                ]),
                p('We can write probability as a fraction, a decimal or a percentage. For equally likely outcomes: **probability = number of favourable outcomes ÷ total number of outcomes**.'),
                eg('A bag has 3 red, 5 blue and 2 green counters. What is P(red)?', ['There are 3 + 5 + 2 = 10 counters in total.', '3 of them are red.', 'P(red) = 3/10.'], '3/10'),
                p('The probability that an event happens plus the probability that it does not happen always equals 1. So if P(rain) = 0.3, then P(no rain) = 1 − 0.3 = 0.7.'),
                key('Probability = favourable outcomes ÷ total outcomes. It is between 0 and 1, and an event and its complement add up to 1.', 'Remember'),
              ],
            }),
            pg('ni3m-p1-p2', 'example', 'Worked examples', {
              blocks: [
                eg('A fair die is rolled. What is the probability of rolling an even number?', ['Even outcomes: 2, 4 and 6. That is 3 favourable outcomes.', 'Total outcomes: 6.', 'P(even) = 3/6 = 1/2.'], '1/2'),
                eg('A bag has 4 red and 6 yellow sweets. What is the probability of NOT picking red?', ['P(red) = 4/10.', 'P(not red) = 1 − 4/10 = 6/10 = 3/5.'], '3/5'),
                tip('Always simplify your fraction, and check that your answer is between 0 and 1.'),
              ],
            }),
            pg('ni3m-p1-p3', 'practice', 'Your turn', {
              questions: [
                fill('ni3m-pro-p1q1', 'A fair six-sided die is rolled once. What is the probability of rolling a 4? Give your answer as a fraction.', '[[1]]', [['1/6', '1 over 6']], 'There is 1 favourable outcome (a 4) out of 6 equally likely outcomes.'),
                mcq('ni3m-pro-p1q2', 'A bag has 3 red, 5 blue and 2 green counters. What is the probability of picking a blue counter?', ['1/2', '1/5', '5/2', '3/10'], 0, 'There are 10 counters and 5 are blue. 5/10 simplifies to 1/2.'),
                mcq('ni3m-pro-p1q3', 'Which of these events has a probability of 0?', ['Rolling a 7 on a fair six-sided die', 'Rolling an even number on a fair die', 'Getting heads on a fair coin', 'Picking a red counter from a bag of red counters'], 0, 'A fair six-sided die only has the numbers 1 to 6, so rolling a 7 is impossible.'),
                order('ni3m-pro-p1q4', 'Put these probabilities in order from least likely to most likely.', ['1/2', '0', '1', '1/4'], [1, 3, 0, 2], 'From least to most likely: 0, 1/4, 1/2, 1.'),
              ],
            }),
            pg('ni3m-p1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni3m-pro-q1', 'A probability can be greater than 1.', false, 'Probability is always between 0 and 1.'),
                fill('ni3m-pro-q2', 'The probability that it rains tomorrow is 0.3. What is the probability that it does not rain?', '[[1]]', [['0.7', '7/10', '70%']], 'An event and its complement add up to 1: 1 − 0.3 = 0.7.'),
              ],
              blocks: [key('Probability = favourable outcomes ÷ total outcomes. Probabilities lie between 0 and 1.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Probability checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('ni3m-pro-cp1', 'Which probability describes an event that is certain to happen?', ['1', '0', '1/2', '0.1'], 0, 'A probability of 1 means the event is certain.'),
          fill('ni3m-pro-cp2', 'A fair die is rolled. What is the probability of rolling a number greater than 4? Give your answer as a fraction.', '[[1]]', [['2/6', '1/3', '2 over 6']], 'The favourable outcomes are 5 and 6, so 2 out of 6. This simplifies to 1/3.'),
          mcq('ni3m-pro-cp3', 'A bag holds 3 red, 5 blue and 2 green counters. What is the probability of picking a red counter?', ['3/10', '1/2', '3/7', '2/10'], 0, 'There are 10 counters in total and 3 are red, so P(red) = 3/10.'),
          mcq('ni3m-pro-cp4', 'A fair coin is flipped once. What is the probability of getting tails?', ['1/2', '1/4', '1', '0'], 0, 'There are 2 equally likely outcomes and 1 is tails, so P(tails) = 1/2.'),
          tf('ni3m-pro-cp5', 'If the probability that a team wins is 0.4, the probability that it does not win is 0.6.', true, 'An event and its complement add up to 1, and 1 − 0.4 = 0.6.'),
        ],
      },
      booster: [
        fill('ni3m-pro-b1', 'The probability of an impossible event is [[1]].', [['0', 'zero']], 'An impossible event has probability 0.'),
        mcq('ni3m-pro-b2', 'A fair die is rolled. What is the probability of getting an odd number?', ['1/2', '1/3', '1/6', '2/3'], 0, 'Odd outcomes are 1, 3 and 5: 3 out of 6, which is 1/2.'),
        fill('ni3m-pro-b3', 'The probability that it snows is 0.2. What is the probability that it does not snow?', '[[1]]', [['0.8', '4/5', '80%']], '1 − 0.2 = 0.8.'),
      ],
    },
  ],
});

export const niKs1Maths: Course = course({
  id: 'ni-ks1-maths', nation: 'ni', stageId: 'ni-ks1', subjectId: 'maths',
  title: 'Mathematics and Numeracy — Key Stage 1', subtitle: 'Northern Ireland Curriculum · P3–P4', group: 'Mathematics and Numeracy',
  description: 'Early number and shape for Key Stage 1, mapped to the Northern Ireland Curriculum.', tutorId: 'felix', yearHint: 'P3–P4', sources: [NI_CURRICULUM],
  topics: [
    mt('ni-ks1-number', 'Number and counting', 'Number', ['Count, read, write and order numbers.', 'Understand place value in two-digit numbers.'], { yearHint: 'P3–P4', kind: 'statutory' }),
    mt('ni-ks1-add-sub', 'Addition and subtraction', 'Number', ['Add and subtract within 100.', 'Solve simple word problems.'], { yearHint: 'P3–P4', kind: 'statutory' }),
    mt('ni-ks1-shape', 'Shape, measures and data', 'Shape and measures', ['Recognise 2D and 3D shapes.', 'Measure and compare length, weight and capacity.'], { yearHint: 'P3–P4', kind: 'statutory' }),
  ],
});

export const niKs2Maths: Course = course({
  id: 'ni-ks2-maths', nation: 'ni', stageId: 'ni-ks2', subjectId: 'maths',
  title: 'Mathematics and Numeracy — Key Stage 2', subtitle: 'Northern Ireland Curriculum · P5–P7', group: 'Mathematics and Numeracy',
  description: 'Upper primary mathematics for Key Stage 2, mapped to the Northern Ireland Curriculum.', tutorId: 'felix', yearHint: 'P5–P7', sources: [NI_CURRICULUM],
  topics: [
    mt('ni-ks2-number', 'Number and place value', 'Number', ['Read, write and order numbers to 10,000 and beyond.', 'Round numbers and use negative numbers.'], { yearHint: 'P5–P7', kind: 'statutory' }),
    mt('ni-ks2-fractions', 'Fractions, decimals and percentages', 'Number', ['Understand fractions as parts of a whole.', 'Find equivalent fractions and simple percentages.'], { yearHint: 'P5–P7', kind: 'statutory' }),
    mt('ni-ks2-four-ops', 'The four operations', 'Number', ['Use mental and written methods for all four operations.', 'Solve multi-step problems.'], { yearHint: 'P5–P7', kind: 'statutory' }),
    mt('ni-ks2-geometry', 'Shape, space and measures', 'Shape and measures', ['Classify shapes and use angle facts.', 'Use metric units of measure.'], { yearHint: 'P5–P7', kind: 'statutory' }),
    mt('ni-ks2-data', 'Handling data', 'Data', ['Collect and present data using tables and graphs.', 'Interpret data to answer questions.'], { yearHint: 'P5–P7', kind: 'statutory' }),
  ],
});

export const niKs4Maths: Course = course({
  id: 'ni-ks4-maths', nation: 'ni', stageId: 'ni-ks4', subjectId: 'maths', qualification: 'gcse',
  title: 'GCSE Mathematics (CCEA)', subtitle: 'Key Stage 4 · Years 11–12 · CCEA 2210',
  description: 'Curriculum mapping for CCEA GCSE Mathematics. Lessons are in development. A Level pupils in Northern Ireland can also take other boards; ask your teacher which specification you study.',
  tutorId: 'felix', yearHint: 'Years 11–12', specs: ['ccea-gcse-maths'], sources: ['https://ccea.org.uk/mathematics'],
  topics: [
    mt('ni-gcse-number', 'Number and algebra', 'Number, algebra and graphs', ['Use number operations, indices and standard form.', 'Solve equations and inequalities and work with graphs.'], { yearHint: 'Years 11–12' }),
    mt('ni-gcse-geometry', 'Geometry, measures and trigonometry', 'Geometry and measures', ['Use angle facts, circle theorems and trigonometry.', 'Calculate areas, surface areas and volumes.'], { yearHint: 'Years 11–12' }),
    mt('ni-gcse-handling', 'Handling data and probability', 'Handling data', ['Interpret and compare statistical data.', 'Calculate probabilities of combined events.'], { yearHint: 'Years 11–12' }),
  ],
});

export const niPost16Maths: Course = course({
  id: 'ni-post16-maths', nation: 'ni', stageId: 'ni-post16', subjectId: 'maths', qualification: 'a-level',
  title: 'A-Level Mathematics', subtitle: 'Post-16 · Years 13–14',
  description: 'Curriculum mapping for A-Level Mathematics in Northern Ireland. Lessons are in development. CCEA and other boards are available locally.',
  tutorId: 'felix', yearHint: 'Years 13–14', specs: ['aqa-a-level-maths', 'edexcel-a-level-maths'], sources: ['https://ccea.org.uk/post-16/gce/subjects/gce-mathematics-2018'],
  topics: [
    mt('nia-level-pure', 'Pure mathematics', 'Pure', ['Use algebra, functions, coordinate geometry and sequences.', 'Apply differentiation and integration.'], { yearHint: 'Years 13–14' }),
    mt('nia-level-stats', 'Statistics', 'Statistics', ['Use statistical sampling, data analysis and probability distributions.'], { yearHint: 'Years 13–14' }),
    mt('nia-level-mechanics', 'Mechanics', 'Mechanics', ['Use kinematics, forces and Newton’s laws.'], { yearHint: 'Years 13–14' }),
  ],
});
