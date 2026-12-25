import { course, eg, fc, fill, key, mcq, p, pg, REVIEW_DATE, table, tf, tip, ul, written } from './builders';
import type { Course } from './types';

const SPEC_REFS = (aqa: string, edexcel: string) => ({ 'aqa-gcse-psychology': aqa, 'edexcel-gcse-psychology': edexcel });

export const engKs4Psychology: Course = course({
  id: 'eng-ks4-psychology',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'psychology',
  title: 'GCSE Psychology',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Research methods and ethics, memory, perception, language and cognitive development, the brain, psychological problems and social influence. Mapped to the common core of AQA and Pearson Edexcel GCSE Psychology.',
  tutorId: 'echo',
  yearHint: 'Years 10–11',
  specs: ['aqa-gcse-psychology', 'edexcel-gcse-psychology'],
  sources: ['https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'ks4-psych-methods',
      title: 'Research methods and memory',
      strand: 'Research methods; memory',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How psychologists plan ethical research using experiments, observations, self-reports and case studies, and how the multi-store model explains short-term and long-term memory.',
      objectives: [
        'Describe research methods and ethical considerations.',
        'Explain models and theories of memory.',
        'Identify independent and dependent variables and evaluate research designs.',
      ],
      skills: ['Designing a study', 'Applying ethical guidelines', 'Explaining the multi-store model of memory'],
      specRefs: SPEC_REFS(
        'Cognition and behaviour: Research methods; Memory',
        'Topic 5: Memory; Topic 7: Research methods',
      ),
      lessons: [
        {
          id: 'g4ps-methods-memory',
          title: 'Research methods and memory',
          subtitle: 'How psychologists investigate the mind, and how memory works',
          objective: 'Describe core research methods and ethical guidelines, and explain how the multi-store model describes memory.',
          minutes: 11,
          tutorId: 'echo',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Independent variable (IV)', meaning: 'The variable the researcher changes or manipulates in an experiment.' },
            { term: 'Dependent variable (DV)', meaning: 'The variable the researcher measures to see the effect of the IV.' },
            { term: 'Ethics', meaning: 'Guidelines that protect participants’ welfare, dignity and rights in research.' },
            { term: 'Encoding', meaning: 'The process of changing information into a form that can be stored in memory.' },
            { term: 'Rehearsal', meaning: 'Repeating information to keep it in short-term memory and move it into long-term memory.' },
          ],
          flashcards: [
            fc('What is the difference between the IV and the DV?', 'The independent variable is changed by the researcher. The dependent variable is measured.'),
            fc('What are the three stores in the multi-store model of memory?', 'Sensory register, short-term memory (STM) and long-term memory (LTM).'),
            fc('Name two ethical guidelines for psychological research.', 'Any two of: informed consent, confidentiality, protection from harm, right to withdraw, no deception, debriefing.'),
          ],
          pages: [
            pg('g4ps-rm-p1', 'teach', 'How psychologists study behaviour', {
              tutorLine: 'Hello, I’m Echo. Psychology is the scientific study of the mind and behaviour. Let’s see how psychologists collect evidence fairly and ethically.',
              blocks: [
                p('**Psychology** is the scientific study of the mind and behaviour. Psychologists cannot simply ask people what they think and accept the answer, because people can be mistaken or want to please the researcher. Instead they use research methods and check that their evidence is reliable and valid.'),
                table(['Method', 'How it works', 'Strength', 'Limitation'], [
                  ['Laboratory experiment', 'The researcher changes the IV in a controlled setting and measures the DV', 'High control of extraneous variables, so cause and effect can be shown', 'Low ecological validity: the task may not feel like real life'],
                  ['Field experiment', 'The IV is changed in a natural setting such as a school or street', 'Higher ecological validity than a lab experiment', 'Less control over extraneous variables'],
                  ['Natural experiment', 'The IV occurs naturally, for example brain damage or a school changing its rules', 'Allows study of things that cannot be manipulated ethically', 'The researcher cannot control the IV or who is in the groups'],
                  ['Observation', 'Behaviour is watched and recorded without asking questions', 'Studies behaviour as it really happens', 'Observer bias and no access to thoughts'],
                  ['Questionnaire or interview', 'Participants report their own thoughts and feelings', 'Quick way to reach many people or explore answers in depth', 'Answers may be biased or untrue (social desirability)'],
                  ['Case study', 'One person, group or event is studied in great depth over time', 'Rich detail about rare cases', 'Hard to generalise because the sample is so small'],
                ]),
                p('In an experiment, the **independent variable (IV)** is what the researcher changes, and the **dependent variable (DV)** is what is measured. A **hypothesis** is a clear, testable prediction about the relationship between them. **Extraneous variables** are anything else that might affect the DV, such as tiredness or noise. A **control group** does not receive the experimental condition, so the researcher can compare results.'),
                key('An experiment must be reliable (consistent results on repeat) and valid (measuring what it claims to measure). Ethical guidelines protect participants.', 'Reliability, validity and ethics'),
                ul(['Informed consent: participants agree knowingly and can say no.', 'Right to withdraw: participants can stop at any time.', 'Confidentiality: personal data is kept private and anonymous.', 'Protection from harm: participants must not be caused distress or injury.', 'Avoid deception and always debrief: explain the true aim at the end.']),
                tip('When describing a study, always name the IV and the DV first. Many exam marks start there.', 'Exam tip'),
              ],
            }),
            pg('g4ps-rm-p2', 'example', 'Designing research and the multi-store model', {
              blocks: [
                eg('A memory experiment: aim, IV and DV', [
                  'Aim: to investigate whether background music affects memory.',
                  'IV: the sound condition — pop music or silence.',
                  'DV: the number of words recalled from a list of 20.',
                  'Hypothesis: participants who hear pop music will recall fewer words than those in silence.',
                  'Extraneous variables to control: time of day, age of participants, the word list used and volume of the music.',
                ], 'IV: sound condition (music or silence). DV: number of words recalled.'),
                eg('Spotting ethical problems', [
                  'A researcher asks volunteers to recall a painful memory while alone in a room, without telling them the aim.',
                  'Problems: risk of distress (protection from harm), deception, no clear right to withdraw.',
                  'Improvements: warn volunteers about the topic, allow them to stop, and debrief them fully afterwards.',
                  'If the data is published, names must not be used (confidentiality).',
                ], 'Protect participants from harm, avoid deception, allow withdrawal and debrief.'),
                p('**Memory** is the process of **encoding** (taking information in), **storing** (holding it) and **retrieving** (getting it back out). The **multi-store model** (Atkinson and Shiffrin, 1968) says information flows through three separate stores in order: the **sensory register**, **short-term memory (STM)** and **long-term memory (LTM)**.'),
                table(['Store', 'Capacity', 'Duration', 'Main encoding'], [
                  ['Sensory register', 'Very large', 'Very brief: under 1 second for images, 2–4 seconds for sounds', 'By the sense organ: iconic (visual) or echoic (sound)'],
                  ['Short-term memory (STM)', 'About 7 ± 2 items (Miller, 1956)', 'About 18–30 seconds without rehearsal', 'Mainly acoustic (by sound)'],
                  ['Long-term memory (LTM)', 'Virtually unlimited', 'Potentially a lifetime', 'Mainly semantic (by meaning)'],
                ]),
                p('**Rehearsal** keeps information in STM, and repeating it can transfer it to LTM. **Chunking**, such as remembering a phone number in groups of digits, helps STM hold more. Without rehearsal, information in STM is lost through displacement or decay.'),
                p('Evidence for the model includes case studies such as patient HM, who could not form new long-term memories after brain surgery, and experiments showing that words at the start (primacy) and end (recency) of a list are recalled best. A criticism is that the model is too simple: it treats STM as a single store, whereas later models such as the **working memory model** divide it into several parts.'),
              ],
            }),
            pg('g4ps-rm-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on research methods and memory. Read each one slowly.',
              questions: [
                mcq('g4ps-rm-p1', 'A psychologist tests whether background noise affects memory. What is the independent variable (IV)?', ['The background noise: noise or silence', 'The number of words recalled', 'The participants’ ages', 'The time of day'], 0, 'The IV is what the researcher changes. Here the researcher changes the sound condition: noise or silence. The number of words recalled is the DV.'),
                mcq('g4ps-rm-p2', 'Which research method involves watching and recording behaviour as it happens in a natural setting?', ['Observation', 'Laboratory experiment', 'Questionnaire', 'Correlation'], 0, 'Observation means watching and recording behaviour, often without the participants being asked questions.'),
                mcq('g4ps-rm-p3', 'In the multi-store model, what is the capacity of short-term memory?', ['About 7 ± 2 items', 'Unlimited', 'About 30 items', 'One item only'], 0, 'Miller (1956) suggested short-term memory holds about 7 ± 2 items, or chunks, at a time.'),
                fill('g4ps-rm-p4', 'Repeating information to keep it in short-term memory is called [[1]].', [['rehearsal']], 'Rehearsal keeps information in STM and helps transfer it to LTM.'),
                tf('g4ps-rm-p5', 'A field experiment usually has higher ecological validity than a laboratory experiment.', true, 'Field experiments happen in a more natural setting, so the behaviour is more like real life.'),
              ],
            }),
            pg('g4ps-rm-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ps-rm-q1', 'Reliability means a test gives consistent results each time it is used.', true, 'Reliable research gives consistent results when repeated. If it measures what it claims to, it is also valid.'),
                mcq('g4ps-rm-q2', 'A participant decides to stop taking part halfway through a study. Which ethical guideline does this show?', ['Right to withdraw', 'Confidentiality', 'Deception', 'Informed consent'], 0, 'The right to withdraw means participants can leave a study at any time, for any reason.'),
                mcq('g4ps-rm-q3', 'Which memory store holds information for potentially a lifetime?', ['Long-term memory', 'Short-term memory', 'Sensory register', 'Working memory'], 0, 'Long-term memory has a virtually unlimited capacity and duration, and mainly stores information by meaning.'),
              ],
              blocks: [key('IV = changed, DV = measured. Ethics protect participants through consent, withdrawal, confidentiality, no harm, no deception and a debrief. Memory passes through the sensory register, STM (about 7 ± 2 items, 18–30 seconds) and LTM (unlimited, mostly semantic). Rehearsal moves information into LTM.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Research methods and memory checkpoint',
        passMark: 0.7,
        minutes: 9,
        questions: [
          mcq('g4ps-rm-cp1', 'A researcher tests whether sleep affects memory and asks participants to sleep either 9 hours or 5 hours before a word test. What is the dependent variable?', ['The number of words recalled in the test', 'The amount of sleep', 'The participants’ ages', 'The room where the test takes place'], 0, 'The DV is what the researcher measures. Here it is the number of words recalled. The amount of sleep is the IV.'),
          mcq('g4ps-rm-cp2', 'What is the main strength of a laboratory experiment?', ['High control over extraneous variables, so cause and effect can be shown', 'It always feels like real life', 'It needs no ethical consideration', 'It studies large samples without consent'], 0, 'A lab experiment controls extraneous variables such as noise or time of day, so the researcher can be more confident that the IV caused the change in the DV.'),
          mcq('g4ps-rm-cp3', 'How long can information usually stay in short-term memory without rehearsal?', ['About 18–30 seconds', 'About 10 minutes', 'Less than 1 second', 'A lifetime'], 0, 'Short-term memory holds information for about 18–30 seconds unless it is rehearsed.'),
          written('g4ps-rm-cp4', 'Explain one ethical consideration a psychologist must address when studying memory with participants, and how they can address it.', 2, [
            { text: 'A named ethical issue, such as informed consent, protection from harm, right to withdraw, confidentiality or debriefing.', accepted: ['consent', 'harm', 'distress', 'withdraw', 'confidentiality', 'debrief', 'deception', 'privacy'] },
            { text: 'A practical step to deal with it, such as giving full information before the study, allowing participants to stop, anonymising data or explaining the real aim afterwards.', accepted: ['allow them to stop', 'stop at any time', 'withdraw', 'anonymise', 'anonymous', 'explain the aim', 'tell them the aim', 'full information', 'warn', 'no names', 'keep data private', 'ask permission'] },
          ], 'One ethical consideration is protection from harm. The researcher can make sure participants are not caused distress by warning them about the memory task, reminding them that they can stop at any time, and debriefing them afterwards.', 'Name one ethical issue, then state a practical step the researcher can take.', { hint: 'Think about consent, stopping, distress or privacy.' }),
          tf('g4ps-rm-cp5', 'Information in long-term memory is mainly encoded by meaning (semantically).', true, 'Long-term memory mainly uses semantic encoding, while short-term memory mainly uses acoustic encoding.'),
        ],
      },
      booster: [
        tf('g4ps-rm-b1', 'In an experiment, the dependent variable is the variable the researcher measures.', true, 'The dependent variable is measured. The independent variable is changed or manipulated.'),
        mcq('g4ps-rm-b2', 'Which memory store receives information first from the senses?', ['Sensory register', 'Short-term memory', 'Long-term memory', 'Episodic memory'], 0, 'The sensory register holds information from the senses for a very brief time before it passes to short-term memory.'),
        fill('g4ps-rm-b3', 'Giving participants a full explanation of the study at the end is called a [[1]].', [['debrief', 'debriefing']], 'A debrief explains the true aim of the study and checks that participants are content afterwards.'),
      ],
    },
    {
      id: 'ks4-psych-development',
      title: 'Perception, language and development',
      strand: 'Cognitive psychology',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How the brain turns sensations into perception using depth cues and constancies, how children learn language, and how Piaget and Vygotsky explained cognitive development.',
      objectives: [
        'Explain perceptual processes, including depth cues, constancies and the direct and constructivist theories.',
        'Describe the stages of language development and the main theories that explain it.',
        'Explain Piaget’s and Vygotsky’s theories of cognitive development.',
      ],
      skills: ['Identifying depth cues', 'Comparing theories of perception and language', 'Applying Piaget and Vygotsky to examples'],
      specRefs: SPEC_REFS(
        'Cognition and behaviour: Perception; Language, thought and communication; Development',
        'Topic 8: Perception; Topic 6: Language, thought and communication; Topic 1: Development',
      ),
      lessons: [
        {
          id: 'g4ps-perception',
          title: 'Perception, language and development',
          subtitle: 'From the senses to the mind: seeing, speaking and growing',
          objective: 'Explain how perception and depth cues work, describe the stages and theories of language development, and compare Piaget with Vygotsky.',
          minutes: 12,
          tutorId: 'echo',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sensation', meaning: 'Detecting a stimulus from the environment through the senses.' },
            { term: 'Perception', meaning: 'The brain’s interpretation of sensations, making sense of what we detect.' },
            { term: 'Constancy', meaning: 'Perceiving an object as the same even when the image on the eye changes, such as size or shape constancy.' },
            { term: 'Schema', meaning: 'A mental framework of knowledge and expectations that helps us organise and understand information.' },
            { term: 'Scaffolding', meaning: 'Support from a more able person who breaks a task into small steps until the learner can do it alone.' },
          ],
          flashcards: [
            fc('Give two monocular depth cues.', 'Any two of: relative size, height in plane, occlusion (superimposition), linear perspective, texture gradient.'),
            fc('What are Piaget’s four stages of cognitive development, in order?', 'Sensorimotor, preoperational, concrete operational, formal operational.'),
            fc('What is the zone of proximal development?', 'The gap between what a child can do alone and what they can do with help from a more able person.'),
          ],
          pages: [
            pg('g4ps-pd-p1', 'teach', 'From sensation to perception', {
              tutorLine: 'Hello again, I’m Echo. Your eyes take in light, but it is your brain that works out what you are seeing. That gap between sensing and understanding is perception.',
              blocks: [
                p('**Sensation** is detecting a stimulus from the environment through the senses. **Perception** is the brain interpreting those sensations to make sense of them. For example, light on the retina is sensation; recognising a friend’s face is perception. Perception is an active process: the brain uses clues and past experience to build a stable picture of the world.'),
                p('**Depth cues** are the clues we use to judge how far away things are. **Binocular cues** use both eyes. **Retinal disparity** is the small difference between the image in each eye. **Convergence** is the eyes turning inwards as an object comes closer.'),
                table(['Monocular depth cue (one eye)', 'What it means', 'Example'], [
                  ['Relative size', 'Objects that look larger are usually closer', 'A nearby tree looks much bigger than a distant one of the same kind'],
                  ['Height in plane', 'Objects higher up in the visual field are usually further away', 'A row of street lamps higher in the picture is further down the road'],
                  ['Occlusion (superimposition)', 'An object that blocks part of another is in front of it', 'A mug covering part of the table edge is closer to you'],
                  ['Linear perspective', 'Parallel lines seem to meet at a vanishing point in the distance', 'Railway tracks seeming to meet on the horizon'],
                  ['Texture gradient', 'Texture becomes finer and less detailed with distance', 'Cobbles on a road look clearer in the foreground than far away'],
                ]),
                p('**Constancies** keep our perception stable even when the image on the eye changes. **Size constancy**: a friend looks tiny across a field, but we still know they are their usual height. **Shape constancy**: a door looks rectangular from the front and slanted from the side, but we know its true shape. **Colour constancy**: a red apple looks red in dim light or bright light.'),
                p('Two theories explain perception. **Gibson’s direct theory** says perception is bottom-up: the environment provides enough invariant information (information that stays the same, such as the pattern of looming as something approaches) to perceive it directly, without needing past experience. **Gregory’s constructivist theory** says perception is top-down: we use past experience, expectations and hypotheses to make inferences about what we see. Visual illusions, where our expectations mislead us, support Gregory’s view.'),
                key('Sensation is detecting; perception is interpreting. Depth cues can be binocular or monocular. Constancies keep objects stable in our perception.', 'Remember'),
              ],
            }),
            pg('g4ps-pd-p2', 'example', 'Language and cognitive development', {
              blocks: [
                eg('Which depth cue is being used?', [
                  'A photograph shows a person holding a tower so that it looks as if the tower is resting on their hand.',
                  'Both people and tower look similar in height in the picture, but we know the tower is far away and huge.',
                  'The photographer used relative size and height in plane. Size constancy helps us understand that the tower is really much larger.',
                ], 'Relative size and height in plane (monocular cues).'),
                p('**Language** is a system of symbols and rules we use to communicate. It has several parts: **phonology** (speech sounds), **morphology** (how words are built), **semantics** (meaning), **syntax** (grammar and word order) and **pragmatics** (using language socially).'),
                table(['Stage of language development', 'Typical age', 'Example'], [
                  ['Babbling', 'Around 6–9 months', 'Repeating sounds such as “bababa”'],
                  ['Holophrastic (one-word)', 'Around 12–18 months', '“Milk” to mean “I want milk”'],
                  ['Two-word', 'Around 18–24 months', '“Want milk”, “big dog”'],
                  ['Telegraphic', 'Around 2–3 years', '“Daddy go work” — content words only'],
                  ['Full sentences and grammar', 'From about 3 years', '“I want to go to the park.” Overgeneralisation errors such as “goed” show rules are being learned.'],
                ]),
                p('Theories of how children learn language: **behaviourist theory (Skinner)** says children imitate adults and are reinforced with praise and attention. **Nativist theory (Chomsky)** says humans are born with a language acquisition device (LAD) and a universal grammar, which is why children learn rules quickly and say things they have never heard. **Interactionist theory (Bruner)** says language develops through social interaction, child-directed speech and scaffolding; the child’s desire to communicate with carers drives learning.'),
                p('**Piaget** said children’s thinking develops through four stages as they build **schemas** (mental frameworks) by adapting to the world:'),
                table(['Piaget’s stage', 'Approximate age', 'What develops'], [
                  ['Sensorimotor', '0–2 years', 'Object permanence: knowing things still exist when out of sight'],
                  ['Preoperational', '2–7 years', 'Symbolic play and language, but thinking is egocentric and lacks conservation'],
                  ['Concrete operational', '7–11 years', 'Logical thinking about concrete things; conservation and decentration develop'],
                  ['Formal operational', '11 years and over', 'Abstract, hypothetical and systematic reasoning'],
                ]),
                p('**Vygotsky** argued that learning is social. The **zone of proximal development (ZPD)** is the gap between what a child can do alone and what they can do with help. **Scaffolding** is the support an adult or more able peer gives, such as prompts and small steps, which is reduced as the child becomes more skilled. Vygotsky also saw language as a tool for thinking.'),
                tip('In exam answers, use the key terms accurately: “conservation”, “egocentrism”, “ZPD”, “scaffolding”, “innate”, “reinforcement”.', 'Exam tip'),
              ],
            }),
            pg('g4ps-pd-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on perception, language and development. Take your time.',
              questions: [
                mcq('g4ps-pd-p1', 'Which of these is a monocular depth cue?', ['Height in plane', 'Retinal disparity', 'Convergence', 'Binocular disparity'], 0, 'Height in plane uses one eye only. Retinal disparity and convergence need both eyes, so they are binocular cues.'),
                mcq('g4ps-pd-p2', 'A child says that a tall glass holds more water than a short, wide glass, even though both hold the same amount. In which of Piaget’s stages is this most typical?', ['Preoperational stage', 'Sensorimotor stage', 'Concrete operational stage', 'Formal operational stage'], 0, 'Lack of conservation is typical of the preoperational stage (roughly 2–7 years). Conservation develops in the concrete operational stage.'),
                mcq('g4ps-pd-p3', 'Which theory says children learn language mainly through imitation and reinforcement?', ['Behaviourist theory (Skinner)', 'Nativist theory (Chomsky)', 'Interactionist theory (Bruner)', 'Constructivist theory (Gregory)'], 0, 'Skinner’s behaviourist theory explains language learning through imitation of adults and reinforcement such as praise.'),
                fill('g4ps-pd-p4', 'When an adult supports a child by breaking a task into small steps, this is called [[1]].', [['scaffolding']], 'Scaffolding is the temporary support given within the zone of proximal development, which is reduced as the learner becomes more able.'),
                tf('g4ps-pd-p5', 'Chomsky’s nativist theory says humans are born with a language acquisition device.', true, 'Chomsky argued that children are born with an innate capacity to learn language, which he called a language acquisition device.'),
              ],
            }),
            pg('g4ps-pd-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ps-pd-q1', 'Perception is the brain’s interpretation of information from the senses.', true, 'Sensation is detecting a stimulus; perception is the brain making sense of it.'),
                mcq('g4ps-pd-q2', 'Which theory of perception says we use past experience and expectations to make sense of what we see (top-down processing)?', ['Gregory’s constructivist theory', 'Gibson’s direct theory', 'Piaget’s stage theory', 'Chomsky’s nativist theory'], 0, 'Gregory argued that perception is a construction based on past experience and hypotheses (top-down). Gibson argued perception is direct (bottom-up).'),
                mcq('g4ps-pd-q3', 'Object permanence — knowing that things still exist when out of sight — develops in which of Piaget’s stages?', ['Sensorimotor stage', 'Preoperational stage', 'Concrete operational stage', 'Formal operational stage'], 0, 'Object permanence develops in the sensorimotor stage, roughly the first two years of life.'),
              ],
              blocks: [key('Perception interprets sensation. Depth cues are binocular (retinal disparity, convergence) or monocular (relative size, height in plane, occlusion, linear perspective, texture gradient). Gibson = direct; Gregory = constructivist. Language moves from babbling to one-word, two-word, telegraphic and then full sentences. Piaget: sensorimotor, preoperational, concrete operational, formal operational. Vygotsky: ZPD and scaffolding.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Perception, language and development checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4ps-pd-cp1', 'A door looks rectangular when you face it and slanted when you see it from an angle, yet you still know it is the same door. What is this?', ['Shape constancy', 'Size constancy', 'Colour constancy', 'Retinal disparity'], 0, 'Shape constancy lets us perceive an object’s true shape even when the image on the eye changes with viewing angle.'),
          mcq('g4ps-pd-cp2', 'A book covers part of the table behind it. Which depth cue makes the book appear closer?', ['Occlusion (superimposition)', 'Relative size', 'Linear perspective', 'Convergence'], 0, 'Occlusion means one object blocks part of another. The object doing the blocking is perceived as closer.'),
          mcq('g4ps-pd-cp3', 'At around what age do most children say their first single words, such as “milk”?', ['Around 12 months', 'Around 3 months', 'Around 3 years', 'Around 6 years'], 0, 'The holophrastic, or one-word, stage typically begins at around 12–18 months.'),
          written('g4ps-pd-cp4', 'Explain one difference between Piaget’s and Vygotsky’s views of cognitive development.', 2, [
            { text: 'A point about Piaget: he saw development as happening in stages as the child builds schemas through its own activity and maturation.', accepted: ['stages', 'schema', 'schemas', 'on their own', 'individual', 'alone', 'maturation', 'discover', 'explore', 'ages'] },
            { text: 'A point about Vygotsky: he saw development as social, guided by more able people through the zone of proximal development and scaffolding, with language as a tool of thought.', accepted: ['social', 'culture', 'more able', 'adult', 'scaffolding', 'zone of proximal development', 'zpd', 'language', 'help', 'guidance', 'interaction'] },
          ], 'Piaget saw cognitive development as happening in stages as each child builds schemas through its own activity, whereas Vygotsky saw development as social: children learn through interaction with more able people, who provide scaffolding within the zone of proximal development and use language to guide thinking.', 'State one idea from each theorist and show how they differ.', { hint: 'Think about stages and schemas versus social help and language.' }),
          fill('g4ps-pd-cp5', 'The gap between what a child can do alone and what they can do with help is called the zone of [[1]] development.', [['proximal']], 'Vygotsky called this gap the zone of proximal development (ZPD).'),
        ],
      },
      booster: [
        mcq('g4ps-pd-b1', 'Which depth cue needs both eyes?', ['Retinal disparity', 'Occlusion', 'Height in plane', 'Texture gradient'], 0, 'Retinal disparity is a binocular cue: it comes from the slightly different image each eye receives.'),
        mcq('g4ps-pd-b2', 'What is the term for the mental frameworks that help us organise and understand information?', ['Schema', 'Scaffolding', 'Conservation', 'Constancy'], 0, 'A schema is a mental framework built from experience. Piaget said children adapt schemas as they grow.'),
        tf('g4ps-pd-b3', 'A child saying “I goed” instead of “I went” is evidence that the child is applying a grammar rule.', true, 'Overgeneralising the past-tense rule shows that the child has learned a rule rather than only copied adults.'),
      ],
    },
    {
      id: 'ks4-psych-social',
      title: 'The brain, psychological problems and social influence',
      strand: 'Biopsychology and social psychology',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How the nervous system and brain areas work, how psychologists study the brain, the characteristics and treatments of psychological problems such as depression, and why people conform, obey and fail to help.',
      objectives: [
        'Describe brain structure and ways to treat psychological problems.',
        'Explain social influence and its effects.',
        'Describe the nervous system, neurons and how the brain is studied.',
      ],
      skills: ['Linking brain areas to functions', 'Evaluating treatments', 'Explaining conformity, obedience and bystander behaviour with evidence'],
      specRefs: SPEC_REFS(
        'Social context and behaviour: Social influence; Brain and neuropsychology; Psychological problems',
        'Topic 3: Social influence; Topic 4: The brain and neuropsychology; Topic 2: Psychological problems',
      ),
      lessons: [
        {
          id: 'g4ps-brain-social',
          title: 'The brain, psychological problems and social influence',
          subtitle: 'How biology and other people shape our behaviour',
          objective: 'Describe the nervous system, brain areas and treatments for depression, and explain conformity, obedience and bystander behaviour with key studies.',
          minutes: 12,
          tutorId: 'echo',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Neuron', meaning: 'A nerve cell that sends electrical and chemical signals through the nervous system.' },
            { term: 'Neurotransmitter', meaning: 'A chemical that carries a signal across the synapse from one neuron to another.' },
            { term: 'Localisation of function', meaning: 'The idea that specific areas of the brain are responsible for particular behaviours and abilities.' },
            { term: 'Conformity', meaning: 'Changing your behaviour or beliefs to match the views of a group.' },
            { term: 'Obedience', meaning: 'Following an order from a person in authority, even if you would not have done it otherwise.' },
          ],
          flashcards: [
            fc('Give two ways psychologists study the brain.', 'Any two of: EEG, fMRI, post-mortem examination.'),
            fc('What percentage of participants obeyed to 450 volts in Milgram’s study?', '65%. All participants went to at least 300 volts.'),
            fc('What are the two main types of treatment for depression described at GCSE?', 'Anti-depressant medication (SSRIs) and talking therapies such as cognitive behavioural therapy (CBT).'),
          ],
          pages: [
            pg('g4ps-bs-p1', 'teach', 'The brain and the nervous system', {
              tutorLine: 'Hello again, I’m Echo. Your brain is the control centre for everything you think, feel and do. Let’s look at how it is organised.',
              blocks: [
                p('The **nervous system** sends messages around the body. The **central nervous system (CNS)** is the brain and the spinal cord. The **peripheral nervous system** links the CNS to the rest of the body, carrying instructions to muscles and information from the senses. The **autonomic nervous system** controls automatic responses such as heart rate, including the fight-or-flight response to stress.'),
                p('The nervous system is built from **neurons**, which carry electrical impulses. At the end of a neuron, chemicals called **neurotransmitters** cross a tiny gap called a **synapse** to pass the signal to the next neuron. **Serotonin** is one neurotransmitter linked to mood and sleep.'),
                table(['Brain area', 'Main functions', 'What may happen if it is damaged'], [
                  ['Frontal lobe', 'Movement, planning, decision making, problem solving and speech production (Broca’s area)', 'Difficulty planning or speaking fluently'],
                  ['Parietal lobe', 'Touch, spatial awareness and linking senses', 'Problems judging the position of things or sensing touch'],
                  ['Temporal lobe', 'Hearing, recognising sounds and language understanding (Wernicke’s area)', 'Problems understanding speech or recognising sounds'],
                  ['Occipital lobe', 'Vision', 'Blind spots or difficulty recognising objects'],
                  ['Cerebellum', 'Balance, coordination and smooth movement', 'Clumsiness or poor balance'],
                  ['Brain stem', 'Automatic functions such as breathing, heart rate and swallowing', 'Life-threatening loss of automatic functions'],
                  ['Hypothalamus', 'Temperature control, hunger, thirst, sleep and the stress response', 'Problems controlling body temperature or appetite'],
                ]),
                p('The two halves of the brain are called **hemispheres**. They are linked by a bundle of nerves called the **corpus callosum** and have specialised roles: for most people, the left hemisphere handles language and logic, while the right handles spatial and musical skills. The idea that particular areas do particular jobs is called **localisation of function**.'),
                table(['How the brain is studied', 'What it does', 'Evaluation'], [
                  ['EEG (electroencephalogram)', 'Electrodes on the scalp record electrical activity', 'Good at showing when activity happens; poor at showing exactly where'],
                  ['fMRI (functional magnetic resonance imaging)', 'Scans show blood flow and oxygen use while a person does a task', 'Shows activity in detail; expensive and shows activity, not proof of function'],
                  ['Post-mortem examination', 'The brain is studied after death, often comparing healthy and damaged areas', 'Shows detailed structure; cannot show what the person did in life'],
                ]),
                key('Neurons send signals across synapses using neurotransmitters. Specific brain areas perform specific functions, so damage can cause particular difficulties.', 'Remember'),
              ],
            }),
            pg('g4ps-bs-p2', 'example', 'Social influence and psychological problems', {
              blocks: [
                p('**Conformity** means changing your behaviour or beliefs to match a group. In **Asch’s (1951)** line-judgement study, participants compared a target line with three comparison lines. Most answers were easy, but on 12 critical trials confederates (actors) gave the same wrong answer. About **37%** of answers conformed to the wrong majority, 75% of participants conformed at least once, and 5% conformed every time. When one confederate gave the correct answer, conformity fell sharply.'),
                p('There are two explanations. **Normative social influence** is conformity because we want to be liked and accepted by the group. **Informational social influence** is conformity because we believe the group has better information than we do (we think the group is right).'),
                p('**Obedience** means following an order from an authority figure. In **Milgram’s (1963)** study, 40 men were told by an experimenter to give electric shocks to a “learner” (a confederate) for wrong answers. All participants went to 300 volts, where the learner first protested, and **65% went all the way to 450 volts**. Obedience was lower when the learner was close by, when the experimenter was absent, and when another participant refused to obey (peer support). Explanations include legitimate authority, gradual commitment (the get-the-foot-in-the-door effect) and seeing the researcher as responsible.'),
                p('The **bystander effect** is the finding that people are less likely to help a victim when other people are present. Reasons include **diffusion of responsibility** (someone else will help), pluralistic ignorance (looking to others to judge the emergency) and not knowing how to help. In **Piliavin et al.’s (1969)** subway study, passengers were more likely to help a victim who seemed ill than one who appeared drunk, and larger groups sometimes helped faster because more people could act.'),
                p('**Psychological problems** such as **depression** have behavioural, emotional and cognitive characteristics. Emotionally, a person may feel sad, hopeless or worthless; behaviourally, they may withdraw from others or move and speak more slowly; cognitively, they may have negative thoughts about themselves and the future. **OCD (obsessive-compulsive disorder)** involves unwanted recurring obsessions and compulsions that reduce anxiety.'),
                table(['Treatment', 'How it works', 'Type'], [
                  ['Cognitive behavioural therapy (CBT)', 'A trained therapist helps the person notice and change unhelpful thoughts and behaviours', 'Psychological (talking) therapy'],
                  ['Antidepressants (SSRIs)', 'Medicine increases the level of serotonin in the brain', 'Biological therapy'],
                ]),
                eg('Choosing the right treatment', [
                  'A patient has low mood, avoids friends and believes things will not get better.',
                  'CBT would help the patient challenge negative thoughts and plan small activities to start seeing people again.',
                  'SSRIs could be prescribed by a doctor to raise serotonin levels if the depression is moderate or severe.',
                  'The best treatment depends on the person: many people benefit from talking therapy, medication, or both.',
                ], 'Talking therapy (CBT), medication (SSRIs), or both, depending on the person and the advice of a doctor.'),
              ],
            }),
            pg('g4ps-bs-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on the brain and social influence. Read every option before you choose.',
              questions: [
                mcq('g4ps-bs-p1', 'Which part of the brain is mainly responsible for vision?', ['Occipital lobe', 'Temporal lobe', 'Frontal lobe', 'Cerebellum'], 0, 'The occipital lobe, at the back of the brain, contains the visual cortex and processes information from the eyes.'),
                mcq('g4ps-bs-p2', 'In Milgram’s obedience study, what percentage of participants went all the way to 450 volts?', ['65%', '35%', '10%', '100%'], 0, '65% of participants obeyed the experimenter all the way to 450 volts. All participants went to at least 300 volts.'),
                mcq('g4ps-bs-p3', 'In Asch’s conformity study, what happened when one confederate gave the correct answer?', ['Conformity decreased', 'Conformity increased', 'Conformity stayed exactly the same', 'Participants refused to answer'], 0, 'When one confederate broke the unanimous wrong majority, conformity fell sharply, because the participant had an ally.'),
                fill('g4ps-bs-p4', 'The tendency to help less when other people are present, because responsibility is shared, is called the [[1]] effect.', [['bystander']], 'The bystander effect is the finding that people are less likely to help when others are around.'),
                tf('g4ps-bs-p5', 'A neuron passes a signal to another neuron across a gap called a synapse.', true, 'The gap between neurons is the synapse. Neurotransmitters carry the chemical signal across it.'),
              ],
            }),
            pg('g4ps-bs-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ps-bs-q1', 'The cerebellum mainly controls balance and coordination.', true, 'The cerebellum, at the back of the brain below the cerebrum, coordinates balance and smooth movement.'),
                mcq('g4ps-bs-q2', 'Which of these is a talking therapy used to treat depression?', ['Cognitive behavioural therapy (CBT)', 'Antidepressant medication (SSRIs)', 'EEG', 'fMRI'], 0, 'CBT is a psychological (talking) therapy. SSRIs are medication. EEG and fMRI are ways to study the brain.'),
                mcq('g4ps-bs-q3', '“Normative social influence” explains conformity as the result of…', ['wanting to be liked and accepted by the group', 'believing the group knows the right answer', 'fear of being shocked', 'being ordered to obey'], 0, 'Normative social influence is conforming to fit in and be accepted. Believing the group is right is informational social influence.'),
              ],
              blocks: [key('Neurons communicate across synapses. Each lobe has specialised functions (occipital = vision, frontal = movement and speech production, temporal = hearing and language understanding, cerebellum = balance). Asch: about 37% conformity, falling with a dissenting ally. Milgram: 65% obeyed to 450 volts. Bystander effect: diffusion of responsibility. Depression can be treated with CBT, SSRIs, or both.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Brain, psychological problems and social influence checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4ps-bs-cp1', 'Which method records electrical activity in the brain using electrodes placed on the scalp?', ['EEG', 'fMRI scan', 'Post-mortem examination', 'Blood test'], 0, 'An EEG uses electrodes on the scalp to record electrical activity. fMRI measures blood flow and oxygen use.'),
          mcq('g4ps-bs-cp2', 'Which of these is a COGNITIVE characteristic of depression?', ['Negative thoughts about the self, the world and the future', 'Crying for no clear reason', 'Staying in bed all day', 'Feeling sad and hopeless'], 0, 'Negative thinking is cognitive. Crying is behavioural; feeling sad and hopeless is emotional.'),
          mcq('g4ps-bs-cp3', 'Why is a post-mortem examination useful for studying the brain?', ['It allows detailed study of brain structure after death', 'It shows live brain activity during a task', 'It measures electrical activity on the scalp', 'It can prove the cause of a person’s behaviour by itself'], 0, 'A post-mortem allows detailed study of the structure of the brain after death, for example comparing damaged and healthy areas. It cannot show activity during life.'),
          written('g4ps-bs-cp4', 'Explain one reason why people obeyed in Milgram’s study.', 2, [
            { text: 'A valid reason, such as legitimate authority, gradual commitment (foot-in-the-door), the researcher taking responsibility, or the setting (a university).', accepted: ['legitimate authority', 'authority', 'scientist', 'experimenter', 'gradual', 'small steps', 'commitment', 'responsibility', 'university', 'prestigious', 'experiment', 'lab coat'] },
            { text: 'An explanation of how it increased obedience, for example participants believed the experimenter was responsible or that they had already gone too far to stop.', accepted: ['responsible', 'blame', 'already', 'too far', 'continued', 'small request', 'small step', 'escalated', 'trusted', 'expert', 'legitimate', 'did not feel', 'not responsible'] },
          ], 'One reason is legitimate authority: the experimenter was a scientist in a university laboratory, so participants trusted him as a legitimate authority. They believed he was responsible for the shocks and continued because each step was only slightly higher than the last.', 'Name one explanation, then say how it increased obedience. Use evidence from the study.', { hint: 'Think about the experimenter, the setting and the small steps.' }),
          fill('g4ps-bs-cp5', 'The bundle of nerve fibres that links the two hemispheres of the brain is called the [[1]].', [['corpus callosum']], 'The corpus callosum connects the left and right hemispheres and allows them to communicate.'),
        ],
      },
      booster: [
        mcq('g4ps-bs-b1', 'Which brain area is most closely linked with producing speech?', ['Broca’s area in the frontal lobe', 'The occipital lobe', 'The cerebellum', 'The brain stem'], 0, 'Broca’s area, in the frontal lobe, is involved in producing speech. Wernicke’s area, in the temporal lobe, is linked to understanding language.'),
        mcq('g4ps-bs-b2', 'What is diffusion of responsibility?', ['Feeling less personally responsible for helping when others are present', 'Copying a group’s wrong answer so that you fit in', 'Following an order from an authority figure', 'A chemical crossing the synapse'], 0, 'When others are around, people may feel that someone else will act, so each person feels less responsible. This helps explain the bystander effect.'),
        tf('g4ps-bs-b3', 'Antidepressant medication such as SSRIs works by increasing the levels of serotonin in the brain.', true, 'SSRIs are prescribed for depression and raise serotonin levels, which is thought to improve mood.'),
      ],
    },
  ],
});
