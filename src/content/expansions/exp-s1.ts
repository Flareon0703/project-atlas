import { eg, fc, fill, key, match, mcq, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Scotland Third Level and National 4 mathematics: mapped topics expanded with complete lessons. */
export const expS1: TopicExpansion[] = [
  {
    courseId: 'scotland-third-maths',
    topic: {
      id: 'sco-third-number',
      title: 'Number and numeracy',
      strand: 'Number',
      yearHint: 'Third Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use powers and scientific notation, round numbers, and add, subtract, multiply and divide fractions, decimals and percentages.',
      objectives: ['Use powers, scientific notation and rounding.', 'Apply the four operations to fractions, decimals and percentages.'],
      lessons: [
        {
          id: 'xl-sco-third-number',
          title: 'Powers, rounding and fractions',
          subtitle: 'Working confidently with number',
          objective: 'Write numbers using powers and scientific notation, round accurately, and calculate with fractions and percentages.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Power', meaning: 'A small raised number that shows how many times a base is multiplied by itself, as in 2^5.' },
            { term: 'Scientific notation', meaning: 'A way of writing numbers as a value between 1 and 10 multiplied by a power of 10.' },
            { term: 'Denominator', meaning: 'The bottom number of a fraction. It shows how many equal parts make one whole.' },
          ],
          flashcards: [
            fc('What is 3^4?', '81, because 3 × 3 × 3 × 3 = 81.'),
            fc('Write 45 000 in scientific notation.', '4.5 × 10^4.'),
          ],
          pages: [
            pg('sco-third-number-1', 'teach', 'Powers, rounding and fractions', {
              tutorLine: 'Hi, I am Felix. Today we will work with powers, scientific notation and fractions.',
              blocks: [
                p('A **power** tells you how many times a number is multiplied by itself. In 2^5, the base is 2 and the power is 5: 2 × 2 × 2 × 2 × 2 = 32. The powers 2 and 3 are also called indices, as in 3² = 9 and 4³ = 64.'),
                p('**Scientific notation** writes a number as a value from 1 up to (but not including) 10, multiplied by a power of 10. For example, 45 000 = 4.5 × 10^4, and 0.0031 = 3.1 × 10^-3.'),
                table(['Skill', 'Rule', 'Example'], [
                  ['Rounding', 'Look at the next digit: 5 or more rounds up', '3.746 to 2 decimal places is 3.75'],
                  ['Adding fractions', 'Use a common denominator', '2/3 + 1/4 = 8/12 + 3/12 = 11/12'],
                  ['Multiplying fractions', 'Multiply numerators, then denominators', '3/5 × 2/3 = 6/15 = 2/5'],
                  ['Percentages', 'Divide by 100 to turn a percentage into a decimal', '40% = 0.4'],
                ]),
                key('To write a number in scientific notation, move the decimal point until there is one non-zero digit in front of it. The number of places moved gives the power of 10.', 'Remember'),
                tip('A common mistake is to multiply the base by the power. 3^4 is 3 × 3 × 3 × 3 = 81, not 3 × 4 = 12.', 'Watch out'),
              ],
            }),
            pg('sco-third-number-2', 'example', 'Worked examples', {
              blocks: [
                eg('Write 45 000 in scientific notation.', ['45 000 = 4.5 × 10 000.', '10 000 = 10^4.', 'So 45 000 = 4.5 × 10^4.'], '4.5 × 10^4'),
                eg('Work out 2/3 + 1/4.', ['The lowest common denominator of 3 and 4 is 12.', '2/3 = 8/12 and 1/4 = 3/12.', '8/12 + 3/12 = 11/12.'], '11/12'),
                tip('When adding or subtracting fractions, the denominators must be the same. When multiplying, they do not.', 'Quick tip'),
              ],
            }),
            pg('sco-third-number-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check each step as you go.',
              questions: [
                mcq('xq-sco-third-number-p1', 'What is the value of 3^4?', ['12', '64', '81', '27'], 2, 'A power means repeated multiplication: 3^4 = 3 × 3 × 3 × 3 = 81. The answer 12 comes from 3 × 4, which is not what a power means.'),
                tf('xq-sco-third-number-p2', 'The decimal 0.4 is the same as 40%.', true, 'To change a decimal to a percentage, multiply by 100: 0.4 × 100 = 40. So 0.4 = 40%.'),
                fill('xq-sco-third-number-p3', 'Round 3.746 to 2 decimal places: [[1]].', [['3.75']], 'The third decimal digit is 6. Because 6 is 5 or more, round the second digit up: 3.746 becomes 3.75.'),
              ],
            }),
            pg('sco-third-number-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-number-q1', 'Which of these is 0.00062 written in scientific notation?', ['6.2 × 10^4', '6.2 × 10^-4', '62 × 10^-5', '6.2 × 10^-3'], 1, 'Move the decimal point 4 places to the right to get 6.2, so the power is -4: 0.00062 = 6.2 × 10^-4.'),
                mcq('xq-sco-third-number-q2', 'Work out 3/5 × 2/3. Give your answer in its simplest form.', ['2/5', '6/8', '5/8', '2/3'], 0, 'Multiply the numerators and denominators: (3 × 2)/(5 × 3) = 6/15. Dividing top and bottom by 3 gives 2/5.'),
                fill('xq-sco-third-number-q3', 'Write 5/8 as a decimal: [[1]].', [['0.625']], 'Divide the numerator by the denominator: 5 ÷ 8 = 0.625.'),
              ],
              blocks: [key('Powers are repeated multiplication, scientific notation uses powers of 10, and fractions need a common denominator before you add or subtract them.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Number and numeracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-number-c1', 'What is 2^5?', ['10', '25', '32', '64'], 2, '2^5 = 2 × 2 × 2 × 2 × 2 = 32. The answer 10 is 2 × 5, which is not a power.'),
          tf('xq-sco-third-number-c2', '5 × 10^3 is the same as 5000.', true, '10^3 = 1000, so 5 × 10^3 = 5 × 1000 = 5000.'),
          fill('xq-sco-third-number-c3', 'Work out 1/2 + 1/6. Write your answer as a fraction in its simplest form: [[1]].', [['2/3']], '1/2 = 3/6, so 1/2 + 1/6 = 3/6 + 1/6 = 4/6. Dividing top and bottom by 2 gives 2/3.'),
          num('xq-sco-third-number-c4', 'Round 12.348 to 1 decimal place.', 12.3, 'The second decimal digit is 4. Because 4 is less than 5, keep the first decimal digit: 12.3.', { tolerance: 0.001, hint: 'Look at the hundredths digit.' }),
        ],
      },
      booster: [
        mcq('xq-sco-third-number-b1', 'What is 0.75 as a percentage?', ['7.5%', '75%', '750%', '0.75%'], 1, 'Multiply the decimal by 100: 0.75 × 100 = 75, so 0.75 = 75%.'),
        fill('xq-sco-third-number-b2', 'Write 20% as a decimal: [[1]].', [['0.2', '0.20']], '20% means 20 ÷ 100 = 0.2.'),
      ],
    },
  },
  {
    courseId: 'scotland-third-maths',
    topic: {
      id: 'sco-third-algebra',
      title: 'Algebra',
      strand: 'Algebra',
      yearHint: 'Third Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Simplify algebraic expressions, solve linear equations step by step, and plot and read coordinates on straight-line graphs.',
      objectives: ['Simplify expressions and solve linear equations.', 'Use coordinates and graphs to describe relationships.'],
      lessons: [
        {
          id: 'xl-sco-third-algebra',
          title: 'Expressions, equations and straight-line graphs',
          subtitle: 'Collecting like terms and solving for x',
          objective: 'Simplify expressions, solve linear equations, and plot and read points on straight-line graphs.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Coefficient', meaning: 'The number in front of a letter, such as the 4 in 4x.' },
            { term: 'Equation', meaning: 'A statement that two expressions are equal, such as 2x + 1 = 9.' },
            { term: 'Origin', meaning: 'The point (0, 0) where the x-axis and y-axis cross.' },
          ],
          flashcards: [
            fc('Solve 4x − 7 = 21.', 'x = 7, because 4x = 28 and 28 ÷ 4 = 7.'),
            fc('Simplify 5a + 3b − 2a + b.', '3a + 4b.'),
          ],
          pages: [
            pg('sco-third-algebra-1', 'teach', 'Expressions, equations and graphs', {
              tutorLine: 'Hi, I am Felix. Let us simplify expressions, solve equations and read straight-line graphs.',
              blocks: [
                p('In algebra, a letter stands for a number we do not know yet. **Like terms** have the same letter and can be combined. For example, 3x + 2x = 5x, and 4a − a = 3a. The number in front of a letter is its **coefficient**.'),
                p('An **equation** says two sides are equal. To solve it, do the same operation to both sides until the letter is on its own. Think of a balance: what you do to one side, you must do to the other.'),
                table(['Expression or equation', 'Step', 'Result'], [
                  ['4(x + 2)', 'Multiply both terms by 4', '4x + 8'],
                  ['2y − 5 = 9', 'Add 5 to both sides', '2y = 14, so y = 7'],
                  ['3x + 4', 'Cannot be simplified further', '3x + 4'],
                ]),
                p('On a coordinate grid, the x-axis runs across and the y-axis runs up. A point such as (3, 2) has x = 3 and y = 2. The crossing point (0, 0) is the **origin**.'),
                key('3x + 4 is not 7x: 3x and 4 are not like terms, because one has a letter and one does not.', 'Remember'),
                tip('Always check your solution by putting it back into the original equation.', 'Tip'),
              ],
            }),
            pg('sco-third-algebra-2', 'example', 'Worked examples', {
              blocks: [
                eg('Solve 4x − 7 = 21.', ['Add 7 to both sides: 4x = 28.', 'Divide both sides by 4: x = 7.', 'Check: 4 × 7 − 7 = 28 − 7 = 21.'], 'x = 7'),
                eg('Simplify 5a + 3b − 2a + b.', ['Group like terms: 5a − 2a + 3b + b.', '5a − 2a = 3a and 3b + b = 4b.', 'a and b are different letters, so the answer cannot be shortened further.'], '3a + 4b'),
                tip('Do the inverse operation in the reverse order: undo add or subtract first, then multiply or divide.', 'Quick tip'),
              ],
            }),
            pg('sco-third-algebra-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-third-algebra-p1', 'Simplify 6x + 2x − x.', ['7x', '8x', '9x', '6x'], 0, 'All three are like terms in x: 6 + 2 − 1 = 7, so the answer is 7x.'),
                tf('xq-sco-third-algebra-p2', 'The point (0, 3) lies on the y-axis.', true, 'A point with x = 0 lies on the y-axis. The value 3 shows it is 3 units up from the origin.'),
                fill('xq-sco-third-algebra-p3', 'Solve x + 9 = 15. x = [[1]]', [['6']], 'Subtract 9 from both sides: x = 15 − 9 = 6. Check: 6 + 9 = 15.'),
              ],
            }),
            pg('sco-third-algebra-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-algebra-q1', 'Expand 3(x + 4).', ['3x + 4', 'x + 12', '3x + 12', '3x + 7'], 2, 'Multiply both terms inside the bracket by 3: 3 × x = 3x and 3 × 4 = 12. So 3(x + 4) = 3x + 12.'),
                mcq('xq-sco-third-algebra-q2', 'Solve 5x = 35.', ['x = 5', 'x = 7', 'x = 30', 'x = 40'], 1, 'Divide both sides by 5: x = 35 ÷ 5 = 7. Check: 5 × 7 = 35.'),
                fill('xq-sco-third-algebra-q3', 'The point where the x-axis and the y-axis cross is called the [[1]].', [['origin']], 'Both coordinates at the crossing are zero, and the point (0, 0) is called the origin.'),
              ],
              blocks: [key('Combine only like terms, keep equations balanced, and remember that (x, y) means across then up from the origin.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Algebra',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-algebra-c1', 'Simplify 4a + 5 − a + 2.', ['3a + 7', '4a + 7', '5a + 7', '3a + 3'], 0, 'Combine like terms: 4a − a = 3a and 5 + 2 = 7. The answer is 3a + 7.'),
          tf('xq-sco-third-algebra-c2', 'The graph of y = 2x + 1 passes through the point (1, 3).', true, 'Substitute x = 1: y = 2 × 1 + 1 = 3. So the point (1, 3) lies on the line.'),
          fill('xq-sco-third-algebra-c3', 'Solve 3x − 4 = 11. x = [[1]]', [['5']], 'Add 4 to both sides: 3x = 15. Divide by 3: x = 5. Check: 3 × 5 − 4 = 11.'),
          order('xq-sco-third-algebra-c4', 'Put the steps for solving 2x + 5 = 17 in the correct order.', ['Write x = 6', 'Divide both sides by 2', 'Check 2 × 6 + 5 = 17', 'Subtract 5 from both sides'], [3, 1, 0, 2], 'First subtract 5 to get 2x = 12. Then divide by 2 to get x = 6. Finally check the answer in the original equation.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-algebra-b1', 'If y = 3x, what is y when x = 4?', ['7', '12', '34', '9'], 1, 'Substitute x = 4: y = 3 × 4 = 12.'),
        fill('xq-sco-third-algebra-b2', 'Solve m − 4 = 10. m = [[1]]', [['14']], 'Add 4 to both sides: m = 10 + 4 = 14.'),
      ],
    },
  },
  {
    courseId: 'scotland-third-maths',
    topic: {
      id: 'sco-third-geometry',
      title: 'Geometry and measurement',
      strand: 'Geometry',
      yearHint: 'Third Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Calculate perimeter, area and volume of common shapes and use angle facts in triangles, quadrilaterals and parallel lines.',
      objectives: ['Calculate area, perimeter and volume of standard shapes.', 'Use angle facts in triangles, quadrilaterals and parallel lines.'],
      lessons: [
        {
          id: 'xl-sco-third-geometry',
          title: 'Area, volume and angle facts',
          subtitle: 'Measuring shapes and finding missing angles',
          objective: 'Find the perimeter, area and volume of standard shapes, and use angle facts to find missing angles.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Perimeter', meaning: 'The total distance around the edge of a shape.' },
            { term: 'Area', meaning: 'The amount of space inside a flat shape, measured in square units such as cm².' },
            { term: 'Volume', meaning: 'The amount of space inside a solid shape, measured in cubic units such as cm³.' },
          ],
          flashcards: [
            fc('What is the area of a triangle with base 10 cm and height 6 cm?', '30 cm², because ½ × 10 × 6 = 30.'),
            fc('What do the angles in a triangle add up to?', '180°.'),
          ],
          pages: [
            pg('sco-third-geometry-1', 'teach', 'Area, volume and angles', {
              tutorLine: 'Hi, I am Felix. Let us measure shapes and find missing angles.',
              blocks: [
                p('The **perimeter** is the distance all the way around a shape. To find it, add the lengths of all the sides. **Area** is the space inside a flat shape; it is measured in square units such as cm².'),
                table(['Shape', 'Formula', 'Example'], [
                  ['Rectangle', 'area = length × width', '7 cm by 4 cm gives 28 cm²'],
                  ['Triangle', 'area = ½ × base × height', 'base 10 cm, height 6 cm gives 30 cm²'],
                  ['Cuboid', 'volume = length × width × height', '5 cm by 3 cm by 2 cm gives 30 cm³'],
                ]),
                ul(['Angles on a straight line add up to 180°.', 'Angles around a point add up to 360°.', 'Angles in a triangle add up to 180°.', 'Angles in a quadrilateral add up to 360°.', 'Vertically opposite angles are equal.', 'When a line cuts two parallel lines, corresponding angles are equal and alternate angles are equal.']),
                key('The height of a triangle is the perpendicular distance from the base to the opposite corner, not the slanted side.', 'Remember'),
                tip('A common mistake is to add the sides when finding area. Area multiplies; perimeter adds.', 'Watch out'),
              ],
            }),
            pg('sco-third-geometry-2', 'example', 'Worked examples', {
              blocks: [
                eg('Find the area of a triangle with base 10 cm and height 6 cm.', ['Use the formula: area = ½ × base × height.', 'Area = ½ × 10 × 6 = ½ × 60.', 'Area = 30 cm².'], '30 cm²'),
                eg('A triangle has angles of 65° and 48°. Find the third angle.', ['Angles in a triangle add up to 180°.', '65 + 48 = 113.', '180 − 113 = 67, so the third angle is 67°.'], '67°'),
                tip('Include the correct units in your answer: cm for length, cm² for area and cm³ for volume.', 'Quick tip'),
              ],
            }),
            pg('sco-third-geometry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-third-geometry-p1', 'What is the area of a rectangle measuring 7 cm by 4 cm?', ['11 cm²', '22 cm²', '28 cm²', '14 cm²'], 2, 'Area of a rectangle = length × width = 7 × 4 = 28 cm². Adding 7 + 4 gives the perimeter, not the area.'),
                tf('xq-sco-third-geometry-p2', 'Angles on a straight line add up to 180°.', true, 'A straight angle is half a full turn. Half of 360° is 180°.'),
                num('xq-sco-third-geometry-p3', 'Find the volume of a cuboid measuring 5 cm by 3 cm by 2 cm. Give your answer in cm³.', 30, 'Volume = length × width × height = 5 × 3 × 2 = 30 cm³.', { tolerance: 0.001, unit: 'cm³' }),
              ],
            }),
            pg('sco-third-geometry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-geometry-q1', 'A quadrilateral has angles of 100°, 80° and 90°. What is the fourth angle?', ['80°', '90°', '100°', '110°'], 1, 'Angles in a quadrilateral add up to 360°. 100 + 80 + 90 = 270, and 360 − 270 = 90°, so the fourth angle is 90°.'),
                mcq('xq-sco-third-geometry-q2', 'What is the perimeter of a square with a side length of 6 cm?', ['12 cm', '24 cm', '36 cm', '18 cm'], 1, 'A square has 4 equal sides, so the perimeter is 4 × 6 = 24 cm.'),
                fill('xq-sco-third-geometry-q3', 'Angles in a quadrilateral add up to [[1]]°.', [['360']], 'A quadrilateral can be split into two triangles. Each triangle has angles of 180°, so 2 × 180 = 360°.'),
              ],
              blocks: [key('Perimeter adds sides, area multiplies lengths, volume multiplies three lengths, and angle sums are 180° for a triangle and 360° for a quadrilateral.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Geometry and measurement',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-geometry-c1', 'What is the area of a triangle with base 8 cm and height 5 cm?', ['40 cm²', '20 cm²', '13 cm²', '26 cm²'], 1, 'Area = ½ × base × height = ½ × 8 × 5 = 20 cm². Forgetting the ½ gives 40, which is double the correct answer.'),
          tf('xq-sco-third-geometry-c2', 'Vertically opposite angles are equal.', true, 'When two straight lines cross, the angles opposite each other are equal.'),
          num('xq-sco-third-geometry-c3', 'A triangle has two angles of 55° each. Find the third angle in degrees.', 70, '55 + 55 = 110. Angles in a triangle add to 180°, so 180 − 110 = 70°.', { tolerance: 0.001, unit: '°' }),
          fill('xq-sco-third-geometry-c4', 'When a straight line cuts two parallel lines, corresponding angles are [[1]].', [['equal']], 'Corresponding angles are in the same position at each crossing, and they are equal when the lines are parallel.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-geometry-b1', 'What is the volume of a cube with a side length of 3 cm?', ['9 cm³', '27 cm³', '18 cm³', '6 cm³'], 1, 'Volume = 3 × 3 × 3 = 27 cm³.'),
        tf('xq-sco-third-geometry-b2', 'The perimeter of a shape is the distance all the way around its edge.', true, 'Perimeter is found by adding the lengths of all the sides around the shape.'),
      ],
    },
  },
  {
    courseId: 'scotland-third-maths',
    topic: {
      id: 'sco-third-data',
      title: 'Information handling and probability',
      strand: 'Data and probability',
      yearHint: 'Third Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare data sets using mean, median, mode and range, and use the probability scale and tree diagrams.',
      objectives: ['Interpret and compare data using averages and spread.', 'Use tree diagrams and the probability scale.'],
      lessons: [
        {
          id: 'xl-sco-third-data',
          title: 'Averages, spread and probability',
          subtitle: 'Making sense of data and chance',
          objective: 'Find the mean, median, mode and range of a data set, and use the probability scale and tree diagrams.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mean', meaning: 'Add all the values and divide by how many values there are.' },
            { term: 'Median', meaning: 'The middle value when the data are written in order.' },
            { term: 'Range', meaning: 'The difference between the largest and the smallest value. It measures spread.' },
          ],
          flashcards: [
            fc('Find the mean of 2, 4, 6, 8.', '5, because 20 ÷ 4 = 5.'),
            fc('What is the probability of an event that is impossible?', '0.'),
          ],
          pages: [
            pg('sco-third-data-1', 'teach', 'Averages, range and chance', {
              tutorLine: 'Hi, I am Felix. Let us describe data sets and talk about chance.',
              blocks: [
                p('An **average** is a single number that describes a whole data set. The **mean** adds all the values and divides by how many there are. The **median** is the middle value when the data are in order. The **mode** is the value that appears most often.'),
                p('The **range** tells you how spread out the data are: range = largest value − smallest value. Two sets can have the same mean but very different ranges.'),
                table(['Averages for 4, 7, 7, 9, 13', 'Working', 'Answer'], [
                  ['Mean', '(4 + 7 + 7 + 9 + 13) ÷ 5 = 40 ÷ 5', '8'],
                  ['Median', 'The middle value of the ordered list', '7'],
                  ['Mode', 'The value that appears most often', '7'],
                  ['Range', '13 − 4', '9'],
                ]),
                p('Probability is measured on a scale from 0 to 1. An impossible event has probability 0, an event that is equally likely to happen or not has probability 1/2, and a certain event has probability 1. For two events in a row, a **tree diagram** shows the outcomes, and you multiply along each branch.'),
                key('For two independent events, P(both) = P(first) × P(second). For example, the probability of two heads on two fair coin flips is 1/2 × 1/2 = 1/4.', 'Remember'),
                tip('Always put the data in order before finding the median. When there is an even number of values, the median is halfway between the two middle values.', 'Tip'),
              ],
            }),
            pg('sco-third-data-2', 'example', 'Worked examples', {
              blocks: [
                eg('Find the mean, median, mode and range of 4, 7, 7, 9, 13.', ['Mean: (4 + 7 + 7 + 9 + 13) ÷ 5 = 40 ÷ 5 = 8.', 'Median: the ordered list is 4, 7, 7, 9, 13, so the middle value is 7.', 'Mode: 7 appears most often, so the mode is 7.', 'Range: 13 − 4 = 9.'], 'Mean 8, median 7, mode 7, range 9'),
                eg('A fair coin is flipped twice. What is the probability of two heads?', ['First flip: P(heads) = 1/2.', 'Second flip: P(heads) = 1/2.', 'Multiply along the branches: 1/2 × 1/2 = 1/4.'], '1/4'),
                tip('Check that the probabilities of all the branches from one point add up to 1.', 'Quick tip'),
              ],
            }),
            pg('sco-third-data-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-third-data-p1', 'What is the median of 3, 8, 5, 9, 4?', ['5', '8', '4', '6'], 0, 'Put the values in order first: 3, 4, 5, 8, 9. The middle value is 5, so the median is 5.'),
                tf('xq-sco-third-data-p2', 'The probability of an impossible event is 0.', true, 'On the probability scale, 0 means the event cannot happen at all.'),
                num('xq-sco-third-data-p3', 'Find the range of 12, 5, 9, 20, 14.', 15, 'Range = largest − smallest = 20 − 5 = 15.', { tolerance: 0.001 }),
              ],
            }),
            pg('sco-third-data-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-third-data-q1', 'A bag has 3 red counters and 7 blue counters. What is the probability of picking a red counter at random?', ['3/10', '7/10', '3/7', '1/3'], 0, 'There are 3 + 7 = 10 counters in total, and 3 of them are red. So P(red) = 3/10.'),
                mcq('xq-sco-third-data-q2', 'Which average is most affected by one very large value in the data?', ['Mean', 'Median', 'Mode', 'None of them'], 0, 'The mean uses every value in its total, so one very large value pulls the mean up the most. The median and mode are less affected.'),
                fill('xq-sco-third-data-q3', 'The probability of an event that is certain to happen is [[1]].', [['1']], 'On the probability scale, 1 means the event is certain to happen.'),
              ],
              blocks: [key('Mean, median, mode and range describe data in different ways. Probability runs from 0 (impossible) to 1 (certain), and you multiply along tree diagram branches.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Information handling and probability',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-third-data-c1', 'What is the mean of 6, 8, 10 and 12?', ['9', '10', '8', '36'], 0, 'Add the values: 6 + 8 + 10 + 12 = 36. Divide by 4: 36 ÷ 4 = 9.'),
          tf('xq-sco-third-data-c2', 'The mode is the value that appears most often.', true, 'The mode is the most common value in the data set.'),
          match('xq-sco-third-data-c3', 'Match each term to its meaning.', ['Mean', 'Median', 'Range'], ['The middle value when the data are in order', 'The difference between the largest and smallest values', 'The total divided by how many values there are'], [2, 0, 1], 'The mean divides the total by how many values there are. The median is the middle value in order. The range subtracts the smallest from the largest.'),
          fill('xq-sco-third-data-c4', 'A fair six-sided die is rolled once. P(rolling a 4) = [[1]] (write as a fraction in its simplest form).', [['1/6']], 'A fair die has 6 equally likely outcomes, and exactly one of them is 4. So the probability is 1/6.'),
        ],
      },
      booster: [
        mcq('xq-sco-third-data-b1', 'A fair coin has landed on heads. What is the probability of heads on the next flip?', ['1/2', '1/4', '1', '0'], 0, 'Each flip is independent. The coin has no memory, so P(heads) is still 1/2.'),
        fill('xq-sco-third-data-b2', 'Range = largest value − [[1]] value.', [['smallest', 'lowest']], 'The range is the difference between the largest and the smallest values.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-maths',
    topic: {
      id: 'sco-fourth-number',
      title: 'Number and numeracy',
      strand: 'Number',
      yearHint: 'Fourth Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Calculate compound percentages, round to significant figures, and work with indices and surds.',
      objectives: ['Calculate compound percentages and use significant figures.', 'Use indices and surds.'],
      lessons: [
        {
          id: 'xl-sco-fourth-number',
          title: 'Compound percentages, indices and surds',
          subtitle: 'Repeated change and irrational roots',
          objective: 'Calculate compound percentage change, round to significant figures, and simplify expressions with indices and surds.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Compound interest', meaning: 'Interest paid on both the original amount and the interest already added.' },
            { term: 'Significant figures', meaning: 'The digits in a number that give useful information about its accuracy.' },
            { term: 'Surd', meaning: 'A root that cannot be written as an exact fraction, such as √2.' },
          ],
          flashcards: [
            fc('What is the multiplier for a 5% increase?', '1.05, because 100% + 5% = 105% = 1.05.'),
            fc('Simplify √50.', '5√2, because √50 = √25 × √2 = 5√2.'),
          ],
          pages: [
            pg('sco-fourth-number-1', 'teach', 'Compound percentages, indices and surds', {
              tutorLine: 'Hi, I am Felix. Let us work with compound change, indices and surds.',
              blocks: [
                p('When an amount changes by the same percentage each year, we use a **multiplier**. A 3% increase is a multiplier of 1.03, and a 3% decrease is 0.97. For compound change over several years, multiply again for each year: after 2 years at 3%, the multiplier is 1.03 × 1.03 = 1.03².'),
                p('A **surd** is a root that is not an exact fraction, such as √2 or √5. We can simplify surds by looking for square factors: √50 = √25 × √2 = 5√2, because √25 = 5.'),
                table(['Index law', 'Rule', 'Example'], [
                  ['Multiplying', 'a^m × a^n = a^(m + n)', '2^3 × 2^4 = 2^7'],
                  ['Dividing', 'a^m ÷ a^n = a^(m − n)', '3^5 ÷ 3^2 = 3^3'],
                  ['Zero index', 'a^0 = 1 (for any non-zero a)', '5^0 = 1'],
                  ['Fractional index', 'a^(1/2) = √a', '9^(1/2) = 3'],
                ]),
                key('When rounding to significant figures, start counting from the first non-zero digit. For 0.004567 to 2 significant figures, the digits are 4 and 5, and the next digit 6 rounds the 5 up to 6.', 'Remember'),
                tip('An exact root such as √9 = 3 is not a surd, because 3 is a whole number. Surds are irrational roots like √2 and √3.', 'Watch out'),
              ],
            }),
            pg('sco-fourth-number-2', 'example', 'Worked examples', {
              blocks: [
                eg('£2000 is invested at 3% compound interest per year. How much is it worth after 2 years?', ['Each year the multiplier is 1.03.', 'After 1 year: 2000 × 1.03 = £2060.', 'After 2 years: 2060 × 1.03 = £2121.80.', 'This is the same as 2000 × 1.03² = £2121.80.'], '£2121.80'),
                eg('Simplify √50.', ['Find a square factor of 50: 50 = 25 × 2.', '√50 = √25 × √2.', 'Since √25 = 5, √50 = 5√2.'], '5√2'),
                tip('Multiply the amount by the power of the multiplier rather than adding the percentage each year.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-number-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-fourth-number-p1', 'Simplify 2^3 × 2^4.', ['2^7', '2^12', '4^7', '2^1'], 0, 'When multiplying powers with the same base, add the indices: 3 + 4 = 7, so 2^3 × 2^4 = 2^7.'),
                tf('xq-sco-fourth-number-p2', '√9 is a surd.', false, '√9 = 3 exactly, which is a whole number. A surd is an irrational root such as √2.'),
                fill('xq-sco-fourth-number-p3', 'Round 0.004567 to 2 significant figures: [[1]].', [['0.0046']], 'Start at the first non-zero digit: 4 and 5 are the first two significant figures. The next digit is 6, so round 5 up to 6. The answer is 0.0046.'),
              ],
            }),
            pg('sco-fourth-number-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-number-q1', 'A price of £400 increases by 10% each year for 2 years. What is the price after 2 years?', ['£480', '£484', '£488', '£420'], 1, 'The multiplier is 1.1 each year, so after 2 years the price is 400 × 1.1² = 400 × 1.21 = £484.'),
                mcq('xq-sco-fourth-number-q2', 'Simplify √18.', ['3√2', '2√3', '9√2', '6√3'], 0, '18 = 9 × 2, so √18 = √9 × √2 = 3√2.'),
                fill('xq-sco-fourth-number-q3', 'Work out the value of 5^0: [[1]].', [['1']], 'Any non-zero number raised to the power 0 equals 1, so 5^0 = 1.'),
              ],
              blocks: [key('Use a multiplier for each year of compound change, add or subtract indices when multiplying or dividing powers, and simplify surds using square factors.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Number and numeracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-number-c1', 'Simplify 3^5 ÷ 3^2.', ['3^3', '3^7', '1^3', '3^10'], 0, 'When dividing powers with the same base, subtract the indices: 5 − 2 = 3, so 3^5 ÷ 3^2 = 3^3.'),
          tf('xq-sco-fourth-number-c2', '0.00349 rounded to 2 significant figures is 0.0035.', true, 'The first two significant digits are 3 and 4. The next digit is 9, so 4 rounds up to 5, giving 0.0035.'),
          fill('xq-sco-fourth-number-c3', 'Simplify √75 = [[1]]√3.', [['5']], '75 = 25 × 3, so √75 = √25 × √3 = 5√3.'),
          num('xq-sco-fourth-number-c4', '£500 is invested at 2% compound interest per year. How much is it worth after 1 year? Give your answer in pounds.', 510, 'The multiplier for a 2% increase is 1.02. 500 × 1.02 = 510, so the investment is worth £510.', { tolerance: 0.01, hint: 'Multiply 500 by 1.02.' }),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-number-b1', 'Write √8 in the form k√2.', ['2√2', '4√2', '8√2', '2√4'], 0, '8 = 4 × 2, so √8 = √4 × √2 = 2√2.'),
        fill('xq-sco-fourth-number-b2', 'Using the index law, a^3 × a^4 = a^[[1]].', [['7']], 'Add the indices: 3 + 4 = 7, so a^3 × a^4 = a^7.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-maths',
    topic: {
      id: 'sco-fourth-algebra',
      title: 'Algebra',
      strand: 'Algebra',
      yearHint: 'Fourth Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Factorise expressions, solve simultaneous equations, and work with straight-line equations and quadratic expressions.',
      objectives: ['Factorise expressions and solve simultaneous equations.', 'Use straight-line equations and quadratic expressions.'],
      lessons: [
        {
          id: 'xl-sco-fourth-algebra',
          title: 'Factorising, simultaneous equations and quadratics',
          subtitle: 'Working with expressions and pairs of equations',
          objective: 'Factorise expressions, solve a pair of simultaneous equations, and use straight-line and quadratic expressions.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Factorise', meaning: 'Write an expression as a product of factors, such as 6x + 9 = 3(2x + 3).' },
            { term: 'Simultaneous equations', meaning: 'Two equations that are both true at the same time for the same values of the letters.' },
            { term: 'Quadratic', meaning: 'An expression where the highest power of the letter is 2, such as x² + 5x + 6.' },
          ],
          flashcards: [
            fc('Factorise x² + 7x + 12.', '(x + 3)(x + 4).'),
            fc('What is the gradient of the line y = 3x − 2?', '3.'),
          ],
          pages: [
            pg('sco-fourth-algebra-1', 'teach', 'Factorising, simultaneous equations and quadratics', {
              tutorLine: 'Hi, I am Felix. Let us factorise expressions and solve equations in pairs.',
              blocks: [
                p('**Factorising** is the opposite of expanding brackets. First look for a common factor: 6x + 9 = 3(2x + 3). For a quadratic such as x² + 5x + 6, find two numbers that multiply to give 6 and add to give 5. Those numbers are 2 and 3, so x² + 5x + 6 = (x + 2)(x + 3).'),
                table(['Type', 'Rule', 'Example'], [
                  ['Common factor', 'Take out the highest common factor', '8x − 12 = 4(2x − 3)'],
                  ['Difference of two squares', 'a² − b² = (a − b)(a + b)', 'x² − 9 = (x − 3)(x + 3)'],
                  ['Monic quadratic', 'Find two numbers with the right product and sum', 'x² + 7x + 12 = (x + 3)(x + 4)'],
                  ['Straight line', 'y = mx + c, with gradient m and y-intercept c', 'y = 3x − 2 has gradient 3'],
                ]),
                p('**Simultaneous equations** are two equations that are both true for the same pair of values. One method is elimination: add or subtract the equations to remove one letter, solve for the other, then substitute back.'),
                key('Always check a factorisation by expanding the brackets. (x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12.', 'Remember'),
                tip('In the graph of y = mx + c, m is the gradient and c is where the line crosses the y-axis. In y = x², the graph is a curve called a parabola, not a straight line.', 'Tip'),
              ],
            }),
            pg('sco-fourth-algebra-2', 'example', 'Worked examples', {
              blocks: [
                eg('Factorise x² + 7x + 12.', ['Look for two numbers that multiply to 12 and add to 7.', '3 × 4 = 12 and 3 + 4 = 7, so the numbers are 3 and 4.', 'So x² + 7x + 12 = (x + 3)(x + 4).', 'Check: x² + 4x + 3x + 12 = x² + 7x + 12.'], '(x + 3)(x + 4)'),
                eg('Solve the simultaneous equations 2x + y = 11 and x − y = 1.', ['The y terms are +y and −y, so add the equations to eliminate y.', '(2x + y) + (x − y) = 11 + 1, so 3x = 12.', 'Divide by 3: x = 4.', 'Substitute x = 4 into x − y = 1: 4 − y = 1, so y = 3.', 'Check in 2x + y: 2 × 4 + 3 = 11.'], 'x = 4, y = 3'),
                tip('After finding both values, substitute them into the equation you did not use for the check.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-algebra-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-fourth-algebra-p1', 'Factorise 5x + 15.', ['5(x + 3)', '5(x + 15)', '5x(1 + 3)', 'x(5 + 15)'], 0, 'The highest common factor of 5x and 15 is 5. Dividing both terms by 5 gives 5(x + 3). Expanding 5(x + 3) = 5x + 15, so it is correct.'),
                tf('xq-sco-fourth-algebra-p2', 'The graph of y = 3x − 2 has a gradient of 3.', true, 'The equation is in the form y = mx + c with m = 3 and c = −2. The gradient is 3.'),
                fill('xq-sco-fourth-algebra-p3', 'Factorise x² − 9 = (x − 3)(x + [[1]]).', [['3']], 'x² − 9 is a difference of two squares: x² − 3² = (x − 3)(x + 3). The missing number is 3.'),
              ],
            }),
            pg('sco-fourth-algebra-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-algebra-q1', 'Factorise x² + 6x + 8.', ['(x + 2)(x + 4)', '(x + 1)(x + 8)', '(x + 6)(x + 8)', '(x − 2)(x − 4)'], 0, 'Find two numbers that multiply to 8 and add to 6: 2 and 4. So x² + 6x + 8 = (x + 2)(x + 4).'),
                mcq('xq-sco-fourth-algebra-q2', 'Solve the simultaneous equations x + y = 10 and x − y = 2.', ['x = 6, y = 4', 'x = 4, y = 6', 'x = 5, y = 5', 'x = 8, y = 2'], 0, 'Add the equations: 2x = 12, so x = 6. Then y = 10 − 6 = 4. Check: 6 − 4 = 2.'),
                fill('xq-sco-fourth-algebra-q3', 'The y-intercept of the line y = 2x + 5 is [[1]].', [['5']], 'In y = mx + c, the y-intercept is c. Here c = 5, so the line crosses the y-axis at (0, 5).'),
              ],
              blocks: [key('Factorise by taking out common factors or by finding numbers with the right product and sum. Solve simultaneous equations by eliminating one letter, then substitute back.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Algebra',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-algebra-c1', 'Factorise 8x − 12.', ['4(2x − 3)', '4(2x − 12)', '2(4x − 12)', '8(x − 12)'], 0, 'The highest common factor of 8x and 12 is 4. Dividing both terms by 4 gives 4(2x − 3). Check: 4 × 2x − 4 × 3 = 8x − 12.'),
          tf('xq-sco-fourth-algebra-c2', '(x + 5)(x − 5) = x² − 25.', true, 'This is the difference of two squares: (a + b)(a − b) = a² − b². With a = x and b = 5, this gives x² − 25.'),
          fill('xq-sco-fourth-algebra-c3', 'Solve x² = 49 for the positive value of x. x = [[1]]', [['7']], 'The positive number whose square is 49 is 7, because 7 × 7 = 49.'),
          num('xq-sco-fourth-algebra-c4', 'The line y = 4x + c passes through the point (2, 11). Find the value of c.', 3, 'Substitute x = 2 and y = 11 into y = 4x + c: 11 = 4 × 2 + c, so 11 = 8 + c and c = 3.', { tolerance: 0.001, hint: 'Substitute the coordinates into the equation.' }),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-algebra-b1', 'Which of these is a quadratic expression?', ['3x + 2', 'x² + 4x + 1', '2/x', 'x³ − 1'], 1, 'A quadratic has the highest power of the letter equal to 2. Only x² + 4x + 1 has x² as its highest term.'),
        tf('xq-sco-fourth-algebra-b2', 'The graph of y = x² is a straight line.', false, 'The graph of y = x² is a U-shaped curve called a parabola, because x is squared.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-maths',
    topic: {
      id: 'sco-fourth-geometry',
      title: 'Geometry and measures',
      strand: 'Geometry',
      yearHint: 'Fourth Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use Pythagoras’ theorem and trigonometry in right-angled triangles, and calculate arc lengths, sector areas and volumes.',
      objectives: ['Use Pythagoras’ theorem and trigonometry in right-angled triangles.', 'Calculate arc length, sector area and volume.'],
      lessons: [
        {
          id: 'xl-sco-fourth-geometry',
          title: 'Pythagoras, trigonometry and circles',
          subtitle: 'Right-angled triangles and round shapes',
          objective: 'Use Pythagoras’ theorem and trigonometry, and find arc lengths, sector areas and volumes.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hypotenuse', meaning: 'The longest side of a right-angled triangle, opposite the right angle.' },
            { term: 'Sector', meaning: 'A slice of a circle between two radii, like a slice of pizza.' },
            { term: 'Arc', meaning: 'A part of the edge of a circle.' },
          ],
          flashcards: [
            fc('State Pythagoras’ theorem.', 'a² + b² = c², where c is the hypotenuse.'),
            fc('What is sin θ in a right-angled triangle?', 'Opposite ÷ hypotenuse.'),
          ],
          pages: [
            pg('sco-fourth-geometry-1', 'teach', 'Pythagoras, trigonometry and circles', {
              tutorLine: 'Hi, I am Felix. Let us work with right-angled triangles and circles.',
              blocks: [
                p('In a right-angled triangle, the longest side is the **hypotenuse**. It is always opposite the right angle. **Pythagoras’ theorem** links the three sides: a² + b² = c², where c is the hypotenuse.'),
                p('**Trigonometry** links the sides to an angle θ. Label the sides from the angle: the opposite side faces the angle, the adjacent side is next to it, and the hypotenuse is always the longest side. Use SOH CAH TOA: sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, tan θ = opposite ÷ adjacent.'),
                table(['Shape', 'Formula', 'Remember'], [
                  ['Arc length', '(θ ÷ 360) × 2πr', 'The fraction of the circle times the circumference'],
                  ['Sector area', '(θ ÷ 360) × πr²', 'The fraction of the circle times the full area'],
                  ['Prism or cylinder', 'area of cross-section × length', 'For a cylinder: πr² × height'],
                ]),
                key('The hypotenuse is opposite the right angle. Never use Pythagoras’ theorem on a triangle that does not have a right angle.', 'Remember'),
                tip('Keep the angle in degrees and use θ ÷ 360 as the fraction of the whole circle.', 'Tip'),
              ],
            }),
            pg('sco-fourth-geometry-2', 'example', 'Worked examples', {
              blocks: [
                eg('A right-angled triangle has legs of 6 cm and 8 cm. Find the hypotenuse.', ['The hypotenuse is c, so c² = a² + b².', 'c² = 6² + 8² = 36 + 64 = 100.', 'c = √100 = 10.'], '10 cm'),
                eg('Find the area of a sector with radius 6 cm and angle 60°. Give your answer to 1 decimal place.', ['Sector area = (θ ÷ 360) × πr².', '= (60 ÷ 360) × π × 6² = (1/6) × π × 36.', '= 6π ≈ 18.8 cm².'], '≈ 18.8 cm² (exactly 6π cm²)'),
                tip('For percentages or fractions of a circle, work out θ ÷ 360 first. For 90° it is 1/4, and for 180° it is 1/2.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-geometry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-fourth-geometry-p1', 'In a right-angled triangle, which side is the hypotenuse?', ['The shortest side', 'The side opposite the right angle', 'The side next to the right angle', 'Any side'], 1, 'The hypotenuse is always the longest side, and it lies opposite the right angle.'),
                tf('xq-sco-fourth-geometry-p2', 'In a right-angled triangle, sin θ = opposite ÷ hypotenuse.', true, 'SOH stands for sin = opposite ÷ hypotenuse.'),
                num('xq-sco-fourth-geometry-p3', 'Use Pythagoras’ theorem: a right-angled triangle has legs of 9 cm and 12 cm. Find the hypotenuse in cm.', 15, 'c² = 9² + 12² = 81 + 144 = 225, so c = √225 = 15 cm.', { tolerance: 0.001, unit: 'cm' }),
              ],
            }),
            pg('sco-fourth-geometry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-geometry-q1', 'A semicircle has a radius of 4 cm. What is the length of its arc, in terms of π?', ['4π cm', '8π cm', '16π cm', '2π cm'], 0, 'The full circumference is 2πr = 8π. A semicircle is half of the circle, so the arc length is 8π ÷ 2 = 4π cm.'),
                mcq('xq-sco-fourth-geometry-q2', 'A prism has a cross-section area of 12 cm² and a length of 5 cm. What is its volume?', ['17 cm³', '60 cm³', '30 cm³', '34 cm³'], 1, 'Volume of a prism = area of cross-section × length = 12 × 5 = 60 cm³.'),
                fill('xq-sco-fourth-geometry-q3', 'Sector area = (θ ÷ [[1]]) × πr², where θ is the angle in degrees.', [['360']], 'A full circle has 360°, so the sector is the fraction θ ÷ 360 of the whole circle.'),
              ],
              blocks: [key('Pythagoras and trigonometry work in right-angled triangles. For circles, take the fraction θ ÷ 360 of the circumference or the area.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Geometry and measures',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-geometry-c1', 'A right-angled triangle has a hypotenuse of 13 cm and one leg of 5 cm. What is the length of the other leg?', ['8 cm', '12 cm', '18 cm', '√169 cm'], 1, 'Use a² = c² − b²: a² = 13² − 5² = 169 − 25 = 144, so a = √144 = 12 cm.'),
          tf('xq-sco-fourth-geometry-c2', 'tan θ = opposite ÷ adjacent.', true, 'TOA stands for tan = opposite ÷ adjacent.'),
          num('xq-sco-fourth-geometry-c3', 'Find the volume of a cylinder with radius 2 cm and height 5 cm. Use π ≈ 3.14 and give your answer in cm³.', 62.8, 'Volume = πr²h = 3.14 × 2² × 5 = 3.14 × 20 = 62.8 cm³.', { tolerance: 0.5, unit: 'cm³', hint: 'Volume = π × r² × height.' }),
          fill('xq-sco-fourth-geometry-c4', 'The longest side of a right-angled triangle is called the [[1]].', [['hypotenuse']], 'The hypotenuse is opposite the right angle and is always the longest side.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-geometry-b1', 'What is the area of a quarter circle with radius 2 cm, in terms of π?', ['π cm²', '2π cm²', '4π cm²', '8π cm²'], 0, 'A quarter of a circle is (90 ÷ 360) = 1/4 of the full area: 1/4 × π × 2² = 1/4 × 4π = π cm².'),
        fill('xq-sco-fourth-geometry-b2', 'In SOH CAH TOA, the H stands for [[1]].', [['hypotenuse']], 'H stands for hypotenuse, the longest side of a right-angled triangle.'),
      ],
    },
  },
  {
    courseId: 'scotland-fourth-maths',
    topic: {
      id: 'sco-fourth-data',
      title: 'Data and probability',
      strand: 'Data and probability',
      yearHint: 'Fourth Level',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare data sets, judge statistical claims, and calculate probabilities of combined events.',
      objectives: ['Analyse data and evaluate statistical claims.', 'Calculate probabilities of combined events.'],
      lessons: [
        {
          id: 'xl-sco-fourth-data',
          title: 'Evaluating data and combined probability',
          subtitle: 'Judging claims and combining chance',
          objective: 'Compare data sets, judge whether a statistical claim is safe, and find probabilities of combined events.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Outlier', meaning: 'A value that is much higher or lower than most of the data.' },
            { term: 'Correlation', meaning: 'A relationship between two variables. It does not by itself prove that one causes the other.' },
            { term: 'Independent events', meaning: 'Events where the outcome of one does not affect the probability of the other.' },
          ],
          flashcards: [
            fc('Two fair coins are flipped. What is P(two heads)?', '1/2 × 1/2 = 1/4.'),
            fc('Does correlation prove causation?', 'No. A relationship between two variables does not show that one causes the other.'),
          ],
          pages: [
            pg('sco-fourth-data-1', 'teach', 'Evaluating data and combined probability', {
              tutorLine: 'Hi, I am Felix. Let us judge data claims carefully and combine probabilities.',
              blocks: [
                p('To compare two data sets, look at both an average and the spread. A class with a slightly higher mean but a much larger range is less consistent than one whose scores are close together. An **outlier** is a value far from the rest of the data and can pull the mean up or down.'),
                p('Be careful with statistical claims. A small sample may not represent the whole group. A bar chart whose vertical axis does not start at zero can make small differences look huge. And a **correlation** between two variables does not prove that one causes the other.'),
                p('For **combined events**, a sample space diagram lists all the outcomes. Two fair dice give 6 × 6 = 36 equally likely outcomes. For **independent events**, multiply the probabilities: P(A and B) = P(A) × P(B). For **mutually exclusive** events, which cannot happen at the same time, add the probabilities: P(A or B) = P(A) + P(B).'),
                key('For independent events, P(A and B) = P(A) × P(B). For mutually exclusive events, P(A or B) = P(A) + P(B).', 'Remember'),
                tip('A common mistake is to multiply when events are mutually exclusive. Check whether the events can happen together before you choose to multiply or add.', 'Watch out'),
              ],
            }),
            pg('sco-fourth-data-2', 'example', 'Worked examples', {
              blocks: [
                eg('A fair die is rolled twice. Find the probability of rolling two sixes.', ['Each roll is independent, and P(6) = 1/6.', 'Multiply the probabilities: P(6 and 6) = 1/6 × 1/6.', '= 1/36.'], '1/36'),
                eg('Class A has a mean score of 60 with a range of 4. Class B has a mean score of 62 with a range of 18. Which claim is safe?', ['The means are close: 60 and 62.', 'Class B has a much larger range, so its scores are much more spread out.', 'A safe claim: Class B has the higher mean, but Class A is more consistent.'], 'Class A is more consistent'),
                tip('Write the probability as a fraction in its simplest form, or as a decimal when asked.', 'Quick tip'),
              ],
            }),
            pg('sco-fourth-data-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-sco-fourth-data-p1', 'Two fair coins are flipped. What is the probability of heads on both coins?', ['1/2', '1/4', '1/3', '1/8'], 1, 'The flips are independent, so multiply: 1/2 × 1/2 = 1/4.'),
                tf('xq-sco-fourth-data-p2', 'When a fair die is rolled twice, the probability of two sixes is 1/12.', false, 'Each roll has probability 1/6 of being a six, so P(two sixes) = 1/6 × 1/6 = 1/36, not 1/12.'),
                fill('xq-sco-fourth-data-p3', 'For independent events A and B, to find P(A and B) you [[1]] the two probabilities.', [['multiply', 'times', 'multiply together']], 'For independent events, P(A and B) = P(A) × P(B), so you multiply the probabilities.'),
              ],
            }),
            pg('sco-fourth-data-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-sco-fourth-data-q1', 'A spinner has 5 equal sections, and 2 of them are red. It is spun twice. What is the probability that both spins land on red?', ['4/25', '4/5', '2/25', '2/5'], 0, 'P(red) = 2/5 on each spin. The spins are independent, so multiply: 2/5 × 2/5 = 4/25.'),
                mcq('xq-sco-fourth-data-q2', 'A bar chart does not start its vertical axis at zero. What effect can this have?', ['It makes differences look smaller than they are', 'It makes differences look bigger than they are', 'It has no effect on the chart', 'It makes the bars invisible'], 1, 'If the axis is cut off, small differences between bar heights look much larger than they really are. This can mislead the reader.'),
                fill('xq-sco-fourth-data-q3', 'Two events are [[1]] if they cannot happen at the same time.', [['mutually exclusive', 'exclusive']], 'Mutually exclusive events cannot both happen, so P(A or B) = P(A) + P(B).'),
              ],
              blocks: [key('Judge data claims by checking averages, spread, sample size and graph scales. Multiply probabilities for independent events and add them for mutually exclusive events.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Data and probability',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-sco-fourth-data-c1', 'P(A) = 0.3 and P(B) = 0.5, where A and B are independent. What is P(A and B)?', ['0.8', '0.15', '0.2', '0.65'], 1, 'For independent events, multiply: 0.3 × 0.5 = 0.15.'),
          tf('xq-sco-fourth-data-c2', 'A correlation between two variables shows that one variable causes the other.', false, 'A correlation shows a relationship, but it does not prove causation. Other factors may explain the link.'),
          num('xq-sco-fourth-data-c3', 'A fair coin is flipped three times. What is the probability of three heads? Give your answer as a decimal.', 0.125, 'The flips are independent: 1/2 × 1/2 × 1/2 = 1/8 = 0.125.', { tolerance: 0.001, hint: 'Multiply 1/2 by itself three times.' }),
          match('xq-sco-fourth-data-c4', 'Match each term to its meaning.', ['Outlier', 'Correlation', 'Sample'], ['A group chosen from a population to collect data', 'A relationship between two variables', 'A value that is much higher or lower than most of the data'], [2, 1, 0], 'An outlier is a value far from the rest. A correlation is a relationship between two variables. A sample is a group chosen from a population.'),
        ],
      },
      booster: [
        mcq('xq-sco-fourth-data-b1', 'Which sample gives the most reliable estimate of a whole school’s opinion?', ['5 students', '10 students from one class', '200 students chosen at random across the school', '1 student'], 2, 'A larger random sample from across the whole school is more likely to represent all students than a tiny or one-class sample.'),
        fill('xq-sco-fourth-data-b2', 'For mutually exclusive events, P(A or B) = P(A) + P([[1]]).', [['b']], 'For mutually exclusive events, add the two probabilities: P(A or B) = P(A) + P(B).'),
      ],
    },
  },
  {
    courseId: 'scotland-n4-maths',
    topic: {
      id: 'n4-expressions',
      title: 'Expressions and formulae',
      strand: 'Expressions and formulae',
      yearHint: 'National 4',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Substitute numbers into formulae, simplify expressions and solve simple equations in real-life contexts.',
      objectives: ['Use algebraic expressions and formulae in real-life contexts.', 'Simplify expressions and solve simple equations.'],
      lessons: [
        {
          id: 'xl-n4-expressions',
          title: 'Formulae and simple equations',
          subtitle: 'Using algebra in everyday situations',
          objective: 'Substitute numbers into real-life formulae, simplify expressions and solve simple equations.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Formula', meaning: 'A rule written with letters that links quantities, such as C = 3 + 2m.' },
            { term: 'Variable', meaning: 'A letter that stands for a number that can change.' },
            { term: 'Equation', meaning: 'A statement that two expressions are equal, which you can solve to find a letter.' },
          ],
          flashcards: [
            fc('Using C = 3 + 2m, find C when m = 8.', 'C = 3 + 16 = 19.'),
            fc('Solve y − 7 = 12.', 'y = 19.'),
          ],
          pages: [
            pg('n4-expressions-1', 'teach', 'Formulae and simple equations', {
              tutorLine: 'Hi, I am Felix. Let us use formulae to solve everyday problems.',
              blocks: [
                p('A **formula** is a rule written with letters. For example, a taxi charges £3 plus £2 for each mile, so the cost is C = 3 + 2m, where m is the number of miles. To use a formula, **substitute** the number for the letter and work out the result.'),
                p('An **expression** such as 4x + 1 has no equals sign. You can simplify it by collecting like terms. An **equation** has an equals sign, such as 4x + 1 = 13, and you solve it by doing the inverse operation to both sides.'),
                table(['Situation', 'Formula', 'Meaning'], [
                  ['Taxi fare', 'C = 3 + 2m', 'm = miles, C = cost in pounds'],
                  ['Square perimeter', 'P = 4s', 's = side length'],
                  ['Hiring a bike', 'C = 5 + 3h', 'h = hours, £5 plus £3 per hour'],
                ]),
                key('In 4x + 1, the 4 is the coefficient of x. It means 4 × x. You cannot add 4x and 1 to get 5x, because they are not like terms.', 'Remember'),
                tip('Check your solution by putting the value back into the equation. If both sides match, it is correct.', 'Tip'),
              ],
            }),
            pg('n4-expressions-2', 'example', 'Worked examples', {
              blocks: [
                eg('A taxi charges £3 plus £2 per mile. The cost is C = 3 + 2m. Find the cost of an 8-mile journey.', ['Substitute m = 8 into the formula.', 'C = 3 + 2 × 8.', 'C = 3 + 16 = 19.'], '£19'),
                eg('Solve 5x + 4 = 29.', ['Subtract 4 from both sides: 5x = 25.', 'Divide both sides by 5: x = 5.', 'Check: 5 × 5 + 4 = 29.'], 'x = 5'),
                tip('Multiply and divide before you add or subtract, following the order of operations.', 'Quick tip'),
              ],
            }),
            pg('n4-expressions-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-n4-expressions-p1', 'Using the formula C = 3 + 2m, find C when m = 10.', ['23', '32', '15', '20'], 0, 'Substitute m = 10: C = 3 + 2 × 10 = 3 + 20 = 23.'),
                tf('xq-n4-expressions-p2', 'In the expression 4x + 1, the number 4 is called the coefficient of x.', true, 'The coefficient is the number that multiplies the letter. In 4x + 1, the coefficient of x is 4.'),
                fill('xq-n4-expressions-p3', 'Solve y − 7 = 12. y = [[1]]', [['19']], 'Add 7 to both sides: y = 12 + 7 = 19. Check: 19 − 7 = 12.'),
              ],
            }),
            pg('n4-expressions-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n4-expressions-q1', 'Simplify 3a + 5a − 2.', ['8a − 2', '10a', '6a', '8a + 2'], 0, 'Combine the like terms: 3a + 5a = 8a. The −2 is not a like term, so the answer is 8a − 2.'),
                mcq('xq-n4-expressions-q2', 'Solve 2(x + 3) = 14.', ['x = 4', 'x = 7', 'x = 5', 'x = 8'], 0, 'Expand the bracket: 2x + 6 = 14. Subtract 6: 2x = 8. Divide by 2: x = 4.'),
                fill('xq-n4-expressions-q3', 'The perimeter of a square is P = [[1]]s, where s is the side length.', [['4']], 'A square has four equal sides, so its perimeter is 4 times the side length: P = 4s.'),
              ],
              blocks: [key('Substitute numbers for letters in a formula, collect like terms to simplify, and use inverse operations to solve equations.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Expressions and formulae',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n4-expressions-c1', 'P = 4s. Find P when s = 7.', ['28', '11', '47', '21'], 0, 'Substitute s = 7: P = 4 × 7 = 28.'),
          tf('xq-n4-expressions-c2', 'Solving an equation means finding the value of the letter that makes both sides equal.', true, 'The solution is the value that makes the left side and the right side of the equation equal.'),
          fill('xq-n4-expressions-c3', 'Simplify 7b − 3b + 2. [[1]]', [['4b + 2', '4b+2', '2 + 4b', '2+4b']], 'Combine the like terms: 7b − 3b = 4b. The + 2 stays, so the answer is 4b + 2.'),
          order('xq-n4-expressions-c4', 'A plumber charges £20 call-out plus £15 per hour, so C = 20 + 15h. Put the steps to find the cost for 4 hours in the correct order.', ['£20 + £15 × 4', 'Substitute h = 4', '£20 + £60 = £80', 'Identify the formula C = 20 + 15h'], [3, 1, 0, 2], 'First identify the formula. Then substitute h = 4. Next work out £15 × 4 = £60 and add £20 to get £80.'),
        ],
      },
      booster: [
        mcq('xq-n4-expressions-b1', 'Simplify 9x − 4x.', ['13x', '5x', '5', '36x'], 1, 'Subtract the coefficients: 9 − 4 = 5, so 9x − 4x = 5x.'),
        fill('xq-n4-expressions-b2', 'Solve x + 6 = 6. x = [[1]]', [['0']], 'Subtract 6 from both sides: x = 6 − 6 = 0.'),
      ],
    },
  },
  {
    courseId: 'scotland-n4-maths',
    topic: {
      id: 'n4-relationships',
      title: 'Relationships',
      strand: 'Relationships',
      yearHint: 'National 4',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read and use straight-line graphs, apply Pythagoras’ theorem and use trigonometry in right-angled triangles.',
      objectives: ['Use straight-line graphs, Pythagoras and trigonometry.', 'Interpret mathematical relationships.'],
      lessons: [
        {
          id: 'xl-n4-relationships',
          title: 'Straight-line graphs, Pythagoras and trigonometry',
          subtitle: 'Gradients and right-angled triangles',
          objective: 'Find gradients and read straight-line graphs, use Pythagoras’ theorem, and choose the right trigonometric ratio.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Gradient', meaning: 'How steep a straight line is: the change in y divided by the change in x.' },
            { term: 'Hypotenuse', meaning: 'The longest side of a right-angled triangle, opposite the right angle.' },
            { term: 'Adjacent', meaning: 'The side next to a given angle that is not the hypotenuse.' },
          ],
          flashcards: [
            fc('How do you find the gradient of a straight line?', 'Gradient = change in y ÷ change in x.'),
            fc('What is Pythagoras’ theorem?', 'a² + b² = c², where c is the hypotenuse.'),
          ],
          pages: [
            pg('n4-relationships-1', 'teach', 'Straight-line graphs, Pythagoras and trigonometry', {
              tutorLine: 'Hi, I am Felix. Let us link graphs and right-angled triangles.',
              blocks: [
                p('A straight-line graph has an equation in the form y = mx + c. The **gradient** m tells you how steep the line is: gradient = change in y ÷ change in x. The number c tells you where the line crosses the y-axis. To read a value from the graph, find the value on one axis and move to the line, then across to the other axis.'),
                p('In a right-angled triangle, **Pythagoras’ theorem** says a² + b² = c², where c is the hypotenuse. Use it to find a missing side: add the squares to find the hypotenuse, or subtract to find a shorter side.'),
                table(['Ratio', 'Formula', 'Remember'], [
                  ['sin θ', 'opposite ÷ hypotenuse', 'SOH'],
                  ['cos θ', 'adjacent ÷ hypotenuse', 'CAH'],
                  ['tan θ', 'opposite ÷ adjacent', 'TOA'],
                ]),
                key('Label the sides from the angle you are using: opposite faces the angle, adjacent is next to it, and the hypotenuse is opposite the right angle.', 'Remember'),
                tip('A common mistake is to call the slanted side the adjacent side. The adjacent and opposite sides are always part of the two sides that meet at the right angle.', 'Watch out'),
              ],
            }),
            pg('n4-relationships-2', 'example', 'Worked examples', {
              blocks: [
                eg('A straight line passes through (0, 1) and (4, 9). Find its gradient.', ['Gradient = change in y ÷ change in x.', '= (9 − 1) ÷ (4 − 0).', '= 8 ÷ 4 = 2.', 'The line has equation y = 2x + 1.'], '2'),
                eg('A ramp rises 3 m over a horizontal distance of 4 m. How long is the ramp?', ['The ramp is the hypotenuse of a right-angled triangle with legs 3 m and 4 m.', 'c² = 3² + 4² = 9 + 16 = 25.', 'c = √25 = 5.'], '5 m'),
                tip('On a straight-line graph, write the change in y on top of the fraction and the change in x underneath.', 'Quick tip'),
              ],
            }),
            pg('n4-relationships-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-n4-relationships-p1', 'On the line y = 3x + 2, what is y when x = 5?', ['15', '17', '10', '25'], 1, 'Substitute x = 5: y = 3 × 5 + 2 = 15 + 2 = 17.'),
                tf('xq-n4-relationships-p2', 'In a right-angled triangle, cos θ = adjacent ÷ hypotenuse.', true, 'CAH stands for cos = adjacent ÷ hypotenuse.'),
                num('xq-n4-relationships-p3', 'A right-angled triangle has legs of 5 cm and 12 cm. Find the hypotenuse in cm.', 13, 'c² = 5² + 12² = 25 + 144 = 169, so c = √169 = 13 cm.', { tolerance: 0.001, unit: 'cm' }),
              ],
            }),
            pg('n4-relationships-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n4-relationships-q1', 'A straight line rises 6 units over a horizontal distance of 2 units. What is its gradient?', ['3', '12', '4', '1/3'], 0, 'Gradient = change in y ÷ change in x = 6 ÷ 2 = 3.'),
                mcq('xq-n4-relationships-q2', 'In a right-angled triangle, the side next to an angle that is not the hypotenuse is called the…', ['opposite', 'adjacent', 'hypotenuse', 'gradient'], 1, 'The adjacent side is next to the angle and is not the hypotenuse.'),
                fill('xq-n4-relationships-q3', 'On a straight-line graph with equation y = mx + c, the letter m is the [[1]].', [['gradient', 'slope']], 'In y = mx + c, m is the gradient and c is the y-intercept.'),
              ],
              blocks: [key('Gradient = change in y ÷ change in x. Pythagoras links the three sides of a right-angled triangle, and SOH CAH TOA links sides to angles.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Relationships',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n4-relationships-c1', 'A straight line has gradient 4 and y-intercept 3. What is its equation?', ['y = 4x + 3', 'y = 3x + 4', 'y = 4x − 3', 'y = x + 12'], 0, 'In y = mx + c, m is the gradient and c is the y-intercept. With m = 4 and c = 3, the equation is y = 4x + 3.'),
          tf('xq-n4-relationships-c2', 'Pythagoras’ theorem only works for right-angled triangles.', true, 'The theorem a² + b² = c² depends on the triangle having a right angle between sides a and b.'),
          num('xq-n4-relationships-c3', 'A right-angled triangle has a hypotenuse of 10 cm and one leg of 6 cm. Find the other leg in cm.', 8, 'a² = c² − b² = 10² − 6² = 100 − 36 = 64, so a = √64 = 8 cm.', { tolerance: 0.001, unit: 'cm' }),
          fill('xq-n4-relationships-c4', 'In SOH CAH TOA, tan θ = opposite ÷ [[1]].', [['adjacent']], 'TOA stands for tan = opposite ÷ adjacent.'),
        ],
      },
      booster: [
        mcq('xq-n4-relationships-b1', 'On the line y = 2x − 1, what is y when x = 4?', ['7', '6', '8', '9'], 0, 'Substitute x = 4: y = 2 × 4 − 1 = 8 − 1 = 7.'),
        fill('xq-n4-relationships-b2', 'A right angle is [[1]]°.', [['90']], 'A right angle is a quarter of a full turn: 360 ÷ 4 = 90°.'),
      ],
    },
  },
  {
    courseId: 'scotland-n4-maths',
    topic: {
      id: 'n4-numeracy',
      title: 'Numeracy',
      strand: 'Numeracy',
      yearHint: 'National 4',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use number, measure, shape and data skills to solve everyday problems and check that answers are sensible.',
      objectives: ['Work confidently with number, measure, shape and data in everyday contexts.'],
      lessons: [
        {
          id: 'xl-n4-numeracy',
          title: 'Everyday number, measure and data',
          subtitle: 'Solving real-life problems and checking answers',
          objective: 'Solve everyday problems with money, time, measure, shape and data, and check that answers are sensible.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Estimate', meaning: 'Find a rough answer that is close enough to check your work.' },
            { term: 'Mean', meaning: 'An average: add the values and divide by how many there are.' },
            { term: 'Unit', meaning: 'A standard amount used to measure, such as a metre, a kilogram or a litre.' },
          ],
          flashcards: [
            fc('How many metres are in 1 kilometre?', '1000 metres.'),
            fc('A film starts at 19:30 and lasts 1 hour 45 minutes. When does it end?', '21:15.'),
          ],
          pages: [
            pg('n4-numeracy-1', 'teach', 'Everyday number, measure and data', {
              tutorLine: 'Hi, I am Felix. Let us use numeracy to solve real-life problems.',
              blocks: [
                p('Everyday problems often need more than one step. Read the question twice, decide which operation to use, work out the answer and then check it with an **estimate**. For example, 19.8 × 5.1 is about 20 × 5 = 100.'),
                p('Time questions need care. From 09:45 to 10:00 is 15 minutes, then from 10:00 to 11:20 is 1 hour 20 minutes, so the total is 1 hour 35 minutes. When sharing an amount, divide; when scaling a recipe or a price up, multiply.'),
                table(['Measure', 'Conversion', 'Example'], [
                  ['Length', '1 km = 1000 m, 1 m = 100 cm', '2.5 km = 2500 m'],
                  ['Mass', '1 kg = 1000 g', '1.5 kg = 1500 g'],
                  ['Capacity', '1 litre = 1000 ml', '2.5 litres = 2500 ml'],
                  ['Time', '1 hour = 60 minutes', '3 hours = 180 minutes'],
                ]),
                key('Always write the unit in your answer, and make sure the unit matches the question. A length answer in centimetres is wrong if the question asks for metres.', 'Remember'),
                tip('Before calculating, round the numbers to easy values and estimate the answer. If your exact answer is far from the estimate, check your working.', 'Tip'),
              ],
            }),
            pg('n4-numeracy-2', 'example', 'Worked examples', {
              blocks: [
                eg('A recipe for 4 people needs 300 g of rice. How much rice is needed for 6 people?', ['300 g ÷ 4 = 75 g per person.', '75 g × 6 = 450 g.', 'Check: 6 people is 1.5 times 4 people, and 300 × 1.5 = 450.'], '450 g'),
                eg('A train leaves at 09:45 and arrives at 11:20. How long is the journey?', ['From 09:45 to 10:00 is 15 minutes.', 'From 10:00 to 11:20 is 1 hour 20 minutes.', '15 minutes + 1 hour 20 minutes = 1 hour 35 minutes.'], '1 hour 35 minutes'),
                tip('When changing units, decide whether the answer should be smaller or bigger. Metres to centimetres makes a bigger number because centimetres are smaller units.', 'Quick tip'),
              ],
            }),
            pg('n4-numeracy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-n4-numeracy-p1', 'How many grams are in 2.5 kilograms?', ['250 g', '2500 g', '25 g', '25 000 g'], 1, '1 kg = 1000 g, so 2.5 × 1000 = 2500 g.'),
                tf('xq-n4-numeracy-p2', '2.5 litres is the same as 2500 millilitres.', true, '1 litre = 1000 ml, so 2.5 × 1000 = 2500 ml.'),
                num('xq-n4-numeracy-p3', 'A shirt costs £18. How much do 3 shirts cost? Give your answer in pounds.', 54, '18 × 3 = 54, so 3 shirts cost £54.', { tolerance: 0.01, hint: 'Multiply 18 by 3.' }),
              ],
            }),
            pg('n4-numeracy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-n4-numeracy-q1', 'A film starts at 19:30 and lasts 1 hour 45 minutes. What time does it finish?', ['20:75', '21:15', '21:05', '20:45'], 1, '19:30 plus 1 hour is 20:30. Then add 45 minutes: 20:30 plus 30 minutes is 21:00, plus 15 more minutes is 21:15.'),
                mcq('xq-n4-numeracy-q2', 'Which is the best estimate for 19.8 × 5.1?', ['100', '1000', '50', '10'], 0, 'Round each number: 19.8 is about 20 and 5.1 is about 5. Then 20 × 5 = 100.'),
                fill('xq-n4-numeracy-q3', 'There are [[1]] centimetres in 1 metre.', [['100']], '1 metre = 100 centimetres.'),
              ],
              blocks: [key('Read the question twice, choose the operations, keep the units right, and check the answer with an estimate.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Numeracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-n4-numeracy-c1', 'A square has a side length of 9 cm. What is its perimeter?', ['36 cm', '81 cm', '18 cm', '45 cm'], 0, 'Perimeter of a square = 4 × side length = 4 × 9 = 36 cm. The value 81 is the area, not the perimeter.'),
          tf('xq-n4-numeracy-c2', 'The mean of 4, 6 and 8 is 6.', true, 'Add the values: 4 + 6 + 8 = 18. Divide by 3: 18 ÷ 3 = 6.'),
          num('xq-n4-numeracy-c3', 'A bag of 5 apples costs £1.60. What is the cost of one apple in pence?', 32, '£1.60 = 160 pence. Divide by 5: 160 ÷ 5 = 32 pence.', { tolerance: 0.01, hint: 'Change £1.60 into pence first.' }),
          match('xq-n4-numeracy-c4', 'Match each unit to the amount it equals.', ['1 km', '1 kg', '1 litre'], ['1000 grams', '1000 millilitres', '1000 metres'], [2, 0, 1], '1 kilometre = 1000 metres, 1 kilogram = 1000 grams, and 1 litre = 1000 millilitres.'),
        ],
      },
      booster: [
        mcq('xq-n4-numeracy-b1', 'A jug holds 1.5 litres. How many 500 ml cups can it fill?', ['2', '3', '4', '1'], 1, '1.5 litres = 1500 ml. Then 1500 ÷ 500 = 3, so the jug can fill 3 cups.'),
        fill('xq-n4-numeracy-b2', '3 hours = [[1]] minutes.', [['180']], '1 hour = 60 minutes, so 3 × 60 = 180 minutes.'),
      ],
    },
  },
];
