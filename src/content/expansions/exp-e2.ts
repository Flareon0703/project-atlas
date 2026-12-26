import { eg, fc, fill, key, match, mcq, order, p, pg, REVIEW_DATE, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** England KS1: computing, design and technology, music, physical education and religious education. */
export const expE2: TopicExpansion[] = [
  {
    courseId: 'eng-ks1-computing',
    topic: {
      id: 'ks1-algorithms',
      title: 'Algorithms',
      strand: 'Computational thinking',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn what an algorithm is: a clear list of steps that helps you finish a task, and practise following and putting steps in order.',
      objectives: [
        'Understand what an algorithm is and follow simple instructions.',
        'Create and follow a simple sequence of steps.',
      ],
      lessons: [
        {
          id: 'xl-ks1-algorithms',
          title: 'What is an algorithm?',
          subtitle: 'Clear steps to get a job done',
          objective: 'Say what an algorithm is, follow simple steps and put steps in the right order.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A clear list of steps to finish a task.' },
            { term: 'Step', meaning: 'One small part of an algorithm.' },
            { term: 'Order', meaning: 'The right way round: first, then, next, last.' },
          ],
          flashcards: [
            fc('What is an algorithm?', 'A clear list of steps to finish a job.'),
            fc('How do you follow an algorithm?', 'Do each step in the right order, starting at the first step.'),
          ],
          pages: [
            pg('ks1-algorithms-1', 'teach', 'Steps to get a job done', {
              tutorLine: 'Hi! I am Byte. Let us learn how clear steps help us finish a job.',
              blocks: [
                p('An **algorithm** is a clear list of steps. Each step tells you what to do. When you follow the steps in order, you finish the job.'),
                p('Think about brushing your teeth. First, put toothpaste on your brush. Next, brush your teeth. Then, rinse your brush. Last, put it away.'),
                ul(['Getting dressed is a set of steps.', 'Making a jam sandwich is a set of steps.', 'A tidy-up routine is a set of steps.']),
                key('An algorithm must be clear. Each step must be in the right order.', 'Remember'),
                tip('If a step is missing, the job may not work. Read your steps again to check.', 'Tip'),
              ],
            }),
            pg('ks1-algorithms-2', 'example', 'Follow the steps', {
              blocks: [
                eg('Make a jam sandwich', ['Take two slices of bread.', 'Spread butter on one slice.', 'Spread jam on the bread.', 'Put the other slice on top.'], 'Now you have a jam sandwich.'),
                eg('Which step is missing? "Pick up your coat. Put your arms in. ..."', ['Think about what you do after your arms are in.', 'You do up the zip or the buttons.', 'Without that step, the coat stays open.'], 'Do up the zip or the buttons.'),
                tip('Ask "What comes next?" to check your steps.', 'Quick tip'),
              ],
            }),
            pg('ks1-algorithms-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-algorithms-p1', 'What is an algorithm?', ['A kind of computer game', 'A clear list of steps to finish a task', 'A television programme', 'A sort of toy'], 1, 'An algorithm is a clear list of steps. You follow the steps in order to finish a task.', 'Think about a recipe or a set of instructions.'),
                tf('xq-ks1-algorithms-p2', 'The order of the steps does not matter.', false, 'The order matters very much. If you put on your shoes before your socks, it does not work well!'),
                fill('xq-ks1-algorithms-p3', 'A clear list of steps to finish a task is called an [[1]].', [['algorithm']], 'An algorithm is a clear list of steps to finish a task.'),
              ],
            }),
            pg('ks1-algorithms-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-algorithms-q1', 'You are making a card. Which step comes first?', ['Write your message inside', 'Put the card in an envelope', 'Get paper and pencils', 'Give the card to your friend'], 2, 'First you need your materials: get paper and pencils. Then you can make the card.'),
                order('xq-ks1-algorithms-q2', 'Put these steps in the right order to brush your teeth.', ['Brush your teeth', 'Rinse your brush', 'Put toothpaste on your brush'], [2, 0, 1], 'First put toothpaste on the brush, then brush your teeth, then rinse the brush.'),
                tf('xq-ks1-algorithms-q3', 'An algorithm must be clear so that someone else can follow it.', true, 'An algorithm must be clear. Then anyone can follow the steps and finish the task.'),
              ],
              blocks: [key('An algorithm is a clear list of steps in the right order. Follow each step to finish a job.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Algorithms',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-algorithms-c1', 'Which one is a list of steps?', ['A picture of a cake', 'A recipe for a cake', 'A cake tin', 'A slice of cake'], 1, 'A recipe is a list of steps to make a cake. That makes it like an algorithm.'),
          order('xq-ks1-algorithms-c2', 'Put the steps for getting ready for bed in the right order.', ['Get into bed', 'Brush your teeth', 'Put on pyjamas'], [1, 2, 0], 'First brush your teeth, then put on your pyjamas, then get into bed.'),
          fill('xq-ks1-algorithms-c3', 'An algorithm is a list of [[1]] to finish a task.', [['steps']], 'An algorithm is a list of steps to finish a task.'),
          tf('xq-ks1-algorithms-c4', 'If you follow steps in the wrong order, the job can go wrong.', true, 'The order matters. Steps in the wrong order can stop the job from working.'),
        ],
      },
      booster: [
        mcq('xq-ks1-algorithms-b1', 'What should you do first when you follow an algorithm?', ['Do the last step', 'Do the first step', 'Skip a step', 'Do the steps backwards'], 1, 'Start with the first step, then carry on in order.'),
        fill('xq-ks1-algorithms-b2', 'Each part of an algorithm is called a [[1]].', [['step']], 'Each part of an algorithm is called a step.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-computing',
    topic: {
      id: 'ks1-programs',
      title: 'Creating and debugging simple programs',
      strand: 'Programming',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Make a simple program with clear instructions, give it to a floor robot or on-screen character, and fix mistakes by finding and changing the wrong step.',
      objectives: ['Create and debug a simple program using blocks or a floor robot.'],
      lessons: [
        {
          id: 'xl-ks1-programs',
          title: 'Simple programs and fixing mistakes',
          subtitle: 'Instructions for a robot or a screen',
          objective: 'Make a short program, run it, spot mistakes and fix them.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Program', meaning: 'A set of instructions for a computer or robot.' },
            { term: 'Command', meaning: 'One instruction, like "forward" or "turn right".' },
            { term: 'Debug', meaning: 'Find and fix a mistake in a program.' },
          ],
          flashcards: [
            fc('What is a program?', 'A set of instructions for a computer or robot.'),
            fc('What does debug mean?', 'Find and fix a mistake in a program.'),
          ],
          pages: [
            pg('ks1-programs-1', 'teach', 'Giving clear commands', {
              tutorLine: 'Hello! I am Byte. Let us give clear commands and fix any mistakes we find.',
              blocks: [
                p('A **program** is a set of instructions. A floor robot or a character on a screen follows each instruction in order.'),
                p('Instructions must be exact. "Forward 2" means a different thing from "Forward 1". Turn left is not the same as turn right.'),
                ul(['Forward one step', 'Backward one step', 'Turn left', 'Turn right']),
                key('A mistake in a program is called a bug. To fix a bug, find the step that is wrong and change it.', 'Remember'),
                tip('Before you run your program, read each step and picture what the robot will do.', 'Tip'),
              ],
            }),
            pg('ks1-programs-2', 'example', 'Run, check and fix', {
              blocks: [
                eg('Get the robot to the mat', ['The mat is one square in front of the robot.', 'Write: "Forward 1".', 'Run the program.', 'The robot stops on the mat.'], 'Program: Forward 1'),
                eg('Fix the bug: the robot should turn right but it turned left.', ['Read the program and find the turn step.', 'The step says "Turn left".', 'Change it to "Turn right" and run again.'], 'Change "Turn left" to "Turn right".'),
                tip('Good programmers test their programs and fix bugs.', 'Quick tip'),
              ],
            }),
            pg('ks1-programs-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-programs-p1', 'What is a program?', ['A set of instructions for a computer or robot', 'A type of biscuit', 'A storybook', 'A kind of pencil'], 0, 'A program is a set of instructions that a computer or robot follows.'),
                tf('xq-ks1-programs-p2', 'A bug is a mistake in a program.', true, 'A bug is a mistake in a program. Debugging means finding and fixing it.'),
                fill('xq-ks1-programs-p3', 'To find and fix a mistake in a program is to [[1]] it.', [['debug']], 'To debug a program is to find and fix a mistake in it.'),
              ],
            }),
            pg('ks1-programs-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-programs-q1', 'The robot is on the mat. You want it one step forward. Which command?', ['Backward 1', 'Forward 1', 'Turn left', 'Turn right'], 1, 'Forward 1 moves the robot one step forward.'),
                order('xq-ks1-programs-q2', 'Put the steps in order to make the robot move forward two steps.', ['Run the program', 'Put the robot on the start square', 'Write "Forward 1" and "Forward 1"'], [1, 2, 0], 'First put the robot on the start square, then write the commands, then run the program.'),
                mcq('xq-ks1-programs-q3', 'Sam runs a program and the robot goes the wrong way. What should Sam do?', ['Throw the robot away', 'Change a step and run it again', 'Do nothing', 'Push the robot by hand'], 1, 'When a program goes wrong, find the step that is wrong, change it and run the program again.'),
              ],
              blocks: [key('A program is a list of exact instructions. If something goes wrong, find the bug and fix it.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating and debugging simple programs',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-programs-c1', 'Which one is a command for a floor robot?', ['Turn right', 'Please', 'Blue', 'Tuesday'], 0, 'Turn right is an instruction that a floor robot can follow.'),
          tf('xq-ks1-programs-c2', 'A program runs its steps in a random order.', false, 'A program runs its steps in order, one after another.'),
          order('xq-ks1-programs-c3', 'The robot needs to go forward, then turn right. Put the steps in order.', ['Run the program', 'Write "Turn right"', 'Write "Forward 1"'], [2, 1, 0], 'First write the forward step, then the turn step, then run the program.'),
          fill('xq-ks1-programs-c4', 'A mistake in a program is called a [[1]].', [['bug']], 'A mistake in a program is called a bug.'),
        ],
      },
      booster: [
        mcq('xq-ks1-programs-b1', 'You fix a bug in your program. What do you do next?', ['Run the program again to check', 'Stop and never use it', 'Delete all the steps', 'Turn off the lights'], 0, 'After you fix a bug, run the program again to check that it works.'),
        tf('xq-ks1-programs-b2', 'Instructions for a robot should be clear and exact.', true, 'Robots follow exactly what you write, so instructions must be clear and exact.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-computing',
    topic: {
      id: 'ks1-online-safety',
      title: 'Using technology safely and respectfully',
      strand: 'Online safety',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how to stay safe and kind when using a tablet, phone or computer, which details to keep private, and who to ask for help.',
      objectives: ['Keep personal information private and identify where to go for help.'],
      lessons: [
        {
          id: 'xl-ks1-online-safety',
          title: 'Staying safe online',
          subtitle: 'Private details, kind words and asking for help',
          objective: 'Know what to keep private online, how to be kind to others and who to tell when something upsets you.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Personal information', meaning: 'Details about you, such as your full name, where you live or your school.' },
            { term: 'Private', meaning: 'Kept just for you and your family.' },
            { term: 'Trusted adult', meaning: 'A grown-up you know and trust, like a parent, carer or teacher.' },
          ],
          flashcards: [
            fc('Should you share your home address online?', 'No. Keep it private.'),
            fc('What should you do if something online upsets you?', 'Tell a trusted adult.'),
          ],
          pages: [
            pg('ks1-online-safety-1', 'teach', 'Private and kind online', {
              tutorLine: 'Hello! I am Byte. Let us learn how to stay safe and kind when we use a screen.',
              blocks: [
                p('Using a tablet, phone or computer can be fun. We use it to learn, play and talk to people we know.'),
                p('Some details about you are **private**. Your full name, your address, your school, your passwords and photos of yourself should not be shared with strangers online.'),
                ul(['Keep your passwords secret, even from friends.', 'Always ask a trusted adult before you sign up for a game or app.', 'Be kind in what you type. Do not send mean words.', 'If something looks strange or unkind, stop and tell a trusted adult.']),
                key('If anything online makes you feel sad, scared or worried, tell a trusted adult straight away.', 'Remember'),
                tip('You can always say "I need to ask my grown-up" and close the screen.', 'Tip'),
              ],
            }),
            pg('ks1-online-safety-2', 'example', 'What would you do?', {
              blocks: [
                eg('A stranger in a game asks where you live.', ['Stop and think. Your address is private.', 'Do not type an answer.', 'Tell a trusted adult what the person asked.'], 'Do not share. Tell a trusted adult.'),
                eg('Someone sends a mean message about your friend.', ['Do not reply with mean words.', 'Do not pass the message on.', 'Show a trusted adult so they can help.'], 'Do not reply. Show a trusted adult.'),
                tip('Kind words online are just as important as kind words in person.', 'Quick tip'),
              ],
            }),
            pg('ks1-online-safety-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-online-safety-p1', 'Which of these should you keep private?', ['Your favourite colour', 'Your home address', 'Your favourite animal', 'Your favourite food'], 1, 'Your home address is personal information. Keep it private.'),
                tf('xq-ks1-online-safety-p2', 'It is fine to share your password with a stranger online.', false, 'Passwords are private. Never share them with a stranger.'),
                fill('xq-ks1-online-safety-p3', 'If something online upsets you, tell a trusted [[1]].', [['adult', 'grown-up', 'grownup']], 'A trusted adult, such as a parent, carer or teacher, can help you.'),
              ],
            }),
            pg('ks1-online-safety-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-online-safety-q1', 'A person you do not know asks to be your friend and wants your photo. What do you do?', ['Send a photo', 'Say no and tell a trusted adult', 'Give them your school name', 'Tell them your password'], 1, 'Do not send photos to strangers. Say no and tell a trusted adult.'),
                match('xq-ks1-online-safety-q2', 'Match each situation to the right choice.', ['A stranger asks where you live', 'Someone sends a mean message', 'You want to play a new game'], ['Tell a trusted adult', 'Do not answer', 'Ask a grown-up first'], [1, 0, 2], 'Keep private details secret, do not reply to mean messages, and ask a grown-up before trying new games or apps.'),
                tf('xq-ks1-online-safety-q3', 'Being kind online means not sending mean words.', true, 'Being kind online means using friendly words and not sending mean messages.'),
              ],
              blocks: [key('Keep your private information safe, use kind words and always tell a trusted adult if something worries you.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Using technology safely and respectfully',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-online-safety-c1', 'Which one is personal information?', ['Your full name', 'The colour of your coat', 'Your favourite game', 'The weather today'], 0, 'Your full name is personal information. Keep it private online.'),
          tf('xq-ks1-online-safety-c2', 'You should tell a trusted adult if a stranger asks for your photo.', true, 'Yes. Tell a trusted adult if a stranger asks for a photo or any private details.'),
          match('xq-ks1-online-safety-c3', 'Match each word to its meaning.', ['Private', 'Trusted adult', 'Password'], ['A secret word that keeps your account safe', 'Kept just for you and your family', 'A grown-up you know and trust'], [1, 2, 0], 'Private means kept just for you. A trusted adult is a grown-up you know and trust. A password is a secret word that keeps your account safe.'),
          fill('xq-ks1-online-safety-c4', 'Be [[1]] online: do not send mean words.', [['kind']], 'Being kind online means using friendly words and not sending mean messages.'),
        ],
      },
      booster: [
        mcq('xq-ks1-online-safety-b1', 'A website asks for your address. What should you do?', ['Type it in', 'Ask a trusted adult first', 'Give a friend’s address', 'Write your school name'], 1, 'Always ask a trusted adult before you share private details online.'),
        tf('xq-ks1-online-safety-b2', 'If something online scares you, you should keep it a secret.', false, 'Do not keep it a secret. Tell a trusted adult straight away.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-dt',
    topic: {
      id: 'ks1-dt-design',
      title: 'Design and make',
      strand: 'Design',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how to plan a simple product with a clear purpose, choose the right materials, and make it safely with tools.',
      objectives: [
        'Design purposeful, functional products based on simple design criteria.',
        'Make a product using tools and materials safely.',
      ],
      lessons: [
        {
          id: 'xl-ks1-dt-design',
          title: 'Plan, make and stay safe',
          subtitle: 'Designing a useful product',
          objective: 'Say what your product is for, choose materials and tools, and make it safely.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Design', meaning: 'A plan that shows what you will make.' },
            { term: 'Purpose', meaning: 'What something is made for.' },
            { term: 'Safe', meaning: 'Without danger of hurting yourself or others.' },
          ],
          flashcards: [
            fc('What is a design?', 'A plan that shows what you will make.'),
            fc('What should you do before you use scissors?', 'Check the safety rules and hold them carefully.'),
          ],
          pages: [
            pg('ks1-dt-design-1', 'teach', 'Start with the purpose', {
              tutorLine: 'I am Sketch. Let us plan something useful before we start to make it.',
              blocks: [
                p('When we design something, we first think about what it is for. This is called its **purpose**.'),
                p('Next we draw a quick plan. The plan shows the parts, the size and the materials we will use.'),
                ul(['A book mark is for keeping your place in a book.', 'A fruit kebab is for a healthy snack.', 'A thank-you card is for making someone smile.']),
                key('Good design rules are simple: it must work, it must be strong, and it must look good.', 'Remember'),
                tip('Scissors and glue are safe when you use them carefully. Always follow your teacher.', 'Safety tip'),
              ],
            }),
            pg('ks1-dt-design-2', 'example', 'Plan and choose', {
              blocks: [
                eg('Design a book mark', ['Purpose: keep your place in a book.', 'It must be strong and easy to see.', 'Plan: a strip of card, a hole, and a ribbon.', 'Make: cut the card carefully and thread the ribbon.'], 'A strong book mark with a ribbon.'),
                eg('Choose the best material for a rain hat', ['Paper gets wet and tears.', 'Plastic keeps water out.', 'So plastic is the best choice for a rain hat.'], 'Plastic'),
                tip('Always ask "What is it for?" before you choose a material.', 'Quick tip'),
              ],
            }),
            pg('ks1-dt-design-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-dt-design-p1', 'What is the purpose of a spoon?', ['To cut paper', 'To eat soup and cereal', 'To brush hair', 'To write a letter'], 1, 'The purpose of a spoon is to help you eat food like soup and cereal.'),
                tf('xq-ks1-dt-design-p2', 'A design plan helps you before you start to make something.', true, 'A plan shows what you will make and which materials you will use.'),
                fill('xq-ks1-dt-design-p3', 'The reason you make something is called its [[1]].', [['purpose']], 'The purpose of a product is what it is made for.'),
              ],
            }),
            pg('ks1-dt-design-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-dt-design-q1', 'You are making a kite. Which material is best for the sail?', ['A heavy brick', 'Thin strong paper or light cloth', 'A glass jar', 'A metal spoon'], 1, 'A kite sail needs to be light and strong so the kite can fly.'),
                order('xq-ks1-dt-design-q2', 'Put the design steps in order.', ['Make the product', 'Draw a plan', 'Think about the purpose'], [2, 1, 0], 'First think about the purpose, then draw a plan, then make the product.'),
                tf('xq-ks1-dt-design-q3', 'You can run with scissors if you are careful.', false, 'Never run with scissors. Walk slowly and keep the points down.'),
              ],
              blocks: [key('A design starts with a purpose and a plan. Choose materials that suit the job and use tools safely.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Design and make',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-dt-design-c1', 'Which one is a design rule for a lunch box?', ['It must be tasty', 'It must keep food safe and closed', 'It must make a loud noise', 'It must be made of ice'], 1, 'A lunch box has to keep food safe and closed. That is what it is for.'),
          tf('xq-ks1-dt-design-c2', 'You should choose any material, even if it does not suit the job.', false, 'Choose a material that suits the purpose, such as plastic for something that must stay dry.'),
          order('xq-ks1-dt-design-c3', 'Put the making steps in order.', ['Cut the card carefully', 'Choose your card and scissors', 'Glue the parts together'], [1, 0, 2], 'First choose your materials and tools, then cut the card carefully, then glue the parts.'),
          fill('xq-ks1-dt-design-c4', 'Use scissors [[1]]: walk, do not run, and keep the points down.', [['safely', 'carefully']], 'Use scissors safely and carefully so nobody gets hurt.'),
        ],
      },
      booster: [
        mcq('xq-ks1-dt-design-b1', 'What is a plan for making something called?', ['A song', 'A design', 'A snack', 'A game'], 1, 'A design is a plan that shows what you will make.'),
        tf('xq-ks1-dt-design-b2', 'It is safe to run with scissors.', false, 'Never run with scissors. Always walk and hold them carefully.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-dt',
    topic: {
      id: 'ks1-dt-evaluate',
      title: 'Evaluate and explore',
      strand: 'Evaluate',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Check products you have made or used against what they are for, say what works well and how to improve them, and explore strong structures, simple moving parts and safe food preparation.',
      objectives: [
        'Evaluate a product against its design criteria.',
        'Explore structures, mechanisms and simple food preparation.',
      ],
      lessons: [
        {
          id: 'xl-ks1-dt-evaluate',
          title: 'Check it, improve it',
          subtitle: 'What works, what is sturdy and how to prepare food safely',
          objective: 'Judge a product against what it is for, spot strong structures and moving parts, and name safe ways to prepare food.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Evaluate', meaning: 'Look at something and say what works well and what could be better.' },
            { term: 'Structure', meaning: 'Something built from parts that holds itself up, like a chair or a bridge.' },
            { term: 'Mechanism', meaning: 'Parts that move, like a wheel or a lever.' },
          ],
          flashcards: [
            fc('What does evaluate mean?', 'Say what works well and what could be better.'),
            fc('Give one way to prepare food safely.', 'Wash your hands and wash the fruit first.'),
          ],
          pages: [
            pg('ks1-dt-evaluate-1', 'teach', 'Look closely and check', {
              tutorLine: 'I am Sketch. Let us look at products closely and find ways to make them better.',
              blocks: [
                p('When we **evaluate** a product, we look at it closely. We say what works well and what could be better.'),
                p('We check it against its purpose. Does it do the job it was made for?'),
                ul(['Is the kite strong enough to fly?', 'Does the hat keep the light out?', 'Is the book mark easy to find?']),
                key('A strong structure will not fall over easily. A mechanism uses moving parts, like wheels on a car.', 'Remember'),
                tip('Before you prepare food, wash your hands. Wash fruit and vegetables in clean water. Ask a grown-up to help with cutting.', 'Food safety'),
              ],
            }),
            pg('ks1-dt-evaluate-2', 'example', 'Check and improve', {
              blocks: [
                eg('Evaluate a paper cup that leaks water', ['Purpose: hold water.', 'What works: it is light and easy to hold.', 'What is wrong: it leaks at the bottom.', 'Improve it: use tape to seal the bottom, or use a stronger cup.'], 'Seal the bottom or use a stronger cup.'),
                eg('Why is a bridge built with triangles?', ['Triangles keep their shape and do not bend easily.', 'Many bridges use triangles to make the structure strong.', 'A strong structure holds more weight.'], 'Triangles make the bridge strong.'),
                tip('Every product can be improved. Ask: "What would make this better?"', 'Quick tip'),
              ],
            }),
            pg('ks1-dt-evaluate-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-dt-evaluate-p1', 'What does evaluate mean?', ['To make a product for the first time', 'To look at a product and say what works well and what could be better', 'To eat a snack', 'To tidy your desk'], 1, 'When you evaluate, you check what works well and what could be better.'),
                tf('xq-ks1-dt-evaluate-p2', 'A strong structure falls over easily.', false, 'A strong structure does not fall over easily. It holds its shape and its weight well.'),
                fill('xq-ks1-dt-evaluate-p3', 'Parts that move, like wheels or levers, are called a [[1]].', [['mechanism']], 'A mechanism uses moving parts, such as wheels, levers or sliders.'),
              ],
            }),
            pg('ks1-dt-evaluate-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-dt-evaluate-q1', 'You made a book mark. It keeps falling out of your book. What could you improve?', ['Make it longer so more of it sticks out', 'Make it smaller', 'Make it wet', 'Do nothing'], 0, 'A longer book mark sticks out of the book. Then it is easy to find and stays in place.'),
                match('xq-ks1-dt-evaluate-q2', 'Match each object to its purpose.', ['Bridge', 'Wheel', 'Sun hat'], ['Keeps the sun off your face', 'Helps heavy loads cross a river', 'Helps a car move along the road'], [1, 2, 0], 'A bridge helps loads cross a river, a wheel helps a car move, and a sun hat keeps the sun off your face.'),
                tf('xq-ks1-dt-evaluate-q3', 'You should wash your hands before you prepare food.', true, 'Washing your hands first helps keep food clean and safe.'),
              ],
              blocks: [key('Evaluate means checking what works well and what could be better. Strong structures hold their shape, and mechanisms have moving parts.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Evaluate and explore',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-dt-evaluate-c1', 'A chair wobbles. Which is the best improvement?', ['Make the legs shorter on one side', 'Add a strong brace to the legs', 'Paint the chair a new colour', 'Put a toy on the chair'], 1, 'A strong brace holds the legs together and stops the chair from wobbling.'),
          tf('xq-ks1-dt-evaluate-c2', 'Wheels and levers are parts of a mechanism.', true, 'Wheels and levers move, so they are parts of a mechanism.'),
          match('xq-ks1-dt-evaluate-c3', 'Match each thing to the right action.', ['Before preparing food', 'Washing fruit', 'Using a sharp knife'], ['Ask a grown-up to help', 'Wash your hands', 'Rinse it in clean water'], [1, 2, 0], 'Wash your hands before preparing food, rinse fruit in clean water, and ask a grown-up to help with sharp knives.'),
          fill('xq-ks1-dt-evaluate-c4', 'A bridge must be [[1]] so it does not fall down.', [['strong', 'sturdy']], 'A strong structure holds its shape and does not fall down.'),
        ],
      },
      booster: [
        mcq('xq-ks1-dt-evaluate-b1', 'Which question helps you evaluate a product?', ['Is it the right colour for me?', 'Does it do the job it is made for?', 'Is it the most expensive?', 'Does it come in a big box?'], 1, 'Evaluating means checking whether the product works for its purpose.'),
        tf('xq-ks1-dt-evaluate-b2', 'A chair with one short leg is strong and safe to sit on.', false, 'A chair with one short leg wobbles. It needs a strong repair, such as a brace or a new leg.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-music',
    topic: {
      id: 'ks1-music-perform',
      title: 'Performing',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use your voice to sing songs and say chants with expression, and play tuned and untuned instruments with a steady pulse.',
      objectives: [
        'Use voices expressively and creatively by singing songs and speaking chants.',
        'Play tuned and untuned instruments musically.',
      ],
      lessons: [
        {
          id: 'xl-ks1-music-perform',
          title: 'Sing, chant and play',
          subtitle: 'Using voices and instruments with expression',
          objective: 'Sing and chant with feeling, keep a steady pulse and play tuned and untuned instruments.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pulse', meaning: 'The steady beat in music, like a heartbeat.' },
            { term: 'Tuned instrument', meaning: 'An instrument that can play different notes, like a xylophone.' },
            { term: 'Untuned instrument', meaning: 'An instrument that makes a sound but not different notes, like a drum.' },
          ],
          flashcards: [
            fc('What is the pulse?', 'The steady beat in music.'),
            fc('Is a drum tuned or untuned?', 'A drum is untuned: it does not play different notes.'),
          ],
          pages: [
            pg('ks1-music-perform-1', 'teach', 'Your voice and steady beat', {
              tutorLine: 'I am Melody. Let us sing, chant and play with a steady beat.',
              blocks: [
                p('Our **voice** is an instrument. We can sing high and low, fast and slow, loud and soft.'),
                p('When we sing a song or say a chant, we keep the **pulse**: the steady beat underneath the music.'),
                ul(['A drum and claves are **untuned instruments**. They make a sound but not different notes.', 'A xylophone and a recorder are **tuned instruments**. They can play different notes.']),
                key('Sing with expression: use your face and your voice to show the feeling of the song.', 'Remember'),
                tip('Clap the pulse with your friends. Try to clap at the same speed together.', 'Tip'),
              ],
            }),
            pg('ks1-music-perform-2', 'example', 'Try it together', {
              blocks: [
                eg('Keep a steady pulse on a drum', ['Say: "1, 2, 3, 4."', 'Tap your drum once on each number.', 'Keep the taps even, like a clock.'], 'Tap, tap, tap, tap: one tap on each beat.'),
                eg('Sing a happy song', ['Stand up tall to help your breath.', 'Open your mouth so the sound rings out.', 'Smile to show the happy mood.'], 'Your voice sounds bright and clear.'),
                tip('Playing louder does not make a better sound. Listen to the others and match your sound.', 'Quick tip'),
              ],
            }),
            pg('ks1-music-perform-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-music-perform-p1', 'Which instrument is tuned?', ['A drum', 'A xylophone', 'Claves', 'A shaker'], 1, 'A xylophone plays different notes, so it is a tuned instrument.'),
                tf('xq-ks1-music-perform-p2', 'A chant is spoken or sung to a steady pulse.', true, 'A chant has words that are spoken or sung in rhythm to a pulse.'),
                fill('xq-ks1-music-perform-p3', 'The steady beat in music is called the [[1]].', [['pulse', 'beat']], 'The pulse is the steady beat in music.'),
              ],
            }),
            pg('ks1-music-perform-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-music-perform-q1', 'Which of these is an untuned instrument?', ['Recorder', 'Violin', 'Drum', 'Piano'], 2, 'A drum makes a sound but cannot play different notes, so it is untuned.'),
                match('xq-ks1-music-perform-q2', 'Match each word to its meaning.', ['Pulse', 'Tuned instrument', 'Chant'], ['Words spoken or sung in rhythm', 'The steady beat', 'Can play different notes'], [1, 2, 0], 'The pulse is the steady beat. A tuned instrument can play different notes. A chant is spoken or sung in rhythm.'),
                tf('xq-ks1-music-perform-q3', 'Singing loudly with a shouting voice makes the sound better.', false, 'A clear, gentle voice is better than shouting. Shouting does not show the feeling of the song.'),
              ],
              blocks: [key('Keep a steady pulse, sing and chant with expression, and know tuned instruments from untuned ones.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-music-perform-c1', 'Which instrument can play different notes?', ['A shaker', 'A recorder', 'A drum', 'Claves'], 1, 'A recorder plays different notes, so it is a tuned instrument.'),
          tf('xq-ks1-music-perform-c2', 'The pulse is the steady beat in music.', true, 'Yes. The pulse is the steady beat you can clap or tap along to.'),
          fill('xq-ks1-music-perform-c3', 'A drum is an [[1]] instrument because it does not play different notes.', [['untuned']], 'A drum makes a sound but not different notes, so it is an untuned instrument.'),
          match('xq-ks1-music-perform-c4', 'Match each word to its meaning.', ['Pulse', 'Tuned', 'Expression'], ['Can play different notes', 'The steady beat', 'Using your voice and face to show the feeling'], [1, 0, 2], 'The pulse is the steady beat. Tuned instruments play different notes. Expression shows the feeling.'),
        ],
      },
      booster: [
        mcq('xq-ks1-music-perform-b1', 'What should you do to keep a steady pulse with a drum?', ['Tap faster and faster', 'Tap once on each beat, at the same speed', 'Tap very slowly once only', 'Wait and tap at the end'], 1, 'A steady pulse keeps the same speed, with one tap on each beat.'),
        tf('xq-ks1-music-perform-b2', 'A xylophone is an untuned instrument.', false, 'A xylophone plays different notes, so it is a tuned instrument.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-music',
    topic: {
      id: 'ks1-music-listen',
      title: 'Listening and exploring',
      strand: 'Listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Listen carefully to different kinds of music, describe loud and quiet, fast and slow, high and low sounds, and make your own simple sound patterns.',
      objectives: [
        'Listen to and understand a range of live and recorded music.',
        'Experiment with sounds and create simple musical patterns.',
      ],
      lessons: [
        {
          id: 'xl-ks1-music-listen',
          title: 'Listen and make sound patterns',
          subtitle: 'What can you hear?',
          objective: 'Describe sounds by loudness, speed and pitch, and make a simple pattern with sounds.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Pitch', meaning: 'How high or low a sound is.' },
            { term: 'Pattern', meaning: 'Sounds that repeat in the same order.' },
            { term: 'Live music', meaning: 'Music played in front of you by real people.' },
          ],
          flashcards: [
            fc('What is pitch?', 'How high or low a sound is.'),
            fc('What is live music?', 'Music played in front of you by real people.'),
          ],
          pages: [
            pg('ks1-music-listen-1', 'teach', 'Listen carefully', {
              tutorLine: 'I am Melody. Close your eyes, open your ears and let us listen closely.',
              blocks: [
                p('Listening is a big part of music. When we listen carefully, we notice many things.'),
                ul(['Loud or quiet', 'Fast or slow', 'High or low']),
                p('The word for how high or low a sound is **pitch**. A bird’s song is often high. A big drum sounds low.'),
                key('A musical pattern is a set of sounds that repeats in the same order.', 'Remember'),
                tip('Close your eyes and listen. Can you hear high sounds and low sounds around you?', 'Tip'),
              ],
            }),
            pg('ks1-music-listen-2', 'example', 'Describe and repeat', {
              blocks: [
                eg('Describe a lullaby', ['It is slow and quiet.', 'A grown-up sings it to help a baby sleep.', 'The tune is gentle and calm.'], 'Slow, quiet and gentle.'),
                eg('Make a sound pattern', ['Pick three sounds: clap, stamp, clap.', 'Try the order: clap, stamp, clap, stamp.', 'The pattern repeats again and again.'], 'Clap, stamp, clap, stamp.'),
                tip('Live music is played in front of you. Recorded music comes from a speaker or a screen.', 'Quick tip'),
              ],
            }),
            pg('ks1-music-listen-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-music-listen-p1', 'What is pitch?', ['How fast the music goes', 'How high or low a sound is', 'How loud the music is', 'How long a song is'], 1, 'Pitch means how high or how low a sound is.'),
                tf('xq-ks1-music-listen-p2', 'A pattern repeats the same sounds in the same order.', true, 'A musical pattern repeats the same sounds in the same order.'),
                fill('xq-ks1-music-listen-p3', 'Music played in front of you by real people is [[1]] music.', [['live']], 'Live music is played in front of an audience by real people.'),
              ],
            }),
            pg('ks1-music-listen-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-music-listen-q1', 'Which sound is high?', ['A big bass drum', 'A tiny bird singing', 'A low rumble of thunder', 'A big truck engine'], 1, 'A tiny bird makes a high sound. Big drums and engines make low sounds.'),
                fill('xq-ks1-music-listen-q2', 'A tune that goes very fast is described as [[1]].', [['fast', 'quick']], 'Fast music has many beats in a short time.'),
                tf('xq-ks1-music-listen-q3', 'Recorded music is played by people in front of you.', false, 'Recorded music comes from a speaker or screen. Live music is played in front of you.'),
              ],
              blocks: [key('Listen for loud and quiet, fast and slow, high and low. Then make your own sound patterns.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Listening and exploring',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-music-listen-c1', 'Which word describes how loud or quiet the music is?', ['Pitch', 'Volume', 'Pattern', 'Pulse'], 1, 'Volume tells you if music is loud or quiet.'),
          tf('xq-ks1-music-listen-c2', 'A big drum usually makes a low sound.', true, 'Big drums make low sounds, while small bells make high sounds.'),
          fill('xq-ks1-music-listen-c3', 'A sound pattern repeats the same [[1]] in the same order.', [['sounds', 'notes']], 'A pattern repeats the same sounds in the same order.'),
          match('xq-ks1-music-listen-c4', 'Match each word to what it describes.', ['High', 'Slow', 'Live'], ['A song with very few beats in a minute', 'Played in front of you', 'Like a small bird’s song'], [2, 0, 1], 'High is like a small bird’s song. Slow has few beats in a minute. Live music is played in front of you.'),
        ],
      },
      booster: [
        mcq('xq-ks1-music-listen-b1', 'A lullaby is usually…', ['Very loud and fast', 'Slow and quiet', 'Only drums', 'Shouted'], 1, 'A lullaby is slow and quiet to help a baby rest.'),
        tf('xq-ks1-music-listen-b2', 'Pitch tells you how loud a sound is.', false, 'Pitch tells you how high or low a sound is. Volume tells you how loud it is.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-pe',
    topic: {
      id: 'ks1-pe-movement',
      title: 'Fundamental movement skills',
      strand: 'Movement',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Practise running, jumping, throwing and catching, and build balance, agility and coordination through simple, safe activities.',
      objectives: [
        'Master basic movements including running, jumping, throwing and catching.',
        'Develop balance, agility and coordination.',
      ],
      lessons: [
        {
          id: 'xl-ks1-pe-movement',
          title: 'Move, balance and throw',
          subtitle: 'Running, jumping, throwing and catching',
          objective: 'Move with control: run, jump, throw and catch, and hold your balance.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Balance', meaning: 'Keeping your body steady without falling over.' },
            { term: 'Agility', meaning: 'Being able to change direction quickly and easily.' },
            { term: 'Coordination', meaning: 'Using your body parts together smoothly, like eyes and hands.' },
          ],
          flashcards: [
            fc('What is balance?', 'Keeping your body steady without falling over.'),
            fc('What is coordination?', 'Using your body parts together smoothly.'),
          ],
          pages: [
            pg('ks1-pe-movement-1', 'teach', 'Move with control', {
              tutorLine: 'I am Dash. Let us practise moving with control and having fun.',
              blocks: [
                p('We move in many ways: we run, jump, throw and catch. These are **basic movement skills** — the moves we use in all sports and games.'),
                p('Good movement needs **balance** (staying steady), **agility** (changing direction quickly) and **coordination** (using hands, eyes and feet together).'),
                ul(['Running: look ahead, swing your arms and land on the front of your foot.', 'Jumping: bend your knees, swing your arms and land softly with bent knees.', 'Throwing: stand side-on, point your other arm and step forward.', 'Catching: keep your eyes on the ball and make a "W" shape with your hands.']),
                key('Always warm up before you move and find a safe space with nothing in the way.', 'Safety'),
                tip('Land softly by bending your knees. That protects your joints.', 'Tip'),
              ],
            }),
            pg('ks1-pe-movement-2', 'example', 'Try the moves', {
              blocks: [
                eg('Throw a bean bag to a partner', ['Stand side-on to your partner.', 'Hold the bean bag near your ear.', 'Point your other hand at your partner.', 'Step forward and throw underarm.'], 'The bean bag lands near your partner.'),
                eg('Hold a balance', ['Stand tall on two feet.', 'Lift one foot off the floor.', 'Stretch your arms out like wings.', 'Look at one spot on the wall.'], 'Hold steady for five seconds.'),
                tip('Practise a little every day. Skills get better with practice.', 'Quick tip'),
              ],
            }),
            pg('ks1-pe-movement-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-pe-movement-p1', 'Which skill means keeping your body steady without falling over?', ['Speed', 'Balance', 'Strength', 'Stretching'], 1, 'Balance means keeping your body steady without falling over.'),
                tf('xq-ks1-pe-movement-p2', 'You should bend your knees when you land from a jump.', true, 'Bending your knees helps you land softly and safely.'),
                fill('xq-ks1-pe-movement-p3', 'When you catch a ball, keep your [[1]] on the ball.', [['eyes']], 'Keep your eyes on the ball so your hands can move to catch it.'),
              ],
            }),
            pg('ks1-pe-movement-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-pe-movement-q1', 'What shape do your hands make when you catch a large ball?', ['A fist', 'A "W" shape', 'A straight line', 'One finger up'], 1, 'Make a "W" shape with your hands so the ball fits safely.'),
                order('xq-ks1-pe-movement-q2', 'Put the throwing steps in order.', ['Step forward and throw', 'Stand side-on', 'Point your other arm at the target'], [1, 2, 0], 'Stand side-on, point your other arm at the target, then step forward and throw.'),
                tf('xq-ks1-pe-movement-q3', 'You should warm up before running or jumping.', true, 'A warm-up gets your body ready and helps stop injuries.'),
              ],
              blocks: [key('Run, jump, throw and catch with control. Bend your knees when you land and keep your eyes on the ball.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Fundamental movement skills',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-pe-movement-c1', 'What does agility mean?', ['Being able to change direction quickly', 'Being very tall', 'Lifting a heavy weight', 'Standing still for a long time'], 0, 'Agility means changing direction quickly and easily.'),
          tf('xq-ks1-pe-movement-c2', 'You should look at the ball when you catch it.', true, 'Yes. Keeping your eyes on the ball helps you catch it safely.'),
          order('xq-ks1-pe-movement-c3', 'Put the balance steps in order.', ['Lift one foot', 'Stand tall on two feet', 'Stretch your arms out'], [1, 0, 2], 'Stand tall on two feet, lift one foot, then stretch your arms out to keep steady.'),
          fill('xq-ks1-pe-movement-c4', 'Using your hands and eyes together smoothly is called [[1]].', [['coordination']], 'Coordination means using your body parts together smoothly.'),
        ],
      },
      booster: [
        mcq('xq-ks1-pe-movement-b1', 'Which move helps you land softly from a jump?', ['Keep your legs straight', 'Bend your knees', 'Close your eyes', 'Land on one toe'], 1, 'Bending your knees helps you land softly and safely.'),
        tf('xq-ks1-pe-movement-b2', 'Find a safe space with nothing in the way before you run.', true, 'Yes. A clear, safe space stops you from bumping into things.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-pe',
    topic: {
      id: 'ks1-pe-sport',
      title: 'Games, dance and gymnastics',
      strand: 'Physical activity',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Join in simple team games, create short dance moves and learn safe, balanced gymnastic shapes and sequences.',
      objectives: ['Participate in team games and perform simple dance and gymnastic sequences.'],
      lessons: [
        {
          id: 'xl-ks1-pe-sport',
          title: 'Play, dance and move to music',
          subtitle: 'Team games, dance and gymnastics',
          objective: 'Take part in a simple team game, and make short dance and gymnastic sequences.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Team game', meaning: 'A game where players work together to score points.' },
            { term: 'Sequence', meaning: 'A set of moves done one after another in order.' },
            { term: 'Gymnastics', meaning: 'Moving your body to make shapes, balances and rolls safely.' },
          ],
          flashcards: [
            fc('What is a sequence?', 'A set of moves done one after another in order.'),
            fc('What matters most in a team game?', 'Working together and playing fairly.'),
          ],
          pages: [
            pg('ks1-pe-sport-1', 'teach', 'Team games, dance and gymnastics', {
              tutorLine: 'I am Dash. Let us play fairly, move to music and make shapes on the mats.',
              blocks: [
                p('In a **team game**, players work together. You pass, you move into space and you cheer for your team. Fair play matters most: follow the rules and shake hands at the end.'),
                p('In dance and gymnastics, we put moves together to make a **sequence**. A sequence has a clear start and a clear finish.'),
                ul(['Dance: move to the pulse of the music and show the mood of the song.', 'Gymnastics: make shapes like a pike (straight), a tuck (curled) and a star (arms and legs wide).', 'Balances: hold a shape still for three seconds.']),
                key('Always use mats for gymnastics and have a grown-up check the space around you.', 'Safety'),
                tip('In a team game, pass to a player who is not marked. That keeps the ball moving.', 'Tip'),
              ],
            }),
            pg('ks1-pe-sport-2', 'example', 'Make a sequence and pass', {
              blocks: [
                eg('Make a short dance sequence', ['Start on the spot with your hands on your hips.', 'Step right, step left, clap twice.', 'Turn around, then finish with a big smile.'], 'A clear start, moves in the middle and a clear finish.'),
                eg('Pass in a team game', ['Look at your partner.', 'Point your hands towards them.', 'Push the ball along the floor so it reaches their feet.'], 'The ball reaches your partner safely.'),
                tip('A good sequence has a clear start, middle and finish.', 'Quick tip'),
              ],
            }),
            pg('ks1-pe-sport-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-pe-sport-p1', 'What is a sequence?', ['One move only', 'A set of moves done one after another', 'A kind of ball', 'A type of mat'], 1, 'A sequence is a set of moves done one after another in order.'),
                tf('xq-ks1-pe-sport-p2', 'In a team game, you should work with your team and follow the rules.', true, 'Team games are about working together and playing fairly.'),
                fill('xq-ks1-pe-sport-p3', 'In gymnastics, we use soft [[1]] to land safely.', [['mats']], 'Soft mats help you land safely when you jump and balance.'),
              ],
            }),
            pg('ks1-pe-sport-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-pe-sport-q1', 'Which is one of the rules of fair play in a team game?', ['Cheat to win', 'Shake hands at the end', 'Shout at your team', 'Ignore the rules'], 1, 'Shaking hands at the end shows respect for the other team.'),
                match('xq-ks1-pe-sport-q2', 'Match each activity to what you do.', ['Team game', 'Dance', 'Gymnastics'], ['Move to the pulse of the music', 'Pass and work together', 'Make shapes and balances on mats'], [1, 0, 2], 'Team games use passing and teamwork, dance follows the music, and gymnastics uses shapes and balances.'),
                tf('xq-ks1-pe-sport-q3', 'A gymnastic sequence should have a clear start and finish.', true, 'A clear start and finish makes a sequence easy to watch and enjoy.'),
              ],
              blocks: [key('Team games need fair play and passing. Dance follows the music, and gymnastics uses shapes, balances and mats.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Games, dance and gymnastics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-pe-sport-c1', 'In a team game, what should you do when a team-mate has the ball?', ['Stand still and watch', 'Move into a space to receive a pass', 'Run into them', 'Leave the game'], 1, 'Move into space so your team-mate can pass to you.'),
          tf('xq-ks1-pe-sport-c2', 'You should always use mats for gymnastics.', true, 'Mats make gymnastics safer because they soften your landings.'),
          match('xq-ks1-pe-sport-c3', 'Match each word to its meaning.', ['Sequence', 'Fair play', 'Balance'], ['Following the rules and respecting others', 'Holding your body steady', 'Moves done one after another'], [2, 0, 1], 'A sequence is a set of moves in order. Fair play means following the rules and respecting others. A balance holds the body steady.'),
          fill('xq-ks1-pe-sport-c4', 'In dance, we move in time to the [[1]] of the music.', [['pulse', 'beat']], 'The pulse is the steady beat of the music.'),
        ],
      },
      booster: [
        mcq('xq-ks1-pe-sport-b1', 'What do you do after a team game?', ['Walk away', 'Shake hands and thank the other team', 'Argue with the referee', 'Hide the ball'], 1, 'Shaking hands and thanking the other team is good sportsmanship.'),
        tf('xq-ks1-pe-sport-b2', 'Dance and gymnastics use sequences of moves.', true, 'Yes. Both put moves together in order to make a sequence.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-re',
    topic: {
      id: 'ks1-re-belonging',
      title: 'Belonging and communities',
      strand: 'Beliefs and practices',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore how people belong to families, classes, clubs and faith groups, and how groups share traditions and care for each other.',
      objectives: ['Explore how people belong to families, communities and faith groups.'],
      lessons: [
        {
          id: 'xl-ks1-re-belonging',
          title: 'Where do I belong?',
          subtitle: 'Families, groups and communities',
          objective: 'Describe groups you belong to and explain how people show they belong to a family, community or faith group.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Belong', meaning: 'To be part of a group.' },
            { term: 'Community', meaning: 'A group of people who live or work together or share something.' },
            { term: 'Faith group', meaning: 'People who share the same religion and meet to worship and celebrate.' },
          ],
          flashcards: [
            fc('Name a group you belong to.', 'Any group you are part of, such as your family, class or a club.'),
            fc('What is a community?', 'A group of people who live or work together or share something.'),
          ],
          pages: [
            pg('ks1-re-belonging-1', 'teach', 'Groups we belong to', {
              tutorLine: 'I am Sage. Let us think about the groups we belong to and how they care for us.',
              blocks: [
                p('Everyone belongs to groups. You belong to a family, a class and maybe a club like a football team or a choir.'),
                p('A **community** is a group of people who live or work together or share something. A **faith group** is a group of people who share the same religion.'),
                p('People show they belong in different ways. They might wear a badge, share a meal, celebrate a festival, or help each other.'),
                ul(['Families care for each other.', 'Clubs have rules and team colours.', 'Faith groups meet to pray, celebrate and help others.']),
                key('Different groups have different traditions, but they all help people feel they belong.', 'Remember'),
              ],
            }),
            pg('ks1-re-belonging-2', 'example', 'How do people show they belong?', {
              blocks: [
                eg('How does a class show it belongs together?', ['The class shares a teacher and a room.', 'The class has its own rules and routines.', 'The class works and plays together.'], 'By sharing rules, work and play.'),
                eg('How does a faith group show it belongs?', ['Members meet to worship together.', 'They celebrate festivals together.', 'They help people who need support.'], 'By worshipping, celebrating and helping each other.'),
                tip('Ask a grown-up which groups they belong to. You may find you share one!', 'Try it'),
              ],
            }),
            pg('ks1-re-belonging-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-re-belonging-p1', 'What is a community?', ['A group of people who live or work together or share something', 'A kind of hat', 'A place with no people', 'A type of weather'], 0, 'A community is a group of people who live or work together or share something.'),
                tf('xq-ks1-re-belonging-p2', 'Everyone belongs to at least one group.', true, 'Everyone belongs to a family or another group, so everyone belongs somewhere.'),
                fill('xq-ks1-re-belonging-p3', 'A group of people who share the same religion is called a [[1]] group.', [['faith']], 'A faith group is a group of people who share the same religion.'),
              ],
            }),
            pg('ks1-re-belonging-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-re-belonging-q1', 'Which of these shows that someone belongs to a team?', ['Wearing the team colours', 'Never talking to the team', 'Forgetting every game', 'Staying at home always'], 0, 'Wearing the team colours is one way to show you belong to a team.'),
                match('xq-ks1-re-belonging-q2', 'Match each group to what people often do there.', ['Family', 'School class', 'Faith group'], ['Learn and play together', 'Worship and celebrate together', 'Care for each other at home'], [2, 0, 1], 'Families care at home. School classes learn and play together. Faith groups worship and celebrate together.'),
                tf('xq-ks1-re-belonging-q3', 'Only grown-ups can belong to groups.', false, 'Children belong to groups too, such as families, classes, clubs and faith groups.'),
              ],
              blocks: [key('We all belong to groups. Families, classes, clubs and faith groups each have their own ways of caring and sharing.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Belonging and communities',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-re-belonging-c1', 'What is a faith group?', ['People who share the same religion', 'People who all look the same', 'People who live in a castle', 'People who have no friends'], 0, 'A faith group is a group of people who share the same religion.'),
          tf('xq-ks1-re-belonging-c2', 'People can show they belong by helping each other.', true, 'Helping each other is one of the ways people show they belong to a group.'),
          match('xq-ks1-re-belonging-c3', 'Match each word to its meaning.', ['Belong', 'Community', 'Tradition'], ['A way of doing things that a group shares', 'To be part of a group', 'A group of people who live or work together or share something'], [1, 2, 0], 'To belong is to be part of a group. A community is a group that shares something. A tradition is a shared way of doing things.'),
          fill('xq-ks1-re-belonging-c4', 'A class and a family are both [[1]] that you can belong to.', [['groups']], 'A class and a family are examples of groups that people belong to.'),
        ],
      },
      booster: [
        mcq('xq-ks1-re-belonging-b1', 'Which is a way to show you belong to a club?', ['Follow the club rules', 'Ignore the club rules', 'Never go to meetings', 'Forget the club name'], 0, 'Following the club rules shows you belong and care about the club.'),
        tf('xq-ks1-re-belonging-b2', 'All groups are exactly the same.', false, 'Groups have different traditions and ways of doing things.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-re',
    topic: {
      id: 'ks1-re-stories',
      title: 'Stories and celebrations',
      strand: 'Beliefs and practices',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Listen to well-known stories from different religions, find out what they teach, and explore festivals and celebrations people share with their families and communities.',
      objectives: ['Listen to stories from religions and explore festivals and celebrations.'],
      lessons: [
        {
          id: 'xl-ks1-re-stories',
          title: 'Stories and celebrations',
          subtitle: 'What stories teach and why people celebrate',
          objective: 'Retell a story from a religion in simple words and name some festivals and how people celebrate them.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Festival', meaning: 'A special day or time that people celebrate together.' },
            { term: 'Celebration', meaning: 'Doing something special with others to mark an important day.' },
            { term: 'Story', meaning: 'A tale that shares ideas and lessons.' },
          ],
          flashcards: [
            fc('What is a festival?', 'A special time that people celebrate together.'),
            fc('Name one festival you know.', 'Any festival you know, such as Diwali, Eid, Christmas, Hanukkah, Vaisakhi or Wesak.'),
          ],
          pages: [
            pg('ks1-re-stories-1', 'teach', 'Stories and special days', {
              tutorLine: 'I am Sage. Let us hear about stories people tell and the festivals they celebrate.',
              blocks: [
                p('Many religions have stories. People tell these stories to share ideas about kindness, courage and caring for others.'),
                p('A **festival** is a special time that people celebrate together. Families may share food, light lamps, sing, give gifts or visit a place of worship.'),
                ul(['Many Christians celebrate Christmas and Easter.', 'Many Muslims celebrate Eid.', 'Many Hindus celebrate Diwali, the festival of lights.', 'Many Jewish people celebrate Hanukkah and Passover.', 'Many Sikhs celebrate Vaisakhi.', 'Many Buddhists celebrate Wesak.']),
                key('People celebrate in different ways, but festivals often bring families and communities together.', 'Remember'),
                tip('Many stories are told aloud. Ask a grown-up or friend to tell you a story from their religion or family.', 'Try it'),
              ],
            }),
            pg('ks1-re-stories-2', 'example', 'Why do people tell stories and celebrate?', {
              blocks: [
                eg('Why do people tell stories?', ['Stories entertain us.', 'Stories help us think about right and wrong.', 'Stories pass on ideas from one generation to the next.'], 'To share ideas such as kindness and courage.'),
                eg('How might a family celebrate a festival?', ['They might cook special food together.', 'They might light lamps or candles.', 'They might visit family and friends.'], 'With food, lights and time together.'),
                tip('Festivals are for everyone to learn about. Ask questions politely!', 'Quick tip'),
              ],
            }),
            pg('ks1-re-stories-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-re-stories-p1', 'What is a festival?', ['A special time that people celebrate together', 'A kind of school lesson', 'A type of weather', 'A sort of toy'], 0, 'A festival is a special time that people celebrate together.'),
                tf('xq-ks1-re-stories-p2', 'Stories from religions can teach people about kindness and courage.', true, 'Many religious stories teach lessons about how to live well and care for others.'),
                fill('xq-ks1-re-stories-p3', 'The festival of lights celebrated by many Hindus is called [[1]].', [['diwali']], 'Diwali is the festival of lights, celebrated by many Hindus.'),
              ],
            }),
            pg('ks1-re-stories-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-re-stories-q1', 'What do many people do during a festival?', ['Spend time with family and share special food', 'Stay at school all night', 'Ignore their friends', 'Sleep all day'], 0, 'Festivals often bring family and friends together for special food and celebrations.'),
                match('xq-ks1-re-stories-q2', 'Match each festival to people who celebrate it.', ['Christmas', 'Eid', 'Wesak'], ['Buddhists', 'Christians', 'Muslims'], [1, 2, 0], 'Many Christians celebrate Christmas, many Muslims celebrate Eid and many Buddhists celebrate Wesak.'),
                tf('xq-ks1-re-stories-q3', 'All festivals are celebrated in exactly the same way.', false, 'Festivals are celebrated in many different ways, with different foods, lights, songs and customs.'),
              ],
              blocks: [key('Stories share ideas. Festivals bring people together with food, lights, music and family time.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Stories and celebrations',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-re-stories-c1', 'Which festival is called the festival of lights?', ['Diwali', 'Easter', 'Eid', 'Vaisakhi'], 0, 'Diwali is the festival of lights, celebrated by many Hindus.'),
          tf('xq-ks1-re-stories-c2', 'Stories are only for babies.', false, 'Stories are for everyone. People of all ages enjoy stories and learn from them.'),
          fill('xq-ks1-re-stories-c3', 'A special time that people celebrate together is a [[1]].', [['festival']], 'A festival is a special time that people celebrate together.'),
          match('xq-ks1-re-stories-c4', 'Match each word to its meaning.', ['Celebration', 'Story', 'Festival'], ['A special time people mark together every year', 'Doing something special with others to mark an important day', 'A tale that shares ideas and lessons'], [1, 2, 0], 'A celebration is doing something special for an important day. A story shares ideas. A festival is a special time people mark together.'),
        ],
      },
      booster: [
        mcq('xq-ks1-re-stories-b1', 'Why do families celebrate festivals together?', ['To share time and customs', 'To argue', 'To hide from each other', 'To forget their traditions'], 0, 'Festivals give families and friends time to share customs and enjoy being together.'),
        tf('xq-ks1-re-stories-b2', 'Only Christians celebrate festivals.', false, 'Many religions have festivals, such as Eid for Muslims, Diwali for Hindus and Wesak for Buddhists.'),
      ],
    },
  },
  {
    courseId: 'eng-ks1-re',
    topic: {
      id: 'ks1-re-values',
      title: 'Values and behaviour',
      strand: 'Ethics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Think about right and wrong, why kindness matters, and how caring for others can make a difference at home, at school and in the community.',
      objectives: ['Explore ideas of right and wrong, kindness and caring for others.'],
      lessons: [
        {
          id: 'xl-ks1-re-values',
          title: 'Kindness and caring for others',
          subtitle: 'Thinking about right and wrong',
          objective: 'Explain what kindness and caring mean, and give examples of right choices and kind actions.',
          minutes: 6,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Kindness', meaning: 'Being friendly and caring towards others.' },
            { term: 'Fair', meaning: 'Treating everyone in a fair way without favouring anyone.' },
            { term: 'Right and wrong', meaning: 'Ideas about what is good to do and what is not.' },
          ],
          flashcards: [
            fc('What is kindness?', 'Being friendly and caring towards others.'),
            fc('What does it mean to be fair?', 'To treat everyone in a fair way without favouring anyone.'),
          ],
          pages: [
            pg('ks1-re-values-1', 'teach', 'Right choices and kindness', {
              tutorLine: 'I am Sage. Let us think about right and wrong and how kindness helps everyone.',
              blocks: [
                p('We all make choices every day. Some choices are **right** and some are **wrong**. A right choice helps people or keeps them safe.'),
                p('**Kindness** means being friendly and caring towards others. We can be kind with words, with actions and by listening.'),
                ul(['Sharing with a friend who has no one to play with.', 'Saying sorry when you make a mistake.', 'Helping someone who is hurt or worried.', 'Telling the truth, even when it is hard.']),
                key('Caring for others means thinking about how they feel. Ask yourself: "How would I feel if someone did that to me?"', 'Remember'),
                tip('Small acts of kindness can make a big difference. Try one kind action today.', 'Tip'),
              ],
            }),
            pg('ks1-re-values-2', 'example', 'What is the right choice?', {
              blocks: [
                eg('A friend drops their books in the playground.', ['Think about how they feel: sad and worried.', 'A right choice is to help pick them up.', 'Ask: "Are you OK?" and help them to the classroom.'], 'Help them pick up the books.'),
                eg('Two people want the same toy.', ['Taking it by force is wrong.', 'A fair choice is to share or take turns.', 'Taking turns gives everyone a chance.'], 'Share or take turns.'),
                tip('When you are not sure what to do, ask yourself: "Is this kind? Is this fair?"', 'Quick tip'),
              ],
            }),
            pg('ks1-re-values-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks1-re-values-p1', 'What is kindness?', ['Being friendly and caring towards others', 'Taking things from others', 'Ignoring people who need help', 'Saying unkind words'], 0, 'Kindness means being friendly and caring towards others.'),
                tf('xq-ks1-re-values-p2', 'Saying sorry after making a mistake is a kind choice.', true, 'Saying sorry shows you care about how your actions made someone feel.'),
                fill('xq-ks1-re-values-p3', 'Treating everyone equally and not favouring anyone is called being [[1]].', [['fair', 'fairness']], 'Being fair means treating everyone equally and not favouring anyone.'),
              ],
            }),
            pg('ks1-re-values-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks1-re-values-q1', 'A new pupil is sitting alone at lunch. What is the kindest choice?', ['Ignore them', 'Ask if they would like to sit with you', 'Laugh at them', 'Take their lunch'], 1, 'Asking them to sit with you shows kindness and care.'),
                match('xq-ks1-re-values-q2', 'Match each choice to what it shows.', ['Helping someone who is hurt', 'Taking turns', 'Telling the truth'], ['Honesty', 'Caring', 'Fairness'], [1, 2, 0], 'Helping someone who is hurt shows caring. Taking turns shows fairness. Telling the truth shows honesty.'),
                tf('xq-ks1-re-values-q3', 'Being unkind is fine as long as nobody sees you.', false, 'Being unkind hurts people whether or not anyone sees it. Choose kindness every time.'),
              ],
              blocks: [key('Right choices help people. Be kind, be fair and think about how others feel.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Values and behaviour',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks1-re-values-c1', 'Which is a kind action?', ['Telling someone they are not welcome', 'Laughing when someone falls over', 'Helping someone carry a heavy bag', 'Hiding someone’s coat'], 2, 'Helping someone carry a heavy bag is a kind and caring action.'),
          tf('xq-ks1-re-values-c2', 'Being fair means only helping your best friend.', false, 'Being fair means treating everyone equally, not only your friends.'),
          fill('xq-ks1-re-values-c3', 'Being friendly and caring towards others is called [[1]].', [['kindness']], 'Kindness means being friendly and caring towards others.'),
          match('xq-ks1-re-values-c4', 'Match each behaviour to what it is.', ['Sharing with others', 'Lying to a friend', 'Saying sorry'], ['A wrong choice', 'A kind choice', 'A fair choice'], [2, 0, 1], 'Sharing is a fair choice. Lying is a wrong choice. Saying sorry is a kind choice.'),
        ],
      },
      booster: [
        mcq('xq-ks1-re-values-b1', 'You find a coat in the playground. What is the right choice?', ['Keep it', 'Give it to a teacher so the owner can find it', 'Hide it', 'Throw it away'], 1, 'Giving the coat to a teacher helps the owner get it back. That is honest and caring.'),
        tf('xq-ks1-re-values-b2', 'Thinking "How would I feel if someone did that to me?" helps you choose kind actions.', true, 'Thinking about how others feel helps us choose kind and fair actions.'),
      ],
    },
  },
];
