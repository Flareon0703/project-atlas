import { eg, fc, fill, key, match, mcq, multi, ol, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** England post-16: A-Level Computer Science and A-Level Media Studies. */
export const expE12: TopicExpansion[] = [
  {
    courseId: 'eng-post16-computing',
    topic: {
      id: 'p16-cs-systems',
      title: 'Computer systems',
      strand: 'Computer systems',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Processors, memory, data representation and how networks move data, with binary and two\'s complement practice.',
      objectives: ['Explain processors, memory, data representation and networks.'],
      lessons: [
        {
          id: 'xl-p16-cs-systems',
          title: 'Processors, memory and data',
          subtitle: 'Inside the machine from bits to networks',
          objective: 'Describe the fetch–decode–execute cycle, compare memory types, convert negative numbers using two\'s complement and explain packet switching.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Von Neumann architecture', meaning: 'A design where instructions and data are stored together in main memory, ready for the CPU to fetch.' },
            { term: 'Cache', meaning: 'Small, fast memory close to the CPU that holds frequently used instructions and data.' },
            { term: 'Two\'s complement', meaning: 'A way to represent negative binary numbers so the same adder circuit can do subtraction.' },
          ],
          flashcards: [
            fc('What does the control unit do?', 'It decodes each instruction and sends control signals that coordinate the other parts of the CPU.'),
            fc('What is the 8-bit two\'s complement of -5?', '11111011 (invert 00000101 to 11111010, then add 1).'),
          ],
          pages: [
            pg('p16-cs-systems-1', 'teach', 'The CPU, memory and data', {
              tutorLine: 'Hi, I am Byte. Let us look inside a computer and see how it turns 1s and 0s into real work.',
              blocks: [
                p('Under **von Neumann architecture**, both instructions and data sit in the same main memory (RAM). The processor repeatedly fetches the next instruction, decodes it and executes it.'),
                table(['CPU part', 'Job'], [
                  ['Control unit', 'Decodes the instruction and sends control signals to coordinate the CPU and buses'],
                  ['ALU', 'Performs arithmetic and logic operations'],
                  ['Registers', 'Tiny, very fast storage inside the CPU, such as the program counter, MAR and MDR'],
                  ['Cache', 'Small, fast memory holding frequent instructions and data to reduce average access time'],
                ]),
                p('Three buses link the CPU and memory: the **address bus** carries the address (one way), the **data bus** carries values both ways, and the **control bus** carries timing and control signals.'),
                key('Performance depends on clock speed, number of cores, cache size and the amount and speed of RAM.', 'Factors'),
                p('At the lowest level everything is binary. **Two\'s complement** stores negatives: write the positive value, invert the bits and add 1. In 8 bits, 5 is 00000101, so -5 is 11111011. Standard **ASCII** uses 7 bits for 128 characters; **Unicode** covers far more scripts. **Packet switching** splits data into packets that may take different routes and are reassembled at the destination.'),
                tip('A common error is forgetting the "add 1" step in two\'s complement. Inverting alone gives the ones\' complement, which is off by one.', 'Exam tip'),
              ],
            }),
            pg('p16-cs-systems-2', 'example', 'Worked examples', {
              blocks: [
                eg('Write -5 as an 8-bit two\'s complement number.', ['Write +5 in binary: 00000101.', 'Invert every bit: 11111010.', 'Add 1: 11111010 + 1 = 11111011.', 'The leading 1 shows the number is negative.'], '11111011'),
                eg('What happens during the fetch–decode–execute cycle?', ['The program counter holds the address of the next instruction.', 'Fetch: the instruction is copied from memory into the CPU.', 'Decode: the control unit works out what the instruction means.', 'Execute: the ALU or another unit carries it out, such as adding two numbers.'], 'Fetch, decode, execute – repeated millions of times a second.'),
                tip('A larger cache raises hit rate, so the CPU waits less often for RAM.', 'Why cache matters'),
              ],
            }),
            pg('p16-cs-systems-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check your working for each one.',
              questions: [
                mcq('xq-p16-cs-systems-p1', 'What is the main role of the control unit in a CPU?', ['It performs arithmetic and logic calculations.', 'It decodes instructions and sends control signals to other parts of the processor.', 'It stores data on a long-term basis.', 'It converts decimal numbers into binary.'], 1, 'The control unit decodes each instruction and sends control signals that coordinate the ALU, registers and buses. The ALU does the arithmetic and logic.'),
                fill('xq-p16-cs-systems-p2', 'The 8-bit two\'s complement representation of -5 is [[1]].', [['11111011']], 'Write +5 as 00000101, invert the bits to 11111010, then add 1 to get 11111011.'),
                tf('xq-p16-cs-systems-p3', 'Compressing a file to a smaller size can reduce the time needed to transmit it over a network.', true, 'Fewer bits mean less data to send, so transmission usually finishes sooner. Compression also saves storage space.'),
              ],
            }),
            pg('p16-cs-systems-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-cs-systems-q1', 'What is the purpose of cache memory?', ['To store the operating system permanently', 'To hold frequently used instructions and data close to the CPU so access is faster', 'To back up files when the power is turned off', 'To translate high-level code into machine code'], 1, 'Cache is small, fast memory near the CPU that holds common instructions and data, reducing how often the slower RAM must be used.'),
                fill('xq-p16-cs-systems-q2', 'In packet switching, a message is split into small units called [[1]].', [['packets']], 'Each packet carries part of the data plus address and control information, and the packets are reassembled at the destination.'),
                match('xq-p16-cs-systems-q3', 'Match each CPU register to its job.', ['Program counter', 'ALU', 'MAR'], ['Holds the address of the memory location being accessed', 'Performs arithmetic and logic operations', 'Holds the address of the next instruction to be fetched'], [2, 1, 0], 'The program counter holds the address of the next instruction. The ALU carries out arithmetic and logic. The memory address register (MAR) holds the address being read or written.'),
              ],
              blocks: [key('The CPU fetches, decodes and executes instructions; cache and registers speed it up; two\'s complement and packets make negatives and networks work.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Computer systems',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-cs-systems-c1', 'Why is two\'s complement used to represent negative binary numbers?', ['It lets subtraction be carried out using addition circuits', 'It makes every negative number positive', 'It removes the need for registers', 'It converts binary into hexadecimal'], 0, 'With two\'s complement, subtract B by adding the two\'s complement of B. One adder circuit can then handle both addition and subtraction.'),
          multi('xq-p16-cs-systems-c2', 'Which of these directly affect the performance of a CPU?', ['Clock speed', 'Number of cores', 'Size of cache memory', 'Colour depth of the monitor'], [0, 1, 2], 'Clock speed, core count and cache size all change how quickly work is processed. Monitor colour depth only affects the picture shown.'),
          fill('xq-p16-cs-systems-c3', 'Standard ASCII uses [[1]] bits for each character.', [['7', 'seven']], 'Standard ASCII uses 7 bits, giving 128 possible characters. Extended ASCII uses 8 bits.'),
          order('xq-p16-cs-systems-c4', 'Put the stages of the fetch–decode–execute cycle in the correct order.', ['Execute the instruction', 'Fetch the instruction from memory', 'Decode the instruction'], [1, 2, 0], 'The instruction is fetched from memory first, then decoded by the control unit, then executed.'),
        ],
      },
      booster: [
        mcq('xq-p16-cs-systems-b1', 'Which bus carries the address of the memory location being read or written?', ['Data bus', 'Address bus', 'Control bus', 'Power bus'], 1, 'The address bus carries addresses one way, from the CPU to memory. The data bus carries values both ways, and the control bus carries control signals.'),
        tf('xq-p16-cs-systems-b2', 'A solid-state drive stores data on moving magnetic disks.', false, 'Solid-state drives use flash memory with no moving parts. Hard disk drives are the ones that use spinning magnetic platters.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-computing',
    topic: {
      id: 'p16-cs-algorithms',
      title: 'Algorithms and programming',
      strand: 'Algorithms and programming',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Searching, sorting, data structures, recursion and programming paradigms, with worked traces and Big-O comparisons.',
      objectives: ['Design algorithms, write programs and use data structures.'],
      lessons: [
        {
          id: 'xl-p16-cs-algorithms',
          title: 'Search, sort and structure data',
          subtitle: 'Algorithms, data structures and complexity',
          objective: 'Trace linear and binary search, compare sorting algorithms using Big-O, choose suitable data structures and describe recursion and object-oriented ideas.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A finite sequence of clear steps that solves a problem.' },
            { term: 'Big-O notation', meaning: 'A way to describe how the running time or memory use of an algorithm grows as the input size grows.' },
            { term: 'Recursion', meaning: 'A technique where a function calls itself on a smaller version of the problem until it reaches a base case.' },
          ],
          flashcards: [
            fc('Which data structure is LIFO and which is FIFO?', 'A stack is last in, first out. A queue is first in, first out.'),
            fc('What is the worst-case complexity of binary search?', 'O(log n), because each comparison halves the search range.'),
          ],
          pages: [
            pg('p16-cs-algorithms-1', 'teach', 'Algorithms and data structures', {
              tutorLine: 'Let us think like a programmer: break the problem down, pick the right tool and check how it grows.',
              blocks: [
                p('**Computational thinking** means breaking a problem into smaller parts (decomposition), ignoring detail that does not matter (abstraction) and writing clear steps (algorithmic thinking). The same problem can often be solved by several algorithms, so we compare them by **time** and **space** complexity.'),
                table(['Algorithm', 'Best / average / worst time', 'Note'], [
                  ['Linear search', 'O(n)', 'Works on any list; checks items one at a time'],
                  ['Binary search', 'O(log n)', 'Needs sorted data; halves the range each time'],
                  ['Bubble sort', 'O(n) best, O(n²) average and worst', 'Swaps adjacent items that are in the wrong order'],
                  ['Merge sort', 'O(n log n)', 'Divides the list, sorts halves and merges them'],
                ]),
                p('**Data structures** shape what programs can do cheaply. An array stores items in one block, so indexing is fast but inserting in the middle is slow. A linked list stores each item with a pointer to the next, so insertion is cheap but search is linear. A **stack** is LIFO (undo, function calls), a **queue** is FIFO (print jobs, buffers), a **hash table** gives near-constant lookup, and **trees** and **graphs** model hierarchies and connections.'),
                key('Choose the data structure for the operations you need most: fast lookup, fast insertion, ordered access or last-in-first-out behaviour.', 'Design rule'),
                p('**Recursion** solves a problem by calling the same function on a smaller input. Every recursive function needs a **base case** that stops the calls; without it the call stack overflows. In **object-oriented programming**, classes group data and methods (encapsulation), classes can inherit from others, and the same method call can behave differently on different classes (polymorphism).'),
                tip('A common error is using binary search on unsorted data. Without order, throwing away half the list can throw away the answer.', 'Exam tip'),
              ],
            }),
            pg('p16-cs-algorithms-2', 'example', 'Worked examples', {
              blocks: [
                eg('Trace binary search for 23 in [2, 5, 8, 12, 16, 23, 38, 56, 72, 91].', ['Middle of the whole list (index 4) is 16. 23 is greater, so search the right half.', 'That half is [23, 38, 56, 72, 91]. Its middle is 56. 23 is smaller, so go left.', 'The range is now [23, 38]. Its middle is 23, which matches the target.', 'Found in 3 comparisons.'], 'Found at index 5'),
                eg('Trace a stack: push A, push B, push C, pop, push D, pop, pop.', ['After the pushes the stack is A, B, C (C on top).', 'First pop removes C, leaving A, B.', 'Push D gives A, B, D.', 'Two more pops remove D then B, leaving A.'], 'The final stack holds just A.'),
                tip('Show every pass of a trace: write the list after each comparison or swap so the examiner can follow your method.', 'Exam tip'),
              ],
            }),
            pg('p16-cs-algorithms-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-cs-algorithms-p1', 'Which data structure removes the most recently added item first?', ['Queue', 'Stack', 'Array', 'Hash table'], 1, 'A stack is last in, first out (LIFO), so the newest item is removed first. A queue removes the oldest item first.'),
                fill('xq-p16-cs-algorithms-p2', 'A queue works in a [[1]] in, first out order.', [['first']], 'A queue is FIFO: the first item added is the first item removed, like people joining a line.'),
                tf('xq-p16-cs-algorithms-p3', 'Binary search can be used on any list, whether or not it is sorted.', false, 'Binary search relies on sorted data. Without order, deciding which half to discard is unsafe.'),
              ],
            }),
            pg('p16-cs-algorithms-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-cs-algorithms-q1', 'What is the worst-case time complexity of merge sort?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 3, 'Merge sort splits the list into halves (log n levels) and merges them with about n comparisons per level, giving O(n log n).'),
                order('xq-p16-cs-algorithms-q2', 'Put the steps of binary search in order for a target that is smaller than the middle item.', ['Repeat the search on the left-hand half', 'Find the middle item of the current search range', 'Compare the target with the middle item', 'Stop when the target is found or the range is empty'], [1, 2, 0, 3], 'First find the middle item, then compare the target with it. Because the target is smaller, repeat on the left half. Stop once the target is found or no items remain.'),
                fill('xq-p16-cs-algorithms-q3', 'In a recursive function, the case that stops the function calling itself again is called the [[1]] case.', [['base']], 'The base case returns a value directly without another recursive call, so the recursion eventually ends.'),
              ],
              blocks: [key('Pick algorithms and data structures using complexity: binary search needs sorted data, stacks are LIFO, queues are FIFO and recursion needs a base case.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Algorithms and programming',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-cs-algorithms-c1', 'Which statement about a linked list is true?', ['Items are stored next to each other in one block of memory', 'Each item stores a pointer to the next item', 'Items can only be added at the end', 'It always uses less memory than an array'], 1, 'Each node of a linked list holds a value and a pointer to the next node. Nodes need not sit next to each other in memory.'),
          multi('xq-p16-cs-algorithms-c2', 'Which of these are programming paradigms?', ['Procedural', 'Object-oriented', 'Declarative', 'Binary'], [0, 1, 2], 'Procedural, object-oriented and declarative (which includes functional and logic programming) are paradigms: styles of organising programs. Binary is a number system.'),
          match('xq-p16-cs-algorithms-c3', 'Match each object-oriented term to its meaning.', ['Encapsulation', 'Inheritance', 'Polymorphism'], ['A class can take on the properties and methods of another class', 'Keeping data and the methods that use it together inside a class and hiding internal details', 'The same method name can behave differently on different classes'], [1, 0, 2], 'Encapsulation bundles data and methods and hides internals. Inheritance lets a class reuse another class. Polymorphism lets one method call work in different ways on different classes.'),
          tf('xq-p16-cs-algorithms-c4', 'An O(n squared) algorithm always runs faster than an O(n log n) algorithm for large values of n.', false, 'As n grows, n squared grows much faster than n log n, so the O(n log n) algorithm is faster for large inputs. Small inputs can behave differently.'),
        ],
      },
      booster: [
        mcq('xq-p16-cs-algorithms-b1', 'Which sorting algorithm splits the list into halves and then merges them back in order?', ['Bubble sort', 'Insertion sort', 'Merge sort', 'Linear sort'], 2, 'Merge sort divides the list into halves, sorts each half and merges the sorted halves. Bubble and insertion sort compare neighbouring items instead.'),
        fill('xq-p16-cs-algorithms-b2', 'Linear search checks each item one at a time and has a worst-case time complexity of O([[1]]).', [['n']], 'In the worst case linear search checks every one of the n items, so its complexity is O(n).'),
      ],
    },
  },
  {
    courseId: 'eng-post16-computing',
    topic: {
      id: 'p16-cs-project',
      title: 'Programming project (NEA)',
      strand: 'Project',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to analyse, design, build, test and evaluate an independent programming project, with clear evidence at each stage.',
      objectives: ['Analyse, design, develop and evaluate a programming project.'],
      lessons: [
        {
          id: 'xl-p16-cs-project',
          title: 'Running a programming project',
          subtitle: 'From first ideas to final evaluation',
          objective: 'Plan, build, test and evaluate a programming project against clear success criteria, keeping evidence at every stage.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Functional requirement', meaning: 'A statement of what the system must do, such as saving a high score.' },
            { term: 'Non-functional requirement', meaning: 'A quality the system must have, such as fast loading or clear error messages.' },
            { term: 'Iterative development', meaning: 'Building a project in small cycles: plan, code, test, review and improve.' },
          ],
          flashcards: [
            fc('What goes in a statement of success criteria?', 'Measurable goals the finished program must meet so the project can be judged fairly.'),
            fc('What is black-box testing?', 'Testing inputs and outputs without looking at the internal code.'),
          ],
          pages: [
            pg('p16-cs-project-1', 'teach', 'From brief to finished program', {
              tutorLine: 'A great project is not just working code. It is a clear story of what you planned, built, tested and learned.',
              blocks: [
                p('The non-exam assessment (NEA) is a programming project you complete independently. It is marked on the whole journey, not only the final program. Most projects follow the same life cycle: **analysis, design, development, testing and evaluation**.'),
                ul(['Analysis: research the problem, identify stakeholders and users, list functional and non-functional requirements, and write measurable success criteria.', 'Design: plan the system architecture, algorithms, data structures, user interface and test plan before coding.', 'Development: build the program in modules, with clear comments, meaningful names and regular commits or backups.', 'Testing: test each module, then the whole system, using normal, boundary and erroneous data. Record the input, expected result, actual result and any fix.', 'Evaluation: judge the finished program against each success criterion, discuss limitations and suggest sensible improvements.']),
                table(['Test data type', 'Example for an age field (18 to 99)'], [
                  ['Normal', '35 – should be accepted'],
                  ['Boundary', '18 and 99 – should be accepted; 17 and 100 – should be rejected'],
                  ['Erroneous', '"eighteen" or a blank – should show a clear error message'],
                ]),
                key('Every requirement should be traceable: design and tests should clearly link back to it, and the evaluation should judge it.', 'Evidence rule'),
                tip('A common mistake is leaving testing and evaluation to the last week. Keep a test log as you build, so the evidence already exists.', 'Planning tip'),
              ],
            }),
            pg('p16-cs-project-2', 'example', 'Worked examples', {
              blocks: [
                eg('Turn a vague aim into a measurable success criterion.', ['Vague aim: "The quiz should be easy to use."', 'Ask: what would show this? A new user should finish one full quiz without asking for help.', 'Make it measurable: "A first-time user can complete a five-question quiz without help."', 'Now it can be tested and judged fairly.'], 'Success criterion: a first-time user can complete a five-question quiz without help.'),
                eg('Write a useful test log entry for a login form.', ['Test: leave the username blank and press Log in.', 'Expected result: an error message saying the username is required, and no login.', 'Actual result (before fix): the program crashes.', 'Fix: check for an empty username before searching the file. Retest passes.'], 'The log records input, expected result, actual result and the fix.'),
                tip('Name functions and variables clearly. Good names act as comments and make your code easier to test and evaluate.', 'Code quality'),
              ],
            }),
            pg('p16-cs-project-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-cs-project-p1', 'What is the purpose of a test plan in a programming project?', ['To prove the program has no errors at all', 'To list the tests to run, the test data and the expected result for each test', 'To store the finished program files', 'To replace the need for user feedback'], 1, 'A test plan lists each test, the data to use and the expected result, so testing is thorough and can be repeated.'),
                tf('xq-p16-cs-project-p2', 'Black-box testing looks only at inputs and outputs, not at the internal code.', true, 'Black-box testing treats the program as a closed box: it checks outputs for chosen inputs without examining how the code works inside.'),
                fill('xq-p16-cs-project-p3', 'A requirement describing what the program must do, such as "the player can save a game", is called a [[1]] requirement.', [['functional']], 'Functional requirements say what the system does. Non-functional requirements describe qualities such as speed, security or usability.'),
              ],
            }),
            pg('p16-cs-project-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-cs-project-q1', 'Which of these is the best example of a non-functional requirement?', ['Users can log in with a username and password.', 'The system shows an error message for invalid input.', 'A level must load in under two seconds on a school laptop.', 'The program stores the high score in a file.'], 2, 'A loading time is a quality constraint on the system, so it is non-functional. The others describe functions the system performs.'),
                order('xq-p16-cs-project-q2', 'Put the stages of the project life cycle in the correct order.', ['Development', 'Analysis', 'Evaluation', 'Design', 'Testing'], [1, 3, 0, 4, 2], 'First analyse the problem, then design a solution, develop the program, test it, and finally evaluate the result against the success criteria.'),
                fill('xq-p16-cs-project-q3', 'The final project stage, where you judge the finished program against the success criteria and suggest improvements, is called the [[1]].', [['evaluation']], 'The evaluation compares the finished program with the success criteria and discusses strengths, limitations and future improvements.'),
              ],
              blocks: [key('The project life cycle is analyse, design, develop, test and evaluate, with evidence that links each stage back to the success criteria.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Programming project (NEA)',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-cs-project-c1', 'Why should a programmer keep evidence of testing during development?', ['To make the program run faster', 'To show each test, its result and any fix made', 'To remove the need for comments', 'To change the user interface'], 1, 'A test log with inputs, expected results, actual results and fixes shows that the program was checked and improvements were made.'),
          multi('xq-p16-cs-project-c2', 'Which of these belong in the design section of a project?', ['Algorithms or pseudocode', 'A test plan with planned test data', 'User interface designs', 'Users\' final reviews of the finished product'], [0, 1, 2], 'Algorithms, tests and interface designs are planned before and during development. Final user reviews can only exist after the product is built, so they belong in testing or evaluation.'),
          match('xq-p16-cs-project-c3', 'Match each term to its meaning.', ['Iterative development', 'Success criteria', 'Scope'], ['Measurable goals the finished program must achieve', 'The features the project will and will not include', 'Building and improving the program in repeated cycles of feedback and testing'], [2, 0, 1], 'Iterative development works in repeated cycles. Success criteria are measurable goals. Scope sets the boundaries of what is included.'),
          tf('xq-p16-cs-project-c4', 'It is good practice to start coding before deciding what the program must do.', false, 'Coding without clear requirements and design leads to wasted work and makes testing and evaluation much harder.'),
        ],
      },
      booster: [
        mcq('xq-p16-cs-project-b1', 'What is a prototype?', ['An early working version used to try out ideas', 'The final version of the program', 'A type of programming language', 'A list of bugs'], 0, 'A prototype is an early, simplified version that lets the developer and users try ideas before building the full system.'),
        tf('xq-p16-cs-project-b2', 'Comments in code should explain why a section does something, not just repeat what the code already says.', true, 'Good comments add meaning, such as the reason for a choice or a tricky rule. Comments that merely restate the code add no value.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-media',
    topic: {
      id: 'p16-media-language',
      title: 'Media language, representation and meaning',
      strand: 'Media analysis',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How camera, sound, editing and semiotics build meaning, how texts represent groups, and how audiences read them.',
      objectives: ['Analyse media language, representation and audience.'],
      lessons: [
        {
          id: 'xl-p16-media-language',
          title: 'Reading media language',
          subtitle: 'Semiotics, film language and audience readings',
          objective: 'Analyse how media language creates meaning and representation, using semiotic terms and audience reception theory.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Signifier', meaning: 'The physical form of a sign, such as a word, image, sound or colour.' },
            { term: 'Connotation', meaning: 'The deeper meanings and associations a sign suggests beyond its literal meaning.' },
            { term: 'Mise-en-scène', meaning: 'Everything placed in front of the camera: set, props, costume, make-up, lighting, colour and positioning.' },
          ],
          flashcards: [
            fc('What is the difference between diegetic and non-diegetic sound?', 'Diegetic sound comes from the world of the text and can be heard by characters. Non-diegetic sound, such as a soundtrack or voice-over, is added for the audience.'),
            fc('What are Stuart Hall’s three audience readings?', 'Preferred, negotiated and oppositional readings.'),
          ],
          pages: [
            pg('p16-media-language-1', 'teach', 'How media texts make meaning', {
              tutorLine: 'Media texts do not just show us things. They choose every shot, sound and word to shape how we read them.',
              blocks: [
                p('**Media language** is the set of tools a text uses to create meaning. Analysing it means naming the technique, quoting the example, and explaining the effect on the audience.'),
                table(['Toolkit', 'Elements to analyse'], [
                  ['Cinematography', 'Shot size (close-up, long shot), angle (low, high), movement (pan, tracking, handheld), focus, framing'],
                  ['Mise-en-scène', 'Set, props, costume, make-up, colour, lighting (high-key, low-key) and how figures are positioned'],
                  ['Sound', 'Diegetic sound (dialogue, footsteps) and non-diegetic sound (music, narration), volume, silence, contrapuntal sound'],
                  ['Editing', 'Pace, cuts, fades, dissolves, montage, continuity, matched cuts'],
                  ['Typography and layout', 'Font, size, colour, placement, image and text on posters, covers, web pages and social posts'],
                ]),
                p('**Semiotics** studies signs. For Saussure a sign joins a **signifier** (its form) to a **signified** (the concept it brings to mind). **Denotation** is the literal, first level of meaning; **connotation** is the deeper associations. Barthes described codes that guide reading: the **hermeneutic (enigma) code** sets up mysteries, the **proairetic (action) code** builds suspense through actions, and **symbolic** and **cultural codes** draw on shared references.'),
                key('Representation is not a mirror of reality. It is an active choice about what to show, how to show it and what to leave out.', 'Representation'),
                p('Stuart Hall argued that representation gives meaning to groups and events, and that **stereotyping** fixes groups into a few simple, often negative, traits. Audiences do not simply absorb these meanings. Hall’s reception theory says readers can take a **preferred**, **negotiated** or **oppositional** reading; other theorists, such as Mulvey with the male gaze, focus on how texts position viewers.'),
                tip('Weak analysis lists techniques. Strong analysis links each technique to a meaning and to the audience’s response.', 'Exam tip'),
              ],
            }),
            pg('p16-media-language-2', 'example', 'Worked analysis', {
              blocks: [
                eg('Analyse a low-angle shot of a villain at the top of a staircase.', ['Name the technique: low-angle shot, with the villain above the camera.', 'Denotation: we look up at the figure, who fills the top of the frame.', 'Connotation: height and looking up suggest power, control and threat.', 'Link to audience: viewers feel small and vulnerable, positioned in opposition to the villain.'], 'A low-angle shot connotes power and makes the audience feel vulnerable.'),
                eg('Analyse non-diegetic sound in a film trailer.', ['Identify: a slow, rising drumbeat plays on top of the images; characters cannot hear it.', 'Denotation: added music that is not part of the scene.', 'Connotation: the rising rhythm builds tension and signals danger or action to come.', 'Consider the type: slow music may create dread; fast music may suggest excitement.'], 'Non-diegetic music guides the audience’s emotional response to the images.'),
                tip('Use the pattern: technique, evidence, denotation, connotation, audience effect.', 'Analysis frame'),
              ],
            }),
            pg('p16-media-language-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-media-language-p1', 'What is non-diegetic sound in a film?', ['Sound that comes from a source within the scene, such as footsteps', 'A soundtrack or voice-over that characters cannot hear', 'The dialogue between characters', 'Silence used for dramatic effect'], 1, 'Non-diegetic sound is added for the audience, such as background music or a narrator’s voice-over. Characters within the story cannot hear it.'),
                fill('xq-p16-media-language-p2', 'In semiotics, the physical form a sign takes, such as a word, image or sound, is called the [[1]].', [['signifier']], 'The signifier is the form of the sign. The signified is the idea or meaning it brings to mind, and together they make a sign.'),
                tf('xq-p16-media-language-p3', 'A low-angle shot tends to make a character look powerful.', true, 'Looking up at a character makes them appear larger and dominant, often suggesting power or threat.'),
              ],
            }),
            pg('p16-media-language-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-media-language-q1', 'Which of Barthes’ codes sets up a mystery that keeps the audience watching for the answer?', ['Proairetic (action) code', 'Hermeneutic (enigma) code', 'Symbolic code', 'Cultural code'], 1, 'The hermeneutic or enigma code plants puzzles and questions, such as who committed a crime, so the audience keeps watching for the answers.'),
                match('xq-p16-media-language-q2', 'Match each camera shot to what it usually shows.', ['Extreme close-up', 'Long shot', 'High-angle shot'], ['A character seen from above, often looking small or vulnerable', 'A small detail such as an eye or a hand', 'A full body or a wide view of the setting'], [1, 2, 0], 'An extreme close-up shows a single detail. A long shot shows the whole figure or setting. A high-angle shot looks down on a character, often making them seem weak or small.'),
                fill('xq-p16-media-language-q3', 'Hall’s reception theory says audiences can take a preferred, negotiated or [[1]] reading of a media text.', [['oppositional']], 'An oppositional reading rejects the meaning the text prefers. A negotiated reading accepts parts and questions others.'),
              ],
              blocks: [key('Media language, semiotics and representation shape meaning, and audiences can read a text in preferred, negotiated or oppositional ways.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Media language, representation and meaning',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-media-language-c1', 'What does mise-en-scène mean?', ['The editing together of shots', 'Everything placed in front of the camera: set, costume, props, lighting and performance', 'The music used in the scene', 'The movement of the camera'], 1, 'Mise-en-scène covers everything in the frame: set, costume, props, lighting, colour, make-up and the positioning and performance of figures.'),
          multi('xq-p16-media-language-c2', 'Which of these are elements of media language you can analyse in a film trailer?', ['Camera shots and angles', 'Sound and music', 'Editing pace and transitions', 'The box office takings of the film'], [0, 1, 2], 'Shots, sound and editing are all media language that shape meaning. Box office takings are industry data, not media language.'),
          fill('xq-p16-media-language-c3', 'Sound that comes from a source in the scene that characters can hear, such as dialogue, is called [[1]] sound.', [['diegetic']], 'Diegetic sound exists in the world of the text. Non-diegetic sound, like a soundtrack, is added for the audience only.'),
          tf('xq-p16-media-language-c4', 'For Stuart Hall, stereotyping is a harmless way to describe groups and has no relation to power.', false, 'Hall argued that stereotyping is a form of power: it fixes groups into a few simplified traits and reinforces differences between insiders and outsiders.'),
        ],
      },
      booster: [
        mcq('xq-p16-media-language-b1', 'Which lighting style uses strong contrast and deep shadows, often to create tension?', ['High-key lighting', 'Low-key lighting', 'Flat lighting', 'Natural daylight'], 1, 'Low-key lighting uses shadows and strong contrast, which is often used in thrillers and horror to create tension and mystery.'),
        fill('xq-p16-media-language-b2', 'In semiotics, the idea or meaning that a sign brings to mind is called the [[1]].', [['signified']], 'The signified is the concept or meaning, while the signifier is the form the sign takes.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-media',
    topic: {
      id: 'p16-media-industries',
      title: 'Media industries and critical perspectives',
      strand: 'Media contexts',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Ownership, funding and regulation of media industries, globalisation, and pluralist, Marxist and postmodern perspectives.',
      objectives: ['Explain media industries, ownership and global media.'],
      lessons: [
        {
          id: 'xl-p16-media-industries',
          title: 'Who owns the media?',
          subtitle: 'Industries, power, regulation and audiences',
          objective: 'Explain how ownership, funding and regulation shape media products, and compare critical perspectives on media power.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Conglomerate', meaning: 'A large company that owns many smaller media companies across different platforms and countries.' },
            { term: 'Synergy', meaning: 'When linked products promote each other, such as a film, its soundtrack and a spin-off game.' },
            { term: 'Hegemony', meaning: 'When the ideas of powerful groups come to be accepted as normal common sense by most people.' },
          ],
          flashcards: [
            fc('What is vertical integration?', 'One company owns firms at several stages of production, distribution and exhibition.'),
            fc('What is hyperreality in postmodern theory?', 'A state where media images and simulations feel more real than real life.'),
          ],
          pages: [
            pg('p16-media-industries-1', 'teach', 'Ownership, money and rules', {
              tutorLine: 'Media texts are made by businesses and public bodies. To understand them, follow the money and the rules.',
              blocks: [
                p('Media industries produce, distribute and exhibit texts. Many are owned by large **conglomerates** with interests in film, television, publishing, music and digital platforms. Ownership shapes what gets made and how it is promoted.'),
                ul(['Horizontal integration: a company buys other companies at the same stage or in other media, widening its reach.', 'Vertical integration: a company owns production, distribution and exhibition, so it controls more of the chain.', 'Synergy: linked products promote each other, such as a film, its soundtrack, its video game and a theme park ride.', 'Concentration of ownership: a few companies control a large share of the market, which can reduce the range of voices.']),
                table(['Funding model', 'Example', 'Key idea'], [
                  ['Public service', 'The BBC, funded mainly by the television licence fee', 'Must inform, educate and entertain all audiences, not chase profit alone'],
                  ['Advertising', 'Commercial television and most websites', 'Audiences are sold to advertisers, so reach and targeting matter'],
                  ['Subscription', 'Streaming services and pay-TV', 'Income comes from monthly fees, so keeping subscribers happy matters'],
                  ['Other', 'Cinema tickets, crowdfunding, merchandise', 'Income can come directly from audiences or fans'],
                ]),
                key('UK regulation: Ofcom regulates broadcasting and telecommunications; IPSO and Impress regulate the press; the BBFC classifies films.', 'Regulation'),
                p('Critical perspectives disagree about power. **Pluralists** argue that media serve audiences and offer many choices, checking those in power. **Marxist** and political economy approaches argue that owners shape content to protect their interests; Gramsci’s idea of **hegemony** explains how these ideas become common sense. **Postmodernists** such as Baudrillard argue that media images can feel more real than reality (**hyperreality**). Globalisation spreads mostly Anglo-American content, which critics call cultural imperialism, while theorists such as Jenkins see audiences as **prosumers** who also create media in a participatory culture.'),
                tip('Use examples to support each perspective, but also note its limits. For example, pluralists point to audience choice, Marxists reply that ownership still sets the limits of that choice.', 'Exam tip'),
              ],
            }),
            pg('p16-media-industries-2', 'example', 'Worked examples', {
              blocks: [
                eg('Explain how a conglomerate benefits from synergy.', ['A conglomerate owns a film studio, a music label and a streaming platform.', 'The studio releases a blockbuster film.', 'The label releases the soundtrack and the streaming platform promotes both.', 'Each product advertises the others, raising overall profit and reach.'], 'Synergy lets linked products in one conglomerate promote each other.'),
                eg('Compare pluralist and Marxist views of news ownership.', ['Pluralist view: many news outlets compete for readers, so they must reflect a range of views.', 'Marxist view: owners and advertisers set limits, so news tends to protect wealthy interests.', 'Evidence for pluralists: a wide choice of newspapers, websites and social media voices.', 'Evidence for Marxists: similar owner-friendly framing across outlets owned by the same group.'], 'Theories are lenses: use evidence to weigh how well each explains a media example.'),
                tip('When you name a theorist, add one sentence: what the theorist claims and how it applies to your example.', 'Exam tip'),
              ],
            }),
            pg('p16-media-industries-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-media-industries-p1', 'What is vertical integration?', ['One company owning two rival newspapers', 'A company owning firms at several stages of production, distribution and exhibition', 'Two companies sharing a logo', 'A government body regulating broadcasting'], 1, 'Vertical integration means one company owns firms at more than one stage of the chain, such as production, distribution and exhibition.'),
                fill('xq-p16-media-industries-p2', 'When a company uses one product, such as a film, to promote another, such as its soundtrack or spin-off game, this is called [[1]].', [['synergy', 'synergies']], 'Synergy is the combined promotion of linked products, often owned by the same conglomerate.'),
                tf('xq-p16-media-industries-p3', 'The BBC is a public service broadcaster funded mainly by the television licence fee.', true, 'The BBC is a public service broadcaster with a remit to inform, educate and entertain. Its main income is the television licence fee paid by households.'),
              ],
            }),
            pg('p16-media-industries-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-media-industries-q1', 'Which UK body regulates television and radio broadcasting and telecommunications?', ['BBFC', 'IPSO', 'Ofcom', 'Impress'], 2, 'Ofcom is the communications regulator for UK broadcasting and telecoms. The BBFC classifies films, while IPSO and Impress regulate the press.'),
                match('xq-p16-media-industries-q2', 'Match each perspective to its main claim about media ownership.', ['Pluralist view', 'Marxist view', 'Postmodern view'], ['Media owned by powerful companies tends to spread the ideas that suit the owners', 'In a media-saturated world the line between real events and media images blurs', 'Media ownership matters less than the variety of voices and choices available to audiences'], [2, 0, 1], 'Pluralists stress variety and audience choice. Marxists stress that owners shape content in their own interests. Postmodernists stress hyperreality and blurred boundaries between media and reality.'),
                fill('xq-p16-media-industries-q3', 'Henry Jenkins uses the term [[1]] culture to describe how audiences and fans also produce and share their own media content.', [['participatory']], 'Participatory culture describes audiences who do not only consume media but also create and share content, such as fan videos and remixes.'),
              ],
              blocks: [key('Ownership, funding and regulation shape media products; pluralist, Marxist and postmodern perspectives disagree about how much power owners and audiences hold.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Media industries and critical perspectives',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-media-industries-c1', 'What is a conglomerate?', ['A small independent film studio', 'A large company that owns many media companies across different platforms', 'A regulator that fines broadcasters', 'A type of social media platform'], 1, 'A conglomerate is a large parent company that owns many smaller companies in different media and markets.'),
          multi('xq-p16-media-industries-c2', 'Which of these are ways that media organisations are funded?', ['Advertising', 'Subscription fees', 'The television licence fee', 'Court fines'], [0, 1, 2], 'Advertising, subscriptions and the licence fee all fund media organisations. Court fines are penalties, not a regular source of income.'),
          fill('xq-p16-media-industries-c3', 'Along with IPSO, the press regulator [[1]] was recognised under a Royal Charter to oversee newspapers and magazines.', [['impress']], 'IPSO is the main press regulator and Impress is the other recognised regulator for the press in the UK.'),
          tf('xq-p16-media-industries-c4', 'Hyperreality is the postmodern idea that media images and simulations can feel more real than real life.', true, 'Baudrillard argued that media simulations can replace our sense of reality, so copies feel more real than the original.'),
        ],
      },
      booster: [
        mcq('xq-p16-media-industries-b1', 'What is meant by a prosumer?', ['A consumer who does not use social media', 'A person who both consumes and produces media content', 'A company that owns newspapers and TV channels', 'A regulator of news websites'], 1, 'A prosumer is a producer and consumer at once, for example a social media user who watches videos and also uploads their own.'),
        fill('xq-p16-media-industries-b2', 'Under Marxist theory, the dominance of ruling-class ideas, accepted as common sense, is called [[1]].', [['hegemony']], 'Gramsci used hegemony to describe how powerful groups keep control partly by making their ideas seem like ordinary common sense.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-media',
    topic: {
      id: 'p16-media-production',
      title: 'Cross-media production',
      strand: 'Production',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan, produce and evaluate a cross-media package for a set brief, from research and planning tools to audience testing.',
      objectives: ['Create a cross-media production in response to a brief.'],
      lessons: [
        {
          id: 'xl-p16-media-production',
          title: 'From brief to launch',
          subtitle: 'Planning and producing a cross-media package',
          objective: 'Respond to a media brief with research, planning, a consistent house style and audience testing across linked products.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Brief', meaning: 'The set of instructions from a client or exam board that states what the production must include and who it is for.' },
            { term: 'House style', meaning: 'The consistent look and voice of a brand: colours, fonts, logo use, tone and layout rules.' },
            { term: 'Cross-media', meaning: 'A package of linked products on different platforms, such as a video, a website and social media posts.' },
          ],
          flashcards: [
            fc('What is a storyboard?', 'A shot-by-shot sketch or outline planning the visuals and sound of a video sequence.'),
            fc('What is a flat plan?', 'A page-by-page layout sketch of a print product showing where text, images and adverts will go.'),
          ],
          pages: [
            pg('p16-media-production-1', 'teach', 'Planning a cross-media package', {
              tutorLine: 'Every strong production starts with the brief. Read it closely, then plan how each product will work on its own and together.',
              blocks: [
                p('A **cross-media production** answers a set **brief** with several linked products, for example a music video with a website and social media posts, or a film marketing package with a trailer, poster and website. Each product must fit its own platform, yet all of them must feel like one brand.'),
                ol(['Read the brief: note the required products, target audience, genre, representation points and technical constraints.', 'Write a statement of aims: what you will make, who it is for, how it meets the brief and what meanings you want to communicate.', 'Research: study audience needs, genre conventions and existing products to find a gap or an angle.', 'Plan each product with the right tools: storyboard and shot list for video, flat plan for print, wireframe for web, moodboard and style guide for the look.', 'Produce, test drafts with target audience members, then revise and evaluate.']),
                table(['Planning tool', 'Used for'], [
                  ['Storyboard', 'Sketching each shot, camera angle and sound cue for a video'],
                  ['Shot list', 'Listing every shot to film, with location, framing and notes'],
                  ['Flat plan', 'Sketching page-by-page layout for a magazine or newspaper'],
                  ['Wireframe', 'Outlining the layout and links of a web page or app screen'],
                  ['Style guide', 'Setting colours, fonts and logo rules so all products match'],
                ]),
                key('Convergence means media platforms increasingly overlap, so a campaign can spread one story across video, print, web and social media at the same time.', 'Convergence'),
                tip('A common mistake is copying the same content onto every platform. Adapt the content to each platform’s conventions while keeping a consistent house style.', 'Exam tip'),
              ],
            }),
            pg('p16-media-production-2', 'example', 'Worked examples', {
              blocks: [
                eg('Plan a cross-media package for a new youth drama series.', ['Trailer: a 60-second video that introduces the main character and ends on an enigma.', 'Website: home page with a short synopsis, character profiles and an episode guide.', 'Social media: teaser images, short vertical clips and a hashtag for viewers to follow.', 'House style: the same title font, colour palette and logo appear in all three products.'], 'Three products, each suited to its platform, sharing one clear brand identity.'),
                eg('Use audience feedback to improve a rough cut.', ['Show the draft video to five people in the target audience.', 'Ask: was the story clear? Which section felt slow?', 'Feedback: the opening was confusing and the middle dragged.', 'Revision: add a short establishing shot and trim 15 seconds from the middle, then test again.'], 'Testing turns audience feedback into specific, planned changes.'),
                tip('Quote real feedback in your evaluation and explain what you changed because of it.', 'Evidence'),
              ],
            }),
            pg('p16-media-production-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-media-production-p1', 'What is a statement of aims?', ['A list of camera settings', 'A short document explaining what you will produce, who it targets and how it will meet the brief', 'The final evaluation of the product', 'A copyright licence'], 1, 'A statement of aims sets out the intended products, the target audience, how the brief will be met and the meanings you plan to create.'),
                tf('xq-p16-media-production-p2', 'A flat plan is a rough layout of the pages of a print product, showing where text and images will go.', true, 'A flat plan sketches each page of a print product, such as a magazine, to plan the position of articles, headlines and images.'),
                fill('xq-p16-media-production-p3', 'A [[1]] is a shot-by-shot drawing or outline used to plan the visuals and sound of a video sequence.', [['storyboard']], 'A storyboard sketches each shot in order, often noting camera angles, action and sound for each frame.'),
              ],
            }),
            pg('p16-media-production-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-media-production-q1', 'Why should a cross-media production keep a consistent house style across its products?', ['To make the budget bigger', 'So audiences can recognise the same brand across different platforms', 'To avoid planning any images', 'To make every product look completely different'], 1, 'A consistent house style, using the same colours, fonts and logo, helps audiences link the products together and recognise the brand.'),
                match('xq-p16-media-production-q2', 'Match each planning tool to its job.', ['Flat plan', 'Wireframe', 'Moodboard'], ['A simple outline of a web page or app screen layout', 'A page-by-page layout sketch of a magazine or newspaper', 'A collection of images, colours and textures showing the intended look and feel'], [1, 0, 2], 'A flat plan lays out print pages. A wireframe outlines a web page or app screen. A moodboard gathers visual ideas for the style.'),
                fill('xq-p16-media-production-q3', 'When one brand or story appears across several media platforms, such as a film trailer, poster and website, it is called a [[1]] campaign.', [['cross-media', 'cross media', 'crossmedia']], 'A cross-media campaign spreads linked products across several platforms to reach audiences in different ways.'),
              ],
              blocks: [key('Research the brief and audience, plan with the right tools, keep one house style across platforms, and test drafts with real audience feedback.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Cross-media production',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-media-production-c1', 'What is the main purpose of testing a rough cut or draft with the target audience?', ['To find out whether they understand and enjoy the product so you can improve it', 'To make the product cost more', 'To avoid writing a statement of aims', 'To copy their ideas exactly'], 0, 'Audience testing shows whether the intended meanings and appeal work, giving evidence for specific improvements before the final version.'),
          multi('xq-p16-media-production-c2', 'Which of these are important parts of evaluating a media production?', ['Explaining how the product meets the brief and its audience', 'Identifying weaker sections and suggesting how they could be improved', 'Describing your skills development and use of techniques', 'Listing the names of every media company in the UK'], [0, 1, 2], 'Evaluation judges the product against the brief, notes weaknesses with improvements, and reflects on skills and techniques. A list of media companies is irrelevant.'),
          fill('xq-p16-media-production-c3', 'A [[1]] is a short set of written instructions from a client or exam board that the media production must respond to.', [['brief']], 'The brief sets out what the production must include, who it is for and any constraints. All planning should respond to it.'),
          tf('xq-p16-media-production-c4', 'The same content should be copied word for word to every platform in a cross-media production.', false, 'Each platform has its own conventions, so content should be adapted, such as short vertical clips for social media and full pages for print, while keeping a consistent house style.'),
        ],
      },
      booster: [
        mcq('xq-p16-media-production-b1', 'Which tool helps a photographer or camera operator list every shot needed for a shoot?', ['Flat plan', 'Shot list', 'Wireframe', 'Moodboard'], 1, 'A shot list records each shot to capture, often with location, framing and notes, so nothing is missed on the shoot.'),
        fill('xq-p16-media-production-b2', 'A [[1]] guide sets out the colours, fonts and logo rules a brand uses so its products look consistent.', [['style']], 'A style guide keeps colours, fonts and logo use consistent across every product in a campaign.'),
      ],
    },
  },
];
