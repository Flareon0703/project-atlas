import { course, eg, fc, fill, key, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip, ul, visual, warn, written } from './builders';
import type { Course, Topic } from './types';

const SPECS = ['aqa-gcse-maths', 'edexcel-gcse-maths', 'ocr-gcse-maths', 'eduqas-gcse-maths', 'edexcel-igcse-maths', 'cambridge-igcse-maths'];
const SPEC_REFS = (aqa: string, edexcel: string, ocr: string, eduqas: string, igcse: string, cambridge: string) => ({
  'aqa-gcse-maths': aqa,
  'edexcel-gcse-maths': edexcel,
  'ocr-gcse-maths': ocr,
  'eduqas-gcse-maths': eduqas,
  'edexcel-igcse-maths': igcse,
  'cambridge-igcse-maths': cambridge,
});

const indicesSurds: Topic = {
  id: 'indices-and-surds',
  title: 'Indices and surds',
  strand: 'Number',
  yearHint: 'Higher tier · also builds on KS3 indices',
  kind: 'qualification',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Two lessons on the laws of indices, zero and negative indices, and working with surds.',
  objectives: [
    'Apply the laws of indices to simplify and evaluate expressions.',
    'Use zero and negative indices.',
    'Simplify surd expressions and combine like surds.',
  ],
  skills: ['Index laws', 'Exact values', 'Reasoning with irrational numbers'],
  specRefs: SPEC_REFS('Number — calculations and structure (indices, roots and surds)', 'Number — indices, roots and surds', 'Number operations and integers; powers and roots (indices and surds)', 'Number — powers, roots and surds', 'Number — indices and surds', 'Number — powers and roots; surds (Extended)'),
  lessons: [
    {
      id: 'gcse-index-laws',
      title: 'Index laws',
      subtitle: 'Working with powers',
      objective: 'Apply the laws of indices, including zero and negative indices.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Index (power)', meaning: 'The small number that shows how many times a base is multiplied by itself.' },
        { term: 'Base', meaning: 'The number or letter being raised to a power.' },
        { term: 'Reciprocal', meaning: '1 divided by a number. The reciprocal of 4 is 1/4.' },
      ],
      flashcards: [fc('What is a^m × a^n?', 'a^(m + n). Add the indices.'), fc('What is a^0?', '1 (for any non-zero a).'), fc('What is a^-n?', '1/a^n')],
      pages: [
        pg('g1-p1', 'teach', 'Three laws to start', {
          tutorLine: 'Indices are a shortcut for repeated multiplication. Once you know the laws, powers become quick to handle.',
          blocks: [
            p('An **index** (or power) tells you how many times a base is multiplied by itself. For example, 2⁴ = 2 × 2 × 2 × 2 = 16. The base is 2 and the index is 4.'),
            table(['Law', 'Example', 'Why it works'], [['a^m × a^n = a^(m + n)', '2^3 × 2^4 = 2^7', 'Multiply: add the indices'], ['a^m ÷ a^n = a^(m - n)', '5^6 ÷ 5^2 = 5^4', 'Divide: subtract the indices'], ['(a^m)^n = a^(m × n)', '(x^2)^3 = x^6', 'A power of a power: multiply the indices']]),
            key('When you multiply powers of the same base, add the indices. When you divide, subtract them. For a power of a power, multiply them.', 'Index laws'),
          ],
        }),
        pg('g1-p2', 'teach', 'Zero and negative indices', {
          tutorLine: 'Now two special cases. They look strange at first, but the pattern makes them make sense.',
          blocks: [
            eg('Why a^0 = 1', ['Look at 2^3, 2^2, 2^1: each time we divide by 2.', '2^3 = 8, 2^2 = 4, 2^1 = 2.', 'Divide by 2 again to get 2^0 = 1.'], 'For any non-zero a, a^0 = 1.'),
            eg('Why a^-n = 1/a^n', ['Continue the pattern: 2^-1 = 2^0 ÷ 2 = 1/2.', '2^-2 = 1/2 ÷ 2 = 1/4.', 'So 2^-2 = 1/2^2 = 1/4.'], 'a^-n = 1/a^n (the reciprocal of a^n).'),
            key('A zero index gives 1. A negative index means “1 over the positive power”.', 'Remember'),
            tip('A common mistake is to think 2^-3 = -8. It is not: 2^-3 = 1/2^3 = 1/8.'),
          ],
        }),
        pg('g1-p3', 'practice', 'Your turn', {
          questions: [
            mcq('g1-p1q', 'Simplify 5^6 ÷ 5^2.', ['5^4', '5^3', '5^8', '5^12'], 0, 'Dividing powers of the same base: subtract the indices. 6 - 2 = 4, so 5^4.'),
            fill('g1-p2q', 'Simplify 7^5 ÷ 7^2.', '7^5 ÷ 7^2 = 7^[[1]]', [['3']], 'Subtract the indices: 5 - 2 = 3, so 7^3.'),
            mcq('g1-p3q', 'Which is equal to 2^-3?', ['1/8', '-8', '1/6', '-6'], 0, 'A negative index means reciprocal: 2^-3 = 1/2^3 = 1/8.'),
            fill('g1-p4q', 'Work out 9^0.', '9^0 = [[1]]', [['1']], 'Any non-zero number to the power 0 is 1.'),
          ],
        }),
        pg('g1-p4', 'quiz', 'Check and recap', {
          questions: [
            mcq('g1-q1', 'Simplify (x^2)^3.', ['x^6', 'x^5', 'x^8', '2x^3'], 0, 'A power of a power: multiply the indices. 2 × 3 = 6, so x^6.'),
            num('g1-q2', 'Work out 2^-2 as a decimal.', 0.25, '2^-2 = 1/2^2 = 1/4 = 0.25.', { hint: 'Write it as 1/4 first.' }),
          ],
          blocks: [key('Add indices when multiplying, subtract when dividing, multiply for a power of a power. a^0 = 1 and a^-n = 1/a^n.', 'Remember')],
        }),
      ],
    },
    {
      id: 'gcse-surds',
      title: 'Surds',
      subtitle: 'Square roots that stay exact',
      objective: 'Simplify surds and combine surds to give answers in exact form.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Surd', meaning: 'A square root that cannot be simplified to a whole number, such as √2 or √5.' },
        { term: 'Irrational number', meaning: 'A number whose decimal never ends and never repeats.' },
        { term: 'Exact form', meaning: 'A value left as a surd, for example 3√2, rather than a rounded decimal.' },
      ],
      flashcards: [fc('Simplify √12.', '2√3 (because √12 = √4 × √3)'), fc('What is √5 × √5?', '5'), fc('Simplify 3√2 + 2√2.', '5√2')],
      pages: [
        pg('g2-p1', 'teach', 'What is a surd?', {
          tutorLine: 'Some square roots never become whole numbers. We call them surds, and we can work with them exactly.',
          blocks: [
            p('√9 = 3 and √25 = 5 are exact whole numbers. But √2, √3 and √5 are **irrational**: their decimals go on forever without repeating. We call a square root like this a **surd**.'),
            p('Surds follow useful rules:'),
            ul(['√a × √b = √(ab). For example, √2 × √3 = √6.', '√a ÷ √b = √(a ÷ b).', '√(a² × b) = a√b when a is a positive whole number.']),
            eg('Simplify √12', ['Find the largest square factor of 12: 12 = 4 × 3.', '√12 = √4 × √3.', '√4 = 2, so √12 = 2√3.'], '√12 = 2√3'),
            key('Look for a square number that divides the number inside the root. Take its square root outside the root.', 'Simplifying surds'),
          ],
        }),
        pg('g2-p2', 'example', 'Adding and multiplying surds', {
          blocks: [
            eg('Simplify √50', ['50 = 25 × 2, and 25 is a square number.', '√50 = √25 × √2 = 5√2.'], '√50 = 5√2'),
            eg('Simplify 2√5 + 3√5', ['Both terms have √5, so they are like surds.', '2 lots of √5 plus 3 lots of √5 is 5 lots of √5.'], '2√5 + 3√5 = 5√5'),
            eg('Expand √2(3 + √2)', ['Multiply each term inside the bracket by √2.', '√2 × 3 = 3√2 and √2 × √2 = 2.', 'Answer: 3√2 + 2.'], '3√2 + 2'),
            warn('You cannot add unlike surds into one root: √2 + √3 is not √5. Only add surds with the same root.', 'Watch out'),
          ],
        }),
        pg('g2-p3', 'practice', 'Your turn', {
          questions: [
            mcq('g2-p1q', 'Simplify √18.', ['3√2', '2√3', '9√2', '6√3'], 0, '18 = 9 × 2, so √18 = √9 × √2 = 3√2.'),
            fill('g2-p2q', 'Work out √7 × √7.', '√7 × √7 = [[1]]', [['7']], '√7 × √7 = √49 = 7. The square root and the square cancel.'),
            mcq('g2-p3q', 'Simplify 2√5 + 3√5.', ['5√5', '6√5', '5√10', '6√10'], 0, 'They are like surds: 2 + 3 = 5, so 5√5.'),
          ],
        }),
        pg('g2-p4', 'quiz', 'Check and recap', {
          questions: [
            mcq('g2-q1', 'Which of these numbers is irrational?', ['√3', '√16', '√25', '√0.25'], 0, '√16 = 4, √25 = 5 and √0.25 = 0.5 are exact. √3 has a decimal that never ends or repeats, so it is irrational.'),
            mcq('g2-q2', 'Simplify √48.', ['4√3', '3√4', '16√3', '2√12'], 0, '48 = 16 × 3, so √48 = √16 × √3 = 4√3.'),
            fill('g2-q3', 'Work out √3 × √12.', '√3 × √12 = [[1]]', [['6']], '√3 × √12 = √36 = 6.'),
          ],
          blocks: [key('Simplify a surd by finding a square factor. Add or subtract only like surds. √a × √a = a.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Indices and surds checkpoint',
    passMark: 0.7,
    minutes: 12,
    questions: [
      mcq('gcp1-1', 'Simplify 3^4 × 3^2.', ['3^6', '3^8', '9^6', '3^2'], 0, 'Same base, multiplying: add the indices. 4 + 2 = 6, so 3^6.'),
      fill('gcp1-2', 'Simplify x^9 ÷ x^4.', 'x^9 ÷ x^4 = x^[[1]]', [['5']], 'Subtract the indices: 9 - 4 = 5.'),
      mcq('gcp1-3', 'Simplify (2x^3)^2.', ['4x^6', '2x^6', '4x^5', '2x^5'], 0, 'Square both parts: 2² = 4 and (x^3)² = x^6, giving 4x^6.'),
      fill('gcp1-4', 'Work out 12^0.', '12^0 = [[1]]', [['1']], 'Any non-zero number to the power 0 is 1.'),
      mcq('gcp1-5', 'Which is equal to 5^-2?', ['1/25', '-25', '1/10', '-10'], 0, '5^-2 = 1/5² = 1/25.'),
      mcq('gcp1-6', 'Simplify √75.', ['5√3', '3√5', '25√3', '15√3'], 0, '75 = 25 × 3, so √75 = √25 × √3 = 5√3.'),
      mcq('gcp1-7', 'Simplify 4√3 - √3.', ['3√3', '3', '4√3', '4'], 0, '4 lots of √3 minus 1 lot of √3 is 3√3.'),
      fill('gcp1-8', 'Work out √2 × √8.', '√2 × √8 = [[1]]', [['4']], '√2 × √8 = √16 = 4.'),
      written('gcp1-9', 'Explain why 2^-3 is equal to 1/8 and not -8.', 2, [
        { text: 'A negative index means the reciprocal of the positive power.', accepted: ['reciprocal', 'one over', '1 over', '1/8', 'divide by'] },
        { text: '2^-3 = 1/2^3 = 1/8.', accepted: ['1/8', '1 over 8', '2^3', '8'] },
      ], 'A negative index means “1 over” the positive power: 2^-3 = 1/2^3 = 1/8. A negative sign in the index does not make the answer negative.', 'Link the negative index to reciprocals.'),
    ],
  },
  booster: [
    mcq('gb1-1', 'Simplify 2^3 × 2^2.', ['2^5', '2^6', '4^5', '2^1'], 0, 'Add the indices: 3 + 2 = 5, so 2^5.'),
    fill('gb1-2', 'Work out 4^0.', '4^0 = [[1]]', [['1']], 'Any non-zero number to the power 0 is 1.'),
    mcq('gb1-3', 'Simplify √20.', ['2√5', '5√2', '4√5', '10√2'], 0, '20 = 4 × 5, so √20 = √4 × √5 = 2√5.'),
    fill('gb1-4', 'Simplify √3 + √3 + √3.', '√3 + √3 + √3 = [[1]]', [['3√3']], '3 lots of √3 is 3√3.'),
  ],
};

const quadratics: Topic = {
  id: 'quadratic-equations',
  title: 'Quadratic equations',
  strand: 'Algebra',
  yearHint: 'Higher tier',
  kind: 'qualification',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Learn to factorise quadratic expressions and use the factors to solve quadratic equations exactly.',
  objectives: [
    'Factorise quadratic expressions of the form x² + bx + c.',
    'Recognise and factorise a difference of two squares.',
    'Solve quadratic equations by factorising, including rearranging to equal zero.',
  ],
  skills: ['Factorising', 'Solving equations', 'Checking solutions'],
  specRefs: SPEC_REFS('Algebra — equations and factorising quadratics', 'Algebra — equations, inequalities and quadratics', 'Algebra — equations and sequences (quadratic equations)', 'Algebra — equations and inequalities (quadratics)', 'Algebra — equations, formulae and identities (quadratics)', 'Algebra — equations, formulae and identities (quadratics)'),
  lessons: [
    {
      id: 'gcse-factorising-quadratics',
      title: 'Factorising quadratics',
      subtitle: 'Two brackets, one expression',
      objective: 'Factorise quadratic expressions of the form x² + bx + c, including a difference of two squares.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Quadratic expression', meaning: 'An expression with an x² term as its highest power, such as x² + 5x + 6.' },
        { term: 'Factorise', meaning: 'Write an expression as a product of factors, such as (x + 2)(x + 3).' },
        { term: 'Difference of two squares', meaning: 'An expression like x² - 9, which factorises as (x + 3)(x - 3).' },
      ],
      flashcards: [fc('Factorise x² + 7x + 10.', '(x + 5)(x + 2)'), fc('Factorise x² - 16.', '(x + 4)(x - 4)'), fc('What two numbers do you look for when factorising x² + bx + c?', 'Numbers that multiply to c and add to b.')],
      pages: [
        pg('g3-p1', 'teach', 'From brackets to quadratics', {
          tutorLine: 'Factorising is the opposite of expanding. Let’s start by expanding a pair of brackets to see the pattern.',
          blocks: [
            p('A **quadratic expression** has an x² term. When we multiply two brackets like (x + 2)(x + 3), every term in the first bracket multiplies every term in the second.'),
            eg('Expand (x + 2)(x + 3)', ['x × x = x²', 'x × 3 = 3x and 2 × x = 2x', '2 × 3 = 6', 'Collect like terms: x² + 5x + 6.'], '(x + 2)(x + 3) = x² + 5x + 6'),
            key('To factorise x² + bx + c, look for two numbers that **multiply to c** and **add to b**. Then write (x + first)(x + second).', 'The key idea'),
            eg('Factorise x² + 7x + 10', ['Two numbers multiply to 10 and add to 7.', '5 × 2 = 10 and 5 + 2 = 7.', 'Write the brackets: (x + 5)(x + 2).'], '(x + 5)(x + 2)'),
          ],
        }),
        pg('g3-p2', 'example', 'Negative numbers and squares', {
          blocks: [
            eg('Factorise x² - 5x + 6', ['Multiply to +6, add to -5.', 'The numbers are -2 and -3: (-2)(-3) = 6 and -2 + -3 = -5.', 'Write (x - 2)(x - 3).'], '(x - 2)(x - 3)'),
            eg('Factorise x² + x - 12', ['Multiply to -12, add to +1.', 'The numbers are +4 and -3: 4 × -3 = -12 and 4 + -3 = 1.', 'Write (x + 4)(x - 3).'], '(x + 4)(x - 3)'),
            p('There is a special pattern called the **difference of two squares**: x² - a² = (x + a)(x - a).'),
            eg('Factorise x² - 16', ['16 = 4², so this is x² - 4².', 'Use the pattern: (x + 4)(x - 4).'], '(x + 4)(x - 4)'),
            tip('Always expand your brackets mentally to check: (x - 2)(x - 3) gives x² - 3x - 2x + 6 = x² - 5x + 6.'),
          ],
        }),
        pg('g3-p3', 'practice', 'Your turn', {
          questions: [
            fill('g3-p1q', 'Factorise x² + 7x + 12.', 'x² + 7x + 12 = (x + 3)(x + [[1]])', [['4']], 'The numbers must multiply to 12 and add to 7: 3 and 4. So (x + 3)(x + 4).'),
            mcq('g3-p2q', 'Factorise x² - 5x + 6.', ['(x - 2)(x - 3)', '(x + 2)(x + 3)', '(x - 6)(x + 1)', '(x + 6)(x - 1)'], 0, '-2 × -3 = 6 and -2 + -3 = -5, so (x - 2)(x - 3).'),
            mcq('g3-p3q', 'Factorise x² - 16.', ['(x + 4)(x - 4)', '(x - 4)(x - 4)', '(x + 8)(x - 2)', 'It cannot be factorised'], 0, 'This is a difference of two squares: x² - 4² = (x + 4)(x - 4).'),
          ],
        }),
        pg('g3-p4', 'quiz', 'Check and recap', {
          questions: [
            fill('g3-q1', 'Factorise x² + 8x + 15.', 'x² + 8x + 15 = (x + 5)(x + [[1]])', [['3']], '5 × 3 = 15 and 5 + 3 = 8, so (x + 5)(x + 3).'),
            mcq('g3-q2', 'Factorise x² + x - 12.', ['(x + 4)(x - 3)', '(x - 4)(x + 3)', '(x + 6)(x - 2)', '(x - 6)(x + 2)'], 0, '4 × -3 = -12 and 4 + -3 = 1, so (x + 4)(x - 3).'),
          ],
          blocks: [key('For x² + bx + c, find two numbers that multiply to c and add to b. For x² - a², use (x + a)(x - a).', 'Remember')],
        }),
      ],
    },
    {
      id: 'gcse-solving-quadratics',
      title: 'Solving quadratic equations',
      subtitle: 'Using the zero product rule',
      objective: 'Solve quadratic equations by factorising and using the fact that if a product is zero, one factor must be zero.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Quadratic equation', meaning: 'An equation with an x² term, such as x² + 5x + 6 = 0.' },
        { term: 'Root', meaning: 'A solution of an equation; a value that makes it true.' },
        { term: 'Zero product rule', meaning: 'If two things multiply to zero, at least one of them must be zero.' },
      ],
      flashcards: [fc('Solve (x + 2)(x + 3) = 0.', 'x = -2 or x = -3'), fc('Solve x² - 4x = 0.', 'x = 0 or x = 4'), fc('What is the zero product rule?', 'If A × B = 0 then A = 0 or B = 0.')],
      pages: [
        pg('g4-p1', 'teach', 'If a product is zero', {
          tutorLine: 'Factorising is a superpower for solving equations. Here is the rule that makes it work.',
          blocks: [
            p('If two numbers multiply to give zero, then at least one of them must be zero. In symbols: if A × B = 0, then A = 0 or B = 0.'),
            p('If we can write a quadratic as a product of brackets equal to zero, we can split it into two simple equations.'),
            eg('Solve x² + 5x + 6 = 0', ['Factorise: (x + 2)(x + 3) = 0.', 'So x + 2 = 0 or x + 3 = 0.', 'Solve each: x = -2 or x = -3.'], 'x = -2 or x = -3'),
            key('Factorise, set each bracket equal to zero, then solve each small equation. A quadratic usually has two solutions.', 'Method'),
            tip('Check by substituting back: (-2)² + 5(-2) + 6 = 4 - 10 + 6 = 0 ✓'),
          ],
        }),
        pg('g4-p2', 'example', 'Rearranging first', {
          blocks: [
            eg('Solve x² = 4x', ['Move everything to one side: x² - 4x = 0.', 'Factorise: x(x - 4) = 0.', 'So x = 0 or x - 4 = 0.', 'Solutions: x = 0 or x = 4.'], 'x = 0 or x = 4'),
            warn('Do not divide both sides of x² = 4x by x. You would lose the solution x = 0. Always factorise instead.', 'Watch out'),
            eg('Solve x² - 9 = 0', ['Difference of two squares: (x + 3)(x - 3) = 0.', 'x + 3 = 0 or x - 3 = 0.', 'x = -3 or x = 3.'], 'x = -3 or x = 3'),
          ],
        }),
        pg('g4-p3', 'practice', 'Your turn', {
          questions: [
            num('g4-p1q', 'One solution of (x - 1)(x + 5) = 0 is negative. What is the positive solution?', 1, 'x - 1 = 0 gives x = 1; x + 5 = 0 gives x = -5. The positive solution is 1.', { hint: 'Set each bracket to zero.' }),
            fill('g4-p2q', 'Solve x² - 9 = 0.', 'x = 3 or x = [[1]]', [['-3']], '(x + 3)(x - 3) = 0, so x = -3 or x = 3.'),
            mcq('g4-p3q', 'Solve x² + 2x - 8 = 0.', ['x = 2 or x = -4', 'x = -2 or x = 4', 'x = 2 or x = 4', 'x = -2 or x = -4'], 0, '(x + 4)(x - 2) = 0, so x = -4 or x = 2.'),
          ],
        }),
        pg('g4-p4', 'quiz', 'Check and recap', {
          questions: [
            mcq('g4-q1', 'Solve x² - 5x = 0.', ['x = 0 or x = 5', 'x = 5 only', 'x = -5 or x = 0', 'x = 0 only'], 0, 'Factorise: x(x - 5) = 0, so x = 0 or x = 5. Do not divide by x.'),
            num('g4-q2', 'Solve (x + 7)(x - 2) = 0. Give the negative solution.', -7, 'x + 7 = 0 gives x = -7; x - 2 = 0 gives x = 2. The negative solution is -7.', { hint: 'Set x + 7 equal to zero.' }),
          ],
          blocks: [key('Make the equation equal zero, factorise, then set each factor equal to zero and solve.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Quadratic equations checkpoint',
    passMark: 0.7,
    minutes: 12,
    questions: [
      mcq('gcp2-1', 'Expand (x + 3)(x + 4).', ['x² + 7x + 12', 'x² + 12x + 7', 'x² + 7x + 7', 'x² + 12'], 0, 'x² + 4x + 3x + 12 = x² + 7x + 12.'),
      fill('gcp2-2', 'Factorise x² + 9x + 20.', '(x + 4)(x + [[1]])', [['5']], '4 × 5 = 20 and 4 + 5 = 9, so (x + 4)(x + 5).'),
      mcq('gcp2-3', 'Factorise x² - 7x + 10.', ['(x - 2)(x - 5)', '(x + 2)(x + 5)', '(x - 10)(x + 1)', '(x + 10)(x - 1)'], 0, '-2 × -5 = 10 and -2 + -5 = -7, so (x - 2)(x - 5).'),
      mcq('gcp2-4', 'Factorise x² - 25.', ['(x + 5)(x - 5)', '(x - 5)²', '(x + 25)(x - 1)', 'It cannot be factorised'], 0, 'Difference of two squares: x² - 5² = (x + 5)(x - 5).'),
      mcq('gcp2-5', 'Solve (x + 1)(x - 6) = 0.', ['x = -1 or x = 6', 'x = 1 or x = -6', 'x = -1 or x = -6', 'x = 1 or x = 6'], 0, 'x + 1 = 0 gives x = -1; x - 6 = 0 gives x = 6.'),
      fill('gcp2-6', 'Solve x² - 16 = 0.', 'x = 4 or x = [[1]]', [['-4']], '(x + 4)(x - 4) = 0, so x = -4 or x = 4.'),
      mcq('gcp2-7', 'Solve x² + 3x - 10 = 0.', ['x = 2 or x = -5', 'x = -2 or x = 5', 'x = 2 or x = 5', 'x = -2 or x = -5'], 0, '(x + 5)(x - 2) = 0, so x = -5 or x = 2.'),
      mcq('gcp2-8', 'Solve x² = 6x.', ['x = 0 or x = 6', 'x = 6 only', 'x = 0 or x = -6', 'x = 3 or x = 2'], 0, 'Rearrange: x² - 6x = 0, factorise: x(x - 6) = 0, so x = 0 or x = 6.'),
      written('gcp2-9', 'Explain the steps to solve x² + x - 12 = 0 by factorising.', 3, [
        { text: 'Find two numbers multiplying to -12 and adding to 1: +4 and -3.', accepted: ['-12', 'multiply', 'add', '4 and -3', '-3 and 4', '4', '-3'] },
        { text: 'Factorise to (x + 4)(x - 3) = 0.', accepted: ['(x + 4)(x - 3)', '(x+4)(x-3)', 'x + 4', 'x - 3'] },
        { text: 'Set each bracket to zero to get x = -4 or x = 3.', accepted: ['x = -4', 'x = 3', 'x=-4', 'x=3', '-4 or 3', '-4', '3'] },
      ], 'Find two numbers that multiply to -12 and add to 1: they are 4 and -3. Factorise: (x + 4)(x - 3) = 0. Each bracket could be zero, so x + 4 = 0 or x - 3 = 0, giving x = -4 or x = 3.', 'Describe each step: find the numbers, write the brackets, then solve.'),
    ],
  },
  booster: [
    mcq('gb2-1', 'Expand (x + 1)(x + 2).', ['x² + 3x + 2', 'x² + 2x + 3', 'x² + 3x + 3', 'x² + 2'], 0, 'x² + 2x + x + 2 = x² + 3x + 2.'),
    fill('gb2-2', 'Factorise x² + 5x + 6.', '(x + 2)(x + [[1]])', [['3']], '2 × 3 = 6 and 2 + 3 = 5, so (x + 2)(x + 3).'),
    mcq('gb2-3', 'Solve (x - 2)(x + 1) = 0.', ['x = 2 or x = -1', 'x = -2 or x = 1', 'x = 2 or x = 1', 'x = -2 or x = -1'], 0, 'x - 2 = 0 gives x = 2; x + 1 = 0 gives x = -1.'),
    fill('gb2-4', 'Factorise x² - 9.', '(x + 3)(x - [[1]])', [['3']], 'Difference of two squares: (x + 3)(x - 3).'),
  ],
};

const ratioTopic: Topic = {
  id: 'gcse-ratio',
  title: 'Ratio, proportion and rates of change',
  strand: 'Ratio, proportion and rates of change',
  yearHint: 'Both tiers',
  kind: 'qualification',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Share amounts in a ratio, solve direct and inverse proportion problems, and work with rates such as speed and density.',
  objectives: [
    'Use ratio notation and solve problems involving compound units.',
    'Solve problems involving direct and inverse proportion, including graphical representations.',
  ],
  skills: ['Simplifying ratios', 'Sharing in a ratio', 'Direct and inverse proportion', 'Compound units'],
  specRefs: SPEC_REFS('Ratio, proportion and rates of change', 'Ratio, proportion and rates of change', 'Ratio, proportion and rates of change', 'Ratio, proportion and rates of change', 'Ratio, proportion and rates of change', 'Ratio, proportion and rates of change'),
  lessons: [
    {
      id: 'gcse-ratio-proportion',
      title: 'Ratio and proportion',
      subtitle: 'Sharing amounts and scaling recipes',
      objective: 'Share amounts in a given ratio and solve direct and inverse proportion problems using the unitary method.',
      minutes: 10,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Ratio', meaning: 'A comparison of two or more amounts, such as 2 : 3.' },
        { term: 'Direct proportion', meaning: 'When one quantity increases, the other increases at the same rate.' },
        { term: 'Inverse proportion', meaning: 'When one quantity increases, the other decreases at the same rate.' },
        { term: 'Unitary method', meaning: 'Finding the value of one item first, then multiplying to find the value of many.' },
      ],
      flashcards: [
        fc('How do you share an amount in a ratio?', 'Add the parts, divide the amount by the total parts, then multiply by each share.'),
        fc('Six workers take 4 days. How long do 8 workers take?', '3 days (6 × 4 = 24 worker-days, then 24 ÷ 8 = 3).'),
        fc('How do you find speed?', 'Speed = distance ÷ time.'),
      ],
      pages: [
        pg('gr-p1', 'teach', 'Sharing in a ratio', {
          tutorLine: 'Ratios compare amounts. Today we will share quantities using a ratio and solve proportion problems.',
          blocks: [
            p('A **ratio** compares two or more amounts. The ratio 2 : 3 means that for every 2 parts of the first amount there are 3 parts of the second.'),
            p('To **simplify** a ratio, divide every part by the same number. For example, 18 : 24 divides by 6 to give 3 : 4.'),
            eg('Share £60 in the ratio 2 : 3', ['Add the parts: 2 + 3 = 5 parts in total.', 'Find one part: £60 ÷ 5 = £12.', 'Multiply: 2 × £12 = £24 and 3 × £12 = £36.', 'Check: £24 + £36 = £60 ✓'], '£24 and £36'),
            visual({ widget: 'ratioBar', partsA: 2, partsB: 3, labelA: '£24', labelB: '£36' }, 'The bar has 5 equal parts: 2 parts in one share, 3 parts in the other.'),
            key('To share in a ratio: add the parts, divide the amount by the total number of parts, then multiply by each share.', 'Method'),
          ],
        }),
        pg('gr-p2', 'example', 'Direct and inverse proportion', {
          blocks: [
            p('Two quantities are in **direct proportion** when they change at the same rate. If 4 pens cost £6, then 1 pen costs £6 ÷ 4 = £1.50 and 10 pens cost 10 × £1.50 = £15.'),
            p('Two quantities are in **inverse proportion** when one increases and the other decreases at the same rate. Doubling the number of workers halves the time taken.'),
            eg('Six workers build a wall in 4 days. How long do 8 workers take?', ['The job takes 6 × 4 = 24 worker-days in total.', 'With 8 workers: 24 ÷ 8 = 3 days.', 'More workers means less time, so this is inverse proportion.'], '3 days'),
            eg('A tap fills 5 buckets in 12 minutes. How long does it take to fill 8 buckets?', ['One bucket takes 12 ÷ 5 = 2.4 minutes.', 'Eight buckets take 8 × 2.4 = 19.2 minutes.'], '19.2 minutes'),
            key('Direct proportion: multiply or divide both quantities by the same number. Inverse proportion: the product of the two quantities stays constant.', 'Direct or inverse?'),
            tip('A rate compares two different units, such as speed (km per hour) or density (grams per cm³). The same unitary method works for rates.'),
          ],
        }),
        pg('gr-p3', 'practice', 'Your turn', {
          questions: [
            mcq('g4m-r-p1q', 'Simplify the ratio 18 : 24.', ['3 : 4', '2 : 3', '4 : 3', '9 : 12'], 0, 'Divide both parts by 6: 18 ÷ 6 = 3 and 24 ÷ 6 = 4, so 3 : 4.'),
            fill('g4m-r-p2q', 'Share 45 pencils in the ratio 2 : 3.', 'The smaller share is [[1]] pencils and the larger share is 27 pencils.', [['18']], '2 + 3 = 5 parts. 45 ÷ 5 = 9 pencils per part. 2 × 9 = 18 and 3 × 9 = 27.'),
            num('g4m-r-p3q', 'Five books cost £12.50. How much do 8 books cost?', 20, 'One book costs £12.50 ÷ 5 = £2.50. Eight books cost 8 × £2.50 = £20.', { unit: '£', hint: 'Find the cost of one book first.' }),
            mcq('g4m-r-p4q', 'Four machines take 6 hours to finish a job. How long would 8 identical machines take?', ['3 hours', '12 hours', '2 hours', '1.5 hours'], 0, 'The job takes 4 × 6 = 24 machine-hours. 24 ÷ 8 = 3 hours. More machines means less time, so this is inverse proportion.'),
          ],
        }),
        pg('gr-p4', 'quiz', 'Check and recap', {
          questions: [
            mcq('g4m-r-q1', 'Simplify the ratio 45 : 15.', ['3 : 1', '1 : 3', '9 : 3', '45 : 15'], 0, 'Divide both parts by 15: 45 ÷ 15 = 3 and 15 ÷ 15 = 1, so 3 : 1.'),
            num('g4m-r-q2', 'A car travels 150 km in 2 hours at a steady speed. What is its speed?', 75, 'Speed = distance ÷ time = 150 ÷ 2 = 75 km/h.', { unit: 'km/h' }),
          ],
          blocks: [key('Add the parts to share in a ratio. Use the unitary method for direct proportion. For inverse proportion, multiply the paired values and divide by the new value.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Ratio, proportion and rates of change checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      mcq('g4m-r-cp1', 'Simplify 24 : 36.', ['2 : 3', '4 : 6', '3 : 2', '6 : 9'], 0, 'Divide both parts by 12: 24 ÷ 12 = 2 and 36 ÷ 12 = 3, so 2 : 3.'),
      fill('g4m-r-cp2', 'Share £80 in the ratio 3 : 5.', 'The shares are £[[1]] and £50.', [['30']], '3 + 5 = 8 parts. £80 ÷ 8 = £10 per part. 3 × £10 = £30 and 5 × £10 = £50.'),
      mcq('g4m-r-cp3', 'Three pens cost £2.40. How much do 7 pens cost?', ['£5.60', '£4.80', '£6.30', '£5.40'], 0, 'One pen costs £2.40 ÷ 3 = £0.80. Seven pens cost 7 × £0.80 = £5.60.'),
      num('g4m-r-cp4', 'A recipe for 4 people needs 300 g of rice. How much rice is needed for 10 people?', 750, '300 ÷ 4 = 75 g per person. 10 × 75 = 750 g.', { unit: 'g' }),
      mcq('g4m-r-cp5', 'Six workers take 10 days to paint a bridge. How long would 15 workers take, at the same rate?', ['4 days', '25 days', '6 days', '2.5 days'], 0, 'Total work = 6 × 10 = 60 worker-days. 60 ÷ 15 = 4 days.'),
      mcq('g4m-r-cp6', 'A train travels 240 km in 3 hours. What is its average speed?', ['80 km/h', '720 km/h', '60 km/h', '120 km/h'], 0, 'Speed = distance ÷ time = 240 ÷ 3 = 80 km/h.'),
      multi('g4m-r-cp7', 'Select ALL the statements that are true for inverse proportion.', ['Doubling the number of workers halves the time', 'The product of the two quantities stays constant', 'As one quantity doubles, the other doubles too', 'The graph is a straight line through the origin'], [0, 1], 'In inverse proportion the product stays constant, so doubling one quantity halves the other. A straight line through the origin describes direct proportion.'),
    ],
  },
  booster: [
    mcq('g4m-r-b1', 'Simplify 10 : 15.', ['2 : 3', '5 : 3', '1 : 2', '2 : 5'], 0, 'Divide both parts by 5: 10 ÷ 5 = 2 and 15 ÷ 5 = 3, so 2 : 3.'),
    fill('g4m-r-b2', 'Share 20 sweets in the ratio 1 : 3.', 'The smaller share is [[1]] sweets.', [['5']], '1 + 3 = 4 parts. 20 ÷ 4 = 5. The smaller share is 1 × 5 = 5.'),
    mcq('g4m-r-b3', 'Two builders take 12 days. How long would 4 builders take at the same rate?', ['6 days', '24 days', '3 days', '8 days'], 0, 'Total work = 2 × 12 = 24 builder-days. 24 ÷ 4 = 6 days.'),
  ],
};

const geometryTopic: Topic = {
  id: 'gcse-geometry',
  title: 'Geometry and measures',
  strand: 'Geometry and measures',
  yearHint: 'Both tiers',
  kind: 'qualification',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Use angle facts, Pythagoras’ theorem and area formulae to find missing angles, lengths and areas.',
  objectives: [
    'Use angle facts, circle theorems and trigonometry to solve problems.',
    'Calculate areas, surface areas and volumes of standard and compound shapes.',
  ],
  skills: ['Angle facts', 'Pythagoras’ theorem', 'Area and volume formulae'],
  specRefs: SPEC_REFS('Geometry and measures', 'Geometry and measures', 'Geometry and measures', 'Geometry and measures', 'Geometry and measures', 'Geometry and measures'),
  lessons: [
    {
      id: 'gcse-geometry-measures',
      title: 'Angles, Pythagoras and area',
      subtitle: 'Facts that unlock shape problems',
      objective: 'Use angle facts, Pythagoras’ theorem and area formulae to find missing values in shapes.',
      minutes: 10,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Hypotenuse', meaning: 'The longest side of a right-angled triangle, opposite the right angle.' },
        { term: 'Pythagoras’ theorem', meaning: 'In a right-angled triangle, a² + b² = c², where c is the hypotenuse.' },
        { term: 'Perpendicular', meaning: 'At a right angle (90°) to another line.' },
      ],
      flashcards: [
        fc('What do the angles in a triangle add up to?', '180°'),
        fc('State Pythagoras’ theorem.', 'a² + b² = c², where c is the hypotenuse.'),
        fc('What is the area of a circle with radius r?', 'πr²'),
      ],
      pages: [
        pg('gg-p1', 'teach', 'Angle facts', {
          tutorLine: 'Most angle problems come from a few simple facts. Learn them and you can find any missing angle step by step.',
          blocks: [
            ul(['Angles on a straight line add up to 180°.', 'Angles around a point add up to 360°.', 'Angles in a triangle add up to 180°.', 'Vertically opposite angles are equal.']),
            eg('Find the missing angle in a triangle', ['The two known angles are 65° and 48°.', 'Angles in a triangle add up to 180°.', 'Missing angle = 180° − 65° − 48° = 67°.'], '67°'),
            visual({ widget: 'angle', degrees: 67, label: '67°' }, 'The missing angle is 67°.'),
            key('Angles in a triangle add up to 180°. Angles on a straight line add up to 180°. Angles around a point add up to 360°.', 'Angle facts'),
            tip('Give a reason for each step, such as “angles in a triangle sum to 180°”. In exams, reasons earn marks.'),
          ],
        }),
        pg('gg-p2', 'example', 'Pythagoras and area formulae', {
          blocks: [
            p('**Pythagoras’ theorem** links the sides of a right-angled triangle: a² + b² = c², where c is the hypotenuse (the longest side, opposite the right angle).'),
            eg('Find the hypotenuse when a = 6 cm and b = 8 cm', ['a² + b² = 6² + 8² = 36 + 64 = 100.', 'c² = 100, so c = √100 = 10 cm.'], '10 cm'),
            eg('Find a shorter side when c = 13 cm and a = 5 cm', ['b² = c² − a² = 13² − 5² = 169 − 25 = 144.', 'b = √144 = 12 cm.'], '12 cm'),
            eg('Find the area of a circle with radius 5 cm', ['Area = πr² = π × 5² = 25π.', '25π ≈ 78.5 cm² to 1 decimal place.'], '25π cm² ≈ 78.5 cm²'),
            ul(['Area of a triangle = ½ × base × height.', 'Area of a circle = πr² and circumference = 2πr.', 'Volume of a cuboid = length × width × height.']),
            key('For a right-angled triangle: a² + b² = c². Subtract when you are finding a shorter side.', 'Pythagoras'),
            warn('The height of a triangle must be perpendicular to the base. Do not use a sloping side as the height.'),
          ],
        }),
        pg('gg-p3', 'practice', 'Your turn', {
          questions: [
            mcq('g4m-g-p1q', 'Two angles of a triangle are 50° and 60°. What is the third angle?', ['70°', '80°', '60°', '130°'], 0, '180° − 50° − 60° = 70°.'),
            num('g4m-g-p2q', 'A right-angled triangle has shorter sides of 3 cm and 4 cm. How long is the hypotenuse?', 5, '3² + 4² = 9 + 16 = 25, and √25 = 5 cm.', { unit: 'cm' }),
            num('g4m-g-p3q', 'A triangle has base 10 cm and perpendicular height 6 cm. What is its area?', 30, 'Area = ½ × base × height = ½ × 10 × 6 = 30 cm².', { unit: 'cm²' }),
            mcq('g4m-g-p4q', 'Angles on a straight line add up to', ['180°', '90°', '360°', '270°'], 0, 'A straight line is a half turn, which is 180°.'),
          ],
        }),
        pg('gg-p4', 'quiz', 'Check and recap', {
          questions: [
            fill('g4m-g-q1', 'Angles around a point add up to [[1]] degrees.', [['360']], 'A full turn around a point is 360°.'),
            num('g4m-g-q2', 'A right-angled triangle has a hypotenuse of 13 cm and one shorter side of 12 cm. How long is the other shorter side?', 5, 'b² = 13² − 12² = 169 − 144 = 25, so b = 5 cm.', { unit: 'cm' }),
          ],
          blocks: [key('Use angle facts to find missing angles. Use a² + b² = c² for right-angled triangles. Use ½ × base × height for triangles and πr² for circles.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Geometry and measures checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      mcq('g4m-g-cp1', 'Angles on a straight line add up to 180°. One angle is 125°. What is the other angle?', ['55°', '65°', '75°', '45°'], 0, '180° − 125° = 55°.'),
      mcq('g4m-g-cp2', 'A triangle has angles of 35° and 85°. What is the third angle?', ['60°', '70°', '50°', '40°'], 0, '180° − 35° − 85° = 60°.'),
      num('g4m-g-cp3', 'A right-angled triangle has shorter sides of 9 cm and 12 cm. How long is the hypotenuse?', 15, '9² + 12² = 81 + 144 = 225, and √225 = 15 cm.', { unit: 'cm' }),
      num('g4m-g-cp4', 'A circle has radius 3 cm. Its area is kπ cm². What is the value of k?', 9, 'Area = πr² = π × 3² = 9π, so k = 9.', { unit: 'cm²' }),
      mcq('g4m-g-cp5', 'What is the volume of a cuboid measuring 4 cm by 5 cm by 10 cm?', ['200 cm³', '100 cm³', '90 cm³', '19 cm³'], 0, 'Volume = length × width × height = 4 × 5 × 10 = 200 cm³.'),
      num('g4m-g-cp6', 'A triangle has base 14 cm and perpendicular height 5 cm. What is its area?', 35, 'Area = ½ × 14 × 5 = 35 cm².', { unit: 'cm²' }),
      tf('g4m-g-cp7', 'Angles around a point add up to 180°.', false, 'Angles around a point add up to 360°. Angles on a straight line add up to 180°.'),
    ],
  },
  booster: [
    mcq('g4m-g-b1', 'Angles around a point add up to', ['360°', '180°', '90°', '270°'], 0, 'A full turn around a point is 360°.'),
    num('g4m-g-b2', 'A right-angled triangle has shorter sides of 6 cm and 8 cm. How long is the hypotenuse?', 10, '6² + 8² = 36 + 64 = 100, and √100 = 10 cm.', { unit: 'cm' }),
    fill('g4m-g-b3', 'The area of a triangle is ½ × base × [[1]].', [['height']], 'Area of a triangle = ½ × base × height.'),
  ],
};

const probabilityTopic: Topic = {
  id: 'gcse-probability',
  title: 'Probability',
  strand: 'Probability',
  yearHint: 'Both tiers',
  kind: 'qualification',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Use the probability scale, calculate probabilities of single and combined events, and understand tree and Venn diagrams.',
  objectives: [
    'Use the probability scale, tree diagrams and Venn diagrams.',
    'Calculate probabilities of combined events.',
  ],
  skills: ['Probability scale', 'Combined events', 'Tree diagrams', 'Venn diagrams'],
  specRefs: SPEC_REFS('Probability', 'Probability', 'Probability', 'Probability', 'Probability', 'Probability'),
  lessons: [
    {
      id: 'gcse-probability-events',
      title: 'Probability of events',
      subtitle: 'From one event to two',
      objective: 'Calculate probabilities of single events and use the multiplication rule for independent combined events.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Probability', meaning: 'A number from 0 to 1 that measures how likely an event is.' },
        { term: 'Independent events', meaning: 'Events where the outcome of one does not affect the other.' },
        { term: 'Tree diagram', meaning: 'A diagram with branches that shows the outcomes of two or more events.' },
        { term: 'Venn diagram', meaning: 'A diagram with circles inside a rectangle that shows sets and their overlap.' },
      ],
      flashcards: [
        fc('How do you find the probability of an event with equally likely outcomes?', 'P(event) = favourable outcomes ÷ total outcomes.'),
        fc('For independent events A and B, what is P(A and B)?', 'P(A) × P(B).'),
        fc('Two fair coins are flipped. What is P(at least one head)?', '3/4'),
      ],
      pages: [
        pg('gp-p1', 'teach', 'The probability scale', {
          tutorLine: 'Probability measures how likely something is. It runs from 0 for impossible to 1 for certain.',
          blocks: [
            p('**Probability** measures how likely an event is. It is a number from 0 to 1. An impossible event has probability 0. A certain event has probability 1. A fair coin landing on heads has probability ½, or 0.5.'),
            p('For equally likely outcomes: P(event) = number of favourable outcomes ÷ total number of outcomes.'),
            eg('A bag has 3 red and 5 blue counters', ['Total counters = 3 + 5 = 8.', 'P(red) = 3/8.', 'P(not red) = P(blue) = 5/8.', 'Check: 3/8 + 5/8 = 1 ✓'], 'P(red) = 3/8'),
            visual({ widget: 'fractionBar', parts: 8, shaded: 3, label: 'P(red) = 3/8' }, '3 out of the 8 counters are red.'),
            key('Probabilities of equally likely outcomes are fractions: favourable outcomes over total outcomes. The probabilities of all possible outcomes add up to 1.', 'Probability scale'),
          ],
        }),
        pg('gp-p2', 'example', 'Combined events', {
          blocks: [
            p('For two **independent** events, multiply the probabilities: P(A and B) = P(A) × P(B).'),
            eg('Roll two fair dice. What is the probability of two sixes?', ['P(6 on one die) = 1/6.', 'The dice are independent, so multiply: 1/6 × 1/6 = 1/36.'], '1/36'),
            eg('Flip two fair coins. What is the probability of at least one head?', ['List all outcomes: HH, HT, TH, TT.', 'At least one head covers HH, HT and TH: 3 outcomes.', 'P(at least one head) = 3/4.'], '3/4'),
            p('A **tree diagram** shows the outcomes of two or more events on separate branches. Multiply along branches and add between branches.'),
            p('A **Venn diagram** shows sets as circles inside a rectangle. The overlap is the intersection: the items in both sets.'),
            tip('“At least one” is often easier to work out with 1 − P(none). For two coins: 1 − P(TT) = 1 − 1/4 = 3/4.'),
          ],
        }),
        pg('gp-p3', 'practice', 'Your turn', {
          questions: [
            mcq('g4m-p-p1q', 'A fair six-sided die is rolled once. What is the probability of rolling a number greater than 4?', ['1/3', '1/2', '1/6', '2/3'], 0, 'The numbers greater than 4 are 5 and 6: 2 outcomes out of 6. 2/6 simplifies to 1/3.'),
            fill('g4m-p-p2q', 'A bag has 4 green and 6 yellow beads. P(green) = 4/[[1]].', [['10']], 'There are 10 beads in total and 4 are green, so P(green) = 4/10 (which simplifies to 2/5).'),
            num('g4m-p-p3q', 'A fair coin is flipped twice. What is the probability of two tails? Give your answer as a decimal.', 0.25, 'P(tail) = 1/2 each time. 1/2 × 1/2 = 1/4 = 0.25.', { hint: 'Multiply the probabilities.' }),
            mcq('g4m-p-p4q', 'A fair die is rolled twice. What is the probability of scoring 6 on both rolls?', ['1/36', '1/12', '1/6', '2/6'], 0, '1/6 × 1/6 = 1/36.'),
            mcq('g4m-p-p5q', 'The probability that it rains tomorrow is 0.3. What is the probability that it does not rain?', ['0.7', '0.3', '0.6', '1.3'], 0, 'Probabilities add up to 1, so P(no rain) = 1 − 0.3 = 0.7.'),
          ],
        }),
        pg('gp-p4', 'quiz', 'Check and recap', {
          questions: [
            mcq('g4m-p-q1', 'A fair die is rolled. What is the probability of rolling an even number?', ['1/2', '1/3', '1/6', '2/3'], 0, 'The even numbers are 2, 4 and 6: 3 out of 6 = 1/2.'),
            mcq('g4m-p-q2', 'Two fair coins are flipped. What is the probability of at least one head?', ['3/4', '1/2', '1/4', '2/3'], 0, 'The outcomes are HH, HT, TH, TT. Three of the four have at least one head, so 3/4.'),
          ],
          blocks: [key('P(event) = favourable outcomes ÷ total outcomes. For independent events, multiply the probabilities. All probabilities add up to 1.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Probability checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      mcq('g4m-p-cp1', 'A bag has 5 red and 3 blue counters. What is P(blue)?', ['3/8', '5/8', '3/5', '1/3'], 0, 'There are 8 counters in total and 3 are blue, so P(blue) = 3/8.'),
      fill('g4m-p-cp2', 'P(event) = favourable outcomes ÷ [[1]] outcomes.', [['total', 'all', 'possible']], 'Probability = favourable outcomes ÷ total outcomes.'),
      mcq('g4m-p-cp3', 'A fair die is rolled. What is the probability of rolling a number less than 3?', ['1/3', '1/2', '1/6', '2/3'], 0, 'The numbers less than 3 are 1 and 2: 2 out of 6 = 1/3.'),
      num('g4m-p-cp4', 'Two fair coins are flipped. What is the probability of two heads? Give your answer as a decimal.', 0.25, '1/2 × 1/2 = 1/4 = 0.25.', { hint: 'Multiply 0.5 by 0.5.' }),
      mcq('g4m-p-cp5', 'P(A) = 0.35. What is P(not A)?', ['0.65', '0.35', '0.55', '0.75'], 0, 'P(not A) = 1 − 0.35 = 0.65.'),
      mcq('g4m-p-cp6', 'Independent events A and B have P(A) = 1/2 and P(B) = 1/4. What is P(A and B)?', ['1/8', '3/4', '1/6', '2/6'], 0, 'Multiply: 1/2 × 1/4 = 1/8.'),
      mcq('g4m-p-cp7', 'In a Venn diagram with two sets, the overlapping region represents', ['the items in both sets', 'the items in neither set', 'the items only in the first set', 'the items only in the second set'], 0, 'The overlap of two sets is the intersection: the items that belong to both sets.'),
    ],
  },
  booster: [
    mcq('g4m-p-b1', 'What is the probability of an impossible event?', ['0', '1', '1/2', '-1'], 0, 'An impossible event cannot happen, so its probability is 0.'),
    mcq('g4m-p-b2', 'A fair die is rolled. What is the probability of rolling an odd number?', ['1/2', '1/3', '1/6', '2/3'], 0, 'The odd numbers are 1, 3 and 5: 3 out of 6 = 1/2.'),
    num('g4m-p-b3', 'A bag has 2 red and 3 blue counters. What is the probability of picking a red counter? Give your answer as a decimal.', 0.4, '2 out of 5 counters are red: 2/5 = 0.4.', { hint: 'Write the fraction, then divide.' }),
    fill('g4m-p-b4', 'For independent events: P(A and B) = P(A) × P([[1]]).', [['B', 'b']], 'For independent events, multiply the probabilities of A and B.'),
  ],
};

const statisticsTopic: Topic = {
  id: 'gcse-statistics',
  title: 'Statistics',
  strand: 'Statistics',
  yearHint: 'Both tiers',
  kind: 'qualification',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Calculate and compare averages and range, read charts, and interpret scatter diagrams, correlation and samples.',
  objectives: [
    'Interpret and compare data using averages, spread and charts.',
    'Understand sampling and scatter diagrams.',
  ],
  skills: ['Mean, median, mode and range', 'Comparing data', 'Scatter diagrams and correlation', 'Sampling'],
  specRefs: SPEC_REFS('Statistics', 'Statistics', 'Statistics', 'Statistics', 'Statistics', 'Statistics'),
  lessons: [
    {
      id: 'gcse-statistics-data',
      title: 'Averages, spread and scatter',
      subtitle: 'Describing and comparing data',
      objective: 'Find the mean, median, mode and range of data, and interpret scatter diagrams, correlation and samples.',
      minutes: 10,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Mean', meaning: 'The total of the values divided by how many values there are.' },
        { term: 'Median', meaning: 'The middle value when the data are written in order.' },
        { term: 'Mode', meaning: 'The value that appears most often.' },
        { term: 'Range', meaning: 'The largest value minus the smallest value. It measures spread.' },
        { term: 'Correlation', meaning: 'A measure of how strongly two variables are related on a scatter diagram.' },
      ],
      flashcards: [
        fc('How do you find the mean?', 'Add all the values, then divide by how many values there are.'),
        fc('How do you find the median?', 'Put the values in order and find the middle one (or the mean of the two middle values).'),
        fc('What does negative correlation look like on a scatter diagram?', 'Points fall from left to right.'),
      ],
      pages: [
        pg('gs-p1', 'teach', 'Three averages and the range', {
          tutorLine: 'Averages tell us what is typical. The range tells us how spread out the data are.',
          blocks: [
            ul(['**Mean**: add all the values and divide by how many there are.', '**Median**: the middle value when the data are in order. With an even number of values, it is the mean of the two middle ones.', '**Mode**: the value that appears most often.', '**Range**: the largest value minus the smallest value. It measures spread, not average.']),
            eg('Find the mean, median, mode and range of 4, 7, 7, 9, 13', ['Mean: (4 + 7 + 7 + 9 + 13) ÷ 5 = 40 ÷ 5 = 8.', 'In order: 4, 7, 7, 9, 13. The middle value is 7, so the median is 7.', 'Mode: 7 appears twice, more than any other value.', 'Range: 13 − 4 = 9.'], 'Mean 8, median 7, mode 7, range 9'),
            key('Mean = total ÷ number of values. Median = middle value in order. Mode = most common value. Range = highest − lowest.', 'Averages and spread'),
            tip('Averages can be misleading. One very high value can make the mean much larger than the median. When data are skewed, the median often describes a typical value better.'),
          ],
        }),
        pg('gs-p2', 'example', 'Charts, scatter diagrams and sampling', {
          blocks: [
            p('**Scatter diagrams** plot two variables as points on a graph. A **line of best fit** summarises the pattern. **Correlation** describes the strength of a relationship between two variables.'),
            ul(['Positive correlation: as one variable increases, the other tends to increase.', 'Negative correlation: as one variable increases, the other tends to decrease.', 'No correlation: there is no clear pattern.']),
            eg('Describe the correlation', ['Height and shoe size: taller people tend to have larger feet.', 'The points rise from left to right, so this is positive correlation.'], 'Positive correlation'),
            warn('Correlation does not prove causation. Ice cream sales and sunburn both rise in summer, but eating ice cream does not cause sunburn.', 'Be careful'),
            p('A **sample** is a small group chosen from a population. A random sample gives every member of the population an equal chance of being chosen, which helps the sample represent the whole group.'),
            key('On a scatter diagram: rising points = positive correlation, falling points = negative correlation. Correlation does not mean that one variable causes the other.', 'Scatter diagrams'),
          ],
        }),
        pg('gs-p3', 'practice', 'Your turn', {
          questions: [
            num('g4m-s-p1q', 'Find the mean of 6, 8, 10, 12 and 14.', 10, 'Total = 6 + 8 + 10 + 12 + 14 = 50. Mean = 50 ÷ 5 = 10.', { hint: 'Add the values, then divide by how many there are.' }),
            mcq('g4m-s-p2q', 'What is the median of 3, 9, 4, 7, 8?', ['7', '4', '8', '9'], 0, 'Put the values in order: 3, 4, 7, 8, 9. The middle value is 7.'),
            fill('g4m-s-p3q', 'The range of 5, 12, 8, 20 and 9 is [[1]].', [['15']], 'Largest minus smallest: 20 − 5 = 15.'),
            mcq('g4m-s-p4q', 'A scatter diagram shows points falling from left to right. What type of correlation is this?', ['Negative correlation', 'Positive correlation', 'No correlation', 'Causation'], 0, 'As one variable increases, the other decreases. This is negative correlation.'),
            mcq('g4m-s-p5q', 'Which average is most affected by one very large value?', ['The mean', 'The median', 'The mode', 'The middle value'], 0, 'The mean uses the total of all the values, so one very large value pulls the mean up.'),
          ],
        }),
        pg('gs-p4', 'quiz', 'Check and recap', {
          questions: [
            mcq('g4m-s-q1', 'Find the mode of 2, 5, 5, 6, 9, 9, 9, 11.', ['9', '5', '7', '6'], 0, '9 appears three times, more than any other value.'),
            num('g4m-s-q2', 'Find the median of 12, 5, 9, 14, 8, 10.', 9.5, 'In order: 5, 8, 9, 10, 12, 14. With six values, the median is the mean of the two middle values: (9 + 10) ÷ 2 = 9.5.', { hint: 'Order the values first. There are six values, so average the two middle ones.' }),
          ],
          blocks: [key('Mean = total ÷ how many. Median = middle value in order. Mode = most common. Range = highest − lowest. Correlation describes a relationship, not a cause.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Statistics checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      num('g4m-s-cp1', 'Find the mean of 4, 6, 8, 10 and 12.', 8, 'Total = 4 + 6 + 8 + 10 + 12 = 40. Mean = 40 ÷ 5 = 8.', { hint: 'Add, then divide by 5.' }),
      mcq('g4m-s-cp2', 'What is the median of 2, 4, 4, 7, 9, 10?', ['5.5', '4', '7', '6'], 0, 'In order the values are 2, 4, 4, 7, 9, 10. The two middle values are 4 and 7, so the median is (4 + 7) ÷ 2 = 5.5.'),
      mcq('g4m-s-cp3', 'What is the mode of 1, 3, 3, 4, 6, 8, 8, 8?', ['8', '3', '4.5', '3 and 8'], 0, '8 appears three times; 3 appears twice. The mode is 8.'),
      fill('g4m-s-cp4', 'The range of 14, 6, 9, 21 and 17 is [[1]].', [['15']], 'Largest minus smallest: 21 − 6 = 15.'),
      mcq('g4m-s-cp5', 'A scatter diagram shows that as temperature rises, sales of cold drinks rise. What type of correlation is this?', ['Positive correlation', 'Negative correlation', 'No correlation', 'Causation'], 0, 'Both variables increase together, so the points rise from left to right. This is positive correlation.'),
      mcq('g4m-s-cp6', 'A random sample means that', ['every member of the population has an equal chance of being chosen', 'the easiest people to reach are chosen', 'only volunteers are chosen', 'the whole population is measured'], 0, 'In a random sample every member of the population has an equal chance of being selected.'),
      mcq('g4m-s-cp7', 'Which statement is true?', ['Correlation does not prove causation', 'Correlation always proves causation', 'Positive correlation means one variable causes the other', 'Scatter diagrams show frequencies only'], 0, 'A correlation can be caused by a third factor, so it does not prove that one variable causes the other.'),
    ],
  },
  booster: [
    num('g4m-s-b1', 'Find the mean of 3, 5, 7 and 9.', 6, 'Total = 3 + 5 + 7 + 9 = 24. Mean = 24 ÷ 4 = 6.', { hint: 'Add, then divide by 4.' }),
    mcq('g4m-s-b2', 'What is the range of 4, 8, 15 and 10?', ['11', '4', '10', '15'], 0, 'Largest minus smallest: 15 − 4 = 11.'),
    mcq('g4m-s-b3', 'What is the mode of 4, 4, 6, 7, 7, 7, 9?', ['7', '4', '6', '4 and 7'], 0, '7 appears three times, more than 4 which appears twice.'),
  ],
};

export const engKs4Maths: Course = course({
  id: 'eng-ks4-maths',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'maths',
  title: 'GCSE Mathematics',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Higher-tier topics mapped to your chosen specification: AQA, Pearson Edexcel, OCR, Eduqas or IGCSE. Choose your board on this page.',
  tutorId: 'felix',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-mathematics-subject-content-and-assessment-objectives'],
  topics: [
    indicesSurds,
    quadratics,
    ratioTopic,
    geometryTopic,
    probabilityTopic,
    statisticsTopic,
  ],
});
