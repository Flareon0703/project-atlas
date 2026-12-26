import { eg, fc, fill, key, match, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Wales post-16 expansion file (W7): A-Level Mathematics (pure, statistics and mechanics),
 * Chemistry, Physics, Psychology and French, aligned to the mapped topics.
 */
export const expW7: TopicExpansion[] = [
  {
    courseId: 'wales-post16-maths',
    topic: {
      id: 'wales-p16-maths-pure',
      title: 'Pure mathematics',
      strand: 'Pure',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use the discriminant, differentiate and integrate powers of x, classify stationary points, and use circle geometry and vectors.',
      objectives: ['Use algebra, functions, coordinate geometry, calculus and vectors.'],
      lessons: [
        {
          id: 'xl-wales-p16-maths-pure',
          title: 'Pure mathematics: algebra, calculus and vectors',
          subtitle: 'Quadratics, differentiation, integration and circle geometry',
          objective: 'Use the discriminant, differentiate and integrate powers of x, classify stationary points, and use circle equations and vectors.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Discriminant', meaning: 'For a quadratic ax² + bx + c, the value b² − 4ac. Its sign tells you how many real roots there are.' },
            { term: 'Stationary point', meaning: 'A point on a curve where the gradient is zero, so dy/dx = 0.' },
            { term: 'Position vector', meaning: 'A vector that gives the position of a point relative to the origin.' },
          ],
          flashcards: [
            fc('What does the discriminant tell you if b² − 4ac < 0?', 'The quadratic has no real roots, so the curve does not cross the x-axis.'),
            fc('What is the gradient of a line perpendicular to a line with gradient m?', '−1/m, because the product of the two gradients is −1.'),
          ],
          pages: [
            pg('wales-p16-maths-pure-1', 'teach', 'Algebra, calculus and vectors', {
              tutorLine: 'Hello, I am Felix. Let us link quadratics, graphs, calculus and vectors into one toolkit for A-Level.', 
              blocks: [
                p('For a quadratic **ax² + bx + c = 0**, the **discriminant** is b² − 4ac. If it is positive, there are two distinct real roots. If it is zero, there is one repeated root. If it is negative, there are no real roots, so the curve never meets the x-axis. **Completing the square** rewrites ax² + bx + c as a(x + p)² + q, which shows the minimum or maximum point directly.'),
                table(['Function y', 'Derivative dy/dx', 'Integral ∫y dx'], [
                  ['xⁿ', 'nxⁿ⁻¹', 'xⁿ⁺¹/(n + 1) + c (n ≠ −1)'],
                  ['5x + 2', '5', '2.5x² + 2x + c'],
                  ['x³', '3x²', 'x⁴/4 + c'],
                ]),
                p('**Coordinate geometry:** a straight line has equation y = mx + c, where m is the gradient. A line perpendicular to it has gradient −1/m. A circle with centre (a, b) and radius r has equation (x − a)² + (y − b)² = r². A **vector** such as a = 3i + 4j has magnitude |a| = √(3² + 4²) = 5. Vectors add component by component, and a position vector gives a point’s place from the origin.'),
                key('At a stationary point dy/dx = 0. The second derivative classifies it: d²y/dx² > 0 gives a minimum, and d²y/dx² < 0 gives a maximum.', 'Remember'),
                tip('Always add + c when you find an indefinite integral, and never forget it in an exam answer.', 'Common mistake'),
              ],
            }),
            pg('wales-p16-maths-pure-2', 'example', 'Working it out', {
              blocks: [
                eg('Find and classify the stationary point of y = x² − 4x + 1.', ['Differentiate: dy/dx = 2x − 4.', 'Set dy/dx = 0: 2x − 4 = 0, so x = 2.', 'Substitute x = 2: y = 4 − 8 + 1 = −3. The point is (2, −3).', 'Differentiate again: d²y/dx² = 2. This is positive, so the point is a minimum.'], '(2, −3), a minimum'),
                eg('Find the radius of the circle (x − 3)² + (y + 1)² = 25.', ['Compare with (x − a)² + (y − b)² = r².', 'The centre is (3, −1), because y + 1 = y − (−1).', 'r² = 25, so r = 5 (the radius must be positive).'], 'radius 5, centre (3, −1)'),
                tip('If the equation has y + 1 inside the bracket, the y-coordinate of the centre is −1, not +1.', 'Quick tip'),
              ],
            }),
            pg('wales-p16-maths-pure-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check every sign carefully.',
              questions: [
                mcq('xq-wales-p16-maths-pure-p1', 'For y = x² + 2x + 5, what does the discriminant tell you?', ['Two distinct real roots', 'One repeated real root', 'No real roots', 'The curve has no y-intercept'], 2, 'b² − 4ac = 2² − 4 × 1 × 5 = 4 − 20 = −16. A negative discriminant means no real roots.'),
                tf('xq-wales-p16-maths-pure-p2', 'If dy/dx = 3x², then y = x³ + c for some constant c.', true, 'Integrating 3x² gives x³ + c, because the derivative of x³ is 3x².'),
                fill('xq-wales-p16-maths-pure-p3', 'Differentiate y = x⁴. dy/dx = [[1]].', [['4x³', '4x^3', '4x3']], 'Using d/dx(xⁿ) = nxⁿ⁻¹ with n = 4 gives 4x³.'),
              ],
            }),
            pg('wales-p16-maths-pure-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-p16-maths-pure-q1', 'What is the gradient of the tangent to y = x³ at x = 2?', ['6', '8', '12', '24'], 2, 'dy/dx = 3x². At x = 2 this is 3 × 2² = 3 × 4 = 12.'),
                fill('xq-wales-p16-maths-pure-q2', 'Complete the indefinite integral: ∫4x dx = 2x² + [[1]].', [['c']], 'The integral of 4x is 2x², and an indefinite integral needs the constant of integration c.'),
                match('xq-wales-p16-maths-pure-q3', 'Match each curve to its derivative.', ['y = 5x + 2', 'y = x²', 'y = 6x³'], ['2x', '18x²', '5'], [2, 0, 1], 'The derivative of 5x + 2 is 5. The derivative of x² is 2x. The derivative of 6x³ is 18x².'),
              ],
              blocks: [key('Differentiation gives gradients; integration reverses it. Complete the square to find turning points, and compare circle equations with (x − a)² + (y − b)² = r².', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Pure mathematics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-p16-maths-pure-c1', 'The circle (x − 3)² + (y + 1)² = 25 has which centre and radius?', ['Centre (3, −1), radius 5', 'Centre (−3, 1), radius 5', 'Centre (3, −1), radius 25', 'Centre (−3, −1), radius 5'], 0, 'The centre is (3, −1) and the radius is √25 = 5.'),
          tf('xq-wales-p16-maths-pure-c2', 'Two straight lines with gradients 2 and −1/2 are perpendicular.', true, 'The product of the gradients is 2 × (−1/2) = −1, so the lines are perpendicular.'),
          fill('xq-wales-p16-maths-pure-c3', 'For ax² + bx + c = 0, the discriminant is b² − [[1]]ac.', [['4']], 'The discriminant of ax² + bx + c is b² − 4ac.'),
          num('xq-wales-p16-maths-pure-c4', 'Find the gradient of y = x² + 3x at x = 3.', 9, 'dy/dx = 2x + 3. At x = 3 this is 2 × 3 + 3 = 9.'),
        ],
      },
      booster: [
        mcq('xq-wales-p16-maths-pure-b1', 'Which of these is the indefinite integral of 6x²?', ['12x + c', '2x³ + c', '6x³ + c', '3x³ + c'], 1, 'The integral of x² is x³/3, so the integral of 6x² is 6 × x³/3 + c = 2x³ + c.'),
        tf('xq-wales-p16-maths-pure-b2', 'If the second derivative at a stationary point is negative, the point is a local maximum.', true, 'A negative second derivative means the curve is shaped like a peak, so the stationary point is a maximum.'),
      ],
    },
  },
  {
    courseId: 'wales-post16-maths',
    topic: {
      id: 'wales-p16-maths-applied',
      title: 'Statistics and mechanics',
      strand: 'Applied',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use probability rules, the binomial distribution, SUVAT equations for constant acceleration, and Newton’s second law with forces.',
      objectives: ['Apply statistics, probability, kinematics and forces.'],
      lessons: [
        {
          id: 'xl-wales-p16-maths-applied',
          title: 'Statistics, probability and mechanics',
          subtitle: 'Probability rules, the binomial distribution, SUVAT and forces',
          objective: 'Apply probability rules, use the binomial distribution, choose the right SUVAT equation, and solve force problems with F = ma.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Independent events', meaning: 'Events where the outcome of one does not change the probability of the other.' },
            { term: 'Binomial distribution', meaning: 'The distribution of the number of successes in n independent trials, each with the same probability p of success.' },
            { term: 'Acceleration', meaning: 'The rate of change of velocity, measured in m/s². It is constant only when the SUVAT equations apply.' },
          ],
          flashcards: [
            fc('Give the addition rule for probability.', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'),
            fc('What are the SUVAT equations for constant acceleration?', 'v = u + at, s = ut + ½at², v² = u² + 2as, s = ½(u + v)t, s = vt − ½at².'),
          ],
          pages: [
            pg('wales-p16-maths-applied-1', 'teach', 'Probability, data and motion', {
              tutorLine: 'Hi, I am Felix. Let us use probability rules, the binomial model and the SUVAT equations for motion.', 
              blocks: [
                p('**Probability:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For **independent** events, P(A ∩ B) = P(A) × P(B). **Conditional probability** is P(A | B) = P(A ∩ B) ÷ P(B), for P(B) > 0. A **binomial** model fits when there is a fixed number n of trials, two outcomes (success or failure), a constant probability p, and the trials are independent. For X ~ B(n, p), the mean is np.'),
                table(['Quantity', 'Symbol', 'SI unit'], [
                  ['Initial velocity', 'u', 'm/s'],
                  ['Final velocity', 'v', 'm/s'],
                  ['Acceleration', 'a', 'm/s²'],
                  ['Displacement', 's', 'm'],
                  ['Time', 't', 's'],
                ]),
                p('**Mechanics:** when acceleration is constant, use the SUVAT equations: v = u + at, s = ut + ½at² and v² = u² + 2as. Each equation leaves out one quantity, so choose the one you do not need. Displacement is a vector: a negative value means the opposite direction. For **forces**, Newton’s second law says F = ma, where F is the resultant force in newtons. Weight is W = mg, and friction always opposes motion.'),
                key('SUVAT equations apply only when acceleration is constant. When acceleration changes, use a velocity–time graph or a variable-acceleration method instead.', 'Remember'),
                tip('A common mistake is to use F = ma with only one of several forces. First find the resultant force by adding forces as vectors.', 'Watch out'),
              ],
            }),
            pg('wales-p16-maths-applied-2', 'example', 'Working it out', {
              blocks: [
                eg('A car accelerates from rest at 2 m/s² for 5 s. Find its final velocity and the distance travelled.', ['Use v = u + at with u = 0: v = 0 + 2 × 5 = 10 m/s.', 'Use s = ut + ½at²: s = 0 + ½ × 2 × 5².', '= ½ × 2 × 25 = 25 m.'], 'v = 10 m/s, s = 25 m'),
                eg('A and B are independent with P(A) = 0.4 and P(B) = 0.3. Find P(A and B) and P(A or B).', ['P(A and B) = P(A) × P(B) = 0.4 × 0.3 = 0.12.', 'P(A or B) = P(A) + P(B) − P(A and B).', '= 0.4 + 0.3 − 0.12 = 0.58.'], '0.12 and 0.58'),
                tip('Write down what you know (u, v, a, s, t) before choosing an equation. The missing letter tells you which SUVAT equation to use.', 'Quick tip'),
              ],
            }),
            pg('wales-p16-maths-applied-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Show each step.',
              questions: [
                mcq('xq-wales-p16-maths-applied-p1', 'Which of these is a condition for a binomial distribution?', ['A fixed number of independent trials', 'The probability of success changes at every trial', 'There are more than two possible outcomes', 'The trials depend on each other'], 0, 'A binomial distribution needs a fixed number of independent trials, two outcomes and a constant probability of success.'),
                tf('xq-wales-p16-maths-applied-p2', 'An object moving at constant velocity has zero acceleration.', true, 'Acceleration is the rate of change of velocity. If the velocity does not change, the acceleration is zero.'),
                fill('xq-wales-p16-maths-applied-p3', 'The SUVAT equation v² = u² + 2as links velocity, acceleration and [[1]].', [['displacement', 'distance']], 'In v² = u² + 2as, the letter s stands for displacement (the distance moved in a straight line when there is no change of direction).'),
              ],
            }),
            pg('wales-p16-maths-applied-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-p16-maths-applied-q1', 'A ball is dropped from rest and falls for 3 s. Use g = 9.8 m/s². How far does it fall?', ['14.7 m', '29.4 m', '44.1 m', '88.2 m'], 2, 'Use s = ut + ½at² with u = 0 and a = 9.8: s = ½ × 9.8 × 3² = ½ × 9.8 × 9 = 44.1 m.'),
                fill('xq-wales-p16-maths-applied-q2', 'For independent events, P(A ∩ B) = P(A) × [[1]].', [['p(b)']], 'When events are independent, you multiply the probability of A by the probability of B.'),
                num('xq-wales-p16-maths-applied-q3', 'X ~ B(10, 0.3). Find the mean of X.', 3, 'The mean of a binomial distribution is np = 10 × 0.3 = 3.'),
              ],
              blocks: [key('Use the addition rule for “or”, multiplication for independent events, np for the binomial mean, and SUVAT only for constant acceleration.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Statistics and mechanics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-p16-maths-applied-c1', 'A force of 12 N acts on a 3 kg mass on a smooth surface. Find the acceleration.', ['4 m/s²', '36 m/s²', '9 m/s²', '0.25 m/s²'], 0, 'Use F = ma, so a = F ÷ m = 12 ÷ 3 = 4 m/s².'),
          tf('xq-wales-p16-maths-applied-c2', 'For P(B) > 0, the conditional probability P(A | B) equals P(A ∩ B) ÷ P(B).', true, 'This is the definition of conditional probability: the probability of A given B is the overlap divided by P(B).'),
          fill('xq-wales-p16-maths-applied-c3', 'Newton’s second law states that F = [[1]].', [['ma', 'm a', 'm × a']], 'Newton’s second law says resultant force equals mass multiplied by acceleration: F = ma.'),
          match('xq-wales-p16-maths-applied-c4', 'Match each quantity to its SI unit.', ['Velocity', 'Acceleration', 'Force'], ['m/s²', 'N', 'm/s'], [2, 0, 1], 'Velocity is measured in m/s, acceleration in m/s², and force in newtons (N).'),
        ],
      },
      booster: [
        mcq('xq-wales-p16-maths-applied-b1', 'Events A and B have P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(A ∪ B).', ['0.2', '0.7', '0.9', '0.1'], 1, 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.5 + 0.4 − 0.2 = 0.7.'),
        tf('xq-wales-p16-maths-applied-b2', 'For X ~ B(n, p), the mean of X is np.', true, 'The mean (expected number of successes) of a binomial distribution is n × p.'),
      ],
    },
  },
  {
    courseId: 'wales-post16-chemistry',
    topic: {
      id: 'wales-p16-chem',
      title: 'Physical, inorganic and organic chemistry',
      strand: 'Chemistry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain bonding and intermolecular forces, enthalpy changes and Hess’s law, reaction rates, equilibria and the main organic mechanisms.',
      objectives: ['Explain bonding, energetics, kinetics, equilibria and organic mechanisms.'],
      lessons: [
        {
          id: 'xl-wales-p16-chem',
          title: 'Bonding, energy, rates, equilibria and organic mechanisms',
          subtitle: 'Core ideas in physical, inorganic and organic chemistry',
          objective: 'Explain bonding and intermolecular forces, use Hess’s law and bond enthalpies, apply collision theory and Le Chatelier’s principle, and describe the main organic mechanisms.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Enthalpy change', meaning: 'The heat energy taken in or released at constant pressure, written ΔH. Exothermic reactions have a negative ΔH.' },
            { term: 'Activation energy', meaning: 'The minimum energy that colliding particles need for a reaction to happen.' },
            { term: 'Electrophile', meaning: 'An electron-pair acceptor that is attracted to an electron-rich site.' },
          ],
          flashcards: [
            fc('Give the enthalpy equation using mean bond enthalpies.', 'ΔH = bonds broken − bonds formed (energy absorbed minus energy released).'),
            fc('What does a curly arrow show in an organic mechanism?', 'The movement of a pair of electrons from an electron-rich site to an electron-poor site.'),
          ],
          pages: [
            pg('wales-p16-chem-1', 'teach', 'Bonding, energy, rates and mechanisms', {
              tutorLine: 'Hello, I am Newton. Let us see how bonding, energy, rates and mechanism ideas fit together at A-Level.', 
              blocks: [
                p('Atoms bond to reach a stable electron arrangement. **Ionic bonding** is the electrostatic attraction between oppositely charged ions in a giant lattice. **Covalent bonding** is a shared pair of electrons, and **metallic bonding** is a lattice of positive ions in a sea of delocalised electrons. Molecules are also held together by weak **intermolecular forces**: London dispersion forces in all molecules, permanent dipole–dipole forces in polar molecules, and **hydrogen bonds** when hydrogen is bonded to N, O or F. Stronger intermolecular forces mean a higher boiling point.'),
                p('**Energetics:** an **exothermic** reaction releases energy to the surroundings, so ΔH is negative; an **endothermic** reaction absorbs energy, so ΔH is positive. **Hess’s law** says the total enthalpy change of a reaction is independent of the route taken. Using mean bond enthalpies: ΔH = bonds broken − bonds formed, because breaking bonds absorbs energy and making bonds releases energy.'),
                p('**Kinetics and equilibria:** by collision theory, a reaction happens when particles collide with at least the activation energy. Rate increases with higher temperature, higher concentration or pressure, smaller particle size and a catalyst, which lowers the activation energy. In a reversible reaction at equilibrium, **Le Chatelier’s principle** says that if a change is made, the equilibrium shifts to oppose the change. For aA + bB ⇌ cC + dD, the equilibrium constant is Kc = [C]^c[D]^d ÷ ([A]^a[B]^b).'),
                ul(['**Electrophilic addition:** in an alkene, the C=C bond is electron-rich, so an electrophile such as HBr reacts with it.', '**Nucleophilic substitution:** a nucleophile such as OH⁻ attacks a carbon atom with a partial positive charge (δ+) in a halogenoalkane and replaces the halogen.', '**Free-radical substitution:** alkanes react with halogens in ultraviolet light. The mechanism has initiation, propagation and termination steps with radicals.', 'A curly arrow always shows a pair of electrons moving from an electron-rich site to an electron-poor site.']),
                key('A catalyst lowers the activation energy of the forward and reverse reactions equally. Equilibrium is reached faster, but the position of equilibrium and the yield do not change.', 'Remember'),
              ],
            }),
            pg('wales-p16-chem-2', 'example', 'Working it out', {
              blocks: [
                eg('Estimate ΔH for H₂ + Cl₂ → 2HCl. Bonds broken: H–H 436 kJ/mol and Cl–Cl 243 kJ/mol. Bonds formed: 2 × H–Cl 431 kJ/mol.', ['Energy absorbed breaking bonds = 436 + 243 = 679 kJ/mol.', 'Energy released forming bonds = 2 × 431 = 862 kJ/mol.', 'ΔH = bonds broken − bonds formed = 679 − 862 = −183 kJ/mol.'], '−183 kJ/mol (exothermic)'),
                eg('Explain how increasing the pressure affects N₂(g) + 3H₂(g) ⇌ 2NH₃(g).', ['Count the gas molecules: 4 on the left, 2 on the right.', 'Increasing pressure shifts the equilibrium to the side with fewer gas molecules.', 'That is the right-hand side, so the equilibrium shifts to the right.', 'The yield of ammonia at equilibrium increases.'], 'Shifts right, increasing the ammonia yield'),
                tip('In bond-enthalpy calculations, multiply each bond enthalpy by how many of that bond appear in the equation. Here there are two H–Cl bonds formed, not one.', 'Quick tip'),
              ],
            }),
            pg('wales-p16-chem-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check every answer against the explanation.',
              questions: [
                mcq('xq-wales-p16-chem-p1', 'Which intermolecular force is the strongest?', ['London dispersion forces', 'Permanent dipole–dipole forces', 'Hydrogen bonds', 'Ionic bonds'], 2, 'Hydrogen bonds are the strongest type of intermolecular force. Ionic bonds are strong, but they are bonds inside a lattice, not forces between molecules.'),
                tf('xq-wales-p16-chem-p2', 'A catalyst increases the equilibrium yield of the product in a reversible reaction.', false, 'A catalyst speeds up the forward and reverse reactions equally. Equilibrium is reached faster, but its position and the yield do not change.'),
                fill('xq-wales-p16-chem-p3', 'By Le Chatelier’s principle, if the temperature is raised, the equilibrium shifts in the [[1]] direction.', [['endothermic']], 'Raising the temperature adds heat, so the equilibrium shifts in the endothermic direction to absorb it and oppose the change.'),
              ],
            }),
            pg('wales-p16-chem-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-p16-chem-q1', 'What type of mechanism occurs when ethene reacts with hydrogen bromide?', ['Electrophilic addition', 'Nucleophilic substitution', 'Free-radical substitution', 'Elimination'], 0, 'The electron-rich C=C double bond attracts the electrophile HBr, so the mechanism is electrophilic addition.'),
                fill('xq-wales-p16-chem-q2', 'An exothermic reaction has a [[1]] enthalpy change, ΔH.', [['negative']], 'Exothermic reactions release energy to the surroundings, so ΔH is negative.'),
                match('xq-wales-p16-chem-q3', 'Match each reaction to the species or condition that starts its mechanism.', ['Alkene + HBr', 'Halogenoalkane + OH⁻', 'Alkane + Cl₂ in UV light'], ['Nucleophile', 'Electrophile', 'Ultraviolet light (free radicals)'], [1, 0, 2], 'An alkene reacts with an electrophile in electrophilic addition. OH⁻ is a nucleophile in nucleophilic substitution. UV light starts free-radical substitution in an alkane.'),
              ],
              blocks: [key('Exothermic has negative ΔH. Use Hess’s law and bond enthalpies for energy, collision theory for rates, Le Chatelier for equilibria, and curly arrows for mechanisms.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical, inorganic and organic chemistry',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-p16-chem-c1', 'Which statement about Hess’s law is correct?', ['The enthalpy change depends only on the initial and final states.', 'The enthalpy change depends on the route taken.', 'Every reaction has a positive enthalpy change.', 'A catalyst changes the enthalpy change of a reaction.'], 0, 'Hess’s law says the enthalpy change is independent of the route because it depends only on the initial and final states.'),
          tf('xq-wales-p16-chem-c2', 'Bond breaking is an exothermic process.', false, 'Breaking bonds absorbs energy (it is endothermic). Making bonds releases energy (it is exothermic).'),
          num('xq-wales-p16-chem-c3', 'Bonds broken total 600 kJ/mol and bonds formed total 750 kJ/mol. What is ΔH in kJ/mol?', -150, 'ΔH = bonds broken − bonds formed = 600 − 750 = −150 kJ/mol, so the reaction is exothermic.'),
          match('xq-wales-p16-chem-c4', 'Match each term to its meaning.', ['Oxidation', 'Reduction', 'Electrophile'], ['Gains electrons', 'An electron-pair acceptor attracted to an electron-rich site', 'Loses electrons'], [2, 0, 1], 'Oxidation is loss of electrons, reduction is gain of electrons, and an electrophile accepts an electron pair.'),
        ],
      },
      booster: [
        mcq('xq-wales-p16-chem-b1', 'What happens to the rate of a reaction when a catalyst is added?', ['It increases because the activation energy is lowered', 'It decreases because the activation energy is raised', 'It stays the same', 'It increases because the equilibrium shifts to the products'], 0, 'A catalyst provides an alternative route with a lower activation energy, so more collisions are successful and the rate increases.'),
        fill('xq-wales-p16-chem-b2', 'Le Chatelier’s principle: if a change is made to a system at equilibrium, the equilibrium shifts to [[1]] the change.', [['oppose', 'opposing']], 'The position of equilibrium shifts in the direction that opposes the change made.'),
      ],
    },
  },
  {
    courseId: 'wales-post16-physics',
    topic: {
      id: 'wales-p16-phys',
      title: 'Particles, mechanics, electricity and fields',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Apply momentum and waves, solve circuit problems with internal resistance, and explain electric and gravitational fields and nuclear radiation.',
      objectives: ['Apply mechanics, waves, electricity, fields and nuclear physics.'],
      lessons: [
        {
          id: 'xl-wales-p16-phys',
          title: 'Mechanics, waves, electricity, fields and particles',
          subtitle: 'Core ideas in A-Level physics',
          objective: 'Use momentum and the wave equation, solve circuit problems with Ohm’s law and internal resistance, and describe fields, nuclear radiation and conservation laws.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Momentum', meaning: 'Mass multiplied by velocity, p = mv. It is a vector, measured in kg m/s.' },
            { term: 'Electromotive force (emf)', meaning: 'The energy transferred per coulomb of charge by a source, measured in volts.' },
            { term: 'Electric field strength', meaning: 'The force per unit positive charge, E = F/Q, measured in N/C or V/m.' },
          ],
          flashcards: [
            fc('State the wave equation.', 'v = fλ: wave speed equals frequency multiplied by wavelength.'),
            fc('What is conserved in every nuclear reaction?', 'Charge and nucleon number (and total mass–energy).'),
          ],
          pages: [
            pg('wales-p16-phys-1', 'teach', 'Mechanics, waves, circuits, fields and particles', {
              tutorLine: 'Hello, I am Volt. Let us connect mechanics, waves, circuits, fields and the nucleus into one picture.', 
              blocks: [
                p('**Mechanics:** for constant acceleration use the SUVAT equations (v = u + at, s = ut + ½at², v² = u² + 2as). Newton’s second law is F = ma. **Momentum** is p = mv, and it is conserved in a closed system during collisions and explosions: total momentum before equals total momentum after. **Impulse** equals the change in momentum: FΔt = Δp. Work done is W = Fs when the force acts along the displacement, and power is P = W ÷ t.'),
                p('**Waves:** a progressive wave transfers energy without transferring matter. The wave equation is v = fλ. On a string fixed at both ends, a **stationary wave** has **nodes** where the displacement is always zero and **antinodes** where it oscillates with maximum amplitude. When a wave enters a new medium and changes speed, it **refracts**, changing direction. Light travelling from a less dense to a more dense medium bends towards the normal.'),
                p('**Electricity:** current is the rate of flow of charge, I = ΔQ ÷ Δt. Ohm’s law is V = IR, and power is P = VI = I²R. Resistors in series add: R = R₁ + R₂ + … . For resistors in parallel, 1/R = 1/R₁ + 1/R₂ + … . A real cell has internal resistance r, so its terminal potential difference is V = ε − Ir, where ε is the emf.'),
                p('**Fields and particles:** electric field strength is E = F ÷ Q. Between two parallel plates, the uniform field is E = V ÷ d, where d is the plate separation. Gravitational field strength is g = F ÷ m, and Newton’s law of gravitation is F = Gm₁m₂ ÷ r². In nuclear physics, an **alpha** particle is a helium nucleus (2 protons and 2 neutrons), a **beta-minus** particle is a fast electron emitted when a neutron changes into a proton, and **gamma** radiation is a high-energy electromagnetic wave. Charge and nucleon number are conserved in every nuclear reaction.'),
                key('In a uniform electric field between parallel plates, E = V ÷ d. A common mistake is to confuse field strength with potential difference: E is the voltage divided by the separation, not the voltage itself.', 'Remember'),
              ],
            }),
            pg('wales-p16-phys-2', 'example', 'Working it out', {
              blocks: [
                eg('A 0.5 kg ball moving at 8 m/s hits a wall and rebounds at 6 m/s in the opposite direction. Find the magnitude of its change in momentum.', ['Take the direction towards the wall as positive.', 'Initial momentum = mv = 0.5 × 8 = 4 kg m/s.', 'Final velocity is −6 m/s, so final momentum = 0.5 × (−6) = −3 kg m/s.', 'Change = final − initial = −3 − 4 = −7 kg m/s, so the magnitude is 7 kg m/s.'], '7 kg m/s'),
                eg('A wave has frequency 250 Hz and wavelength 1.4 m. Find its speed.', ['Use the wave equation v = fλ.', 'v = 250 × 1.4.', 'v = 350 m/s.'], '350 m/s'),
                tip('For rebound problems, give the opposite direction a negative sign. Momentum is a vector, so direction matters.', 'Quick tip'),
              ],
            }),
            pg('wales-p16-phys-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Write the equation first, then substitute.',
              questions: [
                mcq('xq-wales-p16-phys-p1', 'Two identical 6 Ω resistors are connected in parallel. What is the total resistance?', ['12 Ω', '6 Ω', '3 Ω', '0.33 Ω'], 2, 'For parallel resistors, 1/R = 1/6 + 1/6 = 2/6 = 1/3, so R = 3 Ω.'),
                tf('xq-wales-p16-phys-p2', 'A stationary wave has points of zero displacement called nodes.', true, 'Nodes are points on a stationary wave that never move; antinodes are points of maximum amplitude.'),
                fill('xq-wales-p16-phys-p3', 'In a uniform electric field between two plates, E = V / [[1]], where d is the separation of the plates.', [['d']], 'In a uniform field, electric field strength equals potential difference divided by plate separation: E = V/d.'),
              ],
            }),
            pg('wales-p16-phys-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-p16-phys-q1', 'A battery of emf 12 V and internal resistance 1 Ω delivers a current of 2 A. What is the terminal potential difference?', ['12 V', '10 V', '14 V', '6 V'], 1, 'V = ε − Ir = 12 − (2 × 1) = 10 V.'),
                fill('xq-wales-p16-phys-q2', 'Momentum = mass × [[1]].', [['velocity', 'speed']], 'Momentum is mass multiplied by velocity, p = mv. For magnitude only, we use the speed.'),
                multi('xq-wales-p16-phys-q3', 'Which two quantities are conserved in a nuclear reaction?', ['Charge', 'Nucleon number', 'The number of protons in each nucleus', 'The number of neutrons in each nucleus'], [0, 1], 'Charge and nucleon (mass) number are always conserved. The number of protons and the number of neutrons in a nucleus can change, as in beta decay.'),
              ],
              blocks: [key('Momentum is conserved in collisions. Use v = fλ for waves, V = ε − Ir for real cells, E = V/d for uniform fields, and conserve charge and nucleon number in nuclear reactions.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Particles, mechanics, electricity and fields',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-p16-phys-c1', 'An alpha particle is best described as which of these?', ['A helium nucleus (2 protons and 2 neutrons)', 'A fast-moving electron', 'A high-energy photon', 'A single proton'], 0, 'An alpha particle is a helium nucleus: two protons and two neutrons.'),
          tf('xq-wales-p16-phys-c2', 'In a uniform electric field between two parallel plates, the field strength equals the potential difference divided by the plate separation.', true, 'For parallel plates, E = V/d, where d is the distance between the plates.'),
          num('xq-wales-p16-phys-c3', 'A resultant force of 20 N acts on a mass of 4 kg. Find the acceleration in m/s².', 5, 'Use F = ma, so a = F ÷ m = 20 ÷ 4 = 5 m/s².'),
          match('xq-wales-p16-phys-c4', 'Match each quantity to its unit.', ['Power', 'Electric field strength', 'Frequency'], ['V/m', 'Hz', 'W'], [2, 0, 1], 'Power is measured in watts (W), electric field strength in volts per metre (V/m), and frequency in hertz (Hz).'),
        ],
      },
      booster: [
        mcq('xq-wales-p16-phys-b1', 'Which of these can travel through a vacuum?', ['Sound', 'Electromagnetic waves', 'Alpha particles', 'Water waves'], 1, 'Electromagnetic waves such as light need no material to travel through. Sound and water waves need a medium.'),
        fill('xq-wales-p16-phys-b2', 'Work done = force × [[1]] moved in the direction of the force.', [['distance', 'displacement']], 'Work done equals the force multiplied by the distance moved in the direction of the force: W = Fs.'),
      ],
    },
  },
  {
    courseId: 'wales-post16-psychology',
    topic: {
      id: 'wales-p16-psych',
      title: 'Introductory topics, psychology in context and options',
      strand: 'Psychology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain social influence, memory and attachment, the main psychological approaches, and how psychologists design ethical research.',
      objectives: ['Explain social influence, memory, attachment, approaches and research methods.'],
      lessons: [
        {
          id: 'xl-wales-p16-psych',
          title: 'Social influence, memory, attachment and research methods',
          subtitle: 'Key topics, approaches and how psychologists study behaviour',
          objective: 'Explain conformity and obedience, models of memory, attachment types, the main psychological approaches and core research methods and ethics.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Conformity', meaning: 'Changing your behaviour or beliefs to match those of a group.' },
            { term: 'Obedience', meaning: 'Following the orders of an authority figure.' },
            { term: 'Attachment', meaning: 'A strong emotional bond between an infant and a caregiver.' },
          ],
          flashcards: [
            fc('Name the three attachment types found by Ainsworth’s Strange Situation.', 'Secure, insecure-avoidant and insecure-resistant.'),
            fc('What is a schema?', 'A mental framework of beliefs and expectations that helps organise information and guides behaviour.'),
          ],
          pages: [
            pg('wales-p16-psych-1', 'teach', 'Key topics and approaches', {
              tutorLine: 'Hello, I am Echo. Let us look at how people influence each other, how memory works and why early bonds matter.', 
              blocks: [
                p('**Social influence:** **conformity** is matching the group. In Asch’s line-judgement study, many participants agreed with a clearly wrong answer from confederates on at least one trial. Conformity is more likely with a larger majority, a unanimous group and a harder task. **Obedience** is following orders. In Milgram’s study, many participants continued to give what they believed were electric shocks when an authority figure told them to. Obedience was higher when the authority figure was close by and lower when other participants rebelled.'),
                p('**Memory:** the multi-store model (Atkinson and Shiffrin) describes a sensory register, short-term memory and long-term memory, which differ in capacity, duration and coding. Rehearsal moves information from short-term to long-term memory. The working memory model (Baddeley and Hitch) describes the central executive as directing attention across the phonological loop, the visuospatial sketchpad and the episodic buffer. Forgetting can be explained by interference (proactive and retroactive) and retrieval failure.'),
                p('**Attachment:** Lorenz showed that young animals imprint on the first moving object they see. Harlow’s monkeys preferred a soft surrogate mother to a wire one that gave food, showing the importance of contact comfort. Bowlby argued that infants form one special monotonic bond, and Ainsworth’s Strange Situation classified attachment as secure, insecure-avoidant or insecure-resistant.'),
                table(['Approach', 'Main idea'], [
                  ['Behaviourist', 'Behaviour is learned through classical and operant conditioning and reinforcement'],
                  ['Cognitive', 'Internal mental processes such as attention, memory and schemas affect behaviour'],
                  ['Biological', 'Genes, hormones and brain structure explain behaviour'],
                  ['Psychodynamic', 'Unconscious conflicts and childhood experiences shape behaviour'],
                  ['Humanistic', 'People have free will and strive for self-actualisation'],
                ]),
                key('Research methods: lab, field and natural experiments, observations, self-report, correlations and case studies. Ethical guidelines protect participants, and science requires objectivity, replicability, falsifiability and theory construction.', 'Remember'),
              ],
            }),
            pg('wales-p16-psych-2', 'example', 'Working it out', {
              blocks: [
                eg('Explain how Asch’s study showed conformity.', ['Participants judged which comparison line matched a standard line.', 'Confederates gave the same wrong answer on some trials.', 'Many participants gave the wrong answer too, even though the correct answer was obvious.', 'This shows normative social influence: people conform to be accepted by the group.'], 'Participants conformed to the group’s wrong answer'),
                eg('How should a researcher deal with the ethical issue of deception?', ['Tell participants as much as possible beforehand to gain informed consent.', 'After the study, explain the true aim in a full debrief.', 'Give participants the right to withdraw their data.'], 'Debrief participants fully afterwards'),
                tip('A common mistake is to say a correlation shows that one variable causes the other. Correlation does not establish cause.', 'Quick tip'),
              ],
            }),
            pg('wales-p16-psych-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check your answer against the explanation.',
              questions: [
                mcq('xq-wales-p16-psych-p1', 'Which memory store holds information for a very brief time in its raw sensory form?', ['Short-term memory', 'Sensory register', 'Long-term memory', 'Episodic buffer'], 1, 'The sensory register holds raw sensory information for a very short time before it is lost or passed to short-term memory.'),
                tf('xq-wales-p16-psych-p2', 'A correlation between two variables proves that one variable causes the other.', false, 'A correlation shows a relationship, not cause and effect. A third variable may explain the link.'),
                fill('xq-wales-p16-psych-p3', 'The Strange Situation procedure was designed by Mary [[1]] to classify attachment types.', [['ainsworth']], 'Mary Ainsworth used the Strange Situation to observe how infants reacted when their caregiver left and returned.'),
              ],
            }),
            pg('wales-p16-psych-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-p16-psych-q1', 'In Milgram’s obedience study, which variation increased obedience?', ['The authority figure was close by', 'The learner was physically close to the teacher', 'Other participants rebelled', 'The study took place in a run-down office'], 0, 'Obedience was higher when the authority figure was physically close by. Proximity of the victim, social support for rebellion and a less prestigious setting all reduced obedience.'),
                fill('xq-wales-p16-psych-q2', 'In operant conditioning, behaviour followed by a reward is likely to be [[1]].', [['repeated', 'reinforced']], 'Positive reinforcement makes the behaviour more likely to happen again.'),
                match('xq-wales-p16-psych-q3', 'Match each approach to its main idea.', ['Biological', 'Humanistic', 'Behaviourist'], ['Free will and self-actualisation', 'Genes, hormones and brain structure', 'Behaviour learned through conditioning'], [1, 0, 2], 'The biological approach explains behaviour through biology, the humanistic approach through free will and self-actualisation, and the behaviourist approach through conditioning.'),
              ],
              blocks: [key('Know the key studies for conformity, obedience, memory and attachment, and always judge research methods and ethics together.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Introductory topics, psychology in context and options',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-p16-psych-c1', 'What is the main strength of a laboratory experiment?', ['High control over extraneous variables', 'High ecological validity', 'No demand characteristics', 'It always shows real-life cause and effect'], 0, 'Laboratory experiments give the researcher high control, so extraneous variables can be reduced. Their weakness is low ecological validity.'),
          tf('xq-wales-p16-psych-c2', 'Retroactive interference happens when new learning disrupts older memories.', true, 'Retroactive means the new learning works backwards and interferes with older memory. Proactive interference is the reverse.'),
          match('xq-wales-p16-psych-c3', 'Match each attachment type to its description.', ['Secure', 'Insecure-avoidant', 'Insecure-resistant'], ['Shows high anxiety and both seeks and rejects comfort', 'Comfortable exploring; distressed when the caregiver leaves, then comforted on return', 'Explores freely and shows little distress when the caregiver leaves'], [1, 2, 0], 'Secure infants explore and are comforted on reunion. Insecure-avoidant infants show little distress and avoid the caregiver. Insecure-resistant infants show high anxiety and seek and reject comfort.'),
          fill('xq-wales-p16-psych-c4', 'After a study, researchers must give participants a [[1]] to explain the true purpose of the research.', [['debrief', 'debriefing']], 'A debrief takes place at the end of a study and explains the true aim and any deception used.'),
        ],
      },
      booster: [
        mcq('xq-wales-p16-psych-b1', 'Which approach explains behaviour mainly through unconscious conflicts from childhood?', ['Cognitive', 'Psychodynamic', 'Behaviourist', 'Biological'], 1, 'The psychodynamic approach sees behaviour as driven by unconscious conflicts, often rooted in childhood experiences.'),
        tf('xq-wales-p16-psych-b2', 'In the working memory model, the central executive directs attention and controls the other components.', true, 'The central executive is the attention-directing control system of working memory.'),
      ],
    },
  },
  {
    courseId: 'wales-post16-french',
    topic: {
      id: 'wales-p16-french',
      title: 'Social issues, politics, culture and research',
      strand: 'French',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Discuss social issues and politics in French, analyse film and literature, and plan an individual research project with authentic sources.',
      objectives: [
        'Discuss social and political culture in French and analyse film and literature.',
        'Carry out an individual research project.',
      ],
      lessons: [
        {
          id: 'xl-wales-p16-french',
          title: 'French A-Level: society, culture and the research project',
          subtitle: 'Discussing social issues, politics and culture in French',
          objective: 'Use precise French vocabulary and structures to discuss social issues, politics, film and literature, and describe how to carry out a research project.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'l’inégalité (f)', meaning: 'Inequality.' },
            { term: 'le droit de vote', meaning: 'The right to vote.' },
            { term: 'le développement durable', meaning: 'Sustainable development.' },
          ],
          flashcards: [
            fc('How do you say “although it is difficult” in French?', 'Bien que ce soit difficile (bien que takes the subjunctive).'),
            fc('What does « les réseaux sociaux » mean?', 'Social networks (social media).'),
          ],
          pages: [
            pg('wales-p16-french-1', 'teach', 'Discussing society, culture and research in French', {
              tutorLine: 'Bonjour, je suis Mira. Let us build precise, balanced French for discussing social issues, politics and culture.', 
              blocks: [
                p('At A-Level you discuss social issues and politics with precise vocabulary and varied structures. Use **il faut** + infinitive to say what must be done: *Il faut réduire les inégalités* (we must reduce inequalities). Use the **subjunctive** after **bien que** (although) and **il est important que** (it is important that): *bien que ce soit difficile*, *il est important que nous agissions*.'),
                table(['French', 'English'], [
                  ['l’inégalité (f)', 'inequality'],
                  ['le chômage', 'unemployment'],
                  ['la pauvreté', 'poverty'],
                  ['le droit de vote', 'the right to vote'],
                  ['l’immigration (f)', 'immigration'],
                  ['le développement durable', 'sustainable development'],
                  ['les réseaux sociaux (m pl)', 'social networks, social media'],
                  ['l’œuvre (f)', 'a work (of art or literature)'],
                ]),
                ul(['**Selon moi…** (In my view…) or **À mon avis…** (In my opinion…) to give an opinion.', '**D’une part… d’autre part…** (On the one hand… on the other hand…) to balance two sides.', '**Il est essentiel que…** + subjunctive (It is essential that…).', '**Ce qui m’a marqué, c’est…** (What struck me was…) to analyse a film or a book.'],),
                p('**Film and literature:** analyse characters, themes and technique, and support each point with a short example. Use the present tense to describe what happens in a story and the passé composé for completed actions. For the **individual research project**, choose a clear question about the French-speaking world, gather authentic sources such as news articles or official reports, summarise the key facts and finish with a personal conclusion.'),
                key('After « bien que » (although) and « pour que » (so that), use the subjunctive: *bien que ce soit difficile* (although it is difficult).', 'Remember'),
              ],
            }),
            pg('wales-p16-french-2', 'example', 'Working it out', {
              blocks: [
                eg('Translate into French using the subjunctive: “Although it is difficult, we must reduce poverty.”', ['Start with « Bien que… », which needs the subjunctive: « bien que ce soit difficile ».', '“We must” is « il faut » + infinitive.', '“Reduce poverty” is « réduire la pauvreté ».', 'Full sentence: « Bien que ce soit difficile, il faut réduire la pauvreté. »'], 'Bien que ce soit difficile, il faut réduire la pauvreté.'),
                eg('Give a balanced opinion on social media (les réseaux sociaux).', ['State your point: « À mon avis, les réseaux sociaux ont des avantages et des inconvénients. »', 'Give a reason: « D’une part, ils permettent de rester en contact avec ses amis. »', 'Give a contrast: « D’autre part, ils peuvent propager de fausses informations. »', 'Give a balanced conclusion: « Il faut donc les utiliser avec prudence. »'], 'A balanced opinion with two contrasting points and a conclusion'),
                tip('Learn whole phrases such as « il est important que » and « bien que ce soit » rather than translating word for word from English.', 'Quick tip'),
              ],
            }),
            pg('wales-p16-french-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check the accents carefully.',
              questions: [
                mcq('xq-wales-p16-french-p1', 'What does « le chômage » mean?', ['Unemployment', 'Poverty', 'Housing', 'Taxes'], 0, '« Le chômage » means unemployment. « La pauvreté » means poverty.'),
                tf('xq-wales-p16-french-p2', 'After « bien que » (although), French normally uses the subjunctive.', true, '« Bien que » is followed by the subjunctive, for example « bien que ce soit difficile ».'),
                fill('xq-wales-p16-french-p3', 'Complete the phrase for “although it is difficult”: bien que ce [[1]] difficile.', [['soit']], 'The subjunctive of être after « bien que » is « soit »: « bien que ce soit difficile ».'),
              ],
            }),
            pg('wales-p16-french-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-wales-p16-french-q1', 'Which phrase introduces a contrasting second point?', ['D’une part…', 'D’autre part…', 'Tout d’abord…', 'Enfin…'], 1, '« D’autre part » means “on the other hand” and introduces a contrasting point. « D’une part » introduces the first point.'),
                fill('xq-wales-p16-french-q2', 'In French, “in my view” is « selon [[1]] ».', [['moi']], '« Selon moi » means “in my view” or “in my opinion”.'),
                match('xq-wales-p16-french-q3', 'Match each French word to its English meaning.', ['la pauvreté', 'le droit de vote', 'les médias'], ['The media', 'Poverty', 'The right to vote'], [1, 2, 0], '« La pauvreté » is poverty, « le droit de vote » is the right to vote, and « les médias » is the media.'),
              ],
              blocks: [key('Build opinions with « selon moi », balance them with « d’une part… d’autre part… », and use the subjunctive after « bien que ».', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Social issues, politics, culture and research',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-wales-p16-french-c1', 'You are planning your individual research project. What is the best first step?', ['Choose a clear question about the French-speaking world and find authentic sources', 'Write the conclusion before reading anything', 'Copy a page from a textbook', 'Choose a topic you know nothing about'], 0, 'A good project starts with a clear question and a range of authentic sources to answer it.'),
          tf('xq-wales-p16-french-c2', '« Il faut » is followed by an infinitive, as in « il faut agir ».', true, '« Il faut » is impersonal and is followed by an infinitive: « il faut agir » (we must act).'),
          fill('xq-wales-p16-french-c3', '“Sustainable development” in French is « le développement [[1]] ».', [['durable']], '« Le développement durable » means sustainable development.'),
          match('xq-wales-p16-french-c4', 'Match each French expression to its meaning.', ['D’une part', 'D’autre part', 'Ce qui m’a marqué'], ['What struck me', 'On the one hand', 'On the other hand'], [1, 2, 0], '« D’une part » is on the one hand, « d’autre part » is on the other hand, and « ce qui m’a marqué » is what struck me.'),
        ],
      },
      booster: [
        mcq('xq-wales-p16-french-b1', 'What does « le droit de vote » mean?', ['The right to vote', 'The rule of law', 'Freedom of speech', 'The right to work'], 0, '« Le droit de vote » means the right to vote.'),
        fill('xq-wales-p16-french-b2', 'Use the subjunctive of être to complete « il est important que nous [[1]] » (we are).', [['soyons']], 'The subjunctive of être for « nous » is « soyons »: « il est important que nous soyons ».'),
      ],
    },
  },
];
