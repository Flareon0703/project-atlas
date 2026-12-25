import { course, eg, fc, fill, key, mcq, num, p, pg, REVIEW_DATE, table, tf, tip, visual } from './builders';
import type { Course } from './types';

const CFW_SOURCE = 'https://hwb.gov.wales/curriculum-for-wales/mathematics-and-numeracy/';
const PS2_NOTE = 'Progression step 2 · typically learners aged 5–8. Progression steps are not tied to rigid statutory year objectives.';
const PS3_NOTE = 'Progression step 3 · typically learners aged 8–11. Progression steps are not tied to rigid statutory year objectives.';

export const walesPs2MathsFull: Course = course({
  id: 'wales-ps2-maths',
  nation: 'wales',
  stageId: 'wales-ps2',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Progression Step 2',
  subtitle: 'Curriculum for Wales · PS2',
  group: 'Mathematics and Numeracy',
  description: 'Counting in steps, place value, addition and subtraction, equal groups, shapes, measures and simple data. ' + PS2_NOTE,
  tutorId: 'felix',
  yearHint: 'PS2 · suggested Years 1–3',
  sources: [CFW_SOURCE],
  topics: [
    {
      id: 'wales-ps2-counting',
      title: 'Counting and place value',
      strand: 'Number',
      yearHint: 'PS2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Count forwards and backwards in steps of 2, 5 and 10, and read two-digit numbers as tens and ones.',
      objectives: [
        'Count forwards and backwards in equal steps.',
        'Understand place value in two-digit and three-digit numbers.',
      ],
      skills: ['Counting in steps', 'Tens and ones', 'Comparing numbers'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w2m-counting',
          title: 'Counting in steps and place value',
          subtitle: 'Steps of 2, 5 and 10; tens and ones',
          objective: 'Count forwards and backwards in steps of 2, 5 and 10 and describe a two-digit number as tens and ones.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Step', meaning: 'The amount you add or take away each time you count. Counting in 5s has a step of 5.' },
            { term: 'Tens', meaning: 'The second digit from the right in a whole number. In 47 the 4 is 4 tens, worth 40.' },
            { term: 'Ones', meaning: 'The last digit in a whole number. In 47 the 7 is 7 ones, worth 7.' },
          ],
          flashcards: [
            fc('Count in 5s from 10. What comes next?', '15'),
            fc('In 63, what is the 6 worth?', '60, or 6 tens.'),
            fc('What is the step when you count 20, 30, 40?', '10'),
          ],
          pages: [
            pg('w2m-count-p1', 'teach', 'Counting in steps', {
              tutorLine: 'Let’s count in steps of 2, 5 and 10. Steps help us reach bigger numbers quickly.',
              blocks: [
                p('Counting in **steps** means adding the same number each time. When you count in 2s you say 2, 4, 6, 8, 10. Each step adds 2.'),
                table(['Step', 'Counting pattern'], [
                  ['2s', '2, 4, 6, 8, 10, 12'],
                  ['5s', '5, 10, 15, 20, 25, 30'],
                  ['10s', '10, 20, 30, 40, 50, 60'],
                ]),
                p('Count **forwards** to make numbers bigger. Count **backwards** to make numbers smaller. Counting back in 10s from 50 gives 40, 30, 20, 10.'),
                key('Say the step, then add it each time. In 5s from 35: 35, 40, 45, 50.', 'Counting in steps'),
              ],
            }),
            pg('w2m-count-p2', 'example', 'Tens and ones', {
              blocks: [
                p('Every digit has a **place value**. In **47**, the 4 is in the tens place and the 7 is in the ones place. So 47 is 4 tens and 7 ones, which is 40 + 7.'),
                eg('What is 63 as tens and ones?', ['The 6 is in the tens place, so it is worth 60.', 'The 3 is in the ones place, so it is worth 3.', '63 = 6 tens + 3 ones = 60 + 3.'], '6 tens and 3 ones'),
                eg('Which is bigger: 68 or 71?', ['Compare the tens first: 68 has 6 tens and 71 has 7 tens.', '7 tens is more than 6 tens, so 71 is bigger.'], '71'),
                tip('To compare two numbers, look at the tens digit first. If the tens digits are the same, look at the ones digit.'),
              ],
            }),
            pg('w2m-count-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w2m-count-1q', 'Continue the pattern: 5, 10, 15, 20, …', ['25', '21', '24', '30'], 0, 'The pattern counts in 5s, so the next number is 20 + 5 = 25.'),
                fill('w2m-count-2q', 'Count in 2s: 8, 10, 12, [[1]], 16.', [['14']], 'The pattern adds 2 each time, so 12 + 2 = 14.'),
                mcq('w2m-count-3q', 'In the number 82, what is the value of the 8?', ['80', '8', '2', '70'], 0, 'The 8 is in the tens place, so it is worth 8 tens = 80.'),
                num('w2m-count-4q', 'What number comes next when you count back in 10s from 70?', 60, 'Counting back in 10s subtracts 10: 70 − 10 = 60.', { hint: 'Take away 10.' }),
              ],
            }),
            pg('w2m-count-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w2m-count-q1', 'Count in 10s: 30, 40, 50, …', ['60', '55', '51', '45'], 0, 'The pattern adds 10 each time, so 50 + 10 = 60.'),
                fill('w2m-count-q2', 'In 35, the 3 is worth 30 and the 5 is worth [[1]].', [['5', 'five']], 'The 5 is in the ones place, so it is worth 5.'),
                tf('w2m-count-q3', 'Counting back in 5s from 25 gives 20 next.', true, 'Counting back in 5s subtracts 5: 25 − 5 = 20.'),
              ],
              blocks: [key('Counting in steps, place value and comparing numbers help us understand every number.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Counting and place value checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('w2m-count-cp1', 'Count in 2s: 4, 6, 8, …', ['10', '9', '12', '7'], 0, 'Add 2 each time: 8 + 2 = 10.'),
          fill('w2m-count-cp2', 'Count in 5s: 15, 20, 25, [[1]].', [['30']], '25 + 5 = 30.'),
          mcq('w2m-count-cp3', 'In 54, which digit is in the tens place?', ['5', '4', '54', '0'], 0, 'The 5 is in the tens place. The 4 is in the ones place.'),
          mcq('w2m-count-cp4', 'Which number is the biggest?', ['91', '89', '79', '90'], 0, 'Compare the tens digits: 91 has 9 tens, and its ones digit 1 is more than the 0 in 90, so 91 is the biggest.'),
          tf('w2m-count-cp5', 'Counting back in 10s from 45 gives 35.', true, '45 − 10 = 35.'),
        ],
      },
      booster: [
        mcq('w2m-count-b1', 'Count in 10s: 10, 20, 30, …', ['40', '35', '31', '50'], 0, '30 + 10 = 40.'),
        fill('w2m-count-b2', 'Count back in 2s: 10, 8, 6, [[1]].', [['4']], '6 − 2 = 4.'),
        mcq('w2m-count-b3', 'What is the value of the 7 in 27?', ['7 ones', '7 tens', '70', '2'], 0, 'The 7 is in the ones place, so it is worth 7.'),
      ],
    },
    {
      id: 'wales-ps2-add-sub',
      title: 'Addition and subtraction',
      strand: 'Number',
      yearHint: 'PS2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use number bonds to 10 and 20, partition numbers into tens and ones, and add and subtract two-digit numbers.',
      objectives: [
        'Recall and use addition and subtraction facts.',
        'Use mental and written strategies to add and subtract.',
      ],
      skills: ['Number bonds', 'Partitioning', 'Checking with the inverse'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w2m-add-sub',
          title: 'Adding and subtracting',
          subtitle: 'Number bonds, partitioning and written methods',
          objective: 'Add and subtract two-digit numbers using number bonds and partitioning into tens and ones.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Number bond', meaning: 'A pair of numbers that make a given total, such as 7 + 3 = 10.' },
            { term: 'Inverse', meaning: 'The opposite operation that undoes the first. Addition and subtraction are inverses.' },
            { term: 'Partition', meaning: 'To split a number into its parts, such as 27 = 20 + 7.' },
          ],
          flashcards: [
            fc('What number bonds with 6 to make 10?', '4'),
            fc('If 8 + 7 = 15, what is 15 − 7?', '8'),
            fc('What is 34 + 20?', '54'),
          ],
          pages: [
            pg('w2m-addsub-p1', 'teach', 'Number bonds', {
              tutorLine: 'We can add and subtract in our heads using facts we already know. Let’s start with number bonds.',
              blocks: [
                p('**Number bonds** are pairs of numbers that make a total. The bonds to 10 are 1 + 9, 2 + 8, 3 + 7, 4 + 6 and 5 + 5.'),
                table(['Bond to 10', 'Fact family'], [
                  ['2 + 8 = 10', '10 − 8 = 2 and 10 − 2 = 8'],
                  ['7 + 3 = 10', '10 − 3 = 7 and 10 − 7 = 3'],
                  ['5 + 5 = 10', '10 − 5 = 5'],
                ]),
                p('Adding and subtracting are **inverse** operations. If 6 + 4 = 10, then 10 − 4 = 6. Bonds help you add quickly: 9 + 4 = 9 + 1 + 3 = 10 + 3 = 13.'),
                key('Bonds to 10 help you cross ten. 8 + 5 = 8 + 2 + 3 = 10 + 3 = 13.', 'Bridge through 10'),
              ],
            }),
            pg('w2m-addsub-p2', 'example', 'Partitioning to add and subtract', {
              blocks: [
                eg('Work out 27 + 15', ['Split each number into tens and ones: 27 = 20 + 7 and 15 = 10 + 5.', 'Add the tens: 20 + 10 = 30. Add the ones: 7 + 5 = 12.', 'Add the two answers: 30 + 12 = 42.'], '42'),
                eg('Work out 43 − 18', ['Place the bigger number first: 43.', 'Subtract the tens: 43 − 10 = 33.', 'Subtract the ones: 33 − 8 = 25.'], '25'),
                eg('Check by counting on from 18 to 43', ['18 → 20 is +2.', '20 → 40 is +20.', '40 → 43 is +3.', 'In total: 2 + 20 + 3 = 25.'], '25'),
                tip('Always check addition by subtracting: if 27 + 15 = 42, then 42 − 15 should be 27.'),
              ],
            }),
            pg('w2m-addsub-p3', 'practice', 'Your turn', {
              questions: [
                num('w2m-addsub-1q', 'What number goes with 7 to make 10?', 3, '7 + 3 = 10, so the missing number is 3.', { hint: 'Count on from 7 to 10.' }),
                num('w2m-addsub-2q', 'Work out 36 + 25.', 61, '30 + 20 = 50 and 6 + 5 = 11. Then 50 + 11 = 61.', { hint: 'Add the tens, then the ones.' }),
                mcq('w2m-addsub-3q', 'Work out 52 − 17.', ['35', '45', '29', '34'], 0, '52 − 10 = 42, then 42 − 7 = 35.'),
                fill('w2m-addsub-4q', 'If 8 + 6 = 14, then 14 − 6 = [[1]].', [['8']], 'Addition and subtraction are inverse operations, so 14 − 6 = 8.'),
              ],
            }),
            pg('w2m-addsub-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w2m-addsub-q1', 'Which number bond makes 20?', ['13 + 7', '12 + 7', '14 + 7', '16 + 5'], 0, '13 + 7 = 20. The other sums are not 20.'),
                num('w2m-addsub-q2', 'Work out 64 − 28.', 36, '64 − 20 = 44, then 44 − 8 = 36.', { hint: 'Subtract the tens first, then the ones.' }),
                tf('w2m-addsub-q3', '45 + 30 = 75.', true, 'Adding 3 tens to 45 gives 75.'),
              ],
              blocks: [key('Use number bonds, partition into tens and ones, and check subtraction with addition.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Addition and subtraction checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('w2m-addsub-cp1', 'What is 9 + 4?', ['13', '12', '14', '11'], 0, '9 + 1 = 10, then 10 + 3 = 13.'),
          num('w2m-addsub-cp2', 'Work out 48 + 27.', 75, '40 + 20 = 60 and 8 + 7 = 15. Then 60 + 15 = 75.'),
          mcq('w2m-addsub-cp3', 'Work out 71 − 26.', ['45', '55', '35', '46'], 0, '71 − 20 = 51, then 51 − 6 = 45.'),
          fill('w2m-addsub-cp4', 'Find the missing number: 15 + [[1]] = 22.', [['7']], '22 − 15 = 7, so 15 + 7 = 22.'),
          tf('w2m-addsub-cp5', 'If 17 + 8 = 25, then 25 − 8 = 17.', true, 'Subtraction is the inverse of addition.'),
        ],
      },
      booster: [
        num('w2m-addsub-b1', 'What number goes with 6 to make 10?', 4, '6 + 4 = 10.', { hint: 'Count on from 6 to 10.' }),
        mcq('w2m-addsub-b2', 'Work out 30 + 40.', ['70', '34', '77', '30'], 0, '3 tens + 4 tens = 7 tens = 70.'),
        fill('w2m-addsub-b3', 'Work out 23 + 6 = [[1]].', [['29']], 'Add the ones: 3 + 6 = 9, so 23 + 6 = 29.'),
      ],
    },
    {
      id: 'wales-ps2-multiply',
      title: 'Multiplication and division',
      strand: 'Number',
      yearHint: 'PS2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Understand multiplication as equal groups and arrays, use the 2, 5 and 10 times tables, and share amounts equally.',
      objectives: [
        'Understand multiplication as repeated addition and equal groups.',
        'Recall simple multiplication facts.',
      ],
      skills: ['Equal groups', 'Arrays', '2, 5 and 10 times tables', 'Equal sharing'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w2m-multiply',
          title: 'Equal groups: multiplying and sharing',
          subtitle: 'Arrays, times tables and equal sharing',
          objective: 'Use equal groups, arrays and the 2, 5 and 10 times tables to multiply, and share amounts equally to divide.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Multiply', meaning: 'To find the total of equal groups, such as 3 groups of 4.' },
            { term: 'Array', meaning: 'Objects arranged in equal rows and columns.' },
            { term: 'Divide', meaning: 'To share an amount into equal groups.' },
          ],
          flashcards: [
            fc('What is 3 × 5?', '15'),
            fc('What is 20 ÷ 5?', '4'),
            fc('3 groups of 10 is…?', '30'),
          ],
          pages: [
            pg('w2m-mult-p1', 'teach', 'Equal groups', {
              tutorLine: 'Multiplying is a fast way to add equal groups. Let’s see how it works.',
              blocks: [
                p('**Multiplication** is repeated addition of equal groups. 3 groups of 4 is 4 + 4 + 4 = 12, which we write as 3 × 4 = 12.'),
                p('An **array** arranges objects in rows and columns. 2 rows of 5 gives 2 × 5 = 10. Counting in steps is the same as a times table.'),
                table(['Times table', 'Counting pattern'], [
                  ['2×', '2, 4, 6, 8, 10, 12'],
                  ['5×', '5, 10, 15, 20, 25, 30'],
                  ['10×', '10, 20, 30, 40, 50, 60'],
                ]),
                key('3 × 4 means 3 groups of 4. 4 × 3 gives the same answer: 12.', 'Equal groups'),
              ],
            }),
            pg('w2m-mult-p2', 'example', 'Sharing and dividing', {
              blocks: [
                p('**Division** shares a number into equal groups. 12 ÷ 3 asks: how many in each group if 12 is shared into 3 equal groups? The answer is 4, because 3 × 4 = 12.'),
                eg('There are 15 apples shared equally onto 5 plates. How many on each plate?', ['Find 15 ÷ 5.', 'Think: 5 × ? = 15.', '5 × 3 = 15, so each plate gets 3 apples.'], '3 apples'),
                eg('A baker packs cakes in boxes of 2. How many cakes are in 6 boxes?', ['This is 6 groups of 2: 6 × 2.', 'Count in 2s six times: 2, 4, 6, 8, 10, 12.', 'There are 12 cakes.'], '12 cakes'),
                tip('Multiplication and division are opposites: if 5 × 3 = 15, then 15 ÷ 5 = 3 and 15 ÷ 3 = 5.'),
              ],
            }),
            pg('w2m-mult-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w2m-mult-1q', 'There are 4 bags with 5 marbles in each bag. How many marbles are there in total?', ['20', '9', '15', '25'], 0, '4 groups of 5 is 4 × 5 = 20.'),
                num('w2m-mult-2q', 'Work out 6 × 10.', 60, '6 groups of 10 is 60.', { hint: 'Count in 10s six times.' }),
                mcq('w2m-mult-3q', 'Share 12 sweets equally between 4 children. How many sweets does each child get?', ['3', '4', '8', '6'], 0, '12 ÷ 4 = 3 because 4 × 3 = 12.'),
                fill('w2m-mult-4q', '2, 4, 6, 8, [[1]], 12 are the first multiples of 2.', [['10']], 'Counting in 2s gives 10 after 8.'),
              ],
            }),
            pg('w2m-mult-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w2m-mult-q1', 'What is 3 × 5?', ['15', '8', '12', '20'], 0, '3 groups of 5 gives 5 + 5 + 5 = 15.'),
                num('w2m-mult-q2', 'Work out 20 ÷ 5.', 4, '5 × 4 = 20, so 20 ÷ 5 = 4.', { hint: 'How many 5s make 20?' }),
                tf('w2m-mult-q3', '5 × 2 gives the same answer as 2 × 5.', true, 'Both give 10.'),
              ],
              blocks: [key('Use times tables to multiply. Use them backwards to divide.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Multiplication and division checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('w2m-mult-cp1', 'There are 3 boxes with 10 pencils in each. How many pencils are there?', ['30', '13', '23', '40'], 0, '3 × 10 = 30.'),
          num('w2m-mult-cp2', 'Work out 5 × 4.', 20, '5 + 5 + 5 + 5 = 20.', { hint: 'Count in 5s four times.' }),
          mcq('w2m-mult-cp3', 'Share 10 biscuits equally between 2 children. How many does each child get?', ['5', '2', '8', '20'], 0, '10 ÷ 2 = 5 because 2 × 5 = 10.'),
          fill('w2m-mult-cp4', '10, 20, 30, [[1]], 50 are multiples of 10.', [['40']], 'Add 10 each time: 30 + 10 = 40.'),
          tf('w2m-mult-cp5', 'Dividing is sharing into equal groups.', true, 'Division shares an amount into equal groups.'),
        ],
      },
      booster: [
        mcq('w2m-mult-b1', 'What is 2 × 6?', ['12', '8', '10', '16'], 0, '2 groups of 6 is 12.'),
        num('w2m-mult-b2', 'Work out 15 ÷ 5.', 3, '5 × 3 = 15, so 15 ÷ 5 = 3.', { hint: 'How many 5s make 15?' }),
        fill('w2m-mult-b3', '5, 10, 15, [[1]] are multiples of 5.', [['20']], '15 + 5 = 20.'),
      ],
    },
    {
      id: 'wales-ps2-shape',
      title: 'Shape, measures and data',
      strand: 'Geometry and data',
      yearHint: 'PS2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name everyday 2D and 3D shapes, measure and compare length, mass and capacity, and read simple pictograms.',
      objectives: [
        'Recognise and describe everyday 2D and 3D shapes.',
        'Measure and compare lengths, masses and capacities.',
      ],
      skills: ['2D and 3D shapes', 'Measuring in standard units', 'Reading pictograms'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w2m-shape-data',
          title: 'Shapes, measures and data',
          subtitle: 'Sides, corners, faces; units of measure; pictograms',
          objective: 'Describe 2D and 3D shapes, choose suitable units to measure length, mass and capacity, and read a pictogram using its key.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: '2D shape', meaning: 'A flat shape with sides and corners, such as a triangle or a square.' },
            { term: '3D shape', meaning: 'A solid shape with faces, such as a cube or a sphere.' },
            { term: 'Capacity', meaning: 'How much a container can hold. It is measured in millilitres or litres.' },
            { term: 'Pictogram', meaning: 'A chart that uses pictures or symbols to show amounts. A key tells you what each symbol is worth.' },
          ],
          flashcards: [
            fc('How many sides does a triangle have?', '3'),
            fc('Which unit measures mass?', 'Grams or kilograms.'),
            fc('In a pictogram, one star stands for 2 children. What do 4 stars show?', '8 children.'),
          ],
          pages: [
            pg('w2m-shape-p1', 'teach', '2D and 3D shapes', {
              tutorLine: 'Shapes are all around us. Some are flat and some are solid. Let’s name their parts.',
              blocks: [
                p('**2D shapes** are flat. **3D shapes** are solid. Sides are the straight lines of a 2D shape. Corners are where two sides meet. Faces are the flat surfaces of a 3D shape.'),
                table(['Shape', 'What to look for'], [
                  ['Circle', 'One curved edge, no corners'],
                  ['Triangle', '3 straight sides and 3 corners'],
                  ['Square', '4 equal sides and 4 corners'],
                  ['Rectangle', '4 sides and 4 corners; opposite sides equal'],
                  ['Cube', '6 square faces'],
                  ['Sphere', 'One curved surface, like a ball'],
                  ['Cuboid', '6 rectangular faces'],
                ]),
                key('Sides and corners belong to 2D shapes. Faces belong to 3D shapes.', 'Shape words'),
                tip('A party hat has a curved base and comes to a point. It is like a cone.'),
              ],
            }),
            pg('w2m-shape-p2', 'example', 'Measuring and reading data', {
              blocks: [
                p('We measure **length** in millimetres (mm), centimetres (cm) and metres (m). We measure **mass** in grams (g) and kilograms (kg). We measure **capacity** in millilitres (ml) and litres (l).'),
                eg('Measure a pencil that starts at 0 cm and ends at 12 cm.', ['Line up one end with 0 on the ruler.', 'Read the number at the other end.', 'The pencil is 12 cm long.'], '12 cm'),
                table(['Measure', 'Units you will use'], [
                  ['Length', 'mm, cm, m'],
                  ['Mass', 'g, kg'],
                  ['Capacity', 'ml, l'],
                ]),
                eg('Read a pictogram', ['The key shows that one star stands for 2 children.', 'Three stars stand for 3 × 2 = 6 children.'], '6 children'),
                tip('Always read the key on a pictogram. One picture may stand for more than one thing.'),
              ],
            }),
            pg('w2m-shape-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w2m-shape-1q', 'Which shape has 3 straight sides?', ['Triangle', 'Square', 'Circle', 'Rectangle'], 0, 'A triangle has 3 straight sides and 3 corners.'),
                mcq('w2m-shape-2q', 'Which 3D shape is like a ball?', ['Sphere', 'Cube', 'Cuboid', 'Cone'], 0, 'A sphere has one curved surface, like a football.'),
                fill('w2m-shape-3q', 'A ribbon is 8 cm long. Two ribbons are [[1]] cm long altogether.', [['16']], '8 + 8 = 16 cm.'),
                num('w2m-shape-4q', 'In a pictogram, one symbol stands for 5 children. How many children do 2 symbols show?', 10, '2 symbols stand for 2 × 5 = 10 children.', { hint: 'Each symbol is worth 5.' }),
              ],
            }),
            pg('w2m-shape-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w2m-shape-q1', 'How many faces does a cube have?', ['6', '4', '8', '12'], 0, 'A cube has 6 square faces: top, bottom and four sides.'),
                mcq('w2m-shape-q2', 'Which unit is best to measure the amount of water in a bottle?', ['Litres', 'Kilograms', 'Centimetres', 'Metres'], 0, 'The amount of liquid is measured in litres or millilitres.'),
                fill('w2m-shape-q3', 'A jug holds 2 litres. Half of it is [[1]] litre.', [['1']], 'Half of 2 litres is 1 litre.'),
              ],
              blocks: [key('Shapes have sides, corners and faces. Length is measured in mm, cm and m; mass in g and kg; capacity in ml and l. Read the key on a pictogram.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Shape, measures and data checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('w2m-shape-cp1', 'Which shape has 4 equal sides and 4 corners?', ['Square', 'Rectangle', 'Triangle', 'Circle'], 0, 'A square has 4 equal sides and 4 corners.'),
          mcq('w2m-shape-cp2', 'Which 3D shape has 6 square faces?', ['Cube', 'Sphere', 'Cone', 'Cylinder'], 0, 'A cube has 6 square faces.'),
          fill('w2m-shape-cp3', 'A rope is 6 m long. Two ropes are [[1]] m long altogether.', [['12']], '6 + 6 = 12 m.'),
          num('w2m-shape-cp4', 'One symbol on a pictogram stands for 10 children. How many children do 3 symbols show?', 30, '3 × 10 = 30.', { hint: 'Each symbol is worth 10.' }),
          mcq('w2m-shape-cp5', 'Which unit is best to measure the mass of an apple?', ['Grams', 'Metres', 'Litres', 'Minutes'], 0, 'Mass is measured in grams or kilograms.'),
        ],
      },
      booster: [
        mcq('w2m-shape-b1', 'How many corners does a square have?', ['4', '3', '5', '6'], 0, 'A square has 4 corners.'),
        fill('w2m-shape-b2', 'A bottle holds 1 litre of juice. Two bottles hold [[1]] litres.', [['2']], '1 + 1 = 2 litres.'),
        mcq('w2m-shape-b3', 'Which unit is best to measure the length of a classroom?', ['Metres', 'Grams', 'Litres', 'Seconds'], 0, 'Length is measured in millimetres, centimetres or metres.'),
      ],
    },
  ],
});

export const walesPs3MathsFull: Course = course({
  id: 'wales-ps3-maths',
  nation: 'wales',
  stageId: 'wales-ps3',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Progression Step 3',
  subtitle: 'Curriculum for Wales · PS3',
  group: 'Mathematics and Numeracy',
  description: 'Place value with decimals, fractions, decimals and percentages, written methods for the four operations, ratio and sequences, and geometry and data. ' + PS3_NOTE,
  tutorId: 'felix',
  yearHint: 'PS3 · suggested Years 4–6',
  sources: [CFW_SOURCE],
  topics: [
    {
      id: 'wales-ps3-place-value',
      title: 'Place value and decimals',
      strand: 'Number',
      yearHint: 'PS3',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read, write and compare numbers with up to two decimal places, and round to the nearest whole number or one decimal place.',
      objectives: [
        'Read, write and compare numbers with up to two decimal places.',
        'Round numbers to the nearest whole number or decimal place.',
      ],
      skills: ['Tenths and hundredths', 'Comparing decimals', 'Rounding'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w3m-place-value',
          title: 'Decimals and rounding',
          subtitle: 'Tenths, hundredths and rounding',
          objective: 'Read and compare numbers with up to two decimal places and round them to the nearest whole number or one decimal place.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Tenth', meaning: 'One part out of ten equal parts. 0.1 is one tenth and 1/10.' },
            { term: 'Hundredth', meaning: 'One part out of a hundred equal parts. 0.01 is one hundredth and 1/100.' },
            { term: 'Decimal place', meaning: 'A position after the decimal point. 4.37 has two decimal places.' },
          ],
          flashcards: [
            fc('What is the first column after the decimal point?', 'Tenths.'),
            fc('Round 6.48 to one decimal place.', '6.5'),
            fc('Which is bigger: 0.6 or 0.58?', '0.6, because 0.6 = 0.60.'),
          ],
          pages: [
            pg('w3m-pv-p1', 'teach', 'Tenths and hundredths', {
              tutorLine: 'Let’s look at place value again, this time with decimals. Every column still has a value.',
              blocks: [
                p('Numbers after the decimal point show parts of a whole. The first column after the point is **tenths**. The second column is **hundredths**.'),
                p('In **4.37**, the 4 is worth 4 ones, the 3 is worth 3 tenths (0.3) and the 7 is worth 7 hundredths (0.07). So 4.37 = 4 + 0.3 + 0.07.'),
                table(['Number', 'Tenths', 'Hundredths'], [
                  ['0.4', '4 tenths', '0.40 = 40 hundredths'],
                  ['0.25', '2 tenths', '25 hundredths'],
                  ['3.06', '0 tenths', '6 hundredths'],
                ]),
                key('0.1 = one tenth = 1/10. 0.01 = one hundredth = 1/100. 10 hundredths make one tenth.', 'Decimals'),
              ],
            }),
            pg('w3m-pv-p2', 'example', 'Comparing and rounding', {
              blocks: [
                eg('Which is bigger: 3.5 or 3.45?', ['Write both numbers with two decimal places: 3.50 and 3.45.', 'Compare the tenths: 5 tenths is more than 4 tenths.', 'So 3.5 is bigger.'], '3.5'),
                eg('Round 3.68 to the nearest whole number', ['Look at the tenths digit: 6.', '6 is 5 or more, so round the ones digit up.', '3 rounds up to 4.'], '4'),
                eg('Round 5.472 to one decimal place', ['The first decimal place is 4 tenths.', 'Look at the next digit: 7.', '7 is 5 or more, so round 4 up to 5.'], '5.5'),
                tip('When comparing decimals, give both numbers the same number of decimal places by adding zeros. 0.5 = 0.50.'),
              ],
            }),
            pg('w3m-pv-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w3m-pv-1q', 'What is the value of the 8 in 2.83?', ['0.8', '0.08', '8', '80'], 0, 'The 8 is in the tenths column, so it is worth 0.8.'),
                mcq('w3m-pv-2q', 'Which number is bigger: 0.6 or 0.58?', ['0.6', '0.58', 'They are equal', 'You cannot tell'], 0, '0.6 = 0.60, and 0.60 is bigger than 0.58.'),
                num('w3m-pv-3q', 'Round 7.82 to the nearest whole number.', 8, 'The tenths digit is 8, which is 5 or more, so 7.82 rounds up to 8.', { hint: 'Look at the tenths digit.' }),
                fill('w3m-pv-4q', 'Round 4.267 to one decimal place: [[1]]', [['4.3']], 'The tenths digit is 2. The hundredths digit is 6, so round up to 4.3.'),
              ],
            }),
            pg('w3m-pv-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w3m-pv-q1', 'Write 0.7 as hundredths.', ['0.70', '7.0', '0.07', '70'], 0, '0.7 = 7 tenths = 70 hundredths, written 0.70.'),
                num('w3m-pv-q2', 'Round 12.36 to one decimal place.', 12.4, 'The tenths digit is 3. The hundredths digit is 6, so round up to 12.4.', { hint: 'Look at the hundredths digit.' }),
                tf('w3m-pv-q3', '0.25 is bigger than 0.3.', false, '0.25 = 25 hundredths and 0.3 = 30 hundredths, so 0.3 is bigger.'),
              ],
              blocks: [key('Tenths are first after the point, hundredths second. To round, look at the next digit: 5 or more rounds up.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Place value and decimals checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('w3m-pv-cp1', 'In 6.49, what is the value of the 4?', ['0.4', '0.04', '4', '40'], 0, 'The 4 is in the tenths column, so it is worth 0.4.'),
          mcq('w3m-pv-cp2', 'Which number is the largest?', ['0.7', '0.68', '0.069', '0.6'], 0, '0.7 = 0.700, which is bigger than 0.68, 0.6 and 0.069.'),
          num('w3m-pv-cp3', 'Round 9.25 to one decimal place.', 9.3, 'The tenths digit is 2. The hundredths digit is 5, so round up to 9.3.', { hint: 'A 5 means round up.' }),
          fill('w3m-pv-cp4', 'Round 15.61 to the nearest whole number: [[1]]', [['16']], 'The tenths digit is 6, so round up: 16.'),
          tf('w3m-pv-cp5', '0.09 is the same as 9 hundredths.', true, 'The second column after the decimal point is hundredths.'),
        ],
      },
      booster: [
        mcq('w3m-pv-b1', 'What is 0.3 + 0.4?', ['0.7', '0.07', '7', '0.34'], 0, '3 tenths + 4 tenths = 7 tenths = 0.7.'),
        num('w3m-pv-b2', 'Round 2.8 to the nearest whole number.', 3, 'The tenths digit is 8, so round up to 3.'),
        fill('w3m-pv-b3', '0.5 = [[1]] tenths.', [['5']], 'The 5 is in the tenths column.'),
      ],
    },
    {
      id: 'wales-ps3-fractions',
      title: 'Fractions, decimals and percentages',
      strand: 'Number',
      yearHint: 'PS3',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Understand fractions as equal parts of a whole, find fractions of amounts, make equivalent fractions, and link fractions, decimals and percentages.',
      objectives: [
        'Develop an understanding of fractions as parts of a whole.',
        'Find simple equivalent fractions and percentages.',
      ],
      skills: ['Fractions of amounts', 'Equivalent fractions', 'Linking fractions, decimals and percentages'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w3m-fractions',
          title: 'Fractions, decimals and percentages',
          subtitle: 'Parts of a whole and how they link',
          objective: 'Find fractions of amounts, make equivalent fractions, and convert between simple fractions, decimals and percentages.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Numerator', meaning: 'The top number of a fraction. It tells how many parts you have.' },
            { term: 'Denominator', meaning: 'The bottom number of a fraction. It tells how many equal parts the whole is split into.' },
            { term: 'Equivalent fractions', meaning: 'Fractions that show the same amount, such as 1/2 and 2/4.' },
            { term: 'Percentage', meaning: 'A part out of 100. 25% means 25 out of every 100.' },
          ],
          flashcards: [
            fc('What is 3/4 of 20?', '15'),
            fc('Write 0.75 as a percentage.', '75%'),
            fc('Simplify 6/8.', '3/4'),
          ],
          pages: [
            pg('w3m-frac-p1', 'teach', 'Fractions of amounts', {
              tutorLine: 'A fraction describes equal parts of a whole. Let’s use fractions to find parts of amounts.',
              blocks: [
                p('In **3/4**, the bottom number (the **denominator**) says the whole is split into 4 equal parts. The top number (the **numerator**) says we take 3 of them.'),
                p('To find a fraction of an amount, divide by the denominator, then multiply by the numerator. To find 3/4 of 20: 20 ÷ 4 = 5, then 5 × 3 = 15.'),
                table(['Fraction', 'Words', 'Equal to'], [
                  ['1/2', 'one half', '0.5 = 50%'],
                  ['1/4', 'one quarter', '0.25 = 25%'],
                  ['3/4', 'three quarters', '0.75 = 75%'],
                  ['1/10', 'one tenth', '0.1 = 10%'],
                  ['1/5', 'one fifth', '0.2 = 20%'],
                ]),
                key('To change a decimal to a percentage, multiply by 100. 0.25 = 25%. 0.7 = 70%.', 'Linking them'),
              ],
            }),
            pg('w3m-frac-p2', 'example', 'Equivalent fractions and percentages', {
              blocks: [
                eg('Find an equivalent fraction for 2/3 with denominator 9', ['What do you multiply 3 by to get 9? 3 × 3 = 9.', 'Multiply the numerator by the same number: 2 × 3 = 6.'], '6/9'),
                eg('Write 0.6 as a fraction in its simplest form', ['0.6 means 6 tenths, so 6/10.', 'Divide the top and bottom by 2: 3/5.'], '3/5'),
                eg('Find 35% of 60', ['10% of 60 = 6, so 30% of 60 = 18.', '5% of 60 = 3.', '35% = 18 + 3 = 21.'], '21'),
                tip('To simplify a fraction, divide the top and the bottom by the same number until no common factor is left.'),
              ],
            }),
            pg('w3m-frac-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w3m-frac-1q', 'Which fraction is equivalent to 1/2?', ['4/8', '2/3', '3/4', '1/4'], 0, '4/8 simplifies to 1/2 when you divide the top and bottom by 4.'),
                num('w3m-frac-2q', 'What is 1/4 of 32?', 8, '32 ÷ 4 = 8.', { hint: 'Divide by the denominator.' }),
                fill('w3m-frac-3q', 'Write 0.3 as a fraction in tenths: [[1]]/10', [['3']], '0.3 means 3 tenths, so 0.3 = 3/10.'),
                mcq('w3m-frac-4q', 'Which percentage is the same as 0.75?', ['75%', '7.5%', '0.75%', '50%'], 0, '0.75 × 100 = 75%.'),
              ],
            }),
            pg('w3m-frac-p4', 'quiz', 'Check and recap', {
              questions: [
                num('w3m-frac-q1', 'What is 3/5 of 40?', 24, '40 ÷ 5 = 8, then 8 × 3 = 24.', { hint: 'Divide by 5, then multiply by 3.' }),
                mcq('w3m-frac-q2', 'Write 2/5 as a percentage.', ['40%', '25%', '20%', '50%'], 0, '2/5 = 4/10 = 0.4 = 40%.'),
                tf('w3m-frac-q3', '6/8 simplifies to 3/4.', true, 'Divide the top and bottom of 6/8 by 2 to get 3/4.'),
              ],
              blocks: [key('Divide by the denominator, multiply by the numerator. Use place value to switch between fractions, decimals and percentages.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Fractions, decimals and percentages checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          num('w3m-frac-cp1', 'What is 2/3 of 18?', 12, '18 ÷ 3 = 6, then 6 × 2 = 12.', { hint: 'Divide by 3 first.' }),
          mcq('w3m-frac-cp2', 'Which fraction is equivalent to 3/4?', ['9/12', '4/5', '3/8', '6/10'], 0, 'Multiply the top and bottom of 3/4 by 3 to get 9/12.'),
          mcq('w3m-frac-cp3', 'Which percentage is the same as 0.4?', ['40%', '4%', '0.4%', '14%'], 0, '0.4 × 100 = 40%.'),
          fill('w3m-frac-cp4', 'Write 0.7 as a percentage: [[1]]%', [['70']], '0.7 × 100 = 70%.'),
          num('w3m-frac-cp5', 'Find 1/10 of 250.', 25, '250 ÷ 10 = 25.', { hint: 'Dividing by 10 moves each digit one place to the right.' }),
        ],
      },
      booster: [
        mcq('w3m-frac-b1', 'What is 1/2 of 14?', ['7', '2', '28', '12'], 0, '14 ÷ 2 = 7.'),
        num('w3m-frac-b2', 'What is 1/4 of 20?', 5, '20 ÷ 4 = 5.', { hint: 'Share 20 into 4 equal parts.' }),
        fill('w3m-frac-b3', '0.5 is the same as [[1]]%.', [['50']], '0.5 × 100 = 50%.'),
      ],
    },
    {
      id: 'wales-ps3-four-ops',
      title: 'The four operations',
      strand: 'Number',
      yearHint: 'PS3',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use column methods for addition and subtraction, short multiplication and division, and solve multi-step problems.',
      objectives: [
        'Use efficient written methods for all four operations.',
        'Solve multi-step problems using reasoning.',
      ],
      skills: ['Column addition and subtraction', 'Short multiplication and division', 'Multi-step problem solving'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w3m-four-ops',
          title: 'Written methods for the four operations',
          subtitle: 'Column methods, short division and multi-step problems',
          objective: 'Use column addition and subtraction, short multiplication and short division, and apply them to multi-step problems.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Carry', meaning: 'To move a group of ten into the next column when a column adds up to 10 or more.' },
            { term: 'Exchange', meaning: 'To swap one unit in a column for ten units in the column to its right, so you can subtract.' },
            { term: 'Remainder', meaning: 'The amount left over when a number does not divide exactly.' },
          ],
          flashcards: [
            fc('Work out 356 + 278.', '634'),
            fc('Work out 47 × 6.', '282'),
            fc('Work out 96 ÷ 4.', '24'),
          ],
          pages: [
            pg('w3m-ops-p1', 'teach', 'Column addition and subtraction', {
              tutorLine: 'Let’s use written methods. Line up the digits by place value, and always start with the ones column.',
              blocks: [
                p('Line up the digits by place value when you use **column methods**. Always start with the ones column.'),
                eg('Work out 356 + 278 with column addition', ['Ones: 6 + 8 = 14. Write 4, carry 1 ten.', 'Tens: 5 + 7 + 1 = 13. Write 3, carry 1 hundred.', 'Hundreds: 3 + 2 + 1 = 6.'], '634'),
                eg('Work out 502 − 138 with column subtraction', ['Ones: 2 − 8 cannot be done, so exchange. There are no tens, so exchange 1 hundred for 10 tens, then 1 ten for 10 ones.', 'Ones: 12 − 8 = 4.', 'Tens: 9 − 3 = 6.', 'Hundreds: 4 − 1 = 3.'], '364'),
                key('Line up ones, tens and hundreds. Carry when a column makes 10 or more. Exchange when you cannot subtract.', 'Column methods'),
              ],
            }),
            pg('w3m-ops-p2', 'example', 'Multiplication, division and multi-step problems', {
              blocks: [
                eg('Work out 47 × 6', ['Ones: 7 × 6 = 42. Write 2, carry 4 tens.', 'Tens: 4 × 6 = 24, plus the carried 4 = 28.'], '282'),
                eg('Work out 96 ÷ 4 using short division', ['4 into 9 goes 2 times with 1 left over.', 'Bring the 1 across to make 16.', '4 into 16 goes 4 times. There is no remainder.'], '24'),
                eg('Three bags of apples cost £2.40 each. Priya pays with £10. How much change does she get?', ['3 × £2.40 = £7.20.', '£10 − £7.20 = £2.80.'], '£2.80'),
                tip('In a multi-step problem, work out what you need to find first. Then do the operations one at a time and write down each answer.'),
              ],
            }),
            pg('w3m-ops-p3', 'practice', 'Your turn', {
              questions: [
                num('w3m-ops-1q', 'Work out 365 + 287.', 652, 'Ones: 5 + 7 = 12 (write 2, carry 1). Tens: 6 + 8 + 1 = 15 (write 5, carry 1). Hundreds: 3 + 2 + 1 = 6. Answer 652.', { hint: 'Carry across when a column makes 10 or more.' }),
                mcq('w3m-ops-2q', 'Work out 403 − 147.', ['256', '356', '266', '264'], 0, 'Exchange to subtract: 403 − 147 = 256.'),
                num('w3m-ops-3q', 'Work out 38 × 7.', 266, '7 × 8 = 56 (write 6, carry 5). 7 × 30 = 210, plus 5 = 215. 210 + 56 = 266.', { hint: 'Split 38 into 30 and 8.' }),
                mcq('w3m-ops-4q', 'Work out 84 ÷ 6.', ['14', '13', '12', '16'], 0, '6 × 14 = 84, so 84 ÷ 6 = 14.'),
              ],
            }),
            pg('w3m-ops-p4', 'quiz', 'Check and recap', {
              questions: [
                num('w3m-ops-q1', 'Work out 256 + 379.', 635, '6 + 9 = 15; 5 + 7 + 1 = 13; 2 + 3 + 1 = 6. Answer 635.', { hint: 'Remember the carries.' }),
                num('w3m-ops-q2', 'Work out 72 ÷ 3.', 24, '72 ÷ 3 = 24.', { hint: 'Split 72 into 60 and 12.' }),
                mcq('w3m-ops-q3', 'Two tickets cost £6.50 each. Sam pays with a £20 note. How much change does Sam get?', ['£7', '£13', '£6.50', '£14'], 0, '2 × £6.50 = £13. £20 − £13 = £7.'),
              ],
              blocks: [key('Line up place value for column methods. Carry in addition and multiplication. Exchange in subtraction and division.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'The four operations checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          num('w3m-ops-cp1', 'Work out 478 + 159.', 637, '8 + 9 = 17; 7 + 5 + 1 = 13; 4 + 1 + 1 = 6. Answer 637.'),
          num('w3m-ops-cp2', 'Work out 600 − 284.', 316, '600 − 284 = 316. Check: 316 + 284 = 600.', { hint: 'Exchange from the hundreds.' }),
          mcq('w3m-ops-cp3', 'Work out 57 × 4.', ['228', '208', '218', '238'], 0, '50 × 4 = 200 and 7 × 4 = 28, so 228.'),
          num('w3m-ops-cp4', 'Work out 92 ÷ 4.', 23, '4 × 23 = 92, so 92 ÷ 4 = 23.', { hint: 'Split 92 into 80 and 12.' }),
          mcq('w3m-ops-cp5', 'A school has 4 classes of 28 children. 5 children are away. How many children are in school?', ['107', '112', '102', '117'], 0, '4 × 28 = 112. Then 112 − 5 = 107.'),
        ],
      },
      booster: [
        num('w3m-ops-b1', 'Work out 46 + 37.', 83, '6 + 7 = 13 (write 3, carry 1). 4 + 3 + 1 = 8. Answer 83.'),
        mcq('w3m-ops-b2', 'Work out 25 × 3.', ['75', '65', '85', '45'], 0, '20 × 3 = 60 and 5 × 3 = 15, so 75.'),
        num('w3m-ops-b3', 'Work out 48 ÷ 4.', 12, '4 × 12 = 48, so 48 ÷ 4 = 12.', { hint: 'Split 48 into 40 and 8.' }),
      ],
    },
    {
      id: 'wales-ps3-ratio',
      title: 'Ratio, proportion and algebra',
      strand: 'Algebra and multiplicative reasoning',
      yearHint: 'PS3',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use simple ratio and proportion, scale recipes and amounts, and find rules for number sequences.',
      objectives: [
        'Begin to use ratio and proportion in simple contexts.',
        'Explore number patterns and sequences.',
      ],
      skills: ['Simple ratio', 'Scaling', 'Number sequences and rules'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w3m-ratio-patterns',
          title: 'Ratio, proportion and sequences',
          subtitle: 'Simple ratio, scaling and number patterns',
          objective: 'Use ratio notation, share an amount in a simple ratio, and use a rule to continue a number sequence.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ratio', meaning: 'A way to compare two amounts, written with a colon, such as 1:3.' },
            { term: 'Equivalent ratios', meaning: 'Ratios that show the same relationship, such as 2:3 and 4:6.' },
            { term: 'Term', meaning: 'A number in a sequence.' },
            { term: 'Rule', meaning: 'The instruction that tells you how to get from one term to the next.' },
          ],
          flashcards: [
            fc('Share 40 in the ratio 3:5.', '15 and 25'),
            fc('What is the next term: 5, 9, 13, 17, …?', '21'),
            fc('Is 2:5 the same as 4:10?', 'Yes, both parts were multiplied by 2.'),
          ],
          pages: [
            pg('w3m-ratio-p1', 'teach', 'What ratio means', {
              tutorLine: 'A ratio compares two amounts. Let’s see how to write, scale and share with ratios.',
              blocks: [
                p('A **ratio** compares two amounts, written with a colon, such as **1:3**. It means for every 1 of the first thing there are 3 of the second.'),
                p('A recipe uses 2 cups of flour for every 3 cups of milk. The ratio of flour to milk is 2:3. If you double the recipe, you use 4 cups of flour and 6 cups of milk. The ratio stays 2:3.'),
                visual({ widget: 'ratioBar', partsA: 1, partsB: 3, labelA: 'squash', labelB: 'water' }, '1 part squash for every 3 parts water.'),
                key('Scale a ratio by multiplying both parts by the same number. 2:3 scaled by 2 is 4:6, and by 5 is 10:15.', 'Equivalent ratios'),
              ],
            }),
            pg('w3m-ratio-p2', 'example', 'Sequences and sharing', {
              blocks: [
                eg('What is the next term: 5, 9, 13, 17, …?', ['Find the difference between terms: 9 − 5 = 4 and 13 − 9 = 4.', 'The rule is add 4.', '17 + 4 = 21.'], '21'),
                eg('A sequence starts at 3 and adds 2 each time: 3, 5, 7, 9, … What is the 10th term?', ['Each term is 2 times its position number, plus 1.', 'For position 10: 2 × 10 + 1 = 21.'], '21'),
                eg('Share 40 in the ratio 3:5', ['Total parts: 3 + 5 = 8.', 'One part: 40 ÷ 8 = 5.', 'Shares: 3 × 5 = 15 and 5 × 5 = 25.'], '15 and 25'),
                tip('Check your shares add back to the original amount. 15 + 25 = 40 ✓'),
              ],
            }),
            pg('w3m-ratio-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w3m-ratio-1q', 'A ratio of 2:5 is the same as which ratio?', ['4:10', '2:10', '5:2', '4:7'], 0, 'Multiply both parts by 2: 2:5 = 4:10.'),
                num('w3m-ratio-2q', 'Share 24 in the ratio 1:2. What is the larger share?', 16, 'Total parts = 3. One part = 24 ÷ 3 = 8. Larger share = 2 × 8 = 16.', { hint: 'Find one part first.' }),
                fill('w3m-ratio-3q', 'Find the next term: 4, 8, 12, 16, [[1]]', [['20']], 'The rule is add 4, so 16 + 4 = 20.'),
                mcq('w3m-ratio-4q', 'Squash is mixed with water in the ratio 1:4. How much water is needed with 2 parts of squash?', ['8 parts', '6 parts', '4 parts', '2 parts'], 0, 'Multiply both parts by 2: 1:4 = 2:8, so 8 parts of water.'),
              ],
            }),
            pg('w3m-ratio-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w3m-ratio-q1', 'Share 30 in the ratio 2:3.', ['12 and 18', '10 and 20', '15 and 15', '6 and 24'], 0, 'Total parts = 5. One part = 30 ÷ 5 = 6. Shares are 12 and 18.'),
                fill('w3m-ratio-q2', 'The sequence 6, 11, 16, 21 increases by [[1]] each time.', [['5']], '11 − 6 = 5.'),
                tf('w3m-ratio-q3', 'The ratio 3:4 is the same as 9:12.', true, 'Multiply both parts by 3: 3:4 = 9:12.'),
              ],
              blocks: [key('Ratios scale by multiplying both parts by the same number. In a sequence, find the difference between terms to get the rule.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Ratio, proportion and algebra checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('w3m-ratio-cp1', 'Which ratio is equivalent to 1:4?', ['3:12', '2:6', '4:1', '1:8'], 0, 'Multiply both parts by 3: 1:4 = 3:12.'),
          num('w3m-ratio-cp2', 'Share 36 in the ratio 4:5. What is the smaller share?', 16, 'Total parts = 9. One part = 36 ÷ 9 = 4. Smaller share = 4 × 4 = 16.', { hint: 'Find how many parts there are in total.' }),
          fill('w3m-ratio-cp3', 'Next term: 3, 7, 11, 15, [[1]]', [['19']], 'Add 4 each time: 15 + 4 = 19.'),
          mcq('w3m-ratio-cp4', 'A sequence follows the rule “multiply the position number by 2, then add 1”. What is the 5th term?', ['11', '10', '12', '9'], 0, '2 × 5 + 1 = 11.'),
          num('w3m-ratio-cp5', 'Share 45 in the ratio 2:3. What is the larger share?', 27, 'Total parts = 5. One part = 45 ÷ 5 = 9. Larger share = 3 × 9 = 27.'),
        ],
      },
      booster: [
        mcq('w3m-ratio-b1', 'Simplify the ratio 4:8.', ['1:2', '2:1', '4:8', '1:4'], 0, 'Divide both parts by 4: 1:2.'),
        fill('w3m-ratio-b2', 'Next term: 10, 20, 30, [[1]]', [['40']], 'Add 10 each time.'),
        num('w3m-ratio-b3', 'Share 10 in the ratio 1:4. What is the larger share?', 8, 'Total parts 5, one part 2, larger share 4 × 2 = 8.'),
      ],
    },
    {
      id: 'wales-ps3-geometry',
      title: 'Geometry, measures and data',
      strand: 'Geometry and data',
      yearHint: 'PS3',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Calculate the perimeter and area of rectangles and right-angled triangles, and read charts and tables to find the mean and compare values.',
      objectives: [
        'Calculate perimeter and area of simple shapes.',
        'Interpret and present data in tables, charts and graphs.',
      ],
      skills: ['Perimeter', 'Area', 'Reading charts', 'The mean'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'w3m-geometry-data',
          title: 'Perimeter, area and data',
          subtitle: 'Measuring shapes and reading charts',
          objective: 'Calculate the perimeter and area of rectangles and right-angled triangles, and find the mean and differences from tables and charts.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Perimeter', meaning: 'The distance all the way around the edge of a shape.' },
            { term: 'Area', meaning: 'The amount of flat space inside a shape, measured in square units such as cm².' },
            { term: 'Mean', meaning: 'Add all the values and divide by how many values there are.' },
          ],
          flashcards: [
            fc('What is the formula for the area of a rectangle?', 'Area = length × width'),
            fc('What is the mean of 4 and 8?', '6'),
            fc('A square has sides of 5 cm. What is its perimeter?', '20 cm'),
          ],
          pages: [
            pg('w3m-geo-p1', 'teach', 'Perimeter and area', {
              tutorLine: 'Perimeter is the distance around a shape. Area is the space inside it. Let’s measure both.',
              blocks: [
                p('**Perimeter** is the distance all the way around a shape. **Area** is the amount of flat space inside it, measured in square units such as cm².'),
                p('For a rectangle with length 8 cm and width 3 cm: perimeter = 8 + 3 + 8 + 3 = 22 cm. Area = length × width = 8 × 3 = 24 cm².'),
                visual({ widget: 'angle', degrees: 90, label: 'A right angle' }, 'The corners of a rectangle are right angles. A right angle is 90°.'),
                key('Perimeter of a rectangle = 2 × (length + width). Area of a rectangle = length × width. A right-angled triangle is half of a rectangle, so its area = (base × height) ÷ 2.', 'Formulas'),
              ],
            }),
            pg('w3m-geo-p2', 'example', 'Reading charts and finding the mean', {
              blocks: [
                table(['Day', 'Books read'], [
                  ['Monday', '4'],
                  ['Tuesday', '6'],
                  ['Wednesday', '2'],
                  ['Thursday', '8'],
                ]),
                eg('How many more books were read on Thursday than on Monday?', ['Thursday: 8. Monday: 4.', '8 − 4 = 4.'], '4 more books'),
                eg('Find the mean number of books read per day', ['Add: 4 + 6 + 2 + 8 = 20.', 'There are 4 days.', 'Mean = 20 ÷ 4 = 5.'], '5 books'),
                eg('Find the area of a right-angled triangle with base 10 cm and height 6 cm', ['Area = (base × height) ÷ 2.', '10 × 6 = 60.', '60 ÷ 2 = 30 cm².'], '30 cm²'),
                tip('Check the units: perimeter is in cm (or m), and area is in cm² (or m²).'),
              ],
            }),
            pg('w3m-geo-p3', 'practice', 'Your turn', {
              questions: [
                num('w3m-geo-1q', 'A rectangle is 9 cm long and 4 cm wide. What is its perimeter in centimetres?', 26, 'Perimeter = 2 × (9 + 4) = 2 × 13 = 26 cm.', { unit: 'cm', hint: 'Add length and width, then double.' }),
                num('w3m-geo-2q', 'A rectangle is 6 cm long and 5 cm wide. What is its area in cm²?', 30, 'Area = length × width = 6 × 5 = 30 cm².', { unit: 'cm²' }),
                mcq('w3m-geo-3q', 'A bar chart shows that 12 children walk to school and 8 come by car. How many more walk than come by car?', ['4', '20', '8', '12'], 0, '12 − 8 = 4.'),
                mcq('w3m-geo-4q', 'Find the mean of 3, 7, 5 and 9.', ['6', '5', '24', '7'], 0, '3 + 7 + 5 + 9 = 24, and 24 ÷ 4 = 6.'),
              ],
            }),
            pg('w3m-geo-p4', 'quiz', 'Check and recap', {
              questions: [
                num('w3m-geo-q1', 'A square has sides of 7 cm. What is its perimeter in centimetres?', 28, 'Perimeter = 4 × 7 = 28 cm.', { unit: 'cm' }),
                num('w3m-geo-q2', 'A right-angled triangle has base 8 cm and height 5 cm. What is its area in cm²?', 20, 'Area = (8 × 5) ÷ 2 = 40 ÷ 2 = 20 cm².', { unit: 'cm²', hint: 'Area = (base × height) ÷ 2.' }),
                mcq('w3m-geo-q3', 'The mean of 4 numbers is 6. What is their total?', ['24', '10', '6', '18'], 0, 'Total = mean × number of values = 6 × 4 = 24.'),
              ],
              blocks: [key('Perimeter goes around the outside. Area is the space inside. The mean = total ÷ number of values.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Geometry, measures and data checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          num('w3m-geo-cp1', 'A rectangle is 12 cm long and 5 cm wide. What is its perimeter in centimetres?', 34, '2 × (12 + 5) = 2 × 17 = 34 cm.', { unit: 'cm' }),
          mcq('w3m-geo-cp2', 'What is the area of a square with sides of 6 cm?', ['36 cm²', '24 cm²', '12 cm²', '18 cm²'], 0, 'Area = 6 × 6 = 36 cm².'),
          num('w3m-geo-cp3', 'Find the mean of 2, 8, 5, 9 and 6.', 6, '2 + 8 + 5 + 9 + 6 = 30, and 30 ÷ 5 = 6.', { hint: 'Add all five numbers first.' }),
          mcq('w3m-geo-cp4', 'A line graph shows a plant is 8 cm tall on Monday and 14 cm tall on Friday. How much did it grow?', ['6 cm', '22 cm', '5 cm', '8 cm'], 0, '14 − 8 = 6 cm.'),
          num('w3m-geo-cp5', 'A right-angled triangle has base 12 cm and height 4 cm. What is its area in cm²?', 24, 'Area = (12 × 4) ÷ 2 = 48 ÷ 2 = 24 cm².', { unit: 'cm²' }),
        ],
      },
      booster: [
        num('w3m-geo-b1', 'A rectangle is 5 cm by 3 cm. What is its area in cm²?', 15, 'Area = 5 × 3 = 15 cm².', { unit: 'cm²' }),
        mcq('w3m-geo-b2', 'What is the mean of 4 and 8?', ['6', '12', '4', '8'], 0, '4 + 8 = 12, and 12 ÷ 2 = 6.'),
        num('w3m-geo-b3', 'A square has sides of 5 cm. What is its perimeter in centimetres?', 20, '4 × 5 = 20 cm.', { unit: 'cm' }),
      ],
    },
  ],
});
