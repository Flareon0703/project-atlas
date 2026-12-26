import { eg, fc, fill, key, match, mcq, order, p, pg, REVIEW_DATE, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Reference expansion file (Wales Progression Step 1 mathematics).
 * This is the model for every other exp-*.ts file: same shape, compact single lesson per topic.
 */
export const expW1: TopicExpansion[] = [
  {
    courseId: 'wales-ps1-maths',
    topic: {
      id: 'ps1-number',
      title: 'Number and counting',
      strand: 'Number',
      yearHint: 'PS1 · suggested Nursery–Reception',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Count objects to 10, compare groups using more and fewer, and spot simple patterns in everyday play.',
      objectives: ['Explore numbers through play, counting objects and noticing patterns.'],
      lessons: [
        {
          id: 'xl-ps1-number',
          title: 'Numbers all around us',
          subtitle: 'Counting, comparing and patterns',
          objective: 'Count objects to 10, say which group has more or fewer, and continue a simple pattern.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Count', meaning: 'Say the number names in order, one for each object.' },
            { term: 'More', meaning: 'The group that has a bigger number of things.' },
            { term: 'Fewer', meaning: 'The group that has a smaller number of things.' },
          ],
          flashcards: [
            fc('Which group has more: 3 apples or 5 apples?', 'The group of 5 apples.'),
            fc('What comes next: red, blue, red, blue, …?', 'Red.'),
          ],
          pages: [
            pg('ps1-number-1', 'teach', 'Counting in play', {
              tutorLine: 'Hello! I am Felix. Let us count things we can see and touch.',
              blocks: [
                p('We count to find out **how many** things there are. We touch each object once and say a number name: one, two, three, four, five.'),
                ul(['Count the cups at snack time.', 'Count the steps as you climb them.', 'Count the buttons on your coat.']),
                key('The last number you say tells you how many things there are in the group.', 'Remember'),
                tip('Point to each object as you say its number. That way you never count one twice.', 'Counting tip'),
              ],
            }),
            pg('ps1-number-2', 'example', 'Let us count together', {
              blocks: [
                eg('How many ducks are in the pond?', ['Point to the first duck. Say "one".', 'Point to the second duck. Say "two".', 'Point to the third duck. Say "three".', 'There are no more ducks, so the last number is three.'], '3 ducks'),
                eg('Which bowl has more grapes: 2 or 4?', ['Count the grapes in the first bowl: 1, 2.', 'Count the grapes in the second bowl: 1, 2, 3, 4.', '4 comes after 2 when we count, so 4 is more.'], 'The bowl with 4 grapes'),
                tip('When you count, the last number you say is the total.', 'Quick tip'),
              ],
            }),
            pg('ps1-number-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps1-number-p1', 'You count 4 shells. Then you find 1 more shell. How many shells now?', ['4', '5', '6', '3'], 1, 'One more than 4 is 5. When you add one object, the next number tells you how many.'),
                tf('xq-ps1-number-p2', 'The group with 2 cars has more than the group with 6 cars.', false, 'Six is more than two, so the group with 6 cars has more.'),
                fill('xq-ps1-number-p3', 'Count on: 1, 2, 3, [[1]], 5, 6.', [['4']], 'When we count in order, the number after 3 is 4.'),
              ],
            }),
            pg('ps1-number-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps1-number-q1', 'Which group has the fewest things?', ['3 socks', '5 socks', '8 socks', '10 socks'], 0, 'Fewest means the smallest number. Three is smaller than five, eight and ten.'),
                match('xq-ps1-number-q2', 'Match each group to its number.', ['2 stars', '4 stars', '6 stars'], ['6', '2', '4'], [1, 2, 0], 'Count each group of stars carefully: 2 stars is 2, 4 stars is 4 and 6 stars is 6.'),
                fill('xq-ps1-number-q3', 'What is the missing number? 2, 4, [[1]], 8.', [['6']], 'This is a pattern in twos: 2, 4, 6, 8. The missing number is 6.'),
              ],
              blocks: [key('Count each object once, and the last number you say is how many. More means a bigger number, fewer means a smaller number.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Number and counting',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps1-number-c1', 'Which number comes just after 7 when you count?', ['5', '6', '8', '9'], 2, 'Counting forwards, the number after 7 is 8.'),
          tf('xq-ps1-number-c2', 'If you have 3 blocks and find 1 more, you have 4 blocks.', true, 'One more than 3 is 4. Adding one object moves on to the next number.'),
          order('xq-ps1-number-c3', 'Put these numbers in counting order, smallest first.', ['5', '2', '9', '7'], [1, 0, 3, 2], 'Counting from the start gives 2, 5, 7, 9: smallest first.'),
          fill('xq-ps1-number-c4', 'Look at a pattern: 5, 10, 15, [[1]], 25.', [['20']], 'This is a pattern in fives. Five more than 15 is 20.'),
        ],
      },
      booster: [
        mcq('xq-ps1-number-b1', 'Sam has 3 biscuits and Mia has 5. Who has more?', ['Sam', 'Mia', 'They have the same', 'Nobody'], 1, 'Five is bigger than three, so Mia has more biscuits.'),
        fill('xq-ps1-number-b2', 'One less than 6 is [[1]].', [['5']], 'One less than 6 is 5.'),
      ],
    },
  },
  {
    courseId: 'wales-ps1-maths',
    topic: {
      id: 'ps1-shape',
      title: 'Shape, space and measures',
      strand: 'Geometry and measurement',
      yearHint: 'PS1 · suggested Nursery–Reception',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Spot circles, triangles and rectangles, sort objects by size, and compare how heavy, long or full things are.',
      objectives: ['Explore shapes, sizes and quantities in everyday play.'],
      lessons: [
        {
          id: 'xl-ps1-shape',
          title: 'Shapes and sizes around us',
          subtitle: 'Spotting shapes and comparing amounts',
          objective: 'Name common shapes, sort them, and say which object is bigger, longer or heavier.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Circle', meaning: 'A round shape with no corners, like a wheel.' },
            { term: 'Triangle', meaning: 'A shape with 3 straight sides and 3 corners.' },
            { term: 'Bigger', meaning: 'Taking up more space than something else.' },
          ],
          flashcards: [
            fc('How many corners does a triangle have?', 'Three corners.'),
            fc('What shape is a door usually?', 'A rectangle.'),
          ],
          pages: [
            pg('ps1-shape-1', 'teach', 'Shapes all around', {
              tutorLine: 'Shapes are everywhere! Let us spot them together.',
              blocks: [
                p('A **circle** is round and has no corners. A **triangle** has three straight sides. A **rectangle** has four sides and four corners.'),
                ul(['A clock face can be a circle.', 'A slice of pizza can look like a triangle.', 'A door is often a rectangle.']),
                key('You can sort things by shape, by size or by colour.', 'Sorting'),
                tip('Look for shapes in the room around you. How many circles can you find?', 'Try it'),
              ],
            }),
            pg('ps1-shape-2', 'example', 'Big, small, long and short', {
              blocks: [
                eg('Which is longer: a pencil or a bus?', ['Think about how long each one is.', 'A bus is much longer than a pencil.', 'The bus takes up more space from end to end.'], 'The bus'),
                eg('Which is heavier: a feather or a stone?', ['A stone feels difficult to lift.', 'A feather floats down when you drop it.', 'The stone is heavier.'], 'The stone'),
                tip('Big and small, long and short, heavy and light are words we use to compare things.', 'Words to use'),
              ],
            }),
            pg('ps1-shape-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps1-shape-p1', 'Which shape has 3 straight sides?', ['Circle', 'Triangle', 'Rectangle', 'Square'], 1, 'A triangle has three straight sides and three corners.'),
                tf('xq-ps1-shape-p2', 'A circle has 4 corners.', false, 'A circle is round and has no corners at all.'),
                fill('xq-ps1-shape-p3', 'A shape with 4 sides and 4 corners is a [[1]].', [['rectangle', 'square', 'quadrilateral']], 'Rectangles and squares both have four sides and four corners.'),
              ],
            }),
            pg('ps1-shape-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps1-shape-q1', 'Which one is the smallest?', ['An elephant', 'A cat', 'A mouse', 'A horse'], 2, 'A mouse is much smaller than a cat, a horse or an elephant.'),
                match('xq-ps1-shape-q2', 'Match each object to its shape.', ['Wheel', 'Slice of pizza', 'Book cover'], ['Rectangle', 'Circle', 'Triangle'], [1, 2, 0], 'A wheel is round like a circle, a pizza slice looks like a triangle, and a book cover is a rectangle.'),
                order('xq-ps1-shape-q3', 'Put these from shortest to longest.', ['School bus', 'Pencil', 'Train', 'Shoe'], [1, 3, 0, 2], 'A pencil is shortest, then a shoe, then a school bus, then a train.'),
              ],
              blocks: [key('Shapes have names. We compare size, length and weight using words like bigger, longer and heavier.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Shape, space and measures',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps1-shape-c1', 'Which shape is round with no corners?', ['Square', 'Triangle', 'Circle', 'Rectangle'], 2, 'A circle is round and has no corners.'),
          tf('xq-ps1-shape-c2', 'A bus is shorter than a pencil.', false, 'A bus is much longer than a pencil, so a pencil is shorter.'),
          fill('xq-ps1-shape-c3', 'A full cup holds more water than an [[1]] cup.', [['empty']], 'An empty cup holds no water, so a full cup holds more.'),
          match('xq-ps1-shape-c4', 'Match each word to what it describes.', ['Heavy', 'Long', 'Round'], ['Like a circle', 'Hard to lift', 'From end to end it is far'], [1, 2, 0], 'Heavy means hard to lift. Long describes distance from end to end. Round is like a circle.'),
        ],
      },
      booster: [
        mcq('xq-ps1-shape-b1', 'Which shape has 4 straight sides?', ['Triangle', 'Circle', 'Rectangle', 'Oval'], 2, 'A rectangle has four straight sides and four corners.'),
        tf('xq-ps1-shape-b2', 'A feather is heavier than a stone.', false, 'A stone is heavier than a feather.'),
      ],
    },
  },
];
