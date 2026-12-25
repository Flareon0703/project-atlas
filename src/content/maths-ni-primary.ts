import { course, eg, fc, fill, key, mcq, num, ol, order, p, pg, REVIEW_DATE, table, tf, tip, ul, vocab, warn, written } from './builders';
import type { Course } from './types';

const NI_CURRICULUM = 'https://ccea.org.uk/curriculum/overview';

/* ------------------------------------------------------------------ */
/* Key Stage 1 (P3–P4): Mathematics and Numeracy                      */
/* ------------------------------------------------------------------ */

export const niKs1MathsFull: Course = course({
  id: 'ni-ks1-maths',
  nation: 'ni',
  stageId: 'ni-ks1',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Key Stage 1',
  subtitle: 'Northern Ireland Curriculum · P3–P4',
  group: 'Mathematics and Numeracy',
  description: 'Early number, shape and measures for Key Stage 1, mapped to the Northern Ireland Curriculum. Count with tens and ones, add and subtract within 100, and explore shapes, measures and pictograms.',
  tutorId: 'felix',
  yearHint: 'P3–P4',
  sources: [NI_CURRICULUM],
  topics: [
    {
      id: 'ni-ks1-number',
      title: 'Number and counting',
      strand: 'Number',
      yearHint: 'P3–P4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Count, read, write and order numbers to 100, and understand tens and ones in two-digit numbers.',
      objectives: [
        'Count, read, write and order numbers.',
        'Understand place value in two-digit numbers.',
      ],
      skills: ['Counting to 100', 'Tens and ones', 'Ordering numbers'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni1m-counting',
          title: 'Counting to 100: tens and ones',
          subtitle: 'Big numbers made easy',
          objective: 'Count, read, write and order numbers to 100, and split a two-digit number into tens and ones.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Digit', meaning: 'A single symbol used to write a number, such as 4 or 7.' },
            { term: 'Tens', meaning: 'Groups of ten. In 34 there are 3 tens.' },
            { term: 'Ones', meaning: 'Single units. In 34 there are 4 ones.' },
          ],
          flashcards: [
            fc('How many tens and ones are in 47?', '4 tens and 7 ones.'),
            fc('What number comes straight after 59?', '60'),
            fc('Which is greater: 71 or 67?', '71'),
          ],
          pages: [
            pg('ni1m-cnt-p1', 'teach', 'Tens and ones', {
              tutorLine: 'Hello! I’m Felix. Let’s count with tens and ones. This makes big numbers easy.',
              blocks: [
                p('When we count to 100, numbers are built from **tens** and **ones**. In **34**, there are 3 tens and 4 ones. 3 tens make 30, and 4 ones make 4. 30 + 4 = 34.'),
                vocab([['34', '3 tens and 4 ones'], ['50', '5 tens and 0 ones'], ['76', '7 tens and 6 ones']]),
                tip('When you count on from a number that ends in 9, the tens go up by one: 39, 40.', 'Counting tip'),
                key('Two-digit numbers have a tens digit and a ones digit. 6 tens and 2 ones make 62.', 'Remember'),
              ],
            }),
            pg('ni1m-cnt-p2', 'example', 'Ordering numbers', {
              blocks: [
                eg('What number is 5 tens and 8 ones?', ['5 tens make 50.', '8 ones make 8.', '50 + 8 = 58.'], '58'),
                eg('Put 42, 24 and 47 in order from smallest to largest.', ['Compare the tens first: 24 has 2 tens, so it is the smallest.', '42 and 47 both have 4 tens. Compare the ones: 2 is less than 7.', 'The order is 24, 42, 47.'], '24, 42, 47'),
                eg('What is 1 more than 69?', ['69 is 6 tens and 9 ones.', 'Adding 1 more one makes 10 ones, which is 1 more ten.', 'So the number is 70.'], '70'),
                tip('To compare two numbers, look at the tens first. If the tens are the same, look at the ones.', 'Compare tip'),
              ],
            }),
            pg('ni1m-cnt-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you try. Count the tens, then the ones.',
              questions: [
                mcq('ni1m-cnt-p1q1', 'How many tens and ones are in 56?', ['5 tens and 6 ones', '6 tens and 5 ones', '5 tens and 5 ones', '50 tens and 6 ones'], 0, 'In 56 there are 5 tens (50) and 6 ones.'),
                fill('ni1m-cnt-p1q2', 'What number is 7 tens and 3 ones?', '7 tens and 3 ones make [[1]].', [['73']], '7 tens make 70 and 3 ones make 3. 70 + 3 = 73.'),
                num('ni1m-cnt-p1q3', 'What number comes straight after 59?', 60, 'After 59 comes 60, because 5 tens and 9 ones plus 1 more makes 6 tens.', { hint: 'Think about what happens to the tens when the ones reach 10.' }),
                order('ni1m-cnt-p1q4', 'Put these numbers in order from smallest to largest.', ['63', '36', '66', '30'], [3, 1, 0, 2], 'Compare the tens first: 30, then 36, then 63, then 66.'),
              ],
            }),
            pg('ni1m-cnt-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni1m-cnt-q1', 'In the number 82, the digit 8 is the number of tens.', true, 'The first digit tells you the tens. 82 is 8 tens and 2 ones.'),
                fill('ni1m-cnt-q2', 'What number is 9 tens and 4 ones?', '9 tens and 4 ones make [[1]].', [['94']], '9 tens make 90. 90 + 4 = 94.'),
              ],
              blocks: [key('Tens come first, ones come second. 4 tens and 5 ones make 45.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Number and counting checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ni1m-cnt-cp1', 'Which number has 6 tens and 2 ones?', ['62', '26', '60', '64'], 0, '6 tens make 60 and 2 ones make 2. 60 + 2 = 62.'),
          fill('ni1m-cnt-cp2', 'What number comes straight after 79?', '[[1]]', [['80']], 'After 79 comes 80, because 9 ones plus 1 more makes 1 ten.'),
          mcq('ni1m-cnt-cp3', 'Which number is the greatest?', ['91', '19', '89', '90'], 0, '91 has 9 tens and 1 one, which is more than 90, 89 or 19.'),
          tf('ni1m-cnt-cp4', '64 is greater than 46.', true, '64 has 6 tens and 46 has 4 tens, so 64 is greater.'),
          order('ni1m-cnt-cp5', 'Put these numbers in order from smallest to largest.', ['28', '82', '25', '58'], [2, 0, 3, 1], 'The order is 25, 28, 58, 82.'),
        ],
      },
      booster: [
        mcq('ni1m-cnt-b1', 'How many tens are in 40?', ['4', '0', '40', '14'], 0, '40 is 4 tens and 0 ones.'),
        fill('ni1m-cnt-b2', 'What number is 3 tens and 9 ones?', '[[1]]', [['39']], '3 tens make 30 and 9 ones make 9. 30 + 9 = 39.'),
        tf('ni1m-cnt-b3', 'Counting on from 68 gives 69.', true, '69 is 1 more than 68.'),
      ],
    },
    {
      id: 'ni-ks1-add-sub',
      title: 'Addition and subtraction',
      strand: 'Number',
      yearHint: 'P3–P4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Add and subtract within 100 using facts you know and simple methods, then use these skills to solve word problems.',
      objectives: [
        'Add and subtract within 100.',
        'Solve simple word problems.',
      ],
      skills: ['Number facts', 'Adding and subtracting within 100', 'Word problems'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni1m-add-sub',
          title: 'Adding and subtracting within 100',
          subtitle: 'Find the total, find what is left',
          objective: 'Add and subtract numbers within 100 and use these skills to solve simple word problems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sum', meaning: 'The result of adding two or more numbers.' },
            { term: 'Difference', meaning: 'The result of subtracting one number from another.' },
            { term: 'Take away', meaning: 'To subtract or find what is left.' },
          ],
          flashcards: [
            fc('What is 30 + 40?', '70'),
            fc('What is 85 − 30?', '55'),
            fc('What is 6 + 7?', '13'),
          ],
          pages: [
            pg('ni1m-add-p1', 'teach', 'Adding and subtracting with tens', {
              tutorLine: 'Let’s add and subtract. When you know your tens and your number facts, big numbers become easy.',
              blocks: [
                p('To add numbers, first add the **tens**, then the **ones**. To find **30 + 40**, think of 3 tens plus 4 tens, which makes 7 tens: 70.'),
                table(['Calculation', 'Think', 'Answer'], [
                  ['40 + 30', '4 tens + 3 tens', '70'],
                  ['25 + 4', '5 + 4 = 9 ones, keep 2 tens', '29'],
                  ['67 − 20', '6 tens − 2 tens', '47'],
                  ['72 + 9', '2 + 9 = 11 ones, regroup', '81'],
                ]),
                ol(['Add or subtract the tens first.', 'Then add or subtract the ones.', 'If the ones make 10 or more, carry one ten.']),
                key('Add or subtract the tens first, then the ones. If the ones make 10 or more, carry a ten.', 'Method'),
              ],
            }),
            pg('ni1m-add-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Work out 34 + 25', ['Add the tens: 30 + 20 = 50.', 'Add the ones: 4 + 5 = 9.', '50 + 9 = 59.'], '59'),
                eg('Work out 63 − 28', ['Take 20 from 63: 43.', 'Then take 8 more: 43 − 8 = 35.'], '35'),
                eg('Ava has 45 stickers. She gives 12 to her friend. How many stickers does she have left?', ['Giving away means subtract.', '45 − 12: 45 − 10 = 35, then 35 − 2 = 33.'], '33 stickers'),
                tip('In a word problem, look for clue words: “altogether” or “in total” means add; “left” or “fewer” means subtract.', 'Word problems'),
              ],
            }),
            pg('ni1m-add-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these. Show how you add or subtract the tens and ones.',
              questions: [
                mcq('ni1m-add-p1q1', 'What is 40 + 50?', ['90', '80', '45', '100'], 0, '4 tens plus 5 tens makes 9 tens: 90.'),
                fill('ni1m-add-p1q2', 'Work out 58 − 30.', '58 − 30 = [[1]]', [['28']], '5 tens take away 3 tens leaves 2 tens and 8 ones: 28.'),
                num('ni1m-add-p1q3', 'Work out 26 + 7.', 33, 'Add the ones: 6 + 7 = 13. That is 1 ten and 3 ones. So 20 + 10 + 3 = 33.', { hint: 'Add the ones first, then add the ten.' }),
                written('ni1m-add-p1q4', 'A shop has 36 red apples and 20 green apples. How many apples are there altogether?', 1, [
                  { text: 'Add the two amounts: 36 + 20 = 56.', accepted: ['56'] },
                ], '36 + 20 = 56 apples.', 'Altogether means add. Add 36 and 20.', { hint: 'Add the tens and keep the ones.' }),
              ],
            }),
            pg('ni1m-add-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni1m-add-q1', 'Adding 10 to 47 gives 57.', true, '47 + 10 = 57. The tens digit goes up by 1.'),
                mcq('ni1m-add-q2', 'What is 70 − 40?', ['30', '40', '110', '20'], 0, '7 tens take away 4 tens is 3 tens, which is 30.'),
              ],
              blocks: [key('In word problems, look for clue words: altogether means add; left means subtract.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Addition and subtraction checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ni1m-add-cp1', 'What is 50 + 20?', ['70', '60', '72', '30'], 0, '5 tens plus 2 tens makes 7 tens: 70.'),
          num('ni1m-add-cp2', 'Work out 47 + 8.', 55, '7 + 8 = 15, which is 1 ten and 5 ones. 40 + 10 + 5 = 55.', { hint: 'Add the ones first.' }),
          fill('ni1m-add-cp3', 'Work out 82 − 40.', '82 − 40 = [[1]]', [['42']], '8 tens take away 4 tens leaves 4 tens and 2 ones: 42.'),
          written('ni1m-add-cp4', 'Leo has 53 marbles. He gives away 21. How many marbles does he have left?', 1, [
            { text: 'Subtract: 53 − 21 = 32.', accepted: ['32'] },
          ], '53 − 21 = 32 marbles.', 'Gives away means subtract. Work out 53 − 21.', { hint: 'Subtract the tens, then the ones.' }),
          tf('ni1m-add-cp5', 'If you subtract 0 from a number, the answer stays the same.', true, 'Taking away nothing leaves the number unchanged.'),
        ],
      },
      booster: [
        fill('ni1m-add-b1', 'What is 30 + 60?', '30 + 60 = [[1]]', [['90']], '3 tens plus 6 tens makes 9 tens: 90.'),
        mcq('ni1m-add-b2', 'What is 29 + 10?', ['39', '19', '40', '38'], 0, 'Adding 10 makes the tens digit go up by 1: 39.'),
        num('ni1m-add-b3', 'What is 60 − 25?', 35, '60 − 20 = 40, then 40 − 5 = 35.', { hint: 'Take away 20, then 5 more.' }),
      ],
    },
    {
      id: 'ni-ks1-shape',
      title: 'Shape, measures and data',
      strand: 'Shape and measures',
      yearHint: 'P3–P4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name and describe 2D and 3D shapes, compare length, weight and capacity, and read simple pictograms.',
      objectives: [
        'Recognise 2D and 3D shapes.',
        'Measure and compare length, weight and capacity.',
      ],
      skills: ['Naming shapes', 'Measuring and comparing', 'Reading pictograms'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni1m-shape-measure',
          title: 'Shapes, measures and pictograms',
          subtitle: 'Seeing and measuring the world',
          objective: 'Recognise common 2D and 3D shapes, compare measures and read simple pictograms.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: '2D shape', meaning: 'A flat shape with length and width, such as a square.' },
            { term: '3D shape', meaning: 'A solid shape with length, width and height, such as a cube.' },
            { term: 'Pictogram', meaning: 'A chart that uses pictures or symbols to show amounts.' },
          ],
          flashcards: [
            fc('How many sides does a hexagon have?', '6'),
            fc('How many faces does a cube have?', '6'),
            fc('Which is longer: 1 metre or 90 centimetres?', '1 metre'),
          ],
          pages: [
            pg('ni1m-shp-p1', 'teach', 'Flat and solid shapes', {
              tutorLine: 'Shapes are all around us. Some are flat and some are solid. Let’s name them and measure them.',
              blocks: [
                p('**2D shapes** are flat. **3D shapes** are solid.'),
                table(['2D shape', 'Number of sides'], [
                  ['Triangle', '3'],
                  ['Square', '4 equal sides'],
                  ['Rectangle', '4 sides'],
                  ['Pentagon', '5'],
                  ['Hexagon', '6'],
                ]),
                ul(['A cube has 6 square faces.', 'A cuboid has 6 rectangular faces.', 'A sphere has 1 curved surface.', 'A cylinder has 2 flat circles and 1 curved surface.']),
                p('We measure length in centimetres (cm) and metres (m). 1 metre = 100 centimetres. We measure weight in grams (g) and kilograms (kg), and capacity in millilitres (ml) and litres (l).'),
                p('A **pictogram** uses pictures to show data. Always read the key first: one picture might stand for 2 children.'),
                key('2D shapes are flat; 3D shapes are solid. 1 m = 100 cm, 1 kg = 1000 g, 1 l = 1000 ml.', 'Remember'),
              ],
            }),
            pg('ni1m-shp-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Which 3D shape has 6 square faces?', ['Look at the faces. A cube has 6 faces and every face is a square.'], 'A cube'),
                eg('A pictogram shows 1 apple symbol = 2 apples. There are 4 apple symbols. How many apples?', ['Each symbol stands for 2 apples.', '4 symbols × 2 = 8 apples.'], '8 apples'),
                eg('Which is longer: 1 metre or 80 centimetres?', ['1 metre = 100 centimetres.', '100 cm is more than 80 cm.'], '1 metre'),
                tip('Read the key on a pictogram before you count. It tells you what each picture is worth.', 'Pictogram tip'),
              ],
            }),
            pg('ni1m-shp-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you try. Look carefully at each shape and each pictogram key.',
              questions: [
                mcq('ni1m-shp-p1q1', 'How many sides does a hexagon have?', ['6', '5', '4', '8'], 0, 'A hexagon has 6 sides.'),
                mcq('ni1m-shp-p1q2', 'Which shape is 3D?', ['Sphere', 'Triangle', 'Rectangle', 'Circle'], 0, 'A sphere is solid, so it is 3D.'),
                fill('ni1m-shp-p1q3', '1 metre = [[1]] centimetres.', [['100']], 'A metre is made of 100 centimetres.'),
                num('ni1m-shp-p1q4', 'A pictogram uses 1 star to mean 2 books. How many books do 5 stars mean?', 10, 'Each star stands for 2 books. 5 × 2 = 10.', { hint: 'Multiply the number of stars by 2.' }),
              ],
            }),
            pg('ni1m-shp-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni1m-shp-q1', 'A cube has 6 faces.', true, 'A cube has 6 square faces.'),
                mcq('ni1m-shp-q2', 'Which unit is best to measure how heavy a bag of sugar is?', ['Kilograms', 'Centimetres', 'Litres', 'Metres'], 0, 'Weight is measured in grams or kilograms.'),
              ],
              blocks: [key('Read the key on a pictogram. 1 m = 100 cm and 1 kg = 1000 g.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Shape, measures and data checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ni1m-shp-cp1', 'Which shape has 3 sides?', ['Triangle', 'Square', 'Circle', 'Pentagon'], 0, 'A triangle has 3 sides.'),
          mcq('ni1m-shp-cp2', 'Which 3D shape has 6 square faces?', ['Cube', 'Cylinder', 'Sphere', 'Cone'], 0, 'A cube has 6 square faces.'),
          fill('ni1m-shp-cp3', '1 kilogram = [[1]] grams.', [['1000', '1,000']], 'A kilogram is made of 1000 grams.'),
          num('ni1m-shp-cp4', 'In a pictogram, 1 symbol = 5 children. How many children do 3 symbols show?', 15, 'Each symbol stands for 5 children. 3 × 5 = 15.', { hint: 'Multiply by 5.' }),
          mcq('ni1m-shp-cp5', 'Which is the best unit to measure the length of a pencil?', ['Centimetres', 'Litres', 'Kilograms', 'Hours'], 0, 'Length is measured in centimetres or metres.'),
        ],
      },
      booster: [
        tf('ni1m-shp-b1', 'A sphere is a 3D shape.', true, 'A sphere is a solid shape, so it is 3D.'),
        mcq('ni1m-shp-b2', 'How many sides does a pentagon have?', ['5', '4', '6', '3'], 0, 'A pentagon has 5 sides.'),
        fill('ni1m-shp-b3', '1 litre = [[1]] millilitres.', [['1000', '1,000']], 'A litre is made of 1000 millilitres.'),
      ],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Key Stage 2 (P5–P7): Mathematics and Numeracy                      */
/* ------------------------------------------------------------------ */

export const niKs2MathsFull: Course = course({
  id: 'ni-ks2-maths',
  nation: 'ni',
  stageId: 'ni-ks2',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Key Stage 2',
  subtitle: 'Northern Ireland Curriculum · P5–P7',
  group: 'Mathematics and Numeracy',
  description: 'Upper primary mathematics for Key Stage 2, mapped to the Northern Ireland Curriculum. Place value, fractions, the four operations, shape and measures, and handling data, with practice after every step.',
  tutorId: 'felix',
  yearHint: 'P5–P7',
  sources: [NI_CURRICULUM],
  topics: [
    {
      id: 'ni-ks2-number',
      title: 'Number and place value',
      strand: 'Number',
      yearHint: 'P5–P7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read, write, order and round numbers to 10,000 and beyond using place value, and use negative numbers on the number line.',
      objectives: [
        'Read, write and order numbers to 10,000 and beyond.',
        'Round numbers and use negative numbers.',
      ],
      skills: ['Place value to 100,000', 'Rounding', 'Negative numbers'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni2m-place-value',
          title: 'Place value, rounding and negative numbers',
          subtitle: 'Big numbers and numbers below zero',
          objective: 'Read, order and round numbers to 10,000 and beyond using place value, and use negative numbers with the number line.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Place value', meaning: 'The value of a digit based on its position in a number.' },
            { term: 'Round', meaning: 'To replace a number with a nearby value that is easier to work with.' },
            { term: 'Negative number', meaning: 'A number less than zero, such as −4.' },
          ],
          flashcards: [
            fc('What is the value of the 7 in 4,782?', '700'),
            fc('Round 6,384 to the nearest 100.', '6,400'),
            fc('Which is colder: −3°C or −7°C?', '−7°C'),
          ],
          pages: [
            pg('ni2m-pv-p1', 'teach', 'Place value, rounding and negatives', {
              tutorLine: 'Let’s look at big numbers and numbers below zero. Place value is the key to both.',
              blocks: [
                p('Each digit in a number has a **place value**. In **4,782**, the 4 is worth 4 thousands, the 7 is worth 7 hundreds, the 8 is worth 8 tens and the 2 is worth 2 ones. So 4,782 = 4,000 + 700 + 80 + 2.'),
                table(['Number', 'Ten thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'], [
                  ['4,782', '0', '4', '7', '8', '2'],
                  ['20,506', '2', '0', '5', '0', '6'],
                ]),
                p('To **round** a number, find the digit in the place you are rounding to. Then look at the digit on its right. If it is 5 or more, round up. If it is 4 or less, round down. So 6,384 rounded to the nearest 100 is 6,400, because the tens digit is 8.'),
                p('**Negative numbers** are below zero. On a number line, −7 is further left than −3. So −7 is smaller than −3, and −7°C is colder than −3°C.'),
                key('Look at the digit to the right of the rounding place. 5 or more rounds up; 4 or less rounds down.', 'Rounding rule'),
              ],
            }),
            pg('ni2m-pv-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Write 30,000 + 4,000 + 500 + 9 as one number.', ['30,000 + 4,000 = 34,000.', '34,000 + 500 = 34,500.', '34,500 + 9 = 34,509.'], '34,509'),
                eg('Round 47,862 to the nearest 1,000.', ['The thousands digit is 7.', 'The hundreds digit is 8, which is 5 or more, so round up.', '47,862 rounds to 48,000.'], '48,000'),
                eg('The temperature was 2°C and fell by 5 degrees. What is the temperature now?', ['Start at 2 on the number line.', 'Move 5 places left: 2 → 1 → 0 → −1 → −2 → −3.'], '−3°C'),
                tip('When rounding, cover the digits to the right of the rounding place and look only at the next digit.'),
              ],
            }),
            pg('ni2m-pv-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you try. Read the place value of each digit carefully.',
              questions: [
                mcq('ni2m-pv-p1q1', 'What is the value of the digit 7 in 47,251?', ['7,000', '700', '70', '70,000'], 0, 'The 7 is in the thousands place, so it is worth 7,000.'),
                fill('ni2m-pv-p1q2', 'Round 6,384 to the nearest 100.', '[[1]]', [['6400', '6,400']], 'The tens digit is 8, which is 5 or more, so round up to 6,400.'),
                num('ni2m-pv-p1q3', 'The temperature falls 5 degrees from 2°C. What is the new temperature in °C?', -3, '2 − 5 = −3, so the new temperature is −3°C.', { hint: 'Count 5 places left from 2 on the number line.' }),
                order('ni2m-pv-p1q4', 'Put these numbers in order from smallest to largest.', ['4,099', '9,409', '4,909', '9,049'], [0, 2, 3, 1], 'Compare thousands first: 4,099 and 4,909 come before 9,049 and 9,409. The order is 4,099, 4,909, 9,049, 9,409.'),
              ],
            }),
            pg('ni2m-pv-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni2m-pv-q1', '−7 is greater than −3.', false, 'On the number line −7 is to the left of −3, so −7 is smaller.'),
                mcq('ni2m-pv-q2', 'What is 58,472 rounded to the nearest 1,000?', ['58,000', '59,000', '58,500', '60,000'], 0, 'The hundreds digit is 4, which is less than 5, so round down to 58,000.'),
                fill('ni2m-pv-q3', 'Write 50,000 + 6,000 + 300 + 20 + 7 as one number.', '[[1]]', [['56327', '56,327']], '5 ten-thousands, 6 thousands, 3 hundreds, 2 tens and 7 ones make 56,327.'),
              ],
              blocks: [key('Place value tells you what each digit is worth. The rounding rule looks at the digit on the right.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Number and place value checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ni2m-pv-cp1', 'What is the value of the 6 in 362,410?', ['60,000', '6,000', '600,000', '600'], 0, 'The 6 is in the ten-thousands place, so it is worth 60,000.'),
          fill('ni2m-pv-cp2', 'Round 38,672 to the nearest 1,000.', '[[1]]', [['39000', '39,000']], 'The hundreds digit is 6, which is 5 or more, so round up to 39,000.'),
          tf('ni2m-pv-cp3', '−2°C is warmer than −6°C.', true, '−2 is closer to zero than −6, so it is warmer.'),
          mcq('ni2m-pv-cp4', 'Which number is the smallest?', ['−15', '−9', '0', '5'], 0, '−15 is furthest to the left on the number line, so it is the smallest.'),
          fill('ni2m-pv-cp5', 'Round 47,499 to the nearest 100.', '[[1]]', [['47500', '47,500']], 'The tens digit is 9, which is 5 or more, so round up to 47,500.'),
        ],
      },
      booster: [
        fill('ni2m-pv-b1', 'Round 7,849 to the nearest 1,000.', '[[1]]', [['8000', '8,000']], 'The hundreds digit is 8, so round up to 8,000.'),
        mcq('ni2m-pv-b2', 'What is the value of the 5 in 5,204?', ['5,000', '500', '50', '5'], 0, 'The 5 is in the thousands place, so it is worth 5,000.'),
        tf('ni2m-pv-b3', 'The temperature −4°C is below freezing.', true, 'Freezing is 0°C, and −4°C is lower than 0°C.'),
      ],
    },
    {
      id: 'ni-ks2-fractions',
      title: 'Fractions, decimals and percentages',
      strand: 'Number',
      yearHint: 'P5–P7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Understand fractions as parts of a whole, find equivalent fractions and fractions of amounts, and link simple fractions, decimals and percentages.',
      objectives: [
        'Understand fractions as parts of a whole.',
        'Find equivalent fractions and simple percentages.',
      ],
      skills: ['Fractions of shapes and amounts', 'Equivalent fractions', 'Fractions, decimals and percentages'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni2m-fractions',
          title: 'Fractions, decimals and percentages',
          subtitle: 'Parts of a whole',
          objective: 'Read, compare and find equivalent fractions, and link simple fractions with decimals and percentages.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Numerator', meaning: 'The top number of a fraction. It tells how many parts you have.' },
            { term: 'Denominator', meaning: 'The bottom number of a fraction. It tells how many equal parts the whole is split into.' },
            { term: 'Equivalent fractions', meaning: 'Fractions that show the same amount, such as 1/2 and 2/4.' },
            { term: 'Percentage', meaning: 'A number of parts out of 100.' },
          ],
          flashcards: [
            fc('What is 1/2 as a decimal and a percentage?', '0.5 and 50%'),
            fc('Which is bigger: 2/3 or 1/2?', '2/3'),
            fc('Find an equivalent fraction for 2/5 by multiplying the top and bottom by 3.', '6/15'),
          ],
          pages: [
            pg('ni2m-fr-p1', 'teach', 'Parts of a whole', {
              tutorLine: 'A fraction is a part of a whole. Let’s see how to read one, find one and compare two.',
              blocks: [
                p('A **fraction** describes equal parts of a whole. In **3/4**, the bottom number (**denominator**) tells you the whole is split into 4 equal parts. The top number (**numerator**) tells you that you have 3 of them.'),
                p('To find a fraction of an amount, divide by the denominator, then multiply by the numerator. So 3/4 of 20 is 20 ÷ 4 = 5, then 5 × 3 = 15.'),
                p('**Equivalent fractions** look different but show the same amount. Multiply or divide the numerator and the denominator by the same number: 1/2 = 2/4 = 4/8.'),
                p('Fractions, decimals and percentages can all show the same part of a whole: **1/2 = 0.5 = 50%**, **1/4 = 0.25 = 25%**, **3/4 = 0.75 = 75%**, **1/10 = 0.1 = 10%**.'),
                table(['Fraction', 'Decimal', 'Percentage'], [
                  ['1/2', '0.5', '50%'],
                  ['1/4', '0.25', '25%'],
                  ['3/4', '0.75', '75%'],
                  ['1/5', '0.2', '20%'],
                  ['1/10', '0.1', '10%'],
                ]),
                key('To compare fractions, give them the same denominator. To turn a fraction into a percentage, make the denominator 100.', 'Remember'),
              ],
            }),
            pg('ni2m-fr-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Which is larger: 2/3 or 1/2?', ['Write both with the same denominator: 2/3 = 4/6 and 1/2 = 3/6.', '4/6 is larger than 3/6.'], '2/3'),
                eg('Find 3/5 of 30.', ['Divide by the denominator: 30 ÷ 5 = 6.', 'Multiply by the numerator: 6 × 3 = 18.'], '18'),
                eg('Write 2/5 as a percentage.', ['2/5 = 40/100, because both parts are multiplied by 20.', '40/100 is 40%.'], '40%'),
                tip('Always check that the parts are equal. A fraction only works when the whole is split into equal parts.'),
              ],
            }),
            pg('ni2m-fr-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you try. Remember: divide by the bottom, multiply by the top.',
              questions: [
                mcq('ni2m-fr-p1q1', 'In the fraction 3/8, which number is the denominator?', ['8', '3', '5', '11'], 0, 'The denominator is the bottom number: 8.'),
                num('ni2m-fr-p1q2', 'What is 3/4 of 20?', 15, '20 ÷ 4 = 5, then 5 × 3 = 15.', { hint: 'Divide by 4 first.' }),
                fill('ni2m-fr-p1q3', 'What is the missing numerator? 1/2 = [[1]]/8', [['4']], 'Multiply the numerator and denominator by 4: 1/2 = 4/8.'),
                mcq('ni2m-fr-p1q4', 'What is 1/4 written as a percentage?', ['25%', '14%', '40%', '75%'], 0, '1/4 = 0.25 = 25%.'),
              ],
            }),
            pg('ni2m-fr-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni2m-fr-q1', '2/4 is equivalent to 1/2.', true, 'Both show one half of the whole.'),
                mcq('ni2m-fr-q2', 'Which of these is the largest?', ['3/4', '1/2', '0.6', '1/3'], 0, '3/4 = 0.75, which is larger than 0.6, 0.5 and about 0.33.'),
                fill('ni2m-fr-q3', 'Write 0.5 as a percentage.', '[[1]]', [['50%', '50']], '0.5 = 5/10 = 50/100 = 50%.'),
              ],
              blocks: [key('Divide by the denominator, multiply by the numerator. 1/2 = 0.5 = 50%.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Fractions, decimals and percentages checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('ni2m-fr-cp1', 'What is 2/3 of 18?', ['12', '6', '9', '15'], 0, '18 ÷ 3 = 6, then 6 × 2 = 12.'),
          fill('ni2m-fr-cp2', 'Write 3/4 as a decimal.', '[[1]]', [['0.75', '.75']], '3/4 = 75/100 = 0.75.'),
          tf('ni2m-fr-cp3', '3/6 is equivalent to 1/2.', true, '3 is half of 6, so 3/6 shows a half.'),
          mcq('ni2m-fr-cp4', 'Which is larger: 3/5 or 1/2?', ['3/5', '1/2', 'They are equal', 'You cannot compare them'], 0, '3/5 = 6/10 and 1/2 = 5/10, so 3/5 is larger.'),
          mcq('ni2m-fr-cp5', 'What is 0.2 as a percentage?', ['20%', '2%', '200%', '12%'], 0, '0.2 = 2/10 = 20/100 = 20%.'),
        ],
      },
      booster: [
        num('ni2m-fr-b1', 'What is 1/4 of 24?', 6, '24 ÷ 4 = 6.', { hint: 'Divide by 4.' }),
        mcq('ni2m-fr-b2', 'What is 1/2 as a percentage?', ['50%', '12%', '25%', '100%'], 0, '1/2 = 50/100 = 50%.'),
        fill('ni2m-fr-b3', '2/5 = [[1]]/10', [['4']], 'Multiply the top and bottom by 2: 2/5 = 4/10.'),
      ],
    },
    {
      id: 'ni-ks2-four-ops',
      title: 'The four operations',
      strand: 'Number',
      yearHint: 'P5–P7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use mental and written methods for addition, subtraction, multiplication and division, and choose the right operations to solve multi-step problems.',
      objectives: [
        'Use mental and written methods for all four operations.',
        'Solve multi-step problems.',
      ],
      skills: ['Written methods', 'Times tables', 'Multi-step word problems'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni2m-four-ops',
          title: 'The four operations',
          subtitle: 'Add, subtract, multiply and divide with confidence',
          objective: 'Use written and mental methods for the four operations and solve multi-step problems.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Product', meaning: 'The answer when you multiply two numbers.' },
            { term: 'Quotient', meaning: 'The answer when you divide one number by another.' },
            { term: 'Remainder', meaning: 'The amount left over when a number does not divide exactly.' },
            { term: 'Inverse operation', meaning: 'The operation that undoes another, such as addition undoing subtraction.' },
          ],
          flashcards: [
            fc('What is 24 × 10?', '240'),
            fc('What is the product of 7 and 8?', '56'),
            fc('What is 47 ÷ 5? Give the answer with a remainder.', '9 remainder 2'),
          ],
          pages: [
            pg('ni2m-op-p1', 'teach', 'Methods that work', {
              tutorLine: 'Let’s make the four operations quick and reliable. Splitting numbers into parts helps a lot.',
              blocks: [
                p('The four operations are addition (+), subtraction (−), multiplication (×) and division (÷). Learning your **times tables** makes multiplication and division quick: 7 × 8 = 56, so 56 ÷ 7 = 8.'),
                p('For **multiplication** of bigger numbers, split a number into parts. **23 × 4** is (20 × 4) + (3 × 4) = 80 + 12 = 92.'),
                p('For **division**, share into equal groups. **96 ÷ 4**: 80 ÷ 4 = 20 and 16 ÷ 4 = 4, so 96 ÷ 4 = 24. If a number does not divide exactly, there is a **remainder**: 47 ÷ 5 = 9 remainder 2, because 9 × 5 = 45 and 47 − 45 = 2.'),
                p('Addition and subtraction undo each other. Check a subtraction by adding: 82 − 47 = 35, and 35 + 47 = 82. ✓'),
                key('Addition undoes subtraction; multiplication undoes division. Estimate first, then check that your answer is sensible.', 'Remember'),
              ],
            }),
            pg('ni2m-op-p2', 'example', 'Multi-step problems', {
              blocks: [
                eg('Work out 36 × 5', ['Split 36 into 30 and 6.', '30 × 5 = 150 and 6 × 5 = 30.', '150 + 30 = 180.'], '180'),
                eg('Work out 144 ÷ 6', ['60 ÷ 6 = 10, and 84 remains.', '84 ÷ 6 = 14.', '10 + 14 = 24.'], '24'),
                eg('A coach holds 52 people. How many people are in 7 full coaches?', ['Each coach holds 52 people.', '52 × 7 = (50 × 7) + (2 × 7) = 350 + 14.'], '364 people'),
                warn('Read a multi-step problem carefully. Work out one step at a time and write down what each answer means.', 'Word problems'),
              ],
            }),
            pg('ni2m-op-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you try. Split the numbers into parts to make each calculation easier.',
              questions: [
                num('ni2m-op-p1q1', 'Work out 23 × 4.', 92, '20 × 4 = 80 and 3 × 4 = 12, so 80 + 12 = 92.', { hint: 'Split 23 into 20 and 3.' }),
                mcq('ni2m-op-p1q2', 'What is 96 ÷ 4?', ['24', '26', '22', '16'], 0, '80 ÷ 4 = 20 and 16 ÷ 4 = 4, so 96 ÷ 4 = 24.'),
                fill('ni2m-op-p1q3', 'Work out 47 ÷ 5. Write the quotient and remainder, such as 9 r 2.', '47 ÷ 5 = [[1]]', [['9 r 2', '9r2', '9 remainder 2', '9 R 2', '9 remainder2']], '9 × 5 = 45 and 47 − 45 = 2, so it is 9 remainder 2.'),
                written('ni2m-op-p1q4', 'A school buys 6 boxes of pencils. Each box has 24 pencils. How many pencils does the school buy in total?', 1, [
                  { text: 'Multiply: 24 × 6 = 144.', accepted: ['144'] },
                ], '24 × 6 = 144 pencils.', 'In total means multiply. Work out 24 × 6.', { hint: 'Split 24 into 20 and 4.' }),
              ],
            }),
            pg('ni2m-op-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni2m-op-q1', 'Division is the inverse of multiplication.', true, 'Division undoes multiplication: 6 × 4 = 24, so 24 ÷ 4 = 6.'),
                mcq('ni2m-op-q2', 'Which calculation gives a product of 72?', ['9 × 8', '70 + 2', '80 − 8', '9 + 8'], 0, 'A product is the answer to a multiplication. 9 × 8 = 72.'),
                fill('ni2m-op-q3', 'Work out 38 + 47.', '38 + 47 = [[1]]', [['85']], '38 + 40 = 78, then 78 + 7 = 85.'),
              ],
              blocks: [key('Split numbers into parts. Check subtraction with addition, and division with multiplication.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'The four operations checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          num('ni2m-op-cp1', 'Work out 34 × 6.', 204, '30 × 6 = 180 and 4 × 6 = 24. 180 + 24 = 204.', { hint: 'Split 34 into 30 and 4.' }),
          mcq('ni2m-op-cp2', 'What is 108 ÷ 9?', ['12', '11', '18', '9'], 0, '9 × 12 = 108, so 108 ÷ 9 = 12.'),
          fill('ni2m-op-cp3', 'Work out 83 − 47.', '83 − 47 = [[1]]', [['36']], '83 − 40 = 43, then 43 − 7 = 36.'),
          mcq('ni2m-op-cp4', 'A box holds 15 apples. How many apples are in 8 boxes?', ['120', '105', '23', '115'], 0, '15 × 8 = (10 × 8) + (5 × 8) = 80 + 40 = 120.'),
          tf('ni2m-op-cp5', 'The remainder when 50 is divided by 7 is 1.', true, '7 × 7 = 49, and 50 − 49 = 1.'),
        ],
      },
      booster: [
        fill('ni2m-op-b1', 'Work out 25 × 4.', '25 × 4 = [[1]]', [['100']], '20 × 4 = 80 and 5 × 4 = 20, so 80 + 20 = 100.'),
        mcq('ni2m-op-b2', 'What is 84 ÷ 7?', ['12', '14', '11', '7'], 0, '7 × 12 = 84, so 84 ÷ 7 = 12.'),
        num('ni2m-op-b3', 'What is 68 + 27?', 95, '68 + 20 = 88, then 88 + 7 = 95.', { hint: 'Add the tens, then the ones.' }),
      ],
    },
    {
      id: 'ni-ks2-geometry',
      title: 'Shape, space and measures',
      strand: 'Shape and measures',
      yearHint: 'P5–P7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Classify 2D and 3D shapes by their properties, use angle facts for lines, triangles and quadrilaterals, and convert between metric units of measure.',
      objectives: [
        'Classify shapes and use angle facts.',
        'Use metric units of measure.',
      ],
      skills: ['Classifying shapes', 'Angle facts', 'Metric unit conversions'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni2m-shape-measure',
          title: 'Shapes, angles and measures',
          subtitle: 'Properties and units',
          objective: 'Classify shapes, find missing angles using angle facts, and convert between metric units of measure.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Acute angle', meaning: 'An angle smaller than 90°.' },
            { term: 'Obtuse angle', meaning: 'An angle between 90° and 180°.' },
            { term: 'Quadrilateral', meaning: 'A 2D shape with four straight sides.' },
            { term: 'Convert', meaning: 'To change a measurement from one unit to another.' },
          ],
          flashcards: [
            fc('What do the angles in a triangle add up to?', '180°'),
            fc('How many millilitres are in 2 litres?', '2,000 ml'),
            fc('What is the name of an angle between 90° and 180°?', 'Obtuse'),
          ],
          pages: [
            pg('ni2m-sh-p1', 'teach', 'Properties, angles and units', {
              tutorLine: 'Let’s sort shapes and measure them. A few angle facts and unit facts will do most of the work.',
              blocks: [
                p('We sort shapes by their **properties**: the number of sides and whether sides are equal, parallel or right-angled. Triangles have 3 sides, quadrilaterals have 4 sides, a pentagon has 5 and a hexagon has 6. 3D shapes have faces, edges and vertices.'),
                table(['Angle fact', 'Rule'], [
                  ['Angles on a straight line', 'add up to 180°'],
                  ['Angles around a point', 'add up to 360°'],
                  ['Angles in a triangle', 'add up to 180°'],
                  ['Angles in a quadrilateral', 'add up to 360°'],
                ]),
                p('Angles between 0° and 90° are **acute**. Angles between 90° and 180° are **obtuse**. A right angle is exactly 90° and a straight line is 180°.'),
                p('Metric units: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m. 1 kg = 1000 g. 1 litre = 1000 ml.'),
                key('To convert from a larger unit to a smaller unit, multiply. From 3 m to cm: 3 × 100 = 300 cm.', 'Converting units'),
              ],
            }),
            pg('ni2m-sh-p2', 'example', 'Worked examples', {
              blocks: [
                eg('Two angles in a triangle are 72° and 58°. Find the third angle.', ['The angles in a triangle add up to 180°.', '72 + 58 = 130.', '180 − 130 = 50.'], '50°'),
                eg('Convert 2.5 kg to grams.', ['1 kg = 1000 g.', '2.5 × 1000 = 2500 g.'], '2,500 g'),
                eg('How many faces, edges and vertices does a cube have?', ['A cube has 6 square faces.', 'It has 12 edges and 8 vertices (corners).'], '6 faces, 12 edges and 8 vertices'),
                tip('Before you convert, ask: am I going from a bigger unit to a smaller one? Then multiply.'),
              ],
            }),
            pg('ni2m-sh-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you try. Check which angle fact you need in each question.',
              questions: [
                num('ni2m-sh-p1q1', 'Two angles in a triangle are 72° and 58°. What is the third angle, in degrees?', 50, '72 + 58 = 130, and 180 − 130 = 50.', { hint: 'The angles in a triangle add up to 180°.' }),
                mcq('ni2m-sh-p1q2', 'What is the name of an angle that is exactly 90°?', ['Right angle', 'Acute angle', 'Obtuse angle', 'Straight angle'], 0, 'An angle of exactly 90° is a right angle.'),
                num('ni2m-sh-p1q3', 'Convert 3.5 litres to millilitres.', 3500, '1 litre = 1000 ml, so 3.5 × 1000 = 3500 ml.', { hint: 'Multiply by 1000.' }),
                mcq('ni2m-sh-p1q4', 'Which shape has 6 square faces, 12 edges and 8 vertices?', ['Cube', 'Square-based pyramid', 'Cylinder', 'Triangular prism'], 0, 'A cube has 6 square faces, 12 edges and 8 vertices.'),
              ],
            }),
            pg('ni2m-sh-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni2m-sh-q1', 'Angles around a point add up to 180°.', false, 'Angles around a point add up to 360°. Angles on a straight line add up to 180°.'),
                mcq('ni2m-sh-q2', 'Which is the longest length?', ['1.5 m', '120 cm', '1,400 mm', '95 cm'], 0, '1.5 m = 150 cm, 120 cm = 120 cm, 1,400 mm = 140 cm and 95 cm = 95 cm. So 1.5 m is the longest.'),
                fill('ni2m-sh-q3', 'How many millimetres are in 7 cm?', '[[1]]', [['70']], '1 cm = 10 mm, so 7 × 10 = 70 mm.'),
              ],
              blocks: [key('Angles: 180° on a line or in a triangle, 360° around a point or in a quadrilateral. To change a larger unit to a smaller unit, multiply.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Shape, space and measures checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          num('ni2m-sh-cp1', 'Two angles on a straight line are 115° and x°. What is x, in degrees?', 65, 'Angles on a straight line add up to 180°. 180 − 115 = 65.', { hint: 'Subtract 115 from 180.' }),
          mcq('ni2m-sh-cp2', 'Which angle is obtuse?', ['120°', '90°', '45°', '180°'], 0, 'An obtuse angle is between 90° and 180°.'),
          num('ni2m-sh-cp3', 'Convert 4.2 kg to grams.', 4200, '1 kg = 1000 g, so 4.2 × 1000 = 4200 g.', { hint: 'Multiply by 1000.' }),
          mcq('ni2m-sh-cp4', 'What do the angles in a quadrilateral add up to?', ['360°', '180°', '90°', '270°'], 0, 'A quadrilateral can be split into two triangles, so its angles add up to 2 × 180° = 360°.'),
          mcq('ni2m-sh-cp5', 'How many vertices does a cube have?', ['8', '6', '12', '4'], 0, 'A cube has 8 vertices (corners), 6 faces and 12 edges.'),
        ],
      },
      booster: [
        fill('ni2m-sh-b1', 'How many sides does a hexagon have?', '[[1]]', [['6']], 'A hexagon has 6 sides.'),
        num('ni2m-sh-b2', 'A triangle has angles 90° and 35°. What is the third angle, in degrees?', 55, '180 − 90 − 35 = 55.', { hint: 'Subtract both angles from 180.' }),
        mcq('ni2m-sh-b3', 'How many centimetres are in 2 metres?', ['200', '20', '2,000', '100'], 0, '1 m = 100 cm, so 2 × 100 = 200 cm.'),
      ],
    },
    {
      id: 'ni-ks2-data',
      title: 'Handling data',
      strand: 'Data',
      yearHint: 'P5–P7',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Collect and present data in tables, pictograms, bar charts and line graphs, and interpret them to answer questions.',
      objectives: [
        'Collect and present data using tables and graphs.',
        'Interpret data to answer questions.',
      ],
      skills: ['Reading tables and charts', 'Bar charts and pictograms', 'Line graphs'],
      sources: [NI_CURRICULUM],
      lessons: [
        {
          id: 'ni2m-data',
          title: 'Tables, charts and graphs',
          subtitle: 'Reading data to answer questions',
          objective: 'Read and interpret tables, pictograms, bar charts and line graphs, and choose a sensible way to present data.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Data', meaning: 'Facts or numbers that have been collected.' },
            { term: 'Frequency', meaning: 'How many times something happens or how many people chose an option.' },
            { term: 'Bar chart', meaning: 'A chart where the height of each bar shows the amount for each category.' },
            { term: 'Line graph', meaning: 'A graph that joins points with lines to show change over time.' },
          ],
          flashcards: [
            fc('What does the height of each bar show in a bar chart?', 'The amount or frequency for that category.'),
            fc('Which graph is best for showing temperature change during a day?', 'A line graph'),
            fc('In a pictogram, 1 symbol = 4 people. What do 3 symbols show?', '12 people'),
          ],
          pages: [
            pg('ni2m-da-p1', 'teach', 'Tables, charts and graphs', {
              tutorLine: 'Data tells a story. Let’s learn how to read tables, pictograms, bar charts and line graphs so we can answer questions from them.',
              blocks: [
                p('**Data** are facts or numbers we collect, for example the favourite fruit of every child in a class. We put data into tables and charts so that we can compare and answer questions.'),
                p('A **pictogram** uses pictures. Always read the key first. A **bar chart** uses bars: the taller the bar, the greater the amount. A **line graph** joins points to show how something changes over time, such as temperature through the day.'),
                table(['Question', 'How to answer'], [
                  ['Which fruit is most popular?', 'Find the tallest bar or the most symbols.'],
                  ['How many more chose apples than pears?', 'Subtract: apples − pears.'],
                  ['What was the temperature at 2 pm?', 'Find 2 pm on the line graph and read across to the value.'],
                ]),
                key('Read the title, the labels and the key before you answer. When you compare, subtract to find “how many more”.', 'Reading charts'),
              ],
            }),
            pg('ni2m-da-p2', 'example', 'Worked examples', {
              blocks: [
                eg('In a pictogram, 1 apple symbol = 3 apples. There are 4 symbols for red apples. How many red apples?', ['Read the key: 1 symbol stands for 3 apples.', 'Multiply: 4 × 3.'], '12 red apples'),
                eg('A bar chart shows 14 children like apples and 8 like pears. How many more like apples?', ['Find each amount: apples 14, pears 8.', 'Subtract: 14 − 8 = 6.'], '6 more children'),
                eg('A line graph shows the temperature at 9 am was 8°C and at 11 am was 12°C. How much did it rise?', ['Find both values: 8°C and 12°C.', 'Subtract: 12 − 8 = 4.'], 'It rose by 4°C'),
                tip('Check the scale on the axis. In some charts each grid line stands for 2, 5 or 10, not 1.'),
              ],
            }),
            pg('ni2m-da-p3', 'practice', 'Your turn', {
              tutorLine: 'Now you try. Read the key or the scale before you answer.',
              questions: [
                num('ni2m-da-p1q1', 'In a pictogram, 1 symbol = 3 apples. How many apples do 4 symbols show?', 12, 'Each symbol stands for 3 apples. 4 × 3 = 12.', { hint: 'Multiply by 3.' }),
                mcq('ni2m-da-p1q2', 'Which chart is best for showing how the temperature changes during a day?', ['Line graph', 'Pictogram', 'Venn diagram', 'Table of names'], 0, 'A line graph shows change over time.'),
                num('ni2m-da-p1q3', 'A bar chart shows 14 children like apples and 8 like pears. How many more like apples than pears?', 6, 'Subtract: 14 − 8 = 6.', { hint: 'Find the difference.' }),
                mcq('ni2m-da-p1q4', 'A table shows books read in four months: January 5, February 7, March 4, April 8. Which month had the most books read?', ['April', 'February', 'March', 'January'], 0, 'April has the highest value, 8 books.'),
              ],
            }),
            pg('ni2m-da-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('ni2m-da-q1', 'In a bar chart, the taller the bar, the greater the amount.', true, 'The height of the bar shows the amount for that category.'),
                mcq('ni2m-da-q2', 'A pictogram key says 1 star = 5 children. How many children do 3 stars show?', ['15', '8', '5', '35'], 0, '3 × 5 = 15 children.'),
              ],
              blocks: [key('Read the title, labels and key. For “how many more”, subtract.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Handling data checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          num('ni2m-da-cp1', 'A pictogram key says 1 symbol = 4 people. How many people do 5 symbols show?', 20, '5 × 4 = 20.', { hint: 'Multiply by 4.' }),
          mcq('ni2m-da-cp2', 'Which is best for showing change in temperature over a day?', ['Line graph', 'Pictogram', 'List of names', 'Venn diagram'], 0, 'A line graph shows how something changes over time.'),
          num('ni2m-da-cp3', 'A bar chart shows 18 children like football and 11 like rugby. How many more like football?', 7, '18 − 11 = 7.', { hint: 'Subtract to find the difference.' }),
          mcq('ni2m-da-cp4', 'A table shows plants grown each week: week 1: 3, week 2: 6, week 3: 9, week 4: 12. Which week had 9 plants?', ['Week 3', 'Week 2', 'Week 4', 'Week 1'], 0, 'The table shows 9 plants in week 3.'),
          tf('ni2m-da-cp5', 'You should always read the key on a pictogram before answering.', true, 'The key tells you what each symbol is worth.'),
        ],
      },
      booster: [
        num('ni2m-da-b1', 'In a pictogram, 1 symbol = 2 goals. How many goals do 6 symbols show?', 12, '6 × 2 = 12 goals.', { hint: 'Multiply by 2.' }),
        mcq('ni2m-da-b2', 'What does the height of a bar in a bar chart show?', ['The amount for that category', 'The name of the category', 'The time of day', 'The colour of the bar'], 0, 'The height of the bar shows the amount for that category.'),
        tf('ni2m-da-b3', 'A line graph can show how something changes over time.', true, 'A line graph joins points to show change over time.'),
      ],
    },
  ],
});

