import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * Wales Progression Step 4 (W5): Physics, Computing, History, Geography, Religion Values and Ethics, Art and Music.
 */
export const expW5: TopicExpansion[] = [
  {
    courseId: 'wales-ps4-physics',
    topic: {
      id: 'ps4-phys-energy',
      title: 'Energy, forces and motion',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Energy stores and transfers, balanced and unbalanced forces, and how to calculate average speed.',
      objectives: ['Describe energy stores and transfers, forces and motion.'],
      lessons: [
        {
          id: 'xl-ps4-phys-energy',
          title: 'Energy, forces and motion',
          subtitle: 'Stores, transfers, balanced forces and speed',
          objective: 'Describe energy stores and transfers, explain balanced and unbalanced forces, and calculate average speed.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Energy store', meaning: 'A way of keeping energy, such as a kinetic, gravitational, chemical or thermal store.' },
            { term: 'Balanced forces', meaning: 'Forces that cancel out, so the motion of an object does not change.' },
            { term: 'Average speed', meaning: 'Distance travelled divided by the time taken.' },
          ],
          flashcards: [
            fc('What happens to an object when the forces on it are balanced?', 'It stays still or keeps moving at a steady speed in a straight line.'),
            fc('A car travels 150 m in 10 s. What is its average speed?', '15 m/s (150 ÷ 10).'),
          ],
          pages: [
            pg('ps4-phys-energy-1', 'teach', 'Energy, forces and motion', {
              tutorLine: 'I am Volt. Let us look at how energy moves from store to store and how forces change the way things move.',
              blocks: [
                p('**Energy** is stored in different ways and transferred from one store to another. It is never created or destroyed. A moving cyclist has energy in a kinetic store; a book on a shelf has energy in a gravitational store.'),
                ul(['Kinetic store: anything that is moving.', 'Gravitational store: anything raised above the ground.', 'Chemical store: food, fuel and batteries.', 'Thermal store: anything that is warm.']),
                p('A **force** is a push or a pull, measured in newtons (N). Forces always come in pairs. When the forces on an object are **balanced**, they cancel out and the motion does not change. When they are **unbalanced**, the object speeds up, slows down or changes direction.'),
                key('Energy is transferred, not used up. Say which store it comes from and which store it moves to.', 'Remember'),
                tip('For motion, use speed = distance ÷ time. On a distance–time graph, a steeper line means a faster object.', 'Tip'),
              ],
            }),
            pg('ps4-phys-energy-2', 'example', 'Worked examples', {
              blocks: [
                eg('A ball is dropped from a shelf. Describe the energy transfer.', ['At the top, the ball has energy in its gravitational store.', 'As it falls, energy is transferred to its kinetic store.', 'When it hits the floor, some energy is transferred to the thermal store of the ball and floor, and to sound.'], 'Gravitational → kinetic → thermal and sound'),
                eg('A car travels 120 m in 8 s. What is its average speed?', ['Use speed = distance ÷ time.', 'speed = 120 m ÷ 8 s.', 'speed = 15 m/s.'], '15 m/s'),
                tip('Always give the unit with a number: speed in metres per second (m/s), force in newtons (N) and energy in joules (J).', 'Quick tip'),
              ],
            }),
            pg('ps4-phys-energy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-phys-energy-p1', 'A swimmer moves at a steady speed in a straight line. What can you say about the forces on her?', ['They are balanced', 'They are unbalanced forwards', 'There are no forces at all', 'They are unbalanced upwards'], 0, 'At a steady speed in a straight line the forces are balanced, so the motion does not change.'),
                tf('xq-ps4-phys-energy-p2', 'A stretched spring stores energy in an elastic store.', true, 'A stretched or squashed spring stores energy in an elastic store.'),
                fill('xq-ps4-phys-energy-p3', 'Speed = distance ÷ [[1]].', [['time']], 'Speed is distance divided by the time taken.'),
              ],
            }),
            pg('ps4-phys-energy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-phys-energy-q1', 'Which energy store is increasing when a cyclist pedals up a hill?', ['Kinetic store', 'Gravitational store', 'Chemical store of the road', 'Sound store'], 1, 'The cyclist rises higher, so energy is transferred to the gravitational store.'),
                order('xq-ps4-phys-energy-q2', 'Put the stages of a falling ball in the correct order.', ['The ball has energy in its gravitational store at the top', 'Energy is transferred to the ball’s kinetic store as it falls', 'The ball hits the ground and transfers energy to thermal stores and sound'], [0, 1, 2], 'The ball starts with energy in its gravitational store, gains kinetic energy as it falls, then transfers energy to thermal stores and sound on impact.'),
                fill('xq-ps4-phys-energy-q3', 'A runner covers 100 m in 20 s. Her average speed is [[1]] m/s.', [['5']], 'Speed = distance ÷ time = 100 m ÷ 20 s = 5 m/s.'),
              ],
              blocks: [key('Energy is transferred between stores, never used up. Balanced forces mean steady motion; unbalanced forces change motion.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Energy, forces and motion',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-phys-energy-c1', 'Which unit is used to measure force?', ['Joule', 'Newton', 'Watt', 'Metre'], 1, 'Force is measured in newtons (N). A joule measures energy.'),
          tf('xq-ps4-phys-energy-c2', 'When the forces on a moving object are unbalanced, the object must slow down.', false, 'Unbalanced forces can also make an object speed up or change direction.'),
          match('xq-ps4-phys-energy-c3', 'Match each energy store to an object that has it.', ['Kinetic', 'Chemical', 'Elastic'], ['A stretched rubber band', 'A moving skateboard', 'A charged battery'], [1, 2, 0], 'A moving skateboard has energy in its kinetic store, a charged battery has energy in a chemical store, and a stretched rubber band has energy in an elastic store.'),
          fill('xq-ps4-phys-energy-c4', 'Forces are measured in [[1]].', [['newtons', 'newton', 'n']], 'The unit of force is the newton (N).'),
        ],
      },
      booster: [
        mcq('xq-ps4-phys-energy-b1', 'A book sits still on a table. Which statement is true?', ['The forces on it are balanced', 'Gravity has stopped acting on it', 'The table uses up the book’s energy', 'Only the table pushes on the book'], 0, 'The book is at rest, so the forces on it are balanced: gravity downwards is balanced by the push of the table upwards.'),
        fill('xq-ps4-phys-energy-b2', 'A moving car has energy in its [[1]] store.', [['kinetic']], 'A moving object has energy in its kinetic store.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-physics',
    topic: {
      id: 'ps4-phys-waves',
      title: 'Waves, light and electricity',
      strand: 'Physics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Transverse and longitudinal waves, reflection and refraction of light, and current and voltage in series and parallel circuits.',
      objectives: ['Describe waves, light and sound, and simple electric circuits.'],
      lessons: [
        {
          id: 'xl-ps4-phys-waves',
          title: 'Waves, light and circuits',
          subtitle: 'Sound, reflection, refraction and electric circuits',
          objective: 'Describe transverse and longitudinal waves, explain reflection and refraction of light, and describe current and voltage in simple circuits.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Transverse wave', meaning: 'A wave whose vibrations are at right angles to the direction it travels, such as light.' },
            { term: 'Refraction', meaning: 'The bending of light when it changes speed on entering a new material.' },
            { term: 'Current', meaning: 'The rate of flow of electric charge around a circuit, measured in amperes (A).' },
          ],
          flashcards: [
            fc('What is the law of reflection?', 'The angle of incidence equals the angle of reflection.'),
            fc('In which circuit is the current the same at every point: series or parallel?', 'A series circuit.'),
          ],
          pages: [
            pg('ps4-phys-waves-1', 'teach', 'Waves, light and circuits', {
              tutorLine: 'I am Volt. Let us see how waves carry energy, how light behaves, and how charge flows round a circuit.',
              blocks: [
                p('A **wave** transfers energy from one place to another without transferring matter. In a **transverse wave**, such as light or a ripple on water, the vibrations are at right angles to the direction the wave travels. In a **longitudinal wave**, such as sound, the vibrations are along the same direction as the wave travels.'),
                p('Light travels in straight lines. A mirror **reflects** light: the angle of incidence equals the angle of reflection. When light passes from one material into another, such as from air into water, it changes speed and bends. This is called **refraction**.'),
                table(['Quantity', 'Unit', 'What it measures'], [['Current', 'ampere (A)', 'The rate of flow of electric charge around a circuit'], ['Voltage (potential difference)', 'volt (V)', 'The push that drives charge around the circuit'], ['Resistance', 'ohm (Ω)', 'How much a component opposes the current']]),
                p('In a **series circuit** there is only one path, so the current is the same at every point. In a **parallel circuit** each branch has its own path, so the current splits between the branches.'),
                key('Light can travel through a vacuum, but sound cannot. Sound needs particles to vibrate.', 'Remember'),
              ],
            }),
            pg('ps4-phys-waves-2', 'example', 'Worked examples', {
              blocks: [
                eg('A ray of light hits a flat mirror at an angle of 30° to the normal. At what angle does it reflect?', ['The normal is the imaginary line at right angles to the mirror.', 'The law of reflection says angle of incidence = angle of reflection.', 'So the angle of reflection is also 30°.'], '30°'),
                eg('Why does a straw in a glass of water look bent?', ['Light from the straw travels through water and into the air.', 'At the surface, the light changes speed and bends (refracts).', 'Our eyes trace the rays back in straight lines, so the straw appears to be in a different place.'], 'Refraction bends the light at the water surface.'),
                tip('Draw the normal as a dotted line at 90° to the surface, then measure both angles from the normal, not from the surface.', 'Quick tip'),
              ],
            }),
            pg('ps4-phys-waves-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-phys-waves-p1', 'Which type of wave is sound?', ['Transverse', 'Longitudinal', 'Electromagnetic', 'A wave that travels through a vacuum'], 1, 'Sound is a longitudinal wave: its vibrations are along the direction the wave travels.'),
                tf('xq-ps4-phys-waves-p2', 'In a series circuit, the current is the same at every point.', true, 'A series circuit has only one path, so the same current flows through every component.'),
                fill('xq-ps4-phys-waves-p3', 'Sound cannot travel through a [[1]] because there are no particles to vibrate.', [['vacuum']], 'Sound needs particles to vibrate, so it cannot travel through a vacuum.'),
              ],
            }),
            pg('ps4-phys-waves-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-phys-waves-q1', 'A light ray strikes a mirror and reflects. Which statement is correct?', ['The angle of incidence equals the angle of reflection', 'The angle of reflection is always 90°', 'Light is refracted by the mirror', 'Light stops at the mirror'], 0, 'The law of reflection states that the angle of incidence equals the angle of reflection.'),
                match('xq-ps4-phys-waves-q2', 'Match each quantity to its unit.', ['Current', 'Voltage', 'Resistance'], ['Volt (V)', 'Ohm (Ω)', 'Ampere (A)'], [2, 0, 1], 'Current is measured in amperes (A), voltage in volts (V) and resistance in ohms (Ω).'),
                fill('xq-ps4-phys-waves-q3', 'When light passes from air into water it changes speed and bends. This is called [[1]].', [['refraction']], 'Refraction is the bending of light as it changes speed when it enters a new material.'),
              ],
              blocks: [key('Waves transfer energy. Light reflects at equal angles and refracts when it changes speed. In a series circuit the current is the same everywhere; parallel branches split the current.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Waves, light and electricity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-phys-waves-c1', 'What does refraction mean?', ['Light bounces off a surface', 'Light bends as it changes speed between materials', 'Light is absorbed by a mirror', 'Light turns into sound'], 1, 'Refraction is the bending of light when it changes speed as it enters a new material.'),
          tf('xq-ps4-phys-waves-c2', 'In a parallel circuit there is only one path for the current.', false, 'A parallel circuit has more than one branch, so there are several paths. A series circuit has only one path.'),
          order('xq-ps4-phys-waves-c3', 'Put the steps of seeing a reflection in a mirror in order.', ['The reflected rays reach your eyes', 'Light from the object travels to the mirror', 'You see the image in the mirror', 'The light reflects off the mirror'], [1, 3, 0, 2], 'Light travels from the object to the mirror, reflects, reaches your eyes, and then you see the image.'),
          fill('xq-ps4-phys-waves-c4', 'The unit of electrical current is the [[1]].', [['ampere', 'amp', 'amps', 'a']], 'Current is measured in amperes (A).'),
        ],
      },
      booster: [
        mcq('xq-ps4-phys-waves-b1', 'Which of these can travel through a vacuum?', ['Sound', 'Light', 'A sound wave in steel', 'A wave on a rope'], 1, 'Light is an electromagnetic wave, so it can travel through a vacuum. The other examples need particles or a material.'),
        fill('xq-ps4-phys-waves-b2', 'In a parallel circuit the current [[1]] between the branches.', [['splits', 'divides']], 'In a parallel circuit the current splits between the branches.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-computing',
    topic: {
      id: 'ps4-comp-thinking',
      title: 'Computational thinking and programming',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Break problems down, plan algorithms, and write programs with sequence, selection and iteration, then test and debug them.',
      objectives: ['Design and write programs using sequence, selection and iteration.', 'Test, debug and improve programs.'],
      lessons: [
        {
          id: 'xl-ps4-comp-thinking',
          title: 'Computational thinking and programming',
          subtitle: 'Algorithms, control structures and debugging',
          objective: 'Design an algorithm, write a program using sequence, selection and iteration, and test and debug it.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A clear list of steps that solves a problem.' },
            { term: 'Selection', meaning: 'Choosing between paths in a program, using IF or ELSE.' },
            { term: 'Debugging', meaning: 'Finding and fixing errors in a program.' },
          ],
          flashcards: [
            fc('Which control structure repeats a group of steps?', 'Iteration, using a loop.'),
            fc('What is boundary data?', 'Test data at the very edge of the valid range, such as exactly 8 characters when the rule is “at least 8”.'),
          ],
          pages: [
            pg('ps4-comp-thinking-1', 'teach', 'Thinking like a programmer', {
              tutorLine: 'I am Byte. Good programs start with a clear plan. Let us break problems down and plan the steps.',
              blocks: [
                p('**Computational thinking** means breaking a problem into smaller parts (decomposition), spotting patterns, and removing detail you do not need (abstraction). You then plan the solution as an **algorithm**: a clear list of steps in order.'),
                p('Programs use three control structures: **sequence** (steps in order), **selection** (choosing a path with IF/ELSE) and **iteration** (repeating steps with a loop). You can write an algorithm as pseudocode, a flowchart or a program.'),
                table(['Structure', 'What it does', 'Example pseudocode'], [['Sequence', 'Runs steps in order', 'Ask for length; ask for width; multiply'], ['Selection', 'Chooses between paths', 'IF score > 50 THEN PRINT "pass" ELSE PRINT "try again"'], ['Iteration', 'Repeats steps', 'FOR i = 1 TO 5: PRINT i']]),
                p('**Testing** compares what a program does with what it should do. Use normal data (typical values), boundary data (values at the edge of the range, such as 0 or 100) and erroneous data (invalid values, such as a negative age).'),
                key('A syntax error stops the program running. A logic error lets it run but gives the wrong answer. A runtime error only appears while the program is running.', 'Remember'),
              ],
            }),
            pg('ps4-comp-thinking-2', 'example', 'Planning and testing', {
              blocks: [
                eg('Plan an algorithm to find the largest of three numbers.', ['Read three numbers a, b and c.', 'Set largest = a.', 'IF b > largest THEN set largest = b.', 'IF c > largest THEN set largest = c.', 'Print largest.'], 'Compare each number in turn and keep the biggest.'),
                eg('A password must be at least 8 characters long. Which test data should you use?', ['Normal data: a 10-character password, which should be accepted.', 'Boundary data: exactly 8 characters (accepted) and 7 characters (rejected).', 'Erroneous data: an empty password, which should be rejected.'], 'Test with 10, 8, 7 and empty passwords.'),
                tip('For a loop that counts from 1 to 5, trace the counter on paper to check that it stops at 5 and does not run forever.', 'Quick tip'),
              ],
            }),
            pg('ps4-comp-thinking-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-comp-thinking-p1', 'In an algorithm, what is iteration?', ['Running steps in order', 'Repeating a group of steps', 'Choosing between two steps', 'Breaking a problem into parts'], 1, 'Iteration means repeating steps, usually with a loop.'),
                tf('xq-ps4-comp-thinking-p2', 'A logic error stops a program from running at all.', false, 'A logic error lets the program run but gives a wrong result. A syntax error stops the program running.'),
                fill('xq-ps4-comp-thinking-p3', 'An [[1]] is a list of clear steps that solves a problem.', [['algorithm']], 'An algorithm is a precise sequence of steps for solving a problem.'),
              ],
            }),
            pg('ps4-comp-thinking-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-comp-thinking-q1', 'Which pseudocode repeats a step five times?', ['IF x > 5 THEN PRINT x', 'FOR i = 1 TO 5 PRINT i', 'x = 5', 'PRINT "5"'], 1, 'FOR i = 1 TO 5 repeats the loop five times, once for each value of i.'),
                match('xq-ps4-comp-thinking-q2', 'Match each term to its meaning.', ['Sequence', 'Selection', 'Iteration'], ['Steps repeated', 'Steps in order', 'A choice between paths'], [1, 2, 0], 'Sequence runs steps in order, selection chooses between paths, and iteration repeats steps.'),
                fill('xq-ps4-comp-thinking-q3', 'A value exactly at the edge of the valid range is called [[1]] data.', [['boundary']], 'Boundary data sits exactly at the edge of the valid range and helps find off-by-one errors.'),
              ],
              blocks: [key('Plan with algorithms, build programs from sequence, selection and iteration, and test with normal, boundary and erroneous data.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Computational thinking and programming',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-comp-thinking-c1', 'A program crashes when it reaches a line that divides by zero. What type of error is this?', ['Syntax error', 'Logic error', 'Runtime error', 'Boundary error'], 2, 'The program starts running but crashes during execution, so this is a runtime error.'),
          tf('xq-ps4-comp-thinking-c2', 'Removing unnecessary detail from a problem is called abstraction.', true, 'Abstraction means keeping only the details that matter for solving the problem.'),
          order('xq-ps4-comp-thinking-c3', 'Put the steps of developing a program in the right order.', ['Write the program code', 'Test and debug the program', 'Understand and break down the problem', 'Plan the algorithm'], [2, 3, 0, 1], 'First understand and break down the problem, then plan the algorithm, then write the code, and finally test and debug it.'),
          multi('xq-ps4-comp-thinking-c4', 'Which two are good debugging habits?', ['Change many lines at once and hope it works', 'Test again after each small change', 'Check values to find where the program goes wrong', 'Ignore errors in the test output'], [1, 2], 'Good debugging changes one thing at a time, checks values, and tests again after each change.'),
        ],
      },
      booster: [
        mcq('xq-ps4-comp-thinking-b1', 'Which control structure uses IF … THEN … ELSE?', ['Sequence', 'Selection', 'Iteration', 'Decomposition'], 1, 'IF … THEN … ELSE chooses between paths, which is selection.'),
        fill('xq-ps4-comp-thinking-b2', 'Repeating the same steps many times is called [[1]].', [['iteration', 'looping', 'repetition', 'an iteration']], 'Iteration means repeating steps, usually with a loop.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-computing',
    topic: {
      id: 'ps4-comp-systems',
      title: 'Systems, data and cybersecurity',
      strand: 'Computing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How computer systems and networks work, how data is stored in binary, and how to stay safe and secure online.',
      objectives: ['Explain how computer systems and networks work and how to stay safe online.'],
      lessons: [
        {
          id: 'xl-ps4-comp-systems',
          title: 'Computer systems, data and staying safe online',
          subtitle: 'Hardware, networks, binary and cybersecurity',
          objective: 'Explain the main parts of a computer system, how networks work, how data is stored in binary, and how to stay safe online.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'CPU', meaning: 'The central processing unit, which fetches, decodes and executes instructions.' },
            { term: 'Binary', meaning: 'A number system that uses only the digits 0 and 1.' },
            { term: 'Phishing', meaning: 'A fake message that tries to trick you into giving personal details or clicking a harmful link.' },
          ],
          flashcards: [
            fc('How many bits are in one byte?', '8 bits.'),
            fc('What is the difference between a LAN and a WAN?', 'A LAN covers a small area such as one school; a WAN covers a large area such as several towns or countries.'),
          ],
          pages: [
            pg('ps4-comp-systems-1', 'teach', 'How computer systems work', {
              tutorLine: 'I am Byte. Let us look inside a computer, see how networks share data, and learn how to stay safe online.',
              blocks: [
                p('A computer system has **hardware** (the parts you can touch) and **software** (the programs and data). The **CPU** carries out instructions using the fetch–decode–execute cycle. **RAM** holds programs and data in use, while a hard drive or SSD stores data for the long term.'),
                p('**Networks** connect devices so they can share data and resources. A **LAN** covers a small area such as a school; a **WAN** covers a large area, like the internet. Data travels in small packets, and agreed rules called **protocols** control how packets are sent and received.'),
                p('Computers store all data as **binary** digits: 0 and 1. Each digit is a **bit**, and 8 bits make a **byte**. Text characters are stored using a code such as **ASCII**, and images are stored as a grid of **pixels**, each with a colour value.'),
                key('Keep data safe: use long, strong passwords that you do not reuse, keep software updated, use encryption, and make regular backups.', 'E-safety'),
                tip('A common online threat is phishing: a fake message that asks you to click a link or give personal details. Check the sender, and never share passwords or bank details from an unexpected message.', 'Watch out'),
              ],
            }),
            pg('ps4-comp-systems-2', 'example', 'Working with systems and data', {
              blocks: [
                eg('Convert the binary number 00001101 to denary.', ['Write the place values for 8 bits: 128, 64, 32, 16, 8, 4, 2, 1.', 'The 1s are in the 8, 4 and 1 columns.', 'Add the values: 8 + 4 + 1 = 13.'], '13'),
                eg('Is a school computer network a LAN or a WAN? Explain.', ['The network connects computers inside one school building.', 'A LAN (local area network) covers a small area such as one school.', 'A WAN would connect sites in different towns or countries.'], 'A LAN'),
                tip('One byte holds 8 bits, so it can store 256 different values, from 0 to 255.', 'Numbers to know'),
              ],
            }),
            pg('ps4-comp-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-comp-systems-p1', 'Which part of a computer carries out instructions?', ['RAM', 'CPU', 'Hard drive', 'Monitor'], 1, 'The CPU fetches, decodes and executes instructions.'),
                tf('xq-ps4-comp-systems-p2', 'A WAN covers a small area such as one classroom.', false, 'A wide area network covers a large area, such as several towns or countries. A LAN covers a small area.'),
                fill('xq-ps4-comp-systems-p3', '8 bits make one [[1]].', [['byte']], 'A byte is made of 8 bits.'),
              ],
            }),
            pg('ps4-comp-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-comp-systems-q1', 'What is a phishing message?', ['A message that helps you update your software', 'A fake message that tries to trick you into giving personal details', 'A type of computer virus that deletes files', 'A message from your school about homework'], 1, 'Phishing is a fake message designed to steal personal information such as passwords or bank details.'),
                match('xq-ps4-comp-systems-q2', 'Match each term to its meaning.', ['RAM', 'Encryption', 'Backup'], ['Scrambles data so others cannot read it', 'A copy of data kept in case the original is lost', 'Temporary memory that holds programs in use'], [2, 0, 1], 'RAM holds programs in use, encryption scrambles data, and a backup is a copy kept in case the original is lost.'),
                fill('xq-ps4-comp-systems-q3', 'The binary number 00001010 equals [[1]] in denary.', [['10']], 'The 1s are in the 8 and 2 columns: 8 + 2 = 10.'),
              ],
              blocks: [key('Computers follow fetch–decode–execute in the CPU, use RAM for programs in use and storage for the long term, send data in packets using protocols, and store everything as binary.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Systems, data and cybersecurity',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-comp-systems-c1', 'Which of these is the strongest password?', ['123456', 'password', 'blue', 'P7!mQ2$vK9x'], 3, 'A long password that mixes letters, numbers and symbols is far harder to guess than a short or common one.'),
          tf('xq-ps4-comp-systems-c2', 'A pixel is a single dot that makes up an image on a screen.', true, 'Images are made of a grid of pixels, and each pixel has a colour value.'),
          order('xq-ps4-comp-systems-c3', 'Put the steps the CPU performs in order.', ['Execute the instruction', 'Fetch the instruction from memory', 'Decode the instruction'], [1, 2, 0], 'The CPU fetches the instruction, decodes it, then executes it.'),
          fill('xq-ps4-comp-systems-c4', 'Rules that control how computers send and receive data across a network are called [[1]].', [['protocols', 'protocol']], 'Protocols are agreed rules for network communication, such as TCP/IP.'),
        ],
      },
      booster: [
        mcq('xq-ps4-comp-systems-b1', 'Which storage keeps its data when the power is turned off?', ['RAM', 'SSD', 'CPU cache', 'CPU registers'], 1, 'An SSD is non-volatile storage, so it keeps data without power. RAM loses its data when the power is lost.'),
        fill('xq-ps4-comp-systems-b2', 'Computers store data using only two digits: 0 and [[1]].', [['1']], 'Binary uses only the digits 0 and 1.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-history',
    topic: {
      id: 'ps4-hist-enquiry',
      title: 'Historical enquiry and source evaluation',
      strand: 'Historical enquiry',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Judge how useful and reliable a historical source is by examining its origin, purpose and content, and by comparing it with other evidence.',
      objectives: ['Evaluate the usefulness and reliability of historical sources.'],
      lessons: [
        {
          id: 'xl-ps4-hist-enquiry',
          title: 'Judging historical sources',
          subtitle: 'Usefulness, reliability, origin and purpose',
          objective: 'Judge how useful and reliable a historical source is by examining its origin, purpose and content.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Source', meaning: 'Something left behind by people in the past, such as a diary, a photograph, a law or a coin.' },
            { term: 'Bias', meaning: 'A one-sided view that presents some facts and leaves others out.' },
            { term: 'Corroboration', meaning: 'Checking one source against other sources to see whether they agree.' },
          ],
          flashcards: [
            fc('What four questions help you judge a source?', 'Who made it? When and where? Why was it made? Who was it for?'),
            fc('What does corroboration mean?', 'Checking one source against other sources to see whether they agree.'),
          ],
          pages: [
            pg('ps4-hist-enquiry-1', 'teach', 'How historians use sources', {
              tutorLine: 'I am Chronos. Historians do not just accept what a source says. They ask who made it, why, and whether other evidence agrees.',
              blocks: [
                p('Historians cannot travel back in time, so they use **sources**: things left behind by people in the past. A source can be written (a diary, a law, a newspaper), visual (a painting, a photograph, a map) or physical (a tool, a building, a coin).'),
                p('To judge a source, ask **who made it, when, where and why**. This is its origin and purpose. A source is **useful** if it helps answer your question, and **reliable** if you can trust what it tells you. These are not the same thing.'),
                table(['Question', 'Why it matters'], [['Who made it?', 'The person’s role may shape what they notice or say'], ['When and where?', 'A source made later or far away may miss important details'], ['Why was it made?', 'Was it to inform, persuade, entertain or record?'], ['Who was it for?', 'The audience can change how much is said']]),
                p('Sources can be **biased**: they present one side or leave things out. Bias does not make a source useless. It tells you about the writer’s views. To check a source, compare it with others. This is called **corroboration**.'),
                key('Useful and reliable are different. A biased poster may be very useful as evidence of propaganda, even though it is not reliable for facts.', 'Remember'),
              ],
            }),
            pg('ps4-hist-enquiry-2', 'example', 'Evaluating sources in practice', {
              blocks: [
                eg('A diary entry written by a soldier in 1916 describes life in the trenches. How useful is it for a study of trench conditions?', ['Origin: a soldier who was there, writing at the time.', 'Purpose: a personal record of his own experience.', 'Strength: first-hand detail about daily life and feelings.', 'Limit: it shows only one person’s view and one part of the front.'], 'Very useful for one soldier’s experience, but needs other sources for the wider picture.'),
                eg('A factory owner writes an advertisement in 1900 saying “Our workers are well treated.” How reliable is this claim?', ['The writer wants to sell products and present the factory well.', 'The purpose is to persuade customers, not to give a balanced account.', 'You would need other evidence, such as workers’ accounts, pay records or inspectors’ reports.'], 'Not very reliable on its own: the purpose may make it one-sided.'),
                tip('Use the stem: “This source is useful for … because it was made by … who …”.', 'Quick tip'),
              ],
            }),
            pg('ps4-hist-enquiry-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-hist-enquiry-p1', 'Which question is most important when judging why a source was made?', ['How long is it?', 'Who made it and what did they want to achieve?', 'What colour is the paper?', 'Where is it kept now?'], 1, 'Origin and purpose help you judge why a source was made and how far to trust it.'),
                tf('xq-ps4-hist-enquiry-p2', 'A biased source can still be useful to a historian.', true, 'A biased source shows what someone wanted people to think, which is valuable evidence of attitudes and propaganda.'),
                fill('xq-ps4-hist-enquiry-p3', 'Checking one source against other sources is called [[1]].', [['corroboration', 'corroborating']], 'Corroboration is checking whether other sources agree with a source.'),
              ],
            }),
            pg('ps4-hist-enquiry-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-hist-enquiry-q1', 'A newspaper report says “Crowds cheered the new law.” What should a historian ask first?', ['How many pages the newspaper had', 'Who wrote the report and for which readers', 'What the weather was like that day', 'How much the newspaper cost to print'], 1, 'You need to know the origin and audience of the report before judging how reliable it is.'),
                match('xq-ps4-hist-enquiry-q2', 'Match each type of source to its best use.', ['Diary', 'Photograph', 'Official record'], ['Dates of laws and decisions', 'Personal experience and feelings', 'What a place or event looked like'], [1, 2, 0], 'A diary is best for personal experience, a photograph shows what something looked like, and an official record gives dates and decisions.'),
                fill('xq-ps4-hist-enquiry-q3', 'A source that presents only one side of an argument can be described as [[1]].', [['biased', 'bias', 'one-sided']], 'A biased source presents one side or leaves out important facts.'),
              ],
              blocks: [key('Judge a source by origin, purpose, content and audience, then corroborate it with other evidence. Useful and reliable are not the same thing.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Historical enquiry and source evaluation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-hist-enquiry-c1', 'Why might a later history book be useful even though it is not a first-hand source?', ['It was written by someone who was there', 'It can bring together many sources and newer research', 'It is always completely reliable', 'It is older than the events'], 1, 'A later history can draw on many sources and research, though you should still check its evidence.'),
          tf('xq-ps4-hist-enquiry-c2', 'A source written years after an event is never useful.', false, 'Later accounts can be useful if the writer used good evidence, but you must check their origin and purpose.'),
          order('xq-ps4-hist-enquiry-c3', 'Put the steps of evaluating a source in a good order.', ['Decide how useful it is for your question', 'Identify who made it, when and why', 'Compare it with other sources', 'Check what it says and what it leaves out'], [1, 3, 2, 0], 'First identify origin and purpose, then examine the content, corroborate it with other sources, and decide how useful it is.'),
          match('xq-ps4-hist-enquiry-c4', 'Match each term to its meaning.', ['Origin', 'Purpose', 'Bias'], ['A one-sided view that leaves things out', 'Who made the source, when and where', 'The reason the source was made'], [1, 2, 0], 'Origin is who made the source, when and where; purpose is why it was made; bias is a one-sided view.'),
        ],
      },
      booster: [
        mcq('xq-ps4-hist-enquiry-b1', 'What does corroboration mean?', ['Believing a source because it is old', 'Checking a source against other evidence', 'Copying a source into your essay', 'Ignoring a source that is biased'], 1, 'Corroboration is checking whether other sources support a source.'),
        fill('xq-ps4-hist-enquiry-b2', 'A first-hand account written by someone who saw the event is called a [[1]] source.', [['primary']], 'A primary source comes from someone who was there at the time.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-history',
    topic: {
      id: 'ps4-hist-periods',
      title: 'Change over time',
      strand: 'Chronology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Place events in chronological order and explain causes, consequences and how far and how fast things changed.',
      objectives: ['Explain causes, consequences and change across different periods.'],
      lessons: [
        {
          id: 'xl-ps4-hist-periods',
          title: 'Causes, consequences and change over time',
          subtitle: 'Chronology, causes and consequences',
          objective: 'Place events in chronological order, explain causes and consequences, and describe how far and how fast things changed.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Chronology', meaning: 'The order in which events happened.' },
            { term: 'Cause', meaning: 'A factor that makes something happen.' },
            { term: 'Consequence', meaning: 'A result or effect of an event.' },
          ],
          flashcards: [
            fc('What is the difference between a cause and a consequence?', 'A cause makes something happen; a consequence is what happens as a result.'),
            fc('What is a trigger?', 'A short-term cause that sets a bigger change in motion.'),
          ],
          pages: [
            pg('ps4-hist-periods-1', 'teach', 'Explaining change over time', {
              tutorLine: 'I am Chronos. Historians put events in order, then ask why they happened and what changed as a result.',
              blocks: [
                p('**Chronology** is the order in which events happened. Historians use timelines and dates to place events and spot links between them. **BC** dates count backwards before the birth of Jesus; **AD** dates count forwards after it. Today historians often write **BCE** and **CE** for the same idea.'),
                p('To explain change, ask why it happened (**causes**) and what happened next (**consequences**). Causes can be long-term, building up over many years, or short-term triggers, like a single event that sets things off.'),
                table(['Type of change', 'Meaning', 'Example'], [['Political', 'Who holds power and how laws are made', 'A new parliament or a change in voting rights'], ['Economic', 'How people work, trade and earn', 'New factories or new trade routes'], ['Social', 'How people live together', 'Changes in schools, families or towns'], ['Technological', 'New tools and knowledge', 'The printing press or steam power']]),
                p('Change can be **rapid** or **slow**. Some things change quickly, like a revolution, while others take generations, like changes in farming. It is also important to ask how far things changed for different groups: a change that helped one group may have harmed another.'),
                key('Say how far and how fast things changed, and for whom. Not everything changes at the same time.', 'Remember'),
              ],
            }),
            pg('ps4-hist-periods-2', 'example', 'Putting events in order', {
              blocks: [
                eg('Put these events in chronological order: the invention of the printing press, the Second World War, the building of the Great Pyramid, the first Moon landing.', ['The Great Pyramid was built in ancient Egypt, thousands of years ago.', 'The printing press was invented in the 15th century.', 'The Second World War ended in 1945.', 'The first Moon landing was in 1969, after the war.'], 'Great Pyramid → printing press → Second World War → Moon landing'),
                eg('Why did towns grow quickly during the Industrial Revolution in Britain?', ['Long-term causes: new machines, coal and iron, and changes in farming.', 'Short-term trigger: factories needed many workers in one place.', 'Consequence: workers moved to towns, so towns grew fast, often with crowded housing.'], 'Factories pulled workers into towns, so towns grew quickly.'),
                tip('On a timeline, put BCE dates in reverse order: 300 BCE comes before 100 BCE, which comes before 100 CE.', 'Quick tip'),
              ],
            }),
            pg('ps4-hist-periods-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-hist-periods-p1', 'Which is an example of a long-term cause?', ['An assassination that sparks a war', 'Years of growing tension between two countries', 'A single storm that floods a town', 'A law passed on one day'], 1, 'Long-term causes build up over many years, like growing tension between countries.'),
                tf('xq-ps4-hist-periods-p2', 'A consequence is something that happens as a result of an event.', true, 'A consequence is a result or effect of an event or development.'),
                fill('xq-ps4-hist-periods-p3', 'Putting events in the order they happened is called [[1]].', [['chronology', 'chronological order']], 'Chronology is the order in which events happened.'),
              ],
            }),
            pg('ps4-hist-periods-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-hist-periods-q1', 'Which change is technological?', ['A new law about voting', 'The invention of the steam engine', 'A rise in the price of bread', 'A change in who rules a country'], 1, 'The steam engine was a new machine, so it is a technological change.'),
                order('xq-ps4-hist-periods-q2', 'Put these periods in order from oldest to most recent.', ['The Second World War', 'The Roman Empire in Britain', 'The Industrial Revolution', 'The first Moon landing'], [1, 2, 0, 3], 'The Romans ruled Britain in the first centuries CE, the Industrial Revolution began in the 18th century, the Second World War ended in 1945, and the Moon landing was in 1969.'),
                fill('xq-ps4-hist-periods-q3', 'A short-term event that sets a bigger change in motion is called a [[1]].', [['trigger', 'spark', 'short-term cause']], 'A trigger is a short-term cause that sets an event off.'),
              ],
              blocks: [key('Use chronology to order events, then explain causes and consequences and say how far, how fast and for whom things changed.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Change over time',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-hist-periods-c1', 'Which statement best describes slow change?', ['It happens in a single day', 'It builds up over many years or generations', 'It never affects people', 'It only happens in wars'], 1, 'Slow change builds up over a long time, like changes in farming or in how people live.'),
          tf('xq-ps4-hist-periods-c2', 'A change that helps one group of people always helps everyone.', false, 'A change can help some groups and harm others. For example, new machines helped factory owners but changed work for skilled craftspeople.'),
          multi('xq-ps4-hist-periods-c3', 'Which two are examples of social change?', ['A new machine for weaving cloth', 'Changes in how children are educated', 'A new law about who can vote', 'Changes in family life and housing'], [1, 3], 'Education, family life and housing are social changes. A weaving machine is technological, and a voting law is political.'),
          fill('xq-ps4-hist-periods-c4', 'Events placed in the order they happened are in [[1]] order.', [['chronological', 'chronology']], 'Chronological order means the order in which events happened.'),
        ],
      },
      booster: [
        mcq('xq-ps4-hist-periods-b1', 'Which date comes first?', ['1066 CE', '55 BCE', '1215 CE', '1914 CE'], 1, '55 BCE is before the Common Era began, so it comes before all the CE dates listed.'),
        fill('xq-ps4-hist-periods-b2', 'The result or effect of an event is called its [[1]].', [['consequence', 'consequences', 'impact']], 'A consequence is a result or effect of an event.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-geography',
    topic: {
      id: 'ps4-geog-physical',
      title: 'Physical processes and landscapes',
      strand: 'Physical geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain how weather, rivers, coasts and ecosystems shape landscapes and support living things.',
      objectives: ['Explain weather, rivers, coasts and ecosystems.'],
      lessons: [
        {
          id: 'xl-ps4-geog-physical',
          title: 'Weather, rivers, coasts and ecosystems',
          subtitle: 'Processes that shape landscapes',
          objective: 'Explain how weather, rivers, coasts and living things shape landscapes and support life.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Climate', meaning: 'The average weather of a place over many years.' },
            { term: 'Erosion', meaning: 'The wearing away and removal of rock and soil by water, ice or wind.' },
            { term: 'Ecosystem', meaning: 'All the living things in an area and how they depend on each other and their surroundings.' },
          ],
          flashcards: [
            fc('Where does a river erode most on a meander?', 'On the outer bend, where the water flows fastest.'),
            fc('What is an ecosystem?', 'All the living things in an area and how they depend on each other and their surroundings.'),
          ],
          pages: [
            pg('ps4-geog-physical-1', 'teach', 'Weather, rivers, coasts and ecosystems', {
              tutorLine: 'I am Terra. Weather, water and living things are always shaping the land. Let us see how.',
              blocks: [
                p('**Weather** is the day-to-day state of the atmosphere: temperature, rain, wind and cloud. **Climate** is the average weather over many years. Rising air cools, so water vapour condenses and clouds and rain form. Sinking air brings clearer, drier weather.'),
                p('**Rivers** shape the land. In the upper course they cut steep, V-shaped valleys. In the middle and lower course they bend into **meanders**: water flows fastest on the outer bend, eroding it, and slowest on the inner bend, where material is deposited. When a river floods, it drops **sediment** on the **floodplain**.'),
                p('**Coasts** are shaped by waves. **Erosion** wears rock away, for example when waves force air into cracks (hydraulic action) or scrape rocks along a cliff. **Deposition** builds beaches where the water loses energy. **Longshore drift** moves sand and pebbles along the coast in a zigzag.'),
                p('An **ecosystem** is all the living things in an area and how they depend on each other and on their surroundings. Plants are **producers**: they make their own food using energy from the Sun. Animals are **consumers**, and **decomposers** break down dead material and return nutrients to the soil.'),
                key('Water erodes where it flows fastest and deposits where it slows down. On a meander, the outer bend erodes and the inner bend deposits.', 'Remember'),
              ],
            }),
            pg('ps4-geog-physical-2', 'example', 'Processes at work', {
              blocks: [
                eg('Why does a meander bend more over time?', ['Water flows fastest on the outer bend.', 'The outer bank is eroded away, so it moves outwards.', 'Water is slower on the inner bend, so sand and mud are deposited there.', 'The bend becomes more curved over time.'], 'Erosion on the outside and deposition on the inside make the bend larger.'),
                eg('A school plants a pond at the edge of its field. How might this affect the ecosystem?', ['The pond gives water and shelter to insects, birds and frogs.', 'New plants grow around it as producers, capturing energy from the Sun.', 'More living things mean more food for consumers such as birds.'], 'It creates new habitats and increases the variety of living things.'),
                tip('Link the process to the landform: erosion builds features like valleys and cliffs, and deposition builds beaches and floodplains.', 'Quick tip'),
              ],
            }),
            pg('ps4-geog-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-geog-physical-p1', 'On which part of a meander does erosion happen most?', ['The inner bend', 'The outer bend', 'The river mouth', 'The floodplain'], 1, 'Water flows fastest on the outer bend, so erosion is strongest there.'),
                tf('xq-ps4-geog-physical-p2', 'Plants that make their own food using sunlight are called producers.', true, 'Producers, such as green plants, make their own food using energy from the Sun.'),
                fill('xq-ps4-geog-physical-p3', 'The mud, sand and pebbles that a river carries and drops are called [[1]].', [['sediment', 'load']], 'A river carries mud, sand and pebbles (sediment) and deposits them where it slows down.'),
              ],
            }),
            pg('ps4-geog-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-geog-physical-q1', 'What is the difference between weather and climate?', ['They mean the same thing', 'Weather is the day-to-day state of the atmosphere; climate is the average over many years', 'Weather happens only in winter; climate happens only in summer', 'Climate is measured with a thermometer; weather is not measured'], 1, 'Weather is temporary and day to day; climate is the average pattern over many years.'),
                match('xq-ps4-geog-physical-q2', 'Match each process to its description.', ['Erosion', 'Deposition', 'Longshore drift'], ['Material is dropped where water slows', 'Material is moved along a coast in a zigzag', 'Rock is worn away and removed'], [2, 0, 1], 'Erosion wears rock away, deposition drops material where water slows, and longshore drift moves material along the coast in a zigzag.'),
                fill('xq-ps4-geog-physical-q3', 'Living things that break down dead material and return nutrients to the soil are called [[1]].', [['decomposers', 'decomposer']], 'Decomposers, such as bacteria and fungi, break down dead material.'),
              ],
              blocks: [key('Weather and climate differ in timescale. Rivers and waves erode and deposit rock, and ecosystems depend on producers, consumers and decomposers.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical processes and landscapes',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-geog-physical-c1', 'Where does a river usually deposit most of its material?', ['On the outer bend', 'Where it slows down, such as on the inner bend or floodplain', 'On the steep upper slopes', 'At the top of a waterfall'], 1, 'A river deposits material where it slows down, for example on the inner bend of a meander.'),
          tf('xq-ps4-geog-physical-c2', 'Longshore drift moves material along a coast in a zigzag pattern.', true, 'Waves carry material up the beach at an angle and back again, so it moves along the coast in a zigzag.'),
          multi('xq-ps4-geog-physical-c3', 'Which two are examples of coastal erosion?', ['Waves forcing air into cracks in a cliff', 'Rocks scraping along a cliff face', 'Sand settling on a beach', 'A river dropping mud on its floodplain'], [0, 1], 'Hydraulic action and abrasion wear the cliff away. Settling and dropping are deposition.'),
          fill('xq-ps4-geog-physical-c4', 'The average weather of a place over many years is called its [[1]].', [['climate']], 'Climate is the average weather pattern over a long period.'),
        ],
      },
      booster: [
        mcq('xq-ps4-geog-physical-b1', 'Which part of a river’s course usually has steep, V-shaped valleys?', ['The upper course', 'The middle course', 'The lower course', 'The river mouth'], 0, 'In the upper course the river flows steeply and cuts down, forming V-shaped valleys.'),
        fill('xq-ps4-geog-physical-b2', 'Animals that eat other living things are called [[1]].', [['consumers', 'consumer']], 'Consumers eat other organisms; producers make their own food.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-geography',
    topic: {
      id: 'ps4-geog-human',
      title: 'People, places and sustainability',
      strand: 'Human geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Population change, urbanisation, sustainable development and how to carry out a simple geographical enquiry and fieldwork.',
      objectives: ['Explore population, urbanisation and sustainable development.', 'Carry out geographical enquiry and fieldwork.'],
      lessons: [
        {
          id: 'xl-ps4-geog-human',
          title: 'Population, cities, sustainability and fieldwork',
          subtitle: 'People, places and geographical enquiry',
          objective: 'Explain population change, urbanisation and sustainable development, and plan a simple geographical enquiry.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Urbanisation', meaning: 'The growing share of people living in towns and cities.' },
            { term: 'Migration', meaning: 'The movement of people from one place to another.' },
            { term: 'Sustainable development', meaning: 'Development that meets the needs of today without spoiling the chances of future generations.' },
          ],
          flashcards: [
            fc('What is a pull factor?', 'Something that attracts people to a place, such as jobs or better services.'),
            fc('What does sustainable development mean?', 'Meeting the needs of people today without stopping future generations from meeting their own.'),
          ],
          pages: [
            pg('ps4-geog-human-1', 'teach', 'People, cities and sustainability', {
              tutorLine: 'I am Terra. Let us look at how populations change, why cities grow, and how fieldwork answers geographical questions.',
              blocks: [
                p('The world’s **population** changes through births, deaths and migration. It grows fastest where birth rates are high and death rates are falling. **Migration** is the movement of people from one place to another, often for work, safety or family. **Push factors** make people want to leave a place; **pull factors** attract them to a new one.'),
                p('**Urbanisation** is the growth in the share of people living in towns and cities. It happens as people move for jobs, education and services. It can bring opportunities, but rapid urbanisation can also cause housing shortages, traffic and pressure on water and waste services.'),
                p('**Sustainable development** means meeting the needs of people today without stopping future generations from meeting their own needs. Simple examples include using renewable energy, recycling, public transport and protecting green spaces.'),
                p('**Geographical enquiry** follows steps: ask a question, collect data, present it, analyse it and reach a conclusion. In **fieldwork** you collect data yourself, for example counting traffic, measuring litter or mapping land use. Always record the date, place and method so others can check your work.'),
                key('Sustainable development meets today’s needs without spoiling the chances of future generations.', 'Remember'),
              ],
            }),
            pg('ps4-geog-human-2', 'example', 'Working as a geographer', {
              blocks: [
                eg('A town wants to know whether its new cycle lane is being used. Plan a simple fieldwork enquiry.', ['Question: How many cyclists use the cycle lane on a weekday and at the weekend?', 'Method: count cyclists at the same point for 15 minutes at 8 a.m., midday and 5 p.m. on a weekday and on Saturday.', 'Present: draw a bar chart of the counts.', 'Conclusion: say which time was busiest and suggest why.'], 'Count at set times, present the results, and give a reasoned conclusion.'),
                eg('A country has a high population growth rate. Suggest one challenge this may cause and one way to manage it.', ['Challenge: more children need school places and housing.', 'Challenge: more pressure on water and food supplies.', 'Management: investing in schools, housing, farming and family planning services.'], 'Growth brings pressure on services like schools and housing, so planning and investment are needed.'),
                tip('In fieldwork, use a tally chart or table so the data is easy to count and present later.', 'Quick tip'),
              ],
            }),
            pg('ps4-geog-human-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-geog-human-p1', 'What is urbanisation?', ['The movement of people from towns to farms', 'The growth in the share of people living in towns and cities', 'The increase in average temperature in a city', 'The building of more roads in the countryside'], 1, 'Urbanisation is the growing share of people living in towns and cities.'),
                tf('xq-ps4-geog-human-p2', 'Sustainable development means meeting today’s needs without spoiling the chances of future generations.', true, 'Sustainable development balances the needs of people now with the needs of the future.'),
                fill('xq-ps4-geog-human-p3', 'Collecting data yourself at a place, such as counting traffic, is called [[1]].', [['fieldwork', 'a field survey']], 'Fieldwork is collecting geographical data outside the classroom.'),
              ],
            }),
            pg('ps4-geog-human-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-geog-human-q1', 'Which is an example of sustainable development?', ['Cutting down a forest faster than it can regrow', 'Investing in solar panels and using public transport', 'Burning more coal to make electricity', 'Pumping waste into a river'], 1, 'Solar panels and public transport reduce pollution and help protect resources for the future.'),
                order('xq-ps4-geog-human-q2', 'Put the steps of a geographical enquiry in a sensible order.', ['Analyse the data and draw a conclusion', 'Ask a geographical question', 'Present the data in a chart or map', 'Collect the data'], [1, 3, 2, 0], 'Start with a question, collect data, present it, then analyse it and reach a conclusion.'),
                fill('xq-ps4-geog-human-q3', 'The movement of people from one place to another is called [[1]].', [['migration']], 'Migration is the movement of people between places, for example for work or safety.'),
              ],
              blocks: [key('Population changes through births, deaths and migration. Cities grow through urbanisation. Sustainable development protects the future, and geographical enquiry turns questions into data-led answers.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: People, places and sustainability',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-geog-human-c1', 'Which pull factor might attract people to a city?', ['Few jobs in the area', 'Better job opportunities and services', 'A war nearby', 'Poor housing'], 1, 'Jobs and services attract people to cities; they are pull factors.'),
          tf('xq-ps4-geog-human-c2', 'Rapid urbanisation can put pressure on water and waste services.', true, 'When cities grow very quickly, services such as water, waste and housing can struggle to keep up.'),
          match('xq-ps4-geog-human-c3', 'Match each term to its meaning.', ['Migration', 'Urbanisation', 'Sustainable development'], ['The movement of people between places', 'Development that protects the needs of the future', 'The growing share of people living in towns and cities'], [0, 2, 1], 'Migration is movement between places, urbanisation is the growing share of people in towns and cities, and sustainable development protects future needs.'),
          fill('xq-ps4-geog-human-c4', 'To make fieldwork results more reliable, you could take [[1]] readings at different times.', [['repeat', 'repeated', 'several']], 'Repeat readings at different times help show whether results are typical.'),
        ],
      },
      booster: [
        mcq('xq-ps4-geog-human-b1', 'Which of these is a push factor?', ['Good schools', 'Better paid jobs', 'Unemployment and few services', 'A safe neighbourhood'], 2, 'Push factors, like unemployment, make people want to leave a place. The others are pull factors.'),
        fill('xq-ps4-geog-human-b2', 'Meeting the needs of people today without stopping future generations from meeting their own is called [[1]] development.', [['sustainable']], 'Sustainable development protects resources and opportunities for the future.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-re',
    topic: {
      id: 'ps4-re-beliefs',
      title: 'Beliefs and worldviews',
      strand: 'Religion, values and ethics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore religious and non-religious worldviews, how beliefs and practices vary, and how beliefs shape people’s lives.',
      objectives: ['Explore beliefs, practices and worldviews and how they shape people’s lives.'],
      lessons: [
        {
          id: 'xl-ps4-re-beliefs',
          title: 'Beliefs, practices and worldviews',
          subtitle: 'How beliefs shape people’s lives',
          objective: 'Describe what a worldview is, give examples of religious and non-religious beliefs and practices, and explain how beliefs shape people’s lives.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Worldview', meaning: 'A set of beliefs and values that helps a person understand the world and decide how to live.' },
            { term: 'Belief', meaning: 'Something a person accepts as true or important.' },
            { term: 'Practice', meaning: 'Something a person does because of their beliefs, such as praying, fasting or celebrating a festival.' },
          ],
          flashcards: [
            fc('What is a worldview?', 'A set of beliefs and values that helps a person understand the world and decide how to live.'),
            fc('What is a non-religious worldview that values reason and compassion?', 'Humanism.'),
          ],
          pages: [
            pg('ps4-re-beliefs-1', 'teach', 'Beliefs and worldviews', {
              tutorLine: 'I am Sage. Every person sees the world through a set of beliefs and values. Let us learn about some of them respectfully.',
              blocks: [
                p('Everyone has a **worldview**: a set of beliefs and values that helps them understand the world and decide how to live. A worldview can be **religious** or **non-religious**. In Wales, Religion, Values and Ethics (RVE) helps you learn about many worldviews and think about big questions.'),
                p('Religions are diverse. Many people belong to one of the major world religions, including Christianity, Islam, Judaism, Hinduism, Sikhism and Buddhism. Each religion includes different groups and traditions, so people within the same religion can believe and practise in different ways.'),
                table(['Religion', 'Key belief or idea', 'An example of practice'], [['Christianity', 'Faith in God, shown in the life and teachings of Jesus', 'Prayer, worship and festivals such as Christmas and Easter'], ['Islam', 'Belief in one God, Allah, and guidance in the Qur’an', 'Prayer, fasting in Ramadan and giving to charity'], ['Judaism', 'Belief in one God and living by the teachings of the Torah', 'Keeping Shabbat, festivals and dietary laws'], ['Hinduism', 'Many forms of one divine reality; ideas of duty and karma', 'Puja (worship), festivals and pilgrimage'], ['Sikhism', 'One God and the teachings of the Gurus', 'Worship in the gurdwara, seva (service) and the langar meal'], ['Buddhism', 'The Four Noble Truths and the Eightfold Path', 'Meditation, ethical living and compassion']]),
                p('Many people have **non-religious** worldviews, such as humanism. Humanists look for answers through reason, evidence and human experience. They value kindness, fairness and human rights, and they do not rely on belief in a god.'),
                key('A belief is something a person accepts as true or important. A practice is something a person does because of their beliefs. Beliefs shape how people dress, eat, celebrate, treat others and mark key moments in life.', 'Remember'),
              ],
            }),
            pg('ps4-re-beliefs-2', 'example', 'Beliefs in everyday life', {
              blocks: [
                eg('How might a person’s belief that helping others is important shape their week?', ['They may give time, money or food to people in need.', 'They may take part in volunteering or community service.', 'They could make everyday choices, like being kind to a neighbour or including a lonely classmate.'], 'Beliefs shape small everyday choices as well as big ones.'),
                eg('Why do festivals matter to many believers?', ['Festivals remind people of key events or beliefs in their religion.', 'They bring families and communities together.', 'They are a chance to give to others, for example sharing food or giving to charity.'], 'Festivals remember beliefs and bring communities together.'),
                tip('When you describe a religion, use phrases like “many Muslims” or “some Christians” instead of “all”, because people practise in different ways.', 'Quick tip'),
              ],
            }),
            pg('ps4-re-beliefs-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-re-beliefs-p1', 'What is a worldview?', ['A map of the world', 'A set of beliefs and values that helps a person understand life', 'A law about religion', 'A type of prayer'], 1, 'A worldview is the set of beliefs and values through which a person understands the world and how to live.'),
                tf('xq-ps4-re-beliefs-p2', 'Everyone who belongs to the same religion believes and practises in exactly the same way.', false, 'Religions are diverse: there are different traditions, and individuals may understand and practise their faith differently.'),
                fill('xq-ps4-re-beliefs-p3', 'People who look for answers through reason and evidence and do not rely on belief in a god are often called [[1]].', [['humanists', 'humanist']], 'Humanism is a non-religious worldview that values reason, evidence and human rights.'),
              ],
            }),
            pg('ps4-re-beliefs-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-re-beliefs-q1', 'Which statement best describes a non-religious worldview?', ['It has no values', 'It is always against religion', 'It is a set of beliefs and values, such as humanism, that does not rely on belief in a god', 'It is only for scientists'], 2, 'A non-religious worldview, such as humanism, still has values and beliefs, but it does not depend on belief in a god.'),
                match('xq-ps4-re-beliefs-q2', 'Match each religion to one of its key practices.', ['Islam', 'Sikhism', 'Judaism'], ['Keeping Shabbat', 'Fasting in Ramadan', 'Sharing the langar meal at the gurdwara'], [1, 2, 0], 'Many Muslims fast in Ramadan, many Sikhs share the langar meal at the gurdwara, and many Jews keep Shabbat.'),
                fill('xq-ps4-re-beliefs-q3', 'A set of beliefs and values that helps a person understand the world is called a [[1]].', [['worldview', 'world view']], 'A worldview is the set of beliefs and values through which a person understands the world and decides how to live.'),
              ],
              blocks: [key('A worldview is a set of beliefs and values. Religions are diverse, non-religious worldviews such as humanism also have values, and beliefs shape everyday life.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Beliefs and worldviews',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-re-beliefs-c1', 'Why is it best to say “many Muslims fast in Ramadan” rather than “all Muslims fast in Ramadan”?', ['Because Ramadan is not important', 'Because religions are diverse and people practise in different ways', 'Because fasting is only a Christian custom', 'Because no one fasts in Ramadan'], 1, 'Religions are diverse and people practise in different ways, so it is more accurate to say “many”.'),
          tf('xq-ps4-re-beliefs-c2', 'Humanism is a non-religious worldview that values reason and compassion.', true, 'Humanists value reason, evidence and human experience, and they stress kindness and human rights.'),
          order('xq-ps4-re-beliefs-c3', 'Put the steps of learning respectfully about a worldview in a good order.', ['Ask questions and check reliable sources', 'Notice what you do not yet know about it', 'Describe what you have learned accurately', 'Listen to people from that worldview if possible'], [1, 3, 0, 2], 'Start by noticing what you do not yet know, listen to people from that worldview, check reliable sources, then describe what you learned accurately.'),
          fill('xq-ps4-re-beliefs-c4', 'The Five Pillars are important practices in the religion of [[1]].', [['islam']], 'The Five Pillars are key practices for Muslims in Islam.'),
        ],
      },
      booster: [
        mcq('xq-ps4-re-beliefs-b1', 'Which religion holds the Qur’an as its holy book?', ['Christianity', 'Islam', 'Sikhism', 'Judaism'], 1, 'The Qur’an is the holy book of Islam.'),
        fill('xq-ps4-re-beliefs-b2', 'In Sikhism, the holy book is the Guru [[1]] Sahib.', [['granth']], 'The Guru Granth Sahib is the holy scripture of Sikhism.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-re',
    topic: {
      id: 'ps4-re-ethics',
      title: 'Ethics and ethical decision-making',
      strand: 'Ethics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore ethical questions, the values that guide decisions, and why people who care about the same values can reach different conclusions.',
      objectives: ['Explore ethical questions and the values that guide decisions.'],
      lessons: [
        {
          id: 'xl-ps4-re-ethics',
          title: 'Making ethical decisions',
          subtitle: 'Values, consequences and different viewpoints',
          objective: 'Describe how values guide decisions, apply a simple decision-making model, and explain why people reach different conclusions on ethical questions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ethics', meaning: 'The study of what is right and wrong, fair and unfair, good and bad.' },
            { term: 'Value', meaning: 'A belief about what matters, such as honesty, kindness or fairness.' },
            { term: 'Dilemma', meaning: 'A difficult choice between options where each has good and bad points.' },
          ],
          flashcards: [
            fc('What is an ethical question?', 'A question about what is right, fair or good, which often has more than one reasonable answer.'),
            fc('What is a value?', 'A belief about what matters, such as honesty, kindness or fairness.'),
          ],
          pages: [
            pg('ps4-re-ethics-1', 'teach', 'Thinking about right and wrong', {
              tutorLine: 'I am Sage. Ethical questions are hard because good people can disagree. Let us learn how to think them through carefully.',
              blocks: [
                p('**Ethics** is about what is right and wrong, fair and unfair, good and bad. An **ethical question** has no easy factual answer, such as: should animals be used in medical research? Should wealthier countries do more to help poorer ones? Different people and religions give different answers.'),
                p('When people make ethical decisions, they use **values** such as honesty, compassion, fairness, justice, responsibility and respect. They may also think about their religion, their family, the law, their culture and the effects of their actions.'),
                table(['Approach', 'Main question', 'Example'], [['Consequences', 'What will happen as a result?', 'Which choice helps the most people?'], ['Rules and duties', 'What is the right rule or duty here?', 'Telling the truth matters, even when it is hard'], ['Values and virtues', 'What would a kind, just or honest person do?', 'Act as a fair and caring person would'], ['Beliefs and religion', 'What does my faith or worldview teach?', 'Follow guidance about caring for others']]),
                p('A useful way to think through a dilemma is to ask: What is the problem? Who is affected? What are the options? What are the good and bad results of each? Which choice is fairest and kindest? Finally, explain your decision and consider what someone who disagrees would say.'),
                key('People who disagree on an ethical question are not necessarily uncaring. They may weigh values and consequences in different ways. Respectful disagreement is part of ethics.', 'Remember'),
              ],
            }),
            pg('ps4-re-ethics-2', 'example', 'Working through a dilemma', {
              blocks: [
                eg('A friend tells you they broke a window by accident and asks you to keep it secret. What should you consider?', ['Who is affected? The owner of the window and your friend.', 'Option 1: keep the secret. You are loyal to your friend, but the owner cannot repair the window and may blame someone else.', 'Option 2: encourage your friend to own up. This is honest and fair to the owner, though your friend may feel embarrassed.', 'Good decision: encourage your friend to tell an adult, and support them while they do.'], 'Support your friend to be honest and put things right.'),
                eg('Why might two people disagree about giving money to charity?', ['One person values compassion and wants to help others with what they have.', 'Another values looking after their family’s needs first and saving for the future.', 'Both care about people, but they weigh their responsibilities differently.'], 'They weigh the same kinds of values in different ways and reach different conclusions.'),
                tip('When you give your opinion in ethics, always add “because …” and give a reason.', 'Quick tip'),
              ],
            }),
            pg('ps4-re-ethics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-re-ethics-p1', 'What is an ethical question?', ['A question with one clear factual answer', 'A question about what is right or wrong', 'A question about a maths problem', 'A question about the weather'], 1, 'Ethical questions are about what is right, fair and good. They often have more than one reasonable answer.'),
                tf('xq-ps4-re-ethics-p2', 'People can care about the same values and still reach different decisions.', true, 'People may weigh values such as fairness, honesty and kindness differently, so they can reach different decisions.'),
                fill('xq-ps4-re-ethics-p3', 'Thinking about what will happen as a result of each choice is called a [[1]] approach.', [['consequences', 'consequence']], 'A consequences approach judges an action by its results.'),
              ],
            }),
            pg('ps4-re-ethics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-re-ethics-q1', 'Which of these is a value?', ['A type of football', 'Fairness', 'A television programme', 'A holiday destination'], 1, 'Fairness is a value: it guides how people decide to act.'),
                match('xq-ps4-re-ethics-q2', 'Match each approach to its main question.', ['Consequences', 'Rules and duties', 'Values and virtues'], ['What would a kind, fair person do?', 'What will happen as a result?', 'What is the right rule or duty?'], [1, 2, 0], 'The consequences approach asks what will happen, the rules and duties approach asks what the right rule is, and the values approach asks what a kind, fair person would do.'),
                fill('xq-ps4-re-ethics-q3', 'The study of what is right, fair and good is called [[1]].', [['ethics']], 'Ethics is the study of right and wrong, fairness and values.'),
              ],
              blocks: [key('Ethics is about right and wrong. Values, consequences, rules and beliefs guide decisions, and people who care about the same values can still disagree respectfully.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Ethics and ethical decision-making',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-re-ethics-c1', 'Which question would help most when facing an ethical dilemma?', ['What will my friends think?', 'Who is affected by each choice?', 'How quickly can I decide?', 'What is the easiest option?'], 1, 'Thinking about who is affected helps you weigh the consequences and fairness of each choice.'),
          tf('xq-ps4-re-ethics-c2', 'A person who disagrees with you about an ethical question may still be caring and reasonable.', true, 'People can care about the same values and still weigh them differently, so respectful disagreement is possible.'),
          multi('xq-ps4-re-ethics-c3', 'Which two are good steps in making an ethical decision?', ['Consider the good and bad results of each option', 'Choose the option that helps you most and ignore others', 'Explain your reasons and consider other viewpoints', 'Avoid thinking about who is affected'], [0, 2], 'Good ethical decisions look at consequences, consider who is affected, and explain reasons while respecting other viewpoints.'),
          fill('xq-ps4-re-ethics-c4', 'A belief about what matters most, such as honesty or kindness, is called a [[1]].', [['value', 'values']], 'Values are beliefs about what matters, such as honesty, kindness and fairness.'),
        ],
      },
      booster: [
        mcq('xq-ps4-re-ethics-b1', 'Two people disagree about an ethical question. What is the best response?', ['Assume they do not care about others', 'Listen respectfully and ask for their reasons', 'Refuse to discuss it', 'Tell them they are wrong without listening'], 1, 'Respectful listening and asking for reasons helps you understand a different view.'),
        fill('xq-ps4-re-ethics-b2', 'Deciding by asking “What will happen if I do this?” uses a [[1]] approach to ethics.', [['consequences', 'consequence', 'results']], 'A consequences approach judges an action by its likely results.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-art',
    topic: {
      id: 'ps4-art-create',
      title: 'Creating art and design work',
      strand: 'Creating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Develop creative ideas with a range of materials and techniques, then evaluate and refine art and design work.',
      objectives: ['Develop creative ideas and skills using a range of materials and techniques.', 'Evaluate and refine creative work.'],
      lessons: [
        {
          id: 'xl-ps4-art-create',
          title: 'Creating and refining art and design work',
          subtitle: 'Ideas, techniques and evaluation',
          objective: 'Develop creative ideas, use techniques and processes safely, and evaluate and refine your work.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Technique', meaning: 'A particular way of using a material or tool, such as shading, layering or collage.' },
            { term: 'Tone', meaning: 'How light or dark an area of a picture is.' },
            { term: 'Refine', meaning: 'To make changes that improve a piece of work.' },
          ],
          flashcards: [
            fc('What does tone mean in art?', 'How light or dark an area is.'),
            fc('What is refining in art?', 'Making changes to improve your work after evaluating it.'),
          ],
          pages: [
            pg('ps4-art-create-1', 'teach', 'Creating art and design work', {
              tutorLine: 'I am Pixel. Every artist and designer develops ideas, tries techniques, and refines their work. Let us see how.',
              blocks: [
                p('Artists and designers take inspiration, plan an idea, create the work, then **evaluate** and **refine** it. **Materials** are what you use (pencil, paint, clay, card, fabric, digital tools), and **techniques** are the ways you use them, such as shading, layering, collage, printmaking or building a 3D model.'),
                table(['Element of art', 'What it means', 'How to use it'], [['Line', 'A mark made by a tool', 'Try different weights and directions'], ['Tone', 'How light or dark something is', 'Use shading to show form and light'], ['Colour', 'Hues and how they work together', 'Choose colours for mood and contrast'], ['Texture', 'How a surface feels or looks', 'Use marks, materials or layers'], ['Form', 'A 3D shape with volume', 'Sculpt, build or shade to show depth']]),
                p('When you **evaluate** your work, ask: What went well? What would I change? Does it meet my purpose? **Refining** means making a change and trying again, not just accepting the first attempt. Creative work often goes through several drafts.'),
                p('Stay safe: use sharp tools such as scissors and craft knives with care, keep paints away from your mouth, and check the advice on materials before you use them.'),
                key('Evaluate work, then refine it. Saying what worked, what did not and what you will change next is what helps an artist improve.', 'Remember'),
              ],
            }),
            pg('ps4-art-create-2', 'example', 'Evaluating and refining', {
              blocks: [
                eg('A student is designing a poster to encourage recycling. How can they refine their first draft?', ['Show the draft to someone else and ask what message they see first.', 'Notice that the main slogan is too small compared with the picture.', 'Make the slogan larger and increase the contrast between the text and the background.', 'Test the new version and decide whether it is clearer.'], 'Use feedback to make the message clearer, then test the new version.'),
                eg('How would you use tone to make a drawing of a ball look 3D?', ['Choose a light source, for example from the top left.', 'Shade the side furthest from the light darkest.', 'Leave a light area where the light hits the ball.', 'Add a soft shadow on the surface beside the ball.'], 'Shading from light to dark creates the illusion of a round form.'),
                tip('Keep your first drafts. Comparing an early version with the final piece shows how much you have refined your work.', 'Quick tip'),
              ],
            }),
            pg('ps4-art-create-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-art-create-p1', 'What does it mean to refine a piece of art?', ['To throw it away and start again', 'To make changes to improve it', 'To copy someone else’s work exactly', 'To finish without checking it'], 1, 'Refining means making changes to improve your work after evaluating it.'),
                tf('xq-ps4-art-create-p2', 'Tone in art means how light or dark something is.', true, 'Tone describes how light or dark an area is; shading creates tone.'),
                fill('xq-ps4-art-create-p3', 'In art, a 3D shape with volume is called a [[1]].', [['form']], 'Form describes a three-dimensional shape with height, width and depth.'),
              ],
            }),
            pg('ps4-art-create-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-art-create-q1', 'Which question is part of evaluating your own artwork?', ['What did I have for breakfast?', 'What went well and what would I change?', 'Who is the tallest in the class?', 'How much does the paint cost?'], 1, 'Evaluation asks what worked, what did not, and what you would change.'),
                match('xq-ps4-art-create-q2', 'Match each element of art to its meaning.', ['Line', 'Tone', 'Texture'], ['How a surface feels or looks', 'A mark made by a tool', 'How light or dark something is'], [1, 2, 0], 'Line is a mark made by a tool, tone is how light or dark something is, and texture is how a surface feels or looks.'),
                fill('xq-ps4-art-create-q3', 'How light or dark an area of a picture is called its [[1]].', [['tone', 'value']], 'Tone is how light or dark an area is.'),
              ],
              blocks: [key('Ideas grow through planning, creating, evaluating and refining. The elements of art, such as line, tone, colour, texture and form, help you describe and improve your work.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating art and design work',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-art-create-c1', 'Why do artists often make more than one draft?', ['Because the first idea is always wrong', 'Because testing and refining ideas improves the final work', 'Because they are not allowed to finish early', 'Because drafts are easier than finished work'], 1, 'Drafts let you test ideas, get feedback and improve your work.'),
          tf('xq-ps4-art-create-c2', 'When using scissors or craft tools, you should follow safety rules and take care.', true, 'Sharp tools should always be used carefully and safely.'),
          order('xq-ps4-art-create-c3', 'Put the stages of a creative project in a sensible order.', ['Refine the work after feedback', 'Take inspiration and plan an idea', 'Create the first version', 'Evaluate what worked and what to change'], [1, 2, 3, 0], 'Take inspiration, plan, create a first version, evaluate it, then refine it.'),
          multi('xq-ps4-art-create-c4', 'Which two are ways to develop your art skills?', ['Practising techniques regularly', 'Never looking at other people’s work', 'Trying new materials and processes', 'Ignoring feedback'], [0, 2], 'Regular practice and trying new materials help you build skills. Feedback and looking at other people’s work also help.'),
        ],
      },
      booster: [
        mcq('xq-ps4-art-create-b1', 'Which element of art describes how a surface feels or looks?', ['Line', 'Colour', 'Texture', 'Form'], 2, 'Texture describes how a surface feels or looks, for example rough, smooth or bumpy.'),
        fill('xq-ps4-art-create-b2', 'A 3D shape with height, width and depth is called a [[1]].', [['form', '3d form']], 'Form is a three-dimensional shape with volume.'),
      ],
    },
  },
  {
    courseId: 'wales-ps4-music',
    topic: {
      id: 'ps4-music-perform',
      title: 'Performing and composing',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Perform and compose simple music using pitch, rhythm, tempo and dynamics, and describe music from different traditions.',
      objectives: ['Perform and compose music in a range of styles.', 'Analyse and evaluate music from different traditions.'],
      lessons: [
        {
          id: 'xl-ps4-music-perform',
          title: 'Performing, composing and listening',
          subtitle: 'Pitch, rhythm, composing and musical traditions',
          objective: 'Perform and compose simple music using pitch, rhythm and dynamics, and describe music from different traditions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pitch', meaning: 'How high or low a note is.' },
            { term: 'Dynamics', meaning: 'How loud or soft the music is, such as piano (soft) and forte (loud).' },
            { term: 'Timbre', meaning: 'The sound quality of an instrument or voice.' },
          ],
          flashcards: [
            fc('What is the difference between tempo and dynamics?', 'Tempo is how fast or slow the music is; dynamics is how loud or soft it is.'),
            fc('What does piano mean as a dynamic?', 'Soft.'),
          ],
          pages: [
            pg('ps4-music-perform-1', 'teach', 'Performing, composing and listening', {
              tutorLine: 'I am Melody. Music is made of pitch, rhythm, tempo and dynamics. Let us perform, compose and listen.',
              blocks: [
                p('**Pitch** is how high or low a note is. **Rhythm** is the pattern of long and short sounds, and a steady **pulse** (beat) keeps the music together. **Tempo** means how fast the music is, and **dynamics** means how loud or soft it is (for example piano = soft, forte = loud).'),
                p('**Performing** means playing or singing music for others. Good performance needs a steady pulse, accurate notes and rhythms, and expression: changing dynamics and tempo to shape the mood.'),
                p('**Composing** means creating your own music. Composers choose a structure (such as verse and chorus, or an introduction, middle and ending), combine melody, rhythm and harmony, and often use repetition and contrast to keep the listener interested.'),
                p('Music comes from many traditions. For example, Welsh folk music includes songs and harp traditions, and the Welsh national anthem, “Hen Wlad Fy Nhadau”, is sung at major events. Music from around the world uses different instruments, scales and rhythms. Listening carefully helps you understand and respect these traditions.'),
                key('When you describe music, use musical words: pitch (high or low), rhythm (long or short patterns), tempo (fast or slow), dynamics (loud or soft) and timbre (the sound quality of a voice or instrument).', 'Remember'),
              ],
            }),
            pg('ps4-music-perform-2', 'example', 'Shaping a performance', {
              blocks: [
                eg('A composer writes a slow, soft opening, then a lively, loud section, then returns to the opening melody. What structure did they use?', ['The opening melody is heard first, then contrasts with a lively, loud section.', 'The opening returns at the end.', 'This is a simple “A – B – A” structure with contrast and repetition.'], 'Ternary (A–B–A) structure with contrast and repetition.'),
                eg('How can a performer make a quiet passage feel calm?', ['Keep the dynamics soft (piano).', 'Use a steady, unhurried tempo.', 'Aim for smooth, even notes and gentle phrasing.'], 'Soft dynamics, a steady slow tempo and smooth phrasing create a calm mood.'),
                tip('Count the pulse in your head while you play or sing. It helps you stay together with other performers.', 'Quick tip'),
              ],
            }),
            pg('ps4-music-perform-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ps4-music-perform-p1', 'What does dynamics mean in music?', ['How fast the music is', 'How loud or soft the music is', 'How high the notes are', 'How long the piece is'], 1, 'Dynamics means how loud or soft the music is, such as piano (soft) and forte (loud).'),
                tf('xq-ps4-music-perform-p2', 'Tempo describes how fast or slow the music is.', true, 'Tempo is the speed of the music. How loud or soft it is is dynamics.'),
                fill('xq-ps4-music-perform-p3', 'A steady beat that runs through the music is called the [[1]].', [['pulse', 'beat']], 'The pulse is the steady beat that keeps the music together.'),
              ],
            }),
            pg('ps4-music-perform-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ps4-music-perform-q1', 'Which idea uses repetition and contrast in a structure?', ['Choosing an instrument', 'Returning to the opening melody after a contrasting section', 'Tuning your instrument', 'Reading the notes silently'], 1, 'Returning to the opening after a different section repeats the first idea and contrasts it with the middle.'),
                match('xq-ps4-music-perform-q2', 'Match each term to its meaning.', ['Pitch', 'Tempo', 'Timbre'], ['The sound quality of an instrument or voice', 'How high or low a note is', 'How fast or slow the music is'], [1, 2, 0], 'Pitch is how high or low a note is, tempo is how fast or slow the music is, and timbre is the sound quality.'),
                fill('xq-ps4-music-perform-q3', 'Music is played softly when the dynamic marking is [[1]].', [['piano', 'p']], 'Piano is the musical term for soft.'),
              ],
              blocks: [key('Pitch, rhythm, tempo and dynamics shape music. Performers keep a steady pulse and play expressively; composers use structure, repetition and contrast.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing and composing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ps4-music-perform-c1', 'What is a good first step when composing a melody?', ['Choose a starting point, such as a rhythm or a short motif, then develop it', 'Play every note at the same speed', 'Copy a whole song exactly', 'Never repeat any idea'], 0, 'Composers often start with a small idea, like a rhythm or a short phrase, and then develop it.'),
          tf('xq-ps4-music-perform-c2', 'Changing tempo from slow to fast can change the mood of a piece.', true, 'A faster tempo usually makes music feel more energetic, while a slower tempo can feel calmer.'),
          multi('xq-ps4-music-perform-c3', 'Which two are important for a good ensemble performance?', ['Listening to each other and keeping a shared pulse', 'Playing as loudly as possible at all times', 'Balancing the sound of the parts', 'Ignoring the other performers'], [0, 2], 'Ensembles need a shared pulse, careful listening and a balanced sound.'),
          fill('xq-ps4-music-perform-c4', 'The sound quality of an instrument or voice is called its [[1]].', [['timbre', 'tone colour', 'tone color']], 'Timbre describes the sound quality that makes a voice or instrument sound different from others.'),
        ],
      },
      booster: [
        mcq('xq-ps4-music-perform-b1', 'Which term means how loud or soft the music is played?', ['Tempo', 'Pitch', 'Dynamics', 'Rhythm'], 2, 'Dynamics describes loudness, from piano (soft) to forte (loud).'),
        fill('xq-ps4-music-perform-b2', 'The Welsh national anthem, “Hen Wlad Fy Nhadau”, is sung at many major events in [[1]].', [['wales']], '“Hen Wlad Fy Nhadau” is the national anthem of Wales.'),
      ],
    },
  },
];
