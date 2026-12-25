import { course, eg, fc, fill, key, mcq, mt, num, p, pg, REVIEW_DATE, table, tf, tip, visual, written } from './builders';
import type { Course } from './types';

const CFW_SOURCE = 'https://hwb.gov.wales/curriculum-for-wales/mathematics-and-numeracy/';
const PS4_NOTE = 'Progression step 4 · typically learners aged 11–14. Progression steps are not tied to rigid statutory year objectives.';

export const walesPs4Maths: Course = course({
  id: 'wales-ps4-maths',
  nation: 'wales',
  stageId: 'wales-ps4',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Progression Step 4',
  subtitle: 'Curriculum for Wales · Area of Learning and Experience: Mathematics and Numeracy',
  group: 'Mathematics and Numeracy',
  description: 'Six topics that build confidence: ratio and proportion, number and rounding, percentages and money, algebra, geometry and measurement, and data and probability. ' + PS4_NOTE,
  tutorId: 'felix',
  yearHint: 'PS4 · suggested Years 7–9',
  sources: [CFW_SOURCE],
  topics: [
    {
      id: 'wales-ps4-ratio',
      title: 'Ratio and proportion',
      strand: 'Number and quantity',
      yearHint: 'PS4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Understand what a ratio compares, simplify ratios, and share amounts in a given ratio.',
      objectives: [
        'Use ratio and proportion to describe relationships between quantities.',
        'Simplify ratios by dividing by a common factor.',
        'Share a quantity into two parts in a given ratio.',
      ],
      skills: ['Multiplicative reasoning', 'Using bar models', 'Problem solving'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'wales-ratio-intro',
          title: 'What is a ratio?',
          subtitle: 'Comparing quantities',
          objective: 'Describe a relationship between two quantities using ratio notation and simplify a ratio.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ratio', meaning: 'A way to compare two or more quantities, written with a colon such as 2:3.' },
            { term: 'Simplify a ratio', meaning: 'Divide every part by the same number to write the ratio with the smallest whole numbers.' },
          ],
          flashcards: [fc('What does the ratio 2:3 mean?', 'For every 2 of the first quantity there are 3 of the second.'), fc('Simplify 6:9.', '2:3 (divide both parts by 3).')],
          pages: [
            pg('wr1-p1', 'teach', 'Ratios compare amounts', {
              tutorLine: 'Let’s talk about ratio. It is a way to compare two amounts without counting every single item.',
              blocks: [
                p('A **ratio** compares two or more quantities. If a recipe uses 2 cups of flour for every 3 cups of milk, we write the ratio of flour to milk as **2:3**.'),
                visual({ widget: 'ratioBar', partsA: 2, partsB: 3, labelA: 'flour', labelB: 'milk' }, 'For every 2 parts flour, there are 3 matching parts milk.'),
                p('The order matters. 2:3 is not the same as 3:2. The first number tells you the amount of the first thing.'),
                key('A ratio compares quantities of the same kind in order. 2:3 means “for every 2 of the first, there are 3 of the second”.', 'Ratio'),
              ],
            }),
            pg('wr1-p2', 'teach', 'Simplifying ratios', {
              tutorLine: 'Just like fractions, ratios can be simplified. Let’s see how.',
              blocks: [
                eg('Simplify 6:9', ['Find a number that divides both 6 and 9. Both divide by 3.', '6 ÷ 3 = 2 and 9 ÷ 3 = 3.', 'The simplified ratio is 2:3.'], '6:9 = 2:3'),
                eg('Simplify 10:15', ['Both divide by 5.', '10 ÷ 5 = 2 and 15 ÷ 5 = 3.'], '10:15 = 2:3'),
                key('To simplify a ratio, divide every part by the same number. The simplest form has whole numbers with no common factor other than 1.', 'Method'),
                tip('Check by multiplying back: 2:3 × 5 gives 10:15, and × 3 gives 6:9. Same ratio!'),
              ],
            }),
            pg('wr1-p3', 'practice', 'Your turn', {
              questions: [
                mcq('wr1-p1q', 'Simplify 6:9.', ['2:3', '3:2', '6:9', '1:3'], 0, 'Divide both parts by 3: 6 ÷ 3 = 2 and 9 ÷ 3 = 3, so 2:3.'),
                mcq('wr1-p2q', 'A box has 4 red beads for every 7 blue beads. What is the ratio of red to blue beads?', ['4:7', '7:4', '4:11', '11:7'], 0, 'Red comes first: 4 red for every 7 blue, so 4:7.'),
                tf('wr1-p3q', '3:4 is the same ratio as 30:40.', true, 'Both parts were multiplied by 10, so the ratio is the same.'),
              ],
            }),
            pg('wr1-p4', 'quiz', 'Check and recap', {
              questions: [
                fill('wr1-q1', 'Write the ratio in its simplest form.', '14:21 simplifies to [[1]]:3', [['2']], 'Divide both parts by 7: 14 ÷ 7 = 2 and 21 ÷ 7 = 3, so 2:3.'),
                mcq('wr1-q2', 'Which ratio is equivalent to 2:5?', ['6:15', '4:5', '2:10', '5:2'], 0, 'Multiply both parts of 2:5 by 3: 6:15.'),
              ],
              blocks: [key('Write the ratio in the order given. Divide every part by the same number to simplify it.', 'Remember')],
            }),
          ],
        },
        {
          id: 'wales-sharing-ratio',
          title: 'Sharing in a ratio',
          subtitle: 'Dividing an amount into parts',
          objective: 'Share a quantity into two parts in a given ratio using the parts method.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [{ term: 'Parts method', meaning: 'Add the numbers in the ratio to find the total number of equal parts, then find the value of one part.' }],
          flashcards: [fc('How do you share an amount in a ratio?', 'Add the ratio numbers to find the total parts, share the amount by the total parts, then multiply for each share.'), fc('Share 20 in the ratio 2:3.', '8 and 12')],
          pages: [
            pg('wr2-p1', 'teach', 'The parts method', {
              tutorLine: 'Now we can share a real amount in a ratio. The trick is to think in equal parts.',
              blocks: [
                p('Share £20 in the ratio 2:3. Imagine the money is split into equal parts: 2 parts for one person and 3 parts for the other.'),
                visual({ widget: 'ratioBar', partsA: 2, partsB: 3, labelA: 'share 1', labelB: 'share 2' }, '5 equal parts in total.'),
                eg('Share £20 in the ratio 2:3', ['Add the parts: 2 + 3 = 5 parts in total.', 'Find one part: £20 ÷ 5 = £4.', 'Share 1: 2 × £4 = £8.', 'Share 2: 3 × £4 = £12.'], 'The shares are £8 and £12. Check: £8 + £12 = £20 ✓'),
                key('Add the ratio numbers to find the total number of parts. Divide the amount by the total parts to find one part. Then multiply for each share.', 'Method'),
              ],
            }),
            pg('wr2-p2', 'example', 'Sharing a larger amount', {
              blocks: [
                eg('Share 24 sweets in the ratio 1:3', ['Total parts: 1 + 3 = 4.', 'One part: 24 ÷ 4 = 6.', 'Smaller share: 1 × 6 = 6 sweets.', 'Larger share: 3 × 6 = 18 sweets.'], '6 sweets and 18 sweets.'),
                eg('Share 45 minutes in the ratio 4:5', ['Total parts: 4 + 5 = 9.', 'One part: 45 ÷ 9 = 5 minutes.', 'First share: 4 × 5 = 20 minutes.', 'Second share: 5 × 5 = 25 minutes.'], '20 minutes and 25 minutes.'),
                tip('Always check your shares add back to the original amount. If they do not, look for an arithmetic slip.', 'Check it'),
              ],
            }),
            pg('wr2-p3', 'practice', 'Your turn', {
              questions: [
                num('wr2-p1q', 'Share 24 sweets in the ratio 1:3. How many sweets are in the larger share?', 18, 'Total parts = 1 + 3 = 4. One part = 24 ÷ 4 = 6. Larger share = 3 × 6 = 18.', { unit: 'sweets', hint: 'Find the value of one part first.' }),
                mcq('wr2-p2q', 'Share 30 in the ratio 2:3.', ['12 and 18', '10 and 20', '15 and 15', '6 and 24'], 0, 'Total parts = 5. One part = 30 ÷ 5 = 6. Shares are 2 × 6 = 12 and 3 × 6 = 18.'),
                fill('wr2-p3q', 'Complete the first step.', 'To share in the ratio 3:2, first add the parts: 3 + 2 = [[1]].', [['5']], 'The total number of parts is 3 + 2 = 5.'),
              ],
            }),
            pg('wr2-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('wr2-q1', 'Share £40 in the ratio 3:5.', ['£15 and £25', '£20 and £20', '£24 and £16', '£12 and £28'], 0, 'Total parts = 8. One part = £40 ÷ 8 = £5. Shares are 3 × £5 = £15 and 5 × £5 = £25.'),
                num('wr2-q2', 'Ella and Max share 36 stickers in the ratio 4:5. How many stickers does Max get?', 20, 'Total parts = 9. One part = 36 ÷ 9 = 4. Max gets 5 × 4 = 20 stickers.', { hint: 'Max has 5 parts.' }),
              ],
              blocks: [key('Total parts → value of one part → multiply for each share → check the total.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Ratio and proportion checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('wrcp-1', 'Simplify 10:15.', ['2:3', '5:3', '10:15', '3:2'], 0, 'Divide both parts by 5: 10 ÷ 5 = 2 and 15 ÷ 5 = 3, so 2:3.'),
          mcq('wrcp-2', 'In a class there are 3 girls for every 4 boys. What is the ratio of girls to boys?', ['3:4', '4:3', '3:7', '7:4'], 0, 'Girls first: 3 girls for every 4 boys gives 3:4.'),
          tf('wrcp-3', '2:3 is the same ratio as 8:12.', true, 'Both parts were multiplied by 4, so the ratio is equivalent.'),
          mcq('wrcp-4', 'Share 20 in the ratio 2:3.', ['8 and 12', '10 and 10', '6 and 14', '12 and 8'], 0, 'Total parts 5, one part = 4, so 8 and 12.'),
          num('wrcp-5', 'Share 24 in the ratio 1:3. Give the smaller share.', 6, 'Total parts = 4. One part = 24 ÷ 4 = 6. The smaller share is 1 × 6 = 6.', { unit: 'smaller share' }),
          num('wrcp-6', 'Share 35 in the ratio 2:5. Give the larger share.', 25, 'Total parts = 7. One part = 35 ÷ 7 = 5. Larger share = 5 × 5 = 25.', { unit: 'larger share' }),
          fill('wrcp-7', 'A ratio 4:5 has a total of [[1]] parts.', [['9']], 'Add the parts: 4 + 5 = 9.'),
          written('wrcp-8', 'Explain how to share £32 in the ratio 3:5.', 3, [
            { text: 'Add the parts: 3 + 5 = 8.', accepted: ['8', '3 + 5', '3+5', 'add the parts', 'total parts'] },
            { text: 'Divide by 8 to find one part: £32 ÷ 8 = £4.', accepted: ['4', '32 ÷ 8', '32/8', '32 divided by 8', 'one part'] },
            { text: 'Multiply: 3 × £4 = £12 and 5 × £4 = £20.', accepted: ['12', '20', '£12', '£20', '12 and 20', '12 and £20'] },
          ], 'Add the parts: 3 + 5 = 8. Divide £32 by 8 to find one part: £4. Multiply each share: 3 × £4 = £12 and 5 × £4 = £20. Check: £12 + £20 = £32.', 'Describe the three steps: total parts, one part, each share.'),
        ],
      },
      booster: [
        mcq('wrb-1', 'Simplify 4:8.', ['1:2', '2:1', '4:8', '1:4'], 0, 'Divide both parts by 4: 4 ÷ 4 = 1 and 8 ÷ 4 = 2, so 1:2.'),
        fill('wrb-2', 'A ratio 2:3 has a total of [[1]] parts.', [['5']], 'Add the parts: 2 + 3 = 5.'),
        mcq('wrb-3', 'Share 10 in the ratio 1:1.', ['5 and 5', '1 and 9', '2 and 8', '4 and 6'], 0, 'Total parts 2, one part = 10 ÷ 2 = 5, so 5 and 5.'),
        num('wrb-4', 'Share 12 in the ratio 1:2. Give the larger share.', 8, 'Total parts = 3. One part = 12 ÷ 3 = 4. Larger share = 2 × 4 = 8.', { unit: 'larger share' }),
      ],
    },
    {
      id: 'wales-ps4-number',
      title: 'Number and the number system',
      strand: 'Number',
      yearHint: 'PS4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Place value in decimals, rounding to decimal places and significant figures, and the four operations with decimals and fractions.',
      objectives: [
        'Use the four operations with whole numbers, decimals and fractions.',
        'Understand place value and round numbers using significant figures.',
      ],
      skills: ['Place value', 'Rounding', 'Calculating with decimals'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'wales-ps4-place-value',
          title: 'Place value and rounding',
          subtitle: 'Decimals, place value and rounding',
          objective: 'Read and write decimals using place value, and round numbers to a given number of decimal places or significant figures.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Place value', meaning: 'The value of a digit depends on its position. In 3.47 the 3 is worth 3 ones and the 4 is worth 4 tenths.' },
            { term: 'Decimal place', meaning: 'A position after the decimal point. 3.47 has two decimal places.' },
            { term: 'Significant figure', meaning: 'A digit that tells you how precise a number is. You count from the first non-zero digit.' },
          ],
          flashcards: [
            fc('Round 6.849 to two decimal places.', '6.85'),
            fc('Round 3682 to two significant figures.', '3700'),
          ],
          pages: [
            pg('w4m-num-p1', 'teach', 'Place value with decimals', {
              tutorLine: 'Let’s look at place value. Every digit has a value that depends on where it sits.',
              blocks: [
                p('The columns after the decimal point are **tenths**, **hundredths** and **thousandths**. Look at the number **3.472**.'),
                table(['Column', 'Digit', 'Value'], [
                  ['Ones', '3', '3'],
                  ['Tenths', '4', '0.4'],
                  ['Hundredths', '7', '0.07'],
                  ['Thousandths', '2', '0.002'],
                ]),
                p('Multiplying by 10 moves every digit one place to the left. Dividing by 10 moves every digit one place to the right. So 3.472 × 100 = 347.2 and 3.472 ÷ 10 = 0.3472.'),
                key('The first column after the decimal point is tenths, then hundredths, then thousandths.', 'Place value'),
              ],
            }),
            pg('w4m-num-p2', 'example', 'Rounding numbers', {
              blocks: [
                eg('Round 3.472 to 1 decimal place', ['Find the first decimal place: 4 (tenths).', 'Look at the next digit: 7 (hundredths).', '7 is 5 or more, so round the 4 up to 5.'], '3.5'),
                eg('Round 12.649 to 2 decimal places', ['The second decimal place is 4. The next digit is 9.', '9 is 5 or more, so the 4 rounds up. The 9 makes the 49 become 50.'], '12.65'),
                eg('Round 3682 to 2 significant figures', ['The first two significant figures are 3 and 6.', 'The next digit is 8, which is 5 or more, so round 6 up to 7.', 'Keep the place value with zeros: 3700.'], '3700'),
                eg('Round 0.0472 to 2 significant figures', ['The first significant figure is the first non-zero digit: 4.', 'The second is 7. The next digit is 2, which is less than 5, so nothing rounds up.'], '0.047'),
                tip('When rounding to a decimal place, only look at the digit straight after it. If it is 5 or more, round up.', 'Rounding tip'),
              ],
            }),
            pg('w4m-num-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w4m-num-1q', 'In 5.382, what is the value of the digit 8?', ['0.08', '0.8', '8', '0.008'], 0, 'The 8 is in the hundredths column, so it is worth 0.08.'),
                num('w4m-num-2q', 'Round 3.472 to 1 decimal place.', 3.5, 'The tenths digit is 4. The next digit is 7, so round up to 3.5.', { hint: 'Look at the hundredths digit.' }),
                fill('w4m-num-3q', 'Round 6.849 to 2 decimal places.', '6.849 rounded to 2 decimal places is [[1]]', [['6.85']], 'The thousandths digit is 9, so 4 rounds up and 49 becomes 50. The answer is 6.85.'),
                mcq('w4m-num-4q', 'Round 0.0472 to 2 significant figures.', ['0.047', '0.05', '0.0472', '0.04'], 0, 'The first two significant figures are 4 and 7. The next digit is 2, so nothing rounds up: 0.047.'),
              ],
            }),
            pg('w4m-num-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w4m-num-q1', 'Round 1450 to the nearest 100.', ['1500', '1400', '1450', '2000'], 0, 'The tens digit is 5, so round the hundreds digit up: 1500.'),
                tf('w4m-num-q2', '5.60 is equal to 5.6.', true, 'The extra zero after the decimal point does not change the value.'),
                fill('w4m-num-q3', 'Work out 3.472 × 100.', '3.472 × 100 = [[1]]', [['347.2']], 'Multiplying by 100 moves every digit two places to the left: 347.2.'),
              ],
              blocks: [key('Know the columns: ones, tenths, hundredths, thousandths. To round, look at the next digit: 5 or more rounds up.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Number and the number system checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('w4m-num-cp1', 'What is 4.7 + 2.85?', ['7.55', '6.92', '7.45', '7.57'], 0, 'Line up the decimal points: 4.70 + 2.85 = 7.55.'),
          mcq('w4m-num-cp2', 'Work out 6 − 2.4.', ['3.6', '4.4', '3.4', '2.2'], 0, '6 − 2 = 4, and 4 − 0.4 = 3.6.'),
          num('w4m-num-cp3', 'Work out 0.3 × 40.', 12, '3 × 40 = 120, and dividing by 10 gives 12. So 0.3 × 40 = 12.', { hint: 'Think of 3 × 4 = 12 first.' }),
          fill('w4m-num-cp4', 'Round 27.463 to 1 decimal place.', '27.463 rounded to 1 decimal place is [[1]]', [['27.5']], 'The tenths digit is 4. The hundredths digit is 6, so round up: 27.5.'),
          num('w4m-num-cp5', 'A rope is 3.5 m long. Two pieces, each 1.25 m long, are cut off. How many metres of rope are left?', 1, '1.25 + 1.25 = 2.5 m. Then 3.5 − 2.5 = 1 m.', { unit: 'm' }),
          mcq('w4m-num-cp6', 'What is 1/2 + 1/4?', ['3/4', '2/6', '1/6', '2/4'], 0, 'Change 1/2 into quarters: 1/2 = 2/4. Then 2/4 + 1/4 = 3/4.'),
        ],
      },
      booster: [
        mcq('w4m-num-b1', 'Round 4.6 to the nearest whole number.', ['5', '4', '4.6', '6'], 0, 'The tenths digit is 6, so round 4 up to 5.'),
        fill('w4m-num-b2', 'Work out 2.5 × 10.', '2.5 × 10 = [[1]]', [['25']], 'Multiplying by 10 moves the digits one place left: 25.'),
        mcq('w4m-num-b3', 'Which number is larger: 0.7 or 0.65?', ['0.7', '0.65', 'They are equal', 'You cannot compare them'], 0, '0.7 = 0.70, which is larger than 0.65.'),
      ],
    },
    {
      id: 'wales-ps4-percentages',
      title: 'Percentages and financial literacy',
      strand: 'Number and quantity',
      yearHint: 'PS4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find percentages of amounts with mental strategies, and use percentages to work out discounts and increases in real-life money problems.',
      objectives: [
        'Calculate percentages of amounts in real-life contexts.',
        'Use percentages to compare and solve problems.',
      ],
      skills: ['Finding 10%, 5% and 1%', 'Discounts', 'Percentages increases'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'wales-ps4-percentages',
          title: 'Percentages of amounts',
          subtitle: 'Discounts, increases and mental strategies',
          objective: 'Calculate percentages of amounts using 10%, 5% and 1% as building blocks, and use them to find discounts and increases.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Percentage', meaning: 'A part out of 100. 15% means 15 out of every 100.' },
            { term: 'Discount', meaning: 'An amount taken off a price, often given as a percentage.' },
          ],
          flashcards: [
            fc('How do you find 10% of an amount?', 'Divide the amount by 10.'),
            fc('How do you find 5% of an amount?', 'Find 10% first, then halve it.'),
            fc('A £40 coat has 25% off. What is the sale price?', '£30 (£10 off).'),
          ],
          pages: [
            pg('w4m-perc-p1', 'teach', 'Percentages are parts of 100', {
              tutorLine: 'Per cent means “out of 100”. Once you can find 10%, you can find almost any percentage.',
              blocks: [
                p('**Per cent** means “out of 100”. So **25%** is the same as 25/100, which is a quarter. **50%** is a half.'),
                table(['Percentage', 'Quick way', 'Example: 60'], [
                  ['50%', 'Half', '30'],
                  ['25%', 'A quarter', '15'],
                  ['10%', 'Divide by 10', '6'],
                  ['5%', 'Halve the 10% amount', '3'],
                  ['1%', 'Divide by 100', '0.6'],
                ]),
                p('Use building blocks to find other percentages. For **15%**, find 10% and 5%, then add them together.'),
                key('10% is the amount divided by 10. 5% is half of 10%. 1% is the amount divided by 100.', 'Building blocks'),
              ],
            }),
            pg('w4m-perc-p2', 'example', 'Discounts and increases', {
              blocks: [
                eg('Find 15% of 60', ['10% of 60 = 6.', '5% of 60 = 3 (half of 6).', '15% = 6 + 3 = 9.'], '9'),
                eg('A £40 coat has 25% off in a sale. What is the sale price?', ['25% of £40 = £40 ÷ 4 = £10.', 'This is the discount, so subtract it from the price.', '£40 − £10 = £30.'], '£30'),
                eg('Increase 80 by 15%', ['10% of 80 = 8.', '5% of 80 = 4.', '15% of 80 = 8 + 4 = 12.', 'Add it on: 80 + 12 = 92.'], '92'),
                tip('In a “percentage off” question, find the percentage first, then subtract it from the original price. In a “percentage increase” question, add it on.', 'Read carefully'),
              ],
            }),
            pg('w4m-perc-p3', 'practice', 'Your turn', {
              questions: [
                num('w4m-perc-1q', 'Find 10% of 250.', 25, 'To find 10%, divide by 10: 250 ÷ 10 = 25.', { hint: 'Divide by 10.' }),
                mcq('w4m-perc-2q', 'What is 25% of 60?', ['15', '25', '20', '30'], 0, '25% is a quarter: 60 ÷ 4 = 15.'),
                num('w4m-perc-3q', 'Find 15% of 60.', 9, '10% of 60 = 6 and 5% of 60 = 3. Add them: 6 + 3 = 9.', { hint: 'Use 10% and 5% as building blocks.' }),
                mcq('w4m-perc-4q', 'A £60 jumper has 25% off. What is the sale price?', ['£45', '£35', '£15', '£50'], 0, '25% of £60 = 60 ÷ 4 = £15. The sale price is £60 − £15 = £45.'),
              ],
            }),
            pg('w4m-perc-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w4m-perc-q1', 'What is 5% of 80?', ['4', '8', '5', '40'], 0, '10% of 80 = 8. Half of 8 is 4.'),
                num('w4m-perc-q2', 'Increase 200 by 10%.', 220, '10% of 200 = 20. Add it on: 200 + 20 = 220.'),
              ],
              blocks: [key('Find 10%, 5% and 1% first. Add them to build percentages like 15%, 30% or 35%.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Percentages and financial literacy checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('w4m-perc-cp1', 'What is 20% of 45?', ['9', '4.5', '20', '18'], 0, '10% of 45 = 4.5, so 20% is double that: 9.'),
          num('w4m-perc-cp2', 'Find 5% of 80.', 4, '10% of 80 = 8, and half of 8 is 4.', { hint: 'Find 10% first, then halve it.' }),
          mcq('w4m-perc-cp3', 'A £50 coat has 30% off. What is the sale price?', ['£35', '£20', '£15', '£40'], 0, '10% of £50 = £5, so 30% = £15. Sale price = £50 − £15 = £35.'),
          fill('w4m-perc-cp4', 'Work out 35% of 200.', '35% of 200 = [[1]]', [['70']], '10% of 200 = 20, so 30% = 60. 5% = 10. Then 60 + 10 = 70.'),
          written('w4m-perc-cp5', 'Explain how to work out 15% of 200.', 3, [
            { text: 'Find 10% by dividing by 10: 20.', accepted: ['10%', '20', 'divide by 10', '÷ 10'] },
            { text: 'Find 5% by halving 10%: 10.', accepted: ['5%', '10', 'half', 'halve'] },
            { text: 'Add them: 20 + 10 = 30, so 15% of 200 is 30.', accepted: ['30', 'add', '20 + 10'] },
          ], 'Find 10% of 200 = 20. Find 5% by halving 20, which gives 10. Add 20 + 10 = 30. So 15% of 200 is 30.', 'Describe the three steps: find 10%, find 5%, then add.', { hint: 'Use 10% and 5% as building blocks.' }),
        ],
      },
      booster: [
        mcq('w4m-perc-b1', 'What is 50% of 36?', ['18', '72', '36', '9'], 0, '50% is a half, and 36 ÷ 2 = 18.'),
        fill('w4m-perc-b2', 'Find 10% of 90.', '10% of 90 = [[1]]', [['9']], 'Divide by 10: 90 ÷ 10 = 9.'),
        mcq('w4m-perc-b3', 'What is 25% of 80?', ['20', '25', '40', '16'], 0, '25% is a quarter, and 80 ÷ 4 = 20.'),
      ],
    },
    {
      id: 'wales-ps4-algebra',
      title: 'Algebra',
      strand: 'Algebra',
      yearHint: 'PS4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use letters to stand for unknown numbers, simplify expressions by collecting like terms, substitute values and solve simple linear equations.',
      objectives: [
        'Use symbols and letters to represent variables and unknowns.',
        'Solve linear equations and make generalisations.',
      ],
      skills: ['Collecting like terms', 'Substitution', 'Solving equations'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'wales-ps4-algebra-letters',
          title: 'Letters, expressions and equations',
          subtitle: 'Algebra from first ideas',
          objective: 'Use letters for unknown numbers, simplify expressions and solve simple linear equations.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Variable', meaning: 'A letter or symbol that stands for a number that can change, such as x.' },
            { term: 'Term', meaning: 'A single number or letter part of an expression, such as 3x or 4.' },
            { term: 'Like terms', meaning: 'Terms that have the same letter part, such as 2x and 5x. They can be added together.' },
            { term: 'Equation', meaning: 'A statement that two things are equal, such as x + 7 = 15.' },
          ],
          flashcards: [
            fc('What does 3n mean?', '3 multiplied by n.'),
            fc('Simplify 4x + 2x.', '6x'),
            fc('Solve x + 7 = 15.', 'x = 8'),
            fc('Solve 3x = 21.', 'x = 7'),
          ],
          pages: [
            pg('w4m-alg-p1', 'teach', 'Letters stand for numbers', {
              tutorLine: 'Algebra uses letters to stand for numbers we do not know yet. Let’s see how it works.',
              blocks: [
                p('A **variable** is a letter that stands for a number. If a pencil costs **n** pence, two pencils cost **2n** pence, and five more than the price is **n + 5**.'),
                p('We do not write a multiplication sign between a number and a letter. **3n** means 3 × n. We also write **1x** simply as **x**.'),
                p('**Like terms** have the same letter part. 2x and 3x are like terms, so 2x + 3x = 5x. Think of it as 2 apples plus 3 apples equals 5 apples.'),
                eg('Simplify 4x + 2 − x', ['Write the like terms together: 4x − x + 2.', '4x − x = 3x.', 'The 2 has no letter partner, so it stays.'], '3x + 2'),
                key('Collect like terms by adding or subtracting the numbers in front of the same letter. Numbers on their own stay separate.', 'Collecting like terms'),
              ],
            }),
            pg('w4m-alg-p2', 'example', 'Substituting and solving', {
              blocks: [
                eg('Find the value of 3n + 4 when n = 5', ['Replace n with 5: 3 × 5 + 4.', 'Multiply first: 3 × 5 = 15.', 'Then add: 15 + 4 = 19.'], '19'),
                eg('Solve x + 7 = 15', ['Ask: what number plus 7 gives 15?', 'Subtract 7 from both sides: x = 15 − 7.', 'x = 8. Check: 8 + 7 = 15 ✓'], 'x = 8'),
                eg('Solve 2x + 1 = 11', ['Subtract 1 from both sides: 2x = 10.', 'Divide both sides by 2: x = 5.', 'Check: 2 × 5 + 1 = 11 ✓'], 'x = 5'),
                tip('An equation is balanced like a see-saw. Whatever you do to one side, do the same to the other side.', 'Balance it'),
              ],
            }),
            pg('w4m-alg-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w4m-alg-1q', 'Simplify 4x + 3x.', ['7x', '12x', '7', 'x7'], 0, 'The terms are like terms: 4 + 3 = 7, so 4x + 3x = 7x.'),
                num('w4m-alg-2q', 'Find the value of 2y + 5 when y = 4.', 13, '2 × 4 = 8, then 8 + 5 = 13.', { hint: 'Replace y with 4 first.' }),
                num('w4m-alg-3q', 'Solve x + 9 = 20.', 11, 'Subtract 9 from both sides: x = 20 − 9 = 11.', { hint: 'What number plus 9 gives 20?' }),
                mcq('w4m-alg-4q', 'Which expression means “5 more than n”?', ['n + 5', '5n', 'n − 5', 'n ÷ 5'], 0, '“5 more than n” means n plus 5, written n + 5.'),
              ],
            }),
            pg('w4m-alg-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w4m-alg-q1', 'Simplify 5a − 2a + 4.', ['3a + 4', '7a', '3a', 'a + 4'], 0, '5a − 2a = 3a. The 4 has no letter partner, so it stays: 3a + 4.'),
                num('w4m-alg-q2', 'Solve 3x = 21.', 7, '21 ÷ 3 = 7, so x = 7. Check: 3 × 7 = 21 ✓', { hint: 'Divide both sides by 3.' }),
                tf('w4m-alg-q3', '3n means 3 + n.', false, '3n means 3 multiplied by n, not 3 plus n.'),
              ],
              blocks: [key('Letters stand for numbers. Collect like terms. To solve an equation, do the same to both sides until the letter is alone.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Algebra checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('w4m-alg-cp1', 'Simplify 6x + 2x − 3.', ['8x − 3', '6x', '8x + 3', '5x'], 0, '6x + 2x = 8x, and the − 3 stays separate: 8x − 3.'),
          num('w4m-alg-cp2', 'If y = 6, what is 3y − 4?', 14, '3 × 6 = 18, then 18 − 4 = 14.', { hint: 'Multiply before you subtract.' }),
          num('w4m-alg-cp3', 'Solve 2x + 3 = 15.', 6, 'Subtract 3 from both sides: 2x = 12. Divide by 2: x = 6.', { hint: 'First take 3 from both sides.' }),
          mcq('w4m-alg-cp4', 'A rectangle has length l and width w. Which formula gives its perimeter?', ['2(l + w)', 'l × w', 'l + w', '2l + w'], 0, 'The perimeter goes all the way round: l + w + l + w = 2(l + w).'),
          fill('w4m-alg-cp5', 'Solve x − 4 = 9.', 'x − 4 = 9, so x = [[1]]', [['13']], 'Add 4 to both sides: x = 9 + 4 = 13.'),
        ],
      },
      booster: [
        mcq('w4m-alg-b1', 'Simplify 2x + 5x.', ['7x', '10x', '7', '2x5x'], 0, '2 + 5 = 7, so 2x + 5x = 7x.'),
        tf('w4m-alg-b2', 'x + x + x is the same as 3x.', true, 'Three lots of x is 3 × x, written 3x.'),
        num('w4m-alg-b3', 'Find 4n when n = 3.', 12, '4n means 4 × n, so 4 × 3 = 12.'),
      ],
    },
    {
      id: 'wales-ps4-geometry',
      title: 'Geometry and measurement',
      strand: 'Geometry',
      yearHint: 'PS4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Read coordinates in all four quadrants, use angle facts for lines, points and triangles, and convert between metric units of length, mass and capacity.',
      objectives: [
        'Use coordinates, angle facts and properties of shapes.',
        'Convert between units of measure.',
      ],
      skills: ['Coordinates', 'Angle facts', 'Metric unit conversion'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'wales-ps4-coordinates-angles-units',
          title: 'Coordinates, angles and units',
          subtitle: 'Position, angle facts and metric measures',
          objective: 'Plot and read coordinates in all four quadrants, find missing angles using angle facts, and convert between metric units.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Coordinate', meaning: 'A pair of numbers (x, y) that gives a position on a grid.' },
            { term: 'Origin', meaning: 'The point (0, 0) where the x-axis and y-axis meet.' },
            { term: 'Vertically opposite angles', meaning: 'The angles across from each other where two lines cross. They are equal.' },
          ],
          flashcards: [
            fc('Angles on a straight line add up to…', '180°'),
            fc('Angles around a point add up to…', '360°'),
            fc('Angles in a triangle add up to…', '180°'),
            fc('How many metres are in 2.5 km?', '2500 m'),
          ],
          pages: [
            pg('w4m-geo-p1', 'teach', 'Coordinates on a grid', {
              tutorLine: 'Coordinates tell us exactly where a point is. We always read the horizontal position first, then the vertical one.',
              blocks: [
                p('A point is written as **(x, y)**. The **x** value tells you how far to move along the horizontal axis. The **y** value tells you how far to move up or down.'),
                p('The axes cross at the **origin**, (0, 0). Moving right or up is positive. Moving left or down is negative.'),
                table(['Point', 'Meaning'], [
                  ['(3, 2)', '3 right, 2 up'],
                  ['(−3, 2)', '3 left, 2 up'],
                  ['(−3, −2)', '3 left, 2 down'],
                  ['(3, −2)', '3 right, 2 down'],
                ]),
                key('Read (x, y) as “along the corridor, then up the stairs”. Right and up are positive; left and down are negative.', 'Coordinates'),
              ],
            }),
            pg('w4m-geo-p2', 'example', 'Angle facts and unit conversions', {
              blocks: [
                eg('Angles on a straight line', ['Two angles sit on a straight line. One is 130°.', 'Angles on a straight line add up to 180°.', '180° − 130° = 50°.'], '50°'),
                eg('Angles in a triangle', ['A triangle has angles of 50° and 60°.', 'Angles in a triangle add up to 180°.', '50 + 60 = 110, and 180 − 110 = 70.'], '70°'),
                eg('Convert between units', ['2.5 km = 2.5 × 1000 = 2500 m.', '3.2 kg = 3.2 × 1000 = 3200 g.', '45 cm = 45 ÷ 100 = 0.45 m.', '1250 ml = 1250 ÷ 1000 = 1.25 l.'], '2500 m · 3200 g · 0.45 m · 1.25 l'),
                table(['Measure', 'Conversions'], [
                  ['Length', '10 mm = 1 cm · 100 cm = 1 m · 1000 m = 1 km'],
                  ['Mass', '1000 g = 1 kg'],
                  ['Capacity', '1000 ml = 1 l'],
                ]),
                tip('To change from a bigger unit to a smaller unit, multiply. To change from a smaller unit to a bigger unit, divide.', 'Converting units'),
              ],
            }),
            pg('w4m-geo-p3', 'practice', 'Your turn', {
              questions: [
                mcq('w4m-geo-1q', 'In which quadrant is the point (−4, 3)?', ['Top left', 'Top right', 'Bottom left', 'Bottom right'], 0, 'The x value −4 is left of the origin and the y value 3 is up, so the point is in the top left quadrant.'),
                num('w4m-geo-2q', 'Two angles in a triangle are 90° and 35°. What is the third angle in degrees?', 55, '90 + 35 = 125. Angles in a triangle add to 180°, so 180 − 125 = 55°.', { unit: '°', hint: 'The angles in a triangle add up to 180°.' }),
                fill('w4m-geo-3q', 'Convert 3.5 kg into grams.', '3.5 kg = [[1]] g', [['3500']], '1 kg = 1000 g, so 3.5 × 1000 = 3500 g.'),
                mcq('w4m-geo-4q', 'Angles on a straight line add up to…', ['180°', '90°', '360°', '270°'], 0, 'A straight line is a half turn, which is 180°.'),
              ],
            }),
            pg('w4m-geo-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w4m-geo-q1', 'Which coordinates describe a point 2 right and 5 up from the origin?', ['(2, 5)', '(5, 2)', '(−2, 5)', '(2, −5)'], 0, 'x comes first: 2 right then 5 up gives (2, 5).'),
                num('w4m-geo-q2', 'Angles around a point: two angles are 130° and 120°. What is the third angle in degrees?', 110, 'Angles around a point add to 360°. 130 + 120 = 250, and 360 − 250 = 110°.', { unit: '°' }),
                fill('w4m-geo-q3', 'Convert 2.4 m into centimetres.', '2.4 m = [[1]] cm', [['240']], '1 m = 100 cm, so 2.4 × 100 = 240 cm.'),
              ],
              blocks: [key('Angles: straight line 180°, point 360°, triangle 180°. Units: × 1000 for km → m, × 100 for m → cm, × 1000 for kg → g and l → ml.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Geometry and measurement checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('w4m-geo-cp1', 'Two angles sit on a straight line. One angle is 65°. What is the other angle?', ['115°', '25°', '125°', '295°'], 0, 'Angles on a straight line add to 180°. 180 − 65 = 115°.'),
          num('w4m-geo-cp2', 'A triangle has angles of 40° and 75°. Find the third angle in degrees.', 65, '40 + 75 = 115. Then 180 − 115 = 65°.', { unit: '°' }),
          mcq('w4m-geo-cp3', 'Which point is in the bottom right quadrant?', ['(3, −2)', '(−3, 2)', '(3, 2)', '(−3, −2)'], 0, 'Right means x is positive and down means y is negative, so (3, −2).'),
          fill('w4m-geo-cp4', 'Convert 1.75 m into centimetres.', '1.75 m = [[1]] cm', [['175']], '1 m = 100 cm, so 1.75 × 100 = 175 cm.'),
          mcq('w4m-geo-cp5', 'Which length is the same as 2500 m?', ['2.5 km', '25 km', '0.25 km', '250 km'], 0, '1 km = 1000 m, so 2500 m ÷ 1000 = 2.5 km.'),
        ],
      },
      booster: [
        mcq('w4m-geo-b1', 'Angles around a point add up to…', ['360°', '180°', '90°', '270°'], 0, 'A full turn around a point is 360°.'),
        fill('w4m-geo-b2', 'Convert 5.2 kg into grams.', '5.2 kg = [[1]] g', [['5200']], '1 kg = 1000 g, so 5.2 × 1000 = 5200 g.'),
        num('w4m-geo-b3', 'Two angles sit on a straight line. One angle is 110°. How many degrees is the other angle?', 70, '180 − 110 = 70°.', { unit: '°' }),
      ],
    },
    {
      id: 'wales-ps4-data',
      title: 'Statistics and probability',
      strand: 'Statistics and probability',
      yearHint: 'PS4',
      kind: 'statutory',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find the mean and the range of a data set, and describe the chance of events using the probability scale from 0 to 1.',
      objectives: [
        'Collect, present and interpret data.',
        'Explore probability through experiments and outcomes.',
      ],
      skills: ['Finding the mean', 'Finding the range', 'Probability scale'],
      sources: [CFW_SOURCE],
      lessons: [
        {
          id: 'wales-ps4-mean-probability',
          title: 'Averages, range and probability',
          subtitle: 'Typical values and chance',
          objective: 'Calculate the mean and range of a data set, and describe the probability of events using numbers from 0 to 1.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Mean', meaning: 'Add all the values and divide by how many there are. It is one type of average.' },
            { term: 'Range', meaning: 'The largest value minus the smallest value. It tells you how spread out the data is.' },
            { term: 'Probability', meaning: 'A number from 0 to 1 that tells how likely an event is. 0 means impossible and 1 means certain.' },
          ],
          flashcards: [
            fc('How do you find the mean?', 'Add all the values, then divide by how many values there are.'),
            fc('How do you find the range?', 'Largest value minus smallest value.'),
            fc('What is the probability of rolling a 4 on a fair six-sided die?', '1/6'),
          ],
          pages: [
            pg('w4m-data-p1', 'teach', 'The mean and the range', {
              tutorLine: 'The mean gives us a typical value for a set of data. The range tells us how spread out the data is.',
              blocks: [
                p('The **mean** is found by adding all the values and dividing by how many values there are.'),
                eg('Find the mean of 4, 7, 9 and 12', ['Add the values: 4 + 7 + 9 + 12 = 32.', 'There are 4 values.', 'Mean = 32 ÷ 4 = 8.'], '8'),
                p('The **range** is the largest value minus the smallest value. For the same data: 12 − 4 = 8.'),
                key('Mean = total of the values ÷ number of values. Range = largest − smallest.', 'Two key measures'),
                p('When you read a chart or table, check the scale carefully. On a pictogram, one symbol might stand for 2, 5 or 10 items.'),
              ],
            }),
            pg('w4m-data-p2', 'example', 'Working with data and chance', {
              blocks: [
                eg('Find the mean of 6, 8, 5, 9 and 7', ['Add: 6 + 8 + 5 + 9 + 7 = 35.', 'There are 5 values.', 'Mean = 35 ÷ 5 = 7.'], '7'),
                eg('Find the range of 12, 5, 9 and 15', ['Largest value: 15.', 'Smallest value: 5.', 'Range = 15 − 5 = 10.'], '10'),
                p('**Probability** measures how likely an event is, on a scale from **0** (impossible) to **1** (certain). An even chance is **1/2**. A fair six-sided die has 6 equally likely outcomes, so the probability of rolling a 4 is **1/6**. Rolling an even number (2, 4 or 6) has probability **3/6 = 1/2**.'),
                table(['Event', 'Probability'], [
                  ['Rolling a 7 on a normal die', '0 (impossible)'],
                  ['Rolling a 4 on a fair die', '1/6'],
                  ['Rolling an even number on a fair die', '1/2'],
                  ['Rolling a number from 1 to 6', '1 (certain)'],
                ]),
                tip('If the mean is not a whole number, that is fine. For example, the mean of 2 and 5 is 3.5.', 'The mean can be a decimal'),
              ],
            }),
            pg('w4m-data-p3', 'practice', 'Your turn', {
              questions: [
                num('w4m-data-1q', 'Find the mean of 3, 7, 8 and 10.', 7, 'Add: 3 + 7 + 8 + 10 = 28. There are 4 values, so 28 ÷ 4 = 7.', { hint: 'Add them, then divide by 4.' }),
                mcq('w4m-data-2q', 'A fair six-sided die is rolled once. What is the probability of rolling a 5?', ['1/6', '1/5', '5/6', '1/2'], 0, 'There are 6 equally likely outcomes and only one of them is a 5, so the probability is 1/6.'),
                num('w4m-data-3q', 'What is the range of 12, 5, 9 and 15?', 10, 'Largest 15 minus smallest 5 gives 10.', { hint: 'Largest minus smallest.' }),
                mcq('w4m-data-4q', 'Which probability describes an impossible event?', ['0', '1', '1/2', '0.9'], 0, 'A probability of 0 means the event cannot happen.'),
              ],
            }),
            pg('w4m-data-p4', 'quiz', 'Check and recap', {
              questions: [
                mcq('w4m-data-q1', 'Find the mean of 2, 6 and 10.', ['6', '18', '9', '4'], 0, 'Add: 2 + 6 + 10 = 18. There are 3 values, so 18 ÷ 3 = 6.'),
                fill('w4m-data-q2', 'A fair coin has two sides. Write the probability of getting heads as a fraction.', 'The probability of heads is [[1]]', [['1/2']], 'There are 2 equally likely outcomes (heads and tails), and 1 of them is heads, so the probability is 1/2.'),
                mcq('w4m-data-q3', 'The mean of five numbers is 8. What is their total?', ['40', '13', '8', '32'], 0, 'Total = mean × number of values = 8 × 5 = 40.'),
              ],
              blocks: [key('Mean = total ÷ how many. Range = largest − smallest. Probability runs from 0 to 1.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Statistics and probability checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          num('w4m-data-cp1', 'Find the mean of 5, 9, 10 and 14.', 9.5, 'Add: 5 + 9 + 10 + 14 = 38. There are 4 values, so 38 ÷ 4 = 9.5.', { hint: 'The answer can be a decimal.' }),
          mcq('w4m-data-cp2', 'Which probability is the same as an even chance?', ['1/2', '0', '1', '1/6'], 0, 'An even chance is halfway between 0 and 1, which is 1/2.'),
          num('w4m-data-cp3', 'Find the range of 4, 11, 7, 14 and 9.', 10, 'Largest 14 minus smallest 4 gives 10.'),
          mcq('w4m-data-cp4', 'A bag has 3 red and 2 blue counters. What is the probability of picking a red counter at random?', ['3/5', '2/5', '3/2', '1/3'], 0, 'There are 5 counters in total and 3 are red, so the probability is 3/5.'),
          mcq('w4m-data-cp5', 'What is the probability of rolling a number greater than 4 on a fair six-sided die?', ['1/3', '1/2', '2/3', '1/6'], 0, 'The numbers greater than 4 are 5 and 6, so 2 out of 6 outcomes: 2/6 = 1/3.'),
        ],
      },
      booster: [
        num('w4m-data-b1', 'Find the mean of 4 and 8.', 6, 'Add: 4 + 8 = 12. Divide by 2: 12 ÷ 2 = 6.'),
        mcq('w4m-data-b2', 'The probability of a certain event is…', ['1', '0', '1/2', '100'], 0, 'A certain event always happens, so its probability is 1.'),
        fill('w4m-data-b3', 'Find the range of 3, 10 and 6.', 'Range = [[1]]', [['7']], 'Largest 10 minus smallest 3 gives 7.'),
      ],
    },
  ],
});

export const walesPs2Maths: Course = course({
  id: 'wales-ps2-maths',
  nation: 'wales',
  stageId: 'wales-ps2',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Progression Step 2',
  subtitle: 'Curriculum for Wales · PS2',
  group: 'Mathematics and Numeracy',
  description: 'Number skills for early primary learners, mapped to the Curriculum for Wales Mathematics and Numeracy AoLE.',
  tutorId: 'felix',
  yearHint: 'PS2 · suggested Years 1–3',
  sources: [CFW_SOURCE],
  topics: [
    mt('wales-ps2-counting', 'Counting and place value', 'Number', ['Count forwards and backwards in equal steps.', 'Understand place value in two-digit and three-digit numbers.'], { yearHint: 'PS2', kind: 'statutory' }),
    mt('wales-ps2-add-sub', 'Addition and subtraction', 'Number', ['Recall and use addition and subtraction facts.', 'Use mental and written strategies to add and subtract.'], { yearHint: 'PS2', kind: 'statutory' }),
    mt('wales-ps2-multiply', 'Multiplication and division', 'Number', ['Understand multiplication as repeated addition and equal groups.', 'Recall simple multiplication facts.'], { yearHint: 'PS2', kind: 'statutory' }),
    mt('wales-ps2-shape', 'Shape, measures and data', 'Geometry and data', ['Recognise and describe everyday 2D and 3D shapes.', 'Measure and compare lengths, masses and capacities.'], { yearHint: 'PS2', kind: 'statutory' }),
  ],
});

export const walesPs3Maths: Course = course({
  id: 'wales-ps3-maths',
  nation: 'wales',
  stageId: 'wales-ps3',
  subjectId: 'maths',
  title: 'Mathematics and Numeracy — Progression Step 3',
  subtitle: 'Curriculum for Wales · PS3',
  group: 'Mathematics and Numeracy',
  description: 'Upper primary number, geometry and data, mapped to the Curriculum for Wales Mathematics and Numeracy AoLE.',
  tutorId: 'felix',
  yearHint: 'PS3 · suggested Years 4–6',
  sources: [CFW_SOURCE],
  topics: [
    mt('wales-ps3-place-value', 'Place value and decimals', 'Number', ['Read, write and compare numbers with up to two decimal places.', 'Round numbers to the nearest whole number or decimal place.'], { yearHint: 'PS3', kind: 'statutory' }),
    mt('wales-ps3-fractions', 'Fractions, decimals and percentages', 'Number', ['Develop an understanding of fractions as parts of a whole.', 'Find simple equivalent fractions and percentages.'], { yearHint: 'PS3', kind: 'statutory' }),
    mt('wales-ps3-four-ops', 'The four operations', 'Number', ['Use efficient written methods for all four operations.', 'Solve multi-step problems using reasoning.'], { yearHint: 'PS3', kind: 'statutory' }),
    mt('wales-ps3-ratio', 'Ratio, proportion and algebra', 'Algebra and multiplicative reasoning', ['Begin to use ratio and proportion in simple contexts.', 'Explore number patterns and sequences.'], { yearHint: 'PS3', kind: 'statutory' }),
    mt('wales-ps3-geometry', 'Geometry, measures and data', 'Geometry and data', ['Calculate perimeter and area of simple shapes.', 'Interpret and present data in tables, charts and graphs.'], { yearHint: 'PS3', kind: 'statutory' }),
  ],
});

export const walesPs5Maths: Course = course({
  id: 'wales-ps5-maths',
  nation: 'wales',
  stageId: 'wales-ps5',
  subjectId: 'maths',
  title: 'GCSE Mathematics and Numeracy (Double Award)',
  subtitle: 'Progression Step 5 · WJEC made-for-Wales qualification',
  group: 'Mathematics and Numeracy',
  description: 'Mapped to the WJEC made-for-Wales GCSE Mathematics and Numeracy (Double Award). Lessons are in development.',
  tutorId: 'felix',
  qualification: 'gcse',
  specs: ['wjec-gcse-maths-numeracy'],
  yearHint: 'PS5 · suggested Years 10–11',
  sources: ['https://www.wjec.co.uk/qualifications/gcse-mathematics-and-numeracy-double-award-teaching-from-2025'],
  topics: [
    mt('wales-ps5-number', 'Number and finance', 'Number', ['Use number skills in financial and real-life contexts.', 'Calculate with percentages, fractions and decimals.'], { yearHint: 'PS5' }),
    mt('wales-ps5-algebra', 'Algebra and sequences', 'Algebra', ['Simplify expressions and solve equations.', 'Recognise and use sequences and graphs.'], { yearHint: 'PS5' }),
    mt('wales-ps5-geometry', 'Geometry and measurement', 'Geometry', ['Use angle facts and trigonometry in 2D and 3D shapes.', 'Calculate area, surface area and volume.'], { yearHint: 'PS5' }),
    mt('wales-ps5-stats', 'Statistics and probability', 'Statistics and probability', ['Interpret and compare data sets.', 'Calculate and estimate probabilities.'], { yearHint: 'PS5' }),
  ],
});
