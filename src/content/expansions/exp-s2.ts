import { eg, fc, fill, key, match, mcq, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** Scotland Higher and Advanced Higher Mathematics: 11 topics, one lesson per topic. */
export const expS2: TopicExpansion[] = [
  {
    courseId: 'scotland-higher-maths',
    topic: {
      id: 'higher-algebra',
      title: 'Algebra and functions',
      strand: 'Expressions and functions',
      yearHint: 'Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Complete the square, use the discriminant, work with function notation and apply the laws of logarithms and exponentials.',
      objectives: ['Work with quadratics, polynomials and functions.', 'Use logarithmic and exponential functions.'],
      lessons: [
        {
          id: 'xl-higher-algebra',
          title: 'Quadratics, functions and logarithms',
          subtitle: 'Completing the square, the discriminant and log laws',
          objective: 'Rewrite quadratics by completing the square, classify roots with the discriminant, evaluate functions and simplify logarithmic expressions.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Discriminant', meaning: 'The value b² − 4ac for a quadratic ax² + bx + c; its sign tells you how many real roots exist.' },
            { term: 'Logarithm', meaning: 'The power you must raise the base to in order to get a number: logₐ x asks "what power of a gives x?".' },
            { term: 'Exponential function', meaning: 'A function of the form eˣ or aˣ, where the variable is in the power.' },
          ],
          flashcards: [
            fc('The vertex of y = (x + p)² + q', 'The point (−p, q).'),
            fc('Write log x + log y as one logarithm', 'log(xy).'),
          ],
          pages: [
            pg('higher-algebra-1', 'teach', 'Completing the square and logarithms', {
              tutorLine: 'Hi, I am Felix. We will connect quadratic graphs, function notation and logarithms.',
              blocks: [
                p('A quadratic written as a(x + p)² + q is in **completed square form**. Its graph is a parabola with vertex at (−p, q), and q is the minimum or maximum value of y.'),
                p('The **discriminant** D = b² − 4ac of ax² + bx + c tells you how many real roots the equation has.'),
                table(['Discriminant', 'Real roots'], [['D > 0', 'Two distinct real roots'], ['D = 0', 'One repeated real root'], ['D < 0', 'No real roots']]),
                p('A **function** f(x) gives one output for each input. f(3) means you substitute x = 3 into the rule.'),
                key('Laws of logarithms: log(xy) = log x + log y, log(x/y) = log x − log y, log(xⁿ) = n log x. Also ln(eˣ) = x and logₐ a = 1.', 'Log and exponential laws'),
                tip('A common mistake is to write log(x + y) = log x + log y. That is false: the addition law needs the logarithms themselves to be added, with a product inside one logarithm.', 'Common mistake'),
              ],
            }),
            pg('higher-algebra-2', 'example', 'Worked examples', {
              blocks: [
                eg('Write x² − 6x + 2 in the form (x + p)² + q.', ['Take half of the coefficient of x: −6 ÷ 2 = −3.', 'Write (x − 3)² = x² − 6x + 9.', 'To get x² − 6x + 2, subtract 7: (x − 3)² − 7.', 'The vertex is (3, −7) and the minimum value is −7.'], 'y = (x − 3)² − 7, minimum −7'),
                eg('Solve ln x + ln 4 = ln 20 for x.', ['Use log 4 + log x = log(4x).', 'So ln(4x) = ln 20.', 'Take exponentials of both sides: 4x = 20.', 'Divide by 4: x = 5.'], 'x = 5'),
                tip('When solving a logarithmic equation, always check the answer makes the original logarithms of positive numbers.', 'Check for you'),
              ],
            }),
            pg('higher-algebra-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check each step as you go.',
              questions: [
                mcq('xq-higher-algebra-p1', 'What is the vertex of y = (x + 2)² − 5?', ['(−2, −5)', '(2, −5)', '(−2, 5)', '(2, 5)'], 0, 'In the form (x + p)² + q the vertex is (−p, q). Here p = 2 and q = −5, so the vertex is (−2, −5).'),
                tf('xq-higher-algebra-p2', 'The equation x² + 4x + 7 = 0 has no real roots.', true, 'The discriminant is b² − 4ac = 16 − 28 = −12. A negative discriminant means there are no real roots.'),
                fill('xq-higher-algebra-p3', 'Write as a single logarithm: log 3 + log 4 = log [[1]].', [['12']], 'By the addition law, log 3 + log 4 = log(3 × 4) = log 12.'),
              ],
            }),
            pg('higher-algebra-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-algebra-q1', 'Solve 3ˣ = 20, giving x to 2 decimal places.', ['2.73', '2.30', '3.00', '1.73'], 0, 'Take logarithms of both sides: x ln 3 = ln 20, so x = ln 20 ÷ ln 3 ≈ 2.9957 ÷ 1.0986 ≈ 2.73.'),
                fill('xq-higher-algebra-q2', 'The discriminant of x² − 5x + 6 is [[1]].', [['1']], 'b² − 4ac = (−5)² − 4(1)(6) = 25 − 24 = 1. It is positive, so there are two real roots.'),
                mcq('xq-higher-algebra-q3', 'If f(x) = 2x² − 3, what is f(−4)?', ['13', '29', '−35', '−29'], 1, 'Substitute x = −4: 2(−4)² − 3 = 2(16) − 3 = 32 − 3 = 29.'),
              ],
              blocks: [key('Complete the square for the vertex, use b² − 4ac to count real roots, and use log laws only in their correct directions.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Algebra and functions',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-higher-algebra-c1', 'What is the value of log₃ 81?', ['3', '4', '9', '27'], 1, '3⁴ = 81, so the power of 3 that gives 81 is 4.'),
          tf('xq-higher-algebra-c2', 'log(x + y) is always equal to log x + log y.', false, 'The addition law is log x + log y = log(xy), not log(x + y). The claim fails for nearly every pair of positive numbers.'),
          fill('xq-higher-algebra-c3', 'The minimum value of y = (x − 4)² + 1 is [[1]].', [['1']], 'A square is never negative, so (x − 4)² ≥ 0 and y is smallest when x = 4, giving y = 1.'),
          match('xq-higher-algebra-c4', 'Match each quadratic to its discriminant.', ['x² + 2x + 1', 'x² − 3x + 1', 'x² + x + 1'], ['−3', '0', '5'], [1, 2, 0], 'For x² + 2x + 1: 4 − 4 = 0. For x² − 3x + 1: 9 − 4 = 5. For x² + x + 1: 1 − 4 = −3.'),
        ],
      },
      booster: [
        mcq('xq-higher-algebra-b1', 'What is the value of ln 1?', ['0', '1', 'e', 'undefined'], 0, 'e⁰ = 1, so the natural logarithm of 1 is 0.'),
        fill('xq-higher-algebra-b2', 'Write as a single logarithm: log 6 − log 2 = log [[1]].', [['3']], 'By the subtraction law, log 6 − log 2 = log(6 ÷ 2) = log 3.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-maths',
    topic: {
      id: 'higher-differentiation',
      title: 'Differentiation',
      strand: 'Calculus',
      yearHint: 'Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Differentiate powers, find gradients and rates of change, and use derivatives to locate and classify stationary points.',
      objectives: ['Differentiate functions and use derivatives to find rates of change and stationary points.'],
      lessons: [
        {
          id: 'xl-higher-differentiation',
          title: 'Derivatives and stationary points',
          subtitle: 'Gradients, rates of change and turning points',
          objective: 'Apply the power rule, evaluate derivatives at a point, and find and classify stationary points.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Derivative', meaning: 'The gradient of a curve at a point, written dy/dx or f′(x); it is the rate of change of y with respect to x.' },
            { term: 'Stationary point', meaning: 'A point on a curve where the gradient is zero, so dy/dx = 0.' },
            { term: 'Second derivative', meaning: 'The derivative of the derivative, written d²y/dx² or f″(x). Its sign helps classify a stationary point.' },
          ],
          flashcards: [
            fc('Differentiate xⁿ with respect to x', 'n xⁿ⁻¹ (for example x³ gives 3x²).'),
            fc('What is true at a stationary point?', 'The derivative equals zero.'),
          ],
          pages: [
            pg('higher-differentiation-1', 'teach', 'Finding gradients', {
              tutorLine: 'Hello, I am Felix. Today we measure how fast a curve changes using the derivative.',
              blocks: [
                p('The derivative of y = xⁿ is dy/dx = n xⁿ⁻¹. The rule works term by term, and constants multiply their terms: y = 4x³ gives dy/dx = 12x².'),
                ul(['Derivative of 5x² is 10x.', 'Derivative of 2x is 2.', 'Derivative of a constant such as 7 is 0.']),
                key('The derivative gives the gradient of the curve at any point x. To find it at a particular point, substitute the x-value into dy/dx.', 'Gradient and rate of change'),
                p('A **stationary point** occurs where dy/dx = 0. To classify it, find the second derivative: if f″(x) > 0 the point is a minimum, and if f″(x) < 0 the point is a maximum.'),
                tip('A common mistake is to substitute x into the original equation when asked for the gradient. Substitute into the derivative instead.', 'Common mistake'),
              ],
            }),
            pg('higher-differentiation-2', 'example', 'Worked examples', {
              blocks: [
                eg('Differentiate f(x) = 3x³ − 4x² + 2x − 5.', ['Differentiate term by term.', '3x³ gives 9x².', '−4x² gives −8x.', '2x gives 2, and −5 gives 0.'], 'f′(x) = 9x² − 8x + 2'),
                eg('Find and classify the stationary point of y = x² − 6x + 5.', ['Differentiate: dy/dx = 2x − 6.', 'Set it to zero: 2x − 6 = 0, so x = 3.', 'Find y: y = 9 − 18 + 5 = −4.', 'Second derivative d²y/dx² = 2, which is positive, so the point is a minimum.'], 'Minimum at (3, −4)'),
                tip('Always give both coordinates when asked for a stationary point, and use the second derivative to say what kind it is.', 'Exam tip'),
              ],
            }),
            pg('higher-differentiation-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-higher-differentiation-p1', 'What is the derivative of 5x⁴ with respect to x?', ['20x³', '5x³', '20x⁴', '4x³'], 0, 'Multiply by the power and reduce the power by one: 5 × 4 x⁴⁻¹ = 20x³.'),
                tf('xq-higher-differentiation-p2', 'At a stationary point, the derivative of the function is zero.', true, 'A stationary point is defined as a point where the gradient, and therefore dy/dx, equals zero.'),
                fill('xq-higher-differentiation-p3', 'If y = x³, then dy/dx = [[1]]x².', [['3']], 'The power rule gives 3x³⁻¹ = 3x².'),
              ],
            }),
            pg('higher-differentiation-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-differentiation-q1', 'What is the gradient of y = x³ − 3x at x = 2?', ['9', '6', '3', '12'], 0, 'dy/dx = 3x² − 3. At x = 2 this is 3(4) − 3 = 12 − 3 = 9.'),
                num('xq-higher-differentiation-q2', 'Find the x-coordinate of the stationary point of y = x² − 8x + 1.', 4, 'dy/dx = 2x − 8. Setting 2x − 8 = 0 gives x = 4.', { tolerance: 0.001 }),
                mcq('xq-higher-differentiation-q3', 'What is the stationary point of y = 2x² + 4x, and what kind is it?', ['Maximum at (−1, −2)', 'Minimum at (−1, −2)', 'Minimum at (1, 6)', 'Maximum at (1, 6)'], 1, 'dy/dx = 4x + 4 = 0 gives x = −1, and y = 2 − 4 = −2. The second derivative is 4, which is positive, so it is a minimum.'),
              ],
              blocks: [key('Differentiate with the power rule, set dy/dx = 0 for stationary points, and use the second derivative to tell a minimum from a maximum.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Differentiation',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-higher-differentiation-c1', 'If y = 4x³ − 2x, what is the gradient at x = 1?', ['10', '12', '6', '8'], 0, 'dy/dx = 12x² − 2. At x = 1 this is 12 − 2 = 10.'),
          tf('xq-higher-differentiation-c2', 'If the second derivative at a stationary point is positive, the point is a minimum.', true, 'A positive second derivative means the curve is concave up at that point, so the stationary point is a local minimum.'),
          fill('xq-higher-differentiation-c3', 'If y = 7x, then dy/dx = [[1]].', [['7']], 'The derivative of 7x is 7, since the power rule on x gives 1 times 7.'),
          match('xq-higher-differentiation-c4', 'Match each function to its derivative.', ['y = 3x²', 'y = x⁴', 'y = 10x'], ['4x³', '10', '6x'], [2, 0, 1], 'The derivative of 3x² is 6x, of x⁴ is 4x³, and of 10x is 10.'),
        ],
      },
      booster: [
        mcq('xq-higher-differentiation-b1', 'What is the derivative of 12x²?', ['12x', '24x', '24x²', '6x'], 1, 'Multiply by the power 2 and reduce the power: 12 × 2x = 24x.'),
        fill('xq-higher-differentiation-b2', 'The derivative of x² + 5x is 2x + [[1]].', [['5']], 'The derivative of x² is 2x and the derivative of 5x is 5, so the result is 2x + 5.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-maths',
    topic: {
      id: 'higher-integration',
      title: 'Integration',
      strand: 'Calculus',
      yearHint: 'Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Integrate powers of x, find indefinite integrals with the constant C, and use definite integrals to calculate areas under curves.',
      objectives: ['Integrate functions and use definite integrals to find areas.'],
      lessons: [
        {
          id: 'xl-higher-integration',
          title: 'Integrals and the area under a curve',
          subtitle: 'Reversing differentiation and finding definite areas',
          objective: 'Integrate powers of x and evaluate definite integrals to find the area between a curve and the x-axis.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Integral', meaning: 'The result of reversing differentiation; an antiderivative of a function.' },
            { term: 'Constant of integration', meaning: 'The unknown constant C added to every indefinite integral.' },
            { term: 'Definite integral', meaning: 'An integral between two limits a and b; it equals F(b) − F(a) and gives the signed area under a curve.' },
          ],
          flashcards: [
            fc('Integrate xⁿ with respect to x (n ≠ −1)', 'xⁿ⁺¹ ÷ (n + 1) + C.'),
            fc('What does a definite integral measure?', 'The signed area between the curve and the x-axis from the lower limit to the upper limit.'),
          ],
          pages: [
            pg('higher-integration-1', 'teach', 'Reversing the derivative', {
              tutorLine: 'Hello, I am Felix. Integration is differentiation run backwards, and it measures area.',
              blocks: [
                p('Integration reverses differentiation. The rule for powers is ∫xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C, for n ≠ −1. Multiply by the constant and add the constant C.'),
                ul(['∫x² dx = x³/3 + C', '∫6x dx = 3x² + C', '∫5 dx = 5x + C']),
                key('A definite integral ∫ₐᵇ f(x) dx equals F(b) − F(a), where F is an antiderivative of f. You do not write + C for a definite integral.', 'Definite integrals'),
                p('When the curve is above the x-axis, the definite integral gives the area between the curve and the x-axis. If part of the curve is below the axis, that part contributes a negative value.'),
                tip('The most common error is dropping the constant C in an indefinite integral, or forgetting to divide by the new power.', 'Common mistake'),
              ],
            }),
            pg('higher-integration-2', 'example', 'Worked examples', {
              blocks: [
                eg('Find ∫(3x² + 2x) dx.', ['Integrate each term.', '∫3x² dx = 3x³/3 = x³.', '∫2x dx = 2x²/2 = x².', 'Add the constant of integration.'], 'x³ + x² + C'),
                eg('Evaluate ∫₁² (2x + 1) dx.', ['Integrate: x² + x.', 'Evaluate at the upper limit 2: 2² + 2 = 6.', 'Evaluate at the lower limit 1: 1² + 1 = 2.', 'Subtract: 6 − 2 = 4.'], '4'),
                tip('Write the antiderivative inside square brackets with the limits, then substitute the upper limit first and subtract the lower limit.', 'Setting out'),
              ],
            }),
            pg('higher-integration-3', 'practice', 'Your turn', {
              tutorLine: 'Try these. Remember the constant C for indefinite integrals.',
              questions: [
                mcq('xq-higher-integration-p1', 'What is ∫x³ dx?', ['x⁴/4 + C', '3x² + C', 'x⁴ + C', '4x³ + C'], 0, 'Add one to the power to get 4, then divide by 4: x⁴/4 + C.'),
                tf('xq-higher-integration-p2', 'A definite integral can be used to find the area between a curve and the x-axis.', true, 'The definite integral adds up signed area, so when the curve is above the axis it gives the area between the curve and the axis.'),
                fill('xq-higher-integration-p3', '∫6x dx = [[1]]x² + C.', [['3']], '6x² ÷ (1 + 1) = 3x², so ∫6x dx = 3x² + C.'),
              ],
            }),
            pg('higher-integration-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-integration-q1', 'Evaluate ∫₀³ 2x dx.', ['9', '6', '3', '18'], 0, 'The antiderivative is x². At 3 it is 9 and at 0 it is 0, so the integral is 9 − 0 = 9.'),
                num('xq-higher-integration-q2', 'Evaluate ∫₀² 3x² dx.', 8, 'The antiderivative is x³. At 2 it is 8 and at 0 it is 0, so the integral is 8.'),
                fill('xq-higher-integration-q3', 'Given that ∫(4x + 3) dx = 2x² + 3x + C, the value at x = 1 with C = 0 is [[1]].', [['5']], 'Substitute x = 1: 2(1)² + 3(1) = 2 + 3 = 5.'),
              ],
              blocks: [key('Integrate powers by adding one to the power and dividing by the new power, and evaluate definite integrals by subtracting the lower-limit value from the upper-limit value.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Integration',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-higher-integration-c1', 'Evaluate ∫₀³ x² dx.', ['27', '3', '9', '18'], 2, 'The antiderivative is x³/3. At x = 3 this is 27/3 = 9; at x = 0 it is 0. The integral is 9.'),
          tf('xq-higher-integration-c2', '∫₀¹ x² dx = 1/3.', true, 'The antiderivative is x³/3. At 1 it is 1/3 and at 0 it is 0, so the integral is 1/3.'),
          fill('xq-higher-integration-c3', '∫10x⁴ dx = [[1]]x⁵ + C.', [['2']], 'Add one to the power to get 5, then divide 10 by 5 to get 2: ∫10x⁴ dx = 2x⁵ + C.'),
          match('xq-higher-integration-c4', 'Match each definite integral to its value.', ['∫₀¹ 2x dx', '∫₀² x dx', '∫₀³ 2 dx'], ['6', '1', '2'], [1, 2, 0], '∫₀¹ 2x dx = [x²]₀¹ = 1. ∫₀² x dx = [x²/2]₀² = 2. ∫₀³ 2 dx = [2x]₀³ = 6.'),
        ],
      },
      booster: [
        mcq('xq-higher-integration-b1', 'What is ∫5 dx?', ['5x + C', '5 + C', 'x + C', '5x² + C'], 0, 'The integral of a constant 5 is 5x + C, since the derivative of 5x is 5.'),
        fill('xq-higher-integration-b2', '∫2x dx = x^[[1]] + C.', [['2']], 'The power of x goes up by one to 2 and 2 ÷ 2 = 1, so ∫2x dx = x² + C.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-maths',
    topic: {
      id: 'higher-straight-line',
      title: 'Straight line and circles',
      strand: 'Relationships',
      yearHint: 'Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use gradients, parallel and perpendicular lines, the distance formula and the equation of a circle centred at any point.',
      objectives: ['Use the equation of a straight line and properties of circles.'],
      lessons: [
        {
          id: 'xl-higher-straight-line',
          title: 'Lines and circles on the coordinate plane',
          subtitle: 'Gradients, perpendicular lines and circle equations',
          objective: 'Find gradients and equations of straight lines and read the centre and radius from a circle equation.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Gradient', meaning: 'The steepness of a line: the change in y divided by the change in x between two points.' },
            { term: 'Perpendicular', meaning: 'Lines that meet at right angles; their gradients multiply to −1.' },
            { term: 'Radius', meaning: 'The distance from the centre of a circle to any point on the circle.' },
          ],
          flashcards: [
            fc('What is the gradient of the line y = 4x − 3?', '4, with y-intercept −3.'),
            fc('What is the centre and radius of (x − 2)² + (y + 3)² = 25?', 'Centre (2, −3), radius 5.'),
          ],
          pages: [
            pg('higher-straight-line-1', 'teach', 'Gradients and circles', {
              tutorLine: 'Hello, I am Felix. Let us link straight lines and circles to their equations.',
              blocks: [
                p('The equation of a straight line is y = mx + c, where m is the gradient and c is the y-intercept. From two points, m = (y₂ − y₁) ÷ (x₂ − x₁).'),
                ul(['Parallel lines have equal gradients.', 'Perpendicular lines have gradients that multiply to −1: m₁ × m₂ = −1.', 'The distance between two points is found with the distance formula, from a right-angled triangle.']),
                p('A circle with centre (a, b) and radius r has equation (x − a)² + (y − b)² = r². When the centre is the origin this becomes x² + y² = r².'),
                key('For (x + 1)² + (y − 4)² = 9: centre (−1, 4) and radius 3. Take the number in each bracket with the opposite sign, and take the square root of the right-hand side for the radius.', 'Reading a circle equation'),
                tip('A common mistake is to read the centre as (1, 4) from (x + 1)². Remember the brackets are (x − a) and (y − b), so the signs flip.', 'Common mistake'),
                tip('The tangent to a circle at a point is perpendicular to the radius drawn to that point.', 'Tangent fact'),
              ],
            }),
            pg('higher-straight-line-2', 'example', 'Worked examples', {
              blocks: [
                eg('Find the equation of the line through (1, 2) and (4, 11).', ['Gradient m = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.', 'Use y − b = m(x − a) with the point (1, 2).', 'y − 2 = 3(x − 1), so y = 3x − 3 + 2.', 'The equation is y = 3x − 1.'], 'y = 3x − 1'),
                eg('State the centre and radius of the circle (x − 2)² + (y + 3)² = 25.', ['Compare with (x − a)² + (y − b)² = r².', 'a = 2 and b = −3, so the centre is (2, −3).', 'r² = 25, so r = 5.'], 'Centre (2, −3), radius 5'),
                tip('To check a point lies on a circle, substitute both coordinates into the equation and see if both sides match.', 'Quick check'),
              ],
            }),
            pg('higher-straight-line-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-higher-straight-line-p1', 'What is the gradient of the line through (2, 5) and (6, 13)?', ['2', '4', '8', '1/2'], 0, 'Gradient = (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.'),
                tf('xq-higher-straight-line-p2', 'A line with gradient 3 is perpendicular to a line with gradient −1/3.', true, 'The product of the gradients is 3 × (−1/3) = −1, which is the condition for perpendicular lines.'),
                fill('xq-higher-straight-line-p3', 'The circle x² + y² = 49 has radius [[1]].', [['7']], 'For x² + y² = r², r² = 49, so r = 7.'),
              ],
            }),
            pg('higher-straight-line-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-straight-line-q1', 'What is the centre of the circle (x + 1)² + (y − 4)² = 9?', ['(1, −4)', '(−1, 4)', '(−1, −4)', '(4, −1)'], 1, 'The equation is (x − a)² + (y − b)² = r², so a = −1 and b = 4. The centre is (−1, 4).'),
                num('xq-higher-straight-line-q2', 'Find the radius of the circle (x − 3)² + (y + 2)² = 16.', 4, 'The right-hand side is r² = 16, so the radius is the positive square root, 4.', { tolerance: 0.001 }),
                fill('xq-higher-straight-line-q3', 'The line y = 5x + 2 has gradient [[1]] and y-intercept [[2]].', [['5'], ['2']], 'In y = mx + c, the gradient m is 5 and the y-intercept c is 2.'),
              ],
              blocks: [key('Use m = (y₂ − y₁)/(x₂ − x₁) for gradients, m₁m₂ = −1 for perpendicular lines, and (x − a)² + (y − b)² = r² for circles.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Straight line and circles',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-higher-straight-line-c1', 'Which line is parallel to y = 4x − 3?', ['y = −4x + 3', 'y = 4x + 7', 'y = ¼x − 3', 'y = −¼x + 1'], 1, 'Parallel lines have the same gradient. Only y = 4x + 7 also has gradient 4.'),
          tf('xq-higher-straight-line-c2', 'The tangent to a circle at a point is perpendicular to the radius at that point.', true, 'A radius meets the tangent at the point of contact at a right angle, so their gradients multiply to −1.'),
          fill('xq-higher-straight-line-c3', 'The distance between (0, 0) and (6, 8) is [[1]].', [['10']], 'Distance = √(6² + 8²) = √(36 + 64) = √100 = 10.'),
          match('xq-higher-straight-line-c4', 'Match each circle equation to its centre.', ['x² + y² = 4', '(x − 5)² + y² = 4', 'x² + (y + 2)² = 9'], ['(5, 0)', '(0, −2)', '(0, 0)'], [2, 0, 1], 'x² + y² = 4 has centre (0, 0). (x − 5)² + y² = 4 has centre (5, 0). x² + (y + 2)² = 9 has centre (0, −2).'),
        ],
      },
      booster: [
        mcq('xq-higher-straight-line-b1', 'What is the gradient of the line y = −2x + 9?', ['9', '2', '−2', '−9'], 2, 'In y = mx + c the gradient is the coefficient of x, which is −2.'),
        num('xq-higher-straight-line-b2', 'A circle has equation x² + y² = 100. Find its radius.', 10, 'Here r² = 100, so the radius is √100 = 10.', { tolerance: 0.001 }),
      ],
    },
  },
  {
    courseId: 'scotland-higher-maths',
    topic: {
      id: 'higher-trigonometry',
      title: 'Trigonometry',
      strand: 'Relationships',
      yearHint: 'Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use exact values, the identity sin²x + cos²x = 1 and tan x = sin x / cos x, and solve trigonometric equations over a given interval.',
      objectives: ['Use trigonometric identities and solve trigonometric equations.'],
      lessons: [
        {
          id: 'xl-higher-trigonometry',
          title: 'Trigonometric identities and equations',
          subtitle: 'Exact values, identities and multiple solutions',
          objective: 'Use the Pythagorean identity and tan x = sin x / cos x, and find all solutions to a trigonometric equation in a given interval.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Identity', meaning: 'An equation that is true for every value of the variable, such as sin²x + cos²x = 1.' },
            { term: 'Acute angle', meaning: 'An angle between 0° and 90°.' },
            { term: 'Quadrant', meaning: 'One of the four regions of the coordinate plane; the signs of sin, cos and tan depend on the quadrant.' },
          ],
          flashcards: [
            fc('State the Pythagorean trigonometric identity', 'sin²x + cos²x = 1.'),
            fc('Solve sin x = 1/2 for 0° ≤ x < 360°', 'x = 30° or x = 150°.'),
          ],
          pages: [
            pg('higher-trigonometry-1', 'teach', 'Exact values and identities', {
              tutorLine: 'Hello, I am Felix. Let us learn the exact values and the identities that unlock trigonometric equations.',
              blocks: [
                p('Two identities hold for every angle x: **sin²x + cos²x = 1** and **tan x = sin x ÷ cos x**. They let you switch between sine, cosine and tangent.'),
                table(['x', '0°', '30°', '45°', '60°', '90°'], [
                  ['sin x', '0', '1/2', '√2/2', '√3/2', '1'],
                  ['cos x', '1', '√3/2', '√2/2', '1/2', '0'],
                ]),
                p('Sine is positive in the first and second quadrants. Cosine is positive in the first and fourth quadrants. Tangent is positive in the first and third quadrants.'),
                key('Trigonometric equations usually have more than one solution in a full turn. Find one solution, then use the symmetry of the graphs or the quadrants to find the others in the required interval.', 'Multiple solutions'),
                tip('A common mistake is to give only the first solution. Always check the whole interval asked for, such as 0° ≤ x < 360°.', 'Common mistake'),
              ],
            }),
            pg('higher-trigonometry-2', 'example', 'Worked examples', {
              blocks: [
                eg('Solve sin x = 1/2 for 0° ≤ x < 360°.', ['The first solution is the acute angle: x = 30°.', 'Sine is also positive in the second quadrant.', 'The second solution is 180° − 30° = 150°.', 'Both 30° and 150° lie in the interval.'], 'x = 30° or x = 150°'),
                eg('Given sin x = 3/5 and x is acute, find cos x and tan x.', ['Use sin²x + cos²x = 1: (3/5)² + cos²x = 1.', '9/25 + cos²x = 1, so cos²x = 16/25.', 'x is acute, so cos x is positive: cos x = 4/5.', 'tan x = sin x ÷ cos x = (3/5) ÷ (4/5) = 3/4.'], 'cos x = 4/5, tan x = 3/4'),
                tip('Think of a 3-4-5 right-angled triangle: if sin x = 3/5, the opposite side is 3, hypotenuse 5 and adjacent side 4.', 'Quick check'),
              ],
            }),
            pg('higher-trigonometry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-higher-trigonometry-p1', 'What is the exact value of cos 60°?', ['1/2', '√3/2', '√2/2', '1'], 0, 'From the exact values table, cos 60° = 1/2.'),
                tf('xq-higher-trigonometry-p2', 'sin²x + cos²x = 1 for every value of x.', true, 'This is the Pythagorean identity, which comes from Pythagoras theorem on a right-angled triangle and holds for all angles.'),
                fill('xq-higher-trigonometry-p3', 'If sin x = 0.6 and x is acute, then cos x = [[1]].', [['0.8']], 'sin²x + cos²x = 1 gives 0.36 + cos²x = 1, so cos²x = 0.64 and cos x = 0.8 because x is acute.'),
              ],
            }),
            pg('higher-trigonometry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-trigonometry-q1', 'Solve sin x = 1/2 for 0° ≤ x < 360°.', ['30° and 150°', '30° and 210°', '60° and 120°', '30° only'], 0, 'The first solution is 30°. Sine is positive in the second quadrant too, giving 180° − 30° = 150°.'),
                order('xq-higher-trigonometry-q2', 'Put these cosine values in order from smallest to largest.', ['cos 60°', 'cos 0°', 'cos 180°', 'cos 120°'], [2, 3, 0, 1], 'cos 180° = −1, cos 120° = −1/2, cos 60° = 1/2 and cos 0° = 1, so the order is cos 180°, cos 120°, cos 60°, cos 0°.'),
                num('xq-higher-trigonometry-q3', 'Solve tan x = 1 for 0° ≤ x ≤ 180°. Give the angle in degrees.', 45, 'tan 45° = 1 and tangent is positive in the first and third quadrants. Only 45° lies in the interval 0° to 180°.', { tolerance: 0.001, unit: '°' }),
              ],
              blocks: [key('Use sin²x + cos²x = 1 and tan x = sin x / cos x, and use quadrant signs to find every solution in the interval.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Trigonometry',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-higher-trigonometry-c1', 'Which identity is correct for every angle x?', ['sin²x + cos²x = 1', 'sin²x − cos²x = 1', 'sin x + cos x = 1', 'tan x = cos x ÷ sin x'], 0, 'The Pythagorean identity is sin²x + cos²x = 1. The others are false, and tan x is sin x divided by cos x, not the reverse.'),
          tf('xq-higher-trigonometry-c2', 'tan x = sin x ÷ cos x.', true, 'This is the definition of tangent in terms of sine and cosine, valid whenever cos x is not zero.'),
          fill('xq-higher-trigonometry-c3', 'sin 30° = [[1]].', [['1/2', '0.5']], 'From the exact values table, sin 30° = 1/2.'),
          match('xq-higher-trigonometry-c4', 'Match each angle to its sine value.', ['sin 0°', 'sin 30°', 'sin 90°'], ['1', '0', '1/2'], [1, 2, 0], 'sin 0° = 0, sin 30° = 1/2 and sin 90° = 1.'),
        ],
      },
      booster: [
        mcq('xq-higher-trigonometry-b1', 'What is the value of sin 90°?', ['0', '1/2', '1', '−1'], 2, 'On the unit circle, the angle 90° is at the top, where the sine value is 1.'),
        fill('xq-higher-trigonometry-b2', 'sin 150° = [[1]].', [['1/2', '0.5']], '150° is in the second quadrant and 180° − 30° = 150°, so sin 150° = sin 30° = 1/2.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-maths',
    topic: {
      id: 'higher-sequences',
      title: 'Sequences',
      strand: 'Relationships',
      yearHint: 'Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Work with recurrence relations and their limits, and find terms and sums of geometric series, including the sum to infinity.',
      objectives: ['Use recurrence relations and find the sum of a geometric series.'],
      lessons: [
        {
          id: 'xl-higher-sequences',
          title: 'Recurrence relations and geometric series',
          subtitle: 'Limits of recurrences and sums to infinity',
          objective: 'Find terms and limits of recurrence relations and use geometric series formulas for finite and infinite sums.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Recurrence relation', meaning: 'A rule that defines each term from the previous one, such as u(n+1) = 0.5u(n) + 3.' },
            { term: 'Geometric series', meaning: 'The sum of the terms of a geometric sequence, where each term is a fixed multiple r of the one before it.' },
            { term: 'Sum to infinity', meaning: 'The limit of the partial sums of a geometric series when the common ratio satisfies −1 < r < 1.' },
          ],
          flashcards: [
            fc('Sum to infinity of a geometric series', 'S∞ = a ÷ (1 − r), valid when |r| < 1.'),
            fc('How do you find the limit L of u(n+1) = au(n) + b?', 'Solve L = aL + b, giving L = b ÷ (1 − a), when |a| < 1.'),
          ],
          pages: [
            pg('higher-sequences-1', 'teach', 'Recurrences and geometric series', {
              tutorLine: 'Hello, I am Felix. Today we find where sequences settle and how to add up geometric terms.',
              blocks: [
                p('A **recurrence relation** gives the next term from the previous one. For example, u(n+1) = 0.5u(n) + 3 with u(0) = 2 gives u(1) = 4, u(2) = 5 and u(3) = 5.5.'),
                p('If a recurrence has a limit L, then for large n both u(n+1) and u(n) are close to L. Substitute L into the rule and solve: L = aL + b, so L = b ÷ (1 − a), provided −1 < a < 1.'),
                p('A **geometric sequence** starts at a and multiplies by a common ratio r each time. The sum of the first n terms is Sₙ = a(1 − rⁿ) ÷ (1 − r) for r ≠ 1.'),
                key('When |r| < 1, rⁿ becomes very small as n grows, so the series has a sum to infinity: S∞ = a ÷ (1 − r). If |r| ≥ 1, the series does not settle to a finite sum.', 'Sum to infinity'),
                tip('A common mistake is to use S∞ = a ÷ (1 − r) when |r| is 1 or bigger. Always check the size of the common ratio first.', 'Common mistake'),
              ],
            }),
            pg('higher-sequences-2', 'example', 'Worked examples', {
              blocks: [
                eg('A recurrence is u(n+1) = 0.5u(n) + 3 with u(0) = 2. Find the first three terms after u(0) and the limit.', ['u(1) = 0.5 × 2 + 3 = 4.', 'u(2) = 0.5 × 4 + 3 = 5.', 'u(3) = 0.5 × 5 + 3 = 5.5.', 'Limit: L = 0.5L + 3, so 0.5L = 3 and L = 6.'], 'Terms 4, 5, 5.5; limit 6'),
                eg('A geometric series has first term 8 and common ratio 1/2. Find S∞ and S₄.', ['S∞ = a ÷ (1 − r) = 8 ÷ (1 − 1/2) = 8 ÷ 0.5 = 16.', 'S₄ = 8(1 − (1/2)⁴) ÷ (1/2).', '(1/2)⁴ = 1/16, so 1 − 1/16 = 15/16.', 'S₄ = 8 × (15/16) ÷ 0.5 = 7.5 ÷ 0.5 = 15.'], 'S∞ = 16, S₄ = 15'),
                tip('To check a finite sum, add the terms directly: 8 + 4 + 2 + 1 = 15.', 'Quick check'),
              ],
            }),
            pg('higher-sequences-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-higher-sequences-p1', 'A geometric series has first term 4 and common ratio 1/3. What is the sum to infinity?', ['8', '6', '12', '4'], 1, 'S∞ = a ÷ (1 − r) = 4 ÷ (1 − 1/3) = 4 ÷ (2/3) = 6.'),
                tf('xq-higher-sequences-p2', 'A geometric series has a sum to infinity when the common ratio r satisfies −1 < r < 1.', true, 'When |r| < 1, rⁿ tends to zero, so the partial sums settle at a ÷ (1 − r).'),
                fill('xq-higher-sequences-p3', 'For the sequence u(n+1) = 4u(n) with u(0) = 3, the value of u(2) is [[1]].', [['48']], 'u(1) = 4 × 3 = 12 and u(2) = 4 × 12 = 48.'),
              ],
            }),
            pg('higher-sequences-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-sequences-q1', 'The recurrence u(n+1) = 0.2u(n) + 8 has a limit. What is it?', ['8', '10', '40', '16'], 1, 'Solve L = 0.2L + 8: 0.8L = 8, so L = 10. Since |0.2| < 1, the limit exists.'),
                num('xq-higher-sequences-q2', 'A geometric series has first term 12 and common ratio 1/4. Find its sum to infinity.', 16, 'S∞ = 12 ÷ (1 − 1/4) = 12 ÷ (3/4) = 16.'),
                fill('xq-higher-sequences-q3', 'The first five terms of the geometric series 2, 6, 18, … add up to [[1]].', [['242']], 'Here a = 2 and r = 3. S₅ = 2(3⁵ − 1) ÷ (3 − 1) = (243 − 1) = 242.'),
              ],
              blocks: [key('Recurrence limits come from L = aL + b; geometric sums use Sₙ = a(1 − rⁿ)/(1 − r), and S∞ = a/(1 − r) only when |r| < 1.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Sequences',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-higher-sequences-c1', 'For a geometric series, which condition makes a sum to infinity exist?', ['|r| > 1', '|r| = 1', '|r| < 1', 'r = 0 only'], 2, 'A sum to infinity exists exactly when the common ratio satisfies −1 < r < 1, that is |r| < 1.'),
          tf('xq-higher-sequences-c2', 'The recurrence u(n+1) = 3u(n) + 1 with u(0) = 1 gives u(1) = 4.', true, 'Substitute u(0) = 1: u(1) = 3 × 1 + 1 = 4.'),
          fill('xq-higher-sequences-c3', 'A geometric series has a = 10 and r = 1/2. Its sum to infinity is [[1]].', [['20']], 'S∞ = 10 ÷ (1 − 1/2) = 10 ÷ 0.5 = 20.'),
          match('xq-higher-sequences-c4', 'Match each recurrence to its limit.', ['u(n+1) = 0.5u(n) + 2', 'u(n+1) = 0.5u(n) + 5', 'u(n+1) = 0.2u(n) + 6'], ['10', '7.5', '4'], [2, 0, 1], 'Limits are b ÷ (1 − a): 2 ÷ 0.5 = 4, 5 ÷ 0.5 = 10, and 6 ÷ 0.8 = 7.5.'),
        ],
      },
      booster: [
        mcq('xq-higher-sequences-b1', 'What is the next term of the geometric sequence 2, 6, 18, 54, …?', ['108', '144', '162', '216'], 2, 'Each term is multiplied by 3, so 54 × 3 = 162.'),
        fill('xq-higher-sequences-b2', 'The recurrence u(n+1) = 0.1u(n) + 9 has limit [[1]].', [['10']], 'Solve L = 0.1L + 9: 0.9L = 9, so L = 10.'),
      ],
    },
  },
  {
    courseId: 'scotland-higher-maths',
    topic: {
      id: 'higher-vectors',
      title: 'Vectors',
      strand: 'Applications',
      yearHint: 'Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use vectors in two and three dimensions: components, magnitude, unit vectors, collinearity and geometric problems.',
      objectives: ['Use vectors in two and three dimensions to solve geometric problems.'],
      lessons: [
        {
          id: 'xl-higher-vectors',
          title: 'Vectors in two and three dimensions',
          subtitle: 'Components, magnitude, unit vectors and collinearity',
          objective: 'Find the magnitude and unit vector of a 2D or 3D vector and use vectors to test whether points are collinear.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Vector', meaning: 'A quantity with both size and direction, written in components such as (3, −2, 6).' },
            { term: 'Magnitude', meaning: 'The length of a vector. For (x, y, z) it is √(x² + y² + z²).' },
            { term: 'Unit vector', meaning: 'A vector with magnitude 1 in the same direction as the original vector.' },
          ],
          flashcards: [
            fc('Magnitude of the vector (x, y, z)', '√(x² + y² + z²).'),
            fc('How do you make a unit vector from a vector a?', 'Divide a by its magnitude.'),
          ],
          pages: [
            pg('higher-vectors-1', 'teach', 'Vectors and their lengths', {
              tutorLine: 'Hello, I am Felix. We will work with arrows in two and three dimensions.',
              blocks: [
                p('A vector can be written in components, such as **a** = (3, −2, 6). In two dimensions there are two components; in three dimensions there are three.'),
                p('The magnitude of a vector is its length: |(x, y, z)| = √(x² + y² + z²). For example, |(2, −3, 6)| = √(4 + 9 + 36) = √49 = 7.'),
                ul(['Add or subtract vectors component by component.', 'Multiply a vector by a scalar to change its length; a negative scalar reverses its direction.', 'Divide a vector by its magnitude to get a unit vector of length 1.']),
                key('Two nonzero vectors are parallel when one is a scalar multiple of the other. For points A, B and C, if vector BC is a scalar multiple of vector AB, the points are collinear because the directions are the same and they share point B.', 'Parallel vectors and collinear points'),
                tip('A common mistake is to forget to square each component. The magnitude uses squares, not the sum of the components themselves.', 'Common mistake'),
              ],
            }),
            pg('higher-vectors-2', 'example', 'Worked examples', {
              blocks: [
                eg('For a = (3, −2, 6), find |a| and the unit vector in the direction of a.', ['Square each component: 3² = 9, (−2)² = 4, 6² = 36.', 'Add: 9 + 4 + 36 = 49.', 'Take the square root: |a| = 7.', 'Divide each component by 7: the unit vector is (3/7, −2/7, 6/7).'], '|a| = 7, unit vector (3/7, −2/7, 6/7)'),
                eg('Show that A(1, 2), B(3, 6) and C(5, 10) are collinear.', ['Vector AB = (3 − 1, 6 − 2) = (2, 4).', 'Vector BC = (5 − 3, 10 − 6) = (2, 4).', 'BC = 1 × AB, so the vectors are parallel.', 'Both vectors pass through B, so A, B and C lie on one straight line.'], 'AB = BC = (2, 4), so the points are collinear'),
                tip('Using position vectors from the origin, vector AB = b − a.', 'Position vectors'),
              ],
            }),
            pg('higher-vectors-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-higher-vectors-p1', 'What is the magnitude of the vector (2, −3, 6)?', ['11', '7', '5', '49'], 1, '|(2, −3, 6)| = √(4 + 9 + 36) = √49 = 7.'),
                tf('xq-higher-vectors-p2', 'A unit vector always has magnitude 1.', true, 'A unit vector points in a direction and has length exactly 1 by definition.'),
                fill('xq-higher-vectors-p3', 'If p = (4, −2), the x-component of 3p is [[1]].', [['12']], 'Multiplying by the scalar 3 multiplies each component: 3 × 4 = 12 and 3 × (−2) = −6, so 3p = (12, −6).'),
              ],
            }),
            pg('higher-vectors-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-higher-vectors-q1', 'A(1, 0, 2) and B(4, 4, 2). What is the length of vector AB?', ['7', '5', '25', '6'], 1, 'AB = (4 − 1, 4 − 0, 2 − 2) = (3, 4, 0). Its length is √(9 + 16 + 0) = √25 = 5.'),
                fill('xq-higher-vectors-q2', 'The unit vector in the direction of (0, 3, 4) is (0, [[1]], [[2]]).', [['0.6', '3/5'], ['0.8', '4/5']], '|(0, 3, 4)| = √(0 + 9 + 16) = 5. Dividing by 5 gives (0, 3/5, 4/5) = (0, 0.6, 0.8).'),
                mcq('xq-higher-vectors-q3', 'Which statement is true about P(0, 0, 0), Q(1, 2, 2) and R(2, 4, 4)?', ['They form a right-angled triangle', 'They are collinear', 'They are all the same point', 'PQ is perpendicular to QR'], 1, 'PQ = (1, 2, 2) and QR = (1, 2, 2). The vectors are equal, so they are parallel and share point Q, which makes P, Q and R collinear.'),
              ],
              blocks: [key('Use components for addition and scalar multiples, √(x² + y² + z²) for magnitude, and scalar multiples to test for parallel vectors or collinear points.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Vectors',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-higher-vectors-c1', 'What is the magnitude of the vector (−3, 4)?', ['7', '5', '12', '25'], 1, '|(−3, 4)| = √(9 + 16) = √25 = 5.'),
          tf('xq-higher-vectors-c2', 'Points A, B and C are collinear when vector BC is a scalar multiple of vector AB.', true, 'A scalar multiple means the vectors are parallel, and because they share point B the three points lie on one straight line.'),
          fill('xq-higher-vectors-c3', 'If a = (2, 1, 2), then |a| = [[1]].', [['3']], '|a| = √(2² + 1² + 2²) = √(4 + 1 + 4) = √9 = 3.'),
          match('xq-higher-vectors-c4', 'Match each vector to its magnitude.', ['(1, 2, 2)', '(2, 3, 6)', '(1, 4, 8)'], ['9', '3', '7'], [1, 2, 0], '√(1 + 4 + 4) = 3, √(4 + 9 + 36) = 7 and √(1 + 16 + 64) = 9.'),
        ],
      },
      booster: [
        mcq('xq-higher-vectors-b1', 'Which vector is parallel to (2, −1, 3)?', ['(4, −2, 6)', '(4, 2, 6)', '(2, 1, 3)', '(6, −1, 3)'], 0, 'Multiplying (2, −1, 3) by the scalar 2 gives (4, −2, 6), so it has the same direction.'),
        fill('xq-higher-vectors-b2', '|(6, 8)| = [[1]].', [['10']], 'The magnitude is √(36 + 64) = √100 = 10.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-maths',
    topic: {
      id: 'ah-calculus',
      title: 'Calculus',
      strand: 'Calculus',
      yearHint: 'Advanced Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Differentiate composite, exponential and logarithmic functions with the chain rule and integrate by substitution.',
      objectives: ['Differentiate and integrate more complex functions.', 'Use further calculus techniques including the chain rule and integration by substitution.'],
      lessons: [
        {
          id: 'xl-ah-calculus',
          title: 'The chain rule and integration by substitution',
          subtitle: 'Composite functions, exponentials and logarithms',
          objective: 'Apply the chain rule to composite functions and use substitution to integrate products and quotients of related functions.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Chain rule', meaning: 'd/dx f(g(x)) = f′(g(x)) × g′(x): differentiate the outside function, then multiply by the derivative of the inside.' },
            { term: 'Integration by substitution', meaning: 'Changing the variable in an integral to undo a chain rule, for example letting u = x² + 1 so du = 2x dx.' },
            { term: 'Composite function', meaning: 'A function built by applying one function inside another, such as (3x + 1)⁵ or e^(x²).' },
          ],
          flashcards: [
            fc('State the chain rule for d/dx f(g(x))', 'f′(g(x)) × g′(x).'),
            fc('Integrate ∫ f′(x)/f(x) dx', 'ln|f(x)| + C.'),
          ],
          pages: [
            pg('ah-calculus-1', 'teach', 'Further differentiation and integration', {
              tutorLine: 'Hello, I am Felix. At Advanced Higher we differentiate functions built from other functions and integrate by changing the variable.',
              blocks: [
                p('The **chain rule** differentiates a function inside a function: d/dx f(g(x)) = f′(g(x)) × g′(x). For y = (3x + 1)⁵, the outside power gives 5(3x + 1)⁴ and the inside derivative gives 3.'),
                ul(['d/dx e^(kx) = k e^(kx)', 'd/dx e^(f(x)) = f′(x) e^(f(x))', 'd/dx ln(f(x)) = f′(x) ÷ f(x)']),
                p('**Integration by substitution** reverses the chain rule. Let u = f(x), so du = f′(x) dx, then rewrite the whole integral in terms of u.'),
                key('Useful substitution results: ∫f′(x)[f(x)]ⁿ dx = [f(x)]ⁿ⁺¹ ÷ (n + 1) + C, and ∫ f′(x)/f(x) dx = ln|f(x)| + C.', 'Going the other way'),
                tip('A common mistake is to forget the inside derivative. For (2x + 3)⁴ the answer is 4(2x + 3)³ × 2 = 8(2x + 3)³, not just 4(2x + 3)³.', 'Common mistake'),
              ],
            }),
            pg('ah-calculus-2', 'example', 'Worked examples', {
              blocks: [
                eg('Differentiate y = (3x + 1)⁵.', ['The inside function is 3x + 1, with derivative 3.', 'The outside power gives 5(3x + 1)⁴.', 'Multiply by the inside derivative: 5(3x + 1)⁴ × 3.'], 'dy/dx = 15(3x + 1)⁴'),
                eg('Find ∫2x(x² + 1)³ dx.', ['Let u = x² + 1, so du = 2x dx.', 'The integral becomes ∫u³ du.', 'Integrate: u⁴/4 + C.', 'Replace u: (x² + 1)⁴/4 + C.'], '(x² + 1)⁴/4 + C'),
                tip('Check an integration by differentiating the answer: (x² + 1)⁴/4 differentiates to 4(x² + 1)³ × 2x ÷ 4 = 2x(x² + 1)³.', 'Check by differentiating'),
              ],
            }),
            pg('ah-calculus-3', 'practice', 'Your turn', {
              tutorLine: 'Try these carefully.',
              questions: [
                mcq('xq-ah-calculus-p1', 'What is the derivative of (2x + 3)⁴?', ['4(2x + 3)³', '8(2x + 3)³', '2(2x + 3)³', '8(2x + 3)⁴'], 1, 'By the chain rule: 4(2x + 3)³ multiplied by the derivative of the inside, 2, gives 8(2x + 3)³.'),
                tf('xq-ah-calculus-p2', '∫ 2x e^(x²) dx = e^(x²) + C.', true, 'Differentiating e^(x²) with the chain rule gives 2x e^(x²), so e^(x²) is an antiderivative and + C gives the full family.'),
                fill('xq-ah-calculus-p3', 'd/dx e^(5x) = [[1]]e^(5x).', [['5']], 'For e^(kx), the derivative is k e^(kx). Here k = 5, so the answer is 5e^(5x).'),
              ],
            }),
            pg('ah-calculus-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ah-calculus-q1', 'What is ∫(2x + 1)² dx?', ['(2x + 1)³/6 + C', '(2x + 1)³/3 + C', '3(2x + 1)³ + C', '2(2x + 1)³ + C'], 0, 'Let u = 2x + 1, so du = 2 dx and dx = du/2. Then ∫u² du/2 = u³/6 + C = (2x + 1)³/6 + C. Differentiating it gives 3(2x + 1)² × 2 ÷ 6 = (2x + 1)².'),
                num('xq-ah-calculus-q2', 'For f(x) = ln(4x), find the value of f′(2).', 0.5, 'ln(4x) = ln 4 + ln x, so f′(x) = 1/x. At x = 2 this is 1/2 = 0.5.', { tolerance: 0.001 }),
                fill('xq-ah-calculus-q3', 'd/dx (x² + 1)³ = [[1]]x(x² + 1)².', [['6']], 'By the chain rule: 3(x² + 1)² × 2x = 6x(x² + 1)².'),
              ],
              blocks: [key('For composite functions multiply by the derivative of the inside. For integrals, substitute u for the inside function so du replaces the outside derivative.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Calculus',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-ah-calculus-c1', 'By the chain rule, what is d/dx f(g(x))?', ["f′(x) × g′(x)", "f′(g(x)) × g′(x)", "f(g′(x))", "f′(g(x)) + g′(x)"], 1, 'Differentiate the outside function with the inside left in place, then multiply by the derivative of the inside function.'),
          tf('xq-ah-calculus-c2', '∫ f′(x)/f(x) dx = ln|f(x)| + C.', true, 'Differentiating ln|f(x)| gives f′(x)/f(x), so ln|f(x)| + C is the family of antiderivatives.'),
          fill('xq-ah-calculus-c3', 'd/dx ln(x³) = [[1]]/x.', [['3']], 'ln(x³) = 3 ln x, so its derivative is 3/x. The chain rule gives the same result: 3x²/x³ = 3/x.'),
          match('xq-ah-calculus-c4', 'Match each function to its derivative.', ['e^(3x)', 'ln(2x)', '(x + 1)³'], ['3(x + 1)²', '3e^(3x)', '1/x'], [1, 2, 0], 'd/dx e^(3x) = 3e^(3x); d/dx ln(2x) = 1/x; d/dx (x + 1)³ = 3(x + 1)².'),
        ],
      },
      booster: [
        mcq('xq-ah-calculus-b1', 'What is the derivative of e^(2x)?', ['2e^(2x)', 'e^(2x)', '2xe^(2x)', 'e^(2x + 1)'], 0, 'For e^(kx) the derivative is k e^(kx), so with k = 2 the answer is 2e^(2x).'),
        fill('xq-ah-calculus-b2', '∫ 6x²(x³ + 1) dx = (x³ + 1)^[[1]] + C.', [['2']], 'Let u = x³ + 1, so du = 3x² dx and 6x² dx = 2 du. Then ∫2u du = u² + C = (x³ + 1)² + C.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-maths',
    topic: {
      id: 'ah-algebra',
      title: 'Algebra and matrices',
      strand: 'Expressions and functions',
      yearHint: 'Advanced Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Split rational expressions into partial fractions, expand binomials, and find determinants and inverses of 2×2 matrices.',
      objectives: ['Use partial fractions, the binomial theorem and matrices.'],
      lessons: [
        {
          id: 'xl-ah-algebra',
          title: 'Partial fractions, binomial series and matrices',
          subtitle: 'Splitting fractions, expanding powers and inverting matrices',
          objective: 'Express a rational function as partial fractions, use the binomial theorem and find the determinant and inverse of a 2×2 matrix.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Partial fractions', meaning: 'Writing one rational fraction as a sum of simpler fractions with linear or repeated factors in the denominators.' },
            { term: 'Binomial theorem', meaning: 'A formula for expanding (1 + x)ⁿ as 1 + nx + n(n − 1)/2! x² + …' },
            { term: 'Determinant', meaning: 'For a 2×2 matrix [[a, b], [c, d]] the value ad − bc; a matrix with determinant 0 has no inverse.' },
          ],
          flashcards: [
            fc('Determinant of [[a, b], [c, d]]', 'ad − bc.'),
            fc('First three terms of (1 + x)ⁿ for any real n', '1 + nx + n(n − 1)/2 x².'),
          ],
          pages: [
            pg('ah-algebra-1', 'teach', 'Fractions, binomials and matrices', {
              tutorLine: 'Hello, I am Felix. We will split fractions apart, expand powers that are not positive whole numbers, and work with matrices.',
              blocks: [
                p('**Partial fractions** break a single rational expression into simpler pieces. For distinct linear factors, write (px + q) ÷ ((x − a)(x − b)) as A/(x − a) + B/(x − b), multiply through by the denominator, then substitute x = a and x = b to find A and B.'),
                p('The **binomial theorem** expands (1 + x)ⁿ = 1 + nx + n(n − 1)/2! x² + … For any real n the series converges when |x| < 1.'),
                ul(['A 2×2 matrix multiplies rows by columns.', 'The determinant of [[a, b], [c, d]] is ad − bc.', 'If ad − bc is not zero, the inverse is (1/(ad − bc)) × [[d, −b], [−c, a]].']),
                key('A matrix is singular when its determinant is 0, and it has no inverse. Multiplying a matrix by its inverse gives the identity matrix I.', 'Inverses'),
                tip('A common mistake is to swap the leading diagonal entries without changing the signs of the other two. In the inverse, a and d swap places and b and c change sign.', 'Common mistake'),
              ],
            }),
            pg('ah-algebra-2', 'example', 'Worked examples', {
              blocks: [
                eg('Express (5x + 1) ÷ ((x − 1)(x + 2)) in partial fractions.', ['Write (5x + 1) ÷ ((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2).', 'Multiply out: 5x + 1 = A(x + 2) + B(x − 1).', 'Put x = 1: 6 = 3A, so A = 2.', 'Put x = −2: −9 = −3B, so B = 3.', 'Check: 2(x + 2) + 3(x − 1) = 5x + 1.'], '2/(x − 1) + 3/(x + 2)'),
                eg('For A = [[3, 1], [2, 4]], find the determinant and the inverse.', ['Determinant = 3 × 4 − 1 × 2 = 12 − 2 = 10.', 'For [[a, b], [c, d]], the inverse is (1/det)[[d, −b], [−c, a]].', 'Swap 3 and 4, change signs of 1 and 2, and divide by 10.'], 'det = 10; inverse = (1/10)[[4, −1], [−2, 3]]'),
                tip('Check an inverse by multiplying: A × A⁻¹ should give [[1, 0], [0, 1]].', 'Quick check'),
              ],
            }),
            pg('ah-algebra-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ah-algebra-p1', 'What is the determinant of [[5, 2], [3, 4]]?', ['26', '6', '14', '20'], 2, 'Determinant = 5 × 4 − 2 × 3 = 20 − 6 = 14.'),
                tf('xq-ah-algebra-p2', 'A 2×2 matrix with determinant 0 has no inverse.', true, 'An inverse requires division by the determinant, so a zero determinant makes the matrix singular and no inverse exists.'),
                fill('xq-ah-algebra-p3', 'In the expansion of (1 + x)⁴, the coefficient of x² is [[1]].', [['6']], 'The x² coefficient is n(n − 1)/2 = 4 × 3 ÷ 2 = 6.'),
              ],
            }),
            pg('ah-algebra-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ah-algebra-q1', 'In the expansion of (1 + x)⁶, what is the coefficient of x²?', ['6', '15', '30', '20'], 1, 'Coefficient of x² = n(n − 1)/2 = 6 × 5 ÷ 2 = 15.'),
                mcq('xq-ah-algebra-q2', 'Which is the partial fraction decomposition of (3x + 5) ÷ ((x + 1)(x + 2))?', ['2/(x + 1) + 1/(x + 2)', '1/(x + 1) + 2/(x + 2)', '2/(x + 1) − 1/(x + 2)', '3/(x + 1) + 5/(x + 2)'], 0, 'Let 3x + 5 = A(x + 2) + B(x + 1). Putting x = −1 gives A = 2; putting x = −2 gives B = 1. Check: 2(x + 2) + (x + 1) = 3x + 5.'),
                num('xq-ah-algebra-q3', 'Find the determinant of the matrix [[7, 2], [1, 3]].', 19, 'Determinant = 7 × 3 − 2 × 1 = 21 − 2 = 19.', { tolerance: 0.001 }),
              ],
              blocks: [key('Use substitution at the factor roots for partial fractions, n(n − 1)/2 for the x² coefficient of (1 + x)ⁿ, and ad − bc for 2×2 determinants.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Algebra and matrices',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-ah-algebra-c1', 'What is the determinant of [[2, 5], [1, 3]]?', ['1', '11', '−1', '7'], 0, 'Determinant = 2 × 3 − 5 × 1 = 6 − 5 = 1.'),
          tf('xq-ah-algebra-c2', 'The binomial expansion (1 + x)ⁿ = 1 + nx + n(n − 1)/2 x² + … is valid for any real n when |x| < 1.', true, 'For any real n the series converges whenever |x| < 1; when n is a positive whole number the series ends after n + 1 terms.'),
          fill('xq-ah-algebra-c3', 'In the partial fractions 4 ÷ (x(x + 2)) = A/x + B/(x + 2), A = [[1]] and B = [[2]].', [['2'], ['-2', '−2']], 'Multiply out: 4 = A(x + 2) + Bx. Put x = 0: 4 = 2A, so A = 2. Put x = −2: 4 = −2B, so B = −2. Check: 2(x + 2) − 2x = 4.'),
          match('xq-ah-algebra-c4', 'Match each matrix to its determinant.', ['[[3, 0], [0, 2]]', '[[1, 4], [2, 3]]', '[[5, 1], [3, 2]]'], ['7', '6', '−5'], [1, 2, 0], 'Determinants are ad − bc: 6 − 0 = 6, 3 − 8 = −5, and 10 − 3 = 7.'),
        ],
      },
      booster: [
        mcq('xq-ah-algebra-b1', 'What is the determinant of [[6, 1], [2, 3]]?', ['16', '20', '8', '12'], 0, 'Determinant = 6 × 3 − 1 × 2 = 18 − 2 = 16.'),
        fill('xq-ah-algebra-b2', 'In the expansion of (1 + x)⁵, the coefficient of x is [[1]].', [['5']], 'The x term in (1 + x)ⁿ is nx, so the coefficient is 5.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-maths',
    topic: {
      id: 'ah-geometry',
      title: 'Geometry and vectors',
      strand: 'Relationships and calculus',
      yearHint: 'Advanced Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use vectors in three dimensions to describe lines and planes, test whether points lie on a plane, and use the scalar product.',
      objectives: ['Use vectors, lines and planes in three dimensions.'],
      lessons: [
        {
          id: 'xl-ah-geometry',
          title: 'Lines and planes in three dimensions',
          subtitle: 'Vector equations, normals and the scalar product',
          objective: 'Write and use the vector equation of a line, the normal equation of a plane, and the scalar product of two vectors.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Direction vector', meaning: 'A vector that gives the direction of a line, written d in the equation r = a + t d.' },
            { term: 'Normal vector', meaning: 'A vector perpendicular to a plane, written n in the equation r · n = k.' },
            { term: 'Scalar product', meaning: 'u · v = u₁v₁ + u₂v₂ + u₃v₃; it is zero when the vectors are perpendicular.' },
          ],
          flashcards: [
            fc('Vector equation of a line through point a in direction d', 'r = a + t d.'),
            fc('Equation of a plane with normal n through point p', 'r · n = p · n.'),
          ],
          pages: [
            pg('ah-geometry-1', 'teach', 'Describing lines and planes', {
              tutorLine: 'Hello, I am Felix. We will describe lines and flat surfaces in three-dimensional space with vectors.',
              blocks: [
                p('A line in three dimensions is described by **r = a + t d**, where a is the position vector of a point on the line, d is the direction vector, and t is a real number. Each value of t gives a point on the line.'),
                p('A plane is described by its **normal vector** n, which is perpendicular to every direction in the plane. If the plane passes through a point with position vector p, its equation is r · n = p · n, which is often written using components such as 2x + 3y − z = 3.'),
                p('The **scalar product** of u = (u₁, u₂, u₃) and v = (v₁, v₂, v₃) is u · v = u₁v₁ + u₂v₂ + u₃v₃.'),
                key('Two nonzero vectors are perpendicular exactly when their scalar product is zero. The vector n in r · n = k is a normal to the plane, so its components are the coefficients of x, y and z.', 'Scalar product and normals'),
                tip('A common mistake is to read the direction vector from the point, or the other way round. In r = (1, 0, 2) + t(3, −1, 2) the point is (1, 0, 2) and the direction is (3, −1, 2).', 'Common mistake'),
              ],
            }),
            pg('ah-geometry-2', 'example', 'Worked examples', {
              blocks: [
                eg('A line passes through A(1, 2, 3) with direction d = (2, −1, 4). Find its equation and the point where t = 2.', ['The line is r = (1, 2, 3) + t(2, −1, 4).', 'At t = 2: r = (1, 2, 3) + (4, −2, 8).', 'Add component by component: (1 + 4, 2 − 2, 3 + 8).'], 'r = (1, 2, 3) + t(2, −1, 4); point (5, 0, 11)'),
                eg('Find the equation of the plane with normal n = (2, 3, −1) through P(1, 1, 2).', ['The equation is r · n = p · n.', 'p · n = 1 × 2 + 1 × 3 + 2 × (−1) = 2 + 3 − 2 = 3.', 'So r · (2, 3, −1) = 3.', 'In components this is 2x + 3y − z = 3. Check Q(2, 1, 4): 4 + 3 − 4 = 3, so Q lies on the plane.'], '2x + 3y − z = 3'),
                tip('If a point lies on r · n = k, substituting its coordinates must give k.', 'Check a point'),
              ],
            }),
            pg('ah-geometry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ah-geometry-p1', 'A line has equation r = (1, 0, 2) + t(3, −1, 2). Which point lies on the line?', ['(4, −1, 4)', '(3, −1, 2)', '(1, 1, 4)', '(4, 1, 4)'], 0, 'At t = 1, r = (1 + 3, 0 − 1, 2 + 2) = (4, −1, 4). Check the others: none gives a consistent single value of t.'),
                tf('xq-ah-geometry-p2', 'Two nonzero vectors are perpendicular when their scalar product is zero.', true, 'The scalar product of perpendicular vectors is zero, and the converse holds for nonzero vectors in three dimensions.'),
                fill('xq-ah-geometry-p3', 'For u = (1, 2, 3) and v = (4, −1, 2), the scalar product u · v = [[1]].', [['8']], 'u · v = 1 × 4 + 2 × (−1) + 3 × 2 = 4 − 2 + 6 = 8.'),
              ],
            }),
            pg('ah-geometry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ah-geometry-q1', 'What is the scalar product of u = (2, −1, 3) and v = (1, 4, −2)?', ['−8', '8', '0', '−4'], 0, 'u · v = 2 × 1 + (−1) × 4 + 3 × (−2) = 2 − 4 − 6 = −8.'),
                num('xq-ah-geometry-q2', 'The line r = (1, 1, 0) + t(2, 1, 3) has a point at t = 2. Find its z-coordinate.', 6, 'The z-coordinate is 0 + 2 × 3 = 6, so the point is (5, 3, 6).', { tolerance: 0.001 }),
                fill('xq-ah-geometry-q3', 'The plane r · (1, 2, 2) = 9 passes through the point (1, 1, [[1]]).', [['3']], 'Substitute: 1 × 1 + 2 × 1 + 2z = 9, so 3 + 2z = 9, 2z = 6 and z = 3.'),
              ],
              blocks: [key('Lines use r = a + t d, planes use r · n = k with normal n, and the scalar product u · v is zero for perpendicular vectors.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Geometry and vectors',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-ah-geometry-c1', 'Which is a normal vector to the plane 3x − y + 2z = 5?', ['(3, −1, 2)', '(5, 0, 0)', '(3, 1, 2)', '(−1, 3, 2)'], 0, 'A plane written as ax + by + cz = k has normal (a, b, c), so here the normal is (3, −1, 2).'),
          tf('xq-ah-geometry-c2', 'The vector equation r = a + t d describes a straight line through point a in direction d.', true, 'Adding multiples of the direction vector d to the point a traces out the whole straight line.'),
          fill('xq-ah-geometry-c3', 'For u = (1, 0, 2) and v = (3, 1, 0), u · v = [[1]].', [['3']], 'u · v = 1 × 3 + 0 × 1 + 2 × 0 = 3.'),
          match('xq-ah-geometry-c4', 'Match each point to the plane it lies on.', ['(1, 2, 3)', '(4, 4, 1)', '(3, 0, 4)'], ['x − y = 0', 'x + y + z = 6', '2x + z = 10'], [1, 0, 2], '(1, 2, 3) gives 1 + 2 + 3 = 6. (4, 4, 1) gives 4 − 4 = 0. (3, 0, 4) gives 6 + 4 = 10.'),
        ],
      },
      booster: [
        mcq('xq-ah-geometry-b1', 'What is the magnitude of the vector (1, 2, 2)?', ['9', '3', '5', '6'], 1, '|(1, 2, 2)| = √(1 + 4 + 4) = √9 = 3.'),
        fill('xq-ah-geometry-b2', 'The plane 2x + y − z = 4 has normal vector (2, [[1]], −1).', [['1']], 'The normal vector is made from the coefficients of x, y and z, which are 2, 1 and −1.'),
      ],
    },
  },
  {
    courseId: 'scotland-ah-maths',
    topic: {
      id: 'ah-number-theory',
      title: 'Number theory and methods',
      strand: 'Applications',
      yearHint: 'Advanced Higher',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use proof by induction, divisibility arguments, prime factorisation and highest common factors in number theory problems.',
      objectives: ['Use proof by induction and number theory methods.'],
      lessons: [
        {
          id: 'xl-ah-number-theory',
          title: 'Proof by induction and number theory',
          subtitle: 'Base case, inductive step, divisibility and primes',
          objective: 'Set out a proof by induction for sums and divisibility statements and use prime factorisation and highest common factors.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Induction', meaning: 'A proof method: prove the base case, assume the statement for n = k, then prove it for n = k + 1.' },
            { term: 'Divisible', meaning: 'An integer a is divisible by b when a = kb for some integer k.' },
            { term: 'Prime factorisation', meaning: 'Writing a whole number greater than 1 as a product of prime numbers; every such number has exactly one prime factorisation.' },
          ],
          flashcards: [
            fc('What are the three steps of proof by induction?', 'Base case; assume true for n = k; prove true for n = k + 1.'),
            fc('Prime factorisation of 60', '2² × 3 × 5.'),
          ],
          pages: [
            pg('ah-number-theory-1', 'teach', 'Proof by induction and number facts', {
              tutorLine: 'Hello, I am Felix. We will prove statements for every whole number using induction, and use basic number theory.',
              blocks: [
                p('**Proof by induction** proves a statement for all integers n ≥ 1 in three steps: 1. Show it is true for the base case, usually n = 1. 2. Assume it is true for n = k. 3. Use that assumption to prove it is true for n = k + 1.'),
                p('For a sum, the successor step adds the next term to the sum for n = k. For example, the odd numbers are 1, 3, 5, … and the term after 2k − 1 is 2(k + 1) − 1 = 2k + 1.'),
                ul(['A prime number has exactly two factors: 1 and itself.', 'Every whole number greater than 1 can be written as a product of primes, and that factorisation is unique apart from order.', 'The highest common factor (HCF) of two numbers is the largest number that divides both.']),
                key('In a divisibility proof, write the assumption as an equation, such as 3^(2k) − 1 = 8m, and rearrange the next case until you can factor out the divisor.', 'Divisibility proofs'),
                tip('A common mistake is to skip the base case or to assume the result for n = k + 1 instead of proving it. Always show the base case, state the assumption clearly, and then do the algebra.', 'Common mistake'),
              ],
            }),
            pg('ah-number-theory-2', 'example', 'Worked examples', {
              blocks: [
                eg('Prove by induction that 1 + 2 + … + n = n(n + 1)/2.', ['Base case n = 1: left side 1; right side 1 × 2/2 = 1. True.', 'Assume the result for n = k: 1 + 2 + … + k = k(k + 1)/2.', 'Add the next term k + 1: k(k + 1)/2 + (k + 1).', 'Take out (k + 1): (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2, which is the result for n = k + 1.', 'By induction the statement holds for all n ≥ 1.'], 'Proved for all n ≥ 1'),
                eg('Prove that 3^(2n) − 1 is divisible by 8 for all n ≥ 1.', ['Base case n = 1: 3² − 1 = 9 − 1 = 8, which is divisible by 8.', 'Assume 3^(2k) − 1 = 8m for some integer m, so 3^(2k) = 8m + 1.', 'For n = k + 1: 3^(2(k+1)) − 1 = 9 × 3^(2k) − 1.', 'Substitute: 9(8m + 1) − 1 = 72m + 9 − 1 = 72m + 8 = 8(9m + 1).', 'This is a multiple of 8, so by induction the statement holds for all n ≥ 1.'], 'Proved: 3^(2n) − 1 is always a multiple of 8'),
                tip('Write the assumption as an equation with an integer m or k so you can substitute it in the successor step.', 'Proof tip'),
              ],
            }),
            pg('ah-number-theory-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ah-number-theory-p1', 'In proof by induction, what must be proved first?', ['The base case', 'The general case for n', 'The converse', 'The contrapositive'], 0, 'Induction starts with the base case, usually n = 1, then moves on to the assumption and the successor step.'),
                tf('xq-ah-number-theory-p2', 'Showing that 3^(2n) − 1 is divisible by 8 when n = 1 is enough on its own to prove it for all n.', false, 'The base case only shows the statement for n = 1. You also need the assumption for n = k and the proof for n = k + 1.'),
                fill('xq-ah-number-theory-p3', 'To prove 2ⁿ > n for all n ≥ 1 by induction, the base case is n = [[1]].', [['1']], 'The statement is claimed for all n ≥ 1, so the base case is the smallest value, n = 1: 2¹ = 2 > 1.'),
              ],
            }),
            pg('ah-number-theory-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ah-number-theory-q1', 'For the sum 1 + 3 + … + (2n − 1) = n², after assuming the result for n = k, which term do you add in the successor step?', ['2k + 1', 'k + 1', '2k − 1', 'k²'], 0, 'The next odd number after 2k − 1 is 2(k + 1) − 1 = 2k + 1, and k² + 2k + 1 = (k + 1)².'),
                num('xq-ah-number-theory-q2', 'What is the value of 2³ × 3²?', 72, '2³ = 8 and 3² = 9, so 8 × 9 = 72.', { tolerance: 0.001 }),
                fill('xq-ah-number-theory-q3', 'The prime factorisation of 60 is 2² × 3 × [[1]].', [['5']], '60 = 4 × 15 = 2² × 3 × 5, and 5 is prime, so this is the complete prime factorisation.'),
              ],
              blocks: [key('Induction needs a base case, an assumption for n = k and a proof for n = k + 1. Number theory uses primes, divisibility and index laws.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Number theory and methods',
        passMark: 70,
        minutes: 6,
        questions: [
          mcq('xq-ah-number-theory-c1', 'Which of these numbers is prime?', ['21', '27', '29', '33'], 2, '29 has only two factors, 1 and 29. The others are 3 × 7, 3 × 9 and 3 × 11.'),
          tf('xq-ah-number-theory-c2', 'In the inductive step you assume the statement is true for n = k and prove it for n = k + 1.', true, 'That assumption is the induction hypothesis; using it to prove the next case completes the inductive step.'),
          fill('xq-ah-number-theory-c3', 'The sum of the first n odd numbers is 1 + 3 + 5 + … + (2n − 1) = n^[[1]].', [['2']], 'The sum equals n². For n = 3, 1 + 3 + 5 = 9 = 3².'),
          match('xq-ah-number-theory-c4', 'Match each value of n to the sum of the first n odd numbers.', ['n = 1', 'n = 3', 'n = 5'], ['25', '1', '9'], [1, 0, 2], 'The sum of the first n odd numbers is n²: 1² = 1, 3² = 9 and 5² = 25.'),
        ],
      },
      booster: [
        mcq('xq-ah-number-theory-b1', 'What is the base case for a proof that a statement holds for all n ≥ 1?', ['n = 0', 'n = 1', 'n = k', 'n = k + 1'], 1, 'The base case is the smallest value the statement covers, which is n = 1 here.'),
        fill('xq-ah-number-theory-b2', 'The highest common factor of 12 and 18 is [[1]].', [['6']], '12 = 2² × 3 and 18 = 2 × 3², so the HCF is 2 × 3 = 6.'),
      ],
    },
  },
];
