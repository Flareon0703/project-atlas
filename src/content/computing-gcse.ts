import { code, compare, course, eg, fc, fill, key, mcq, num, ol, order, p, pg, REVIEW_DATE, table, tf, tip, ul, warn, written } from './builders';
import type { Course } from './types';

const SPECS = ['ocr-gcse-computing', 'aqa-gcse-computing', 'edexcel-gcse-computing'];
const SPEC_REFS = (ocr: string, aqa: string, edexcel: string) => ({ 'ocr-gcse-computing': ocr, 'aqa-gcse-computing': aqa, 'edexcel-gcse-computing': edexcel });

export const engKs4Computing: Course = course({
  id: 'eng-ks4-computing',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'computing',
  title: 'GCSE Computer Science',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Algorithms and Python programming fundamentals, mapped to OCR (J277), AQA (8525) and Pearson Edexcel (1CP2).',
  tutorId: 'byte',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-computer-science-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'gcse-algorithms-python',
      title: 'Algorithms and Python foundations',
      strand: 'Computational thinking, algorithms and programming',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on algorithms, flowcharts, sequence, selection and iteration, and writing your first Python programs with input, output and variables.',
      objectives: [
        'Understand what an algorithm is and describe algorithms using flowcharts and pseudocode.',
        'Use the three basic programming constructs: sequence, selection and iteration.',
        'Write and trace simple Python programs using print, input, variables and data types.',
      ],
      skills: ['Computational thinking', 'Writing pseudocode', 'Reading and tracing code', 'Debugging'],
      specRefs: SPEC_REFS('2.1 Algorithms; 2.2 Programming fundamentals', '3.1 Fundamentals of algorithms; 3.2 Programming', 'Topic 1 Computational thinking; Topic 2 Programming'),
      lessons: [
        {
          id: 'gcse-algorithms',
          title: 'Algorithms and flowcharts',
          subtitle: 'Clear steps for solving problems',
          objective: 'Describe algorithms using sequence, selection and iteration, and represent them with flowcharts and pseudocode.',
          minutes: 9,
          tutorId: 'byte',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A sequence of clear steps that solves a problem or completes a task.' },
            { term: 'Pseudocode', meaning: 'A way of writing algorithms using structured English-like statements that are not tied to one programming language.' },
            { term: 'Sequence', meaning: 'Steps carried out one after another, in order.' },
            { term: 'Selection', meaning: 'Choosing between paths using a condition, such as IF … THEN … ELSE.' },
            { term: 'Iteration', meaning: 'Repeating steps using a loop.' },
          ],
          flashcards: [fc('What are the three basic programming constructs?', 'Sequence, selection and iteration.'), fc('Which flowchart symbol shows a decision?', 'A diamond.'), fc('What is an algorithm?', 'A sequence of clear steps that solves a problem.')],
          pages: [
            pg('co1-p1', 'teach', 'What is an algorithm?', {
              tutorLine: 'Hey, I’m Byte! An algorithm is just a clear set of steps. Computers follow them exactly, so they must be precise.',
              blocks: [
                p('An **algorithm** is a sequence of clear steps that solves a problem. Recipes, directions and computer programs are all algorithms. A computer carries out algorithms exactly as written, so every step must be unambiguous.'),
                p('Every algorithm is built from three basic constructs:'),
                table(['Construct', 'Meaning', 'Example'], [['Sequence', 'Steps in order, one after another', 'Ask for a number, then double it, then print it'], ['Selection', 'Choose between options using a condition', 'IF score > 50 THEN print "pass" ELSE print "try again"'], ['Iteration', 'Repeat steps (a loop)', 'WHILE there are cards left, turn over the next card']]),
                table(['Flowchart symbol', 'Shape', 'What it means'], [['Terminator', 'Oval', 'Start or stop'], ['Input / output', 'Parallelogram', 'Get data in or show data out'], ['Process', 'Rectangle', 'Carry out a step or calculation'], ['Decision', 'Diamond', 'Ask a yes/no question; two arrows leave it']]),
                key('Sequence, selection and iteration are the three building blocks of every algorithm.', 'Remember'),
              ],
            }),
            pg('co1-p2', 'example', 'An algorithm in pseudocode', {
              blocks: [
                eg('Check whether a number is even', [
                  'INPUT number',
                  'IF number MOD 2 = 0 THEN',
                  '    OUTPUT "Even"',
                  'ELSE',
                  '    OUTPUT "Odd"',
                  'ENDIF',
                ], 'MOD gives the remainder after division. If the remainder is 0, the number is even.'),
                code('INPUT number\nIF number MOD 2 = 0 THEN\n    OUTPUT "Even"\nELSE\n    OUTPUT "Odd"\nENDIF', 'The same algorithm as pseudocode. Notice the selection (IF … ELSE).'),
                eg('A loop: adding up 1 to 5', ['total ← 0', 'FOR n FROM 1 TO 5: total ← total + n', 'OUTPUT total'], 'The loop repeats the addition 5 times. Iteration!'),
                tip('Trace an algorithm by writing down the value of each variable after every step. This is how you check whether it works.', 'Exam tip'),
              ],
            }),
            pg('co1-p3', 'practice', 'Your turn', {
              questions: [
                mcq('co1-p1q', 'Which symbol represents a decision in a flowchart?', ['A diamond', 'A rectangle', 'An oval', 'A parallelogram'], 0, 'A diamond is a decision: a question with yes/no outcomes.'),
                mcq('co1-p2q', 'Which programming construct repeats steps?', ['Iteration', 'Sequence', 'Selection', 'Assignment'], 0, 'Iteration means repetition, using a loop.'),
                order('co1-p3q', 'Put these steps in the correct order to make a jam sandwich.', ['Spread butter on the bread', 'Take two slices of bread', 'Put the slices together', 'Spread jam on one slice'], [1, 0, 3, 2], 'Take two slices, spread butter, spread jam, then put the slices together. The order matters in an algorithm.'),
              ],
            }),
            pg('co1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('co1-q1', 'In pseudocode, INPUT gets data from the user.', true, 'INPUT reads data into the algorithm from the user.'),
                mcq('co1-q2', 'What does a parallelogram represent in a flowchart?', ['Input or output', 'Start or stop', 'A process', 'A decision'], 0, 'A parallelogram shows data going in (input) or coming out (output).'),
              ],
              blocks: [key('Algorithms use sequence, selection and iteration. Flowcharts and pseudocode are two ways to describe them.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-python-basics',
          title: 'Python essentials: input, output and variables',
          subtitle: 'Your first programs',
          objective: 'Write, trace and debug simple Python programs that use print, input, variables and integer conversion.',
          minutes: 10,
          tutorId: 'byte',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Variable', meaning: 'A named store in a program that holds a value which can change.' },
            { term: 'String', meaning: 'A sequence of characters (text) in quotes, such as "Hello".' },
            { term: 'Integer', meaning: 'A whole number, such as 7 or −3.' },
            { term: 'Syntax error', meaning: 'A mistake in the rules of the language, so the program will not run.' },
          ],
          flashcards: [fc('What does input() return?', 'A string (text), even if the user types digits.'), fc('How do you convert text to a whole number in Python?', 'int(text)'), fc('What is the output of print("2" + "3")?', '23 — the strings are joined together.')],
          pages: [
            pg('co2-p1', 'teach', 'Printing, input and variables', {
              tutorLine: 'Time to write real code. We will start with three tools: print, input and variables.',
              blocks: [
                p('A **program** is an algorithm written in a programming language such as Python. The computer runs (executes) the lines from top to bottom.'),
                code('# Ask for a name and greet the user\nname = input("What is your name? ")\nprint("Hello, " + name + "!")', 'input() asks the user a question and returns their answer as a string. We store it in the variable name.'),
                ul(['**print(...)** shows a value on the screen.', '**input(...)** asks the user for text and returns it as a string.', '**variable = value** stores a value under a name so you can use it later.', '**int(...)** converts a string that contains digits into a whole number.']),
                code('age = int(input("How old are you? "))\nprint("Next year you will be", age + 1)', 'Without int(), age would be a string, and "12" + 1 would cause an error.'),
                key('input() always gives you a string. Use int() to turn it into a whole number before doing arithmetic.', 'Key rule'),
              ],
            }),
            pg('co2-p2', 'example', 'Joining or adding?', {
              blocks: [
                p('The **+** symbol does different things depending on the data types. With two strings it joins them together (concatenation). With two numbers it adds them.'),
                code('print("2" + "3")   # 23\nprint(2 + 3)       # 5\nprint(int("2") + 3)  # 5', 'Joining text or adding numbers — the data type matters!'),
                eg('Trace this program', ['x = 5', 'x = x + 2', 'print(x)', 'Start: x is 5. Then x becomes 5 + 2 = 7. print(x) outputs 7.'], 'Output: 7'),
                warn('print("2" + 3) causes a TypeError, because you cannot join a string and an integer. Convert one of them first: print("2" + str(3)).', 'Common error'),
                tip('A logic error is when the program runs but gives the wrong answer. Check your code line by line with a trace table.', 'Debugging tip'),
              ],
            }),
            pg('co2-p3', 'practice', 'Your turn', {
              questions: [
                mcq('co2-p1q', 'What is the output of this program? x = 5; x = x + 2; print(x)', ['7', '52', '5', '2'], 0, 'x starts at 5, then becomes 5 + 2 = 7, so print(x) outputs 7.'),
                mcq('co2-p2q', 'What is the output of print("2" + "3")?', ['23', '5', '"23"', 'An error'], 0, 'Both "2" and "3" are strings, so + joins them: 23.'),
                fill('co2-p3q', 'To convert text into a whole number, use the [[1]]() function.', [['int', 'integer']], 'int("7") converts the string "7" into the integer 7.'),
                mcq('co2-p4q', 'Which line correctly stores a whole number typed by the user in the variable age?', ['age = int(input("Age? "))', 'age = input("Age? ")', 'input(age = int())', 'age = print(input())'], 0, 'input() returns a string, so int() is needed to turn it into a whole number.'),
              ],
            }),
            pg('co2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('co2-q1', 'input() always returns a string (text).', true, 'Even if the user types digits, input() returns them as a string. Use int() or float() to convert.'),
                written('co2-q2', 'Describe the difference between a syntax error and a logic error.', 2, [
                  { text: 'A syntax error breaks the rules of the language, so the program will not run.', accepted: ['syntax', 'rules', 'will not run', 'won’t run', 'won\'t run', 'cannot run', 'does not run', 'error message'] },
                  { text: 'A logic error means the program runs but produces the wrong output.', accepted: ['logic', 'wrong output', 'incorrect output', 'wrong result', 'wrong answer', 'runs but'] },
                ], 'A syntax error breaks the grammar rules of the language, so the program cannot run at all. A logic error means the program runs but produces the wrong output because the steps or calculation are wrong.', 'Say what happens when the program runs for each type of error.', { hint: 'One stops the program; the other lets it run with the wrong result.' }),
              ],
              blocks: [key('print shows output, input gets text, variables store values, int() converts text to a whole number. + joins strings or adds numbers.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Algorithms and Python checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('bccp-1', 'Which of these is the best definition of an algorithm?', ['A sequence of clear steps that solves a problem', 'A programming language', 'A type of computer', 'A variable that stores text'], 0, 'An algorithm is a sequence of clear steps that solves a problem or completes a task.'),
          mcq('bccp-2', 'Which construct means choosing between options using a condition?', ['Selection', 'Sequence', 'Iteration', 'Concatenation'], 0, 'Selection chooses a path using a condition such as IF … THEN … ELSE.'),
          fill('bccp-3', 'In a flowchart, a decision is shown by a [[1]].', [['diamond']], 'A diamond shows a decision with two possible outcomes.'),
          mcq('bccp-4', 'What is the output of print(3 + 4)?', ['7', '34', '3 + 4', 'An error'], 0, '3 and 4 are integers, so + adds them: 7.'),
          mcq('bccp-5', 'What is the output of print("3" + "4")?', ['34', '7', '"34"', 'An error'], 0, 'Both are strings, so they are joined: 34.'),
          num('bccp-6', 'What is the final value of x? x = 10; x = x - 3; x = x * 2', 14, '10 − 3 = 7, then 7 × 2 = 14.', { hint: 'Work through one line at a time.' }),
          fill('bccp-7', 'To turn a string such as "8" into a whole number, use [[1]]("8").', [['int']], 'int("8") returns the integer 8.'),
          written('bccp-8', 'Explain why int() is needed in the line age = int(input("Age? ")) when you want to add 1 to the answer.', 2, [
            { text: 'input() returns the user’s answer as a string (text).', accepted: ['string', 'text'] },
            { text: 'int() converts the string to a whole number so that + 1 adds numerically instead of causing an error.', accepted: ['whole number', 'integer', 'add', 'arithmetic', 'error', 'number'] },
          ], 'input() always returns a string, even when the user types digits. int() converts that string into a whole number so that adding 1 works as arithmetic; without it, the program would try to join text and a number and cause an error.', 'Mention the data type returned by input() and what int() does.'),
        ],
      },
      booster: [
        mcq('bcb-1', 'Which function shows text on the screen in Python?', ['print()', 'input()', 'int()', 'string()'], 0, 'print() outputs a value.'),
        fill('bcb-2', 'The three basic constructs are sequence, selection and [[1]].', [['iteration', 'repetition', 'loops']], 'Iteration means repeating steps using a loop.'),
        mcq('bcb-3', 'In a flowchart, which shape shows a process?', ['A rectangle', 'An oval', 'A diamond', 'A parallelogram'], 0, 'A rectangle represents a process or step.'),
        num('bcb-4', 'What is the output of x = 4; print(x + 1)?', 5, '4 + 1 = 5.'),
      ],
    },
    {
      id: 'gcse-computer-systems',
      title: 'Computer systems, networks and security',
      strand: 'Computer systems and networks',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on how a computer works inside, how devices connect in networks, and how data is kept safe from online threats.',
      objectives: [
        'Describe the role of the CPU, memory and storage, and explain the fetch–decode–execute cycle.',
        'Explain how CPU design affects performance and choose suitable storage for a purpose.',
        'Compare wired and wireless networks and explain the purpose of common network hardware and protocols.',
        'Identify common cybersecurity threats and describe ways to prevent them.',
      ],
      skills: ['Explaining system architecture', 'Choosing storage for a purpose', 'Comparing network types', 'Recommending security controls'],
      specRefs: SPEC_REFS('1.1–1.6 Computer systems and networks; 1.4 Network security', '3.3–3.8 Fundamentals of data representation and computer systems; 3.4 Networks', 'Topic 3 Computers; Topic 4 Networks; Topic 5 Issues and impacts'),
      lessons: [
        {
          id: 'gcse-systems-hardware',
          title: 'Inside a computer: CPU, memory and storage',
          subtitle: 'The fetch–decode–execute cycle and the memory hierarchy',
          objective: 'Describe the parts of the CPU, the fetch–decode–execute cycle, the difference between RAM, ROM and storage, and units of data.',
          minutes: 10,
          tutorId: 'byte',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'CPU', meaning: 'Central processing unit — the part of a computer that fetches, decodes and executes instructions.' },
            { term: 'ALU', meaning: 'Arithmetic logic unit — the part of the CPU that carries out calculations and logic comparisons.' },
            { term: 'Register', meaning: 'Very small, very fast storage inside the CPU that holds the data being worked on right now.' },
            { term: 'Volatile', meaning: 'Loses its contents when the power is turned off, as RAM does.' },
          ],
          flashcards: [fc('What is the order of the fetch–decode–execute cycle?', 'Fetch the instruction, decode it, then execute it.'), fc('Which is faster: cache or RAM?', 'Cache — it is small, fast memory inside the CPU.'), fc('How many bits are in a byte?', '8 bits.')],
          pages: [
            pg('gcs-sys1-p1', 'teach', 'The CPU and the fetch–decode–execute cycle', {
              tutorLine: 'Hi, I’m Byte! Let’s open the case and see how the CPU, memory and storage work together.',
              blocks: [
                p('The **CPU (central processing unit)** carries out the instructions of a program. It contains the **control unit** (which directs the flow of data), the **ALU (arithmetic logic unit)** (which does calculations and compares values) and **registers** (tiny, very fast stores inside the CPU).'),
                p('The CPU repeats the **fetch–decode–execute cycle** for every instruction:'),
                ol(['**Fetch:** the next instruction is copied from main memory (RAM) into the CPU, using the address held in the program counter.', '**Decode:** the control unit works out what the instruction means.', '**Execute:** the ALU or another part carries out the instruction; the result is stored in a register or written back to memory.']),
                p('CPU performance depends on three main factors: **clock speed** (how many cycles per second, measured in GHz), the number of **cores** (each core can process instructions), and the size of the **cache** (fast memory inside the CPU that holds frequently used data).'),
                table(['Type of memory', 'Volatile?', 'What it holds'], [['Registers', 'Yes', 'The data being worked on right now'], ['Cache', 'Yes', 'Frequently used instructions and data, close to the cores'], ['RAM', 'Yes', 'Programs and data currently in use'], ['ROM', 'No', 'Fixed start-up instructions (the bootstrap)']]),
                p('**Secondary storage** keeps data when the power is off. **Magnetic** hard drives (HDD) give a lot of space for the money but have moving parts. **Optical** discs are cheap and portable. **Flash** memory (SSDs, SD cards, USB sticks) is fast and has no moving parts.'),
                p('Data is measured in **bits** (0 or 1) and **bytes** (8 bits). 1 KiB = 1024 bytes, 1 MiB = 1024 KiB, 1 GiB = 1024 MiB, 1 TiB = 1024 GiB.'),
                key('RAM is volatile, so it loses its contents when the power is off. ROM and secondary storage are non-volatile and keep their contents.', 'Remember'),
              ],
            }),
            pg('gcs-sys1-p2', 'example', 'Choosing the right storage and doing the maths', {
              blocks: [
                eg('Choosing storage for a school film project', ['The films are large and are edited on a laptop, then kept for years.', 'Working files: an SSD, because it is fast and silent.', 'Long-term backup: an external magnetic hard drive, because it is cheap per terabyte.', 'Sharing with parents: the school network or a USB flash drive.'], 'Match each job to speed, cost per GB and portability.'),
                eg('Working out how many photos fit on a card', ['Each photo is 2 MiB. The card holds 1 GiB.', '1 GiB = 1024 MiB.', '1024 ÷ 2 = 512.'], '512 photos'),
                tip('If a question says “state one factor”, name it. If it says “explain”, say what the factor does — for example, “more cores let the CPU run more instructions at the same time, so performance increases”.', 'Exam tip'),
              ],
            }),
            pg('gcs-sys1-p3', 'practice', 'Your turn', {
              questions: [
                mcq('gcs-sys1-p1q', 'Which part of the CPU carries out calculations and logic comparisons?', ['The ALU', 'The control unit', 'The program counter', 'The bootstrapping ROM'], 0, 'The arithmetic logic unit (ALU) performs calculations and logical comparisons.'),
                order('gcs-sys1-p2q', 'Put the stages of the cycle in the correct order.', ['Fetch the next instruction from memory', 'Decode the instruction', 'Execute the instruction'], [0, 1, 2], 'The CPU fetches, then decodes, then executes each instruction.'),
                fill('gcs-sys1-p3q', 'RAM is [[1]], which means it loses its contents when the power is turned off.', [['volatile']], 'Volatile memory needs power to keep its contents.'),
                mcq('gcs-sys1-p4q', 'A college needs to back up 4 TB of video as cheaply as possible. Which storage is most suitable?', ['A magnetic hard drive', 'A CPU register', 'A ROM chip', 'A 2 GB SD card'], 0, 'Magnetic hard drives offer large capacity at a low cost per gigabyte.'),
              ],
            }),
            pg('gcs-sys1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('gcs-sys1-q1', 'Adding more cores can let a CPU carry out more instructions at the same time.', true, 'Each core can process instructions, so more cores allow more work at the same time.'),
                mcq('gcs-sys1-q2', 'Which memory contains the fixed start-up instructions (the bootstrap)?', ['ROM', 'RAM', 'Cache', 'A hard drive'], 0, 'ROM is non-volatile and holds the bootstrap instructions.'),
                fill('gcs-sys1-q3', '1 KiB is equal to [[1]] bytes.', [['1024']], '1 KiB = 2^10 bytes = 1024 bytes.'),
              ],
              blocks: [key('CPU: fetch, decode, execute. RAM is volatile; ROM and storage are non-volatile. Performance depends on clock speed, cores and cache.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-networks-security',
          title: 'Networks, protocols and cybersecurity',
          subtitle: 'How devices connect and how to keep them safe',
          objective: 'Compare wired and wireless networks, describe common network hardware and protocols, and identify threats and prevention methods.',
          minutes: 10,
          tutorId: 'byte',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'LAN', meaning: 'Local area network — covers one site, such as a school or home.' },
            { term: 'WAN', meaning: 'Wide area network — covers a large geographical area; the internet is the largest WAN.' },
            { term: 'Protocol', meaning: 'An agreed set of rules for how devices communicate.' },
            { term: 'Malware', meaning: 'Malicious software designed to damage or gain access to a system.' },
          ],
          flashcards: [fc('What does a router do?', 'It joins networks together and directs data between them.'), fc('Which protocol transfers web pages securely?', 'HTTPS.'), fc('Name two ways to protect an account from being hacked.', 'A strong unique password and multi-factor authentication.')],
          pages: [
            pg('gcs-net1-p1', 'teach', 'Networks and hardware', {
              tutorLine: 'Now let’s connect the computers together — and then lock the doors.',
              blocks: [
                p('A **network** connects devices so that they can share data and resources. A **LAN** (local area network) covers one location, such as a school. A **WAN** (wide area network) covers a large area; the internet is the largest WAN.'),
                table(['Hardware', 'Job'], [['NIC (network interface card)', 'Lets a device connect to a network'], ['Switch', 'Forwards data between devices inside one LAN'], ['Router', 'Joins networks and directs data between them, often providing internet access'], ['WAP (wireless access point)', 'Lets wireless devices join a wired network']]),
                compare({ title: 'Wired (Ethernet)', items: ['Faster and more reliable', 'Harder to intercept', 'Needs cables and sockets'] }, { title: 'Wireless (Wi-Fi)', items: ['Convenient — no cables', 'Slower and affected by walls and distance', 'Must be encrypted (WPA2 or WPA3)'] }),
                p('**Protocols** are the rules that devices follow to communicate. **TCP/IP** moves data across the internet. **HTTP** and **HTTPS** transfer web pages, and HTTPS is encrypted. **FTP** transfers files. **SMTP** sends email, and **IMAP** or **POP** retrieves it.'),
                key('A switch works inside a LAN; a router joins different networks together.', 'Remember'),
              ],
            }),
            pg('gcs-net1-p2', 'teach', 'Threats and how to stop them', {
              tutorLine: 'Attackers look for weak points. Good security puts several defences in place, not just one.',
              blocks: [
                table(['Threat', 'What it is'], [['Malware (virus, worm, trojan)', 'Software written to damage systems or steal data'], ['Phishing', 'Fake messages that trick people into giving passwords or bank details'], ['Social engineering', 'Tricking people into revealing information by talking to them'], ['Brute force attack', 'Trying many passwords automatically until one works'], ['DDoS attack', 'Flooding a server with traffic so it cannot serve real users'], ['SQL injection', 'Typing malicious commands into a form to read or change a database']]),
                ul(['**Anti-malware** scans for and removes malicious software.', 'A **firewall** filters network traffic to block unwanted connections.', '**Strong, unique passwords** and **multi-factor authentication** make accounts harder to break into.', '**Encryption** scrambles data so that only the right key can read it.', '**Regular updates (patching)** close known weaknesses.', '**User access levels** limit what each person can see or change.', '**Penetration testing** checks a system for weaknesses before attackers find them.', '**Staff training** helps people recognise phishing and social engineering.']),
                key('HTTPS encrypts web traffic, a firewall filters network traffic, and anti-malware detects malicious software. Each control stops a different kind of attack.', 'Remember'),
              ],
            }),
            pg('gcs-net1-p3', 'example', 'Protecting a small online shop', {
              blocks: [
                eg('Recommend security for a small shop website', ['Risk: customer passwords stolen. Control: strong password rules and multi-factor authentication.', 'Risk: attackers flooding the site. Control: a firewall and a service that absorbs DDoS traffic.', 'Risk: customer card data read in transit. Control: HTTPS with encryption.', 'Risk: staff tricked by fake emails. Control: staff training and a reporting procedure.'], 'Name the threat, then match a control to it.'),
                eg('Why is a wired connection better for a desktop till?', ['Wired Ethernet is faster and less affected by interference.', 'It is harder to intercept without physical access to the cable.'], 'More reliable and more secure.'),
                tip('In the exam, link every control to the threat it prevents. “Use a firewall” is a point; “a firewall blocks malicious incoming traffic” is an explained point.', 'Exam tip'),
              ],
            }),
            pg('gcs-net1-p4', 'practice', 'Your turn', {
              questions: [
                mcq('gcs-net1-p1q', 'Which device forwards data between devices inside a single LAN?', ['A switch', 'A router', 'A WAP', 'A firewall'], 0, 'A switch forwards data within one local network.'),
                mcq('gcs-net1-p2q', 'Which protocol is used to send email?', ['SMTP', 'FTP', 'HTTPS', 'IMAP'], 0, 'SMTP (Simple Mail Transfer Protocol) sends email; IMAP retrieves it.'),
                fill('gcs-net1-p3q', 'A [[1]] filters network traffic to block unwanted connections.', [['firewall']], 'A firewall inspects network traffic and blocks anything that breaks the rules.'),
                mcq('gcs-net1-p4q', 'A fake email asks a user to “confirm your password” by clicking a link. What kind of attack is this?', ['Phishing', 'Brute force', 'DDoS', 'SQL injection'], 0, 'Phishing tricks people into handing over information using fake messages.'),
              ],
            }),
            pg('gcs-net1-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('gcs-net1-q1', 'A WAN covers a larger area than a LAN.', true, 'A LAN covers one site; a WAN covers a large area, such as a country or the world.'),
                mcq('gcs-net1-q2', 'Which protocol is encrypted to protect web pages?', ['HTTPS', 'HTTP', 'FTP', 'SMTP'], 0, 'HTTPS is HTTP with encryption, so others cannot read the traffic.'),
                mcq('gcs-net1-q3', 'Which control reduces the damage from a stolen password?', ['Multi-factor authentication', 'A faster clock speed', 'A larger hard drive', 'More RAM'], 0, 'Multi-factor authentication needs a second proof, so a stolen password alone is not enough.')],
              blocks: [key('LANs are local, WANs are wide. A switch connects devices in a LAN and a router joins networks. Match each security control to the threat it stops.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Computer systems, networks and security checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('gcs-syscp-1', 'Which part of the CPU carries out calculations?', ['The ALU', 'The control unit', 'The program counter', 'ROM'], 0, 'The arithmetic logic unit performs calculations and logic comparisons.'),
          mcq('gcs-syscp-2', 'Which statement about RAM is correct?', ['It is volatile and holds programs in use', 'It is non-volatile and holds the bootstrap', 'It is a type of secondary storage', 'It stores files when the power is off'], 0, 'RAM is volatile main memory that holds the programs and data in use.'),
          fill('gcs-syscp-3', 'A group of 8 bits is called a [[1]].', [['byte']], 'There are 8 bits in a byte.'),
          mcq('gcs-syscp-4', 'Which device joins two different networks together?', ['A router', 'A switch', 'A NIC', 'A WAP'], 0, 'A router directs data between networks.'),
          fill('gcs-syscp-5', 'HTTPS encrypts web traffic using [[1]].', [['encryption', 'TLS', 'SSL']], 'HTTPS encrypts the traffic between a browser and a web server.'),
          written('gcs-syscp-6', 'Describe one cybersecurity threat and one control that helps to prevent it.', 2, [
            { text: 'A named threat with a correct description, such as malware, phishing, brute force, DDoS or SQL injection.', accepted: ['malware', 'phishing', 'brute force', 'ddos', 'sql injection', 'virus', 'worm', 'trojan', 'social engineering'] },
            { text: 'A matching control, such as anti-malware, staff training, strong passwords, a firewall or input validation.', accepted: ['anti-malware', 'antivirus', 'training', 'strong password', 'multi-factor', 'firewall', 'encryption', 'validation', 'patching', 'updates'] },
          ], 'One example: phishing is a fake message that tricks a user into giving away a password. Staff training helps users to spot phishing messages and report them.', 'Name the threat, say what it does, then give a control that prevents it.'),
        ],
      },
      booster: [
        mcq('gcs-sysb-1', 'Which memory is inside the CPU and fastest to access?', ['Registers', 'RAM', 'An SSD', 'A hard drive'], 0, 'Registers are the fastest memory and are built into the CPU.'),
        mcq('gcs-sysb-2', 'Which protocol is used to transfer files between computers?', ['FTP', 'SMTP', 'HTTPS', 'TCP'], 0, 'FTP (File Transfer Protocol) transfers files.'),
        fill('gcs-sysb-3', 'Flooding a server with traffic so that real users cannot use it is called a [[1]] attack.', [['DDoS', 'denial of service', 'DoS']], 'A DDoS (distributed denial of service) attack overwhelms a server with traffic.'),
      ],
    },
    {
      id: 'gcse-data-representation',
      title: 'Data representation and Boolean logic',
      strand: 'Data representation',
      yearHint: 'Year 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'One lesson on binary, denary and hexadecimal, how characters, images and sound are stored, compression, and Boolean logic gates.',
      objectives: [
        'Convert between binary, denary and hexadecimal and use binary shifts.',
        'Explain how characters, images and sound are stored and calculate file sizes.',
        'Compare lossy and lossless compression.',
        'Use truth tables and Boolean logic gates.',
      ],
      skills: ['Binary and hex conversion', 'Calculating file sizes', 'Applying logic gates'],
      specRefs: SPEC_REFS('1.2 Memory and storage; 2.4 Boolean logic', '3.3 Fundamentals of data representation; 3.4 Boolean logic', 'Topic 3 Computers; Topic 2 Programming (Boolean operators)'),
      lessons: [
        {
          id: 'gcse-data-binary-logic',
          title: 'Binary, data and logic',
          subtitle: 'Number bases, file sizes and logic gates',
          objective: 'Convert between denary, binary and hexadecimal, calculate image and sound file sizes, and complete truth tables for NOT, AND and OR.',
          minutes: 12,
          tutorId: 'byte',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Denary', meaning: 'The base 10 number system used by people, with digits 0–9.' },
            { term: 'Hexadecimal', meaning: 'The base 16 number system, using digits 0–9 and letters A–F.' },
            { term: 'Colour depth', meaning: 'The number of bits used to store the colour of each pixel.' },
            { term: 'Sample rate', meaning: 'The number of sound samples taken each second, measured in hertz (Hz).' },
          ],
          flashcards: [fc('What is 1111 1111 in denary?', '255.'), fc('How many colours can 3 bits per pixel represent?', '2^3 = 8 colours.'), fc('Which logic gate outputs 1 only when both inputs are 1?', 'AND.')],
          pages: [
            pg('gcs-dat1-p1', 'teach', 'Binary, denary and hexadecimal', {
              tutorLine: 'Computers only understand two digits: 0 and 1. Let’s learn to read their language, and the short version called hex.',
              blocks: [
                p('Computers store data as **binary** digits called **bits**: each bit is 0 or 1. Eight bits make a **byte**. People write numbers in **denary** (base 10).'),
                p('An 8-bit binary number has these place values:'),
                table(['128', '64', '32', '16', '8', '4', '2', '1'], [['0', '0', '1', '0', '1', '0', '1', '0']]),
                p('Add the place values where there is a 1: 32 + 8 + 2 = **42**. So 00101010 in binary is 42 in denary. To convert the other way, subtract the largest place value that fits and repeat.'),
                p('**Hexadecimal** (base 16) uses the digits 0–9 and the letters A–F, where A = 10, B = 11, C = 12, D = 13, E = 14 and F = 15. Each hex digit matches exactly **4 bits** (a nibble): 1010 = 10 = A, 1111 = 15 = F. To convert binary to hex, split the bits into nibbles and convert each one. So 0010 1010 = 2A.'),
                p('**Binary shifts** move every bit left or right. Shifting left by one place multiplies the number by 2 (0110 = 6 becomes 1100 = 12). Shifting right by one place halves it, ignoring any bit that falls off the end.'),
                key('Hex is used because it is shorter than binary and each hex digit maps to exactly four bits.', 'Remember'),
              ],
            }),
            pg('gcs-dat1-p2', 'teach', 'Characters, images, sound and logic', {
              tutorLine: 'Numbers are only the start. Text, pictures and music all become binary too.',
              blocks: [
                p('**Character sets** give every character a number code. **7-bit ASCII** has 128 codes, enough for English letters, digits and punctuation. **Unicode** uses more bits, so it can represent characters from every language as well as symbols such as emoji.'),
                p('**Images** are stored as a grid of **pixels**. Each pixel has a binary colour code. For an **uncompressed** image: file size in bits = width × height × colour depth. With a colour depth of 3 bits, each pixel can be one of 2^3 = 8 colours. Extra information such as the date and dimensions is stored as **metadata**.'),
                p('**Sound** is captured by taking many samples each second. For **uncompressed** sound: file size in bits = sample rate × bit depth × duration in seconds × number of channels.'),
                p('**Compression** reduces file size. **Lossless** compression (such as run-length encoding) keeps all the data so the original can be rebuilt exactly. **Lossy** compression (such as JPEG or MP3) permanently removes some detail to make the file much smaller.'),
                p('**Logic gates** combine binary inputs. **NOT** reverses the input. **AND** outputs 1 only when both inputs are 1. **OR** outputs 1 when at least one input is 1.'),
                table(['A', 'B', 'A AND B', 'A OR B'], [['0', '0', '0', '0'], ['0', '1', '0', '1'], ['1', '0', '0', '1'], ['1', '1', '1', '1']]),
                key('Show working for file-size questions: write the formula, substitute the values, then give the unit.', 'Exam tip'),
              ],
            }),
            pg('gcs-dat1-p3', 'example', 'Worked examples', {
              blocks: [
                eg('Convert 00101101 to denary', ['Place values: 128, 64, 32, 16, 8, 4, 2, 1.', 'Bits set at 32, 8, 4 and 1.', '32 + 8 + 4 + 1 = 45.'], '45'),
                eg('Convert 1101 1111 to hexadecimal', ['Split into nibbles: 1101 and 1111.', '1101 = 8 + 4 + 1 = 13 = D. 1111 = 8 + 4 + 2 + 1 = 15 = F.', 'Write the digits in order: DF.'], 'DF'),
                eg('Size of an uncompressed 10-second stereo recording', ['Sample rate 44,100 Hz, bit depth 16, 2 channels, 10 seconds.', '44,100 × 16 × 10 × 2 = 14,112,000 bits.', 'Divide by 8 to change bits to bytes: 1,764,000 bytes.'], '14,112,000 bits (about 1.76 MB)'),
                tip('A common mistake is mixing bits and bytes. The formula gives bits; divide by 8 when the question asks for bytes.', 'Exam tip'),
              ],
            }),
            pg('gcs-dat1-p4', 'practice', 'Your turn', {
              questions: [
                mcq('gcs-dat1-p1q', 'What is 00101101 in denary?', ['45', '44', '47', '38'], 0, '32 + 8 + 4 + 1 = 45.'),
                fill('gcs-dat1-p2q', 'The hexadecimal digit F represents the denary number [[1]].', [['15']], 'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.'),
                num('gcs-dat1-p3q', 'An image is 100 pixels wide and 50 pixels high with a colour depth of 8 bits. How many bits are needed to store it uncompressed?', 40000, '100 × 50 × 8 = 40,000 bits.', { hint: 'File size = width × height × colour depth.' }),
                mcq('gcs-dat1-p4q', 'Which gate outputs 1 only when both inputs are 1?', ['AND', 'OR', 'NOT', 'NOR'], 0, 'The AND gate outputs 1 only when both inputs are 1.'),
              ],
            }),
            pg('gcs-dat1-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('gcs-dat1-q1', 'Lossy compression can rebuild the exact original file.', false, 'Lossy compression permanently removes some detail, so the original cannot be rebuilt exactly. Lossless compression can.'),
                mcq('gcs-dat1-q2', 'Why is Unicode often used instead of ASCII?', ['Unicode can represent characters from many languages and symbol sets', 'Unicode files are always smaller than ASCII files', 'Unicode cannot represent English letters', 'Unicode stores images rather than text'], 0, 'ASCII is limited to 128 codes; Unicode has far more codes and covers writing systems from around the world.'),
                mcq('gcs-dat1-q3', 'Shifting the binary number 0011 (3) left by one place gives which denary value?', ['6', '3', '1', '12'], 0, 'A left shift by one place multiplies by 2, so 3 × 2 = 6 (0110).'),
              ],
              blocks: [key('Binary is base 2, denary is base 10 and hex is base 16 (one hex digit = 4 bits). Image size = width × height × colour depth. Sound size = sample rate × bit depth × duration × channels.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Data representation checklist',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('gcs-datcp-1', 'What is 00001111 in denary?', ['15', '12', '16', '255'], 0, '8 + 4 + 2 + 1 = 15.'),
          fill('gcs-datcp-2', 'Each hexadecimal digit stands for exactly [[1]] bits.', [['4', 'four']], 'A hex digit represents a nibble, which is 4 bits.'),
          num('gcs-datcp-3', 'Sound is recorded at 8,000 samples per second with a bit depth of 8 bits, mono, for 2 seconds. How many bits are used?', 128000, '8,000 × 8 × 2 × 1 = 128,000 bits.', { hint: 'Multiply sample rate, bit depth, duration and channels.' }),
          mcq('gcs-datcp-4', 'Which statement about lossless compression is correct?', ['It reduces file size and lets the original data be rebuilt exactly', 'It permanently removes detail to reduce file size', 'It increases the colour depth of an image', 'It changes binary into denary'], 0, 'Lossless compression stores the data more efficiently without losing any detail.'),
          tf('gcs-datcp-5', 'Increasing colour depth usually increases image file size.', true, 'More bits per pixel means more data to store for every pixel.'),
          mcq('gcs-datcp-6', 'What is NOT 1?', ['0', '1', '2', '10'], 0, 'The NOT gate reverses its input, so NOT 1 = 0 and NOT 0 = 1.'),
        ],
      },
      booster: [
        fill('gcs-datb-1', 'A group of 8 bits is called a [[1]].', [['byte']], 'One byte is 8 bits.'),
        mcq('gcs-datb-2', 'What is 1010 in hexadecimal?', ['A', 'F', '5', '10'], 0, '1010 = 8 + 2 = 10 = A in hex.'),
        mcq('gcs-datb-3', 'Which gate outputs 1 when at least one input is 1?', ['OR', 'AND', 'NOT', 'NAND'], 0, 'The OR gate outputs 1 when one or both inputs are 1.'),
      ],
    },
    {
      id: 'gcse-robust-programs',
      title: 'Producing robust programs and programming languages',
      strand: 'Programming',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'One lesson on defensive programming, validation, testing with normal, boundary and erroneous data, and how compilers, interpreters and IDEs help programmers.',
      objectives: [
        'Use defensive programming techniques including validation and authentication.',
        'Choose suitable test data and describe iterative and final testing.',
        'Compare high-level and low-level languages, compilers and interpreters, and describe the tools in an IDE.',
      ],
      skills: ['Selecting validation checks', 'Choosing test data', 'Comparing translators', 'Debugging with an IDE'],
      specRefs: SPEC_REFS('2.3 Producing robust programs; 2.5 Programming languages and IDEs', '3.2 Programming; languages and environments', 'Topic 2 Programming; Topic 6 Problem solving'),
      lessons: [
        {
          id: 'gcse-robust-testing',
          title: 'Robust programs, testing and translators',
          subtitle: 'Validation, test data, compilers and interpreters',
          objective: 'Describe validation checks, choose normal, boundary and erroneous test data, and compare compilers and interpreters.',
          minutes: 11,
          tutorId: 'byte',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Validation', meaning: 'Checks that input data is sensible and follows the expected rules before it is used.' },
            { term: 'Defensive programming', meaning: 'Writing code that anticipates mistakes and handles them safely instead of crashing.' },
            { term: 'Syntax error', meaning: 'A mistake in the grammar of the language, so the program cannot run.' },
            { term: 'Boundary data', meaning: 'Test data at the very edge of the accepted range.' },
          ],
          flashcards: [fc('Name three types of validation check.', 'Any three of: range, type, length, presence, format.'), fc('What is the difference between a compiler and an interpreter?', 'A compiler translates the whole program into machine code before it runs; an interpreter translates and runs one line at a time.'), fc('What are the four types of test data?', 'Normal, boundary, erroneous and invalid.')],
          pages: [
            pg('gcs-rob1-p1', 'teach', 'Defensive programming and validation', {
              tutorLine: 'Good programs expect users to make mistakes. Let’s see how validation keeps bad data out.',
              blocks: [
                p('A **robust program** keeps working correctly even when users make mistakes. **Defensive programming** means checking data before it is used so the program does not crash or misbehave.'),
                table(['Validation check', 'What it tests', 'Example'], [['Range check', 'The value lies between set limits', 'Age between 4 and 18'], ['Type check', 'The data is the right type', 'A whole number, not text'], ['Length check', 'The number of characters is allowed', 'A password of at least 8 characters'], ['Presence check', 'Something has been entered', 'A name field is not empty'], ['Format check', 'The data follows a pattern', 'A date written as DD/MM/YYYY']]),
                p('**Validation** checks that data is reasonable. It cannot prove that data is true — a valid-looking but wrong date of birth still passes. **Verification** checks data is accurate, for example by asking the user to type a new password twice.'),
                p('Other defensive techniques include **authentication** (confirming who a user is), **sanitising input** (blocking characters that could be used in attacks such as SQL injection), **bounds checking** on arrays, and writing **maintainable code** with meaningful names, small subprograms, indentation and comments.'),
                key('Validation checks the rules; verification checks accuracy. A range check on an age field stops 150, but it cannot stop a valid-looking wrong age.', 'Remember'),
              ],
            }),
            pg('gcs-rob1-p2', 'teach', 'Testing, translators and IDEs', {
              tutorLine: 'Next, how do we know the program is right — and how does a computer understand our code at all?',
              blocks: [
                p('Testing uses carefully chosen **test data** and checks the actual output against the expected output. Good test data includes **normal** data (should be accepted and work), **boundary** data (at the edges of the accepted range, where errors often hide), **erroneous** data (wrong type or format, should be rejected) and **invalid** data (should be rejected).'),
                table(['Error type', 'What happens'], [['Syntax error', 'The code breaks the rules of the language, so it will not run at all'], ['Logic error', 'The program runs but gives the wrong output because the steps or calculation are wrong']]),
                p('**Iterative testing** is done while the program is being written, after each section. **Final (terminal) testing** is done at the end, checking the whole program against all the requirements.'),
                table(['Translator', 'How it works', 'Key point'], [['Compiler', 'Translates the whole program into machine code at once and creates an executable file', 'Reports all errors after compiling; the program then runs fast'], ['Interpreter', 'Translates and runs the program one line at a time', 'Stops at the first error; easier to debug but slower to run'], ['Assembler', 'Translates assembly language (mnemonics) into machine code', 'Used for low-level programs']]),
                p('**High-level languages** such as Python are easy for people to read and write and work on different processors. **Low-level languages** (assembly language and machine code) are close to the hardware: fast, but harder to write and tied to one type of processor.'),
                p('An **IDE (integrated development environment)** gives programmers a code editor, syntax highlighting, error diagnostics, auto-completion, breakpoints and a debugger that can pause a program and show the values in variables.'),
                key('Compilers translate everything first and run fast; interpreters translate line by line and stop at the first error.', 'Remember'),
              ],
            }),
            pg('gcs-rob1-p3', 'example', 'Worked examples', {
              blocks: [
                eg('Choosing validation for a school-year field', ['Accepted values: whole numbers from 4 to 18.', 'Range check: rejects 3 and 19.', 'Type check: rejects “ten”.', 'Boundary tests: 4 and 18 should be accepted; 3 and 19 should be rejected.'], 'Two boundary tests, one at each end of the range, are needed.'),
                eg('Compiler or interpreter?', ['A company sells fast action games: compile, because the executable runs faster.', 'A student is learning to code and wants an error message on the line with the mistake: interpret, because an interpreter stops at the first error.'], 'Choose the translator that fits the job.'),
                tip('In the exam, name the validation check and say what it checks — for example, “a range check rejects values outside 4 to 18”.', 'Exam tip'),
              ],
            }),
            pg('gcs-rob1-p4', 'practice', 'Your turn', {
              questions: [
                mcq('gcs-rob1-pp1q', 'Which validation check makes sure an order quantity is between 1 and 50?', ['A range check', 'A length check', 'A presence check', 'A format check'], 0, 'A range check tests that a value lies between a minimum and a maximum.'),
                mcq('gcs-rob1-pp2q', 'A password must be at least 8 characters long. Which validation check is used?', ['A length check', 'A range check', 'A type check', 'A presence check'], 0, 'A length check tests how many characters the input contains.'),
                mcq('gcs-rob1-pp3q', 'A program runs but calculates the wrong total. What kind of error is this?', ['A logic error', 'A syntax error', 'A hardware error', 'A network error'], 0, 'The program runs, so it is not a syntax error. The error is in the logic, so the output is wrong.'),
                mcq('gcs-rob1-pp4q', 'Which translator turns the whole program into machine code before it runs?', ['A compiler', 'An interpreter', 'A debugger', 'An emulator'], 0, 'A compiler translates the whole program at once and creates an executable.'),
              ],
            }),
            pg('gcs-rob1-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('gcs-rob1-q1', 'Boundary test data sits at the very edge of the accepted range.', true, 'Boundary data is at the limits of the valid range, such as 4 and 18 for a range of 4 to 18.'),
                mcq('gcs-rob1-q2', 'Which IDE feature lets a programmer pause a running program and inspect the values in variables?', ['A breakpoint and debugger', 'Syntax highlighting', 'Auto-completion', 'A code editor'], 0, 'A breakpoint pauses the program and the debugger lets you step through it and inspect variables.'),
                fill('gcs-rob1-q3', 'An [[1]] translates and runs a program one line at a time.', [['interpreter']], 'An interpreter translates each line just before running it.'),
              ],
              blocks: [key('Validation checks data is sensible. Test with normal, boundary and erroneous data. Compilers translate everything first; interpreters go line by line.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Robust programs and languages checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('gcs-robcp-1', 'Which check would reject the input “abc” for an age field?', ['A type check', 'A range check', 'A length check', 'A presence check'], 0, 'A type check makes sure the data is a number, not text.'),
          mcq('gcs-robcp-2', 'Why might a programmer choose a compiler instead of an interpreter?', ['The compiled program runs faster', 'It stops at the first error', 'It needs no source code', 'It works only in a web browser'], 0, 'A compiler translates the whole program into machine code first, so the executable runs faster.'),
          fill('gcs-robcp-3', 'A mistake in the grammar of a programming language is called a [[1]] error.', [['syntax']], 'A syntax error breaks the rules of the language and stops the program from running.'),
          mcq('gcs-robcp-4', 'Test data that is deliberately the wrong type or format to check that it is rejected is called what?', ['Erroneous or invalid data', 'Normal data', 'Boundary data', 'Live data'], 0, 'Erroneous (invalid) data tests that the program rejects bad input.'),
          written('gcs-robcp-5', 'Explain why validation does not guarantee that data is correct.', 2, [
            { text: 'Validation only checks that the data is reasonable or follows rules (such as a range, type, length or format).', accepted: ['reasonable', 'range', 'rules', 'type', 'length', 'format', 'sensible', 'pattern'] },
            { text: 'It cannot check that the data is true or accurate — a valid-looking but wrong value still passes, so verification is needed.', accepted: ['true', 'correct', 'accurate', 'real', 'verification', 'wrong', 'truth'] },
          ], 'Validation only checks that data is reasonable and follows the rules, such as a range or type check. It cannot tell whether the data is true: a date of birth of 01/01/2015 passes a format check even if it is wrong. Verification, such as typing an email twice, checks accuracy.', 'Say what validation does check, then what it cannot check.'),
        ],
      },
      booster: [
        mcq('gcs-robb-1', 'Which of these is a high-level language?', ['Python', 'Assembly language', 'Machine code', 'Binary'], 0, 'Python is a high-level language: easy for people to read and write.'),
        fill('gcs-robb-2', 'An [[1]] translates assembly language into machine code.', [['assembler']], 'An assembler translates assembly language mnemonics into machine code.'),
        tf('gcs-robb-3', 'Meaningful variable names make a program easier to maintain.', true, 'Clear names help other programmers (and you) understand and update the code.'),
      ],
    },
    {
      id: 'gcse-computing-impacts',
      title: 'Ethical, legal, environmental and cultural impacts',
      strand: 'Digital literacy and impacts',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'One lesson on the ethical, legal, cultural and environmental effects of digital technology, and the laws that protect people, data and creative work.',
      objectives: [
        'Describe ethical, legal, environmental and cultural issues in computing.',
        'Explain legislation such as the Data Protection Act 2018, Computer Misuse Act 1990 and Copyright, Designs and Patents Act 1988.',
        'Discuss free and open source versus proprietary software.',
      ],
      skills: ['Analysing impacts', 'Matching laws to situations', 'Evaluating solutions'],
      specRefs: SPEC_REFS('1.6 Ethical, legal, cultural and environmental impacts', '3.7 Ethical, legal and environmental impacts of digital technology', 'Topic 5 Issues and impacts'),
      lessons: [
        {
          id: 'gcse-computing-impacts-lesson',
          title: 'Computers, law and society',
          subtitle: 'Impacts, legislation and intellectual property',
          objective: 'Describe ethical, legal, cultural and environmental impacts of computing and apply the main laws to real situations.',
          minutes: 11,
          tutorId: 'byte',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ethics', meaning: 'Ideas about what is right and wrong, even when no law is broken.' },
            { term: 'Intellectual property', meaning: 'A creation of the mind, such as code, a design, a song or a logo.' },
            { term: 'Open source', meaning: 'Software whose code can be studied, changed and shared under its licence.' },
            { term: 'E-waste', meaning: 'Discarded electronic equipment such as old computers, phones and cables.' },
          ],
          flashcards: [fc('Which law makes hacking illegal?', 'The Computer Misuse Act 1990.'), fc('Which law protects original software, music and images from copying?', 'The Copyright, Designs and Patents Act 1988.'), fc('Name one environmental impact of computing.', 'High energy use by data centres, or electronic waste (e-waste).')],
          pages: [
            pg('gcs-imp1-p1', 'teach', 'Four kinds of impact', {
              tutorLine: 'Technology changes lives — mostly for the better, but not always. Let’s learn to see all sides of an impact.',
              blocks: [
                p('When you evaluate a new technology, think about four kinds of impact: **ethical** (right and wrong), **legal** (the law), **cultural** (how people and groups are affected) and **environmental** (the natural world).'),
                table(['Impact', 'Questions to ask', 'Examples'], [['Ethical', 'Is it fair? Should companies do this even if they are allowed to?', 'Targeted advertising using personal data; AI replacing human workers'], ['Legal', 'Does it break a law or licence?', 'Data protection, computer misuse, copyright'], ['Cultural', 'Does it include or exclude groups? Does it change how people live and work?', 'Online-only services excluding people without internet access; social media changing how people communicate'], ['Environmental', 'What resources and energy does it use? What happens when devices are thrown away?', 'Energy used by data centres; e-waste; rare metals in devices']]),
                p('Ways to reduce harm: make hardware and software **energy-efficient**, extend the life of devices through repairs and updates, **recycle** equipment responsibly, power data centres with renewable electricity, and keep **offline or accessible** routes to essential services.'),
                key('An ethical issue is about right and wrong; a legal issue is about breaking the law. Something can be legal but still unethical.', 'Remember'),
              ],
            }),
            pg('gcs-imp1-p2', 'teach', 'The laws that apply', {
              tutorLine: 'These laws come up in almost every exam paper on impacts. Learn what each one protects.',
              blocks: [
                table(['Law', 'What it does'], [['Data Protection Act 2018 (with UK GDPR)', 'Organisations must use personal data fairly and lawfully, keep it accurate and secure, and keep it only as long as needed. People have rights to see and correct their data.'], ['Computer Misuse Act 1990', 'Makes it illegal to access a computer without permission (hacking), to commit further crimes using a computer, or to damage computer data.'], ['Copyright, Designs and Patents Act 1988', 'Protects original work such as software, music, images and books from being copied without permission. Licences allow certain uses.'], ['Communications Act 2003', 'Includes offences of sending offensive or threatening messages online.'], ['Equality Act 2010', 'Requires services, including websites and apps, to be accessible to disabled people.']]),
                p('**Free and open source software** can be used, studied, changed and shared under its licence. **Proprietary software** is owned by a company, comes with restrictions and often must be paid for.'),
                p('**Intellectual property** is a creation of the mind: code, a design, a song, a logo or a story. Copying it without permission is **piracy** and breaks copyright, even if the copy is only shared with friends.'),
                key('Match the law to what it protects: data (Data Protection Act), computers (Computer Misuse Act), creative work (Copyright Act), online messages (Communications Act), accessibility (Equality Act).', 'Remember'),
              ],
            }),
            pg('gcs-imp1-p3', 'example', 'Writing a strong answer', {
              blocks: [
                eg('A hospital wants to share patient records with researchers', ['Legal: patient data is personal and sensitive, so the Data Protection Act 2018 and UK GDPR apply.', 'Ethical: patients should know how their data is used; anonymising the data shows respect for privacy.', 'Security: encrypt the data and give the smallest possible access.', 'Cultural or social: if the data is biased, the research may unfairly affect some groups.'], 'Cover several kinds of impact, not just one.'),
                eg('A school replaces old laptops', ['Environmental issue: e-waste may contain lead and other harmful materials.', 'Solution: erase the data securely, then recycle through a certified scheme or donate working devices to be reused.'], 'Consider both data security and the environment.'),
                tip('Use the law name in full and say what it means for the situation, for example: “The Data Protection Act 2018 requires the hospital to keep the records secure.”', 'Exam tip'),
              ],
            }),
            pg('gcs-imp1-p4', 'practice', 'Your turn', {
              questions: [
                mcq('gcs-imp1-pp1q', 'Which law makes it illegal to access someone else’s computer without permission?', ['The Computer Misuse Act 1990', 'The Data Protection Act 2018', 'The Copyright, Designs and Patents Act 1988', 'The Communications Act 2003'], 0, 'The Computer Misuse Act 1990 covers unauthorised access to computers and data.'),
                mcq('gcs-imp1-pp2q', 'Which law gives people rights over their personal data and requires organisations to keep it safe?', ['The Data Protection Act 2018', 'The Computer Misuse Act 1990', 'The Copyright, Designs and Patents Act 1988', 'The Communications Act 2003'], 0, 'The Data Protection Act 2018 sets rules for handling personal data.'),
                mcq('gcs-imp1-pp3q', 'Which of these is an environmental impact of using computers?', ['Energy used by data centres and electronic waste', 'Faster communication', 'Improved online banking', 'New jobs in software'], 0, 'Energy use and e-waste are environmental impacts; the other options are economic or social benefits.'),
                mcq('gcs-imp1-pp4q', 'A student copies a paid-for game and shares it with friends. Which law is broken?', ['The Copyright, Designs and Patents Act 1988', 'The Data Protection Act 2018', 'The Computer Misuse Act 1990', 'The Equality Act 2010'], 0, 'Games are creative works protected by copyright; copying and sharing them without permission breaks the Act.'),
              ],
            }),
            pg('gcs-imp1-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('gcs-imp1-q1', 'Open source software can be studied, changed and shared under its licence.', true, 'Open source licences give users the freedom to study, change and share the code.'),
                mcq('gcs-imp1-q2', 'Which of these is an ethical question rather than a legal one?', ['Whether a company should track users to target adverts', 'Whether a hacker has broken the Computer Misuse Act', 'Whether a copied song breaks copyright', 'Whether a website meets accessibility law'], 0, 'The other options are covered by specific laws. Whether tracking users for adverts is fair is a question of right and wrong.'),
                fill('gcs-imp1-q3', 'Old computers, phones and cables that are thrown away are called [[1]].', [['e-waste', 'electronic waste', 'ewaste']], 'E-waste is discarded electronic equipment.'),
              ],
              blocks: [key('Think about ethical, legal, cultural and environmental impacts. Know what each law protects, and always link a law to the situation in the question.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Impacts of computing checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('gcs-impcp-1', 'Which law protects original software, music and images from being copied without permission?', ['The Copyright, Designs and Patents Act 1988', 'The Data Protection Act 2018', 'The Computer Misuse Act 1990', 'The Equality Act 2010'], 0, 'Copyright protects creative works such as software, music and images.'),
          mcq('gcs-impcp-2', 'Under the Data Protection Act 2018, organisations must do what?', ['Keep personal data accurate and secure and use it lawfully', 'Store all customer data forever', 'Share personal data with anyone who asks', 'Keep personal data only on paper'], 0, 'The Act requires personal data to be used lawfully, kept accurate and secure, and kept only as long as needed.'),
          fill('gcs-impcp-3', 'Using a computer to send threatening or offensive messages online is an offence under the [[1]] Act 2003.', [['Communications']], 'The Communications Act 2003 covers offences involving online messages.'),
          mcq('gcs-impcp-4', 'Which of these is a cultural impact of technology?', ['Some groups may be excluded if services are only available online', 'Data centres use a lot of electricity', 'A company is fined for breaking data protection law', 'A hacker is sentenced under the Computer Misuse Act'], 0, 'Excluding people who lack access or skills is a cultural or social impact.'),
          written('gcs-impcp-5', 'Discuss one positive and one negative impact of artificial intelligence on the workplace.', 2, [
            { text: 'A positive impact, such as automating repetitive tasks, faster data analysis or new jobs.', accepted: ['automate', 'faster', 'efficiency', 'new job', 'productivity', 'repetitive', 'safer', 'analysis', 'help'] },
            { text: 'A negative impact, such as job losses, biased decisions, the cost of retraining or over-reliance on technology.', accepted: ['job loss', 'lose', 'unemployment', 'retrain', 'bias', 'unfair', 'reliance', 'replace', 'cost', 'privacy'] },
          ], 'One positive impact is that AI can automate repetitive tasks, which saves time and reduces errors. One negative impact is that some jobs may disappear, so workers need retraining and some decisions made by AI may be biased.', 'Give one benefit and one drawback, and say who is affected.'),
        ],
      },
      booster: [
        mcq('gcs-impb-1', 'Which law requires websites and services to be accessible to disabled people?', ['The Equality Act 2010', 'The Computer Misuse Act 1990', 'The Communications Act 2003', 'The Copyright, Designs and Patents Act 1988'], 0, 'The Equality Act 2010 requires services to be accessible to disabled people.'),
        fill('gcs-impb-2', 'Software owned by a company and sold under a licence with restrictions is called [[1]] software.', [['proprietary', 'closed source', 'closed-source']], 'Proprietary software is owned by a company and has licence restrictions.'),
        tf('gcs-impb-3', 'Encrypting personal data helps organisations meet their data protection duties.', true, 'The Data Protection Act 2018 requires personal data to be kept secure, and encryption is a key security measure.'),
      ],
    },
  ],
});
