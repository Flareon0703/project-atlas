import { course, eg, explainer, fc, fill, key, match, mcq, multi, num, ol, order, p, pg, REVIEW_DATE, table, tf, tip, ul, visual, warn, written } from './builders';
import type { Course, Topic } from './types';

const NC_MATHS = 'https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study';

/* ------------------------------------------------------------------ */
/* Topic: Fractions (England KS2)                                      */
/* ------------------------------------------------------------------ */

export const fractionsTopic: Topic = {
  id: 'fractions',
  title: 'Fractions',
  strand: 'Number — fractions',
  yearHint: 'Year 4 · also used in Years 5–6',
  kind: 'statutory' as const,
  status: 'published' as const,
  lastReviewed: REVIEW_DATE,
  description: 'Ten small steps from “what is a fraction?” to simplifying fractions. Each lesson builds on the one before.',
  objectives: [
    'Recognise and use fractions as numbers: unit fractions and non-unit fractions with small denominators.',
    'Recognise and show, using diagrams, families of common equivalent fractions.',
    'Compare and order unit fractions, and fractions with the same denominators.',
    'Solve problems that involve fractions.',
  ],
  skills: ['Using visual models', 'Reasoning about equal parts', 'Explaining answers'],
  prerequisites: ['Place value and times tables fluency are helpful.'],
  sources: [NC_MATHS],
  lessons: [
    /* ----------------------------- Lesson 1 ----------------------------- */
    {
      id: 'fractions-understanding',
      title: 'Understanding fractions',
      subtitle: 'Equal parts of a whole',
      objective: 'Recognise that a fraction describes equal parts of a whole.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Fraction', meaning: 'A number that describes equal parts of a whole.' },
        { term: 'Whole', meaning: 'One complete thing or amount.' },
      ],
      flashcards: [fc('What is a fraction?', 'A number that describes equal parts of a whole.'), fc('What must be true about the parts of a fraction?', 'They must be equal.')],
      explainer: explainer('One whole, four quarters', 'Watch how one bar becomes quarters and then three quarters.', [
        { caption: 'This bar is one whole.', visual: { widget: 'fractionBar', parts: 4, shaded: 0, label: 'One whole' } },
        { caption: 'It is split into 4 equal parts. Each part is one quarter, written 1/4.', visual: { widget: 'fractionBar', parts: 4, shaded: 1, label: '1/4' } },
        { caption: 'Three of the four parts are shaded. That is three quarters, written 3/4.', visual: { widget: 'fractionBar', parts: 4, shaded: 3, label: '3/4' } },
      ]),
      pages: [
        pg('f1-p1', 'teach', 'What is a fraction?', {
          tutorLine: 'Hi, I’m Felix! Everything starts with one idea: a fraction is part of a whole. Let’s look at a bar together.',
          blocks: [
            p('A **fraction** describes equal parts of a whole. Imagine a chocolate bar split into four equal pieces. One piece is **one quarter** of the bar.'),
            visual({ widget: 'fractionBar', parts: 4, shaded: 1, label: '1 out of 4 equal parts = 1/4' }, 'One bar, four equal parts, one shaded.'),
            key('The parts must be **equal**. Four unequal pieces are not quarters.', 'The golden rule'),
            tip('Say it out loud: “one quarter”. We will learn what each number in a fraction means on the next pages.'),
          ],
        }),
        pg('f1-p2', 'example', 'Sharing a pizza fairly', {
          blocks: [
            eg('A pizza for four friends', [
              'Start with 1 whole pizza.',
              'Cut it into 4 equal slices.',
              'Each slice is 1/4 of the pizza.',
              'Take 3 slices and you have 3/4 of the pizza.',
            ], '3 slices out of 4 equal slices = 3/4.'),
            visual({ widget: 'fractionBar', parts: 4, shaded: 3, label: '3 out of 4 equal parts = 3/4' }),
            warn('If a pizza is cut into 4 unequal pieces, they are not quarters. The parts are not equal.', 'Watch out'),
          ],
        }),
        pg('f1-p3', 'practice', 'Your turn', {
          tutorLine: 'Try these two. If you are unsure, picture the bar with equal parts.',
          questions: [
            mcq('f1-p1q', 'Which description shows 1/3 shaded?', [
              'A bar split into 3 equal parts with 1 part shaded',
              'A bar split into 4 equal parts with 1 part shaded',
              'A bar split into 3 unequal parts with 1 part shaded',
              'A bar split into 2 equal parts with 1 part shaded',
            ], 0, 'Thirds need 3 equal parts, and 1 of them is shaded.', 'How many equal parts make the whole?'),
            mcq('f1-p2q', 'A cake is cut into 5 unequal pieces and one piece is eaten. Why is this NOT 1/5?', [
              'The pieces are not equal',
              'The cake is too small',
              'One fifth is bigger than a cake',
              'You cannot make fifths from a cake',
            ], 0, 'A fraction describes equal parts. Unequal pieces cannot be called fifths.', 'Think about the golden rule.'),
          ],
        }),
        pg('f1-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('f1-q1', 'A fraction describes equal parts of a whole.', true, 'Fractions always describe equal parts of a whole.'),
            mcq('f1-q2', 'A bar has 6 equal parts. 2 parts are shaded. Which fraction is shaded?', ['2/6', '6/2', '2/4', '1/6'], 0, '2 parts out of 6 equal parts is 2/6.'),
          ],
          blocks: [
            key('A fraction describes equal parts of a whole. The parts must be equal.', 'Remember'),
            ul(['One whole can be split into equal parts.', 'Each part is a fraction of the whole.', 'The top number counts the parts you are talking about.']),
          ],
        }),
      ],
    },
    /* ----------------------------- Lesson 2 ----------------------------- */
    {
      id: 'fractions-numerators',
      title: 'Numerators',
      subtitle: 'The top number',
      objective: 'Identify the numerator of a fraction and explain what it tells you.',
      minutes: 6,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [{ term: 'Numerator', meaning: 'The top number of a fraction. It counts how many equal parts are being described.' }],
      flashcards: [fc('What is the numerator?', 'The top number of a fraction. It counts the parts being described.')],
      pages: [
        pg('f2-p1', 'teach', 'The top number counts parts', {
          tutorLine: 'Every fraction has two numbers. Today we look at the one on top: the numerator.',
          blocks: [
            p('In the fraction **3/5**, the top number is **3**. This number is called the **numerator**.'),
            visual({ widget: 'fractionBar', parts: 5, shaded: 3, label: '3/5 — three parts out of five' }, 'The numerator is 3. It counts the shaded parts.'),
            key('The **numerator** counts how many equal parts are being described (for example, shaded or taken).', 'Numerator = count'),
            p('If a bar has 8 equal parts and 5 are shaded, the numerator is 5. We are describing 5 parts: **5/8**.'),
          ],
        }),
        pg('f2-p2', 'example', 'Finding the numerator', {
          blocks: [
            eg('Read the fraction 4/7', ['The whole is split into 7 equal parts.', '4 of those parts are chosen.', 'So the numerator is 4.'], 'In 4/7 the numerator is 4.'),
            visual({ widget: 'fractionBar', parts: 7, shaded: 4, label: '4/7' }),
          ],
        }),
        pg('f2-p3', 'practice', 'Your turn', {
          questions: [
            mcq('f2-p1q', 'What is the numerator of 3/8?', ['3', '8', '5', '11'], 0, 'The numerator is the top number: 3.', 'Look at the top of the fraction.'),
            fill('f2-p2q', 'Complete the sentence.', 'In the fraction 5/9, the numerator is [[1]].', [['5']], 'The numerator is the top number, which is 5.'),
          ],
        }),
        pg('f2-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('f2-q1', 'In 2/3, the numerator is 2.', true, 'The numerator is the top number, 2.'),
            mcq('f2-q2', 'A bar has 10 equal parts and 7 are shaded. Which fraction is shaded, and what is its numerator?', ['7/10, numerator 7', '7/10, numerator 10', '3/10, numerator 3', '10/7, numerator 10'], 0, '7 shaded parts out of 10 gives 7/10. The numerator is the top number, 7.'),
          ],
          blocks: [key('The numerator is the top number. It counts the equal parts being described.', 'Remember')],
        }),
      ],
    },
    /* ----------------------------- Lesson 3 ----------------------------- */
    {
      id: 'fractions-denominators',
      title: 'Denominators',
      subtitle: 'The bottom number',
      objective: 'Identify the denominator and explain that it tells how many equal parts make one whole.',
      minutes: 6,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [{ term: 'Denominator', meaning: 'The bottom number of a fraction. It tells how many equal parts the whole is split into.' }],
      flashcards: [fc('What is the denominator?', 'The bottom number. It tells how many equal parts make one whole.')],
      pages: [
        pg('f3-p1', 'teach', 'The bottom number names the parts', {
          tutorLine: 'Now for the bottom number. It has a big job: it tells us what kind of part we have.',
          blocks: [
            p('In **3/4**, the bottom number is **4**. It is called the **denominator**.'),
            visual({ widget: 'fractionBar', parts: 4, shaded: 3, label: '3/4 — the whole is split into 4 equal parts' }, 'The denominator is 4. It tells us the whole is split into 4 equal parts.'),
            key('The **denominator** tells how many equal parts make one whole.', 'Denominator = how many parts in the whole'),
            table(['Fraction', 'Denominator', 'What it tells us'], [['1/2', '2', 'The whole is split into 2 equal parts: halves'], ['2/3', '3', 'The whole is split into 3 equal parts: thirds'], ['1/5', '5', 'The whole is split into 5 equal parts: fifths']]),
          ],
        }),
        pg('f3-p2', 'example', 'Bigger denominator, smaller part', {
          blocks: [
            eg('Compare 1/4 and 1/8', ['Imagine the same chocolate bar.', '1/4 splits it into 4 equal parts.', '1/8 splits it into 8 equal parts.', 'Each eighth is smaller than each quarter.'], 'So 1/8 is smaller than 1/4, even though 8 is bigger than 4.'),
            visual({ widget: 'fractionBar', parts: 4, shaded: 1, label: '1/4' }, 'One quarter of the bar.'),
            visual({ widget: 'fractionBar', parts: 8, shaded: 1, label: '1/8' }, 'One eighth of the same bar.'),
            tip('When the numerator is 1, a bigger denominator means a smaller fraction.', 'Spot the pattern'),
          ],
        }),
        pg('f3-p3', 'practice', 'Your turn', {
          questions: [
            mcq('f3-p1q', 'What is the denominator of 5/6?', ['6', '5', '1', '11'], 0, 'The denominator is the bottom number: 6.', 'Look at the bottom of the fraction.'),
            mcq('f3-p2q', 'Which fraction is smaller: 1/4 or 1/8?', ['1/8', '1/4', 'They are equal', 'You cannot compare them'], 0, 'The whole is split into more parts for eighths, so each part is smaller. 1/8 is smaller than 1/4.', 'More parts means smaller pieces.'),
          ],
        }),
        pg('f3-p4', 'quiz', 'Check and recap', {
          questions: [
            fill('f3-q1', 'Complete the sentence.', 'In the fraction 7/10, the denominator is [[1]].', [['10']], 'The denominator is the bottom number: 10.'),
            tf('f3-q2', 'A denominator of 12 means the whole is split into 12 equal parts.', true, 'The denominator tells how many equal parts make the whole.'),
          ],
          blocks: [key('The denominator is the bottom number. It tells how many equal parts make the whole.', 'Remember')],
        }),
      ],
    },
    /* ----------------------------- Lesson 4 ----------------------------- */
    {
      id: 'fractions-reading',
      title: 'Reading fractions',
      subtitle: 'Saying and writing fractions',
      objective: 'Read and write fractions using words such as halves, thirds, quarters and fifths.',
      minutes: 6,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [{ term: 'Unit fraction', meaning: 'A fraction with 1 as its numerator, such as 1/3 or 1/8.' }],
      flashcards: [fc('How do you read 3/4?', 'Three quarters.'), fc('How do you read 2/5?', 'Two fifths.')],
      pages: [
        pg('f4-p1', 'teach', 'Words for fractions', {
          tutorLine: 'Fractions have their own words. Let’s read some together.',
          blocks: [
            p('When we read a fraction, the numerator is read as a normal number. The denominator is read as a part word.'),
            table(['Fraction', 'We say', 'Why'], [['1/2', 'one half', 'The whole has 2 equal parts: halves'], ['1/3', 'one third', 'The whole has 3 equal parts: thirds'], ['1/4', 'one quarter', 'The whole has 4 equal parts: quarters'], ['2/3', 'two thirds', '2 parts, each one is a third'], ['3/4', 'three quarters', '3 parts, each one is a quarter'], ['5/8', 'five eighths', '5 parts out of 8 equal parts']]),
            key('For the denominator, add **-th** or **-s** to the number word: fourth → fourths? No! We say **quarters** for 4. Sixths, sevenths, eighths, ninths, tenths.', 'Look, say, check'),
          ],
        }),
        pg('f4-p2', 'example', 'Reading 3/5', {
          blocks: [
            eg('How do we read 3/5?', ['The top number is 3, so we say “three”.', 'The bottom number is 5, so each part is a fifth.', '3 parts are “three fifths”.'], 'We read 3/5 as “three fifths”.'),
            visual({ widget: 'fractionBar', parts: 5, shaded: 3, label: '3/5 is three fifths' }),
            warn('1/2 is read as “one half”, not “one second”. 1/4 is “one quarter”. 1/3 is “one third”.', 'Special words'),
          ],
        }),
        pg('f4-p3', 'practice', 'Your turn', {
          questions: [
            match('f4-p1q', 'Match each fraction to how we say it.', ['1/2', '1/4', '2/3', '3/5'], ['three fifths', 'one half', 'two thirds', 'one quarter'], [1, 3, 2, 0], '1/2 = one half, 1/4 = one quarter, 2/3 = two thirds, 3/5 = three fifths.'),
            mcq('f4-p2q', 'How do we read 5/8?', ['five eighths', 'five eights', 'eight fifths', 'five eighth'], 0, 'The denominator 8 gives “eighths”, so 5/8 is five eighths.'),
          ],
        }),
        pg('f4-p4', 'quiz', 'Check and recap', {
          questions: [
            fill('f4-q1', 'Complete the words.', '3/5 is read as three [[1]].', [['fifths', 'fifths.']], 'The denominator 5 gives “fifths”.'),
            mcq('f4-q2', 'Which fraction is read as “two thirds”?', ['2/3', '3/2', '2/4', '1/3'], 0, 'Two parts out of three equal parts is 2/3.'),
          ],
          blocks: [key('Read the top number as normal. Read the bottom number as a part word: halves, thirds, quarters, fifths and so on.', 'Remember')],
        }),
      ],
    },
    /* ----------------------------- Lesson 5 ----------------------------- */
    {
      id: 'fractions-number-line',
      title: 'Fractions on a number line',
      subtitle: 'Fractions are numbers too',
      objective: 'Place and read fractions on a number line by counting equal steps between 0 and 1.',
      minutes: 7,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [{ term: 'Number line', meaning: 'A line with numbers placed in order along it.' }],
      flashcards: [fc('How do you find 3/4 on a number line?', 'Split the line from 0 to 1 into 4 equal steps. 3/4 is the third mark.')],
      explainer: explainer('Counting quarters on a number line', 'See how equal steps between 0 and 1 show fractions as numbers.', [
        { caption: 'Start with a number line from 0 to 1.', visual: { widget: 'numberLine', min: 0, max: 1, ticks: 1 } },
        { caption: 'Split it into 4 equal steps. Each step is 1/4.', visual: { widget: 'numberLine', min: 0, max: 1, ticks: 4, marks: [{ value: 0.25, label: '1/4' }] } },
        { caption: 'Count the steps: 1/4, 2/4, 3/4, 4/4. The 4th mark is 1 whole.', visual: { widget: 'numberLine', min: 0, max: 1, ticks: 4, marks: [{ value: 0.25, label: '1/4' }, { value: 0.5, label: '2/4' }, { value: 0.75, label: '3/4' }, { value: 1, label: '4/4 = 1' }] } },
      ]),
      pages: [
        pg('f5-p1', 'teach', 'Equal steps between 0 and 1', {
          tutorLine: 'Fractions are real numbers. A number line helps us see where they live.',
          blocks: [
            p('A number line has 0 at the left and 1 at the right. If we split the distance from 0 to 1 into 4 equal steps, each step is **1/4**.'),
            visual({ widget: 'numberLine', min: 0, max: 1, ticks: 4, marks: [{ value: 0.25, label: '1/4' }, { value: 0.75, label: '3/4' }] }, 'Four equal steps from 0 to 1.'),
            ol(['The denominator tells how many equal steps fill the gap from 0 to 1.', 'The numerator tells which mark to count to.', 'For 3/4, count 3 steps: 1/4, 2/4, 3/4.']),
            key('The mark at the end of the line is 4/4, which is the same as 1 whole.'),
          ],
        }),
        pg('f5-p2', 'example', 'Where is 2/3?', {
          blocks: [
            eg('Place 2/3 on a number line', ['Split 0 to 1 into 3 equal steps.', 'Each step is 1/3.', 'Count 2 steps: the second mark is 2/3.'], '2/3 sits two thirds of the way from 0 to 1.'),
            visual({ widget: 'numberLine', min: 0, max: 1, ticks: 3, marks: [{ value: 0.3333, label: '1/3' }, { value: 0.6667, label: '2/3' }] }),
          ],
        }),
        pg('f5-p3', 'practice', 'Your turn', {
          questions: [
            mcq('f5-p1q', 'A number line from 0 to 1 is split into 5 equal steps. Which fraction is at the third mark?', ['3/5', '1/3', '5/3', '2/5'], 0, 'Five equal steps means each step is 1/5. The third mark is 3/5.', 'The denominator is the number of steps.'),
            num('f5-p2q', 'A number line from 0 to 1 is split into 8 equal steps. How many steps do you count to reach 5/8?', 5, 'The numerator 5 tells you to count 5 steps.', { unit: 'steps' }),
          ],
        }),
        pg('f5-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('f5-q1', 'On a number line, 3/4 is the same mark as the third quarter-step from 0.', true, 'Split 0 to 1 into 4 equal steps; count 3 of them.'),
            mcq('f5-q2', 'Which fraction is at the same position as 2/4 on a number line?', ['1/2', '2/3', '4/2', '1/4'], 0, '2/4 is two quarters, which is half of the whole. You will see why in the next lesson.', 'Think about half of 4 parts.'),
          ],
          blocks: [key('On a number line, the denominator gives the number of equal steps from 0 to 1. The numerator counts the steps.', 'Remember')],
        }),
      ],
    },
    /* ----------------------------- Lesson 6 ----------------------------- */
    {
      id: 'fractions-equivalent',
      title: 'Equivalent fractions',
      subtitle: 'Different numbers, same amount',
      objective: 'Recognise and show, using diagrams and multiplication, families of common equivalent fractions.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [{ term: 'Equivalent fractions', meaning: 'Fractions that have the same value, even though the numbers are different.' }],
      flashcards: [fc('What are equivalent fractions?', 'Fractions that show the same amount, such as 1/2 and 2/4.'), fc('How do you make an equivalent fraction?', 'Multiply the numerator and the denominator by the same number.')],
      explainer: explainer('Half is the same as two quarters', 'Watch one half turn into two quarters and four eighths without changing the amount shaded.', [
        { caption: 'This bar shows one half.', visual: { widget: 'fractionBar', parts: 2, shaded: 1, label: '1/2' } },
        { caption: 'Split each half into 2 equal pieces. Now there are 4 pieces and 2 are shaded. That is 2/4.', visual: { widget: 'fractionBar', parts: 4, shaded: 2, label: '2/4' } },
        { caption: 'Split each piece again. Now 4 out of 8 are shaded. That is 4/8. The shaded amount never changed!', visual: { widget: 'fractionBar', parts: 8, shaded: 4, label: '4/8' } },
        { caption: 'So 1/2 = 2/4 = 4/8. They are equivalent fractions.', visual: { widget: 'fractionBar', parts: 2, shaded: 1, label: '1/2 = 2/4 = 4/8' } },
      ]),
      pages: [
        pg('f6-p1', 'teach', 'Same amount, different numbers', {
          tutorLine: 'Here is a surprising idea: two fractions can look different but mean exactly the same amount.',
          blocks: [
            p('**Equivalent fractions** have the same value. Look at these two bars. Both have exactly half shaded.'),
            visual({ widget: 'fractionBar', parts: 2, shaded: 1, label: '1/2', compare: { parts: 4, shaded: 2, label: '2/4' } }, 'The shaded amounts are the same length.'),
            p('One half is the same as two quarters. We write **1/2 = 2/4**.'),
            key('To make an equivalent fraction, multiply the numerator and the denominator by the **same** number.', 'The rule'),
            eg('Multiply by 2', ['Start with 1/2.', 'Numerator: 1 × 2 = 2.', 'Denominator: 2 × 2 = 4.', 'So 1/2 = 2/4.'], '1/2 = 2/4'),
            eg('Multiply by 3', ['Start with 1/2.', 'Numerator: 1 × 3 = 3.', 'Denominator: 2 × 3 = 6.', 'So 1/2 = 3/6.'], '1/2 = 3/6'),
          ],
        }),
        pg('f6-p2', 'example', 'Building a family of fractions', {
          blocks: [
            eg('Equivalent fractions for 1/3', ['1/3 × 2/2 = 2/6', '1/3 × 3/3 = 3/9', '1/3 × 4/4 = 4/12'], '1/3 = 2/6 = 3/9 = 4/12'),
            visual({ widget: 'fractionBar', parts: 3, shaded: 1, label: '1/3', compare: { parts: 6, shaded: 2, label: '2/6' } }),
            tip('If you multiply only the top or only the bottom, the value changes. Always do the same to both.', 'Careful'),
          ],
        }),
        pg('f6-p3', 'practice', 'Your turn', {
          questions: [
            fill('f6-p1q', 'Complete the equivalent fraction.', '1/2 = [[1]]/4', [['2']], '2 × 2 = 4, so multiply the numerator by 2 as well: 1 × 2 = 2. So 1/2 = 2/4.'),
            mcq('f6-p2q', 'Which fraction is equivalent to 1/3?', ['2/6', '2/3', '1/6', '3/4'], 0, '1/3 × 2/2 = 2/6.'),
            multi('f6-p3q', 'Select ALL the fractions equivalent to 1/2.', ['2/4', '3/6', '2/3', '4/8', '5/8'], [0, 1, 3], 'Multiply the top and bottom of 1/2 by the same number: 2/4, 3/6 and 4/8 all match.'),
          ],
        }),
        pg('f6-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('f6-q1', '3/4 is equivalent to 6/8.', true, '3/4 × 2/2 = 6/8.'),
            fill('f6-q2', 'Complete the equivalent fraction.', '2/5 = 4/[[1]]', [['10']], 'The numerator doubled: 2 × 2 = 4. The denominator must double too: 5 × 2 = 10.'),
          ],
          blocks: [key('Equivalent fractions show the same amount. Multiply the numerator and denominator by the same number to make one.', 'Remember')],
        }),
      ],
    },
    /* ----------------------------- Lesson 7 ----------------------------- */
    {
      id: 'fractions-comparing-ordering',
      title: 'Comparing and ordering fractions',
      subtitle: 'Which fraction is bigger?',
      objective: 'Compare and order unit fractions, and fractions with the same denominator, using diagrams to help.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [{ term: 'Compare', meaning: 'To decide which number is bigger or smaller.' }],
      flashcards: [fc('When the denominators are the same, how do you compare fractions?', 'The fraction with the bigger numerator is bigger.'), fc('Which is bigger: 1/4 or 1/8?', '1/4. The whole is split into fewer parts, so each part is bigger.')],
      pages: [
        pg('f7-p1', 'teach', 'Two useful rules', {
          tutorLine: 'Now we can compare fractions. Two simple rules cover a lot of cases.',
          blocks: [
            key('**Same denominator:** the fraction with the bigger numerator is bigger. 3/4 is bigger than 1/4 because it has more quarters.', 'Rule 1'),
            visual({ widget: 'fractionBar', parts: 4, shaded: 1, label: '1/4', compare: { parts: 4, shaded: 3, label: '3/4' } }, 'Same whole, same-sized parts. 3 shaded parts is more than 1.'),
            key('**Same numerator (or numerator 1):** the fraction with the smaller denominator is bigger. 1/4 is bigger than 1/8 because quarters are bigger pieces than eighths.', 'Rule 2'),
            visual({ widget: 'fractionBar', parts: 4, shaded: 1, label: '1/4', compare: { parts: 8, shaded: 1, label: '1/8' } }, 'One quarter is longer than one eighth.'),
            p('If both numerators and denominators are different, we can compare with a diagram or find an equivalent fraction with a common denominator. You will learn that method in Key Stage 3.'),
          ],
        }),
        pg('f7-p2', 'example', 'Put fractions in order', {
          blocks: [
            eg('Order 1/8, 1/2, 1/4 from smallest to largest', ['All have numerator 1, so compare the denominators.', 'The bigger the denominator, the smaller the piece.', '8 gives the smallest piece, then 4, then 2.'], 'Smallest to largest: 1/8, 1/4, 1/2.'),
            eg('Order 2/5, 4/5, 1/5 from largest to smallest', ['The denominators are all 5, so compare numerators.', 'Largest numerator is 4, then 2, then 1.'], 'Largest to smallest: 4/5, 2/5, 1/5.'),
            visual({ widget: 'numberLine', min: 0, max: 1, ticks: 8, marks: [{ value: 0.125, label: '1/8' }, { value: 0.25, label: '1/4' }, { value: 0.5, label: '1/2' }] }, 'Number lines help you check the order.'),
          ],
        }),
        pg('f7-p3', 'practice', 'Your turn', {
          questions: [
            mcq('f7-p1q', 'Which is bigger: 2/5 or 4/5?', ['4/5', '2/5', 'They are equal', 'You cannot tell'], 0, 'Same denominator (5), so compare numerators: 4 > 2, so 4/5 is bigger.'),
            mcq('f7-p2q', 'Which is bigger: 1/3 or 1/6?', ['1/3', '1/6', 'They are equal', 'You cannot tell'], 0, 'The denominator 3 gives bigger pieces than 6, so 1/3 is bigger than 1/6.', 'Fewer parts means bigger pieces.'),
            order('f7-p3q', 'Put these fractions in order from smallest to largest.', ['1/2', '1/8', '1/4'], [1, 2, 0], 'All have numerator 1. The bigger the denominator, the smaller the fraction: 1/8, 1/4, 1/2.'),
          ],
        }),
        pg('f7-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('f7-q1', '3/7 is larger than 5/7.', false, 'With the same denominator, the bigger numerator is larger. 5/7 > 3/7, so the statement is false.'),
            mcq('f7-q2', 'Which list is in order from smallest to largest?', ['1/10, 1/5, 1/2', '1/2, 1/5, 1/10', '1/5, 1/10, 1/2', '1/2, 1/10, 1/5'], 0, 'All have numerator 1. The bigger the denominator, the smaller the fraction: 1/10 < 1/5 < 1/2.'),
          ],
          blocks: [key('Same denominator: compare numerators. Same numerator: the smaller denominator makes the bigger fraction.', 'Remember')],
        }),
      ],
    },
    /* ----------------------------- Lesson 8 ----------------------------- */
    {
      id: 'fractions-simplifying',
      title: 'Simplifying fractions',
      subtitle: 'Writing fractions in their simplest form',
      objective: 'Simplify fractions by dividing the numerator and denominator by a common factor.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [{ term: 'Simplify', meaning: 'To write a fraction using the smallest possible whole numbers that show the same amount.' }, { term: 'Factor', meaning: 'A whole number that divides another number exactly.' }],
      flashcards: [fc('How do you simplify a fraction?', 'Divide the numerator and denominator by their highest common factor.'), fc('Simplify 6/8.', '3/4. Divide top and bottom by 2.')],
      pages: [
        pg('f8-p1', 'teach', 'Making fractions as simple as possible', {
          tutorLine: 'You already know equivalent fractions. Simplifying is the reverse: making the numbers smaller while keeping the same amount.',
          blocks: [
            p('Look at **6/8**. The numerator and the denominator are both even, so we can divide both by 2.'),
            visual({ widget: 'fractionBar', parts: 8, shaded: 6, label: '6/8', compare: { parts: 4, shaded: 3, label: '3/4' } }, 'The shaded amount is the same.'),
            eg('Simplify 6/8', ['Find a number that divides both 6 and 8. Try 2.', '6 ÷ 2 = 3', '8 ÷ 2 = 4', 'So 6/8 = 3/4.'], '3/4 cannot be simplified further because 3 and 4 share no common factor other than 1.'),
            key('To simplify a fraction, divide the numerator and the denominator by the same number. Use the **highest common factor** to do it in one step.', 'The rule'),
          ],
        }),
        pg('f8-p2', 'example', 'One step or two steps', {
          blocks: [
            eg('Simplify 12/18', ['Factors of 12: 1, 2, 3, 4, 6, 12', 'Factors of 18: 1, 2, 3, 6, 9, 18', 'Highest common factor is 6.', '12 ÷ 6 = 2 and 18 ÷ 6 = 3'], '12/18 = 2/3'),
            eg('Step by step is fine too', ['12/18 ÷ 2 = 6/9', '6/9 ÷ 3 = 2/3', 'Same answer: 2/3'], 'Simplest form: 2/3'),
            tip('When the numerator and denominator have no common factor except 1, the fraction is in its simplest form.', 'Check it'),
            warn('You cannot simplify 3/4 by subtracting. You must divide the numerator and the denominator by the same number.', 'Watch out'),
          ],
        }),
        pg('f8-p3', 'practice', 'Your turn', {
          questions: [
            fill('f8-p1q', 'Simplify 6/10.', '6/10 = [[1]]/5', [['3']], 'Divide 6 and 10 by their highest common factor, 2: 6 ÷ 2 = 3 and 10 ÷ 2 = 5, so 6/10 = 3/5.'),
            mcq('f8-p2q', 'Simplify 9/12.', ['3/4', '3/6', '2/3', '9/12'], 0, 'The highest common factor of 9 and 12 is 3. 9 ÷ 3 = 3 and 12 ÷ 3 = 4, so 9/12 = 3/4.'),
            num('f8-p3q', 'A fraction simplifies to 1/2 and its denominator was 12. What was the numerator before simplifying?', 6, 'Since the denominator was divided by 6 to get 2, the numerator was 1 × 6 = 6. The fraction was 6/12.', { unit: 'numerator' }),
          ],
        }),
        pg('f8-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('f8-q1', '4/8 simplifies to 1/2.', true, 'Divide the numerator and denominator by 4: 4 ÷ 4 = 1 and 8 ÷ 4 = 2, giving 1/2.'),
            mcq('f8-q2', 'Which fraction is in its simplest form?', ['3/5', '4/8', '6/9', '10/12'], 0, '3 and 5 share no common factor other than 1, so 3/5 is in simplest form.'),
          ],
          blocks: [key('Dividing the numerator and denominator by the same number gives an equivalent fraction. Keep going until no common factor is left.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Fractions checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      mcq('fcp-1', 'What is the numerator of 4/9?', ['4', '9', '5', '13'], 0, 'The numerator is the top number: 4.'),
      fill('fcp-2', 'In the fraction 3/7, the denominator is [[1]].', [['7']], 'The denominator is the bottom number: 7.'),
      tf('fcp-3', 'A bar split into 5 unequal pieces shows fifths.', false, 'Fractions need equal parts. Unequal pieces are not fifths.'),
      mcq('fcp-4', 'Which fraction is equivalent to 2/3?', ['4/6', '2/5', '3/4', '4/3'], 0, 'Multiply the numerator and denominator by 2: 2/3 = 4/6.'),
      fill('fcp-5', '1/2 = [[1]]/8', [['4']], 'The denominator was multiplied by 4, so the numerator must also be multiplied by 4: 1 × 4 = 4.'),
      mcq('fcp-6', 'Which is bigger: 5/8 or 3/8?', ['5/8', '3/8', 'They are equal', 'You cannot tell'], 0, 'Same denominator, so compare numerators: 5 > 3, so 5/8 is bigger.'),
      mcq('fcp-7', 'Which is smaller: 1/4 or 1/10?', ['1/10', '1/4', 'They are equal', 'You cannot tell'], 0, 'Ten equal parts makes smaller pieces than four equal parts. 1/10 is smaller.'),
      order('fcp-8', 'Put these fractions in order from smallest to largest.', ['3/4', '1/4', '2/4'], [1, 2, 0], 'All have denominator 4. Order the numerators: 1, 2, 3, so 1/4, 2/4, 3/4.'),
      fill('fcp-9', 'Simplify 8/12. Divide top and bottom by 4: 8/12 = [[1]]/3', [['2']], '8 ÷ 4 = 2 and 12 ÷ 4 = 3, so 8/12 = 2/3.'),
      written('fcp-10', 'Explain, in your own words, why 2/4 and 1/2 are equivalent.', 2, [
        { text: 'They show the same amount or the same shaded part of a whole.', accepted: ['same amount', 'same value', 'equal', 'same shaded', 'half'] },
        { text: 'The numerator and denominator of 1/2 are both multiplied by 2 (or 2/4 is both divided by 2).', accepted: ['multiply', 'times by 2', 'times 2', 'divide', 'divided by 2', 'both by 2'] },
      ], '1/2 and 2/4 are equivalent because they show the same amount of a whole. If you multiply the numerator and denominator of 1/2 by 2, you get 2/4. On a bar model, the shaded halves and the shaded quarters have the same length.', 'Show you know equivalent fractions and how to make them.', { hint: 'Mention the amount shaded and the multiplication rule.' }),
    ],
  },
  booster: [
    mcq('fb-1', 'A bar has 4 equal parts and 1 is shaded. What fraction is shaded?', ['1/4', '4/1', '1/3', '3/4'], 0, '1 part out of 4 equal parts is 1/4.'),
    mcq('fb-2', 'What is the denominator of 2/5?', ['5', '2', '3', '7'], 0, 'The denominator is the bottom number: 5.'),
    fill('fb-3', '1/2 = [[1]]/4', [['2']], 'Multiply the numerator and denominator of 1/2 by 2: 1/2 = 2/4.'),
    mcq('fb-4', 'Which is bigger: 1/4 or 1/8?', ['1/4', '1/8', 'They are equal', 'You cannot tell'], 0, 'Quarters are bigger pieces than eighths, so 1/4 is bigger.'),
  ],
};

/* ------------------------------------------------------------------ */
/* Topic: Place value (England KS2)                                    */
/* ------------------------------------------------------------------ */

const placeValueTopic: Topic = {
  id: 'place-value',
  title: 'Place value',
  strand: 'Number — place value',
  yearHint: 'Year 3–4',
  kind: 'statutory',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Read, write, compare and round four-digit numbers by understanding what each digit is worth.',
  objectives: [
    'Count in steps of 10, 25, 50 and 100.',
    'Recognise the place value of each digit in a four-digit number.',
    'Round numbers to the nearest 10, 100 or 1000.',
  ],
  skills: ['Partitioning numbers', 'Rounding on a number line', 'Comparing numbers'],
  sources: [NC_MATHS],
  lessons: [
    {
      id: 'ks2m-place-value',
      title: 'Place value: reading and rounding four-digit numbers',
      subtitle: 'Every digit has a job',
      objective: 'Recognise the place value of each digit in a four-digit number and round numbers to the nearest 10, 100 or 1000.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Digit', meaning: 'One of the symbols 0, 1, 2, 3, 4, 5, 6, 7, 8 or 9.' },
        { term: 'Place value', meaning: 'The value a digit has because of its position in a number.' },
        { term: 'Round', meaning: 'To find the nearest number with a given place value.' },
      ],
      flashcards: [
        fc('What is the value of the 7 in 4,752?', '700, because the 7 is in the hundreds column.'),
        fc('How do you round 3,482 to the nearest 100?', 'Look at the tens digit (8). It is 5 or more, so round up to 3,500.'),
      ],
      pages: [
        pg('pv-p1', 'teach', 'Each digit has a job', {
          tutorLine: 'Hi, I’m Felix! A four-digit number is like a team of four digits. Each digit has its own job, and that job depends on where it stands.',
          blocks: [
            p('Look at the number **3,482**. It has four digits. The position of each digit tells us what it is worth. This is called **place value**.'),
            table(['Thousands', 'Hundreds', 'Tens', 'Ones'], [['3', '4', '8', '2']]),
            ul(['The **3** is worth 3 thousands, or 3,000.', 'The **4** is worth 4 hundreds, or 400.', 'The **8** is worth 8 tens, or 80.', 'The **2** is worth 2 ones, or 2.']),
            p('We can split the number up: 3,482 = 3,000 + 400 + 80 + 2. This is called **partitioning**.'),
            key('The value of a digit depends on its column. A 5 in the tens column is worth 50, but a 5 in the hundreds column is worth 500.', 'Place value'),
          ],
        }),
        pg('pv-p2', 'example', 'Rounding to the nearest 10, 100 and 1000', {
          blocks: [
            eg('Round 3,482 to the nearest 10', ['Find the tens digit: 8.', 'Look at the digit to its right (the ones digit): 2.', '2 is less than 5, so keep the tens digit and make the ones 0.'], '3,480'),
            eg('Round 3,482 to the nearest 100', ['Find the hundreds digit: 4.', 'Look at the tens digit: 8.', '8 is 5 or more, so round the 4 up to 5 and make the rest 0.'], '3,500'),
            eg('Round 3,482 to the nearest 1000', ['Find the thousands digit: 3.', 'Look at the hundreds digit: 4.', '4 is less than 5, so keep the 3 and make the rest 0.'], '3,000'),
            key('To round, find the digit you are rounding to. Then look at the digit on its right. If it is 5 or more, round up. If it is less than 5, round down.', 'Rounding rule'),
            tip('Counting in steps helps too: 25, 50, 75, 100, 125, 150 … Each step adds 25.'),
          ],
        }),
        pg('pv-p3', 'practice', 'Your turn', {
          tutorLine: 'Try these. For the rounding questions, ask yourself: what is the digit on the right?',
          questions: [
            mcq('ks2m-pv-p1q', 'What is the value of the digit 7 in the number 4,752?', ['700', '70', '7,000', '7'], 0, 'The 7 is in the hundreds column, so it is worth 7 hundreds, or 700.', 'Which column is the 7 in?'),
            fill('ks2m-pv-p2q', 'Count in steps of 25: 25, 50, 75, [[1]], 125', [['100']], 'Each step adds 25. 75 + 25 = 100.'),
            mcq('ks2m-pv-p3q', 'Round 3,482 to the nearest 100.', ['3,500', '3,400', '3,480', '3,000'], 0, 'The tens digit is 8. It is 5 or more, so round the hundreds digit up from 4 to 5: 3,500.'),
            num('ks2m-pv-p4q', 'Round 6,750 to the nearest 1000.', 7000, 'The hundreds digit is 7. It is 5 or more, so round the thousands digit up from 6 to 7: 7,000.', { hint: 'Look at the hundreds digit.' }),
          ],
        }),
        pg('pv-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('ks2m-pv-q1', 'In 5,093, the digit 9 is worth 90.', true, 'The 9 is in the tens column, so it is worth 9 tens, or 90.'),
            mcq('ks2m-pv-q2', 'Which number is 2,000 + 600 + 30 + 5?', ['2,635', '2,653', '2,365', '26,035'], 0, '2 thousands, 6 hundreds, 3 tens and 5 ones make 2,635.'),
            num('ks2m-pv-q3', 'Round 4,960 to the nearest 100.', 5000, 'The tens digit is 6, so the hundreds digit 9 rounds up. This makes a new thousand: 5,000.', { hint: 'Rounding 9 up carries into the thousands column.' }),
          ],
          blocks: [key('Every digit in a number has a value based on its column. Rounding uses the digit to the right of the target column.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Place value checkpoint',
    passMark: 0.7,
    minutes: 8,
    questions: [
      mcq('ks2m-pv-cp1', 'What is the value of the digit 3 in 7,341?', ['300', '30', '3,000', '3'], 0, 'The 3 is in the hundreds column: 300.'),
      fill('ks2m-pv-cp2', 'Count in steps of 50: 50, 100, 150, [[1]], 250', [['200']], 'Each step adds 50. 150 + 50 = 200.'),
      mcq('ks2m-pv-cp3', 'Round 2,847 to the nearest 10.', ['2,850', '2,840', '2,800', '2,900'], 0, 'The ones digit is 7, so round the tens digit up: 2,850.'),
      num('ks2m-pv-cp4', 'Round 1,349 to the nearest 100.', 1300, 'The tens digit is 4, which is less than 5, so keep the 3: 1,300.'),
      order('ks2m-pv-cp5', 'Put these numbers in order from smallest to largest.', ['9,009', '909', '9,090', '9,900'], [1, 0, 2, 3], '909 is a three-digit number, so it is smallest. Then compare the thousands: 9,009 < 9,090 < 9,900.'),
    ],
  },
  booster: [
    mcq('ks2m-pv-b1', 'What is the value of the digit 5 in 1,502?', ['500', '50', '5,000', '5'], 0, 'The 5 is in the hundreds column: 500.'),
    mcq('ks2m-pv-b2', 'Round 4,231 to the nearest 1000.', ['4,000', '4,200', '5,000', '4,300'], 0, 'The hundreds digit is 2, which is less than 5, so keep the 4: 4,000.'),
    fill('ks2m-pv-b3', 'Count in steps of 10: 10, 20, 30, [[1]], 50', [['40']], 'Each step adds 10. 30 + 10 = 40.'),
  ],
};

/* ------------------------------------------------------------------ */
/* Topic: Addition and subtraction (England KS2)                       */
/* ------------------------------------------------------------------ */

const additionSubtractionTopic: Topic = {
  id: 'addition-subtraction',
  title: 'Addition and subtraction',
  strand: 'Number — addition and subtraction',
  yearHint: 'Year 4',
  kind: 'statutory',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Use column methods to add and subtract numbers up to four digits, then choose the right steps to solve two-step problems.',
  objectives: [
    'Add and subtract numbers with up to four digits using formal written methods.',
    'Solve two-step word problems.',
  ],
  skills: ['Column addition', 'Column subtraction with exchanging', 'Problem solving'],
  sources: [NC_MATHS],
  lessons: [
    {
      id: 'ks2m-column-methods',
      title: 'Column addition and subtraction',
      subtitle: 'Line up the columns',
      objective: 'Add and subtract numbers with up to four digits using formal column methods, including exchanging.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Column method', meaning: 'A written method that adds or subtracts digits in matching place-value columns.' },
        { term: 'Exchange', meaning: 'To swap one ten for ten ones, or one hundred for ten tens, to help you subtract.' },
        { term: 'Carry', meaning: 'A ten or hundred that is moved to the next column in addition.' },
      ],
      flashcards: [
        fc('How do you set out a column addition?', 'Write the numbers one above the other so the ones, tens, hundreds and thousands line up.'),
        fc('What do you do when a column adds to 10 or more?', 'Write the ones digit and carry the ten to the next column.'),
      ],
      pages: [
        pg('as1-p1', 'teach', 'Adding and subtracting with columns', {
          tutorLine: 'For big numbers, the column method keeps everything tidy. Line up the digits by place value, then work from right to left.',
          blocks: [
            p('Let us add **3,456 + 2,387**. Write the numbers one above the other so that the ones, tens, hundreds and thousands line up.'),
            table(['Thousands', 'Hundreds', 'Tens', 'Ones'], [['3', '4', '5', '6'], ['+ 2', '3', '8', '7'], ['5', '8', '4', '3']]),
            ol(['**Ones:** 6 + 7 = 13. Write 3, carry 1 ten to the tens column.', '**Tens:** 5 + 8 = 13, plus the carry 1 makes 14. Write 4, carry 1 hundred.', '**Hundreds:** 4 + 3 = 7, plus the carry 1 makes 8. Write 8.', '**Thousands:** 3 + 2 = 5. Write 5.']),
            key('Always start with the ones column and work to the left. When a column totals 10 or more, write the ones digit and carry the rest.', 'Column addition'),
            p('For **subtraction**, set out the numbers in the same way and start at the ones. If the top digit is smaller than the bottom digit, **exchange** from the next column: 1 ten becomes 10 ones, or 1 hundred becomes 10 tens.'),
            key('Subtraction is the opposite of addition. Check your answer by adding it to the number you took away. You should get back to the number you started with.', 'Check it'),
          ],
        }),
        pg('as1-p2', 'example', 'Subtracting with exchanging', {
          blocks: [
            eg('Work out 5,023 − 1,768', ['**Ones:** you cannot take 8 from 3, so exchange 1 ten for 10 ones. 13 − 8 = 5.', '**Tens:** the 2 has become 1. You cannot take 6 from 1, so exchange 1 hundred for 10 tens: 11 − 6 = 5.', '**Hundreds:** the 0 has become 9 after exchanging. 9 − 7 = 2.', '**Thousands:** the 5 has become 4. 4 − 1 = 3.'], '5,023 − 1,768 = 3,255'),
            eg('Check by adding back', ['3,255 + 1,768 = 5,023.', 'The answer matches the number we started with, so the subtraction is correct.'], 'The answer 3,255 is correct.'),
            warn('Line up the digits carefully. A digit written in the wrong column will give the wrong answer.', 'Watch out'),
            tip('If a column needs to exchange and the next column has a 0, exchange from the column after that first. For example, 5,023 − 1,768 exchanges a thousand for ten hundreds, then a hundred for ten tens.'),
          ],
        }),
        pg('as1-p3', 'practice', 'Your turn', {
          tutorLine: 'Set these out in columns. Remember to start with the ones.',
          questions: [
            num('ks2m-as-p1q', 'Work out 2,468 + 1,357.', 3825, '2,468 + 1,357 = 3,825. Check: 8 + 7 = 15, 6 + 5 + 1 = 12, 4 + 3 + 1 = 8, 2 + 1 = 3.', { hint: 'Carry when a column adds to 10 or more.' }),
            num('ks2m-as-p2q', 'Work out 6,002 − 2,458.', 3544, '6,002 − 2,458 = 3,544. Check: 3,544 + 2,458 = 6,002.', { hint: 'Exchange from the thousands column first.' }),
            mcq('ks2m-as-p3q', 'What is 4,200 + 3,900?', ['8,100', '7,100', '8,000', '7,200'], 0, '4,200 + 3,900 = 8,100. The hundreds column adds to 11, so carry 1 thousand.'),
            fill('ks2m-as-p4q', '5,000 − 2,600 = [[1]]', [['2400', '2,400']], '5,000 − 2,600 = 2,400. Check: 2,400 + 2,600 = 5,000.'),
          ],
        }),
        pg('as1-p4', 'quiz', 'Check and recap', {
          questions: [
            mcq('ks2m-as-q1', 'What is 3,275 + 1,648?', ['4,923', '4,813', '4,933', '5,923'], 0, '3,275 + 1,648 = 4,923. 5 + 8 = 13, 7 + 4 + 1 = 12, 2 + 6 + 1 = 9, 3 + 1 = 4.'),
            fill('ks2m-as-q2', '7,000 − 3,450 = [[1]]', [['3550', '3,550']], '7,000 − 3,450 = 3,550. Check: 3,550 + 3,450 = 7,000.'),
            tf('ks2m-as-q3', 'In column addition you should start with the thousands digit.', false, 'Always start with the ones column, because carries move to the left. Starting on the left can give the wrong answer.'),
          ],
          blocks: [key('Column methods work from right to left. Carry in addition, exchange in subtraction, and check subtraction by adding.', 'Remember')],
        }),
      ],
    },
    {
      id: 'ks2m-two-step-problems',
      title: 'Problem solving: two steps',
      subtitle: 'Find the hidden second step',
      objective: 'Solve two-step word problems by choosing the operations and checking the answer.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Two-step problem', meaning: 'A word problem that needs two calculations to solve.' },
        { term: 'Estimate', meaning: 'To find a number close to the answer, to check that your exact answer makes sense.' },
      ],
      flashcards: [
        fc('What is a two-step problem?', 'A problem that needs two calculations, where the answer to the first step is used in the second.'),
        fc('How can you check a word problem answer?', 'Estimate first, then check that the exact answer is close to your estimate and answers the question.'),
      ],
      pages: [
        pg('as2-p1', 'teach', 'Two steps, one answer', {
          tutorLine: 'Some problems cannot be solved in one calculation. Look for the part you must work out first.',
          blocks: [
            p('A **two-step problem** needs two calculations. The answer to the first step is used in the second step.'),
            ol(['Read the problem twice. What is the question asking?', 'Find the hidden step: what must you work out first?', 'Choose the operation for each step.', 'Estimate the answer so you know roughly what to expect.', 'Calculate, then check that your answer makes sense.'],),
            key('Look for words like “altogether”, “more”, “left” and “shared”. They help you choose between adding, subtracting, multiplying and dividing.', 'Clues in the words'),
            tip('If the problem gives you two numbers that need to be put together before something is taken away, you probably need to add first, then subtract.'),
          ],
        }),
        pg('as2-p2', 'example', 'A school stationery order', {
          blocks: [
            eg('A school buys 1,250 pencils in September and 1,375 in January. It gives out 860 pencils. How many are left?', ['Step 1: find the total bought. 1,250 + 1,375 = 2,625.', 'Step 2: subtract the pencils given out. 2,625 − 860 = 1,765.'], '1,765 pencils are left.'),
            eg('A coach has 53 seats. 3 coaches are full. 140 people go on a trip. How many seats are empty?', ['Step 1: find the total seats. 3 × 53 = 159.', 'Step 2: subtract the people. 159 − 140 = 19.'], '19 seats are empty.'),
            tip('Estimate to check: 1,250 + 1,375 is about 1,300 + 1,400 = 2,700, and 2,700 − 900 = 1,800. Our answer 1,765 is close, so it makes sense.'),
          ],
        }),
        pg('as2-p3', 'practice', 'Your turn', {
          tutorLine: 'For each problem, decide what you must work out first.',
          questions: [
            num('ks2m-as-p5q', 'A shop has 3,000 leaflets. It gives 1,250 to one class and 975 to another. How many leaflets are left?', 775, 'Step 1: 1,250 + 975 = 2,225. Step 2: 3,000 − 2,225 = 775.'),
            num('ks2m-as-p6q', 'A coach holds 53 people. 3 coaches are full. 140 people go on the trip. How many seats are empty?', 19, 'Step 1: 3 × 53 = 159 seats. Step 2: 159 − 140 = 19 seats.'),
            mcq('ks2m-as-p7q', 'A crate has 48 apples. Two crates are sold from 150 apples. Which calculation finds how many apples remain?', ['150 − 2 × 48', '150 − 48', '2 × 48', '150 + 2 × 48'], 0, 'First find the apples sold: 2 × 48 = 96. Then subtract from 150: 150 − 96 = 54. So 150 − 2 × 48 is the correct calculation.'),
            num('ks2m-as-p8q', 'A baker makes 250 buns in the morning and 175 in the afternoon. She sells 390 buns. How many buns are left?', 35, 'Step 1: 250 + 175 = 425. Step 2: 425 − 390 = 35.'),
          ],
        }),
        pg('as2-p4', 'quiz', 'Check and recap', {
          questions: [
            num('ks2m-as-q4', 'There are 2,400 tickets on sale. 865 are sold on Monday and 1,190 on Tuesday. How many tickets are left?', 345, 'Step 1: 865 + 1,190 = 2,055. Step 2: 2,400 − 2,055 = 345.'),
            mcq('ks2m-as-q5', 'Lena has 3 packets of 24 stickers. She gives away 19 stickers. How many stickers does she have left?', ['53', '72', '91', '48'], 0, 'Step 1: 3 × 24 = 72. Step 2: 72 − 19 = 53.'),
            fill('ks2m-as-q6', 'First find 865 + 1,190 = [[1]]', [['2055', '2,055']], '865 + 1,190 = 2,055. This is the first step of the ticket problem.'),
          ],
          blocks: [key('Break a two-step problem into two smaller problems. Solve the first step, then use its answer in the second step.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Addition and subtraction checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      mcq('ks2m-as-cp1', 'What is 2,846 + 1,379?', ['4,225', '4,215', '3,225', '4,115'], 0, '2,846 + 1,379 = 4,225. 6 + 9 = 15, 4 + 7 + 1 = 12, 8 + 3 + 1 = 12, 2 + 1 + 1 = 4.'),
      fill('ks2m-as-cp2', '6,003 − 2,487 = [[1]]', [['3516', '3,516']], '6,003 − 2,487 = 3,516. Check: 3,516 + 2,487 = 6,003.'),
      tf('ks2m-as-cp3', 'When subtracting, if the top digit is smaller than the bottom digit, you can exchange from the next column.', true, 'Exchanging 1 ten for 10 ones (or 1 hundred for 10 tens) lets you subtract a bigger digit from a smaller one.'),
      num('ks2m-as-cp4', 'A shop orders 2,500 balloons. 1,180 arrive in the first box and 960 in the second box. How many balloons are still to arrive?', 360, 'Step 1: 1,180 + 960 = 2,140. Step 2: 2,500 − 2,140 = 360.'),
      mcq('ks2m-as-cp5', '4 boxes hold 36 books each. 95 books are packed. What is the best first step to find how many books are left over?', ['Work out 4 × 36', 'Work out 95 ÷ 4', 'Work out 36 + 4', 'Work out 95 − 36'], 0, 'First find the total number of books: 4 × 36 = 144. Then subtract the 95 packed books: 144 − 95 = 49.'),
    ],
  },
  booster: [
    mcq('ks2m-as-b1', 'What is 1,432 + 2,568?', ['4,000', '3,990', '4,100', '3,900'], 0, '1,432 + 2,568 = 4,000.'),
    fill('ks2m-as-b2', '800 − 350 = [[1]]', [['450']], '800 − 350 = 450. Check: 450 + 350 = 800.'),
    num('ks2m-as-b3', 'Mia saves 250 pounds in June and 175 pounds in July. She spends 390 pounds. How much money does she have left?', 35, 'Step 1: 250 + 175 = 425. Step 2: 425 − 390 = 35.'),
  ],
};

/* ------------------------------------------------------------------ */
/* Topic: Multiplication and division (England KS2)                    */
/* ------------------------------------------------------------------ */

const multiplicationDivisionTopic: Topic = {
  id: 'multiplication-division',
  title: 'Multiplication and division',
  strand: 'Number — multiplication and division',
  yearHint: 'Year 4',
  kind: 'statutory',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Become fluent with times tables up to 12 × 12, then use short multiplication and division with larger numbers.',
  objectives: [
    'Recall multiplication and division facts for times tables up to 12 × 12.',
    'Multiply two-digit and three-digit numbers by a one-digit number.',
  ],
  skills: ['Times tables fluency', 'Short multiplication', 'Short division with remainders'],
  sources: [NC_MATHS],
  lessons: [
    {
      id: 'ks2m-times-tables',
      title: 'Times tables and related division facts',
      subtitle: 'Facts that come in families',
      objective: 'Recall multiplication facts up to 12 × 12 and use them to find related division facts.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Product', meaning: 'The answer to a multiplication.' },
        { term: 'Factor', meaning: 'A number that is multiplied by another number.' },
        { term: 'Inverse', meaning: 'The opposite operation. Division is the inverse of multiplication.' },
      ],
      flashcards: [
        fc('What is 7 × 8?', '56. So 56 ÷ 7 = 8 and 56 ÷ 8 = 7.'),
        fc('How do the 5 and 6 times tables help with 6 × 8?', '6 × 8 = 5 × 8 + 8 = 40 + 8 = 48.'),
      ],
      pages: [
        pg('md1-p1', 'teach', 'Facts come in families', {
          tutorLine: 'Times tables are the tools for almost everything in maths. Today we connect each multiplication fact to its division facts.',
          blocks: [
            p('Look at **7 × 8 = 56**. The numbers 7 and 8 are the **factors** and 56 is the **product**.'),
            p('Because multiplication can be done in any order, **8 × 7 = 56** too. And because division is the **inverse** of multiplication, **56 ÷ 7 = 8** and **56 ÷ 8 = 7**.'),
            key('Every multiplication fact gives you two division facts. If you know 6 × 9 = 54, you also know 54 ÷ 6 = 9 and 54 ÷ 9 = 6.', 'Fact families'),
            table(['Trick', 'Example'], [['9 times table: multiply by 10, then subtract one group', '9 × 7 = 70 − 7 = 63'], ['4 times table: double, then double again', '4 × 6 = 12 + 12 = 24'], ['6 times table: 3 times, then double', '6 × 8 = 24 × 2 = 48'], ['12 times table: 10 times plus 2 times', '12 × 7 = 70 + 14 = 84']]),
            tip('Practise a few facts each day. Little and often works best.'),
          ],
        }),
        pg('md1-p2', 'example', 'Use a fact you know', {
          blocks: [
            eg('Find 6 × 8 if you know 5 × 8 = 40', ['6 × 8 is one more group of 8 than 5 × 8.', '40 + 8 = 48.'], '6 × 8 = 48'),
            eg('Find 72 ÷ 9', ['Ask: 9 times what number is 72?', 'You know 9 × 8 = 72.', 'So 72 ÷ 9 = 8.'], '72 ÷ 9 = 8'),
            eg('Find 132 ÷ 11', ['Ask: 11 times what number is 132?', '11 × 12 = 132.', 'So 132 ÷ 11 = 12.'], '132 ÷ 11 = 12'),
            tip('If you cannot remember a division fact, turn it into a missing number question: “9 × ? = 72”.'),
          ],
        }),
        pg('md1-p3', 'practice', 'Your turn', {
          tutorLine: 'Answer these from memory if you can. Use a near fact if you need help.',
          questions: [
            mcq('ks2m-md-p1q', 'What is 7 × 8?', ['56', '54', '63', '48'], 0, '7 × 8 = 56.'),
            fill('ks2m-md-p2q', '9 × [[1]] = 54', [['6']], '9 × 6 = 54, so the missing factor is 6.'),
            num('ks2m-md-p3q', 'What is 72 ÷ 8?', 9, '8 × 9 = 72, so 72 ÷ 8 = 9.'),
            mcq('ks2m-md-p4q', 'You know that 5 × 7 = 35. How can you find 6 × 7?', ['Add 7 to 35', 'Add 6 to 35', 'Subtract 7 from 35', 'Multiply 35 by 2'], 0, '6 × 7 is one more group of 7 than 5 × 7, so add 7: 35 + 7 = 42.'),
          ],
        }),
        pg('md1-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('ks2m-md-q1', '8 × 7 = 56.', true, '8 × 7 = 56. This is a times table fact to learn by heart.'),
            mcq('ks2m-md-q2', 'What is 96 ÷ 12?', ['8', '6', '9', '12'], 0, '12 × 8 = 96, so 96 ÷ 12 = 8.'),
            fill('ks2m-md-q3', '4 × [[1]] = 36', [['9']], '4 × 9 = 36.'),
          ],
          blocks: [key('Knowing one multiplication fact gives you a fact family. Use near facts to work out ones you forget.', 'Remember')],
        }),
      ],
    },
    {
      id: 'ks2m-short-multiplication',
      title: 'Short multiplication and division',
      subtitle: 'One digit at a time',
      objective: 'Multiply two-digit and three-digit numbers by a one-digit number, and divide two-digit numbers using short division.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Short multiplication', meaning: 'A column method that multiplies by a one-digit number and carries tens.' },
        { term: 'Short division', meaning: 'A written method that divides by a one-digit number, working from left to right.' },
        { term: 'Remainder', meaning: 'The amount left over when a number does not divide exactly.' },
      ],
      flashcards: [
        fc('What is 236 × 4?', '944. 4 × 6 = 24, carry 2; 4 × 3 = 12 plus 2 = 14, carry 1; 4 × 2 = 8 plus 1 = 9.'),
        fc('What is 53 ÷ 4?', '13 remainder 1, because 13 × 4 = 52 and 1 is left over.'),
      ],
      pages: [
        pg('md2-p1', 'teach', 'Short multiplication and short division', {
          tutorLine: 'Now we multiply and divide bigger numbers by a single digit. The trick is to work one digit at a time.',
          blocks: [
            p('To work out **236 × 4**, multiply each digit by 4, starting from the ones. Carry any tens into the next column.'),
            ol(['**Ones:** 6 × 4 = 24. Write 4, carry 2 tens.', '**Tens:** 3 × 4 = 12, plus the carry 2 makes 14. Write 4, carry 1 hundred.', '**Hundreds:** 2 × 4 = 8, plus the carry 1 makes 9. Write 9.'],),
            key('236 × 4 = 944', 'Short multiplication'),
            p('For **short division**, work from left to right. To work out **96 ÷ 3**: 9 ÷ 3 = 3, then 6 ÷ 3 = 2, so 96 ÷ 3 = 32.'),
            eg('Short division with a remainder: 53 ÷ 4', ['5 ÷ 4 = 1 remainder 1. Write 1, and carry the remainder 1 to the next digit, making 13.', '13 ÷ 4 = 3 remainder 1. Write 3, with remainder 1.'], '53 ÷ 4 = 13 remainder 1. Check: 13 × 4 + 1 = 53.'),
            key('In short division, carry any remainder to the next digit. A final remainder is written as “remainder” after the answer.', 'Short division'),
          ],
        }),
        pg('md2-p2', 'example', 'Carrying and checking', {
          blocks: [
            eg('Work out 174 × 6', ['4 × 6 = 24. Write 4, carry 2.', '7 × 6 = 42, plus 2 = 44. Write 4, carry 4.', '1 × 6 = 6, plus 4 = 10. Write 10.'], '174 × 6 = 1,044'),
            eg('Work out 78 ÷ 6', ['7 ÷ 6 = 1 remainder 1. Carry the 1 to make 18.', '18 ÷ 6 = 3.'], '78 ÷ 6 = 13. Check: 13 × 6 = 78.'),
            eg('A school orders 4 boxes of 125 pencils. How many pencils is that?', ['125 × 4: 5 × 4 = 20 (write 0, carry 2).', '2 × 4 = 8, plus 2 = 10 (write 0, carry 1).', '1 × 4 = 4, plus 1 = 5.'], '125 × 4 = 500 pencils.'),
            tip('Estimate to check: 174 is about 200, and 200 × 6 = 1,200. Our answer 1,044 is close, so it makes sense.'),
          ],
        }),
        pg('md2-p3', 'practice', 'Your turn', {
          tutorLine: 'Line up the digits and carry carefully.',
          questions: [
            num('ks2m-md-p5q', 'Work out 148 × 3.', 444, '148 × 3 = 444. 8 × 3 = 24 (write 4, carry 2); 4 × 3 = 12 + 2 = 14 (write 4, carry 1); 1 × 3 = 3 + 1 = 4.'),
            mcq('ks2m-md-p6q', 'What is 327 × 4?', ['1,308', '1,208', '1,288', '1,228'], 0, '327 × 4: 7 × 4 = 28 (write 8, carry 2); 2 × 4 = 8 + 2 = 10 (write 0, carry 1); 3 × 4 = 12 + 1 = 13. The answer is 1,308.'),
            fill('ks2m-md-p7q', '84 ÷ 6 = [[1]]', [['14']], '8 ÷ 6 = 1 remainder 2; carry 2 to make 24; 24 ÷ 6 = 4. So 84 ÷ 6 = 14.'),
            num('ks2m-md-p8q', 'A school orders 4 boxes of 125 pencils. How many pencils is that?', 500, '125 × 4 = 500.'),
          ],
        }),
        pg('md2-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('ks2m-md-q4', '216 × 5 = 1,080.', true, '6 × 5 = 30 (write 0, carry 3); 1 × 5 + 3 = 8; 2 × 5 = 10. So 216 × 5 = 1,080.'),
            mcq('ks2m-md-q5', 'What is 76 ÷ 4?', ['19', '17', '24', '18'], 0, '7 ÷ 4 = 1 remainder 3; carry 3 to make 36; 36 ÷ 4 = 9. So 76 ÷ 4 = 19.'),
            num('ks2m-md-q6', 'A baker packs 5 trays of 160 rolls. How many rolls does she pack?', 800, '160 × 5 = 800.'),
          ],
          blocks: [key('Short multiplication and short division work one digit at a time. Carry carefully, and check with an estimate.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Multiplication and division checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      mcq('ks2m-md-cp1', 'What is 9 × 8?', ['72', '63', '81', '64'], 0, '9 × 8 = 72.'),
      fill('ks2m-md-cp2', '63 ÷ 7 = [[1]]', [['9']], '7 × 9 = 63, so 63 ÷ 7 = 9.'),
      tf('ks2m-md-cp3', '6 × 7 has the same answer as 7 × 6.', true, 'Multiplication can be done in any order, so both equal 42.'),
      num('ks2m-md-cp4', 'What is 132 ÷ 11?', 12, '11 × 12 = 132, so 132 ÷ 11 = 12.'),
      mcq('ks2m-md-cp5', 'You know 4 × 10 = 40. How does this help you find 4 × 9?', ['Subtract one group of 4 from 40', 'Add 4 to 40', 'Divide 40 by 4', 'Multiply 40 by 4'], 0, '4 × 9 is one group of 4 fewer than 4 × 10, so 40 − 4 = 36.'),
      num('ks2m-md-cp6', 'Work out 328 × 3.', 984, '328 × 3 = 984. 8 × 3 = 24 (write 4, carry 2); 2 × 3 = 6 + 2 = 8; 3 × 3 = 9.'),
      fill('ks2m-md-cp7', '96 ÷ 4 = [[1]]', [['24']], '9 ÷ 4 = 2 remainder 1; carry 1 to make 16; 16 ÷ 4 = 4. So 96 ÷ 4 = 24.'),
      mcq('ks2m-md-cp8', 'Which is the correct answer to 58 ÷ 5?', ['11 remainder 3', '11 remainder 1', '12 remainder 2', '10 remainder 8'], 0, '5 × 11 = 55, and 58 − 55 = 3, so 58 ÷ 5 = 11 remainder 3.'),
      num('ks2m-md-cp9', '5 identical jars hold 1,085 marbles altogether. How many marbles are in one jar?', 217, '1,085 ÷ 5 = 217. Check: 217 × 5 = 1,085.'),
    ],
  },
  booster: [
    mcq('ks2m-md-b1', 'What is 6 × 9?', ['54', '45', '56', '63'], 0, '6 × 9 = 54.'),
    fill('ks2m-md-b2', '45 ÷ 5 = [[1]]', [['9']], '5 × 9 = 45, so 45 ÷ 5 = 9.'),
    mcq('ks2m-md-b3', 'What is 11 × 12?', ['132', '121', '123', '144'], 0, '11 × 12 = 132.'),
    mcq('ks2m-md-b4', 'What is 4 × 180?', ['720', '620', '702', '820'], 0, '18 × 4 = 72, so 180 × 4 = 720.'),
    fill('ks2m-md-b5', '3 × [[1]] = 246', [['82']], '246 ÷ 3 = 82, so 3 × 82 = 246.'),
  ],
};

/* ------------------------------------------------------------------ */
/* Topic: Decimals (England KS2)                                       */
/* ------------------------------------------------------------------ */

const decimalsTopic: Topic = {
  id: 'decimals',
  title: 'Decimals',
  strand: 'Number — decimals',
  yearHint: 'Year 4–5',
  kind: 'statutory',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Connect tenths and hundredths with decimal numbers, and round decimals to the nearest whole number.',
  objectives: [
    'Recognise and write decimal equivalents of tenths and hundredths.',
    'Round decimals to the nearest whole number.',
  ],
  skills: ['Linking fractions and decimals', 'Rounding on a number line'],
  sources: [NC_MATHS],
  lessons: [
    {
      id: 'ks2m-decimals',
      title: 'Tenths and hundredths as decimals',
      subtitle: 'Another way to write fractions',
      objective: 'Write tenths and hundredths as decimals and round decimals to the nearest whole number.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Decimal', meaning: 'A number that uses a decimal point to show tenths and hundredths, such as 0.3 or 0.25.' },
        { term: 'Tenths', meaning: 'Equal parts made when a whole is split into 10 equal parts. 1/10 = 0.1.' },
        { term: 'Hundredths', meaning: 'Equal parts made when a whole is split into 100 equal parts. 1/100 = 0.01.' },
      ],
      flashcards: [
        fc('What is 3/10 as a decimal?', '0.3'),
        fc('What is 0.75 as a fraction?', '3/4, or 75/100.'),
      ],
      pages: [
        pg('dc-p1', 'teach', 'Tenths and hundredths as decimals', {
          tutorLine: 'A decimal is just another way to write a fraction whose denominator is 10 or 100. The decimal point separates whole numbers from parts of a whole.',
          blocks: [
            p('Split one whole into 10 equal parts. Each part is one tenth, written **1/10**. As a decimal we write **0.1**.'),
            visual({ widget: 'fractionBar', parts: 10, shaded: 3, label: '3/10 = 0.3' }, 'Three tenths is the same as 0.3.'),
            p('Now split one whole into 100 equal parts. Each part is one hundredth, written **1/100** or **0.01**. Twenty-seven hundredths is **27/100**, or **0.27**.'),
            table(['Ones', '.', 'Tenths', 'Hundredths'], [['3', '.', '4', '7']]),
            p('In **3.47**, the 3 is worth 3 ones, the 4 is worth 4 tenths (0.4) and the 7 is worth 7 hundredths (0.07).'),
            key('The first digit after the decimal point counts **tenths**. The second digit counts **hundredths**.', 'Place value after the point'),
            ul(['**1/2 = 0.5** because half of 10 tenths is 5 tenths.', '**1/4 = 0.25** because 1/4 = 25/100.', '**3/4 = 0.75** because 3/4 = 75/100.']),
          ],
        }),
        pg('dc-p2', 'example', 'Rounding decimals to the nearest whole number', {
          blocks: [
            eg('Round 4.6 to the nearest whole number', ['Look at the tenths digit: 6.', '6 is 5 or more, so round up.', 'The whole number goes from 4 to 5.'], '4.6 rounds to 5.'),
            eg('Round 7.2 to the nearest whole number', ['Look at the tenths digit: 2.', '2 is less than 5, so round down (keep the whole number).'], '7.2 rounds to 7.'),
            visual({ widget: 'numberLine', min: 4, max: 5, ticks: 10, marks: [{ value: 4.6, label: '4.6' }, { value: 4.5, label: '4.5' }] }, '4.6 is past 4.5, so it is closer to 5 than to 4.'),
            key('To round a decimal to the nearest whole number, look at the tenths digit. If it is 5 or more, round up. If it is less than 5, round down.', 'Rounding rule'),
            warn('0.5 is exactly halfway between 0 and 1. We round it up to 1.', 'Halfway'),
          ],
        }),
        pg('dc-p3', 'practice', 'Your turn', {
          tutorLine: 'Remember: tenths are the first digit after the point, hundredths are the second.',
          questions: [
            mcq('ks2m-dc-p1q', 'Which decimal is the same as 7/100?', ['0.07', '0.7', '7.0', '0.007'], 0, '7 hundredths means 0 ones, 0 tenths and 7 hundredths: 0.07.', 'Hundredths are the second digit after the point.'),
            fill('ks2m-dc-p2q', '0.6 = [[1]]/10', [['6']], '0.6 means 6 tenths, so 0.6 = 6/10.'),
            num('ks2m-dc-p3q', 'Round 5.8 to the nearest whole number.', 6, 'The tenths digit is 8, which is 5 or more, so round 5 up to 6.'),
            mcq('ks2m-dc-p4q', 'Which decimal is the same as 3/4?', ['0.75', '0.34', '0.43', '0.5'], 0, '3/4 = 75/100 = 0.75.'),
          ],
        }),
        pg('dc-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('ks2m-dc-q1', '0.3 is the same as 3/10.', true, '0.3 means 3 tenths, which is 3/10.'),
            mcq('ks2m-dc-q2', 'What is 9.4 rounded to the nearest whole number?', ['9', '10', '9.4', '8'], 0, 'The tenths digit is 4, which is less than 5, so keep the whole number 9.'),
            fill('ks2m-dc-q3', '0.25 = [[1]]/4', [['1']], '0.25 is one quarter, so 0.25 = 1/4.'),
          ],
          blocks: [key('Decimals show tenths and hundredths. Round to the nearest whole number by checking the tenths digit.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Decimals checkpoint',
    passMark: 0.7,
    minutes: 8,
    questions: [
      mcq('ks2m-dc-cp1', 'Which decimal shows 4 tenths?', ['0.4', '0.04', '4.0', '0.14'], 0, '4 tenths is 4/10 = 0.4.'),
      fill('ks2m-dc-cp2', '0.09 = 9/[[1]]', [['100']], '0.09 means 9 hundredths, so 0.09 = 9/100.'),
      tf('ks2m-dc-cp3', '0.8 rounded to the nearest whole number is 1.', true, 'The tenths digit is 8, which is 5 or more, so 0.8 rounds up to 1.'),
      num('ks2m-dc-cp4', 'Round 12.6 to the nearest whole number.', 13, 'The tenths digit is 6, which is 5 or more, so round 12 up to 13.'),
      mcq('ks2m-dc-cp5', 'Which list shows 0.3, 0.03 and 0.33 in order from smallest to largest?', ['0.03, 0.3, 0.33', '0.3, 0.03, 0.33', '0.33, 0.3, 0.03', '0.03, 0.33, 0.3'], 0, '0.03 is 3 hundredths, 0.3 is 30 hundredths and 0.33 is 33 hundredths. So the order is 0.03, 0.3, 0.33.'),
    ],
  },
  booster: [
    mcq('ks2m-dc-b1', 'What is 5/10 as a decimal?', ['0.5', '0.05', '5.0', '1.5'], 0, '5 tenths is 0.5.'),
    fill('ks2m-dc-b2', '0.75 = [[1]]/100', [['75']], '0.75 means 75 hundredths, so 0.75 = 75/100.'),
    mcq('ks2m-dc-b3', 'What is 6.2 rounded to the nearest whole number?', ['6', '7', '62', '5'], 0, 'The tenths digit is 2, which is less than 5, so keep the whole number 6.'),
  ],
};

/* ------------------------------------------------------------------ */
/* Topic: Geometry — properties of shapes (England KS2)                */
/* ------------------------------------------------------------------ */

const geometryTopic: Topic = {
  id: 'geometry',
  title: 'Geometry: properties of shapes',
  strand: 'Geometry — properties of shapes',
  yearHint: 'Year 4–5',
  kind: 'statutory',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Recognise acute, right and obtuse angles, then compare and classify triangles and quadrilaterals.',
  objectives: [
    'Identify acute and obtuse angles.',
    'Compare and classify geometric shapes, including triangles and quadrilaterals.',
  ],
  skills: ['Naming angles', 'Classifying shapes by their properties', 'Reasoning about shapes'],
  sources: [NC_MATHS],
  lessons: [
    {
      id: 'ks2m-angles',
      title: 'Angles: acute, right and obtuse',
      subtitle: 'How much turn?',
      objective: 'Identify and compare acute, right and obtuse angles, and use the fact that angles on a straight line add up to 180°.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Angle', meaning: 'The amount of turn between two lines that meet at a point.' },
        { term: 'Acute angle', meaning: 'An angle smaller than a right angle (less than 90°).' },
        { term: 'Obtuse angle', meaning: 'An angle bigger than a right angle but smaller than a straight angle (between 90° and 180°).' },
      ],
      flashcards: [
        fc('What is an acute angle?', 'An angle smaller than 90°. It is smaller than a right angle.'),
        fc('What is an obtuse angle?', 'An angle bigger than 90° but smaller than 180°.'),
      ],
      pages: [
        pg('geo1-p1', 'teach', 'Naming angles', {
          tutorLine: 'Angles are all about turn. The size of an angle tells us how much one line has turned away from the other.',
          blocks: [
            p('An **angle** is the amount of turn between two lines that meet at a point. We measure angles in degrees, written with the symbol °.'),
            p('A **right angle** is a quarter turn. It is exactly **90°** and is often marked with a small square corner.'),
            visual({ widget: 'angle', degrees: 90, label: 'Right angle' }, 'A right angle is a quarter turn: 90°.'),
            visual({ widget: 'angle', degrees: 40, label: 'Acute angle' }, 'An acute angle is smaller than a right angle.'),
            visual({ widget: 'angle', degrees: 135, label: 'Obtuse angle' }, 'An obtuse angle is bigger than a right angle but smaller than a straight line.'),
            table(['Type of angle', 'Size'], [['Acute', 'Less than 90°'], ['Right', 'Exactly 90°'], ['Obtuse', 'More than 90° and less than 180°'], ['Straight', 'Exactly 180°']]),
            key('Acute is smaller than a right angle. Obtuse is bigger than a right angle but smaller than a straight line.', 'Three types to know'),
            tip('Angles on a straight line add up to 180°. Angles around a point add up to 360°.'),
          ],
        }),
        pg('geo1-p2', 'example', 'Naming and finding angles', {
          blocks: [
            eg('Name each angle', ['35° is less than 90°, so it is acute.', '90° is exactly a right angle.', '140° is more than 90° and less than 180°, so it is obtuse.', '180° is a straight angle.'], '35° acute, 90° right, 140° obtuse, 180° straight.'),
            eg('Two angles on a straight line are 110° and x°. Find x.', ['Angles on a straight line add up to 180°.', '110 + x = 180.', 'x = 180 − 110 = 70.'], 'x = 70°'),
            tip('A quick check: an obtuse angle looks wider than the corner of a book. An acute angle looks narrower.', 'Look and compare'),
          ],
        }),
        pg('geo1-p3', 'practice', 'Your turn', {
          tutorLine: 'Compare each angle with a right angle: is it smaller, equal or bigger?',
          questions: [
            mcq('ks2m-geo-p1q', 'Which of these angles is acute?', ['35°', '90°', '120°', '180°'], 0, '35° is less than 90°, so it is acute.'),
            mcq('ks2m-geo-p2q', 'An angle of 120° is…', ['Acute', 'Right', 'Obtuse', 'Straight'], 2, '120° is more than 90° and less than 180°, so it is obtuse.'),
            num('ks2m-geo-p3q', 'Two angles on a straight line are 110° and x°. What is x?', 70, 'Angles on a straight line add up to 180°. 180 − 110 = 70.', { unit: '°' }),
            order('ks2m-geo-p4q', 'Put these angle types in order from smallest to largest.', ['Obtuse angle', 'Acute angle', 'Right angle', 'Straight angle'], [1, 2, 0, 3], 'Smallest is acute (under 90°), then right (90°), then obtuse (between 90° and 180°), then straight (180°).'),
          ],
        }),
        pg('geo1-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('ks2m-geo-q1', 'An angle of 89° is obtuse.', false, '89° is less than 90°, so it is acute.'),
            mcq('ks2m-geo-q2', 'How many degrees are in a right angle?', ['90°', '45°', '180°', '360°'], 0, 'A right angle is a quarter turn, which is 90°.'),
            fill('ks2m-geo-q3', 'An angle bigger than 90° but smaller than 180° is called [[1]].', [['obtuse', 'an obtuse angle', 'obtuse angle']], 'An angle between 90° and 180° is an obtuse angle.'),
          ],
          blocks: [key('Acute is less than 90°. Right is exactly 90°. Obtuse is between 90° and 180°. Angles on a straight line add to 180°.', 'Remember')],
        }),
      ],
    },
    {
      id: 'ks2m-shapes',
      title: 'Classifying triangles and quadrilaterals',
      subtitle: 'Sort shapes by their properties',
      objective: 'Compare and classify triangles and quadrilaterals using their sides, angles and symmetry.',
      minutes: 9,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Quadrilateral', meaning: 'A 2D shape with four straight sides and four angles.' },
        { term: 'Parallel', meaning: 'Lines that always stay the same distance apart and never meet.' },
        { term: 'Line of symmetry', meaning: 'A line that splits a shape into two matching halves.' },
      ],
      flashcards: [
        fc('Name the four types of triangle.', 'Equilateral, isosceles, scalene and right-angled.'),
        fc('What is special about a rhombus?', 'It has four equal sides, with opposite sides parallel and opposite angles equal.'),
      ],
      pages: [
        pg('geo2-p1', 'teach', 'Triangles and quadrilaterals', {
          tutorLine: 'Every triangle has three sides and every quadrilateral has four. We name them by what is special about their sides and angles.',
          blocks: [
            p('We classify **triangles** by their sides and angles.'),
            table(['Triangle', 'What is special?'], [['Equilateral', '3 equal sides and 3 equal angles (60° each)'], ['Isosceles', '2 equal sides and 2 equal angles'], ['Scalene', 'All 3 sides are different lengths'], ['Right-angled', 'One angle is a right angle (90°)']]),
            p('A **quadrilateral** is any 2D shape with four straight sides. Here are the ones you need to know.'),
            table(['Quadrilateral', 'What is special?'], [['Square', '4 equal sides, 4 right angles'], ['Rectangle', 'Opposite sides equal, 4 right angles'], ['Parallelogram', 'Two pairs of parallel sides, opposite sides equal'], ['Rhombus', '4 equal sides, opposite sides parallel'], ['Trapezium', 'One pair of parallel sides']]),
            key('Classify a shape by checking its sides first, then its angles. A shape can belong to more than one group: a square is also a rectangle, a parallelogram and a rhombus.', 'How to classify'),
            tip('Lines of symmetry: a square has 4, a rectangle has 2, an equilateral triangle has 3, an isosceles triangle has 1, and a rhombus has 2.'),
          ],
        }),
        pg('geo2-p2', 'example', 'Reasoning about shapes', {
          blocks: [
            eg('A triangle has sides of 5 cm, 5 cm and 7 cm. What type of triangle is it?', ['Two sides are equal (5 cm and 5 cm).', 'A triangle with two equal sides is isosceles.'], 'Isosceles triangle.'),
            eg('A shape has 4 right angles and 4 equal sides. What is it?', ['Four sides makes it a quadrilateral.', 'Four right angles makes it a rectangle.', 'All sides equal makes the rectangle a square.'], 'A square.'),
            eg('A shape has 4 equal sides but no right angles. What is it?', ['A shape with 4 equal sides is a rhombus or a square.', 'It has no right angles, so it is not a square.'], 'A rhombus.'),
            eg('A triangle has three angles of 60°. What type is it?', ['All three angles are equal, so all three sides are equal too.'], 'Equilateral triangle.'),
          ],
        }),
        pg('geo2-p3', 'practice', 'Your turn', {
          tutorLine: 'Ask yourself: how many equal sides? Any parallel sides? Any right angles?',
          questions: [
            mcq('ks2m-geo-p5q', 'A triangle with three equal sides is called…', ['Equilateral', 'Isosceles', 'Scalene', 'Right-angled'], 0, '“Equi” means equal and “lateral” means side, so an equilateral triangle has three equal sides.'),
            multi('ks2m-geo-p6q', 'Select ALL the quadrilaterals.', ['Square', 'Rhombus', 'Trapezium', 'Equilateral triangle', 'Pentagon'], [0, 1, 2], 'A quadrilateral has four sides. A square, rhombus and trapezium each have four sides. A triangle has three and a pentagon has five.'),
            mcq('ks2m-geo-p7q', 'Which shape has four right angles but is NOT a square?', ['Rectangle', 'Rhombus', 'Parallelogram', 'Trapezium'], 0, 'A rectangle has four right angles and opposite sides equal, but not necessarily four equal sides. A rhombus and a parallelogram do not have right angles in general.'),
            num('ks2m-geo-p8q', 'How many lines of symmetry does a square have?', 4, 'A square has 4 lines of symmetry: one through the middle of each pair of opposite sides, and two through opposite corners.', { unit: 'lines' }),
          ],
        }),
        pg('geo2-p4', 'quiz', 'Check and recap', {
          questions: [
            tf('ks2m-geo-q4', 'A rhombus has four equal sides.', true, 'A rhombus has four equal sides, with opposite sides parallel.'),
            mcq('ks2m-geo-q5', 'How many sides does a quadrilateral have?', ['4', '3', '5', '6'], 0, '“Quad” means four, so a quadrilateral has four sides.'),
            fill('ks2m-geo-q6', 'A 2D shape with 5 straight sides is called a [[1]].', [['pentagon']], '“Penta” means five, so a five-sided shape is a pentagon.'),
          ],
          blocks: [key('Triangles: equilateral, isosceles, scalene, right-angled. Quadrilaterals: square, rectangle, parallelogram, rhombus, trapezium.', 'Remember')],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Geometry checkpoint',
    passMark: 0.7,
    minutes: 10,
    questions: [
      mcq('ks2m-geo-cp1', 'A triangle with two equal sides is called…', ['Isosceles', 'Equilateral', 'Scalene', 'Obtuse'], 0, 'A triangle with two equal sides (and two equal angles) is isosceles.'),
      mcq('ks2m-geo-cp2', 'Which shape has exactly one pair of parallel sides?', ['Square', 'Rhombus', 'Trapezium', 'Kite'], 2, 'A trapezium has one pair of parallel sides. A square and a rhombus have two pairs, and a kite has none.'),
      tf('ks2m-geo-cp3', 'An equilateral triangle has three equal angles.', true, 'Each angle of an equilateral triangle is 60°.'),
      num('ks2m-geo-cp4', 'How many right angles does a rectangle have?', 4, 'A rectangle has four right angles, one at each corner.', { unit: 'right angles' }),
      mcq('ks2m-geo-cp5', 'Which triangle has all sides of different lengths?', ['Scalene', 'Isosceles', 'Equilateral', 'Right-angled'], 0, 'A scalene triangle has three sides of different lengths.'),
      mcq('ks2m-geo-cp6', 'Which of these angles is obtuse?', ['100°', '80°', '90°', '45°'], 0, '100° is more than 90° and less than 180°, so it is obtuse.'),
      num('ks2m-geo-cp7', 'Two angles on a straight line are 65° and x°. What is x?', 115, 'Angles on a straight line add up to 180°. 180 − 65 = 115.', { unit: '°' }),
      tf('ks2m-geo-cp8', 'An acute angle is smaller than a right angle.', true, 'An acute angle is less than 90°, and a right angle is 90°.'),
      fill('ks2m-geo-cp9', 'A straight angle is [[1]]°.', [['180']], 'A straight angle is a half turn: 180°.'),
    ],
  },
  booster: [
    mcq('ks2m-geo-b1', 'A shape with 4 equal sides and 4 right angles is a…', ['Square', 'Rectangle', 'Rhombus', 'Trapezium'], 0, 'Four equal sides and four right angles make a square.'),
    tf('ks2m-geo-b2', 'A parallelogram has two pairs of parallel sides.', true, 'Both pairs of opposite sides are parallel.'),
    mcq('ks2m-geo-b3', 'How many sides does a pentagon have?', ['5', '4', '6', '8'], 0, '“Penta” means five.'),
    mcq('ks2m-geo-b4', 'Which angle is acute?', ['60°', '90°', '100°', '180°'], 0, '60° is less than 90°, so it is acute.'),
  ],
};

/* ------------------------------------------------------------------ */
/* Topic: Statistics (England KS2)                                     */
/* ------------------------------------------------------------------ */

const statisticsTopic: Topic = {
  id: 'statistics',
  title: 'Statistics',
  strand: 'Statistics',
  yearHint: 'Year 4–5',
  kind: 'statutory',
  status: 'published',
  lastReviewed: REVIEW_DATE,
  description: 'Read, interpret and present discrete data in tables and bar charts, and answer one-step and two-step questions about it.',
  objectives: [
    'Interpret and present discrete data using bar charts and time graphs.',
    'Solve one-step and two-step questions about data.',
  ],
  skills: ['Reading scales', 'Interpreting charts and tables', 'Asking and answering questions about data'],
  sources: [NC_MATHS],
  lessons: [
    {
      id: 'ks2m-charts',
      title: 'Reading bar charts and tables',
      subtitle: 'What does the data tell us?',
      objective: 'Read and interpret data in tables and bar charts, and solve one-step and two-step questions about the data.',
      minutes: 8,
      status: 'published',
      lastReviewed: REVIEW_DATE,
      vocab: [
        { term: 'Data', meaning: 'Facts or numbers collected about something, such as how many children chose each fruit.' },
        { term: 'Bar chart', meaning: 'A chart that uses bars to show how many are in each group.' },
        { term: 'Scale', meaning: 'The numbers used on an axis. The scale tells you what each step or square is worth.' },
      ],
      flashcards: [
        fc('What does the scale on a bar chart tell you?', 'How many each step or square on the axis is worth.'),
        fc('How do you find how many more chose apples than grapes?', 'Subtract the number for grapes from the number for apples.'),
      ],
      pages: [
        pg('st-p1', 'teach', 'Reading a chart carefully', {
          tutorLine: 'Charts and tables tell a story about data. First we read the labels. Then we read the numbers.',
          blocks: [
            p('A **bar chart** shows data using bars. Each bar stands for a group, such as a type of fruit. The height of the bar tells you how many.'),
            ul(['Read the **title** to find out what the data is about.', 'Read the **labels** along the bottom (the groups) and up the side (the numbers).', 'Check the **scale**: does each step on the side go up in 2s, 5s or 10s?', 'Read each bar by following its top across to the number on the side.']),
            p('Here is a table of data from Class 4. It shows the favourite fruit of 30 children.'),
            table(['Fruit', 'Number of children'], [['Apples', '12'], ['Bananas', '9'], ['Grapes', '6'], ['Pears', '3']]),
            key('Always check the scale before you read a bar. If each square is worth 2, a bar 4 squares tall shows 8.', 'Check the scale'),
            tip('In a bar chart of this data, apples would be the tallest bar and pears the shortest. A time graph works in a similar way: read the value at each time along the bottom.'),
          ],
        }),
        pg('st-p2', 'example', 'Answering questions about data', {
          blocks: [
            eg('Which fruit was chosen by the most children?', ['Look for the largest number in the table.', 'Apples has 12, which is the largest.'], 'Apples.'),
            eg('How many more children chose apples than grapes?', ['Apples: 12. Grapes: 6.', 'Subtract: 12 − 6 = 6.'], '6 more children.'),
            eg('How many children chose fruit altogether?', ['Add all the numbers: 12 + 9 + 6 + 3.', '12 + 9 = 21, then 21 + 6 = 27, then 27 + 3 = 30.'], '30 children.'),
            eg('Two-step question: how many children chose apples or bananas altogether?', ['Step 1: find the number for apples (12) and the number for bananas (9).', 'Step 2: add them: 12 + 9 = 21.'], '21 children.'),
            tip('A two-step question needs two pieces of information from the data. Find both numbers first, then choose the operation.'),
          ],
        }),
        pg('st-p3', 'practice', 'Your turn', {
          tutorLine: 'Use the fruit table below. Read each question carefully and look for the numbers you need.',
          blocks: [table(['Fruit', 'Number of children'], [['Apples', '12'], ['Bananas', '9'], ['Grapes', '6'], ['Pears', '3']])],
          questions: [
            mcq('ks2m-st-p1q', 'Which fruit was chosen by the fewest children?', ['Apples', 'Bananas', 'Grapes', 'Pears'], 3, 'Pears has the smallest number: 3.'),
            num('ks2m-st-p2q', 'How many more children chose apples than grapes?', 6, 'Apples: 12. Grapes: 6. 12 − 6 = 6.'),
            num('ks2m-st-p3q', 'How many children chose fruit altogether?', 30, '12 + 9 + 6 + 3 = 30.'),
            num('ks2m-st-p4q', 'How many children chose bananas or pears altogether?', 12, 'Bananas: 9. Pears: 3. 9 + 3 = 12.'),
          ],
        }),
        pg('st-p4', 'quiz', 'Check and recap', {
          tutorLine: 'Here is a new set of data. Read the table, then answer the questions.',
          blocks: [table(['Child', 'Books read in a week'], [['Ben', '4'], ['Aria', '6'], ['Sam', '3'], ['Zoe', '5']])],
          questions: [
            mcq('ks2m-st-q1', 'Who read the most books?', ['Ben', 'Aria', 'Sam', 'Zoe'], 1, 'Aria read 6 books, which is the largest number.'),
            num('ks2m-st-q2', 'How many books did the four children read altogether?', 18, '4 + 6 + 3 + 5 = 18.'),
            tf('ks2m-st-q3', 'In a bar chart, the numbers on the side tell you how many are in each group.', true, 'The numbers on the vertical axis show the amount for each group.'),
          ],
        }),
      ],
    },
  ],
  checkpoint: {
    title: 'Statistics checkpoint',
    passMark: 0.7,
    minutes: 8,
    questions: [
      mcq('ks2m-st-cp1', 'A school sold tickets on four days: Monday 25, Tuesday 18, Wednesday 30, Thursday 27. On which day did it sell the most tickets?', ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 2, 'Wednesday has the largest number: 30 tickets.'),
      num('ks2m-st-cp2', 'Tickets sold: Monday 25, Tuesday 18, Wednesday 30, Thursday 27. How many tickets were sold on Monday and Tuesday altogether?', 43, '25 + 18 = 43.'),
      num('ks2m-st-cp3', 'Tickets sold: Monday 25, Tuesday 18, Wednesday 30, Thursday 27. How many more tickets were sold on Wednesday than on Thursday?', 3, '30 − 27 = 3.'),
      num('ks2m-st-cp4', 'Tickets sold: Monday 25, Tuesday 18, Wednesday 30, Thursday 27. How many tickets were sold altogether?', 100, '25 + 18 + 30 + 27 = 100.'),
      mcq('ks2m-st-cp5', 'A bar is 3 squares tall on a bar chart where each square is worth 5. What number does the bar show?', ['8', '15', '5', '35'], 1, '3 squares of 5 gives 3 × 5 = 15.'),
    ],
  },
  booster: [
    mcq('ks2m-st-b1', 'Goals scored: Red 6, Blue 4, Green 9, Yellow 2. Which team scored the most goals?', ['Red', 'Blue', 'Green', 'Yellow'], 2, 'Green scored 9 goals, the largest number.'),
    num('ks2m-st-b2', 'Goals scored: Red 6, Blue 4, Green 9, Yellow 2. How many goals were scored altogether?', 21, '6 + 4 + 9 + 2 = 21.'),
    mcq('ks2m-st-b3', 'Goals scored: Red 6, Blue 4, Green 9, Yellow 2. How many more goals did Green score than Yellow?', ['7', '11', '6', '9'], 0, '9 − 2 = 7.'),
  ],
};

export const engKs2Maths: Course = course({
  id: 'eng-ks2-maths',
  nation: 'england',
  stageId: 'eng-ks2',
  subjectId: 'maths',
  title: 'KS2 Mathematics',
  subtitle: 'Key Stage 2 · Years 3–6',
  description: 'Build strong number skills, starting with a full fractions journey. Each lesson is one small step with practice built in.',
  tutorId: 'felix',
  yearHint: 'Years 3–6',
  sources: [NC_MATHS],
  topics: [
    fractionsTopic,
    placeValueTopic,
    additionSubtractionTopic,
    multiplicationDivisionTopic,
    decimalsTopic,
    geometryTopic,
    statisticsTopic,
  ],
});
