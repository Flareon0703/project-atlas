import { course, eg, fc, fill, key, mcq, num, order, p, pg, REVIEW_DATE, tf, tip } from './builders';
import type { Course } from './types';

const CFE = 'https://education.gov.scot/curriculum-for-excellence/';

/* ------------------------------------------------------------------ */
/* First Level (P2–P4)                                                 */
/* ------------------------------------------------------------------ */

export const scotlandFirstMathsFull: Course = course({
  id: 'scotland-first-maths',
  nation: 'scotland',
  stageId: 'scotland-first',
  subjectId: 'maths',
  title: 'Numeracy and Mathematics — First Level',
  subtitle: 'Curriculum for Excellence · P2–P4',
  description: 'Early primary numeracy and mathematics for Curriculum for Excellence First Level: place value, addition and subtraction, multiplication and division, measurement and shape. Clear teaching, worked examples and practice.',
  tutorId: 'felix',
  yearHint: 'First Level · P2–P4',
  sources: [CFE],
  topics: [
    {
      id: 'sco-first-number',
      title: 'Number and place value',
      strand: 'Number',
      yearHint: 'First Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read, write, order and partition whole numbers to 100 using tens and ones.',
      objectives: [
        'Count, read, write and order whole numbers.',
        'Use place value to partition numbers.',
      ],
      skills: ['Counting to 100', 'Tens and ones', 'Partitioning', 'Ordering numbers'],
      lessons: [
        {
          id: 's1m-place-value',
          title: 'Tens and ones: place value to 100',
          subtitle: 'Every digit has a job',
          objective: 'Read, write, order and partition whole numbers to 100 using tens and ones.',
          minutes: 7,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Place value', meaning: 'The value a digit has because of its position in a number. In 36, the 3 is worth 30.' },
            { term: 'Tens', meaning: 'Groups of ten. A 4 in the tens place is worth 40.' },
            { term: 'Ones', meaning: 'Single units. A 7 in the ones place is worth 7.' },
            { term: 'Partition', meaning: 'Split a number into its parts, such as 47 = 40 + 7.' },
          ],
          flashcards: [
            fc('What does the 3 mean in 36?', '3 tens, which is worth 30.'),
            fc('Partition 58 into tens and ones.', '58 = 50 + 8'),
            fc('Which is greater: 63 or 58?', '63, because it has more tens (6 tens compared with 5 tens).'),
          ],
          pages: [
            pg('s1m-pv-1', 'teach', 'Every digit has a job', {
              tutorLine: 'Hello! I am Felix. Today we look at two-digit numbers. Each digit tells us something different. Let us find out what.',
              blocks: [
                p('In a two-digit number, the first digit tells you how many **tens** there are. The second digit tells you how many **ones** there are.'),
                eg('What does 47 mean?', ['47 has 4 tens and 7 ones.', '4 tens = 40.', '7 ones = 7.', '40 + 7 = 47.'], '47 = 40 + 7'),
                p('We can count in tens: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100. This helps us see how many tens a number has.'),
                key('The place of a digit tells you its value. In 36, the 3 is worth 30 and the 6 is worth 6.', 'Place value'),
                tip('The number 0 is a placeholder. In 40, the 0 tells us there are no ones.'),
              ],
            }),
            pg('s1m-pv-2', 'example', 'Partitioning and ordering', {
              blocks: [
                eg('Partition 85', ['85 has 8 tens and 5 ones.', '8 tens = 80.', 'So 85 = 80 + 5.'], '80 + 5 = 85'),
                eg('Which is greater: 63 or 58?', ['Compare the tens first. 63 has 6 tens and 58 has 5 tens.', '6 tens is more than 5 tens.', 'So 63 is greater than 58.'], '63 > 58'),
                eg('Order 54, 45 and 49 from smallest to largest', ['All three have 4 tens, so compare the ones.', 'The ones are 5, 4 and 9.', 'Smallest to largest: 45, 49, 54.'], '45, 49, 54'),
                tip('When two numbers have the same number of tens, the ones tell you which is greater.'),
              ],
            }),
            pg('s1m-pv-3', 'practice', 'Your turn', {
              tutorLine: 'Now it is your turn. Look carefully at the tens and the ones.',
              questions: [
                mcq('s1m-pv-p1', 'Which number has 3 tens and 6 ones?', ['36', '63', '30', '306'], 0, '3 tens = 30 and 6 ones = 6, so 3 tens and 6 ones make 36.'),
                fill('s1m-pv-p2', '45 is 4 tens and [[1]] ones.', [['5']], 'The ones digit of 45 is 5, so 45 = 40 + 5.'),
                mcq('s1m-pv-p3', 'Which number is the greatest?', ['79', '69', '72', '68'], 0, '79 has 7 tens and 9 ones. 69 and 68 have only 6 tens. 72 also has 7 tens, but 79 has more ones.'),
                num('s1m-pv-p4', 'What number is 5 tens and 8 ones?', 58, '5 tens = 50 and 8 ones = 8. 50 + 8 = 58.', { hint: '5 tens is 50. Add 8 more.' }),
              ],
            }),
            pg('s1m-pv-4', 'quiz', 'Check and recap', {
              questions: [
                tf('s1m-pv-q1', 'In 62, the 6 is worth 60.', true, 'The 6 is in the tens place, so it is worth 6 tens, which is 60.'),
                num('s1m-pv-q2', 'I have 7 tens and 4 ones. What number am I?', 74, '7 tens = 70 and 4 ones = 4, so the number is 74.', { hint: 'Start with 70 and add 4.' }),
                fill('s1m-pv-q3', '30 + 8 = [[1]]', [['38']], '3 tens and 8 ones make 38.'),
              ],
              blocks: [key('Tens come first, ones come second. The place of a digit decides its value.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'First Level: Number and place value checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('s1m-pv-cp1', 'Which number has 8 tens and 2 ones?', ['82', '28', '80', '208'], 0, '8 tens = 80 and 2 ones = 2, so the number is 82.'),
          fill('s1m-pv-cp2', '67 = 60 + [[1]]', [['7']], '67 has 6 tens (60) and 7 ones, so 67 = 60 + 7.'),
          mcq('s1m-pv-cp3', 'Which number is the smallest?', ['49', '94', '54', '45'], 3, '45 has 4 tens and 5 ones. 49 has the same tens but more ones. 94 and 54 have more tens, so 45 is the smallest.'),
          num('s1m-pv-cp4', 'What number is 9 tens and 0 ones?', 90, '9 tens = 90 and 0 ones = 0, so the number is 90.', { hint: '9 tens is 90.' }),
          order('s1m-pv-cp5', 'Put the numbers in order from smallest to largest.', ['14', '41', '24', '40'], [0, 2, 3, 1], '14, 24 and 40 have fewer tens than 41. 14 has 1 ten, so it is first. 24 and 40 are next, and 41 is the largest.'),
        ],
      },
      booster: [
        mcq('s1m-pv-b1', 'How many tens are in 50?', ['5', '0', '50', '10'], 0, 'The digit 5 is in the tens place, so 50 has 5 tens.'),
        num('s1m-pv-b2', 'What number is 6 tens and 3 ones?', 63, '6 tens = 60 and 3 ones = 3, so the number is 63.', { hint: '60 + 3' }),
        fill('s1m-pv-b3', 'In 91, the digit 9 is worth [[1]].', [['90']], 'The 9 is in the tens place, so it is worth 9 tens, which is 90.'),
      ],
    },
    {
      id: 'sco-first-add-sub',
      title: 'Addition and subtraction',
      strand: 'Number',
      yearHint: 'First Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Add and subtract within 100 using number bonds and mental strategies that move through tens.',
      objectives: [
        'Add and subtract within 100 using mental and written strategies.',
        'Use number bonds to help calculate.',
      ],
      skills: ['Number bonds', 'Adding and subtracting tens', 'Bridging through ten'],
      lessons: [
        {
          id: 's1m-add-sub',
          title: 'Adding and subtracting to 100',
          subtitle: 'Bonds, tens and bridging',
          objective: 'Add and subtract numbers within 100 using number bonds and mental strategies.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Number bond', meaning: 'A pair of numbers that make a target number, such as 7 + 3 = 10.' },
            { term: 'Sum', meaning: 'The answer when you add numbers together.' },
            { term: 'Difference', meaning: 'The answer when you subtract one number from another.' },
          ],
          flashcards: [
            fc('What number bond goes with 7 to make 10?', '3, because 7 + 3 = 10.'),
            fc('36 + 20 = ?', '56'),
            fc('47 + 25 = ?', '72'),
          ],
          pages: [
            pg('s1m-as-1', 'teach', 'Bonds and adding tens', {
              tutorLine: 'Hello! I am Felix. Number bonds and tens make adding and subtracting much easier. Let us try them together.',
              blocks: [
                p('A **number bond** is a pair of numbers that make a target. Bonds for 10 are very useful: 1 + 9, 2 + 8, 3 + 7, 4 + 6 and 5 + 5.'),
                eg('36 + 20', ['36 is 3 tens and 6 ones.', 'Add 2 more tens: 3 tens + 2 tens = 5 tens.', '5 tens and 6 ones make 56.'], '36 + 20 = 56'),
                eg('71 − 40', ['71 is 7 tens and 1 one.', 'Take away 4 tens: 7 tens − 4 tens = 3 tens.', '3 tens and 1 one make 31.'], '71 − 40 = 31'),
                key('To add or subtract a multiple of 10, change only the tens digit. The ones digit stays the same.', 'Tens trick'),
                tip('Say the tens out loud: thirty-six plus twenty is fifty-six.'),
              ],
            }),
            pg('s1m-as-2', 'example', 'Bridging through ten', {
              blocks: [
                p('When the ones add up to more than 10, split the second number so that you land on the next ten first. This is called **bridging through ten**.'),
                eg('47 + 25', ['47 + 20 = 67.', 'Now add 5. Split 5 into 3 and 2.', '67 + 3 = 70, then 70 + 2 = 72.'], '47 + 25 = 72'),
                eg('63 − 28', ['63 − 20 = 43.', 'Now subtract 8. Split 8 into 3 and 5.', '43 − 3 = 40, then 40 − 5 = 35.'], '63 − 28 = 35'),
                eg('35 + 28 = ? Check it', ['35 + 20 = 55, then 55 + 8 = 63.', 'Check by adding back: 63 − 28 = 35.'], '35 + 28 = 63'),
                tip('Always check a subtraction by adding your answer to the number you took away.'),
              ],
            }),
            pg('s1m-as-3', 'practice', 'Your turn', {
              questions: [
                num('s1m-as-p1', '36 + 20 = ?', 56, '3 tens + 2 tens = 5 tens, so 36 + 20 = 56. The ones digit does not change.', { hint: 'Change only the tens.' }),
                num('s1m-as-p2', '47 + 25 = ?', 72, '47 + 20 = 67, then 67 + 5 = 72.', { hint: 'Add 20 first, then 5.' }),
                num('s1m-as-p3', '63 − 28 = ?', 35, '63 − 20 = 43, then 43 − 8 = 35. Check: 35 + 28 = 63.', { hint: 'Subtract 20 first.' }),
                mcq('s1m-as-p4', 'Which pair makes 10?', ['7 and 3', '6 and 5', '8 and 1', '4 and 4'], 0, '7 + 3 = 10. The other pairs make 11, 9 and 8.'),
              ],
            }),
            pg('s1m-as-4', 'quiz', 'Check and recap', {
              questions: [
                fill('s1m-as-q1', '8 + [[1]] = 10', [['2']], '8 and 2 are a number bond for 10.'),
                num('s1m-as-q2', '52 + 30 = ?', 82, '5 tens + 3 tens = 8 tens, so 52 + 30 = 82.', { hint: 'Add the tens only.' }),
                num('s1m-as-q3', '71 − 40 = ?', 31, '7 tens − 4 tens = 3 tens, so 71 − 40 = 31.', { hint: 'Subtract the tens only.' }),
              ],
              blocks: [key('Add or subtract the tens first. Bridge through 10 by splitting the ones.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'First Level: Addition and subtraction checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          num('s1m-as-cp1', '27 + 30 = ?', 57, '2 tens + 3 tens = 5 tens, so 27 + 30 = 57.', { hint: 'Only the tens change.' }),
          num('s1m-as-cp2', '45 − 20 = ?', 25, '4 tens − 2 tens = 2 tens, so 45 − 20 = 25.', { hint: 'Only the tens change.' }),
          num('s1m-as-cp3', '38 + 24 = ?', 62, '38 + 20 = 58, then 58 + 4 = 62.', { hint: 'Add 20 first, then 4.' }),
          mcq('s1m-as-cp4', 'Sam has 54 stickers. He gives away 19. How many stickers are left?', ['35', '34', '36', '45'], 0, '54 − 19 = 35. Check: 35 + 19 = 54.'),
          fill('s1m-as-cp5', '[[1]] + 6 = 13', [['7']], '13 − 6 = 7, so 7 + 6 = 13.'),
        ],
      },
      booster: [
        num('s1m-as-b1', '24 + 40 = ?', 64, '2 tens + 4 tens = 6 tens, so 24 + 40 = 64.', { hint: 'Add the tens.' }),
        num('s1m-as-b2', '60 − 30 = ?', 30, '6 tens − 3 tens = 3 tens, so 60 − 30 = 30.'),
        tf('s1m-as-b3', 'When you add 10 to a number, the ones digit stays the same.', true, 'Adding 10 changes only the tens digit, so the ones digit does not change.'),
      ],
    },
    {
      id: 'sco-first-mult-div',
      title: 'Multiplication and division',
      strand: 'Number',
      yearHint: 'First Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Understand multiplication as equal groups and arrays, and use sharing to divide.',
      objectives: [
        'Understand multiplication as equal groups and arrays.',
        'Use simple division in sharing contexts.',
      ],
      skills: ['Equal groups', 'Arrays', '2, 5 and 10 times tables', 'Sharing equally'],
      lessons: [
        {
          id: 's1m-mult-div',
          title: 'Equal groups, arrays and sharing',
          subtitle: 'Multiplication and division come from groups',
          objective: 'Understand multiplication as equal groups and arrays, and use sharing to divide.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Equal groups', meaning: 'Groups that each have the same amount. 4 groups of 3 is equal groups.' },
            { term: 'Array', meaning: 'Items arranged in rows and columns, such as 3 rows of 5.' },
            { term: 'Multiply', meaning: 'Find the total in equal groups. 4 × 3 means 4 groups of 3.' },
            { term: 'Divide', meaning: 'Share a total into equal groups. 12 ÷ 3 means share 12 into 3 equal groups.' },
          ],
          flashcards: [
            fc('What does 4 × 3 mean?', '4 groups of 3, which makes 12.'),
            fc('What is 5 × 5?', '25'),
            fc('Share 12 sweets equally between 3 children. How many each?', '4 sweets each, because 3 × 4 = 12.'),
          ],
          pages: [
            pg('s1m-md-1', 'teach', 'Equal groups', {
              tutorLine: 'Hello again! Multiplication is a quick way to count equal groups. Let us see how it works.',
              blocks: [
                p('When groups all have the same amount, we call them **equal groups**. Multiplication tells you how many there are altogether.'),
                eg('4 groups of 3', ['There are 4 groups.', 'Each group has 3.', '4 groups of 3 means 4 × 3.', '3 + 3 + 3 + 3 = 12, so 4 × 3 = 12.'], '4 × 3 = 12'),
                p('We can count in 2s, 5s and 10s to help us. Counting in 5s goes 5, 10, 15, 20, 25, 30. Counting in 10s goes 10, 20, 30, 40, 50.'),
                key('Multiplication finds the total in equal groups. Division shares a total into equal groups. They are opposite operations.', 'Key idea'),
                tip('Look for the words “groups of” or “lots of”. They tell you it is a multiplication. The words “share equally” tell you it is a division.'),
              ],
            }),
            pg('s1m-md-2', 'example', 'Arrays and sharing', {
              blocks: [
                eg('An array with 3 rows of 5', ['There are 3 rows and 5 in each row.', '3 × 5 = 15.', 'Turn the array around: 5 rows of 3 also gives 15.', 'So 3 × 5 = 5 × 3 = 15.'], '15'),
                eg('Share 12 sweets equally between 3 children', ['We need 12 ÷ 3.', 'Think of a times-table fact: 3 × ? = 12.', '3 × 4 = 12.', 'So each child gets 4 sweets.'], '4 sweets each'),
                eg('How many legs do 5 cats have?', ['Each cat has 4 legs. That is 5 groups of 4.', '5 × 4 = 20.', 'Count in 4s: 4, 8, 12, 16, 20.'], '20 legs'),
                tip('A times-table fact helps you divide. If 5 × 4 = 20, then 20 ÷ 5 = 4 and 20 ÷ 4 = 5.'),
              ],
            }),
            pg('s1m-md-3', 'practice', 'Your turn', {
              questions: [
                mcq('s1m-md-p1', 'What is 3 × 4?', ['12', '7', '34', '9'], 0, '3 groups of 4 make 12. You can count in 4s: 4, 8, 12.'),
                num('s1m-md-p2', 'What is 5 × 5?', 25, '5 groups of 5 make 25. Count in 5s: 5, 10, 15, 20, 25.', { hint: 'Count in 5s five times.' }),
                num('s1m-md-p3', 'Share 12 sweets equally between 3 children. How many sweets does each child get?', 4, '12 ÷ 3 = 4, because 3 × 4 = 12.', { hint: 'Which number times 3 makes 12?' }),
                tf('s1m-md-p4', 'An array with 2 rows of 6 has the same total as 6 rows of 2.', true, '2 × 6 = 12 and 6 × 2 = 12, so both arrays have 12 altogether.'),
              ],
            }),
            pg('s1m-md-4', 'quiz', 'Check and recap', {
              questions: [
                fill('s1m-md-q1', '2 × 5 = [[1]]', [['10']], '2 groups of 5 make 10.'),
                num('s1m-md-q2', 'What is 10 × 3?', 30, '10 × 3 = 30. 3 tens make 30.', { hint: 'Count in 10s three times.' }),
                mcq('s1m-md-q3', 'Share 10 biscuits equally between 2 children. How many does each child get?', ['5', '2', '10', '8'], 0, '10 ÷ 2 = 5, because 2 × 5 = 10.'),
              ],
              blocks: [key('Multiplication is equal groups. Division shares equally. A times-table fact links the two.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'First Level: Multiplication and division checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          num('s1m-md-cp1', 'What is 2 × 8?', 16, '2 groups of 8 make 16. Count in 8s: 8, 16.', { hint: 'Double 8.' }),
          num('s1m-md-cp2', 'What is 5 × 4?', 20, '5 groups of 4 make 20. Count in 4s: 4, 8, 12, 16, 20.', { hint: 'Count in 4s five times.' }),
          num('s1m-md-cp3', 'What is 15 ÷ 5?', 3, '15 ÷ 5 = 3, because 5 × 3 = 15.', { hint: 'Which number times 5 makes 15?' }),
          mcq('s1m-md-cp4', 'There are 4 boxes. Each box holds 10 pencils. How many pencils are there altogether?', ['40', '14', '4', '30'], 0, '4 boxes of 10 means 4 × 10 = 40.'),
          tf('s1m-md-cp5', '5 × 3 = 3 × 5.', true, 'Both equal 15. Turning an array around does not change the total.'),
        ],
      },
      booster: [
        num('s1m-md-b1', 'What is 10 × 2?', 20, '10 × 2 = 20. 2 tens make 20.'),
        num('s1m-md-b2', 'What is 20 ÷ 2?', 10, '20 ÷ 2 = 10, because 2 × 10 = 20.', { hint: 'Which number times 2 makes 20?' }),
        mcq('s1m-md-b3', 'Which one shows 3 equal groups of 2?', ['2 + 2 + 2', '3 + 3', '3 + 2', '2 + 2 + 2 + 2'], 0, 'Three groups of 2 is 2 + 2 + 2 = 6, which is 3 × 2.'),
      ],
    },
    {
      id: 'sco-first-measure',
      title: 'Measurement and shape',
      strand: 'Measurement and geometry',
      yearHint: 'First Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Choose sensible units to measure length, mass and capacity, and recognise, name and describe common 2D and 3D shapes.',
      objectives: [
        'Measure and compare length, mass and capacity.',
        'Recognise, name and describe common 2D and 3D shapes.',
      ],
      skills: ['Choosing units', 'Measuring with rulers and scales', 'Naming 2D shapes', 'Naming 3D shapes'],
      lessons: [
        {
          id: 's1m-measure-shape',
          title: 'Measuring and naming shapes',
          subtitle: 'Units for measuring and shapes around us',
          objective: 'Choose suitable units to measure length, mass and capacity, and name common 2D and 3D shapes.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Centimetre', meaning: 'A small unit of length. A paper clip is about 3 centimetres long.' },
            { term: 'Metre', meaning: 'A longer unit of length. 1 metre = 100 centimetres.' },
            { term: 'Kilogram', meaning: 'A unit of mass. A bag of sugar has a mass of about 1 kilogram.' },
            { term: 'Litre', meaning: 'A unit of capacity. A large bottle of water holds about 1 litre.' },
          ],
          flashcards: [
            fc('How many sides does a pentagon have?', '5 sides'),
            fc('Which unit is best to measure the length of a classroom?', 'Metres'),
            fc('How many faces does a cube have?', '6 square faces'),
          ],
          pages: [
            pg('s1m-ms-1', 'teach', 'Tools for measuring', {
              tutorLine: 'Hello! Measuring helps us compare things. The important thing is to choose the right unit.',
              blocks: [
                p('We measure **length** with a ruler or a tape measure. Small lengths are measured in **centimetres** (cm). Longer lengths are measured in **metres** (m). 1 metre = 100 centimetres.'),
                p('We measure **mass** with a balance or scales, in **grams** (g) and **kilograms** (kg). Capacity is how much a container holds. We measure it in **millilitres** (ml) and **litres** (l).'),
                eg('Choose a sensible unit for each one', ['The length of your pencil: centimetres.', 'The length of a bus: metres.', 'The mass of a bag of apples: kilograms.', 'The capacity of a bottle of milk: litres.'], 'Match the unit to the size'),
                key('Use smaller units for small things and larger units for large things.', 'Good to know'),
                tip('A metre is about the width of a classroom door. A centimetre is about the width of your little finger.'),
              ],
            }),
            pg('s1m-ms-2', 'example', 'Naming and describing shapes', {
              blocks: [
                p('**2D shapes** are flat. We name them by their sides and corners.'),
                eg('Flat shapes', ['A triangle has 3 straight sides and 3 corners.', 'A square has 4 equal sides and 4 corners.', 'A rectangle has 4 sides and 4 corners. Opposite sides are equal.', 'A pentagon has 5 sides. A hexagon has 6 sides. A circle is completely round and has no corners.'], 'Count the sides to name a 2D shape'),
                p('**3D shapes** are solid. We can touch them. They have faces, edges and corners (vertices).'),
                eg('Solid shapes', ['A cube has 6 square faces.', 'A cuboid has 6 rectangular faces.', 'A sphere is completely round, like a ball.', 'A cylinder has two flat circular faces and a curved surface.'], 'Name the shape from its faces'),
                tip('A square is a flat shape. A cube is a solid shape like a dice. A dice has square faces. This helps you tell them apart.'),
              ],
            }),
            pg('s1m-ms-3', 'practice', 'Your turn', {
              questions: [
                mcq('s1m-ms-p1', 'How many sides does a pentagon have?', ['5', '4', '6', '3'], 0, '“Penta” means five. A pentagon has 5 straight sides.'),
                mcq('s1m-ms-p2', 'Which unit is best to measure the length of a classroom?', ['Metres', 'Centimetres', 'Grams', 'Litres'], 0, 'A classroom is several metres long, so metres are the best unit. Grams measure mass and litres measure capacity.'),
                fill('s1m-ms-p3', 'A triangle has [[1]] sides.', [['3']], 'A triangle has 3 straight sides and 3 corners.'),
                mcq('s1m-ms-p4', 'Which 3D shape has 6 square faces?', ['Cube', 'Sphere', 'Cylinder', 'Cone'], 0, 'A cube is a solid shape with 6 square faces, like a dice.'),
              ],
            }),
            pg('s1m-ms-4', 'quiz', 'Check and recap', {
              questions: [
                tf('s1m-ms-q1', 'A litre is a unit of capacity.', true, 'We use litres to measure how much a container holds.'),
                num('s1m-ms-q2', 'How many corners does a square have?', 4, 'A square has 4 corners, one at each vertex.', { hint: 'It is the same as the number of sides.' }),
                mcq('s1m-ms-q3', 'Which shape has no corners and is completely round?', ['Circle', 'Triangle', 'Square', 'Rectangle'], 0, 'A circle is completely round. It has no corners and no straight sides.'),
              ],
              blocks: [key('Choose the right unit for the size. Count sides and corners to name a 2D shape. Look at the faces to name a 3D shape.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'First Level: Measurement and shape checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('s1m-ms-cp1', 'How many sides does a hexagon have?', ['6', '5', '4', '8'], 0, '“Hexa” means six. A hexagon has 6 straight sides.'),
          mcq('s1m-ms-cp2', 'Which unit is best to measure the mass of a bag of apples?', ['Kilograms', 'Metres', 'Litres', 'Centimetres'], 0, 'Mass is measured in grams and kilograms. A bag of apples is measured in kilograms.'),
          fill('s1m-ms-cp3', '1 metre = [[1]] centimetres.', [['100']], 'There are 100 centimetres in 1 metre.'),
          num('s1m-ms-cp4', 'How many faces does a cube have?', 6, 'A cube has 6 square faces, like a dice.', { hint: 'Top, bottom and four sides.' }),
          tf('s1m-ms-cp5', 'A cuboid has 6 faces.', true, 'A cuboid has 6 rectangular faces.'),
        ],
      },
      booster: [
        mcq('s1m-ms-b1', 'Which unit is best to measure the mass of a pencil?', ['Grams', 'Kilograms', 'Litres', 'Metres'], 0, 'A pencil is light, so grams are the best unit. Kilograms are too big.'),
        num('s1m-ms-b2', 'How many sides does a quadrilateral have?', 4, 'A quadrilateral is any flat shape with 4 straight sides.'),
        fill('s1m-ms-b3', '100 centimetres = 1 [[1]].', [['metre', 'meter', 'm']], 'There are 100 centimetres in 1 metre.'),
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Second Level (P5–P7)                                                */
/* ------------------------------------------------------------------ */

export const scotlandSecondMathsFull: Course = course({
  id: 'scotland-second-maths',
  nation: 'scotland',
  stageId: 'scotland-second',
  subjectId: 'maths',
  title: 'Numeracy and Mathematics — Second Level',
  subtitle: 'Curriculum for Excellence · P5–P7',
  description: 'Upper primary numeracy and mathematics for Curriculum for Excellence Second Level: large numbers and rounding, fractions, decimals and percentages, the four operations, patterns and algebra, and information handling and probability.',
  tutorId: 'felix',
  yearHint: 'Second Level · P5–P7',
  sources: [CFE],
  topics: [
    {
      id: 'sco-second-number',
      title: 'Number and place value',
      strand: 'Number',
      yearHint: 'Second Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read, write and order whole numbers to 1,000,000, round numbers, and use negative numbers in context.',
      objectives: [
        'Read, write and order numbers to 1,000,000.',
        'Round numbers and use negative numbers in context.',
      ],
      skills: ['Place value to 1,000,000', 'Rounding', 'Negative numbers'],
      lessons: [
        {
          id: 's2m-large-numbers',
          title: 'Numbers to a million: place value, rounding and negatives',
          subtitle: 'Big numbers and temperatures below zero',
          objective: 'Use place value to 1,000,000, round whole numbers, and work with negative numbers on a number line.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Place value', meaning: 'The value of a digit based on its column. In 3,742 the 7 is in the hundreds column, so it is worth 700.' },
            { term: 'Rounding', meaning: 'Writing a number as the nearest useful value, such as 46,782 ≈ 47,000 to the nearest thousand.' },
            { term: 'Negative number', meaning: 'A number less than zero, such as −3. It sits to the left of zero on a number line.' },
          ],
          flashcards: [
            fc('What is the value of the digit 7 in 3,742?', '700, because it is in the hundreds column.'),
            fc('Round 46,782 to the nearest thousand.', '47,000'),
            fc('Which is warmer: −2 °C or −5 °C?', '−2 °C, because it is closer to zero.'),
          ],
          pages: [
            pg('s2m-ln-1', 'teach', 'Place value up to a million', {
              tutorLine: 'Hello! I am Felix. Big numbers follow the same place value pattern as small ones. Each column is ten times bigger than the column on its right.',
              blocks: [
                p('We read big numbers in groups of three digits. The columns from right to left are: ones, tens, hundreds, thousands, ten thousands, hundred thousands, millions.'),
                eg('What does the digit 7 mean in 472,305?', ['Write the digits in columns: 4 hundred thousands, 7 ten thousands, 2 thousands, 3 hundreds, 0 tens, 5 ones.', 'The 7 is in the ten thousands column.', 'It is worth 7 ten thousands = 70,000.'], '70,000'),
                eg('Order 250,816 and 205,816', ['Compare the hundred thousands first: both have 2.', 'Compare the ten thousands: 5 is more than 0.', 'So 250,816 is greater than 205,816.'], '250,816 > 205,816'),
                key('Each column is 10 times bigger than the column on its right. Compare the biggest column first when you order numbers.', 'Place value'),
                tip('Use commas to separate thousands: 472,305. It makes big numbers easier to read.'),
              ],
            }),
            pg('s2m-ln-2', 'example', 'Rounding and negative numbers', {
              blocks: [
                p('To **round** a number, look at the digit to the right of the place you are rounding to. If it is 5 or more, round up. If it is less than 5, keep the digit the same.'),
                eg('Round 46,782 to the nearest thousand', ['The thousands digit is 6, worth 6,000.', 'Look at the hundreds digit: 7. It is 5 or more, so round up.', 'The 6 thousands becomes 7 thousands: 47,000.'], '46,782 ≈ 47,000'),
                eg('Negative numbers: temperatures', ['At 6 am the temperature was −3 °C. By noon it was 5 °C.', 'From −3 to 0 is 3 degrees.', 'From 0 to 5 is 5 degrees.', 'Total rise = 3 + 5 = 8 °C.'], '8 °C'),
                eg('Round 58,364 to the nearest hundred', ['The hundreds digit is 3.', 'Look at the tens digit: 6. It is 5 or more, so round up.', 'The 3 hundreds becomes 4 hundreds: 58,400.'], '58,400'),
                tip('On a number line, negative numbers go to the left of zero. The further left a number is, the smaller it is.'),
              ],
            }),
            pg('s2m-ln-3', 'practice', 'Your turn', {
              questions: [
                mcq('s2m-ln-p1', 'What is the value of the digit 7 in 3,742?', ['700', '7', '70', '7,000'], 0, 'The 7 is in the hundreds column, so it is worth 700.'),
                num('s2m-ln-p2', 'Round 58,364 to the nearest thousand.', 58000, 'The hundreds digit is 3, which is less than 5, so keep the 8 thousands: 58,000.', { hint: 'Look at the hundreds digit.' }),
                mcq('s2m-ln-p3', 'Round 6,850 to the nearest hundred.', ['6,900', '6,800', '7,000', '6,850'], 0, 'The tens digit is 5, so round the hundreds digit up from 8 to 9: 6,900.'),
                num('s2m-ln-p4', 'The temperature rises from −4 °C to 3 °C. By how many degrees does it rise?', 7, 'From −4 to 0 is 4 degrees, and from 0 to 3 is 3 degrees. 4 + 3 = 7 degrees.', { unit: '°C', hint: 'Count up to zero first.' }),
              ],
            }),
            pg('s2m-ln-4', 'quiz', 'Check and recap', {
              questions: [
                fill('s2m-ln-q1', 'In 250,816 the digit 5 is worth [[1]].', [['50000', '50,000']], 'The 5 is in the ten thousands column, so it is worth 5 ten thousands = 50,000.'),
                num('s2m-ln-q2', 'Round 12,431 to the nearest hundred.', 12400, 'The tens digit is 3, which is less than 5, so keep the 4 hundreds: 12,400.', { hint: 'Look at the tens digit.' }),
                mcq('s2m-ln-q3', 'Which number is greater than −2?', ['1', '−5', '−10', '−3'], 0, 'On a number line, 1 is to the right of −2, so 1 > −2. The other numbers are to the left of −2.'),
              ],
              blocks: [key('Compare the biggest column first. Round by looking at the next digit to the right. Negative numbers sit left of zero.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Second Level: Number and place value checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('s2m-ln-cp1', 'What is the value of the digit 4 in 140,903?', ['40,000', '4,000', '400', '4'], 0, 'The 4 is in the ten thousands column, so it is worth 4 ten thousands = 40,000.'),
          num('s2m-ln-cp2', 'Round 3,678 to the nearest hundred.', 3700, 'The tens digit is 7, which is 5 or more, so round the 6 hundreds up to 7: 3,700.', { hint: 'Look at the tens digit.' }),
          num('s2m-ln-cp3', 'Round 89,412 to the nearest thousand.', 89000, 'The hundreds digit is 4, which is less than 5, so keep the 9 thousands: 89,000.', { hint: 'Look at the hundreds digit.' }),
          mcq('s2m-ln-cp4', 'Which temperature is the warmest?', ['−1 °C', '−6 °C', '−10 °C', '−3 °C'], 0, '−1 °C is closest to zero, so it is the warmest of these temperatures.'),
          fill('s2m-ln-cp5', '6,000 + 300 + 20 + 5 = [[1]].', [['6325', '6,325']], '6 thousands, 3 hundreds, 2 tens and 5 ones make 6,325.'),
        ],
      },
      booster: [
        mcq('s2m-ln-b1', 'What is the value of the digit 8 in 48,120?', ['8,000', '800', '80,000', '80'], 0, 'The 8 is in the thousands column, so it is worth 8,000.'),
        num('s2m-ln-b2', 'Round 2,738 to the nearest ten.', 2740, 'The ones digit is 8, so round the 3 tens up to 4 tens: 2,740.', { hint: 'Look at the ones digit.' }),
        num('s2m-ln-b3', 'The temperature rises from −5 °C to 2 °C. By how many degrees does it rise?', 7, 'From −5 to 0 is 5 degrees, and from 0 to 2 is 2 degrees. 5 + 2 = 7 degrees.', { unit: '°C' }),
      ],
    },
    {
      id: 'sco-second-fractions',
      title: 'Fractions, decimals and percentages',
      strand: 'Number',
      yearHint: 'Second Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use fractions, decimal fractions and percentages in everyday contexts and find simple equivalent forms.',
      objectives: [
        'Use fractions, decimal fractions and percentages in everyday contexts.',
        'Find simple equivalent forms.',
      ],
      skills: ['Equivalent fractions', 'Fractions to decimals', 'Decimals to percentages', 'Percentages of amounts'],
      lessons: [
        {
          id: 's2m-fractions-decimals-percent',
          title: 'Fractions, decimals and percentages',
          subtitle: 'Three ways to write the same amount',
          objective: 'Convert between simple fractions, decimals and percentages, and find simple percentages of amounts.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Numerator', meaning: 'The top number of a fraction. In 3/4, the numerator is 3.' },
            { term: 'Denominator', meaning: 'The bottom number of a fraction. In 3/4, the denominator is 4.' },
            { term: 'Equivalent', meaning: 'Equal in value. 1/2, 2/4 and 5/10 are equivalent fractions.' },
            { term: 'Percentage', meaning: 'A part out of 100. 60% means 60 out of every 100.' },
          ],
          flashcards: [
            fc('Write 3/4 as a decimal.', '0.75'),
            fc('Write 0.6 as a percentage.', '60%'),
            fc('What is 25% of 60?', '15'),
          ],
          pages: [
            pg('s2m-fdp-1', 'teach', 'Fractions, decimals and percentages', {
              tutorLine: 'Hello! I am Felix. Fractions, decimals and percentages are three ways to describe part of a whole. Let us learn how to switch between them.',
              blocks: [
                p('A fraction has a **numerator** on top and a **denominator** on the bottom. The fraction 1/2 means 1 ÷ 2.'),
                p('**Equivalent fractions** have the same value. Multiply the numerator and the denominator by the same number to make an equivalent fraction: 1/2 = 2/4 = 5/10.'),
                eg('Write 3/4 as a decimal', ['3/4 means 3 ÷ 4.', '3 ÷ 4 = 0.75.', 'So 3/4 = 0.75.'], '0.75'),
                eg('Write 0.6 as a percentage', ['Percent means “out of 100”.', '0.6 = 6 tenths = 60 hundredths = 60%.', 'Shortcut: multiply the decimal by 100.'], '60%'),
                key('Fraction to decimal: divide the numerator by the denominator. Decimal to percentage: multiply by 100.', 'Conversions'),
                tip('Useful ones to remember: 1/2 = 0.5 = 50%, 1/4 = 0.25 = 25%, 1/10 = 0.1 = 10% and 1/5 = 0.2 = 20%.'),
              ],
            }),
            pg('s2m-fdp-2', 'example', 'Finding a percentage of an amount', {
              blocks: [
                eg('Find 25% of 60', ['25% = 1/4.', '60 ÷ 4 = 15.', 'So 25% of 60 is 15.'], '15'),
                eg('Find 10% of 80', ['10% = 1/10.', '80 ÷ 10 = 8.', 'So 10% of 80 is 8.'], '8'),
                eg('Find 20% of 45', ['20% = 2 × 10%.', '10% of 45 is 45 ÷ 10 = 4.5.', '20% of 45 = 2 × 4.5 = 9.'], '9'),
                tip('To find 1%, divide by 100. To find 10%, divide by 10. Then build other percentages, such as 20% = 2 × 10%.'),
              ],
            }),
            pg('s2m-fdp-3', 'practice', 'Your turn', {
              questions: [
                fill('s2m-fdp-p1', '3/4 as a decimal is [[1]].', [['0.75']], '3 ÷ 4 = 0.75.'),
                mcq('s2m-fdp-p2', 'Which fraction is equivalent to 1/2?', ['4/8', '2/6', '3/5', '1/4'], 0, 'Multiply the numerator and denominator of 1/2 by 4: 4/8.'),
                num('s2m-fdp-p3', 'What is 25% of 80?', 20, '25% = 1/4, and 80 ÷ 4 = 20.', { hint: '25% is the same as one quarter.' }),
                fill('s2m-fdp-p4', '0.35 as a percentage is [[1]]%.', [['35']], 'Multiply the decimal by 100: 0.35 × 100 = 35.'),
              ],
            }),
            pg('s2m-fdp-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('s2m-fdp-q1', 'Which is the largest: 0.7, 1/2, 60% or 0.65?', ['0.7', '1/2', '60%', '0.65'], 0, 'Write them all as decimals: 1/2 = 0.5, 60% = 0.6, and 0.7 and 0.65 are already decimals. 0.7 is the largest.'),
                num('s2m-fdp-q2', 'What is 10% of 250?', 25, '10% = 1/10, and 250 ÷ 10 = 25.', { hint: 'Divide by 10.' }),
                fill('s2m-fdp-q3', '2/5 as a decimal is [[1]].', [['0.4']], '2 ÷ 5 = 0.4.'),
              ],
              blocks: [key('Fraction to decimal: divide top by bottom. Decimal to percentage: multiply by 100. 10% is a tenth and 25% is a quarter.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Second Level: Fractions, decimals and percentages checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('s2m-fdp-cp1', 'Which fraction is equivalent to 2/3?', ['4/6', '3/4', '2/5', '1/3'], 0, 'Multiply the numerator and denominator of 2/3 by 2: 4/6.'),
          num('s2m-fdp-cp2', 'What is 50% of 46?', 23, '50% = 1/2, and 46 ÷ 2 = 23.', { hint: '50% is half.' }),
          fill('s2m-fdp-cp3', '0.09 as a percentage is [[1]]%.', [['9']], 'Multiply by 100: 0.09 × 100 = 9.'),
          mcq('s2m-fdp-cp4', 'Which value is the smallest?', ['45%', '0.5', '1/2', '0.48'], 0, '0.5 = 1/2. In decimals, 45% = 0.45, which is smaller than 0.48 and 0.5.'),
          num('s2m-fdp-cp5', 'What is 20% of 150?', 30, '10% of 150 is 15, so 20% is 2 × 15 = 30.', { hint: 'Find 10% first, then double it.' }),
        ],
      },
      booster: [
        fill('s2m-fdp-b1', '1/4 as a decimal is [[1]].', [['0.25']], '1 ÷ 4 = 0.25.'),
        num('s2m-fdp-b2', 'What is 10% of 90?', 9, '10% = 1/10, and 90 ÷ 10 = 9.', { hint: 'Divide by 10.' }),
        mcq('s2m-fdp-b3', 'Which value is equal to 0.5?', ['50%', '5%', '1/5', '0.05'], 0, '0.5 × 100 = 50%, so 0.5 and 50% are equal. 1/5 = 0.2.'),
      ],
    },
    {
      id: 'sco-second-four-ops',
      title: 'The four operations',
      strand: 'Number',
      yearHint: 'Second Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use efficient written methods to add, subtract, multiply and divide, and solve problems with more than one step.',
      objectives: [
        'Use efficient written methods to add, subtract, multiply and divide.',
        'Solve problems with more than one step.',
      ],
      skills: ['Column addition and subtraction', 'Short multiplication', 'Order of operations', 'Multi-step problems'],
      lessons: [
        {
          id: 's2m-four-ops',
          title: 'Written methods and multi-step problems',
          subtitle: 'Columns, carrying and exchanging',
          objective: 'Use column methods for addition and subtraction, short multiplication, and the correct order of operations in multi-step problems.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Column method', meaning: 'Writing numbers one above the other so that ones, tens and hundreds line up.' },
            { term: 'Carrying', meaning: 'Moving a ten or a hundred into the next column when a column adds up to 10 or more.' },
            { term: 'Exchanging', meaning: 'Borrowing from the next column when a digit is too small to subtract from.' },
            { term: 'Product', meaning: 'The answer to a multiplication.' },
          ],
          flashcards: [
            fc('What is 362 + 279?', '641'),
            fc('What is 503 − 178?', '325'),
            fc('What is 3 + 4 × 5?', '23, because you multiply first.'),
          ],
          pages: [
            pg('s2m-fo-1', 'teach', 'Column addition and subtraction', {
              tutorLine: 'Hello! I am Felix. For big numbers, line up the columns. Then work from right to left: ones first, then tens, then hundreds.',
              blocks: [
                p('In the **column method**, write the numbers one above the other so that ones line up with ones, tens with tens, and hundreds with hundreds.'),
                eg('362 + 279', ['Add the ones: 2 + 9 = 11. Write 1 in the ones column and carry 1 ten.', 'Add the tens: 6 + 7 + 1 = 14. Write 4 in the tens column and carry 1 hundred.', 'Add the hundreds: 3 + 2 + 1 = 6.', 'Total = 641.'], '641'),
                eg('503 − 178', ['Ones: 3 − 8 cannot be done, so exchange from the tens. There are 0 tens, so exchange 1 hundred for 10 tens: 503 becomes 4 hundreds, 9 tens and 13 ones.', 'Ones: 13 − 8 = 5.', 'Tens: 9 − 7 = 2.', 'Hundreds: 4 − 1 = 3.', 'Answer = 325.'], '325'),
                key('Always line up the columns. Add or subtract the ones first, then the tens, then the hundreds.', 'Column methods'),
                tip('Check a subtraction by adding your answer to the number you took away: 325 + 178 = 503.'),
              ],
            }),
            pg('s2m-fo-2', 'example', 'Short multiplication and order of operations', {
              blocks: [
                eg('246 × 3', ['246 is 200 + 40 + 6.', '200 × 3 = 600.', '40 × 3 = 120.', '6 × 3 = 18.', '600 + 120 + 18 = 738.'], '738'),
                eg('3 + 4 × 5', ['Multiply first: 4 × 5 = 20.', 'Then add: 3 + 20 = 23.'], '23'),
                eg('(10 + 2) × 4', ['Brackets first: 10 + 2 = 12.', 'Then multiply: 12 × 4 = 48.'], '48'),
                tip('Multiply and divide before you add and subtract, unless brackets tell you to do something first.'),
              ],
            }),
            pg('s2m-fo-3', 'practice', 'Your turn', {
              questions: [
                num('s2m-fo-p1', 'What is 256 + 378?', 634, 'Add the ones: 6 + 8 = 14 (write 4, carry 1). Tens: 5 + 7 + 1 = 13 (write 3, carry 1). Hundreds: 2 + 3 + 1 = 6. So 256 + 378 = 634.', { hint: 'Line up the columns and add the ones first.' }),
                num('s2m-fo-p2', 'What is 402 − 157?', 245, '402 − 157 = 245. Check: 245 + 157 = 402.', { hint: 'Exchange 1 hundred for 10 tens, then 1 ten for 10 ones.' }),
                num('s2m-fo-p3', 'What is 134 × 4?', 536, '100 × 4 = 400, 30 × 4 = 120 and 4 × 4 = 16. 400 + 120 + 16 = 536.', { hint: 'Multiply each digit by 4, then add.' }),
                mcq('s2m-fo-p4', 'What is 2 + 3 × 4?', ['14', '20', '24', '9'], 0, 'Multiply first: 3 × 4 = 12. Then add 2: 12 + 2 = 14.'),
              ],
            }),
            pg('s2m-fo-4', 'quiz', 'Check and recap', {
              questions: [
                num('s2m-fo-q1', 'What is 357 − 189?', 168, '357 − 189 = 168. Check: 168 + 189 = 357.', { hint: 'Use the column method with exchanging.' }),
                num('s2m-fo-q2', 'What is 76 × 5?', 380, '70 × 5 = 350 and 6 × 5 = 30. 350 + 30 = 380.', { hint: 'Split 76 into 70 and 6.' }),
                mcq('s2m-fo-q3', 'What is (12 − 4) × 3?', ['24', '8', '36', '12'], 0, 'Brackets first: 12 − 4 = 8. Then 8 × 3 = 24.'),
              ],
              blocks: [key('Line up the columns. Multiply and divide before adding and subtracting. Do brackets first.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Second Level: The four operations checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          num('s2m-fo-cp1', 'What is 468 + 275?', 743, '468 + 275 = 743. Ones: 8 + 5 = 13 (write 3, carry 1). Tens: 6 + 7 + 1 = 14 (write 4, carry 1). Hundreds: 4 + 2 + 1 = 7.', { hint: 'Use the column method.' }),
          num('s2m-fo-cp2', 'What is 600 − 236?', 364, '600 − 236 = 364. Check: 364 + 236 = 600.', { hint: 'Exchange 1 hundred for 10 tens.' }),
          num('s2m-fo-cp3', 'What is 148 × 3?', 444, '100 × 3 = 300, 40 × 3 = 120 and 8 × 3 = 24. 300 + 120 + 24 = 444.', { hint: 'Split 148 into 100, 40 and 8.' }),
          mcq('s2m-fo-cp4', 'What is 5 + 2 × 6?', ['17', '42', '30', '13'], 0, 'Multiply first: 2 × 6 = 12. Then add 5: 12 + 5 = 17.'),
          num('s2m-fo-cp5', 'A school buys 4 boxes of pencils. Each box has 36 pencils. How many pencils are there altogether?', 144, '4 × 36 = 144 (4 × 30 = 120 and 4 × 6 = 24). There are 144 pencils.', { hint: 'Use short multiplication: 36 × 4.' }),
        ],
      },
      booster: [
        num('s2m-fo-b1', 'What is 199 + 205?', 404, '199 + 205 = 404. Count on: 205 + 200 = 405, then take 1 away to make 404.', { hint: 'Add 200, then adjust.' }),
        num('s2m-fo-b2', 'What is 72 ÷ 6?', 12, '72 ÷ 6 = 12, because 6 × 12 = 72.', { hint: 'Which number times 6 makes 72?' }),
        tf('s2m-fo-b3', 'You always add before you multiply.', false, 'You multiply before you add, unless brackets tell you otherwise. For example, 2 + 3 × 4 = 14.'),
      ],
    },
    {
      id: 'sco-second-algebra',
      title: 'Patterns and algebra',
      strand: 'Algebra',
      yearHint: 'Second Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Describe patterns and sequences, use function machines, and solve simple equations.',
      objectives: [
        'Use simple equations and expressions to describe patterns.',
        'Explore sequences and function machines.',
      ],
      skills: ['Sequences', 'Function machines', 'Working backwards', 'Solving simple equations'],
      lessons: [
        {
          id: 's2m-patterns-algebra',
          title: 'Patterns, function machines and equations',
          subtitle: 'Finding rules and missing numbers',
          objective: 'Find the rule for a sequence or function machine, work backwards, and solve simple equations.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sequence', meaning: 'A list of numbers that follow a rule, such as 5, 9, 13, 17.' },
            { term: 'Term', meaning: 'One number in a sequence.' },
            { term: 'Function machine', meaning: 'A box that changes an input number into an output number using a rule.' },
            { term: 'Equation', meaning: 'A statement that two things are equal, such as x + 7 = 15.' },
          ],
          flashcards: [
            fc('What is the next term in 5, 9, 13, 17?', '21, because the rule is add 4.'),
            fc('Solve x + 7 = 15.', 'x = 8'),
            fc('Solve 4n = 28.', 'n = 7'),
          ],
          pages: [
            pg('s2m-pa-1', 'teach', 'Sequences and function machines', {
              tutorLine: 'Hello! I am Felix. Patterns are everywhere in maths. Once you find the rule, you can predict the next number.',
              blocks: [
                p('A **sequence** is a list of numbers that follow a rule. To find the rule, look at how much the numbers change each time.'),
                eg('Sequence 5, 9, 13, 17, ...', ['9 − 5 = 4.', '13 − 9 = 4.', '17 − 13 = 4.', 'The rule is add 4, so the next term is 17 + 4 = 21.'], '21'),
                p('A **function machine** changes an input into an output. For example: input → × 3 → + 2 → output.'),
                eg('Function machine: × 3 then + 2. What is the output for input 5?', ['5 × 3 = 15.', '15 + 2 = 17.', 'So the output is 17.'], '17'),
                key('Find the rule by comparing one term with the next. A function machine applies each step in order.', 'Key idea'),
                tip('Always check the rule on more than one pair of numbers. For 5, 9, 13, 17 the rule “add 4” works every time.'),
              ],
            }),
            pg('s2m-pa-2', 'example', 'Working backwards and solving equations', {
              blocks: [
                eg('Function machine: × 3 then + 2. The output is 20. What was the input?', ['Work backwards and undo each step.', 'Undo + 2: 20 − 2 = 18.', 'Undo × 3: 18 ÷ 3 = 6.', 'Check: 6 × 3 = 18, then 18 + 2 = 20.'], '6'),
                eg('Solve x + 7 = 15', ['x + 7 = 15.', 'Subtract 7 from both sides: x = 15 − 7.', 'x = 8.'], 'x = 8'),
                eg('Solve 4n = 28', ['4n means 4 × n.', 'Divide both sides by 4: n = 28 ÷ 4.', 'n = 7.'], 'n = 7'),
                tip('An equation is like a balance. Do the same thing to both sides to keep it balanced.'),
              ],
            }),
            pg('s2m-pa-3', 'practice', 'Your turn', {
              questions: [
                num('s2m-pa-p1', 'What is the next term in the sequence 3, 7, 11, 15, ...?', 19, 'The sequence goes up by 4 each time (7 − 3 = 4, 11 − 7 = 4). So the next term is 15 + 4 = 19.', { hint: 'Find the difference between terms.' }),
                num('s2m-pa-p2', 'A function machine multiplies by 2 and then adds 5. What is the output when the input is 6?', 17, '6 × 2 = 12, then 12 + 5 = 17.', { hint: 'Multiply first, then add.' }),
                num('s2m-pa-p3', 'Solve x + 9 = 14.', 5, 'Subtract 9 from both sides: x = 14 − 9 = 5.', { hint: 'Subtract 9.' }),
                fill('s2m-pa-p4', 'If 5n = 35, then n = [[1]].', [['7']], 'Divide both sides by 5: 35 ÷ 5 = 7.'),
              ],
            }),
            pg('s2m-pa-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('s2m-pa-q1', 'Which rule describes the sequence 2, 6, 10, 14, ...?', ['Add 4 each time', 'Add 2 each time', 'Multiply by 3', 'Add 6 each time'], 0, '6 − 2 = 4, 10 − 6 = 4 and 14 − 10 = 4, so the rule is add 4.'),
                num('s2m-pa-q2', 'A function machine multiplies by 4 and then subtracts 1. What is the output when the input is 3?', 11, '3 × 4 = 12, then 12 − 1 = 11.', { hint: 'Multiply first.' }),
                num('s2m-pa-q3', 'Solve y − 4 = 10.', 14, 'Add 4 to both sides: y = 10 + 4 = 14.', { hint: 'Undo the subtraction.' }),
              ],
              blocks: [key('Find the rule from the pattern. Work backwards by undoing each step. Keep an equation balanced.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Second Level: Patterns and algebra checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          num('s2m-pa-cp1', 'What is the next term in the sequence 1, 5, 9, 13, ...?', 17, 'The rule is add 4, so 13 + 4 = 17.', { hint: 'Find the difference between terms.' }),
          num('s2m-pa-cp2', 'A function machine multiplies by 5 and then adds 3. What is the output when the input is 4?', 23, '4 × 5 = 20, then 20 + 3 = 23.', { hint: 'Multiply first.' }),
          num('s2m-pa-cp3', 'Solve m + 12 = 20.', 8, 'Subtract 12 from both sides: m = 20 − 12 = 8.', { hint: 'Subtract 12.' }),
          num('s2m-pa-cp4', 'Solve 6n = 42.', 7, 'Divide both sides by 6: n = 42 ÷ 6 = 7.', { hint: 'Divide by 6.' }),
          mcq('s2m-pa-cp5', 'A function machine is × 3 then + 2. The output is 26. What was the input?', ['8', '9', '10', '6'], 0, 'Work backwards: 26 − 2 = 24, then 24 ÷ 3 = 8. Check: 8 × 3 = 24, then 24 + 2 = 26.'),
        ],
      },
      booster: [
        num('s2m-pa-b1', 'What is the next term in 10, 20, 30, ...?', 40, 'The rule is add 10, so 30 + 10 = 40.'),
        num('s2m-pa-b2', 'Solve a + 5 = 11.', 6, 'Subtract 5 from both sides: a = 11 − 5 = 6.', { hint: 'Subtract 5.' }),
        tf('s2m-pa-b3', 'Working backwards undoes each step of a function machine.', true, 'To find the input, undo the steps in reverse order: undo the last step first.'),
      ],
    },
    {
      id: 'sco-second-data',
      title: 'Information handling and probability',
      strand: 'Data and probability',
      yearHint: 'Second Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Collect, organise and display data, use averages and spread, and discuss chance on the probability scale.',
      objectives: [
        'Collect, organise and display data using charts and graphs.',
        'Interpret data and discuss chance.',
      ],
      skills: ['Reading charts', 'Mean, mode and range', 'Probability scale', 'Simple probability'],
      lessons: [
        {
          id: 's2m-data-probability',
          title: 'Charts, averages and chance',
          subtitle: 'Making sense of data and probability',
          objective: 'Find the mean, mode and range of a small data set, and calculate simple probabilities.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mean', meaning: 'Add all the values and divide by how many there are. It is one type of average.' },
            { term: 'Mode', meaning: 'The value that appears most often in a data set.' },
            { term: 'Range', meaning: 'The difference between the highest and lowest values.' },
            { term: 'Probability', meaning: 'A number from 0 to 1 that says how likely an event is. 0 means impossible and 1 means certain.' },
          ],
          flashcards: [
            fc('How do you find the mean?', 'Add all the values and divide by how many there are.'),
            fc('Find the mean of 4, 6, 6, 8, 10.', '6.8, because 34 ÷ 5 = 6.8'),
            fc('What is the probability of rolling a 6 on a fair dice?', '1/6'),
          ],
          pages: [
            pg('s2m-dp-1', 'teach', 'Reading charts and finding averages', {
              tutorLine: 'Hello! I am Felix. Data tells a story. Averages help us describe the middle of the data, and the range tells us how spread out it is.',
              blocks: [
                p('Bar charts and line graphs display data. On a bar chart, the height of each bar shows its **frequency**, which is how many times something happened. On a line graph, the line shows how a value changes over time.'),
                eg('Scores in a quiz: 4, 6, 6, 8, 10. Find the mean.', ['Add the values: 4 + 6 + 6 + 8 + 10 = 34.', 'There are 5 values, so divide by 5: 34 ÷ 5 = 6.8.', 'The mean is 6.8.'], '6.8'),
                p('The **mode** is the value that appears most often. In 4, 6, 6, 8, 10 the mode is 6. The **range** is the highest value minus the lowest value: 10 − 4 = 6.'),
                key('Mean = total ÷ how many. Mode = most common value. Range = highest − lowest.', 'Averages and range'),
                tip('The mean does not have to be one of the values in the data. Here the mean is 6.8, but nobody scored 6.8.'),
              ],
            }),
            pg('s2m-dp-2', 'example', 'Chance and the probability scale', {
              blocks: [
                p('**Probability** is measured on a scale from 0 to 1. An event with probability 0 is impossible. An event with probability 1 is certain. Probabilities can be written as fractions, decimals or percentages.'),
                eg('A bag has 3 red and 2 blue counters. What is the probability of picking a red counter?', ['There are 3 + 2 = 5 counters altogether.', '3 of them are red.', 'Probability = 3/5 = 0.6.'], '3/5 or 0.6'),
                eg('What is the probability of rolling a 6 on a fair six-sided dice?', ['A dice has 6 equally likely outcomes: 1, 2, 3, 4, 5 and 6.', 'Only 1 outcome is a 6.', 'Probability = 1/6.'], '1/6'),
                eg('Put these events on the probability scale: impossible, unlikely, even chance, likely, certain', ['Impossible: probability 0.', 'Unlikely: closer to 0 than to 1.', 'Even chance: probability 1/2.', 'Likely: closer to 1 than to 0.', 'Certain: probability 1.'], 'A scale from 0 to 1'),
                tip('Always check that you have counted all the possible outcomes for the bottom of the fraction.'),
              ],
            }),
            pg('s2m-dp-3', 'practice', 'Your turn', {
              questions: [
                num('s2m-dp-p1', 'Find the mean of 2, 5, 5 and 8.', 5, 'Add: 2 + 5 + 5 + 8 = 20. There are 4 values, so 20 ÷ 4 = 5.', { hint: 'Add, then divide by 4.' }),
                mcq('s2m-dp-p2', 'What is the mode of 3, 7, 7, 9, 4?', ['7', '3', '9', '6'], 0, '7 appears more often than any other value: it appears twice.'),
                mcq('s2m-dp-p3', 'A fair dice is rolled once. What is the probability of rolling an even number?', ['1/2', '1/6', '1/3', '2/3'], 0, 'The even numbers are 2, 4 and 6. That is 3 of the 6 outcomes, so 3/6 = 1/2.'),
                num('s2m-dp-p4', 'What is the range of 4, 9, 2, 11 and 6?', 9, 'Highest − lowest = 11 − 2 = 9.', { hint: 'Subtract the smallest from the largest.' }),
              ],
            }),
            pg('s2m-dp-4', 'quiz', 'Check and recap', {
              questions: [
                fill('s2m-dp-q1', 'A probability scale runs from 0 to [[1]].', [['1']], '0 means impossible and 1 means certain.'),
                num('s2m-dp-q2', 'Find the mean of 10, 20 and 30.', 20, '10 + 20 + 30 = 60, and 60 ÷ 3 = 20.', { hint: 'Add the three values and divide by 3.' }),
                tf('s2m-dp-q3', 'A probability can be greater than 1.', false, 'Probabilities are always between 0 and 1.'),
              ],
              blocks: [key('Mean = total ÷ how many. Mode = most common. Range = highest − lowest. Probability is between 0 and 1.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Second Level: Information handling and probability checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          num('s2m-dp-cp1', 'Find the mean of 4, 8, 6 and 10.', 7, '4 + 8 + 6 + 10 = 28, and 28 ÷ 4 = 7.', { hint: 'Add, then divide by 4.' }),
          mcq('s2m-dp-cp2', 'What is the mode of 2, 4, 4, 4, 5 and 6?', ['4', '2', '6', '5'], 0, '4 appears three times, more than any other value.'),
          num('s2m-dp-cp3', 'What is the range of 15, 8, 21 and 12?', 13, 'Highest − lowest = 21 − 8 = 13.', { hint: 'Subtract the smallest from the largest.' }),
          mcq('s2m-dp-cp4', 'A bag has 2 blue and 3 green counters. What is the probability of picking a blue counter?', ['2/5', '3/5', '2/3', '1/5'], 0, 'There are 2 + 3 = 5 counters, and 2 of them are blue, so the probability is 2/5.'),
          fill('s2m-dp-cp5', 'A probability of [[1]] means an event is certain to happen.', [['1']], 'Probability 1 means the event is certain.'),
        ],
      },
      booster: [
        num('s2m-dp-b1', 'Find the mean of 3 and 7.', 5, '3 + 7 = 10, and 10 ÷ 2 = 5.', { hint: 'Add, then divide by 2.' }),
        mcq('s2m-dp-b2', 'What is the probability of getting a head when you flip a fair coin?', ['1/2', '1/4', '1', '0'], 0, 'A coin has 2 equally likely outcomes, head and tail. One of them is a head, so the probability is 1/2.'),
        tf('s2m-dp-b3', 'Probability can be written as a fraction.', true, 'Probability can be written as a fraction, a decimal or a percentage. For example, 1/2 = 0.5 = 50%.'),
      ],
    },
  ],
});
