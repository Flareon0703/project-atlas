import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul, vocab } from '../builders';
import type { TopicExpansion } from './types';

/** A-Level courses for England post-16: mathematics, biology, chemistry and physics. */
export const expE9: TopicExpansion[] = [
  {
    courseId: 'eng-post16-maths',
    topic: {
      id: 'p16-maths-pure1',
      title: 'Pure mathematics: algebra, functions and graphs',
      strand: 'Pure',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'A-Level pure maths toolkit: indices and surds, quadratics, coordinate geometry, graph transformations, sequences and the binomial expansion.',
      objectives: [
        'Use indices, surds, quadratics, coordinate geometry and graph transformations.',
        'Work with sequences, series and the binomial expansion.',
      ],
      lessons: [
        {
          id: 'xl-p16-maths-pure1',
          title: 'Core algebra and graph skills',
          subtitle: 'Indices, surds, quadratics and transformations',
          objective: 'Use index laws and surds, complete the square, find discriminants, use coordinate geometry and graph transformations, and apply sequence and binomial formulas.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Surd', meaning: 'A root that cannot be written as a whole number, for example √2.' },
            { term: 'Discriminant', meaning: 'The value b² − 4ac, which tells you how many real roots a quadratic has.' },
            { term: 'Binomial expansion', meaning: 'A way to expand (a + b)^n using the binomial coefficients.' },
          ],
          flashcards: [
            fc('What is the discriminant of a quadratic?', 'b² − 4ac, which shows how many real roots it has.'),
            fc('Simplify √50.', '5√2, because 50 = 25 × 2 and √25 = 5.'),
          ],
          pages: [
            pg('p16-maths-pure1-1', 'teach', 'Indices, surds and quadratics', {
              tutorLine: 'Hi, I’m Felix. Let us build your A-Level algebra toolkit step by step.',
              blocks: [
                p('A-Level pure mathematics builds on GCSE algebra. Two rules for **indices** are used constantly: when you multiply powers of the same base you add the indices, and when you divide you subtract them. A **surd** is a root that cannot be simplified to a whole number, such as √2. Simplify surds by finding square factors: √50 = √(25 × 2) = 5√2. To rationalise a denominator, multiply top and bottom by the surd, so 1/√2 = √2/2.'),
                table(['Index law', 'Example'], [
                  ['a^m × a^n = a^(m+n)', '2³ × 2⁴ = 2⁷'],
                  ['a^m ÷ a^n = a^(m−n)', '5⁶ ÷ 5² = 5⁴'],
                  ['(a^m)^n = a^(mn)', '(3²)³ = 3⁶'],
                  ['a^0 = 1 and a^(−n) = 1/a^n', '2^0 = 1 and 2^(−3) = 1/8'],
                  ['√(ab) = √a × √b', '√50 = 5√2'],
                ]),
                p('**Quadratics** can be solved by factorising, by completing the square or by using the formula. Completing the square rewrites x² + bx + c as (x + b/2)² + c − (b/2)². The **discriminant** b² − 4ac tells you how many real roots there are: a positive value means two, zero means one repeated root, and a negative value means no real roots.'),
                ul(['Coordinate geometry: gradient = (y₂ − y₁) ÷ (x₂ − x₁); the midpoint is the average of the two points; perpendicular gradients multiply to −1.', 'Graph transformations: y = f(x) + a moves the graph up by a; y = f(x + a) moves it left by a; y = af(x) stretches it vertically by factor a.', 'Arithmetic sequence: nth term = a + (n − 1)d.', 'Binomial expansion: (1 + x)^n = 1 + nx + n(n − 1)/2 × x² + …']),
                key('Add indices when multiplying powers and subtract when dividing. Complete the square to find turning points, and use the discriminant to count real roots.', 'Remember'),
              ],
            }),
            pg('p16-maths-pure1-2', 'example', 'Worked examples', {
              blocks: [
                eg('Simplify (3 + √2)(3 − √2)', ['This is the difference of two squares: (3)² − (√2)².', '9 − 2 = 7.', 'The surds cancel, leaving a whole number.'], '7'),
                eg('Solve x² − 6x + 2 = 0 by completing the square', ['Write x² − 6x as (x − 3)² − 9.', 'So the equation becomes (x − 3)² − 9 + 2 = 0.', '(x − 3)² = 7.', 'Take square roots: x − 3 = ±√7, so x = 3 ± √7.'], 'x = 3 ± √7 (about 5.65 or 0.35)'),
                tip('If a question asks for an exact answer, leave surds and fractions in the answer. Do not round.', 'Exact answers'),
              ],
            }),
            pg('p16-maths-pure1-3', 'practice', 'Your turn', {
              tutorLine: 'Have a go at these. Show your reasoning before you choose an answer.',
              questions: [
                mcq('xq-p16-maths-pure1-p1', 'Simplify 2³ × 2⁴.', ['2¹²', '2⁷', '4⁷', '4¹²'], 1, 'When you multiply powers of the same base, add the indices: 3 + 4 = 7, so the answer is 2⁷.'),
                fill('xq-p16-maths-pure1-p2', 'Write √50 in the form a√2. The value of a is [[1]].', [['5']], '√50 = √(25 × 2) = √25 × √2 = 5√2, so a = 5.'),
                num('xq-p16-maths-pure1-p3', 'Solve x² − 5x + 6 = 0. What is the larger root?', 3, 'Factorise: (x − 2)(x − 3) = 0, so x = 2 or x = 3. The larger root is 3.', { hint: 'Look for two numbers that multiply to 6 and add to −5.' }),
              ],
            }),
            pg('p16-maths-pure1-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-maths-pure1-q1', 'What is the gradient of a line perpendicular to a line with gradient 2/3?', ['2/3', '−2/3', '3/2', '−3/2'], 3, 'Perpendicular gradients multiply to −1. The negative reciprocal of 2/3 is −3/2, because 2/3 × (−3/2) = −1.'),
                tf('xq-p16-maths-pure1-q2', 'The graph of y = f(x) + 3 has the same shape as y = f(x), moved 3 units upwards.', true, 'Adding 3 to the whole function adds 3 to every y-coordinate, so the graph translates 3 units up.'),
                fill('xq-p16-maths-pure1-q3', 'In the binomial expansion of (1 + x)⁶, the coefficient of x² is [[1]].', [['15']], 'The x² term has coefficient n(n − 1) ÷ 2 = 6 × 5 ÷ 2 = 15.'),
              ],
              blocks: [key('Index laws, surds, completing the square, the discriminant and the binomial formula are the core tools of pure algebra.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Pure mathematics: algebra, functions and graphs',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-maths-pure1-c1', 'What is the discriminant of x² + 4x + 7?', ['−12', '12', '44', '−44'], 0, 'b² − 4ac = 4² − 4 × 1 × 7 = 16 − 28 = −12. A negative discriminant means the equation has no real roots.'),
          tf('xq-p16-maths-pure1-c2', '√12 can be simplified to 2√3.', true, '√12 = √(4 × 3) = √4 × √3 = 2√3.'),
          match('xq-p16-maths-pure1-c3', 'Match each expression to its value.', ['3⁰', '2⁻³', '(√5)²'], ['5', '1/8', '1'], [2, 1, 0], 'Any non-zero number to the power 0 is 1. 2⁻³ = 1/2³ = 1/8. The square of √5 is 5.'),
          num('xq-p16-maths-pure1-c4', 'Find the 10th term of the arithmetic sequence 4, 7, 10, 13, …', 31, 'a = 4 and d = 3. nth term = a + (n − 1)d = 4 + 9 × 3 = 31.', { hint: 'Use a + (n − 1)d with n = 10.' }),
        ],
      },
      booster: [
        mcq('xq-p16-maths-pure1-b1', 'Simplify √18.', ['3√2', '2√3', '9√2', '6√2'], 0, '√18 = √(9 × 2) = √9 × √2 = 3√2.'),
        fill('xq-p16-maths-pure1-b2', 'Expand (x + 5)² = x² + [[1]]x + 25.', [['10']], 'Using (a + b)² = a² + 2ab + b² gives x² + 10x + 25, so the missing number is 10.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-maths',
    topic: {
      id: 'p16-maths-pure2',
      title: 'Pure mathematics: calculus, trigonometry and vectors',
      strand: 'Pure',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Differentiation, integration, trigonometry, logarithms, exponentials and vectors, with worked examples and exam-style practice questions.',
      objectives: [
        'Differentiate and integrate a range of functions.',
        'Use trigonometry, logarithms, exponentials and vectors.',
      ],
      lessons: [
        {
          id: 'xl-p16-maths-pure2',
          title: 'Calculus, trigonometry and vectors',
          subtitle: 'Gradients, areas, identities and magnitude',
          objective: 'Differentiate and integrate powers, exponentials and logarithms, use trigonometric identities, and find the magnitude of a vector.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Derivative', meaning: 'The gradient of a curve at a point, written dy/dx or f′(x).' },
            { term: 'Definite integral', meaning: 'The area under a curve between two limits, found by integration.' },
            { term: 'Vector', meaning: 'A quantity with size (magnitude) and direction.' },
          ],
          flashcards: [
            fc('Differentiate y = x³.', 'dy/dx = 3x².'),
            fc('What is sin²θ + cos²θ equal to?', '1, for every angle θ.'),
          ],
          pages: [
            pg('p16-maths-pure2-1', 'teach', 'Calculus, trig and vectors', {
              tutorLine: 'I’m Felix. Calculus looks strange at first, but it follows a small set of rules.',
              blocks: [
                p('**Calculus** starts with the power rule: to differentiate x^n, multiply by the power and subtract one. For example, y = 3x⁴ − 2x + 5 has derivative dy/dx = 12x³ − 2. The gradient of the curve at any point is the value of dy/dx there. At a **stationary point** dy/dx = 0; the second derivative tells you whether it is a maximum or a minimum.'),
                p('**Integration** is the reverse of differentiation: ∫ x^n dx = x^(n+1)/(n + 1) + C for n ≠ −1. A definite integral gives the area between the curve and the x-axis: evaluate the antiderivative at the upper and lower limits and subtract. For example, ∫₀³ 2x dx = [x²]₀³ = 9 − 0 = 9.'),
                ul(['Differentiating: x^n → nx^(n−1); eˣ → eˣ; ln x → 1/x; sin x → cos x; cos x → −sin x.', 'Integrating: ∫ eˣ dx = eˣ + C; ∫ (1/x) dx = ln |x| + C.', 'Trigonometry: sin²θ + cos²θ = 1; sin θ = cos(90° − θ); exact values for 0°, 30°, 45°, 60° and 90°.', 'Vectors: add them component by component; the magnitude of ai + bj is √(a² + b²).']),
                key('Differentiate to find gradients and stationary points. Integrate to reverse the process and to find areas.', 'Remember'),
              ],
            }),
            pg('p16-maths-pure2-2', 'example', 'Worked examples', {
              blocks: [
                eg('Differentiate y = 3x⁴ − 2x + 5', ['Multiply the coefficient by the power for each term: 4 × 3x^(4−1) = 12x³.', 'For −2x, the derivative is −2.', 'The constant 5 differentiates to 0.', 'So dy/dx = 12x³ − 2.'], 'dy/dx = 12x³ − 2'),
                eg('Find the magnitude of the vector 3i + 4j', ['Magnitude = √(a² + b²).', 'Substitute a = 3 and b = 4: √(3² + 4²) = √(9 + 16).', '√25 = 5.'], '5'),
                tip('Check each integration by differentiating your answer: it should return the original function.', 'Check yourself'),
              ],
            }),
            pg('p16-maths-pure2-3', 'practice', 'Your turn', {
              tutorLine: 'Try these three questions. Work them out on paper first.',
              questions: [
                mcq('xq-p16-maths-pure2-p1', 'Differentiate y = x³ with respect to x.', ['x²/3', '3x²', '3x⁴/4', 'x²'], 1, 'Power rule: multiply by the power (3) and subtract one from the power, giving 3x².'),
                fill('xq-p16-maths-pure2-p2', '∫ 4x³ dx = x⁴ + C, where C is the constant of [[1]].', [['integration']], 'The antiderivative of 4x³ is x⁴. For an indefinite integral you always add the constant of integration C.'),
                num('xq-p16-maths-pure2-p3', 'The curve y = x² − 4x has a stationary point where dy/dx = 0. Find the x-coordinate of the stationary point.', 2, 'dy/dx = 2x − 4. Setting 2x − 4 = 0 gives x = 2.', { hint: 'Differentiate first, then set the derivative equal to zero.' }),
              ],
            }),
            pg('p16-maths-pure2-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-maths-pure2-q1', 'What is the value of the definite integral ∫₀³ 2x dx?', ['6', '9', '18', '3'], 1, 'The antiderivative of 2x is x². Evaluating from 0 to 3 gives 3² − 0² = 9 − 0 = 9.'),
                fill('xq-p16-maths-pure2-q2', 'Given sin θ = 0.6 and θ is acute, cos θ = [[1]].', [['0.8']], 'Using sin²θ + cos²θ = 1: cos²θ = 1 − 0.36 = 0.64, so cos θ = 0.8. It is positive because θ is acute.'),
                tf('xq-p16-maths-pure2-q3', 'The derivative of eˣ is eˣ.', true, 'The exponential function eˣ is its own derivative: d(eˣ)/dx = eˣ.'),
              ],
              blocks: [key('Power rule for gradients, reverse power rule for areas, sin²θ + cos²θ = 1, and √(a² + b²) for vector magnitude.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Pure mathematics: calculus, trigonometry and vectors',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-maths-pure2-c1', 'What is the derivative of ln x?', ['x', '1/x', 'eˣ', 'ln x / x'], 1, 'The natural logarithm differentiates to 1/x, so d(ln x)/dx = 1/x for x > 0.'),
          order('xq-p16-maths-pure2-c2', 'Put these steps in order to find the area between y = 3x², the x-axis, x = 0 and x = 2.', ['Evaluate x³ at x = 2 and at x = 0', 'Write the definite integral ∫₀² 3x² dx', 'Find the antiderivative x³', 'Subtract the lower value from the upper value'], [1, 2, 0, 3], 'First write the integral, then find the antiderivative x³, evaluate it at 2 and 0 to get 8 and 0, and subtract to get an area of 8.'),
          num('xq-p16-maths-pure2-c3', 'Find the y-coordinate of the stationary point of y = x² − 6x + 5.', -4, 'dy/dx = 2x − 6 = 0 gives x = 3. Substituting: y = 3² − 6 × 3 + 5 = 9 − 18 + 5 = −4.', { hint: 'Find the x-coordinate first, then substitute it into the original equation.' }),
          match('xq-p16-maths-pure2-c4', 'Match each function to its derivative.', ['f(x) = 5x', 'f(x) = x⁴', 'f(x) = 6'], ['4x³', '0', '5'], [2, 0, 1], 'The derivative of 5x is 5. The derivative of x⁴ is 4x³. The derivative of a constant is 0.'),
        ],
      },
      booster: [
        mcq('xq-p16-maths-pure2-b1', 'What is ∫ 1 dx?', ['0', 'x + C', '1 + C', 'x² + C'], 1, 'The antiderivative of 1 is x, plus the constant of integration C, because the derivative of x is 1.'),
        fill('xq-p16-maths-pure2-b2', 'A vector has components 3i + 4j. Its magnitude is [[1]].', [['5']], 'Magnitude = √(3² + 4²) = √(9 + 16) = √25 = 5.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-maths',
    topic: {
      id: 'p16-maths-applied',
      title: 'Statistics and mechanics',
      strand: 'Applied',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Statistics, probability, kinematics and Newton’s laws: analyse data, calculate probabilities and solve motion and force problems.',
      objectives: [
        'Analyse data, probability and distributions.',
        'Apply kinematics, forces and Newton’s laws.',
      ],
      lessons: [
        {
          id: 'xl-p16-maths-applied',
          title: 'Applied maths: data, chance and motion',
          subtitle: 'Statistics, probability and SUVAT',
          objective: 'Calculate means and probabilities, and solve constant-acceleration motion and force problems using SUVAT and F = ma.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Kinematics', meaning: 'The study of motion using displacement, velocity and acceleration.' },
            { term: 'Independent events', meaning: 'Events where one does not affect the probability of the other.' },
            { term: 'Standard deviation', meaning: 'A measure of how spread out a set of data is around the mean.' },
          ],
          flashcards: [
            fc('State the formula for Newton’s second law.', 'F = ma: resultant force equals mass times acceleration.'),
            fc('Two independent events have probability 0.5 and 0.4. What is the probability both happen?', '0.5 × 0.4 = 0.2.'),
          ],
          pages: [
            pg('p16-maths-applied-1', 'teach', 'Data, probability and motion', {
              tutorLine: 'I’m Felix. Let us see how maths describes data, chance and motion.',
              blocks: [
                p('**Statistics** help you describe data. The mean is the sum of the values divided by how many there are. The **standard deviation** measures spread: a small value means the data are close to the mean. On a scatter graph, correlation describes the strength of a relationship, but correlation alone does not prove that one variable causes the other.'),
                p('**Probability**: for independent events, multiply: P(A and B) = P(A) × P(B). For mutually exclusive events (they cannot happen together), add: P(A or B) = P(A) + P(B). For a conditional probability, P(A given B) = P(A and B) ÷ P(B).'),
                ul(['SUVAT for constant acceleration: v = u + at, s = ut + ½at², v² = u² + 2as.', 'Newton’s second law: resultant force F = ma, with force in newtons, mass in kilograms and acceleration in m/s².', 'Weight is the force of gravity: W = mg, using g ≈ 9.8 m/s².', 'Resolve a force F at angle θ to the horizontal into F cos θ horizontally and F sin θ vertically.']),
                key('Use SUVAT only when acceleration is constant. For independent events multiply probabilities; for mutually exclusive events add them.', 'Remember'),
              ],
            }),
            pg('p16-maths-applied-2', 'example', 'Worked examples', {
              blocks: [
                eg('A car starts from rest and accelerates at 2 m/s² for 5 s. Find its final velocity and the distance travelled.', ['List what you know: u = 0, a = 2 m/s², t = 5 s.', 'Final velocity: v = u + at = 0 + 2 × 5 = 10 m/s.', 'Distance: s = ut + ½at² = 0 × 5 + ½ × 2 × 5².', '½ × 2 × 25 = 25 m.'], 'v = 10 m/s and s = 25 m'),
                eg('A fair die is rolled twice. Find the probability that both rolls are even.', ['On one roll, 2, 4 and 6 are even, so P(even) = 3/6 = 1/2.', 'The two rolls are independent events.', 'Multiply: P(both even) = 1/2 × 1/2.'], '1/4'),
                tip('Always write down u, v, a, s and t before choosing an equation. Each SUVAT equation leaves out one quantity.', 'SUVAT tip'),
              ],
            }),
            pg('p16-maths-applied-3', 'practice', 'Your turn', {
              tutorLine: 'Try these. Draw a quick sketch of the motion or the data before you calculate.',
              questions: [
                num('xq-p16-maths-applied-p1', 'A trolley of mass 4 kg accelerates at 3 m/s². Find the resultant force in newtons.', 12, 'Use F = ma: F = 4 × 3 = 12 N.', { unit: 'N', hint: 'Resultant force = mass × acceleration.' }),
                mcq('xq-p16-maths-applied-p2', 'The probability of rain on each of two independent days is 0.3. What is the probability that it rains on both days?', ['0.03', '0.6', '0.3', '0.09'], 3, 'For independent events multiply the probabilities: 0.3 × 0.3 = 0.09.'),
                fill('xq-p16-maths-applied-p3', 'The mean of 4, 6, 8 and 10 is [[1]].', [['7']], 'Add the values: 4 + 6 + 8 + 10 = 28. Divide by the 4 values: 28 ÷ 4 = 7.'),
              ],
            }),
            pg('p16-maths-applied-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-maths-applied-q1', 'A car accelerates from 4 m/s to 12 m/s in 4 s. What is its acceleration?', ['1 m/s²', '8 m/s²', '2 m/s²', '4 m/s²'], 2, 'a = (v − u) ÷ t = (12 − 4) ÷ 4 = 8 ÷ 4 = 2 m/s².'),
                num('xq-p16-maths-applied-q2', 'A car starts from rest and accelerates at 3 m/s² for 4 s. How far does it travel, in metres?', 24, 's = ut + ½at² = 0 + ½ × 3 × 4² = ½ × 3 × 16 = 24 m.', { unit: 'm', hint: 'Use s = ut + ½at² with u = 0.' }),
                tf('xq-p16-maths-applied-q3', 'A strong correlation between two variables proves that one causes the other.', false, 'Correlation does not prove causation. A third factor could affect both variables.'),
              ],
              blocks: [key('Use F = ma and the SUVAT equations for motion, and add or multiply probabilities to suit the events.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Statistics and mechanics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-maths-applied-c1', 'Newton’s second law is F = ma. What resultant force is needed to accelerate a 5 kg mass at 2 m/s²?', ['2.5 N', '7 N', '10 N', '20 N'], 2, 'F = ma = 5 × 2 = 10 N.'),
          order('xq-p16-maths-applied-c2', 'Put these steps in order to find the final speed of a ball dropped from rest that falls 45 m with acceleration 10 m/s².', ['Use v² = u² + 2as', 'State u = 0, a = 10 m/s² and s = 45 m', 'Substitute: v² = 0 + 2 × 10 × 45 = 900', 'Take the square root: v = 30 m/s'], [1, 0, 2, 3], 'First list the quantities, then choose v² = u² + 2as, substitute to get 900, and take the square root to get 30 m/s.'),
          fill('xq-p16-maths-applied-c3', 'Two events A and B are mutually exclusive with P(A) = 0.2 and P(B) = 0.5. P(A or B) = [[1]].', [['0.7']], 'For mutually exclusive events add the probabilities: 0.2 + 0.5 = 0.7.'),
          match('xq-p16-maths-applied-c4', 'Match each term to its meaning.', ['Standard deviation', 'Mutually exclusive', 'Resultant force'], ['A single force with the same effect as all the forces together', 'Cannot happen at the same time', 'A measure of how spread out the data are'], [2, 1, 0], 'Standard deviation measures spread. Mutually exclusive events cannot happen at the same time. The resultant force is the single force that has the same effect as all the forces combined.'),
        ],
      },
      booster: [
        mcq('xq-p16-maths-applied-b1', 'A cyclist travels at a constant speed of 6 m/s for 10 s. How far does the cyclist travel?', ['16 m', '60 m', '0.6 m', '6 m'], 1, 'At constant speed, distance = speed × time = 6 × 10 = 60 m.'),
        fill('xq-p16-maths-applied-b2', 'For any event A, P(A) + P(not A) = [[1]].', [['1']], 'An event either happens or it does not, so the two probabilities always add up to 1.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-biology',
    topic: {
      id: 'p16-bio-cells',
      title: 'Cells, biological molecules and exchange',
      strand: 'Cells and organisms',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Biological molecules, eukaryotic and prokaryotic cell structure, transport across membranes and exchange surfaces.',
      objectives: ['Describe biological molecules, cell structure, transport and exchange surfaces.'],
      lessons: [
        {
          id: 'xl-p16-bio-cells',
          title: 'Molecules, cells and exchange',
          subtitle: 'From amino acids to alveoli',
          objective: 'Describe carbohydrates, lipids, proteins and nucleic acids, compare eukaryotic and prokaryotic cells, and explain diffusion, osmosis, active transport and exchange surfaces.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Monomer', meaning: 'A small molecule that joins with others to make a polymer.' },
            { term: 'Eukaryotic cell', meaning: 'A cell with a nucleus and membrane-bound organelles.' },
            { term: 'Water potential', meaning: 'The tendency of water to move from one region to another; pure water has the highest water potential.' },
          ],
          flashcards: [
            fc('Which monomers join to form a protein?', 'Amino acids, linked by peptide bonds.'),
            fc('Name three features that make an exchange surface efficient.', 'Large surface area, short diffusion distance and a good blood supply.'),
          ],
          pages: [
            pg('p16-bio-cells-1', 'teach', 'Molecules, cells and transport', {
              tutorLine: 'I’m Ivy. Let us start with the molecules and cells that every living thing is built from.',
              blocks: [
                p('**Biological molecules** are built from smaller units. Carbohydrates include sugars such as glucose and polymers such as starch (in plants), glycogen (in animals) and cellulose (in plant cell walls). **Lipids** are made of glycerol joined to fatty acids; **phospholipids** have a phosphate group and form cell membranes. **Proteins** are chains of amino acids joined by peptide bonds, and **enzymes** are proteins that speed up reactions. DNA and RNA are nucleic acids made of nucleotides.'),
                vocab([['Monomer', 'A small unit that joins with others to make a polymer.'], ['Eukaryotic cell', 'A cell with a nucleus and membrane-bound organelles.'], ['Osmosis', 'The movement of water across a partially permeable membrane from higher to lower water potential.']]),
                p('**Cells**: eukaryotic cells (plants, animals and fungi) have a nucleus, mitochondria, ribosomes and membrane-bound organelles. Prokaryotic cells (bacteria) are much smaller and have no nucleus: their DNA is a circular loop, and they may have plasmids. To find **magnification**, divide the image size by the actual size, both in the same unit.'),
                p('**Transport and exchange**: diffusion is the passive movement of particles from high to low concentration. Osmosis is the diffusion of water across a partially permeable membrane from higher to lower water potential. Active transport moves substances against a concentration gradient using energy from ATP. Efficient exchange surfaces, such as alveoli and villi, have a large surface area, thin walls, a good blood supply and good ventilation.'),
                key('Cells exchange materials by diffusion, osmosis and active transport. Exchange surfaces are thin, well supplied and have a large area to speed up diffusion.', 'Remember'),
              ],
            }),
            pg('p16-bio-cells-2', 'example', 'Worked examples', {
              blocks: [
                eg('A cell is 0.02 mm long. In a photograph it measures 16 mm long. Find the magnification.', ['Magnification = image size ÷ actual size.', 'Both are in millimetres, so no conversion is needed.', 'Magnification = 16 ÷ 0.02 = 800.'], '×800'),
                eg('Compare the surface area to volume ratio of cubes with sides 1 cm and 2 cm.', ['1 cm cube: surface area = 6 × 1² = 6 cm². Volume = 1³ = 1 cm³. Ratio = 6 ÷ 1 = 6.', '2 cm cube: surface area = 6 × 2² = 24 cm². Volume = 2³ = 8 cm³. Ratio = 24 ÷ 8 = 3.', 'The smaller cube has the larger surface area to volume ratio.'], '6 : 1 compared with 3 : 1'),
                tip('Convert the actual size to the same unit as the image, often micrometres (1 mm = 1000 µm), before dividing.', 'Magnification tip'),
              ],
            }),
            pg('p16-bio-cells-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on molecules, cells and transport.',
              questions: [
                mcq('xq-p16-bio-cells-p1', 'Which organelle contains most of the DNA in a eukaryotic cell and controls the cell’s activities?', ['Ribosome', 'Nucleus', 'Golgi apparatus', 'Cell membrane'], 1, 'The nucleus contains most of the cell’s DNA and controls which proteins the cell makes.'),
                tf('xq-p16-bio-cells-p2', 'Prokaryotic cells contain a nucleus.', false, 'Prokaryotic cells have no nucleus. Their DNA is a circular loop in the cytoplasm.'),
                fill('xq-p16-bio-cells-p3', 'The monomers that join together to form proteins are called [[1]].', [['amino acids', 'amino acid']], 'Amino acids are the monomers of proteins; they are joined by peptide bonds.'),
              ],
            }),
            pg('p16-bio-cells-4', 'quiz', 'Check and recap', {
              questions: [
                match('xq-p16-bio-cells-q1', 'Match each biological molecule to its building block.', ['Starch', 'Protein', 'Triglyceride'], ['Amino acids', 'Glycerol and three fatty acids', 'Glucose'], [2, 0, 1], 'Starch is a polymer of glucose. Proteins are polymers of amino acids. Triglycerides are made of glycerol joined to three fatty acids.'),
                mcq('xq-p16-bio-cells-q2', 'A cube has sides of 1 cm and another cube has sides of 3 cm. Which statement about their surface area to volume ratios is correct?', ['The 1 cm cube has the larger surface area to volume ratio', 'The 3 cm cube has the larger surface area to volume ratio', 'Both cubes have the same surface area to volume ratio', 'The ratios cannot be compared'], 0, 'The 1 cm cube has ratio 6 ÷ 1 = 6. The 3 cm cube has ratio 54 ÷ 27 = 2. Smaller objects have a larger surface area to volume ratio.'),
                fill('xq-p16-bio-cells-q3', 'The movement of water across a partially permeable membrane from a region of higher water potential to lower water potential is called [[1]].', [['osmosis']], 'This is the definition of osmosis. Water moves down a water potential gradient through a partially permeable membrane.'),
              ],
              blocks: [key('Molecules are built from monomers. Prokaryotes have no nucleus. Diffusion, osmosis and active transport move substances into and out of cells.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cells, biological molecules and exchange',
        passMark: 70,
        minutes: 5,
        questions: [
          multi('xq-p16-bio-cells-c1', 'Which features increase the rate of diffusion across an exchange surface?', ['Large surface area', 'Thick walls', 'Short diffusion distance', 'A good blood supply'], [0, 2, 3], 'A large surface area, a short diffusion distance and a good blood supply all speed up diffusion. Thick walls would slow diffusion down.'),
          num('xq-p16-bio-cells-c2', 'A cell is 0.02 mm long and its image is 60 mm long. What is the magnification?', 3000, 'Magnification = image size ÷ actual size = 60 ÷ 0.02 = 3000.', { hint: 'Divide the image size by the actual size, in the same unit.' }),
          tf('xq-p16-bio-cells-c3', 'Active transport needs energy from ATP and can move substances against their concentration gradient.', true, 'Active transport uses ATP to move substances against a concentration gradient, for example mineral ions into root hair cells.'),
          mcq('xq-p16-bio-cells-c4', 'Which structure is found in plant cells but NOT in animal cells?', ['Mitochondria', 'Ribosomes', 'Cell wall', 'Cell membrane'], 2, 'Plant cells have a cell wall made of cellulose. Animal cells have no cell wall, although both cell types have mitochondria, ribosomes and a cell membrane.'),
        ],
      },
      booster: [
        mcq('xq-p16-bio-cells-b1', 'Which molecules form the main structure of cell membranes?', ['Proteins', 'Phospholipids', 'Starch', 'Nucleotides'], 1, 'Cell membranes are phospholipid bilayers, with proteins embedded in them.'),
        fill('xq-p16-bio-cells-b2', 'Cellulose, starch and glycogen are all polymers of the sugar [[1]].', [['glucose']], 'All three are made from glucose monomers joined in different ways.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-biology',
    topic: {
      id: 'p16-bio-genetics',
      title: 'Genetics, variation and ecosystems',
      strand: 'Genetics and ecology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'DNA, protein synthesis, inheritance, natural selection and energy flow through ecosystems.',
      objectives: ['Explain DNA, gene expression, inheritance, evolution and ecosystems.'],
      lessons: [
        {
          id: 'xl-p16-bio-genetics',
          title: 'DNA, inheritance and ecosystems',
          subtitle: 'From genes to food chains',
          objective: 'Describe DNA and protein synthesis, predict the outcome of a monohybrid cross, and explain natural selection and energy transfer in ecosystems.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Gene', meaning: 'A section of DNA that codes for a protein.' },
            { term: 'Allele', meaning: 'One of the different versions of a gene.' },
            { term: 'Trophic level', meaning: 'A feeding position in a food chain, such as producer or primary consumer.' },
          ],
          flashcards: [
            fc('What is transcription?', 'Making messenger RNA from a DNA template in the nucleus.'),
            fc('In a Tt × Tt cross, what fraction of offspring show the recessive phenotype?', 'One quarter (1/4).'),
          ],
          pages: [
            pg('p16-bio-genetics-1', 'teach', 'Genes, inheritance and ecosystems', {
              tutorLine: 'I’m Ivy. Today we follow information from DNA all the way to whole ecosystems.',
              blocks: [
                p('**DNA** is a double helix of nucleotides. Each nucleotide has a sugar (deoxyribose), a phosphate group and a base: adenine (A), thymine (T), cytosine (C) or guanine (G). Bases pair in a fixed way: A with T, and C with G. A **gene** is a section of DNA that codes for a protein. In **transcription**, DNA is copied into messenger RNA in the nucleus. In **translation**, ribosomes read the mRNA and transfer RNA brings amino acids to build the protein. A **mutation** is a change in the base sequence and can alter the protein, creating genetic variation.'),
                p('**Inheritance**: the genotype is the set of alleles an organism has; the phenotype is its observable characteristics. A dominant allele is expressed even when only one copy is present. In a monohybrid cross between two heterozygous parents (Tt × Tt), the expected genotypes are 1 TT : 2 Tt : 1 tt, so 3 out of 4 offspring show the dominant phenotype.'),
                ul(['Natural selection: variation exists in a population; a selection pressure favours some variants; those individuals survive and reproduce more; advantageous alleles become more common over generations.', 'Ecosystems: energy enters as sunlight and flows through trophic levels (producers, primary, secondary and tertiary consumers). Only about 10% passes to the next level; the rest is lost in respiration, movement and waste.', 'Meiosis creates variation through crossing over and independent assortment of chromosomes.']),
                key('A pairs with T and C with G. Transcription makes mRNA; translation builds protein. Natural selection changes allele frequencies over generations.', 'Remember'),
              ],
            }),
            pg('p16-bio-genetics-2', 'example', 'Worked examples', {
              blocks: [
                eg('Two heterozygous tall pea plants (Tt) are crossed. Find the expected ratio of tall to short offspring.', ['Write the alleles each parent can pass on: T or t.', 'Punnett square: TT, Tt, Tt, tt.', 'TT and Tt are tall (three squares); tt is short (one square).', 'Ratio of tall to short = 3 : 1.'], '3 tall : 1 short'),
                eg('Producers in a food chain contain 50,000 kJ of energy. How much energy reaches the secondary consumers?', ['Primary consumers receive 10% of 50,000 = 5,000 kJ.', 'Secondary consumers receive 10% of 5,000 = 500 kJ.', 'The other 90% is lost at each level, mostly as heat from respiration.'], '500 kJ'),
                tip('Always draw a quick Punnett square for a genetic cross. It helps you count every outcome without missing one.', 'Punnett squares'),
              ],
            }),
            pg('p16-bio-genetics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on genes, inheritance and ecosystems.',
              questions: [
                mcq('xq-p16-bio-genetics-p1', 'In a monohybrid cross Tt × Tt, what proportion of offspring are expected to show the recessive phenotype?', ['1/2', '3/4', '1/4', 'None'], 2, 'The possible genotypes are TT, Tt, Tt and tt. Only tt shows the recessive phenotype, which is 1 out of 4.'),
                fill('xq-p16-bio-genetics-p2', 'In DNA, adenine always pairs with [[1]].', [['thymine']], 'Complementary base pairing in DNA is A with T and C with G.'),
                tf('xq-p16-bio-genetics-p3', 'Only about 10% of the energy at one trophic level is passed to the next trophic level.', true, 'Around 90% of the energy is lost, mainly as heat from respiration, so only about 10% passes on.'),
              ],
            }),
            pg('p16-bio-genetics-4', 'quiz', 'Check and recap', {
              questions: [
                match('xq-p16-bio-genetics-q1', 'Match each genetic term to its meaning.', ['Genotype', 'Phenotype', 'Allele'], ['The genetic makeup of an organism', 'Different versions of the same gene', 'The observable characteristics of an organism'], [0, 2, 1], 'Genotype is the genetic makeup, phenotype is the observable characteristics, and alleles are different versions of the same gene.'),
                mcq('xq-p16-bio-genetics-q2', 'Why is genetic variation important for natural selection?', ['It makes all organisms identical', 'It gives some individuals features better suited to the environment', 'It prevents mutations from happening', 'It stops evolution from taking place'], 1, 'Variation means some individuals have features better suited to the environment, so they survive and reproduce more, passing on those alleles.'),
                fill('xq-p16-bio-genetics-q3', 'The process where DNA is copied into messenger RNA is called [[1]].', [['transcription']], 'Transcription makes messenger RNA from a DNA template in the nucleus.'),
              ],
              blocks: [key('DNA carries genes; transcription and translation make proteins. Punnett squares predict inheritance, and natural selection changes allele frequencies.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Genetics, variation and ecosystems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-bio-genetics-c1', 'Which base pairs with guanine in DNA?', ['Adenine', 'Thymine', 'Cytosine', 'Uracil'], 2, 'Guanine pairs with cytosine. Adenine pairs with thymine.'),
          tf('xq-p16-bio-genetics-c2', 'A mutation in a gene can change the amino acid sequence of the protein it codes for.', true, 'A change in the base sequence can change the codons, so a different amino acid may be inserted and the protein may work differently.'),
          order('xq-p16-bio-genetics-c3', 'Put these steps of natural selection in order.', ['Individuals better adapted to the environment survive and reproduce more', 'There is genetic variation in a population', 'An environmental change acts as a selection pressure', 'The frequency of advantageous alleles increases over generations'], [1, 2, 0, 3], 'Variation comes first, then a selection pressure, then better-adapted individuals survive and reproduce, so advantageous alleles become more common.'),
          num('xq-p16-bio-genetics-c4', 'Producers in a food chain contain 200,000 kJ of energy. Using the 10% rule, how many kJ are passed to the primary consumers?', 20000, 'Primary consumers receive 10% of 200,000 kJ = 20,000 kJ. The 10% rule is an average, not an exact value.', { unit: 'kJ', hint: 'Find 10% of the energy in the producers.' }),
        ],
      },
      booster: [
        mcq('xq-p16-bio-genetics-b1', 'What are the sections of DNA that code for proteins called?', ['Alleles', 'Genes', 'Chromosomes', 'Codons'], 1, 'Genes are sections of DNA that code for a protein. Chromosomes are long DNA molecules that carry many genes.'),
        fill('xq-p16-bio-genetics-b2', 'In a cross TT × tt, all the offspring have the genotype Tt. These offspring are described as [[1]].', [['heterozygous']], 'Tt has two different alleles, so it is heterozygous.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-biology',
    topic: {
      id: 'p16-bio-practical',
      title: 'Practical skills and exam preparation',
      strand: 'Practical skills',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan investigations, handle apparatus and data, calculate means and percentage change, identify anomalies and evaluate methods.',
      objectives: ['Apply practical and investigative skills, data analysis and evaluation.'],
      lessons: [
        {
          id: 'xl-p16-bio-practical',
          title: 'Practical skills: data and evaluation',
          subtitle: 'Variables, repeats, anomalies and graphs',
          objective: 'Identify variables, calculate means and percentage change, deal with anomalies, and evaluate the reliability and accuracy of an investigation.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Independent variable', meaning: 'The variable the investigator changes.' },
            { term: 'Anomaly', meaning: 'A result that is clearly different from the other repeats.' },
            { term: 'Systematic error', meaning: 'An error that affects every reading in the same way, such as a balance reading too high.' },
          ],
          flashcards: [
            fc('How do you calculate the mean of repeat results?', 'Add the results and divide by the number of results.'),
            fc('What is the difference between accuracy and precision?', 'Accuracy is closeness to the true value; precision is how close repeated readings are to each other.'),
          ],
          pages: [
            pg('p16-bio-practical-1', 'teach', 'Variables, data and evaluation', {
              tutorLine: 'I’m Ivy. Good practical work is about careful measurement and honest evaluation.',
              blocks: [
                p('Every investigation has variables. The **independent variable** is the one you change; the **dependent variable** is the one you measure; **control variables** are kept constant so they do not affect the results. A control experiment is a comparison set-up with the independent variable left out.'),
                ul(['Choose apparatus with a suitable resolution and read scales to the smallest division.', 'Repeat readings and calculate a mean; leave out any anomalous result and explain why.', 'Record data in a table with clear headings and units.', 'Plot the independent variable on the x-axis and the dependent variable on the y-axis. Draw a line of best fit and use its gradient for rates.', 'Random errors are unpredictable and scatter the data. Systematic errors shift every reading in the same direction and reduce accuracy.']),
                p('When you **evaluate**, comment on reliability (were there enough repeats?), accuracy (was the method valid and were control variables held constant?), precision and the size of uncertainties. Then suggest specific improvements, such as using more repeats, a more precise instrument or a better way to control a variable.'),
                key('Identify the variables, collect repeat measurements, exclude anomalies from the mean, and comment on reliability and accuracy in every evaluation.', 'Remember'),
              ],
            }),
            pg('p16-bio-practical-2', 'example', 'Worked examples', {
              blocks: [
                eg('A student measures the mass of a potato cylinder three times: 2.4 g, 2.6 g and 2.5 g. Calculate the mean.', ['Add the values: 2.4 + 2.6 + 2.5 = 7.5 g.', 'Divide by the number of readings: 7.5 ÷ 3.', 'Mean = 2.5 g.'], '2.5 g'),
                eg('A potato cylinder has mass 10.0 g at the start. After soaking in a sugar solution its mass is 8.5 g. Calculate the percentage change.', ['Percentage change = (change ÷ original) × 100.', 'Change = 8.5 − 10.0 = −1.5 g.', '(−1.5 ÷ 10.0) × 100 = −15%.'], '−15% (a 15% decrease)'),
                tip('If one value is very different from the others, check whether there is a reason before you remove it. Never remove a value just to make the mean look better.', 'Anomalies'),
              ],
            }),
            pg('p16-bio-practical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on variables, data and evaluation.',
              questions: [
                mcq('xq-p16-bio-practical-p1', 'Why are control variables kept constant in an investigation?', ['To make the results less reliable', 'To increase the spread of the data', 'So any change in the dependent variable is likely to be caused by the independent variable', 'To avoid having to repeat the experiment'], 2, 'Control variables keep other factors constant, so the results can be linked to the independent variable.'),
                fill('xq-p16-bio-practical-p2', 'An outlier that is much lower than all the other repeats is called an [[1]].', [['anomaly', 'anomalous result', 'anomalous value', 'outlier']], 'A result that is clearly different from the other repeats is an anomaly. It is left out of the mean and explained in the evaluation.'),
                num('xq-p16-bio-practical-p3', 'The initial mass of a potato cylinder is 10.0 g. After soaking in a solution its mass is 12.5 g. Calculate the percentage change. Give your answer in %.', 25, 'Percentage change = (change ÷ original) × 100 = (12.5 − 10.0) ÷ 10.0 × 100 = 25%.', { tolerance: 0.1, unit: '%', hint: 'Find the change (2.5 g), divide by the original mass and multiply by 100.' }),
              ],
            }),
            pg('p16-bio-practical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-bio-practical-q1', 'Which statement best describes an accurate result?', ['Repeated measurements give the same value', 'The value is close to the true value', 'The value is very large', 'The experiment used modern equipment'], 1, 'Accuracy means how close a measured value is to the true value. Consistency between repeats is called precision or repeatability.'),
                tf('xq-p16-bio-practical-q2', 'It is good practice to repeat a measurement and calculate a mean.', true, 'Repeating measurements reduces the effect of random errors, so the mean is more reliable.'),
                fill('xq-p16-bio-practical-q3', 'On a graph, the rate is found from the [[1]] of the line.', [['gradient', 'slope']], 'The gradient is the change in y divided by the change in x; for a rate graph this gives the rate.'),
              ],
              blocks: [key('Keep control variables constant, repeat measurements, exclude anomalies, and evaluate accuracy and reliability with specific improvements.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Practical skills and exam preparation',
        passMark: 70,
        minutes: 5,
        questions: [
          match('xq-p16-bio-practical-c1', 'Match each variable to its meaning.', ['Independent variable', 'Dependent variable', 'Control variable'], ['The variable that you change', 'A variable kept constant so it does not affect the results', 'The variable you measure'], [0, 2, 1], 'The independent variable is changed on purpose, the dependent variable is measured, and control variables are kept constant.'),
          mcq('xq-p16-bio-practical-c2', 'A student tests how light intensity affects the rate of photosynthesis. Which is the independent variable?', ['Rate of photosynthesis', 'Light intensity', 'Temperature of the water', 'Mass of the plant'], 1, 'The independent variable is the one the student changes on purpose: light intensity. The rate of photosynthesis is the dependent variable; temperature and mass should be controlled.'),
          order('xq-p16-bio-practical-c3', 'Put these steps in the order they should be carried out during an investigation.', ['Analyse the results and evaluate the method', 'Write a hypothesis and plan a method that controls variables', 'Carry out the method and collect repeat results', 'Draw a graph or calculate a mean'], [1, 2, 3, 0], 'First plan the method and variables, then collect repeat results, then process the data into a graph or mean, and finally evaluate the results and method.'),
          num('xq-p16-bio-practical-c4', 'Three repeats of a measurement are 4.2 s, 4.4 s and 4.3 s. Calculate the mean in seconds.', 4.3, 'Add the readings: 4.2 + 4.4 + 4.3 = 12.9 s. Divide by 3: 12.9 ÷ 3 = 4.3 s.', { tolerance: 0.01, unit: 's' }),
        ],
      },
      booster: [
        mcq('xq-p16-bio-practical-b1', 'Which of these is an example of a systematic error?', ['A random fluctuation in a reading', 'A balance that always reads 0.5 g too high', 'One anomalous repeat', 'Forgetting to take a second repeat'], 1, 'A systematic error affects every reading in the same way. A balance that always reads 0.5 g too high is a zero error.'),
        fill('xq-p16-bio-practical-b2', 'In a risk assessment, the chance that a hazard will cause harm is called the [[1]].', [['risk']], 'A hazard is a source of potential harm; the risk is the chance and severity of harm from that hazard.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-chemistry',
    topic: {
      id: 'p16-chem-physical',
      title: 'Physical chemistry',
      strand: 'Physical',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Atomic structure, bonding and intermolecular forces, energetics, reaction rates, and Le Chatelier’s equilibrium shifts.',
      objectives: ['Explain atomic structure, bonding, energetics, kinetics and equilibria.'],
      lessons: [
        {
          id: 'xl-p16-chem-physical',
          title: 'Bonding, energy and equilibria',
          subtitle: 'From isotopes to Le Chatelier',
          objective: 'Explain isotopes, ionic and covalent bonding and intermolecular forces, exothermic and endothermic changes, collision theory, catalysts and equilibrium shifts.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Isotope', meaning: 'Atoms of the same element with the same number of protons but different numbers of neutrons.' },
            { term: 'Activation energy', meaning: 'The minimum energy colliding particles need for a reaction to happen.' },
            { term: 'Equilibrium', meaning: 'A reversible reaction where the forward and reverse rates are equal and concentrations stay constant.' },
          ],
          flashcards: [
            fc('State Le Chatelier’s principle.', 'If a system at equilibrium is changed, it shifts to oppose the change.'),
            fc('What effect does a catalyst have on equilibrium yield?', 'None: it speeds up both directions equally.'),
          ],
          pages: [
            pg('p16-chem-physical-1', 'teach', 'Structure, energy and equilibrium', {
              tutorLine: 'I’m Newton. Let us look at how atoms bond, react and reach equilibrium.',
              blocks: [
                p('**Atomic structure and bonding**: atoms have a nucleus of protons (+1) and neutrons (0), with electrons (−1) in shells. Isotopes have the same number of protons but different numbers of neutrons. Ionic bonding transfers electrons from metal to non-metal atoms; covalent bonding shares pairs of electrons. Small molecules are held together by weak **intermolecular forces**: London dispersion forces (which grow with the number of electrons), permanent dipole–dipole forces and **hydrogen bonds** (between O–H, N–H or F–H groups on one molecule and a lone pair on N, O or F of another).'),
                p('**Energetics**: in an exothermic reaction, heat is released and ΔH is negative; in an endothermic reaction, heat is absorbed and ΔH is positive. Breaking bonds absorbs energy and forming bonds releases energy. **Kinetics**: reaction rate rises with higher temperature (particles have more energy, so more collisions are successful), higher concentration or pressure (more frequent collisions), more surface area (more exposed particles) and catalysts, which lower the activation energy by providing an alternative pathway.'),
                ul(['Le Chatelier’s principle: if a change is made to a system at equilibrium, the position of equilibrium shifts to oppose the change.', 'Increase pressure in a gas equilibrium: shifts to the side with fewer gas molecules.', 'Increase temperature: shifts in the endothermic direction.', 'Increase concentration of a reactant: shifts towards the products. A catalyst shifts neither direction and does not change the yield.', 'Exothermic reactions have a negative ΔH; endothermic reactions have a positive ΔH.']),
                key('Reaction rate depends on collision frequency and collision energy. Catalysts lower activation energy. Le Chatelier predicts how equilibria respond to changes.', 'Remember'),
              ],
            }),
            pg('p16-chem-physical-2', 'example', 'Worked examples', {
              blocks: [
                eg('For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH is negative. Predict the effect of increasing the pressure.', ['Count gas moles on each side: 1 + 3 = 4 on the left, 2 on the right.', 'Increasing pressure shifts equilibrium to the side with fewer gas molecules.', 'The right side has 2 moles, fewer than 4, so equilibrium shifts to the right.', 'More ammonia is produced.'], 'The equilibrium shifts to the right and the yield of ammonia increases.'),
                eg('Explain why increasing the temperature increases the rate of reaction, even though particles collide only slightly more often.', ['Higher temperature means the average kinetic energy of particles increases.', 'A larger fraction of particles has energy greater than or equal to the activation energy.', 'Far more collisions are successful.', 'The increased collision frequency is only a small part of the effect.'], 'More particles have at least the activation energy, so the proportion of successful collisions increases greatly.'),
                tip('When predicting equilibrium shifts, count gas molecules on each side first. Solids and liquids do not count.', 'Equilibrium shifts'),
              ],
            }),
            pg('p16-chem-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on bonding, energy, rates and equilibrium.',
              questions: [
                mcq('xq-p16-chem-physical-p1', 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH is negative. Which change increases the equilibrium yield of ammonia?', ['Increasing the temperature', 'Decreasing the pressure', 'Increasing the pressure', 'Adding a catalyst'], 2, 'The forward reaction produces fewer gas molecules (2 instead of 4), so increasing pressure shifts the equilibrium to the right. Adding a catalyst does not change the yield, and increasing temperature shifts an exothermic reaction to the left.'),
                tf('xq-p16-chem-physical-p2', 'Adding a catalyst increases the yield of product at equilibrium.', false, 'A catalyst speeds up the forward and reverse reactions equally. Equilibrium is reached faster, but the yield is unchanged.'),
                fill('xq-p16-chem-physical-p3', 'The minimum energy needed for colliding particles to react is called the [[1]] energy.', [['activation']], 'This minimum energy is the activation energy. Catalysts provide an alternative pathway with a lower activation energy.'),
              ],
            }),
            pg('p16-chem-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-chem-physical-q1', 'Which statement about exothermic reactions is correct?', ['ΔH is positive and heat is absorbed from the surroundings', 'ΔH is negative and heat is released to the surroundings', 'ΔH is zero because energy is conserved', 'Bond forming absorbs more energy than bond breaking releases'], 1, 'Exothermic reactions release heat to the surroundings, so the enthalpy change ΔH is negative.'),
                mcq('xq-p16-chem-physical-q2', 'Which intermolecular force is mainly responsible for the relatively high boiling point of water compared with hydrogen sulfide?', ['London dispersion forces', 'Permanent dipole–dipole forces', 'Hydrogen bonding', 'Ionic bonding'], 2, 'Water molecules form hydrogen bonds between O–H groups and lone pairs on oxygen. Hydrogen sulfide has only weaker dipole–dipole and dispersion forces, so it boils at a much lower temperature.'),
                fill('xq-p16-chem-physical-q3', 'Isotopes of an element have the same number of protons but different numbers of [[1]].', [['neutrons']], 'Isotopes of an element have the same proton number but different numbers of neutrons, so their mass numbers differ.'),
              ],
              blocks: [key('Exothermic reactions have negative ΔH. Rates depend on collisions and activation energy. Le Chatelier predicts shifts in equilibrium.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical chemistry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-chem-physical-c1', 'Which change increases the rate of a reaction by lowering the activation energy?', ['Increasing temperature', 'Adding a catalyst', 'Increasing concentration', 'Increasing pressure'], 1, 'A catalyst provides an alternative reaction pathway with a lower activation energy, so more collisions are successful.'),
          match('xq-p16-chem-physical-c2', 'Match each change to its effect on a gas-phase equilibrium.', ['Increase temperature', 'Increase pressure', 'Add a catalyst'], ['Shifts equilibrium in the endothermic direction', 'Reaches equilibrium faster with no change in yield', 'Shifts equilibrium to the side with fewer gas molecules'], [0, 2, 1], 'Increasing temperature favours the endothermic direction, increasing pressure favours the side with fewer gas molecules, and a catalyst speeds up both directions equally.'),
          tf('xq-p16-chem-physical-c3', 'Bond breaking releases energy.', false, 'Breaking bonds always absorbs energy (it is endothermic). Forming new bonds releases energy.'),
          fill('xq-p16-chem-physical-c4', 'In ionic bonding, metal atoms [[1]] electrons to non-metal atoms.', [['transfer', 'lose']], 'Metal atoms transfer electrons to non-metal atoms, forming positive and negative ions that attract each other.'),
        ],
      },
      booster: [
        mcq('xq-p16-chem-physical-b1', 'Which of these Period 3 elements has the highest first ionisation energy?', ['Sodium', 'Magnesium', 'Aluminium', 'Argon'], 3, 'Argon has a full outer shell of eight electrons and a high effective nuclear charge, so its first ionisation energy is much higher than those of the Period 3 metals.'),
        fill('xq-p16-chem-physical-b2', 'An endothermic reaction has a [[1]] sign for ΔH.', [['positive', '+']], 'Endothermic reactions absorb heat from the surroundings, so ΔH is positive.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-chemistry',
    topic: {
      id: 'p16-chem-inorganic',
      title: 'Inorganic chemistry',
      strand: 'Inorganic',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Periodic trends, Group 2 and Group 7 reactions and trends, colour and catalysis in transition-metal chemistry.',
      objectives: ['Describe periodicity, Group 2 and Group 7 chemistry, and transition metals.'],
      lessons: [
        {
          id: 'xl-p16-chem-inorganic',
          title: 'Patterns in inorganic chemistry',
          subtitle: 'Period 3, Groups 2 and 7, and transition metals',
          objective: 'Describe trends across Period 3, reactions and trends in Groups 2 and 7, and the colour, variable oxidation states and catalytic behaviour of transition metals.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Periodicity', meaning: 'Repeating trends in properties across each period of the periodic table.' },
            { term: 'Displacement', meaning: 'A reaction where a more reactive element pushes a less reactive one out of its compound.' },
            { term: 'Ligand', meaning: 'A molecule or ion that donates a lone pair to form a coordinate bond with a metal ion.' },
          ],
          flashcards: [
            fc('Which halogen is displaced by chlorine from potassium bromide solution?', 'Bromine: Cl₂ + 2KBr → 2KCl + Br₂.'),
            fc('What flame colour do strontium compounds give?', 'Crimson.'),
          ],
          pages: [
            pg('p16-chem-inorganic-1', 'teach', 'Periodicity, Groups 2 and 7 and transition metals', {
              tutorLine: 'I’m Newton. The periodic table is full of patterns. Let us learn to spot them.',
              blocks: [
                p('**Periodicity**: across Period 3 from sodium to argon, the atomic radius decreases because the nuclear charge increases while shielding stays similar. Melting points rise from sodium to aluminium (stronger metallic bonds), peak at silicon (giant covalent structure), then fall for phosphorus, sulfur and chlorine (simple molecular) and are lowest for argon (single atoms). First ionisation energy generally increases across the period, with small dips at aluminium and sulfur.'),
                p('**Group 2** (Mg, Ca, Sr, Ba): reactivity increases down the group as first ionisation energy falls. They form 2+ ions. With water: M + 2H₂O → M(OH)₂ + H₂; magnesium reacts very slowly with cold water but vigorously with steam. Group 2 oxides are basic; Mg(OH)₂ is sparingly soluble and used as an antacid. Thermal stability of carbonates increases down the group. Flame colours: calcium brick-red, strontium crimson, barium apple-green.'),
                p('**Group 7** (halogens): fluorine is a pale yellow gas, chlorine a pale green gas, bromine a red-brown liquid and iodine a grey-black solid at room temperature. Reactivity decreases down the group. A more reactive halogen displaces a less reactive halide from solution: Cl₂ + 2KBr → 2KCl + Br₂. Silver halides: AgCl is white and dissolves in dilute ammonia, AgBr is cream and dissolves in concentrated ammonia, and AgI is yellow and insoluble in ammonia.'),
                ul(['Transition metals have variable oxidation states (for example Fe²⁺ and Fe³⁺), form coloured ions in solution (Cu²⁺ blue, Fe²⁺ pale green, Fe³⁺ yellow-orange, MnO₄⁻ purple), and act as catalysts (iron in the Haber process).', 'They form complex ions: ligands donate lone pairs, giving six-coordinate octahedral complexes such as [Cu(H₂O)₆]²⁺ (blue) and [Cu(NH₃)₄(H₂O)₂]²⁺ (deep blue).']),
                key('Across a period, atomic radius falls and ionisation energy rises. Group 2 reactivity and carbonate stability increase down the group; halogen reactivity decreases down the group.', 'Remember'),
              ],
            }),
            pg('p16-chem-inorganic-2', 'example', 'Worked examples', {
              blocks: [
                eg('Chlorine gas is bubbled through potassium bromide solution. Write the equation and explain the change.', ['Chlorine is above bromine in Group 7, so chlorine is more reactive.', 'Chlorine removes electrons from bromide ions (oxidation) and is itself reduced.', 'The solution turns orange-brown as bromine forms.', 'Cl₂ + 2KBr → 2KCl + Br₂.'], 'Cl₂ + 2KBr → 2KCl + Br₂'),
                eg('Explain why the melting point of magnesium oxide (about 2850 °C) is much higher than that of chlorine (about −100 °C).', ['Magnesium oxide is ionic, with strong electrostatic attraction between Mg²⁺ and O²⁻ ions.', 'Chlorine consists of small Cl₂ molecules held together by weak London dispersion forces.', 'Much more energy is needed to break the ionic lattice.'], 'Magnesium oxide has strong ionic bonds; chlorine has only weak intermolecular forces.'),
                tip('For displacement reactions, the more reactive halogen takes the halide’s place. Check the reactivity trend down Group 7 before predicting the products.', 'Displacement reactions'),
              ],
            }),
            pg('p16-chem-inorganic-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on periodicity, Group 2 and Group 7.',
              questions: [
                mcq('xq-p16-chem-inorganic-p1', 'Which halogen is a liquid at room temperature?', ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], 2, 'Bromine is a red-brown liquid at room temperature. Fluorine and chlorine are gases, and iodine is a solid.'),
                tf('xq-p16-chem-inorganic-p2', 'The reactivity of Group 2 metals decreases down the group.', false, 'Group 2 reactivity increases down the group because the outer electrons are lost more easily as first ionisation energy falls.'),
                fill('xq-p16-chem-inorganic-p3', 'In the reaction Cl₂ + 2KBr → 2KCl + Br₂, chlorine acts as an [[1]] agent.', [['oxidising', 'oxidizing']], 'Chlorine gains electrons (it is reduced) and oxidises bromide ions to bromine, so chlorine is an oxidising agent.'),
              ],
            }),
            pg('p16-chem-inorganic-4', 'quiz', 'Check and recap', {
              questions: [
                match('xq-p16-chem-inorganic-q1', 'Match each ion in aqueous solution to its colour.', ['Cu²⁺(aq)', 'Fe²⁺(aq)', 'MnO₄⁻(aq)'], ['Purple', 'Blue', 'Pale green'], [1, 2, 0], 'Copper(II) ions are blue, iron(II) ions are pale green and manganate(VII) ions are purple.'),
                mcq('xq-p16-chem-inorganic-q2', 'Which property is typical of transition metals but not of Group 1 metals?', ['They form 1+ ions', 'They have variable oxidation states', 'They are shiny when freshly cut', 'They conduct electricity'], 1, 'Transition metals can form ions with different oxidation states, such as Fe²⁺ and Fe³⁺. Group 1 metals only form 1+ ions.'),
                fill('xq-p16-chem-inorganic-q3', 'Across Period 3 from sodium to chlorine, the atomic radius [[1]].', [['decreases', 'decrease']], 'The nuclear charge increases while shielding stays similar, so the outer electrons are pulled closer and the atomic radius decreases.'),
              ],
              blocks: [key('Period 3 shows repeating trends. Group 2 reactivity and carbonate stability increase down the group; halogen reactivity decreases down it. Transition metals are coloured, catalytic and have variable oxidation states.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Inorganic chemistry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-chem-inorganic-c1', 'Calcium carbonate is heated strongly. Which products are formed?', ['Calcium oxide and carbon dioxide', 'Calcium hydroxide and carbon dioxide', 'Calcium and oxygen', 'Calcium oxide and water'], 0, 'Thermal decomposition of calcium carbonate gives calcium oxide and carbon dioxide: CaCO₃ → CaO + CO₂.'),
          tf('xq-p16-chem-inorganic-c2', 'Silver chloride dissolves in dilute ammonia solution.', true, 'Silver chloride is a white precipitate that dissolves in dilute ammonia. Silver bromide needs concentrated ammonia, and silver iodide does not dissolve in ammonia.'),
          fill('xq-p16-chem-inorganic-c3', 'The thermal stability of Group 2 carbonates [[1]] down the group.', [['increases', 'increase']], 'Larger ions lower down the group distort the carbonate ion less, so more energy is needed to decompose the carbonate.'),
          match('xq-p16-chem-inorganic-c4', 'Match each observation to the element or compound that causes it.', ['Bromine at room temperature', 'Magnesium oxide in water', 'Strontium flame test'], ['Crimson flame', 'Red-brown liquid', 'Forms a solution with pH above 7'], [1, 2, 0], 'Bromine is a red-brown liquid, magnesium oxide is basic so it raises the pH of water, and strontium gives a crimson flame.'),
        ],
      },
      booster: [
        mcq('xq-p16-chem-inorganic-b1', 'Which halogen is the most reactive?', ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], 0, 'Fluorine is at the top of Group 7, so it is the most reactive halogen.'),
        fill('xq-p16-chem-inorganic-b2', 'Transition metals form coloured [[1]] when bonded to ligands in solution.', [['complex ions', 'complexes', 'complex']], 'Ligands donate lone pairs to the metal ion to form complex ions, many of which are coloured.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-chemistry',
    topic: {
      id: 'p16-chem-organic',
      title: 'Organic chemistry and practical skills',
      strand: 'Organic',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Nomenclature and isomerism, organic reaction mechanisms, alcohol oxidation, esters and practical techniques such as reflux and distillation.',
      objectives: ['Explain organic mechanisms, reactions and practical techniques.'],
      lessons: [
        {
          id: 'xl-p16-chem-organic',
          title: 'Organic reactions and techniques',
          subtitle: 'Mechanisms, oxidation, esters and reflux',
          objective: 'Name organic families, describe free-radical substitution, electrophilic addition and nucleophilic substitution, and choose the right conditions for oxidation, dehydration and esterification.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Homologous series', meaning: 'A family of organic compounds with the same general formula and similar chemical properties.' },
            { term: 'Nucleophile', meaning: 'A species that donates a lone pair of electrons to form a bond with an electron-poor atom.' },
            { term: 'Reflux', meaning: 'Heating a mixture so that vapour condenses and returns to the flask, without loss of volatile substances.' },
          ],
          flashcards: [
            fc('What reagent oxidises ethanol to ethanoic acid?', 'Acidified potassium dichromate(VI), heated under reflux.'),
            fc('What happens when bromine water is added to propene?', 'It decolourises from orange to colourless: electrophilic addition.'),
          ],
          pages: [
            pg('p16-chem-organic-1', 'teach', 'Families, mechanisms and reactions', {
              tutorLine: 'I’m Newton. Organic chemistry is about carbon skeletons and the reagents that change them.',
              blocks: [
                p('**Organic families**: alkanes have only single bonds and general formula CₙH₂ₙ₊₂; alkenes contain a C=C double bond and have formula CₙH₂ₙ; alcohols contain –OH; carboxylic acids contain –COOH. **Structural isomers** have the same molecular formula but different arrangements, such as chain isomers, position isomers and functional group isomers. Alkenes such as but-2-ene also show E/Z stereoisomerism when each carbon of the double bond carries two different groups.'),
                p('**Mechanisms**: alkanes react with halogens by **free-radical substitution**: UV light splits Cl₂ into radicals (initiation), radicals react with methane in propagation steps, and radicals join in termination. Alkenes undergo **electrophilic addition**: the double bond opens and an electrophile such as HBr adds across it; with unsymmetrical alkenes the major product comes from the more stable carbocation. Halogenoalkanes react with aqueous sodium hydroxide by **nucleophilic substitution**, warmed under reflux.'),
                ul(['Primary alcohols can be oxidised with acidified potassium dichromate(VI) (orange to green). Distillation collects the aldehyde; heating under reflux with excess oxidising agent gives the carboxylic acid.', 'Secondary alcohols oxidise to ketones. Tertiary alcohols are not easily oxidised.', 'Dehydration: an alcohol is heated with concentrated sulfuric acid to form an alkene.', 'Esterification: carboxylic acid + alcohol ⇌ ester + water, with concentrated sulfuric acid as catalyst.', 'Tests: bromine water decolourises with alkenes; sodium carbonate fizzes with carboxylic acids; Tollens’ reagent gives a silver mirror with aldehydes.']),
                key('Alkanes undergo free-radical substitution, alkenes electrophilic addition and halogenoalkanes nucleophilic substitution. Reflux gives full oxidation; distillation collects the aldehyde.', 'Remember'),
              ],
            }),
            pg('p16-chem-organic-2', 'example', 'Worked examples', {
              blocks: [
                eg('Name the product when ethanol is heated under reflux with excess acidified potassium dichromate(VI).', ['Ethanol is a primary alcohol.', 'Under reflux, the aldehyde formed first is not distilled off; it is oxidised further.', 'The carboxylic acid formed from ethanol is ethanoic acid.'], 'Ethanoic acid (CH₃COOH)'),
                eg('Write the equation for the reaction of ethanol with ethanoic acid and name the ester formed.', ['The reaction is an esterification: carboxylic acid + alcohol ⇌ ester + water.', 'Acid part: ethanoic acid (two carbons) gives ethanoate.', 'Alcohol part: ethanol gives ethyl.', 'Equation: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.'], 'Ethyl ethanoate'),
                tip('Use the reaction conditions to decide the product: distillation removes the aldehyde early; reflux keeps it in the flask so it is oxidised again.', 'Distil or reflux?'),
              ],
            }),
            pg('p16-chem-organic-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on organic families, mechanisms and reactions.',
              questions: [
                mcq('xq-p16-chem-organic-p1', 'What type of reaction happens when bromine water is added to propene?', ['Electrophilic addition', 'Free-radical substitution', 'Nucleophilic substitution', 'Elimination'], 0, 'The C=C double bond opens and bromine adds across it. This is electrophilic addition, and the orange bromine water is decolourised.'),
                fill('xq-p16-chem-organic-p2', 'Warming a halogenoalkane with aqueous sodium hydroxide is an example of [[1]] substitution.', [['nucleophilic']], 'The hydroxide ion acts as a nucleophile and replaces the halogen atom on the halogenoalkane.'),
                tf('xq-p16-chem-organic-p3', 'The general formula of an alkene is CₙH₂ₙ₊₂.', false, 'Alkenes have the general formula CₙH₂ₙ because they contain one C=C double bond. Alkanes are CₙH₂ₙ₊₂.'),
              ],
            }),
            pg('p16-chem-organic-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-chem-organic-q1', 'A primary alcohol is heated under reflux with excess acidified potassium dichromate(VI). What product is formed?', ['An aldehyde', 'A ketone', 'A carboxylic acid', 'An alkene'], 2, 'With excess oxidising agent and reflux, the aldehyde formed first is oxidised further to a carboxylic acid. Distillation would collect the aldehyde instead.'),
                match('xq-p16-chem-organic-q2', 'Match each reaction to its reagent or condition.', ['Alkene → alkane', 'Alcohol → alkene', 'Carboxylic acid + alcohol → ester'], ['Concentrated sulfuric acid catalyst', 'Hydrogen with a nickel catalyst', 'Concentrated sulfuric acid and heat (dehydration)'], [1, 2, 0], 'Hydrogen with a nickel catalyst adds across the double bond. Concentrated sulfuric acid with heat removes water from an alcohol. Concentrated sulfuric acid acts as a catalyst for esterification.'),
                fill('xq-p16-chem-organic-q3', 'The free-radical substitution of methane with chlorine needs [[1]] light to start the reaction.', [['ultraviolet', 'uv']], 'Ultraviolet light splits chlorine molecules into chlorine radicals in the initiation step.'),
              ],
              blocks: [key('Learn the mechanism for each family, the reagent and conditions for each reaction, and how reflux differs from distillation.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Organic chemistry and practical skills',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-chem-organic-c1', 'Which test confirms a carboxylic acid?', ['It turns orange bromine water colourless', 'It fizzes with sodium carbonate solution', 'It gives a white precipitate with silver nitrate', 'It turns blue litmus green'], 1, 'Carboxylic acids react with sodium carbonate to release carbon dioxide gas, which fizzes. Sodium carbonate does not fizz with alcohols or alkenes.'),
          tf('xq-p16-chem-organic-c2', 'Reflux heats a reaction mixture while allowing vapour to condense and return to the flask.', true, 'In reflux, a vertical condenser cools the vapour so it drips back into the flask. No volatile substance is lost.'),
          order('xq-p16-chem-organic-c3', 'Put the steps of free-radical substitution in order.', ['Propagation: a chlorine radical reacts with methane to form a methyl radical and HCl', 'Initiation: UV light splits Cl₂ into two chlorine radicals', 'Termination: two radicals join to form a stable molecule', 'The methyl radical reacts with Cl₂ to form chloromethane and a new chlorine radical'], [1, 0, 3, 2], 'UV light starts the reaction by making radicals. Two propagation steps use up methane and chlorine, then termination joins two radicals.'),
          fill('xq-p16-chem-organic-c4', 'The reagent that oxidises ethanol to ethanoic acid is acidified potassium [[1]](VI).', [['dichromate']], 'Acidified potassium dichromate(VI) is the oxidising agent. Its colour changes from orange to green as it reacts.'),
        ],
      },
      booster: [
        mcq('xq-p16-chem-organic-b1', 'What type of isomerism is shown by but-1-ene and but-2-ene?', ['Chain isomers', 'Position isomers', 'Functional group isomers', 'Optical isomers'], 1, 'Both have the same carbon skeleton, only the position of the double bond is different, so they are position isomers.'),
        fill('xq-p16-chem-organic-b2', 'An alkene will decolourise orange [[1]] water.', [['bromine']], 'Bromine water is orange. It decolourises when an alkene adds the bromine across the C=C double bond.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-physics',
    topic: {
      id: 'p16-phys-particles',
      title: 'Particles, radiation and waves',
      strand: 'Particles and waves',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Quarks, radioactive decay, photon energy, wave properties, refraction and optics.',
      objectives: ['Describe matter, radiation, waves and optics.'],
      lessons: [
        {
          id: 'xl-p16-phys-particles',
          title: 'Particles, radiation and waves',
          subtitle: 'Quarks, decay, photons and refraction',
          objective: 'Describe quarks and leptons, the photoelectric effect, radioactive decay, the wave equation, refraction and lenses.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Quark', meaning: 'A fundamental particle that makes up protons and neutrons.' },
            { term: 'Work function', meaning: 'The minimum energy needed to remove an electron from the surface of a metal.' },
            { term: 'Refractive index', meaning: 'The ratio of the speed of light in a vacuum to its speed in a material.' },
          ],
          flashcards: [
            fc('What is the quark composition of a proton?', 'Two up quarks and one down quark (uud).'),
            fc('State the wave equation.', 'Wave speed = frequency × wavelength (v = fλ).'),
          ],
          pages: [
            pg('p16-phys-particles-1', 'teach', 'Particles, radiation and waves', {
              tutorLine: 'I’m Volt. Let us look inside the atom and see how waves and radiation behave.',
              blocks: [
                p('**Particles**: matter is made of fermions (quarks and leptons) and bosons (force carriers). Protons and neutrons are baryons, each made of three quarks: proton = uud (charge +2/3 + 2/3 − 1/3 = +1); neutron = udd (charge 0). The electron and neutrino are leptons. Forces are exchanged by particles: photons (electromagnetic), W and Z bosons (weak) and gluons (strong). In the **photoelectric effect**, light behaves as photons of energy E = hf (h = 6.63 × 10⁻³⁴ J s). An electron is emitted only if the photon energy is at least the metal’s work function φ, with hf = φ + kinetic energy of the electron.'),
                p('**Radioactive decay**: alpha particles are helium nuclei (⁴₂He), strongly ionising and stopped by paper; beta-minus particles are fast electrons, stopped by a few millimetres of aluminium; gamma rays are electromagnetic waves, reduced by centimetres of lead. In beta-minus decay a neutron changes into a proton, an electron and an antineutrino, so the mass number stays the same and the atomic number rises by 1. The half-life is the time for half the nuclei in a sample to decay; activity is measured in becquerels (Bq), one decay per second.'),
                ul(['Waves: transverse waves oscillate perpendicular to the direction of travel; longitudinal waves oscillate along it.', 'Wave equation: speed = frequency × wavelength (v = fλ).', 'Diffraction is the spreading of waves at a gap; it is greatest when the gap is about the same size as the wavelength.', 'Refraction: when light enters a denser medium it slows down and bends towards the normal. Refractive index n = c ÷ v; the critical angle is given by sin C = 1 ÷ n for light leaving a material into air.', 'A converging lens makes parallel rays meet at the focal point and can form real images; a diverging lens spreads rays apart.']),
                key('Conserve mass number and atomic number in decay equations. Photon energy is proportional to frequency. Wave speed equals frequency times wavelength.', 'Remember'),
              ],
            }),
            pg('p16-phys-particles-2', 'example', 'Worked examples', {
              blocks: [
                eg('Carbon-14 decays by beta-minus emission. Write the nuclear equation.', ['Beta-minus decay: a neutron becomes a proton plus an electron plus an antineutrino.', 'Mass number stays 14. Atomic number rises from 6 to 7.', 'The new nucleus is nitrogen-14.', '¹⁴₆C → ¹⁴₇N + ⁰₋₁e + antineutrino.'], '¹⁴₆C → ¹⁴₇N + ⁰₋₁e + antineutrino'),
                eg('Light travels from air into glass of refractive index 1.5. Find its speed in the glass.', ['Refractive index n = c ÷ v, so v = c ÷ n.', 'c = 3.0 × 10⁸ m/s.', 'v = (3.0 × 10⁸) ÷ 1.5 = 2.0 × 10⁸ m/s.'], '2.0 × 10⁸ m/s'),
                tip('In nuclear equations, check the top numbers (mass number) and the bottom numbers (atomic number) add up on both sides.', 'Nuclear equations'),
              ],
            }),
            pg('p16-phys-particles-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on particles, radiation and waves.',
              questions: [
                mcq('xq-p16-phys-particles-p1', 'Which particle is made of two up quarks and one down quark?', ['Neutron', 'Electron', 'Proton', 'Neutrino'], 2, 'Charge = +2/3 + 2/3 − 1/3 = +1, which is the charge of a proton. A neutron is udd (charge 0).'),
                tf('xq-p16-phys-particles-p2', 'Alpha particles are stopped by a sheet of paper.', true, 'Alpha particles are large and highly charged, so they ionise strongly and are stopped by paper or a few centimetres of air.'),
                fill('xq-p16-phys-particles-p3', 'The speed of a wave equals its frequency multiplied by its [[1]].', [['wavelength']], 'The wave equation is v = fλ: speed equals frequency multiplied by wavelength.'),
              ],
            }),
            pg('p16-phys-particles-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-phys-particles-q1', 'Light of frequency f has photon energy E. What is the photon energy of light with frequency 3f?', ['E/3', '3E', 'E', '9E'], 1, 'Photon energy is E = hf, so it is directly proportional to frequency. Three times the frequency gives three times the energy.'),
                mcq('xq-p16-phys-particles-q2', 'A wave has frequency 5 Hz and wavelength 2 m. What is its speed?', ['2.5 m/s', '7 m/s', '10 m/s', '0.4 m/s'], 2, 'Use v = fλ: 5 × 2 = 10 m/s.'),
                fill('xq-p16-phys-particles-q3', 'In beta-minus decay, a neutron changes into a proton and an [[1]].', [['electron']], 'In beta-minus decay, a neutron turns into a proton, an electron (the beta particle) and an antineutrino.'),
              ],
              blocks: [key('Protons are uud and neutrons are udd. Radioactive decay conserves mass number and atomic number. Use v = fλ and E = hf.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Particles, radiation and waves',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-phys-particles-c1', 'Which type of radiation is part of the electromagnetic spectrum?', ['Alpha', 'Beta-minus', 'Gamma', 'Neutron'], 2, 'Gamma radiation is a high-energy electromagnetic wave. Alpha and beta radiation are particles.'),
          match('xq-p16-phys-particles-c2', 'Match each radiation to its penetrating power.', ['Alpha', 'Beta-minus', 'Gamma'], ['Reduced by a few centimetres of lead', 'Stopped by a sheet of paper', 'Stopped by a few millimetres of aluminium'], [1, 2, 0], 'Alpha is stopped by paper, beta by a few millimetres of aluminium, and gamma is only reduced by thick lead.'),
          num('xq-p16-phys-particles-c3', 'A radioactive source has an activity of 80 Bq and a half-life of 6 hours. What is its activity after 18 hours, in Bq?', 10, '18 hours is 3 half-lives (18 ÷ 6 = 3). Each half-life halves the activity: 80 → 40 → 20 → 10 Bq.', { unit: 'Bq', hint: 'Work out how many half-lives fit into 18 hours, then halve that many times.' }),
          tf('xq-p16-phys-particles-c4', 'When light enters a denser medium, it speeds up and bends away from the normal.', false, 'Light slows down in a denser medium and bends towards the normal. It speeds up and bends away from the normal when leaving a denser medium.'),
        ],
      },
      booster: [
        mcq('xq-p16-phys-particles-b1', 'Which particle has no electric charge?', ['Proton', 'Electron', 'Neutron', 'Positron'], 2, 'A neutron is made of one up quark and two down quarks: +2/3 − 1/3 − 1/3 = 0.'),
        fill('xq-p16-phys-particles-b2', 'The minimum frequency of light that can release electrons from a metal surface is called the [[1]] frequency.', [['threshold']], 'Below the threshold frequency, each photon has less energy than the work function, so no electrons are emitted.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-physics',
    topic: {
      id: 'p16-phys-mechanics',
      title: 'Mechanics, electricity and further physics',
      strand: 'Mechanics and fields',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Motion, momentum, moments, electric circuits, fields and medical physics with worked calculations.',
      objectives: ['Apply mechanics, electric circuits, fields and medical physics.'],
      lessons: [
        {
          id: 'xl-p16-phys-mechanics',
          title: 'Mechanics, circuits and fields',
          subtitle: 'Momentum, resistance, fields and capacitors',
          objective: 'Solve momentum and moment problems, use circuit equations including internal resistance, and describe fields, electromagnetic induction and medical physics.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Momentum', meaning: 'Mass multiplied by velocity (p = mv), measured in kg m/s.' },
            { term: 'EMF', meaning: 'Electromotive force: the energy transferred per unit charge by a source, in volts.' },
            { term: 'Internal resistance', meaning: 'Resistance inside a source of EMF that causes a voltage drop when current flows.' },
          ],
          flashcards: [
            fc('State the principle of moments.', 'For a body in equilibrium, the sum of clockwise moments about a pivot equals the sum of anticlockwise moments.'),
            fc('What is the formula for the energy stored in a capacitor?', 'E = ½CV².'),
          ],
          pages: [
            pg('p16-phys-mechanics-1', 'teach', 'Mechanics, electricity and fields', {
              tutorLine: 'I’m Volt. Forces, motion and circuits all follow a few powerful equations.',
              blocks: [
                p('**Mechanics**: for constant acceleration use the SUVAT equations: v = u + at, s = ut + ½at² and v² = u² + 2as. A projectile has constant horizontal velocity and constant vertical acceleration g (about 9.8 m/s² downwards). **Momentum** p = mv is conserved in a closed system: total momentum before a collision equals total momentum after. The moment of a force is force × perpendicular distance from the pivot; for a body in equilibrium, clockwise moments equal anticlockwise moments.'),
                p('**Electricity**: current is the rate of flow of charge (I = Q ÷ t); potential difference is energy transferred per coulomb (V = W ÷ Q); resistance R = V ÷ I. For an ohmic conductor at constant temperature, current is proportional to potential difference. A filament lamp’s resistance rises as it heats up; a diode conducts in one direction only. Resistors in series add (R = R₁ + R₂ + …); in parallel, 1/R = 1/R₁ + 1/R₂ + …. For a real cell, EMF ε = I(R + r), where r is internal resistance. Power P = VI = I²R.'),
                ul(['Fields: gravitational field strength g = GM ÷ r² near a point mass; electric field E = F ÷ Q and Coulomb’s law F = kQ₁Q₂ ÷ r².', 'Magnetism: a current-carrying wire in a magnetic field feels a force F = BIL sin θ; a charged particle moving perpendicular to a magnetic field moves in a circle.', 'Electromagnetic induction: a changing magnetic flux links an EMF in a circuit (Faraday’s law); Lenz’s law says the induced current opposes the change that causes it.', 'Capacitors: charge Q = CV and energy stored E = ½CV².', 'Medical physics: ultrasound waves (above 20 kHz) reflect from boundaries between tissues; X-rays are absorbed more by dense tissue such as bone; in PET scans positrons annihilate with electrons to produce gamma photons.']),
                key('Momentum is conserved in collisions. For circuits, use V = IR and ε = I(R + r). Energy stored in a capacitor is ½CV².', 'Remember'),
              ],
            }),
            pg('p16-phys-mechanics-2', 'example', 'Worked examples', {
              blocks: [
                eg('A car of mass 1200 kg travelling at 15 m/s collides with a stationary car of mass 800 kg. They lock together. Find their velocity after the collision.', ['Momentum = mass × velocity.', 'Momentum before = 1200 × 15 + 800 × 0 = 18,000 kg m/s.', 'Total mass after = 1200 + 800 = 2000 kg.', 'Momentum is conserved: 18,000 = 2000 × v, so v = 9 m/s.'], '9 m/s'),
                eg('A cell has EMF 6.0 V and internal resistance 1.0 Ω. It is connected to a 5.0 Ω resistor. Find the current.', ['Total resistance = R + r = 5.0 + 1.0 = 6.0 Ω.', 'I = ε ÷ (R + r) = 6.0 ÷ 6.0.', 'Current = 1.0 A.'], '1.0 A'),
                tip('Draw the circuit or a momentum diagram with arrows. Mark each quantity with its unit before you substitute.', 'Set-up tip'),
              ],
            }),
            pg('p16-phys-mechanics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on moments, momentum, circuits and fields.',
              questions: [
                mcq('xq-p16-phys-mechanics-p1', 'A force of 20 N acts at a perpendicular distance of 0.5 m from a pivot. What is the moment of the force?', ['40 N m', '10 N m', '20.5 N m', '0.025 N m'], 1, 'Moment = force × perpendicular distance = 20 × 0.5 = 10 N m.'),
                num('xq-p16-phys-mechanics-p2', 'A 0.2 kg ball moves at 10 m/s. Find its momentum in kg m/s.', 2, 'Momentum p = mv = 0.2 × 10 = 2 kg m/s.', { unit: 'kg m/s', hint: 'Momentum = mass × velocity.' }),
                fill('xq-p16-phys-mechanics-p3', 'The rule that current is directly proportional to potential difference for a conductor at constant temperature is called [[1]] law.', [['ohm']], 'This is Ohm’s law: V = IR, provided the temperature stays constant.'),
              ],
            }),
            pg('p16-phys-mechanics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-phys-mechanics-q1', 'Three resistors of 2 Ω, 3 Ω and 5 Ω are connected in series. What is the total resistance?', ['1.0 Ω', '2.5 Ω', '10 Ω', '30 Ω'], 2, 'In series, resistances add: 2 + 3 + 5 = 10 Ω.'),
                num('xq-p16-phys-mechanics-q2', 'A 12 V supply of negligible internal resistance is connected across a 4 Ω resistor. Find the current in amperes.', 3, 'Use I = V ÷ R = 12 ÷ 4 = 3 A.', { unit: 'A', hint: 'Rearrange V = IR to find the current.' }),
                tf('xq-p16-phys-mechanics-q3', 'The energy stored in a capacitor is given by E = ½CV².', true, 'The energy stored is one half of the charge multiplied by the voltage: E = ½QV, and since Q = CV this gives E = ½CV².'),
              ],
              blocks: [key('Use p = mv and the moment equation, V = IR with ε = I(R + r), and E = ½CV² for capacitors.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Mechanics, electricity and further physics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-phys-mechanics-c1', 'A ball is thrown horizontally from a cliff. Neglecting air resistance, which statement is true?', ['Its horizontal velocity increases as it falls', 'Its horizontal velocity stays constant while its vertical velocity increases downwards', 'Both velocity components stay constant', 'Its vertical velocity stays constant'], 1, 'No horizontal force acts, so horizontal velocity is constant. Gravity gives a constant downward acceleration, so vertical velocity increases downwards.'),
          num('xq-p16-phys-mechanics-c2', 'Two trolleys collide and stick together. Trolley A (2 kg) moves at 3 m/s and trolley B (4 kg) is at rest. Find their common velocity in m/s after the collision.', 1, 'Momentum before = 2 × 3 = 6 kg m/s. Total mass after = 2 + 4 = 6 kg. Momentum is conserved: 6 = 6 × v, so v = 1 m/s.', { unit: 'm/s', hint: 'Total momentum before = total momentum after: (m₁ + m₂)v = m₁u₁ + m₂u₂.' }),
          fill('xq-p16-phys-mechanics-c3', 'An alternating current is transmitted at high [[1]] to reduce energy loss in power lines.', [['voltage', 'potential difference']], 'For the same power, a higher voltage means a smaller current. Since heat loss is I²R, a smaller current wastes much less energy.'),
          match('xq-p16-phys-mechanics-c4', 'Match each component to its current–voltage behaviour.', ['Ohmic resistor at constant temperature', 'Filament lamp', 'Diode'], ['Conducts in one direction only above a threshold voltage', 'Resistance increases as current warms the filament', 'Current is directly proportional to potential difference'], [2, 1, 0], 'An ohmic resistor follows V = IR at constant temperature. A filament lamp’s resistance rises as it gets hotter. A diode only conducts in one direction.'),
        ],
      },
      booster: [
        mcq('xq-p16-phys-mechanics-b1', 'Electrical charge is measured in:', ['amperes', 'volts', 'coulombs', 'ohms'], 2, 'Charge is measured in coulombs (C). One ampere is one coulomb per second.'),
        fill('xq-p16-phys-mechanics-b2', 'In a magnetic field, a charged particle moving perpendicular to the field experiences a force that makes it move in a [[1]].', [['circle', 'circular path', 'circular orbit']], 'The magnetic force is always perpendicular to the velocity, so it acts as a centripetal force and the particle moves in a circle.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-physics',
    topic: {
      id: 'p16-phys-practical',
      title: 'Practical skills and exam preparation',
      strand: 'Practical skills',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Measure with precision, combine uncertainties, interpret graphs and evaluate experimental methods.',
      objectives: ['Apply practical and investigative skills, data analysis and evaluation.'],
      lessons: [
        {
          id: 'xl-p16-phys-practical',
          title: 'Practical physics: measurements and graphs',
          subtitle: 'Resolution, uncertainties, gradients and areas',
          objective: 'Quote measurements with uncertainties, calculate percentage uncertainties, find gradients and areas from graphs, and identify systematic errors.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Resolution', meaning: 'The smallest change in a quantity that an instrument can detect.' },
            { term: 'Percentage uncertainty', meaning: 'Uncertainty divided by the measured value, multiplied by 100.' },
            { term: 'Systematic error', meaning: 'An error that shifts all readings in the same way, such as a zero error.' },
          ],
          flashcards: [
            fc('How do you combine percentage uncertainties when two measurements are multiplied?', 'Add their percentage uncertainties.'),
            fc('What does the gradient of a straight-line graph represent?', 'The rate of change of y with respect to x, including its units.'),
          ],
          pages: [
            pg('p16-phys-practical-1', 'teach', 'Measurements, uncertainties and graphs', {
              tutorLine: 'I’m Volt. In physics, the experiment is where ideas meet real measurements.',
              blocks: [
                p('**Measurements**: every instrument has a resolution: a ruler reads to about 1 mm, a micrometer to 0.01 mm. Read scales to the smallest division and record a sensible number of significant figures. Digital readings usually have an uncertainty of ± the last digit; analogue scales are often read to ± half the smallest division.'),
                p('**Uncertainties**: percentage uncertainty = (uncertainty ÷ measured value) × 100. When measurements are multiplied or divided, add their percentage uncertainties. When they are added or subtracted, add the absolute uncertainties. Quote final answers to the same number of significant figures as the least precise measurement.'),
                ul(['Graphs: put the independent variable on the x-axis and the dependent variable on the y-axis.', 'Draw a line of best fit, not a join-the-dots line. Exclude anomalies or mark them clearly.', 'The gradient of a straight line is Δy ÷ Δx, with units taken from the axes. The area under a straight line has a physical meaning; for example, the area under a velocity–time graph is distance.', 'A straight-line graph that does not go through the origin, when theory says it should, indicates a systematic error such as a zero error.', 'Evaluate: comment on accuracy, precision, repeatability, resolution and the largest source of uncertainty, then suggest improvements.']),
                key('Quote uncertainties, use lines of best fit and give gradients with units. A constant offset on a graph points to a systematic error.', 'Remember'),
              ],
            }),
            pg('p16-phys-practical-2', 'example', 'Worked examples', {
              blocks: [
                eg('A digital balance reads 25.0 g with an uncertainty of ±0.1 g. Find the percentage uncertainty.', ['Percentage uncertainty = (uncertainty ÷ reading) × 100.', '= (0.1 ÷ 25.0) × 100.', '= 0.4%.'], '0.4%'),
                eg('A velocity–time graph rises in a straight line from 0 to 8 m/s in 4 s. Find the acceleration and the distance travelled.', ['Acceleration = gradient = Δv ÷ Δt = 8 ÷ 4 = 2 m/s².', 'Distance = area under the graph = ½ × base × height.', '= ½ × 4 × 8 = 16 m.'], 'Acceleration = 2 m/s²; distance = 16 m'),
                tip('Always give the unit with a gradient. Look at the axes: (m/s) ÷ s gives m/s².', 'Units of gradients'),
              ],
            }),
            pg('p16-phys-practical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on measurements, uncertainties and graphs.',
              questions: [
                mcq('xq-p16-phys-practical-p1', 'A digital balance reads 25.0 g and its uncertainty is ±0.1 g. What is the percentage uncertainty?', ['4%', '0.25%', '0.4%', '2.5%'], 2, 'Percentage uncertainty = (0.1 ÷ 25.0) × 100 = 0.4%.'),
                num('xq-p16-phys-practical-p2', 'On a velocity–time graph, velocity increases uniformly from 0 to 12 m/s in 6 s. Find the acceleration in m/s².', 2, 'Acceleration = gradient = Δv ÷ Δt = 12 ÷ 6 = 2 m/s².', { unit: 'm/s²', hint: 'The acceleration is the gradient of a velocity–time graph.' }),
                tf('xq-p16-phys-practical-p3', 'On a velocity–time graph, the area under the line represents the distance travelled.', true, 'Velocity × time = distance, so the area under a velocity–time graph is the distance travelled.'),
              ],
            }),
            pg('p16-phys-practical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-phys-practical-q1', 'Which instrument has the smallest resolution for measuring the diameter of a wire?', ['Ruler', 'Tape measure', 'Micrometer', 'Measuring cylinder'], 2, 'A micrometer screw gauge reads to 0.01 mm, far more precise than a ruler or tape measure for a thin wire.'),
                fill('xq-p16-phys-practical-q2', 'When two measurements are multiplied, their percentage uncertainties are [[1]].', [['added', 'add']], 'For multiplication or division, add the percentage uncertainties of the measurements.'),
                num('xq-p16-phys-practical-q3', 'A velocity–time graph shows a constant velocity of 6 m/s for 5 s. Find the area under the graph in metres.', 30, 'The area is a rectangle: height × base = 6 × 5 = 30 m.', { unit: 'm' }),
              ],
              blocks: [key('Uncertainties: add them for × or ÷, and add absolute uncertainties for + or −. The gradient of a velocity–time graph is acceleration; the area is distance.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Practical skills and exam preparation',
        passMark: 70,
        minutes: 5,
        questions: [
          match('xq-p16-phys-practical-c1', 'Match each term to its meaning.', ['Accuracy', 'Precision', 'Resolution'], ['How close a measured value is to the true value', 'The smallest change an instrument can detect', 'How close repeated measurements are to each other'], [0, 2, 1], 'Accuracy is closeness to the true value, precision is closeness of repeats to each other, and resolution is the smallest change an instrument can detect.'),
          mcq('xq-p16-phys-practical-c2', 'A student’s results sit on a straight line that does not pass through the origin, although the theory says it should. What does this suggest?', ['Random error only', 'A systematic error', 'An anomalous point only', 'The experiment had no errors'], 1, 'A constant offset from the expected line is a systematic error, such as a zero error in the measuring instrument.'),
          order('xq-p16-phys-practical-c3', 'Put these steps in the order of a good practical write-up.', ['Evaluate uncertainties and suggest improvements', 'Record raw measurements in a table with units', 'State the aim and identify the variables', 'Plot a graph or calculate values and identify anomalies'], [2, 1, 3, 0], 'Start with the aim and variables, then record raw data, then process it into a graph or calculated values, and finish by evaluating and suggesting improvements.'),
          num('xq-p16-phys-practical-c4', 'A stopwatch reads 2.40 s and its uncertainty is ±0.05 s. What is the percentage uncertainty? Give your answer to one decimal place.', 2.1, 'Percentage uncertainty = (0.05 ÷ 2.40) × 100 = 2.0833…%, which rounds to 2.1%.', { tolerance: 0.06, unit: '%', hint: 'Divide the uncertainty by the reading and multiply by 100.' }),
        ],
      },
      booster: [
        mcq('xq-p16-phys-practical-b1', 'Which of these quantities is measured in hertz?', ['Period', 'Frequency', 'Wavelength', 'Amplitude'], 1, 'Frequency is the number of waves per second, measured in hertz (Hz). Period is measured in seconds.'),
        fill('xq-p16-phys-practical-b2', 'To find the gradient of a straight-line graph, divide the change in y by the change in [[1]].', [['x']], 'Gradient = Δy ÷ Δx: the change in y divided by the change in x.'),
      ],
    },
  },
];
