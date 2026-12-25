import { course, eg, fc, fill, key, mcq, multi, num, p, pg, REVIEW_DATE, table, tf, tip } from './builders';
import type { Course } from './types';

const SPEC_REFS = (aqa: string, ocr: string) => ({ 'aqa-gcse-pe': aqa, 'ocr-gcse-pe': ocr });

export const engKs4Pe: Course = course({
  id: 'eng-ks4-pe',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'pe',
  title: 'GCSE Physical Education',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Applied anatomy and physiology, physical training and sport psychology, and socio-cultural influences and health. Mapped to the common core of AQA (8582) and OCR (J587) GCSE Physical Education.',
  tutorId: 'dash',
  yearHint: 'Years 10–11',
  specs: ['aqa-gcse-pe', 'ocr-gcse-pe'],
  sources: ['https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'ks4-pe-body',
      title: 'Applied anatomy and physiology',
      strand: 'The human body',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How the skeleton, joints, muscles and cardiovascular system work together to produce movement and deliver oxygen during exercise.',
      objectives: [
        'Describe the skeletal, muscular and cardiovascular systems and movement analysis.',
        'Name the major bones and joints and the movements they allow.',
        'Explain how antagonistic muscle pairs create movement and how cardiac output changes in exercise.',
      ],
      skills: ['Labelling body systems', 'Analysing sporting movements', 'Calculating cardiac output'],
      specRefs: SPEC_REFS(
        '3.2.1 Applied anatomy and physiology; 3.2.2 Movement analysis',
        '1.1 Applied anatomy and physiology',
      ),
      lessons: [
        {
          id: 'g4pe-body-systems',
          title: 'The body in motion',
          subtitle: 'Bones, joints, muscles and the heart',
          objective: 'Describe the functions of the skeleton, how muscles move joints, and how the cardiovascular system delivers oxygen during exercise.',
          minutes: 10,
          tutorId: 'dash',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Joint', meaning: 'A place where two or more bones meet, allowing movement.' },
            { term: 'Antagonistic muscle pair', meaning: 'Two muscles that work together: as one contracts, the other relaxes.' },
            { term: 'Arteries', meaning: 'Blood vessels with thick, muscular walls that carry blood away from the heart at high pressure.' },
            { term: 'Veins', meaning: 'Blood vessels with thinner walls and valves that carry blood back to the heart.' },
            { term: 'Cardiac output', meaning: 'The volume of blood pumped by the heart in one minute: stroke volume × heart rate.' },
          ],
          flashcards: [
            fc('What are the five functions of the skeleton?', 'Support, protection, movement, blood cell production and storage of minerals.'),
            fc('Which muscles form the antagonistic pair at the elbow?', 'The biceps and the triceps.'),
            fc('How is cardiac output calculated?', 'Cardiac output = stroke volume × heart rate.'),
            fc('Which blood vessels have walls one cell thick?', 'Capillaries, which allow gases and nutrients to pass to and from body cells.'),
          ],
          pages: [
            pg('g4pe-body-p1', 'teach', 'Bones, joints and muscles', {
              tutorLine: 'Hi, I’m Dash! Let’s get moving. Your skeleton and muscles work as a team, and your heart keeps that team supplied with oxygen. Ready?',
              blocks: [
                p('The **skeleton** does five jobs: it gives the body **support**, **protects** vital organs (the skull protects the brain, the ribs protect the heart and lungs), allows **movement** when muscles pull on bones, **produces red blood cells** in bone marrow and **stores minerals** such as calcium and phosphorus.'),
                table(['Joint', 'Type', 'Movement it allows', 'Sporting example'], [
                  ['Elbow', 'Hinge', 'Flexion and extension (bending and straightening)', 'Bicep curl'],
                  ['Knee', 'Hinge', 'Flexion and extension', 'Kicking a football'],
                  ['Shoulder', 'Ball and socket', 'Flexion, extension, abduction, adduction and rotation', 'Overarm throw'],
                  ['Hip', 'Ball and socket', 'A wide range of movement in all directions', 'Hurdling'],
                ]),
                p('A **muscle** can only pull, never push. So muscles work in **antagonistic pairs**. At the elbow, the **biceps** contracts to bend (flex) the joint while the **triceps** relaxes. To straighten (extend) the elbow, the triceps contracts and the biceps relaxes. At the knee, the **quadriceps** straighten the leg and the **hamstrings** bend it.'),
                p('The **cardiovascular system** transports oxygen, nutrients and heat around the body. The **heart** is a muscular pump with four chambers. **Arteries** carry blood away from the heart under high pressure. **Veins** carry blood back to the heart and contain **valves** that stop blood flowing backwards. **Capillaries** are tiny vessels with walls one cell thick, where oxygen and nutrients pass into the tissues.'),
                key('Muscles pull in pairs, and the heart keeps them working: cardiac output = stroke volume × heart rate.', 'Remember'),
              ],
            }),
            pg('g4pe-body-p2', 'example', 'Analysing movement and output', {
              blocks: [
                eg('Analyse a bicep curl', [
                  'Name the joint: the elbow is a hinge joint.',
                  'Name the movement: bending the arm is flexion; straightening it is extension.',
                  'Name the agonist (working muscle): during flexion the biceps contracts and is the agonist.',
                  'Name the antagonist: the triceps relaxes during flexion, then becomes the agonist during extension.',
                ], 'Elbow, hinge joint, flexion by the biceps with the triceps as antagonist.'),
                eg('Work out cardiac output', [
                  'An athlete has a stroke volume of 80 ml and a heart rate of 150 beats per minute.',
                  'Cardiac output = stroke volume × heart rate.',
                  'Cardiac output = 80 × 150 = 12,000 ml per minute.',
                  'Divide by 1,000 to change millilitres into litres: 12,000 ml = 12 litres per minute.',
                ], '12 litres per minute.'),
                eg('Aerobic or anaerobic?', [
                  'During a long, steady run, oxygen supply matches demand, so muscles respire aerobically for a long time.',
                  'During a short sprint, demand is too high for oxygen supply, so muscles respire anaerobically and tire quickly.',
                  'Training improves the heart and lungs so that more oxygen can be delivered during exercise.',
                ], 'Long, steady exercise is mainly aerobic; short intense bursts are anaerobic.'),
                tip('In exam answers, name the joint, the joint type, the movement and the muscle. Each name earns a mark.', 'Exam tip'),
              ],
            }),
            pg('g4pe-body-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on the skeleton, joints, muscles and heart.',
              questions: [
                mcq('g4pe-body-p1', 'Which muscle contracts to bend (flex) the elbow?', ['Biceps', 'Triceps', 'Quadriceps', 'Hamstrings'], 0, 'The biceps contracts to flex the elbow; the triceps relaxes.'),
                mcq('g4pe-body-p2', 'What type of joint is the knee?', ['A hinge joint', 'A ball and socket joint', 'A pivot joint', 'A fixed joint'], 0, 'The knee is a hinge joint. It allows flexion and extension.'),
                fill('g4pe-body-p3', 'Blood vessels that carry blood away from the heart are called [[1]].', [['arteries']], 'Arteries carry blood away from the heart at high pressure.'),
                multi('g4pe-body-p4', 'Select ALL the functions of the skeleton.', ['Support for the body', 'Protection of vital organs', 'Production of red blood cells', 'Pumping blood around the body'], [0, 1, 2], 'The heart pumps blood, not the skeleton. Support, protection and blood cell production are all functions of the skeleton.'),
                num('g4pe-body-p5', 'A student has a stroke volume of 80 ml and a heart rate of 150 beats per minute. What is her cardiac output in litres per minute?', 12, '80 × 150 = 12,000 ml per minute = 12 litres per minute.', { unit: 'litres per minute', hint: 'Multiply stroke volume by heart rate, then divide by 1,000.' }),
              ],
            }),
            pg('g4pe-body-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4pe-body-q1', 'Muscles work in antagonistic pairs because a muscle can only pull, not push.', true, 'A contracting muscle pulls on a bone. To move the bone back, an opposing muscle must contract.'),
                mcq('g4pe-body-q2', 'Why do arteries have thick, muscular walls?', ['To carry blood at high pressure away from the heart', 'To store oxygen for later use', 'To stop blood flowing backwards', 'To let food pass into the body'], 0, 'Arteries carry blood away from the heart under high pressure, so their walls are thick and muscular.'),
                tf('g4pe-body-q3', 'Veins contain valves to stop blood flowing backwards.', true, 'Blood in veins is at low pressure, so valves keep it flowing towards the heart.'),
              ],
              blocks: [key('Name the joint, its type, the movement and the muscles involved. Then check your cardiac output calculation: stroke volume × heart rate.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Applied anatomy and physiology checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4pe-body-cp1', 'Which joint allows the widest range of movement?', ['The shoulder, a ball and socket joint', 'The elbow, a hinge joint', 'The knee, a hinge joint', 'A suture in the skull'], 0, 'A ball and socket joint such as the shoulder allows movement in all directions.'),
          mcq('g4pe-body-cp2', 'During extension of the elbow, which muscle is the agonist?', ['The triceps', 'The biceps', 'The quadriceps', 'The hamstrings'], 0, 'Extension means straightening. The triceps contracts to straighten the elbow.'),
          fill('g4pe-body-cp3', 'The thigh bone is called the [[1]].', [['femur']], 'The femur is the thigh bone, the longest bone in the body.'),
          mcq('g4pe-body-cp4', 'Which blood vessels have walls one cell thick so that gases and nutrients can be exchanged?', ['Capillaries', 'Arteries', 'Veins', 'The aorta'], 0, 'Capillaries are one cell thick, which allows exchange with body cells.'),
          num('g4pe-body-cp5', 'A swimmer has a stroke volume of 70 ml and a heart rate of 60 beats per minute at rest. What is her cardiac output in litres per minute?', 4.2, '70 × 60 = 4,200 ml per minute = 4.2 litres per minute.', { tolerance: 0.05, unit: 'litres per minute', hint: 'Multiply the two numbers, then divide by 1,000.' }),
        ],
      },
      booster: [
        tf('g4pe-body-b1', 'The humerus is a bone in the upper arm.', true, 'The humerus is the upper arm bone; it meets the radius and ulna at the elbow.'),
        fill('g4pe-body-b2', 'Blood vessels that carry blood back to the heart are called [[1]].', [['veins']], 'Veins carry blood back to the heart.'),
        mcq('g4pe-body-b3', 'Which of these is a ball and socket joint?', ['The hip', 'The knee', 'The elbow', 'The ankle'], 0, 'The hip is a ball and socket joint.'),
      ],
    },
    {
      id: 'ks4-pe-training',
      title: 'Physical training and sport psychology',
      strand: 'Training and psychology',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'The principles of training, fitness components and tests, and the sport psychology skills that help athletes learn, set goals and control arousal.',
      objectives: [
        'Apply principles of training and sport psychology techniques.',
        'Describe components of fitness and how they are tested.',
        'Explain goal setting, guidance, feedback and arousal in sport.',
      ],
      skills: ['Applying SPORT and FITT', 'Selecting fitness tests', 'Calculating training zones'],
      specRefs: SPEC_REFS(
        '3.2.3 Physical training; 3.2.5 Sports psychology',
        '1.2 Physical training; 2.2 Sports psychology',
      ),
      lessons: [
        {
          id: 'g4pe-training-psych',
          title: 'Training smart, thinking strong',
          subtitle: 'Principles of training, fitness tests and sport psychology',
          objective: 'Apply the principles of training (SPORT and FITT), describe fitness tests and explain goal setting, guidance, feedback and arousal in sport.',
          minutes: 11,
          tutorId: 'dash',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Overload', meaning: 'Training more than normal so the body adapts and gets fitter.' },
            { term: 'Reversibility', meaning: 'Fitness is lost if training stops; sometimes called detraining.' },
            { term: 'Arousal', meaning: 'How motivated and alert a performer feels before and during an activity.' },
            { term: 'Feedback', meaning: 'Information about a performance that helps a learner improve.' },
          ],
          flashcards: [
            fc('What does SPORT stand for in training?', 'Specificity, Progression, Overload, Reversibility and Tedium.'),
            fc('What does FITT stand for?', 'Frequency, Intensity, Time and Type.'),
            fc('How is maximum heart rate estimated?', '220 minus age.'),
            fc('What does the inverted-U theory predict?', 'Performance improves as arousal rises to an optimum level, then falls if arousal becomes too high.'),
          ],
          pages: [
            pg('g4pe-training-p1', 'teach', 'Principles of training', {
              tutorLine: 'Training works best when it is planned. Let’s learn the rules athletes use to get fitter safely, and the psychology that helps them perform.',
              blocks: [
                p('Training must follow a plan. The five **principles of training** are remembered as **SPORT**. The **FITT** principle tells you how to apply overload to a training session.'),
                table(['Principle', 'What it means', 'Example'], [
                  ['Specificity', 'Train the right parts of fitness and the right skills for your sport', 'A sprinter trains speed and power'],
                  ['Progression', 'Build up gradually so the body can adapt safely', 'Add 5 minutes to a run each week'],
                  ['Overload', 'Work harder than normal so the body adapts', 'Lift slightly heavier weights or run further'],
                  ['Reversibility', 'Fitness is lost if training stops', 'Miss several weeks and endurance falls'],
                  ['Tedium', 'Avoid boredom by varying training', 'Swap a run for cycling or a circuit'],
                ]),
                p('**FITT** stands for **Frequency** (how often), **Intensity** (how hard), **Time** (how long) and **Type** (the method chosen). A training session should also include a warm-up and a cool-down to lower the risk of injury.'),
                p('To train at the right intensity, athletes work in **training zones** based on their **maximum heart rate**, estimated as **220 − age**. The **aerobic zone** is about 60–80% of maximum heart rate. Training in this zone improves cardiovascular endurance.'),
                key('SPORT = Specificity, Progression, Overload, Reversibility, Tedium. FITT = Frequency, Intensity, Time, Type. Target heart rate = (220 − age) × percentage.', 'Remember'),
              ],
            }),
            pg('g4pe-training-p2', 'example', 'Zones, goals and arousal', {
              blocks: [
                eg('Use FITT to plan a runner’s week', [
                  'Frequency: train three times a week.',
                  'Intensity: keep heart rate in the aerobic zone, about 60–80% of maximum.',
                  'Time: start with 20 minutes and progress to 30 minutes.',
                  'Type: continuous running, plus one interval session for variety.',
                ], 'FITT turns “get fitter” into a clear plan.'),
                eg('Work out an aerobic training zone', [
                  'A 16-year-old athlete has an estimated maximum heart rate of 220 − 16 = 204 beats per minute.',
                  'Find 70% of 204: 204 × 0.70 = 142.8.',
                  'Round to the nearest beat: about 143 beats per minute.',
                ], 'About 143 beats per minute.'),
                p('**Sport psychology** helps athletes learn and perform under pressure. **Goal setting** works best with **SMART** goals: Specific, Measurable, Achievable, Relevant and Time-bound. **Guidance** can be visual (watching a demonstration), verbal (being told how), manual (being moved into position) or mechanical (using equipment). **Feedback** can be intrinsic (what the performer feels) or extrinsic (from a coach, video or results).'),
                p('The **inverted-U theory** says performance improves as **arousal** rises to an optimum level, then falls if arousal becomes too high. The optimum level differs: fine skills such as putting in golf need lower arousal than gross skills such as tackling in rugby.'),
              ],
            }),
            pg('g4pe-training-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on training principles, fitness tests and sport psychology.',
              questions: [
                mcq('g4pe-training-p1', 'Which principle of training explains why a footballer should train with a football rather than only swimming?', ['Specificity', 'Reversibility', 'Tedium', 'Progression'], 0, 'Specificity means training the fitness and skills needed for your particular sport.'),
                multi('g4pe-training-p2', 'Select ALL the parts of the FITT principle.', ['Frequency', 'Intensity', 'Time', 'Type'], [0, 1, 2, 3], 'FITT stands for Frequency, Intensity, Time and Type.'),
                num('g4pe-training-p3', 'A 20-year-old athlete has a maximum heart rate of 200 beats per minute. What is 70% of this maximum, in beats per minute?', 140, '70% of 200 = 0.7 × 200 = 140 beats per minute.', { unit: 'beats per minute', hint: 'Multiply 200 by 0.7.' }),
                mcq('g4pe-training-p4', 'Which fitness test measures cardiovascular endurance?', ['The multi-stage fitness test', 'The sit-and-reach test', 'The handgrip dynamometer test', 'The 30-metre sprint test'], 0, 'The multi-stage fitness test (bleep test) measures cardiovascular endurance.'),
                mcq('g4pe-training-p5', 'According to the inverted-U theory, what happens to performance as arousal rises from very low to a moderate level?', ['Performance improves up to an optimum point', 'Performance always falls', 'Performance stays exactly the same', 'Performance falls and then stays low'], 0, 'The inverted U shows performance rising with arousal up to an optimum, then falling if arousal gets too high.'),
              ],
            }),
            pg('g4pe-training-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4pe-training-q1', 'Reversibility means that fitness is lost when training stops.', true, 'Reversibility (detraining) means gains are lost if training stops.'),
                mcq('g4pe-training-q2', 'Which type of guidance lets a learner watch a demonstration of a skill?', ['Visual guidance', 'Verbal guidance', 'Manual guidance', 'Mechanical guidance'], 0, 'Visual guidance uses demonstrations, videos or diagrams that the learner watches.'),
                mcq('g4pe-training-q3', 'What does the sit-and-reach test measure?', ['Flexibility', 'Muscular strength', 'Speed', 'Reaction time'], 0, 'The sit-and-reach test measures flexibility of the lower back and hamstrings.'),
              ],
              blocks: [key('Apply SPORT and FITT to every training plan. Estimate maximum heart rate as 220 − age, and remember that moderate arousal suits most skills best.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Physical training and sport psychology checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4pe-training-cp1', 'Which principle of training means that training must be increased gradually to avoid injury?', ['Progression', 'Reversibility', 'Tedium', 'Specificity'], 0, 'Progression means building up training gradually so the body can adapt safely.'),
          mcq('g4pe-training-cp2', 'The sit-and-reach test measures which component of fitness?', ['Flexibility', 'Cardiovascular endurance', 'Muscular strength', 'Agility'], 0, 'The sit-and-reach test measures flexibility.'),
          fill('g4pe-training-cp3', 'The FITT principle stands for Frequency, Intensity, Time and [[1]].', [['Type']], 'FITT stands for Frequency, Intensity, Time and Type.'),
          num('g4pe-training-cp4', 'A 16-year-old athlete has a maximum heart rate of 204 beats per minute. What is 75% of this maximum, in beats per minute?', 153, '204 × 0.75 = 153 beats per minute.', { unit: 'beats per minute', hint: 'Multiply 204 by 0.75.' }),
          mcq('g4pe-training-cp5', 'A coach tells a player how to improve a pass. What type of feedback is this?', ['Extrinsic feedback', 'Intrinsic feedback', 'Manual guidance', 'Reversibility'], 0, 'Feedback from someone else, such as a coach, is extrinsic feedback.'),
        ],
      },
      booster: [
        mcq('g4pe-training-b1', 'What does the S in SPORT stand for?', ['Specificity', 'Strength', 'Speed', 'Stretching'], 0, 'SPORT stands for Specificity, Progression, Overload, Reversibility and Tedium.'),
        tf('g4pe-training-b2', 'Interval training mixes bursts of hard work with rest periods.', true, 'Interval training alternates high-intensity work with periods of rest or lighter activity.'),
        fill('g4pe-training-b3', 'A test of agility is the [[1]] agility run.', [['Illinois']], 'The Illinois agility run is a common test of agility.'),
      ],
    },
    {
      id: 'ks4-pe-socio',
      title: 'Socio-cultural influences and health',
      strand: 'Socio-cultural',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How data, commercialisation, technology and ethics shape sport, and how physical activity, diet and lifestyle affect health and wellbeing.',
      objectives: [
        'Explain the use of data, commercialisation, technology and health in sport.',
        'Discuss ethical issues such as sportsmanship, gamesmanship and performance-enhancing drugs.',
        'Describe how physical activity and a balanced diet support health and wellbeing.',
      ],
      skills: ['Interpreting participation data', 'Evaluating commercialisation', 'Explaining health benefits'],
      specRefs: SPEC_REFS(
        '3.2.4 Use of data; 3.2.6 Socio-cultural influences; 3.2.7 Health, fitness and well-being',
        '2.1 Socio-cultural influences; 2.3 Health, fitness and well-being',
      ),
      lessons: [
        {
          id: 'g4pe-socio-health',
          title: 'Sport, society and healthy living',
          subtitle: 'Data, commercialisation, ethics and wellbeing',
          objective: 'Explain the use of data, commercialisation and technology in sport, ethical issues, and the links between physical activity, diet and health.',
          minutes: 10,
          tutorId: 'dash',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Commercialisation', meaning: 'Turning sport into a business to make money, through media, sponsorship and merchandise.' },
            { term: 'Sponsorship', meaning: 'Money or support given by a company to a team or event in return for advertising.' },
            { term: 'Gamesmanship', meaning: 'Bending the rules or using unfair tactics to gain an advantage without actually breaking a rule.' },
            { term: 'Sedentary lifestyle', meaning: 'A way of living with very little physical activity.' },
            { term: 'Balanced diet', meaning: 'Eating the right amounts of different nutrients to stay healthy.' },
          ],
          flashcards: [
            fc('What is the golden triangle in sport?', 'The close link between sport, the media and sponsorship, which depend on each other for money and audiences.'),
            fc('What is the difference between sportsmanship and gamesmanship?', 'Sportsmanship is fair play and respect for others. Gamesmanship is bending the rules to gain an advantage.'),
            fc('Name the main nutrient groups in a balanced diet.', 'Carbohydrates, proteins, fats, vitamins, minerals, fibre and water.'),
            fc('What is energy balance?', 'The match between the energy taken in from food and the energy used by the body. When they are equal, body weight stays stable.'),
          ],
          pages: [
            pg('g4pe-socio-p1', 'teach', 'Sport as a business and a force for good', {
              tutorLine: 'Sport is more than what happens on the pitch. Money, media, technology and ethics all shape who takes part and how. Let’s look at how.',
              blocks: [
                p('**Data** is used in sport to track participation and performance. Schools, clubs and government use **participation data** to see who takes part and to target funding. Coaches use **performance data** such as distance covered or heart rate to plan training. Reading data carefully matters: a fall in participation in one year may be a trend, or may be caused by a single event such as a pandemic.'),
                table(['Term', 'Meaning', 'Example'], [
                  ['Commercialisation', 'Turning sport into a business to make money', 'Selling TV rights and replica shirts'],
                  ['Sponsorship', 'A company pays to have its name linked to a team or event', 'A bank sponsors a football league'],
                  ['Media', 'TV, radio, online and print that show sport to audiences', 'A match shown live on television'],
                  ['Golden triangle', 'The link between sport, the media and sponsorship', 'Television money buys players, which attracts sponsors and viewers'],
                ]),
                p('**Commercialisation** can help sport grow by bringing in money for facilities, coaching and elite athletes. It can also have drawbacks: television decides when matches are played, which can be hard for fans and players; ticket and shirt prices rise; and smaller sports may get little coverage.'),
                p('**Technology** is used to improve performance and fair play. Examples include **goal-line technology** and video reviews for officials, **GPS trackers** and **heart-rate monitors** for training, and better **prosthetic limbs** and equipment for athletes with disabilities.'),
                p('**Ethics** matter in sport. **Sportsmanship** means respecting opponents, officials and the rules. **Gamesmanship** means bending the rules to gain an advantage, for example wasting time to unsettle an opponent. **Performance-enhancing drugs** are banned because they are unsafe and give an unfair advantage. Conduct that goes against the spirit of sport, such as cheating or hooliganism, is called **deviance**.'),
                key('Data shows what is happening, commercialisation and technology change the game, and ethics decide how sport should be played.', 'Remember'),
              ],
            }),
            pg('g4pe-socio-p2', 'example', 'Healthy living and weighing it up', {
              blocks: [
                eg('Is it sportsmanship or gamesmanship?', [
                  'A player notices an opponent is injured and kicks the ball out of play so they can get help. This is sportsmanship.',
                  'A player secretly pulls an opponent’s shirt when the referee is not looking. This is gamesmanship, because it is against the spirit of the rules.',
                  'A team refuses to shake hands after a match. This shows poor sportsmanship.',
                ], 'Sportsmanship respects the spirit of the game; gamesmanship bends it.'),
                eg('Weigh up the effects of commercialisation', [
                  'Benefit: sponsorship money pays for better equipment and coaching for young players.',
                  'Benefit: television coverage inspires more people to try the sport.',
                  'Drawback: the broadcaster moves a match to a late time, so fewer fans can attend.',
                  'Drawback: sponsors may expect a say in how the sport is run.',
                  'Overall judgement: the money helps the sport grow, but the sport should protect fans and athletes from the worst effects.',
                ], 'Give both sides, then a justified judgement.'),
                p('**Physical activity** benefits health and wellbeing. It strengthens the heart, lungs, bones and muscles, helps control body weight, reduces the risk of diseases such as heart disease and type 2 diabetes, and improves mood and sleep. A **sedentary lifestyle** increases the risk of **obesity** and poor health.'),
                table(['Nutrient', 'Job in the body', 'Food example'], [
                  ['Carbohydrates', 'Main source of energy', 'Pasta, bread, rice'],
                  ['Proteins', 'Growth and repair of body tissues', 'Beans, eggs, fish'],
                  ['Fats', 'Stored energy and insulation', 'Oils, nuts, cheese'],
                  ['Vitamins and minerals', 'Keep the body healthy and working properly', 'Fruit and vegetables'],
                  ['Fibre', 'Helps the digestive system work', 'Wholegrain bread, vegetables'],
                  ['Water', 'Keeps the body hydrated', 'Drinking water'],
                ]),
                p('**Energy balance** describes the match between energy taken in from food and energy used through activity. When energy in equals energy out, body weight stays stable. Eating more energy than you use over time leads to weight gain.'),
              ],
            }),
            pg('g4pe-socio-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on sport, society and healthy living.',
              questions: [
                mcq('g4pe-socio-p1', 'What is meant by commercialisation in sport?', ['Making money from sport through media, sponsorship and merchandise', 'Playing sport only for fun', 'Banning all advertising in stadiums', 'Teaching sport in schools'], 0, 'Commercialisation means turning sport into a business to make money.'),
                mcq('g4pe-socio-p2', 'Which of these is an example of gamesmanship?', ['Deliberately wasting time to unsettle an opponent without breaking a rule', 'Shaking hands after a match', 'Helping an injured opponent', 'Accepting the referee’s decision'], 0, 'Gamesmanship bends the rules or uses unfair tactics to gain an advantage without breaking a rule.'),
                multi('g4pe-socio-p3', 'Select ALL the health benefits of regular physical activity.', ['Reduces the risk of heart disease', 'Improves mood and reduces stress', 'Helps control body weight', 'Guarantees that a person will never be ill'], [0, 1, 2], 'Physical activity reduces the risk of many diseases, but no one can guarantee that a person will never be ill.'),
                fill('g4pe-socio-p4', 'A lifestyle with very little physical activity is called a [[1]] lifestyle.', [['sedentary']], 'A sedentary lifestyle involves sitting for long periods and taking little exercise.'),
                mcq('g4pe-socio-p5', 'Which nutrient group is the body’s main source of energy?', ['Carbohydrates', 'Vitamins', 'Minerals', 'Fibre'], 0, 'Carbohydrates are the body’s main source of energy.'),
              ],
            }),
            pg('g4pe-socio-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4pe-socio-q1', 'Performance-enhancing drugs are banned in most sports because they are unfair and unsafe.', true, 'Performance-enhancing drugs give an unfair advantage and can cause serious harm. Most sports ban them.'),
                mcq('g4pe-socio-q2', 'What happens when the energy a person takes in from food equals the energy they use?', ['Their body weight stays stable', 'They always lose weight', 'They always gain weight', 'Their muscles turn into fat'], 0, 'When energy in equals energy out, body weight stays stable.'),
                mcq('g4pe-socio-q3', 'Which of these is a form of technology used to help officials make decisions in sport?', ['Goal-line technology', 'A paper scorebook', 'A hand-drawn map', 'A spectator’s ticket'], 0, 'Goal-line technology and video reviews help officials make accurate decisions.'),
              ],
              blocks: [key('Remember the golden triangle: sport, media and sponsorship. Weigh up benefits and drawbacks, and link activity and diet to specific health benefits.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Socio-cultural influences and health checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4pe-socio-cp1', 'The close relationship between sport, the media and sponsorship is often called:', ['The golden triangle', 'The inverted U', 'The FITT principle', 'The SPORT principle'], 0, 'Sport, the media and sponsorship depend on each other and are known as the golden triangle.'),
          tf('g4pe-socio-cp2', 'Sponsorship can help a sport grow, but sponsors may also influence the sport.', true, 'Sponsorship brings money and exposure but can also give sponsors influence over the sport.'),
          fill('g4pe-socio-cp3', 'Attitudes and behaviour that go against the spirit of sport are known as [[1]].', [['deviance']], 'Deviance means behaviour that goes against the values and rules of sport.'),
          mcq('g4pe-socio-cp4', 'Which of these best describes sportsmanship?', ['Respecting opponents, officials and the rules', 'Cheating to win', 'Arguing with the referee', 'Refusing to shake hands'], 0, 'Sportsmanship means fair play and respect for opponents, officials and the rules.'),
          multi('g4pe-socio-cp5', 'Select ALL the health benefits of regular physical activity.', ['A stronger heart and lungs', 'Stronger bones and muscles', 'Improved mental wellbeing', 'A higher risk of heart disease'], [0, 1, 2], 'Regular physical activity strengthens the heart, lungs, bones and muscles and improves mental wellbeing. It lowers the risk of heart disease; it does not raise it.'),
        ],
      },
      booster: [
        mcq('g4pe-socio-b1', 'Which nutrient helps the body grow and repair tissues?', ['Protein', 'Carbohydrate', 'Fibre', 'Water'], 0, 'Protein is used for growth and repair of body tissues.'),
        tf('g4pe-socio-b2', 'A sedentary lifestyle increases the risk of obesity and heart disease.', true, 'Not being active enough raises the risk of obesity and heart disease.'),
        fill('g4pe-socio-b3', 'Money paid by a company to have its name linked to a team or event is called [[1]].', [['sponsorship']], 'Sponsorship is money or support given in return for advertising.'),
      ],
    },
  ],
});
