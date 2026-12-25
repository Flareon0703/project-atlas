import { course, eg, fc, fill, key, mcq, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul, visual } from './builders';
import type { Course } from './types';

const NC = 'https://www.gov.uk/government/publications/national-curriculum-in-england-framework-for-key-stages-1-to-4';

export const engKs1Maths: Course = course({
  id: 'eng-ks1-maths',
  nation: 'england',
  stageId: 'eng-ks1',
  subjectId: 'maths',
  title: 'KS1 Mathematics',
  subtitle: 'Key Stage 1 · Years 1–2',
  description: 'First steps in maths for Years 1 and 2: counting and place value to 100, addition and subtraction facts, equal groups, halves and quarters, everyday measurement and shapes.',
  tutorId: 'felix',
  yearHint: 'Years 1–2',
  sources: [NC],
  topics: [
    {
      id: 'ks1-number',
      title: 'Number and place value',
      strand: 'Number',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Count forwards and backwards to 100, count in steps of 2, 5 and 10, and split numbers into tens and ones.',
      objectives: [
        'Count to and across 100, forwards and backwards.',
        'Count in steps of 2, 5 and 10; read and write numbers to 100.',
      ],
      skills: ['Counting forwards and backwards', 'Tens and ones', 'Comparing numbers'],
      sources: [NC],
      lessons: [
        {
          id: 'ks1m-number-lesson',
          title: 'Numbers to 100',
          subtitle: 'Counting, tens and ones',
          objective: 'Count to 100 forwards and backwards, and split numbers into tens and ones.',
          minutes: 8,
          tutorId: 'felix',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Tens', meaning: 'Groups of ten. In 34, the 3 tells you there are 3 tens.' },
            { term: 'Ones', meaning: 'The single units left over. In 34, the 4 is 4 ones.' },
            { term: 'Digit', meaning: 'A single number symbol from 0 to 9.' },
          ],
          flashcards: [
            fc('What does the digit 3 mean in 34?', '3 tens, which is 30.'),
            fc('What comes after 59 when you count in tens?', '69.'),
          ],
          pages: [
            pg('ks1m-n-1', 'teach', 'Counting to 100', {
              tutorLine: 'Hi, I’m Felix! Let’s count, spot tens and ones, and meet numbers up to 100 together.',
              blocks: [
                p('We count numbers in order: 1, 2, 3, 4, 5 … all the way to 100. When we count **forwards**, the numbers get bigger. When we count **backwards**, the numbers get smaller.'),
                visual({ widget: 'numberLine', min: 0, max: 100, ticks: 10, marks: [{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 50, label: '50' }, { value: 100, label: '100' }] }, 'Count in tens along the number line: 10, 20, 30 … 100.'),
                p('Every number up to 100 is made of **tens** and **ones**. In **34**, the 3 is in the tens place, so it means 30. The 4 is in the ones place, so it means 4. Together: 30 + 4 = 34.'),
                table(['Number', 'Tens', 'Ones', 'How many?'], [
                  ['25', '2', '5', '2 tens and 5 ones = 20 + 5'],
                  ['40', '4', '0', '4 tens and 0 ones = 40'],
                  ['67', '6', '7', '6 tens and 7 ones = 60 + 7'],
                ]),
                key('The tens digit tells you how many groups of ten. The ones digit tells you how many are left over.', 'Remember'),
                tip('Counting in 2s, 5s and 10s helps you spot patterns: 5, 10, 15, 20 …', 'Pattern spotting'),
              ],
            }),
            pg('ks1m-n-2', 'example', 'Let’s try together', {
              blocks: [
                eg('Which number is 5 tens and 2 ones?', ['5 tens = 50', '2 ones = 2', '50 + 2 = 52'], '52'),
                eg('Count on in tens: 24, 34, 44, … What comes next?', ['Each step adds 10.', 'The tens digit goes up by 1: 2, 3, 4, 5.', 'The ones digit stays the same.'], '54'),
                tip('When you count in tens, only the tens digit changes. The ones digit stays the same.', 'Quick tip'),
              ],
            }),
            pg('ks1m-n-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('ks1m-n-p1', 'Which number has 3 tens and 6 ones?', ['36', '63', '30', '306'], 0, '3 tens = 30 and 6 ones = 6, so 30 + 6 = 36.'),
                mcq('ks1m-n-p2', 'What number is one more than 49?', ['50', '48', '40', '59'], 0, 'One more than 49 is 50. The ones digit becomes 0 and the tens go from 4 to 5.'),
                fill('ks1m-n-p3', 'Counting in 5s: 5, 10, 15, 20, [[1]], 30.', [['25']], 'Each step adds 5. 20 + 5 = 25.'),
                num('ks1m-n-p4', 'How many tens are in the number 70?', 7, '70 is 7 groups of ten: 7 × 10 = 70.', { hint: 'Look at the tens digit of 70.' }),
                order('ks1m-n-p5', 'Put these numbers in order from smallest to largest.', ['14', '41', '24', '4'], [3, 0, 2, 1], 'Put the smallest first: 4, 14, 24, 41. Compare tens first, then ones.'),
              ],
            }),
            pg('ks1m-n-4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks1m-n-q1', 'In the number 82, the digit 8 means 8 tens.', true, 'The 8 is in the tens place, so it means 8 tens, which is 80.'),
                mcq('ks1m-n-q2', 'Which number is 20 + 7?', ['27', '72', '207', '9'], 0, '20 + 7 = 27: 2 tens and 7 ones.'),
                fill('ks1m-n-q3', 'Count backwards: 30, 29, 28, [[1]], 26.', [['27']], 'Counting backwards in ones, one less each time: 28 − 1 = 27.'),
              ],
              blocks: [key('Numbers to 100 are made of tens and ones. Count in 2s, 5s and 10s to spot patterns.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Number and place value checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks1m-n-cp1', 'Which number has 7 tens and 0 ones?', ['70', '17', '7', '71'], 0, '7 tens and 0 ones make 70.'),
          mcq('ks1m-n-cp2', 'What is 10 more than 36?', ['46', '26', '37', '40'], 0, 'Adding 10 makes the tens digit go up by 1: 36 + 10 = 46.'),
          fill('ks1m-n-cp3', 'Counting in 2s: 2, 4, 6, [[1]], 10.', [['8']], 'Each step adds 2. 6 + 2 = 8.'),
          tf('ks1m-n-cp4', 'The number 59 is less than 61.', true, '59 comes before 61 when you count, so 59 is less than 61.'),
          order('ks1m-n-cp5', 'Put these numbers in order from smallest to largest.', ['30', '13', '23', '3'], [3, 1, 2, 0], 'Smallest first: 3, 13, 23, 30.'),
        ],
      },
      booster: [
        mcq('ks1m-n-b1', 'How many ones are in 45?', ['5', '4', '45', '9'], 0, '45 has 4 tens and 5 ones, so there are 5 ones.'),
        fill('ks1m-n-b2', 'Counting in 10s: 10, 20, 30, [[1]], 50.', [['40']], 'Each step adds 10. 30 + 10 = 40.'),
        mcq('ks1m-n-b3', 'Which number is greater: 28 or 82?', ['82', '28', 'They are the same', 'Neither'], 0, '82 has 8 tens and 28 has 2 tens, so 82 is greater.'),
      ],
    },
    {
      id: 'ks1-add-sub',
      title: 'Addition and subtraction',
      strand: 'Number',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn number bonds to 10 and 20, add by making ten, and subtract by taking away or counting on.',
      objectives: [
        'Represent and use number bonds and related subtraction facts within 20.',
        'Add and subtract one-digit and two-digit numbers to 20.',
      ],
      skills: ['Number bonds', 'Adding by making ten', 'Subtraction facts'],
      sources: [NC],
      lessons: [
        {
          id: 'ks1m-addsub-lesson',
          title: 'Adding and taking away',
          subtitle: 'Number bonds and facts to 20',
          objective: 'Use number bonds and place value to add and subtract numbers to 20.',
          minutes: 9,
          tutorId: 'felix',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Number bond', meaning: 'Two numbers that add together to make a target number. 7 + 3 = 10 is a bond for 10.' },
            { term: 'Total', meaning: 'The answer when you add numbers together.' },
            { term: 'Difference', meaning: 'The answer when you subtract one number from another.' },
          ],
          flashcards: [
            fc('What number bond goes with 6 to make 10?', '4, because 6 + 4 = 10.'),
            fc('What is 15 − 8?', '7, because 8 + 7 = 15.'),
          ],
          pages: [
            pg('ks1m-a-1', 'teach', 'Number bonds and facts', {
              tutorLine: 'Addition puts groups together. Subtraction takes them away. Number bonds help you do both quickly!',
              blocks: [
                p('A **number bond** is a pair of numbers that add up to a target. Bonds for 10 are very useful: 1 + 9, 2 + 8, 3 + 7, 4 + 6 and 5 + 5.'),
                visual({ widget: 'numberLine', min: 0, max: 20, ticks: 20, marks: [{ value: 10, label: '10' }, { value: 20, label: '20' }] }, 'The number line helps you count on and count back.'),
                p('To add **8 + 5**, make 10 first: 8 + 2 = 10, then 10 + 3 = 13. To subtract **15 − 8**, count on from 8 to 15: 8 + 7 = 15, so 15 − 8 = 7.'),
                key('Make 10 first when you add. Count on when you subtract.', 'Two handy strategies'),
                ul(['Addition: put groups together to find the total.', 'Subtraction: take away, or find the difference between two numbers.', 'Number bonds work both ways: if 3 + 7 = 10, then 10 − 3 = 7 and 10 − 7 = 3.']),
              ],
            }),
            pg('ks1m-a-2', 'example', 'Making ten', {
              blocks: [
                eg('Work out 9 + 4.', ['9 needs 1 more to make 10.', 'Split 4 into 1 and 3.', '9 + 1 = 10, then 10 + 3 = 13.'], '13'),
                eg('Work out 13 − 6.', ['Count on from 6 to 13: 7, 8, 9, 10, 11, 12, 13.', 'That is 7 counts.', 'So 13 − 6 = 7.'], '7'),
                tip('Check your answer with a related fact: if 13 − 6 = 7, then 7 + 6 should make 13.', 'Checking tip'),
              ],
            }),
            pg('ks1m-a-3', 'practice', 'Your turn', {
              tutorLine: 'Try these. Draw dots or use a number line if it helps.',
              questions: [
                mcq('ks1m-a-p1', 'Which number goes with 7 to make 10?', ['3', '2', '4', '7'], 0, '7 + 3 = 10, so 3 is the missing bond.'),
                mcq('ks1m-a-p2', 'What is 6 + 7?', ['13', '12', '14', '11'], 0, 'Make 10: 6 + 4 = 10, then 10 + 3 = 13.'),
                fill('ks1m-a-p3', '8 + [[1]] = 15', [['7']], '8 + 7 = 15. You can count on from 8 to 15.'),
                num('ks1m-a-p4', 'What is 14 − 5?', 9, '14 − 4 = 10, then 10 − 1 = 9.', { hint: 'Take away 4 first to get to 10.' }),
                mcq('ks1m-a-p5', 'Sam has 9 stickers. He gives 4 to his friend. How many stickers does Sam have left?', ['5', '13', '4', '6'], 0, '9 − 4 = 5. Sam has 5 stickers left.'),
              ],
            }),
            pg('ks1m-a-4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks1m-a-q1', 'If 8 + 5 = 13, then 13 − 5 = 8.', true, 'Addition and subtraction are inverses: they undo each other.'),
                mcq('ks1m-a-q2', 'What is 5 + 5 + 4?', ['14', '13', '10', '9'], 0, '5 + 5 = 10, then 10 + 4 = 14.'),
                fill('ks1m-a-q3', '17 − [[1]] = 9', [['8']], '8 + 9 = 17, so 17 − 8 = 9.'),
              ],
              blocks: [key('Use bonds to 10 and count on to add and subtract quickly.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Addition and subtraction checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks1m-a-cp1', 'Which number goes with 6 to make 10?', ['4', '3', '5', '6'], 0, '6 + 4 = 10.'),
          mcq('ks1m-a-cp2', 'What is 8 + 6?', ['14', '13', '12', '15'], 0, '8 + 2 = 10, then 10 + 4 = 14.'),
          fill('ks1m-a-cp3', '16 − [[1]] = 8', [['8']], '8 + 8 = 16, so 16 − 8 = 8.'),
          tf('ks1m-a-cp4', 'When you add two numbers, the answer is always bigger than both numbers.', false, 'Not always! Adding 0 gives the same number: 5 + 0 = 5. Adding a number greater than 0 does make the total bigger.'),
          mcq('ks1m-a-cp5', 'There are 12 birds on a wall. 5 fly away. How many birds are left?', ['7', '17', '6', '8'], 0, '12 − 5 = 7. Count on from 5 to 12, or take 2 to reach 10 then 3 more.'),
        ],
      },
      booster: [
        mcq('ks1m-a-b1', 'What is 10 − 3?', ['7', '6', '8', '3'], 0, '3 + 7 = 10, so 10 − 3 = 7.'),
        fill('ks1m-a-b2', '9 + [[1]] = 16', [['7']], '9 + 1 = 10, then 10 + 6 = 16, so 9 + 7 = 16.'),
        mcq('ks1m-a-b3', 'What is 4 + 4 + 4?', ['12', '8', '10', '16'], 0, '4 + 4 = 8, then 8 + 4 = 12.'),
      ],
    },
    {
      id: 'ks1-mult-div',
      title: 'Multiplication and division',
      strand: 'Number',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Understand multiplication as equal groups and division as sharing, and count in 2s, 5s and 10s.',
      objectives: [
        'Count in twos, fives and tens.',
        'Understand multiplication as equal groups and simple sharing.',
      ],
      skills: ['Equal groups', 'Arrays', 'Sharing equally'],
      sources: [NC],
      lessons: [
        {
          id: 'ks1m-multdiv-lesson',
          title: 'Equal groups and sharing',
          subtitle: 'Multiply and divide',
          objective: 'Use equal groups, arrays and sharing to solve simple multiplication and division problems.',
          minutes: 9,
          tutorId: 'felix',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Equal groups', meaning: 'Groups that each have the same number of things.' },
            { term: 'Array', meaning: 'Objects arranged in rows and columns.' },
            { term: 'Share equally', meaning: 'Give the same amount to each person or group.' },
          ],
          flashcards: [
            fc('What is 2 + 2 + 2 + 2 as a multiplication?', '4 × 2 = 8.'),
            fc('Share 10 sweets equally between 2 children. How many each?', '5 each, because 10 ÷ 2 = 5.'),
          ],
          pages: [
            pg('ks1m-m-1', 'teach', 'Equal groups', {
              tutorLine: 'Multiplying is a fast way to add equal groups. Dividing is sharing fairly. Let’s try both!',
              blocks: [
                p('When groups are **equal**, every group has the same amount. 3 bags with 5 apples in each bag is 3 equal groups of 5. Adding 5 + 5 + 5 takes time. Multiplying is quicker: **3 × 5 = 15**.'),
                visual({ widget: 'numberLine', min: 0, max: 20, ticks: 20, marks: [{ value: 2, label: '2' }, { value: 4, label: '4' }, { value: 6, label: '6' }, { value: 8, label: '8' }, { value: 10, label: '10' }] }, 'Skip count in 2s: 2, 4, 6, 8, 10 …'),
                p('**Sharing** means splitting a total equally. If 10 sweets are shared between 2 children, each child gets 5. We write **10 ÷ 2 = 5**. Sharing is the same as dividing.'),
                key('Multiplication: equal groups put together. Division: a total shared equally.', 'Remember'),
                ul(['Count in 2s: 2, 4, 6, 8, 10 …', 'Count in 5s: 5, 10, 15, 20 …', 'Count in 10s: 10, 20, 30, 40 …']),
              ],
            }),
            pg('ks1m-m-2', 'example', 'Arrays and sharing', {
              blocks: [
                eg('There are 4 rows of 3 stars. How many stars?', ['Each row is an equal group of 3.', '4 × 3 = 12', 'Count in 3s: 3, 6, 9, 12.'], '12 stars'),
                eg('Share 12 pencils equally between 4 pots.', ['Give one pencil to each pot at a time.', 'Keep going until all pencils are given out.', 'Each pot has 3 pencils, so 12 ÷ 4 = 3.'], '3 pencils in each pot'),
                tip('Multiplication and division undo each other: 4 × 3 = 12, so 12 ÷ 4 = 3 and 12 ÷ 3 = 4.', 'Fact family'),
              ],
            }),
            pg('ks1m-m-3', 'practice', 'Your turn', {
              tutorLine: 'Look for equal groups. Draw them if that helps.',
              questions: [
                mcq('ks1m-m-p1', 'What is 2 + 2 + 2 + 2 + 2?', ['10', '8', '12', '5'], 0, 'There are five equal groups of 2, so 5 × 2 = 10.'),
                mcq('ks1m-m-p2', 'What is 10 ÷ 2?', ['5', '8', '12', '20'], 0, 'Sharing 10 equally between 2 gives 5 each, because 2 × 5 = 10.'),
                fill('ks1m-m-p3', 'Counting in 5s: 5, 10, 15, [[1]], 25.', [['20']], 'Each step adds 5. 15 + 5 = 20.'),
                num('ks1m-m-p4', 'There are 3 plates with 2 biscuits on each plate. How many biscuits are there?', 6, '3 equal groups of 2: 3 × 2 = 6.', { unit: 'biscuits', hint: 'Count in 2s: 2, 4, 6.' }),
                mcq('ks1m-m-p5', 'Share 15 grapes equally between 5 children. How many grapes does each child get?', ['3', '5', '10', '2'], 0, '5 × 3 = 15, so 15 ÷ 5 = 3. Each child gets 3 grapes.'),
              ],
            }),
            pg('ks1m-m-4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks1m-m-q1', '4 × 5 is the same as 5 + 5 + 5 + 5.', true, '4 × 5 means 4 equal groups of 5.'),
                mcq('ks1m-m-q2', 'Which calculation finds the total of 3 groups of 10?', ['3 × 10', '3 + 10', '10 − 3', '10 ÷ 3'], 0, '3 groups of 10 is 3 × 10 = 30.'),
                fill('ks1m-m-q3', '20 ÷ 2 = [[1]]', [['10']], '2 × 10 = 20, so 20 shared between 2 is 10 each.'),
              ],
              blocks: [key('Multiplying puts equal groups together. Dividing shares a total equally.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Multiplication and division checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks1m-m-cp1', 'What is 5 + 5 + 5?', ['15', '10', '20', '5'], 0, '3 equal groups of 5: 3 × 5 = 15.'),
          fill('ks1m-m-cp2', 'Counting in 10s: 10, 20, 30, [[1]], 50.', [['40']], 'Each step adds 10.'),
          mcq('ks1m-m-cp3', 'What is 16 shared equally between 2?', ['8', '6', '14', '18'], 0, '8 + 8 = 16, so 16 ÷ 2 = 8.'),
          mcq('ks1m-m-cp4', 'There are 4 spiders. Each spider has 8 legs. Which calculation finds the total number of legs?', ['4 × 8', '4 + 8', '8 − 4', '8 ÷ 4'], 0, '4 equal groups of 8 is 4 × 8 = 32.'),
          tf('ks1m-m-cp5', 'Doubling is the same as multiplying by 2.', true, 'Doubling a number means 2 equal groups of it, which is the same as × 2.'),
        ],
      },
      booster: [
        mcq('ks1m-m-b1', 'What is 2 × 5?', ['10', '7', '25', '5'], 0, '2 equal groups of 5: 5 + 5 = 10.'),
        fill('ks1m-m-b2', 'Counting in 2s: 2, 4, 6, 8, [[1]].', [['10']], 'Each step adds 2. 8 + 2 = 10.'),
        mcq('ks1m-m-b3', 'Share 6 apples equally between 3 children. How many each?', ['2', '3', '6', '18'], 0, '3 × 2 = 6, so 6 ÷ 3 = 2.'),
      ],
    },
    {
      id: 'ks1-fractions',
      title: 'Fractions',
      strand: 'Number',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Recognise and find halves and quarters of shapes, objects and amounts by splitting them into equal parts.',
      objectives: [
        'Recognise, find and name a half as one of two equal parts of an object, shape or quantity.',
        'Recognise, find and name a quarter as one of four equal parts of an object, shape or quantity.',
      ],
      skills: ['Equal parts', 'Halves', 'Quarters'],
      sources: [NC],
      lessons: [
        {
          id: 'ks1m-fractions-lesson',
          title: 'Halves and quarters',
          subtitle: 'Equal parts of a whole',
          objective: 'Recognise and find one half and one quarter of shapes, objects and amounts.',
          minutes: 8,
          tutorId: 'felix',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Half', meaning: 'One of two equal parts of a whole.' },
            { term: 'Quarter', meaning: 'One of four equal parts of a whole.' },
            { term: 'Equal parts', meaning: 'Parts that are exactly the same size.' },
          ],
          flashcards: [
            fc('What is one half of 10?', '5, because 10 split into 2 equal parts is 5 and 5.'),
            fc('How many quarters make a whole?', '4 equal quarters.'),
          ],
          pages: [
            pg('ks1m-f-1', 'teach', 'Equal parts', {
              tutorLine: 'A fraction is a fair share of a whole. Split it into equal parts, and you have halves or quarters.',
              blocks: [
                visual({ widget: 'fractionBar', parts: 2, shaded: 1, label: '1/2 — one half' }, 'The bar is split into 2 equal parts. One part is shaded.'),
                p('A **half** is one of two equal parts. When you cut a pizza into 2 equal slices, each slice is a half. We write a half as **1/2**.'),
                visual({ widget: 'fractionBar', parts: 4, shaded: 1, label: '1/4 — one quarter' }, 'The bar is split into 4 equal parts. One part is shaded.'),
                p('A **quarter** is one of four equal parts. Cut the same pizza into 4 equal slices and each slice is a quarter, written **1/4**. Two quarters make a half, and four quarters make a whole.'),
                key('The parts must be equal. A big slice and a tiny slice are not halves.', 'Remember'),
              ],
            }),
            pg('ks1m-f-2', 'example', 'Finding halves and quarters', {
              blocks: [
                eg('What is one half of 8 strawberries?', ['Share 8 into 2 equal groups.', '4 in one group and 4 in the other.', 'One half of 8 is 4.'], '4 strawberries'),
                eg('What is one quarter of 12 buttons?', ['Share 12 into 4 equal groups.', '3 + 3 + 3 + 3 = 12.', 'One quarter of 12 is 3.'], '3 buttons'),
                tip('To find a quarter, first find a half, then halve it again: half of 12 is 6, and half of 6 is 3.', 'Halve and halve again'),
              ],
            }),
            pg('ks1m-f-3', 'practice', 'Your turn', {
              questions: [
                mcq('ks1m-f-p1', 'A cake is cut into 2 equal pieces. What is each piece called?', ['A half', 'A quarter', 'A whole', 'A third'], 0, 'One of two equal parts is a half.'),
                mcq('ks1m-f-p2', 'Which shape shows one quarter shaded?', ['A square split into 4 equal parts with 1 shaded', 'A square split into 4 parts with 2 shaded', 'A square split into 2 equal parts with 1 shaded', 'A whole square shaded'], 0, 'One quarter is 1 part out of 4 equal parts.'),
                fill('ks1m-f-p3', 'One half of 10 is [[1]].', [['5']], '10 split into 2 equal groups is 5 and 5, so one half is 5.'),
                num('ks1m-f-p4', 'What is one quarter of 8?', 2, '8 split into 4 equal groups gives 2 in each group.', { hint: 'Half of 8 is 4. Half of 4 is 2.' }),
                mcq('ks1m-f-p5', 'Which is bigger: one half of a pizza or one quarter of the same pizza?', ['One half', 'One quarter', 'They are the same', 'It cannot be compared'], 0, 'A half is one of 2 equal parts, and a quarter is one of 4 equal parts. A half is bigger.'),
              ],
            }),
            pg('ks1m-f-4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks1m-f-q1', 'Two quarters are the same as one half.', true, 'Two quarters make a half: 2/4 = 1/2.'),
                mcq('ks1m-f-q2', 'What is one quarter of 20?', ['5', '10', '4', '15'], 0, 'Share 20 into 4 equal groups: 5 in each. Half of 20 is 10, and half of 10 is 5.'),
                fill('ks1m-f-q3', 'One half of 14 is [[1]].', [['7']], '14 split into 2 equal groups is 7 and 7.'),
              ],
              blocks: [key('A half is 1 of 2 equal parts. A quarter is 1 of 4 equal parts.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Fractions checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks1m-f-cp1', 'How many equal halves make a whole?', ['2', '4', '3', '1'], 0, 'Two equal halves make one whole.'),
          mcq('ks1m-f-cp2', 'What is one quarter of 16?', ['4', '8', '12', '6'], 0, '16 shared into 4 equal groups gives 4 in each.'),
          fill('ks1m-f-cp3', 'One half of 6 is [[1]].', [['3']], '6 split into 2 equal groups is 3 and 3.'),
          tf('ks1m-f-cp4', 'A shape split into two parts that are not equal shows halves.', false, 'Halves must be two EQUAL parts. Unequal parts are not halves.'),
          mcq('ks1m-f-cp5', 'Which is more: one quarter of 8 or one half of 8?', ['One half of 8', 'One quarter of 8', 'They are equal', 'Neither'], 0, 'One quarter of 8 is 2. One half of 8 is 4. So one half is more.'),
        ],
      },
      booster: [
        mcq('ks1m-f-b1', 'What is one half of 12?', ['6', '4', '3', '24'], 0, '12 split into 2 equal groups is 6 and 6.'),
        fill('ks1m-f-b2', 'One quarter of 4 is [[1]].', [['1']], '4 split into 4 equal groups has 1 in each group.'),
        mcq('ks1m-f-b3', 'A chocolate bar has 4 equal pieces. You eat 1 piece. How much have you eaten?', ['One quarter', 'One half', 'A whole', 'Two quarters'], 0, 'One piece out of 4 equal pieces is one quarter.'),
      ],
    },
    {
      id: 'ks1-measure',
      title: 'Measurement',
      strand: 'Measurement',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare and measure length, mass and capacity, tell the time to the hour and half past, and use coins to make amounts.',
      objectives: [
        'Compare, describe and measure lengths, heights, mass, capacity, time and money.',
        'Tell the time to the hour and half past the hour and draw the hands on a clock face to show these times.',
      ],
      skills: ['Comparing and measuring', 'Telling the time', 'Using money'],
      sources: [NC],
      lessons: [
        {
          id: 'ks1m-measure-lesson',
          title: 'Measuring everyday things',
          subtitle: 'Length, mass, capacity, time and money',
          objective: 'Measure and compare lengths, masses and capacities, tell the time, and count coins to make amounts.',
          minutes: 9,
          tutorId: 'felix',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Length', meaning: 'How long something is from one end to the other.' },
            { term: 'Mass', meaning: 'How heavy something is.' },
            { term: 'Capacity', meaning: 'How much a container can hold.' },
            { term: 'Half past', meaning: 'Thirty minutes after the hour, when the long hand points to 6.' },
          ],
          flashcards: [
            fc('What time is it when the long hand points to 6 and the short hand is between 2 and 3?', 'Half past 2.'),
            fc('How many pence are in £1?', '100 pence.'),
          ],
          pages: [
            pg('ks1m-me-1', 'teach', 'Measure and compare', {
              tutorLine: 'We measure things all the time: how long, how heavy, how much it holds, what time it is and how much it costs!',
              blocks: [
                p('**Length** tells us how long or tall something is. We can measure with cubes, a ruler (centimetres, cm) or a metre stick (metres, m). A pencil is about 15 cm long. A door is about 2 m tall.'),
                p('**Mass** tells us how heavy something is. We use a balance scale or weighing scales, and measure in grams (g) or kilograms (kg). **Capacity** tells us how much a container holds, such as 1 litre of water in a bottle.'),
                table(['What we measure', 'We use', 'Examples'], [
                  ['Length', 'Rulers, metre sticks, cm and m', 'A pencil is about 15 cm.'],
                  ['Mass', 'Balance scales, g and kg', 'An apple is about 100 g.'],
                  ['Capacity', 'Measuring jugs, litres', 'A bottle holds 500 ml.'],
                  ['Time', 'Clocks, hours and minutes', 'The short hand shows the hour.'],
                  ['Money', 'Coins and notes, £ and p', '100p = £1'],
                ]),
                p('On a clock, the **short hand** shows the hour and the **long hand** shows the minutes. When the long hand points to 12, it is an **o’clock** time, like 3 o’clock. When it points to 6, it is **half past**, like half past 3.'),
                key('Always compare like with like: length with length, mass with mass, capacity with capacity.', 'Remember'),
              ],
            }),
            pg('ks1m-me-2', 'example', 'Comparing and counting money', {
              blocks: [
                eg('A pencil is 12 cm long. A crayon is 8 cm long. Which is longer, and by how much?', ['12 cm is more than 8 cm, so the pencil is longer.', 'Find the difference: 12 − 8 = 4.', 'The pencil is 4 cm longer.'], 'The pencil is 4 cm longer.'),
                eg('Maya has a 50p coin and two 20p coins. How much money does she have?', ['50p + 20p = 70p', '70p + 20p = 90p', 'She has 90p, which is 10p less than £1.'], '90p'),
                tip('To compare, line up the start of both objects, or hold them side by side.', 'Measuring tip'),
              ],
            }),
            pg('ks1m-me-3', 'practice', 'Your turn', {
              questions: [
                mcq('ks1m-me-p1', 'Which unit is best to measure the length of your shoe?', ['Centimetres', 'Litres', 'Kilograms', 'Hours'], 0, 'Centimetres measure length. Litres measure capacity, kilograms measure mass and hours measure time.'),
                mcq('ks1m-me-p2', 'The long hand points to 12 and the short hand points to 4. What time is it?', ['4 o’clock', 'Half past 4', '12 o’clock', 'Half past 12'], 0, 'When the long hand points to 12, it is an o’clock time. The short hand shows 4.'),
                fill('ks1m-me-p3', '100 pence is the same as £[[1]].', [['1']], '100p = £1.'),
                num('ks1m-me-p4', 'A rope is 9 cubes long. Another rope is 5 cubes long. How many cubes longer is the first rope?', 4, 'Find the difference: 9 − 5 = 4.', { unit: 'cubes', hint: 'Count on from 5 to 9.' }),
                mcq('ks1m-me-p5', 'Tom has 20p. He buys a toy for 15p. How much money is left?', ['5p', '35p', '10p', '15p'], 0, '20p − 15p = 5p.'),
              ],
            }),
            pg('ks1m-me-4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks1m-me-q1', 'A litre is a unit used to measure capacity.', true, 'Litres measure how much a container holds, which is capacity.'),
                mcq('ks1m-me-q2', 'Half past 5 is the same as …', ['5:30', '5:00', '12:30', '6:30'], 0, 'Half past means 30 minutes after the hour, so half past 5 is 5:30.'),
                fill('ks1m-me-q3', 'A 50p coin and a 50p coin make £[[1]].', [['1']], '50p + 50p = 100p = £1.'),
              ],
              blocks: [key('Length is measured in cm and m, mass in g and kg, capacity in litres, time in hours and minutes, and money in £ and p.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Measurement checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks1m-me-cp1', 'Which of these is heaviest?', ['A bag of sugar that has a mass of 1 kg', 'A feather that has a mass of 1 g', 'An apple that has a mass of 100 g', 'A grape that has a mass of 5 g'], 0, '1 kg is the greatest mass, so the bag of sugar is heaviest.'),
          mcq('ks1m-me-cp2', 'What time is it when the long hand points to 6 and the short hand is halfway between 7 and 8?', ['Half past 7', '7 o’clock', 'Half past 8', '8 o’clock'], 0, 'The long hand pointing to 6 means half past. The short hand between 7 and 8 shows the hour is 7.'),
          fill('ks1m-me-cp3', 'A 20p coin and a 10p coin make [[1]]p.', [['30']], '20p + 10p = 30p.'),
          num('ks1m-me-cp4', 'A bottle holds 2 cups of water. A jug holds 5 cups. How many more cups does the jug hold?', 3, '5 − 2 = 3.', { unit: 'cups' }),
          mcq('ks1m-me-cp5', 'Ben is 6 cubes tall. Aisha is 8 cubes tall. Who is taller?', ['Aisha', 'Ben', 'They are the same height', 'It cannot be worked out'], 0, '8 cubes is more than 6 cubes, so Aisha is taller.'),
        ],
      },
      booster: [
        mcq('ks1m-me-b1', 'Which unit would you use to measure how much juice is in a bottle?', ['Litres', 'Centimetres', 'Kilograms', 'Hours'], 0, 'Capacity is measured in litres.'),
        fill('ks1m-me-b2', '50p + 20p + 20p = [[1]]p', [['90']], '50 + 20 = 70, then 70 + 20 = 90.'),
        mcq('ks1m-me-b3', 'What time is it if the short hand points to 9 and the long hand points to 12?', ['9 o’clock', 'Half past 9', '12 o’clock', 'Half past 12'], 0, 'The long hand on 12 and the short hand on 9 shows 9 o’clock.'),
      ],
    },
    {
      id: 'ks1-geometry',
      title: 'Properties of shapes',
      strand: 'Geometry',
      yearHint: 'Years 1–2',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name and describe common 2D and 3D shapes, and use position, direction and turn words.',
      objectives: [
        'Recognise, name and describe common 2D and 3D shapes.',
        'Describe position, direction and movement, including whole, half, quarter and three-quarter turns.',
      ],
      skills: ['Naming 2D shapes', 'Naming 3D shapes', 'Position and direction'],
      sources: [NC],
      lessons: [
        {
          id: 'ks1m-geometry-lesson',
          title: 'Shapes and position',
          subtitle: '2D shapes, 3D shapes and turns',
          objective: 'Recognise and name common 2D and 3D shapes, and describe position, direction and turns.',
          minutes: 9,
          tutorId: 'felix',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: '2D shape', meaning: 'A flat shape that has only length and width, like a square.' },
            { term: '3D shape', meaning: 'A solid shape that has length, width and height, like a cube.' },
            { term: 'Face', meaning: 'A flat surface of a 3D shape.' },
            { term: 'Vertex', meaning: 'A corner where two edges meet. The plural is vertices.' },
          ],
          flashcards: [
            fc('How many sides does a hexagon have?', '6 sides.'),
            fc('What 3D shape has 6 square faces?', 'A cube.'),
          ],
          pages: [
            pg('ks1m-g-1', 'teach', 'Flat and solid shapes', {
              tutorLine: 'Shapes are all around us! Some are flat, like a drawing of a circle. Some are solid, like a ball. Let’s meet them.',
              blocks: [
                p('**2D shapes** are flat. You can draw them on paper. **3D shapes** are solid. You can hold them and they take up space.'),
                table(['Shape', 'Number of sides and corners'], [
                  ['Triangle', '3 sides, 3 corners'],
                  ['Square', '4 equal sides, 4 corners'],
                  ['Rectangle', '4 sides, 4 corners (2 long, 2 short)'],
                  ['Pentagon', '5 sides, 5 corners'],
                  ['Hexagon', '6 sides, 6 corners'],
                  ['Circle', '1 curved edge, no corners'],
                ]),
                p('Common **3D shapes** include the cube (6 square faces), cuboid (6 rectangular faces), sphere (ball-shaped), cylinder (like a tin), cone and square-based pyramid.'),
                ul(['A **square** has 4 equal sides. A **rectangle** has 4 sides too, but only opposite sides are equal.', 'A **cube** has flat square faces. A **sphere** is round all over, like a football.', 'A **cylinder** has two circular ends, like a tin of beans.']),
                p('We use position words to say where things are: **above, below, left, right, between, in front of, behind**. A whole turn is a full circle. A **half turn** faces the opposite way, and a **quarter turn** is a right-angle turn.'),
                key('2D shapes are flat. 3D shapes are solid. Count sides and corners to name a shape.', 'Remember'),
              ],
            }),
            pg('ks1m-g-2', 'example', 'Describing shapes', {
              blocks: [
                eg('How many sides and corners does a pentagon have?', ['Count the sides: 1, 2, 3, 4, 5.', 'Count the corners: 1, 2, 3, 4, 5.', 'A pentagon has 5 sides and 5 corners.'], '5 sides and 5 corners'),
                eg('A tin of beans is a cylinder. Why?', ['It is solid, so it is a 3D shape.', 'Its top and bottom are circles.', 'A 3D shape with two circular ends and a curved side is a cylinder.'], 'It has two circular ends and a curved side.'),
                tip('Turn a square by a quarter turn. It still looks the same. Turn it by a half turn and it still fits its space.', 'Turn tip'),
              ],
            }),
            pg('ks1m-g-3', 'practice', 'Your turn', {
              questions: [
                mcq('ks1m-g-p1', 'Which shape has 6 sides?', ['Hexagon', 'Pentagon', 'Square', 'Triangle'], 0, 'Hexagons have 6 sides. Pentagons have 5, squares 4 and triangles 3.'),
                mcq('ks1m-g-p2', 'Which of these is a 3D shape?', ['Sphere', 'Circle', 'Triangle', 'Square'], 0, 'A sphere is solid, like a ball. The others are flat 2D shapes.'),
                fill('ks1m-g-p3', 'A [[1]] has 3 sides and 3 corners.', [['triangle']], 'A triangle is the shape with 3 sides and 3 corners.'),
                num('ks1m-g-p4', 'How many faces does a cube have?', 6, 'A cube has 6 flat square faces: top, bottom, front, back, left and right.', { unit: 'faces', hint: 'Think of a dice.' }),
                mcq('ks1m-g-p5', 'A toy is on the shelf above the book. Where is the toy?', ['On the higher shelf', 'Under the book', 'Behind the shelf', 'On the floor'], 0, 'Above means higher than something, so the toy is on the higher shelf.'),
              ],
            }),
            pg('ks1m-g-4', 'quiz', 'Check and recap', {
              questions: [
                tf('ks1m-g-q1', 'A square has 4 equal sides.', true, 'All 4 sides of a square are the same length.'),
                mcq('ks1m-g-q2', 'Which 3D shape is like a ball?', ['Sphere', 'Cube', 'Cuboid', 'Cylinder'], 0, 'A sphere is round all over, like a ball.'),
                mcq('ks1m-g-q3', 'How much of a whole turn is a quarter turn?', ['One quarter', 'One half', 'Three quarters', 'A whole turn'], 0, 'A quarter turn is one of 4 equal turns that make a full circle.'),
              ],
              blocks: [key('Count sides and corners for 2D shapes. Look at faces for 3D shapes. Use position words and turns to describe movement.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Properties of shapes checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('ks1m-g-cp1', 'Which shape has 5 sides?', ['Pentagon', 'Hexagon', 'Rectangle', 'Triangle'], 0, 'A pentagon has 5 sides.'),
          mcq('ks1m-g-cp2', 'Which 3D shape has 6 square faces?', ['Cube', 'Sphere', 'Cylinder', 'Cone'], 0, 'A cube is made of 6 square faces.'),
          tf('ks1m-g-cp3', 'A circle has 4 corners.', false, 'A circle has one curved edge and no corners.'),
          fill('ks1m-g-cp4', 'A rectangle has [[1]] sides.', [['4', 'four']], 'A rectangle has 4 sides: two long and two short.'),
          mcq('ks1m-g-cp5', 'Start facing the window. You make a half turn. Where are you facing now?', ['Away from the window', 'The window', 'The same way as before', 'The ceiling'], 0, 'A half turn turns you to face the opposite way.'),
        ],
      },
      booster: [
        mcq('ks1m-g-b1', 'Which shape has 3 sides?', ['Triangle', 'Square', 'Circle', 'Pentagon'], 0, 'A triangle has 3 sides.'),
        fill('ks1m-g-b2', 'A tin of soup is shaped like a [[1]].', [['cylinder']], 'A tin has two circular ends and a curved side, so it is a cylinder.'),
        mcq('ks1m-g-b3', 'The cat is under the table. Is the cat above or below the table?', ['Below', 'Above', 'Beside', 'Behind'], 0, 'Under means below.'),
      ],
    },
  ],
});
