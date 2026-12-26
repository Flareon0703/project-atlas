import { eg, fc, fill, key, match, mcq, multi, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** England post-16 expansions: A-Level Psychology, Sociology, Economics and Business. */
export const expE11: TopicExpansion[] = [
  {
    courseId: 'eng-post16-psychology',
    topic: {
      id: 'p16-psych-intro',
      title: 'Introductory topics',
      strand: 'Introductory psychology',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Core A-Level topics: why people conform and obey, how memory works and fails, and how early attachment shapes development.',
      objectives: ['Explain social influence, memory and attachment.'],
      lessons: [
        {
          id: 'xl-p16-psych-intro',
          title: 'Conformity, memory and attachment',
          subtitle: 'Three core areas of psychology',
          objective: 'Explain types of conformity, models of memory and styles of attachment.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Conformity', meaning: 'A change in behaviour or belief in response to real or imagined pressure from others.' },
            { term: 'Internalisation', meaning: 'Conformity where a person takes on a group’s beliefs as their own.' },
            { term: 'Attachment', meaning: 'A lasting emotional bond between an infant and a caregiver.' },
          ],
          flashcards: [
            fc('What are the three types of conformity?', 'Compliance, identification and internalisation.'),
            fc('What does the multi-store model say memory has?', 'Sensory memory, short-term memory and long-term memory.'),
          ],
          pages: [
            pg('p16-psych-intro-1', 'teach', 'Social influence, memory and attachment', {
              tutorLine: 'Let us look at three core areas of psychology: how people influence each other, how memory works, and how infants form bonds.',
              blocks: [
                p('**Social influence** studies how others change what we think and do. **Conformity** has three types: **compliance** (going along in public while privately disagreeing), **identification** (changing to be like a group or figure, often temporary) and **internalisation** (accepting the belief privately as well as publicly, so it lasts). **Obedience** is following an order from an authority figure. Research suggests people obey more when the authority is seen as legitimate and close by, and less when they have social support to disobey.'),
                p('**Memory** is often described with the multi-store model: a sensory register holds information for a moment, short-term memory holds a small amount for seconds without rehearsal, and long-term memory stores information for long periods. Short-term memory relies mainly on sound; long-term memory relies mainly on meaning. Rehearsal helps move information into long-term memory. Forgetting can come from interference, retrieval failure, or misleading information after an event, which matters for eyewitness testimony.'),
                p('**Attachment** is a lasting emotional bond between an infant and a caregiver. Secure infants use the caregiver as a safe base to explore, while insecure-avoidant and insecure-resistant infants show different patterns of distress and comfort-seeking. Early attachments are thought to shape an internal working model that influences later relationships. Learning theory explains attachment through feeding and comfort, while biological and evolutionary views stress the need for closeness and protection.'),
                table(['Type of conformity', 'Public behaviour', 'Private belief'], [
                  ['Compliance', 'Changes', 'Stays the same'],
                  ['Identification', 'Changes', 'Changes while the group matters'],
                  ['Internalisation', 'Changes', 'Changes and lasts'],
                ]),
                key('Conformity can be compliance, identification or internalisation; memory is studied through models; attachment is a lasting bond that influences later development.', 'Remember'),
                tip('A common mistake is to call compliance internalisation. Ask yourself: does the person’s private belief really change?', 'Exam tip'),
              ],
            }),
            pg('p16-psych-intro-2', 'example', 'Classify and explain', {
              blocks: [
                eg('Which type of conformity is this?', ['A pupil laughs at a joke they do not find funny because the rest of the group is laughing.', 'Their public behaviour changes, but their private view does not.', 'This matches compliance.'], 'Compliance'),
                eg('Which memory store holds the number?', ['You look up a phone number and repeat it to yourself for a few seconds while dialling.', 'The number is held briefly in short-term memory, which has limited capacity.', 'Without rehearsal it is quickly lost or overwritten.'], 'Short-term memory'),
                tip('In application questions, name the concept and then show which part of the scenario matches its definition.', 'Quick tip'),
              ],
            }),
            pg('p16-psych-intro-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Read each option carefully.',
              questions: [
                mcq('xq-p16-psych-intro-p1', 'Which type of conformity involves a person privately accepting a group’s beliefs as their own?', ['Compliance', 'Identification', 'Internalisation', 'Obedience'], 2, 'Internalisation is the deepest type: the person accepts the group’s beliefs privately, so the change is lasting.'),
                tf('xq-p16-psych-intro-p2', 'Short-term memory has a limited capacity.', true, 'Short-term memory holds only a small amount of information, often described as about seven items (plus or minus two), and for only a short time without rehearsal.'),
                fill('xq-p16-psych-intro-p3', 'Short-term memory relies mainly on sound, while long-term memory relies mainly on [[1]].', [['meaning', 'semantics']], 'Short-term memory codes information acoustically (by sound), while long-term memory codes it semantically (by meaning).'),
              ],
            }),
            pg('p16-psych-intro-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-psych-intro-q1', 'Which factor helps explain why people obey an authority figure?', ['The authority figure is recognised as legitimate', 'The authority figure gives orders by phone from far away', 'The person has strong social support to disobey', 'The order comes from a friend with no authority'], 0, 'Obedience is higher when the authority is seen as legitimate and is close at hand. Distance and social support for disobedience tend to reduce it.'),
                match('xq-p16-psych-intro-q2', 'Match each concept to its definition.', ['Compliance', 'Internalisation', 'Attachment'], ['Taking a group’s beliefs as your own', 'A lasting emotional bond with a caregiver', 'Going along with a group publicly while privately disagreeing'], [2, 0, 1], 'Compliance is public agreement without private change, internalisation is private acceptance, and attachment is an enduring emotional bond with a caregiver.'),
                fill('xq-p16-psych-intro-q3', 'The strange situation is used to classify attachment as secure, insecure-avoidant or insecure-[[1]].', [['resistant']], 'The strange situation identifies secure, insecure-avoidant and insecure-resistant attachment patterns in infants.'),
              ],
              blocks: [key('Social influence explains conformity and obedience, memory models explain how information is stored and lost, and attachment explains early emotional bonds.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Introductory topics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-psych-intro-c1', 'Which memory store holds information for only a moment before it is lost or passed on?', ['Long-term memory', 'Short-term memory', 'Sensory memory', 'Working memory'], 2, 'The sensory register holds incoming information for a very brief moment before it is attended to or lost.'),
          tf('xq-p16-psych-intro-c2', 'In the multi-store model, rehearsal helps move information from short-term memory into long-term memory.', true, 'Rehearsal keeps information in short-term memory and helps transfer it into long-term memory.'),
          multi('xq-p16-psych-intro-c3', 'Which of these are commonly described as attachment types observed in the strange situation?', ['Secure', 'Insecure-avoidant', 'Insecure-resistant', 'Authoritative'], [0, 1, 2], 'Secure, insecure-avoidant and insecure-resistant are attachment types. Authoritative describes a parenting style, not an attachment type.'),
          fill('xq-p16-psych-intro-c4', 'Changing public behaviour to fit in while privately disagreeing is called [[1]].', [['compliance']], 'Compliance changes public behaviour only; the person still disagrees privately.'),
        ],
      },
      booster: [
        mcq('xq-p16-psych-intro-b1', 'Which explanation says attachment forms through the link between the caregiver and feeding or comfort?', ['Learning theory', 'Evolutionary theory only', 'Cognitive theory only', 'Labelling theory'], 0, 'Learning theory explains attachment as learned through association between the caregiver and food or comfort.'),
        tf('xq-p16-psych-intro-b2', 'Leading questions can distort an eyewitness’s memory of an event.', true, 'Research on eyewitness testimony shows that the wording of questions after an event can change how people remember it.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-psychology',
    topic: {
      id: 'p16-psych-context',
      title: 'Psychology in context',
      strand: 'Approaches and methods',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare psychological approaches, explain how the brain and body shape behaviour, and describe core research methods.',
      objectives: ['Describe approaches, biopsychology and research methods.'],
      lessons: [
        {
          id: 'xl-p16-psych-context',
          title: 'Approaches, the brain and research methods',
          subtitle: 'Explaining behaviour and studying it',
          objective: 'Describe the main psychological approaches, biopsychology and core research methods.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Behaviourist approach', meaning: 'The view that psychology should study observable behaviour and how it is learned through conditioning.' },
            { term: 'Neurotransmitter', meaning: 'A chemical messenger that carries signals between nerve cells.' },
            { term: 'Operationalisation', meaning: 'Defining a variable in a way that can be measured clearly.' },
          ],
          flashcards: [
            fc('What do behaviourists focus on?', 'Observable behaviour and learning through conditioning.'),
            fc('Which research method measures the relationship between two variables?', 'A correlation.'),
          ],
          pages: [
            pg('p16-psych-context-1', 'teach', 'Approaches, biopsychology and methods', {
              tutorLine: 'Psychology explains behaviour from several angles. Let us meet the main approaches and the methods used to study them.',
              blocks: [
                p('Each **approach** explains behaviour from a different angle. The **behaviourist** approach studies observable behaviour and learning through classical and operant conditioning. The **cognitive** approach studies mental processes such as attention, memory and thinking, often using models and schemas. The **biological** approach explains behaviour through genes, brain structures, the nervous system and hormones. The **psychodynamic** approach stresses unconscious processes and early childhood experiences. The **humanistic** approach focuses on free will, personal growth and self-actualisation. Social learning theory adds learning by observing others and vicarious reinforcement.'),
                p('**Biopsychology** explains behaviour through the body. Neurons carry electrical impulses and communicate across a synapse using neurotransmitters. The **nervous system** has a central part (brain and spinal cord) and a peripheral part, which includes the autonomic system that produces the fight-or-flight response. The **endocrine system** releases hormones into the blood, such as adrenaline. Some brain functions are localised in specific areas.'),
                ul([
                  'Experiments: the researcher manipulates the independent variable and measures the dependent variable.',
                  'Observations: behaviour is recorded, often without interference, in natural settings.',
                  'Self-report: questionnaires and interviews collect what people think and feel.',
                  'Correlations: a statistical relationship between two variables, which does not prove causation.',
                ]),
                key('Each approach explains behaviour differently; research methods are chosen to suit the question, and all research must follow ethical guidelines.', 'Remember'),
                tip('A common mistake is to say a correlation proves cause. A third variable may explain both, so experiments are needed to show cause and effect.', 'Exam tip'),
              ],
            }),
            pg('p16-psych-context-2', 'example', 'Identify the approach and the variables', {
              blocks: [
                eg('Which approach does the therapist use?', ['A therapist helps a client feel accepted without conditions and aims for personal growth.', 'This focuses on free will and reaching potential.', 'It reflects the humanistic approach.'], 'Humanistic approach'),
                eg('Identify the variables in a study', ['A researcher tests whether background music affects test scores.', 'The type of music is changed by the researcher, so it is the independent variable.', 'The test score is measured, so it is the dependent variable.'], 'IV: music type; DV: test score'),
                tip('Other factors that might change the result, such as time of day, are extraneous variables that should be controlled.', 'Quick tip'),
              ],
            }),
            pg('p16-psych-context-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about what each approach studies.',
              questions: [
                mcq('xq-p16-psych-context-p1', 'Which approach explains behaviour mainly through learning by association and consequences?', ['Humanistic', 'Cognitive', 'Behaviourist', 'Psychodynamic'], 2, 'The behaviourist approach explains behaviour through conditioning, where learning happens by association and consequences such as reinforcement and punishment.'),
                tf('xq-p16-psych-context-p2', 'A correlation shows that one variable causes the other to change.', false, 'A correlation shows that two variables are related, not that one causes the other. A third variable may affect both.'),
                fill('xq-p16-psych-context-p3', 'In an experiment, the variable the researcher changes is called the [[1]] variable.', [['independent']], 'The researcher changes the independent variable and measures its effect on the dependent variable.'),
              ],
            }),
            pg('p16-psych-context-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-psych-context-q1', 'What does the cognitive approach focus on?', ['Observable behaviour only', 'Mental processes such as memory and attention', 'Unconscious conflicts alone', 'Genes alone'], 1, 'The cognitive approach studies how people process information, including attention, perception, memory and thinking.'),
                match('xq-p16-psych-context-q2', 'Match each research method to its main feature.', ['Lab experiment', 'Natural observation', 'Questionnaire'], ['Measures self-reported views', 'High control over variables', 'Records behaviour in a normal setting'], [1, 2, 0], 'A lab experiment allows high control, natural observation records everyday behaviour, and questionnaires measure what people report about themselves.'),
                tf('xq-p16-psych-context-q3', 'The endocrine system releases hormones into the bloodstream.', true, 'Glands of the endocrine system release hormones into the blood to regulate processes such as growth, stress and metabolism.'),
              ],
              blocks: [key('Approaches differ in what they study, biopsychology links behaviour to the body, and research methods provide the evidence.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Psychology in context',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-psych-context-c1', 'Which structure carries a signal from one neuron to another?', ['A hormone', 'A neurotransmitter', 'A chromosome', 'A reflex arc'], 1, 'Neurotransmitters are chemicals that cross the synapse and carry signals between neurons.'),
          multi('xq-p16-psych-context-c2', 'Which of these are ethical considerations in psychological research?', ['Informed consent', 'Confidentiality', 'Protection from harm', 'Falsifying data'], [0, 1, 2], 'Informed consent, confidentiality and protection from harm are ethical principles. Falsifying data is research misconduct.'),
          fill('xq-p16-psych-context-c3', 'The view that free will and personal growth are central to behaviour belongs to the [[1]] approach.', [['humanistic']], 'The humanistic approach emphasises free will, self-actualisation and personal growth.'),
          tf('xq-p16-psych-context-c4', 'Operant conditioning explains learning through consequences such as reinforcement and punishment.', true, 'Operant conditioning says behaviour is shaped by its consequences: reinforcement makes behaviour more likely and punishment makes it less likely.'),
        ],
      },
      booster: [
        mcq('xq-p16-psych-context-b1', 'Which research method asks participants the same set of questions?', ['Questionnaire', 'Natural observation', 'Lab experiment', 'Case study'], 0, 'A questionnaire asks participants a set of questions, often in a fixed format, to collect self-report data.'),
        fill('xq-p16-psych-context-b2', 'Changing one variable to see its effect while keeping other factors constant is the aim of an [[1]].', [['experiment']], 'An experiment manipulates the independent variable and controls other factors so that any effect on the dependent variable can be observed.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-psychology',
    topic: {
      id: 'p16-psych-options',
      title: 'Issues and options in psychology',
      strand: 'Options',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore the big debates in psychology and deepen understanding through optional topics such as gender and schizophrenia.',
      objectives: ['Explain issues and debates and selected optional topics.'],
      lessons: [
        {
          id: 'xl-p16-psych-options',
          title: 'Issues, debates and optional topics',
          subtitle: 'Evaluating psychology as a whole',
          objective: 'Discuss key issues and debates and apply them to optional topics.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Reductionism', meaning: 'Explaining complex behaviour by breaking it down into simpler parts.' },
            { term: 'Determinism', meaning: 'The view that behaviour is caused by forces outside a person’s control.' },
            { term: 'Nomothetic', meaning: 'An approach that aims to create general laws that apply to many people.' },
          ],
          flashcards: [
            fc('What is the difference between free will and determinism?', 'Free will says people can choose their actions; determinism says behaviour is caused by prior factors.'),
            fc('What does the nature–nurture debate ask?', 'Whether behaviour is shaped more by biology or by experience and environment.'),
          ],
          pages: [
            pg('p16-psych-options-1', 'teach', 'Issues, debates and optional topics', {
              tutorLine: 'Good psychologists do not just describe behaviour. They weigh up explanations. Let us look at the debates that help you do that.',
              blocks: [
                p('**Issues and debates** run through all of psychology. The **nature–nurture** debate asks how much behaviour comes from biology and how much from experience. **Free will versus determinism** asks whether people choose their actions or whether behaviour is caused by factors such as genes, learning or the unconscious. **Reductionism** explains behaviour by breaking it into simpler parts, while **holism** studies the whole person in context. The **idiographic** approach studies individuals in depth, while the **nomothetic** approach looks for general laws. Other issues include **individual versus situational** explanations, **cultural bias** and **gender bias**. Ethical implications of research are also part of this area.'),
                p('**Optional topics** vary between specifications, but typical options include **gender** and **schizophrenia**, with others such as cognition and development, eating behaviour, stress, aggression, forensic psychology and addiction. In the gender topic, explanations include the roles of genes and hormones, social learning and cognitive factors. In the schizophrenia topic, students learn to distinguish **positive symptoms** such as hallucinations and delusions from **negative symptoms** such as avolition (a lack of motivation) and speech poverty. Biological and psychological explanations are compared, along with treatments such as antipsychotic medication and cognitive behavioural therapy.'),
                ul([
                  'A strength can be turned into a limitation once you add “however” and explain the limit.',
                  'Use evidence and theory names accurately, then say why the point matters for the question.',
                  'Compare explanations rather than describing each one separately.',
                ]),
                key('Strong evaluation compares explanations, weighs evidence and reaches a supported judgement.', 'Remember'),
                tip('A common mistake is to list a point without saying whether it is a strength or a limitation, and why. Always explain the consequence.', 'Exam tip'),
              ],
            }),
            pg('p16-psych-options-2', 'example', 'Identify the debate', {
              blocks: [
                eg('Which debate does this show?', ['A theory explains depression only by low levels of a brain chemical.', 'It ignores life events, thinking patterns and social factors.', 'This is an example of reductionism.'], 'Reductionism'),
                eg('Which approach to research is this?', ['A researcher studies one person in depth over several years.', 'The aim is rich detail about that individual, not general laws for everyone.', 'This fits an idiographic approach.'], 'Idiographic'),
                tip('Ask what the explanation leaves out. The missing factor is often the key to your evaluation.', 'Quick tip'),
              ],
            }),
            pg('p16-psych-options-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Link each one to the debates you have learned.',
              questions: [
                mcq('xq-p16-psych-options-p1', 'Which term describes the view that behaviour is shaped by biology and upbringing together?', ['Nature only', 'Nurture only', 'Interactionism', 'Determinism'], 2, 'Interactionism argues that nature and nurture work together and cannot be separated. Determinism is about causes, not the nature–nurture balance.'),
                tf('xq-p16-psych-options-p2', 'A nomothetic approach seeks to develop general laws that apply to many people.', true, 'The nomothetic approach studies larger groups to produce general laws and predictions that apply to many people.'),
                fill('xq-p16-psych-options-p3', 'The debate about whether behaviour is caused by forces we cannot control is called free will versus [[1]].', [['determinism']], 'Determinism says behaviour is caused by prior factors; free will says people can choose their actions.'),
              ],
            }),
            pg('p16-psych-options-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-psych-options-q1', 'Which explanation of schizophrenia focuses on faulty thinking patterns?', ['Biological explanation', 'Cognitive explanation', 'Genetic explanation', 'Evolutionary explanation'], 1, 'The cognitive explanation of schizophrenia focuses on faulty thinking and information processing, such as problems in attention and interpretation of experiences.'),
                match('xq-p16-psych-options-q2', 'Match each term to its meaning.', ['Reductionism', 'Holism', 'Cultural bias'], ['Judging all cultures by the standards of one culture', 'Explaining behaviour by breaking it into simpler parts', 'Studying the whole person and their context'], [1, 2, 0], 'Reductionism breaks behaviour into simpler components, holism studies the whole person in context, and cultural bias means judging other cultures by the standards of one’s own.'),
                tf('xq-p16-psych-options-q3', 'Ethical guidelines are not relevant to the optional topics in psychology.', false, 'Ethical issues apply to every topic, including the optional topics, because they guide how research and therapy treat people.'),
              ],
              blocks: [key('Issues and debates help you evaluate any topic: ask about nature and nurture, free will and determinism, reductionism and holism, and bias.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Issues and options in psychology',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-psych-options-c1', 'In the gender topic, which social theory explains gender through imitation and reinforcement?', ['Social learning theory', 'Attachment theory', 'Psychodynamic theory', 'Evolutionary theory'], 0, 'Social learning theory explains gender through observing and imitating others, and through reinforcement such as praise for gender-typical behaviour.'),
          multi('xq-p16-psych-options-c2', 'Which of these are commonly called positive symptoms of schizophrenia?', ['Hallucinations', 'Delusions', 'Avolition', 'Speech poverty'], [0, 1], 'Hallucinations and delusions are positive symptoms: they add unusual experiences. Avolition and speech poverty are negative symptoms.'),
          fill('xq-p16-psych-options-c3', 'A researcher who studies one person in rich detail is taking an [[1]] approach.', [['idiographic']], 'The idiographic approach studies individuals in depth rather than seeking general laws.'),
          tf('xq-p16-psych-options-c4', 'Culture can influence how symptoms of mental disorders are reported.', true, 'Cultural norms shape how people describe and show distress, so culture can affect the reporting and interpretation of symptoms.'),
        ],
      },
      booster: [
        mcq('xq-p16-psych-options-b1', 'Which term means explaining behaviour by its simplest parts?', ['Holism', 'Reductionism', 'Interactionism', 'Free will'], 1, 'Reductionism reduces complex behaviour to simpler components.'),
        fill('xq-p16-psych-options-b2', 'The nature–nurture debate asks whether biology or [[1]] has more influence on behaviour.', [['nurture', 'environment', 'experience']], 'Nurture refers to the environment and experience, in contrast to nature (biology and genes).'),
      ],
    },
  },
  {
    courseId: 'eng-post16-sociology',
    topic: {
      id: 'p16-soc-education',
      title: 'Education with theory and methods',
      strand: 'Education',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Examine the role and functions of education, patterns in achievement, and how research methods and theory apply to schools.',
      objectives: ['Explain education and apply research methods and theory.'],
      lessons: [
        {
          id: 'xl-p16-soc-education',
          title: 'Education, theory and methods',
          subtitle: 'Functions, achievement and research',
          objective: 'Explain the main sociological views of education and apply research methods to education.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Hidden curriculum', meaning: 'The unwritten lessons schools teach, such as punctuality and following rules.' },
            { term: 'Labelling', meaning: 'Attaching a meaning or definition to a person, which can shape how they are treated.' },
            { term: 'Meritocracy', meaning: 'The idea that success is based on ability and effort rather than social background.' },
          ],
          flashcards: [
            fc('What is the hidden curriculum?', 'The informal lessons of school, such as rules, routines and shared values.'),
            fc('What is material deprivation?', 'A lack of money and basic resources that can harm educational achievement.'),
          ],
          pages: [
            pg('p16-soc-education-1', 'teach', 'Education, theory and methods', {
              tutorLine: 'Schools do far more than teach subjects. Let us see how sociologists study what education does and who succeeds in it.',
              blocks: [
                p('**Functionalists** see education as performing important jobs for society. It teaches shared norms and values, encourages social solidarity, gives people the skills needed for work, and allocates people to roles. Functionalists argue that education is **meritocratic**: success should come from ability and effort. **Marxists** disagree. They argue that education reproduces class inequality through the **hidden curriculum**, the **myth of meritocracy**, and a **correspondence principle** in which school mirrors the workplace. **Feminists** argue that education has reinforced gender inequality and can still shape subject choice through stereotypes.'),
                p('Other sociologists study how schools treat pupils. **Labelling** is attaching a meaning to a pupil, which can lead to a **self-fulfilling prophecy** when the label shapes how the pupil behaves. **Setting and streaming** groups pupils by ability. **Material deprivation** (low income, poor housing, lack of resources) and **cultural capital** (knowledge, language and confidence) help explain class differences in achievement. **Marketisation** policies, such as league tables and school choice, have been studied for their effects on schools and pupils.'),
                ul([
                  'Experiments: testing an idea, for example whether praise affects pupil effort.',
                  'Observations: watching lessons to study labelling and pupil subcultures.',
                  'Questionnaires and interviews: asking pupils, parents or teachers about their experiences.',
                  'Official statistics: comparing exam results by class, gender and ethnicity.',
                ]),
                key('Sociologists apply positivist, interpretivist, functionalist, Marxist and feminist ideas to education, choosing methods that fit their theory and the group they study.', 'Remember'),
                tip('A common mistake is to describe a perspective without linking it to the question. Always say what the view means for pupils or schools.', 'Exam tip'),
              ],
            }),
            pg('p16-soc-education-2', 'example', 'Apply perspectives and methods', {
              blocks: [
                eg('Apply a perspective', ['Exams reward students who learn the school’s rules and routines as well as its subjects.', 'A Marxist would say the hidden curriculum helps schools sort pupils into an unequal workforce.', 'This shows how education can reproduce inequality.'], 'Education reproduces inequality'),
                eg('Choose a method', ['A researcher wants to compare pass rates for schools across the country over ten years.', 'Official exam statistics are already collected by schools and government.', 'They allow fast national comparisons, though they may not explain why the patterns exist.'], 'Official statistics'),
                tip('When choosing a method, link one practical, one ethical and one theoretical point to the study.', 'Quick tip'),
              ],
            }),
            pg('p16-soc-education-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about what each perspective emphasises.',
              questions: [
                mcq('xq-p16-soc-education-p1', 'Which perspective sees education as promoting social solidarity and shared values?', ['Marxist', 'Functionalist', 'Feminist', 'Interactionist'], 1, 'Functionalists argue that education teaches shared norms and values, which creates social solidarity and helps society work together.'),
                tf('xq-p16-soc-education-p2', 'Labelling theory says that a teacher’s expectations can affect a pupil’s behaviour.', true, 'Labelling theory argues that labels given by teachers can shape how pupils see themselves and how they behave, creating a self-fulfilling prophecy.'),
                fill('xq-p16-soc-education-p3', 'The idea that education should reward ability and effort rather than class background is called [[1]].', [['meritocracy']], 'Meritocracy is the belief that success in education and work comes from ability and effort rather than social background.'),
              ],
            }),
            pg('p16-soc-education-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-soc-education-q1', 'What is material deprivation in the study of education?', ['The lack of money and basic resources', 'The hidden rules learned in school', 'The process of attaching labels', 'The study of exam statistics'], 0, 'Material deprivation refers to a lack of money and basic resources such as housing, food and study materials, which can harm achievement.'),
                match('xq-p16-soc-education-q2', 'Match each term to its meaning.', ['Hidden curriculum', 'Meritocracy', 'Self-fulfilling prophecy'], ['Belief that success comes from ability and effort', 'Unwritten rules and values taught by schools', 'A prediction that comes true because it is believed'], [1, 0, 2], 'The hidden curriculum is the unwritten side of schooling, meritocracy is the belief in reward for ability and effort, and a self-fulfilling prophecy is a prediction that comes true because people act on it.'),
                tf('xq-p16-soc-education-q3', 'Feminists argue that school can reinforce gender stereotypes through subject choice.', true, 'Feminists point out that gendered expectations can steer pupils towards certain subjects and reinforce stereotypes.'),
              ],
              blocks: [key('Education can socialise and sort pupils, but sociologists also show how class, gender and labelling shape who benefits most.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Education with theory and methods',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-soc-education-c1', 'Which research method records behaviour directly as it happens in a classroom?', ['Questionnaire', 'Interview', 'Observation', 'Case study'], 2, 'Observation records behaviour directly as it happens, without relying on what people say about themselves.'),
          multi('xq-p16-soc-education-c2', 'Which of these are ethical issues when researching children in schools?', ['Informed consent', 'Confidentiality', 'Protection from harm', 'Official statistics'], [0, 1, 2], 'Informed consent, confidentiality and protection from harm are ethical issues. Official statistics are a source of data, not an ethical issue.'),
          fill('xq-p16-soc-education-c3', 'The view that education mirrors the workplace and reproduces class inequality comes from the [[1]] perspective.', [['marxist', 'marxism']], 'Marxists argue that school mirrors the workplace and reproduces class inequality.'),
          tf('xq-p16-soc-education-c4', 'Cultural capital includes knowledge, language and confidence that can help a person succeed in school.', true, 'Cultural capital means the knowledge, skills, language and confidence that families pass on and that schools tend to value.'),
        ],
      },
      booster: [
        mcq('xq-p16-soc-education-b1', 'Which term describes the process of attaching a label to a pupil?', ['Setting', 'Labelling', 'Streaming', 'Marketisation'], 1, 'Labelling is the process of attaching a definition or meaning to a pupil, such as “bright” or “troublesome”.'),
        fill('xq-p16-soc-education-b2', 'The [[1]] perspective focuses on day-to-day interactions and meanings in schools.', [['interactionist', 'interpretivist', 'interactionism']], 'Interactionists study small-scale, day-to-day interactions, such as how teachers label pupils and how pupils respond.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-sociology',
    topic: {
      id: 'p16-soc-topics',
      title: 'Topics in sociology',
      strand: 'Topics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Study family and household diversity and the role of religion and belief in society from different sociological perspectives.',
      objectives: ['Explore families and households, beliefs in society or the media.'],
      lessons: [
        {
          id: 'xl-p16-soc-topics',
          title: 'Families, households and belief',
          subtitle: 'Topics in sociology',
          objective: 'Describe family and household diversity and evaluate sociological views of religion and belief.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Nuclear family', meaning: 'A household made up of two parents and their dependent children.' },
            { term: 'Secularisation', meaning: 'The decline in the social importance and influence of religion.' },
            { term: 'Conjugal roles', meaning: 'The roles of partners in a household, such as who does housework and childcare.' },
          ],
          flashcards: [
            fc('What is a nuclear family?', 'Two parents living with their dependent children.'),
            fc('What is secularisation?', 'The process by which religion loses social influence.'),
          ],
          pages: [
            pg('p16-soc-topics-1', 'teach', 'Families, households and belief', {
              tutorLine: 'Families and religion are two of the oldest social institutions. Let us see how sociologists study them and why they disagree.',
              blocks: [
                p('**Families and households** are studied through family types and changing patterns. A **nuclear family** is two parents with their dependent children. An **extended family** includes relatives beyond that group. Other types include lone-parent, reconstituted (step) families and same-sex families. Sociologists study **conjugal roles**, the division of housework, childcare and money between partners, and ask whether roles have become more equal. Functionalists see the family as meeting important needs such as socialising children and providing emotional support. Marxists see the family as serving capitalism by producing and caring for workers. Feminists focus on unequal domestic labour and power. Changes such as rising divorce, cohabitation and longer life expectancy have increased family diversity.'),
                p('**Beliefs in society** looks at the place of religion. Functionalists argue that religion creates social solidarity by sharing values and marking life events. Marxists see religion as an ideology that can justify inequality and comfort people, while feminists argue that many religions are patriarchal and reinforce women’s lower status. Other themes include **secularisation**, the decline in religion’s social influence; the role of religion in social change; fundamentalism; and differences in belief by class, gender, age and ethnicity. Some specifications offer the **media** as an alternative topic, covering ownership, representation and influence.'),
                ul([
                  'Families can be compared by structure, by roles within them, and by the experiences of their members.',
                  'Religion can be defined substantively (by belief in a god or gods) or functionally (by the social role it plays).',
                  'Always link a perspective to a clear consequence for families or for believers.',
                ]),
                key('Perspectives disagree about whether families and religion stabilise society or help to maintain inequality.', 'Remember'),
                tip('A common mistake is to describe family types without linking them to change or to a perspective. Explain what the type shows.', 'Exam tip'),
              ],
            }),
            pg('p16-soc-topics-2', 'example', 'Classify and apply', {
              blocks: [
                eg('Classify the family type', ['Two married adults live with their two biological children.', 'The household consists of two parents and their dependent children.', 'This is a nuclear family.'], 'Nuclear family'),
                eg('Use a perspective', ['A feminist sociologist studies who does the housework and childcare after both partners finish paid work.', 'The study asks whether women take on most of the unpaid work at home as well as their paid jobs.', 'This focuses on unequal conjugal roles.'], 'Feminist perspective on conjugal roles'),
                tip('Name the perspective, then show the part of the evidence it would highlight.', 'Quick tip'),
              ],
            }),
            pg('p16-soc-topics-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check what each term means before you answer.',
              questions: [
                mcq('xq-p16-soc-topics-p1', 'Which term describes a family where two parents live with their dependent children?', ['Extended family', 'Nuclear family', 'Lone-parent family', 'Reconstituted family'], 1, 'A nuclear family is made up of two parents and their dependent children living together.'),
                tf('xq-p16-soc-topics-p2', 'Functionalists see the family as performing important functions for society, such as socialising children.', true, 'Functionalists argue that the family performs key functions, including socialising children and providing emotional support for its members.'),
                fill('xq-p16-soc-topics-p3', 'The decline in the influence of religion in society is called [[1]].', [['secularisation', 'secularization']], 'Secularisation is the process in which religion loses its social importance and influence.'),
              ],
            }),
            pg('p16-soc-topics-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-soc-topics-q1', 'Which perspective argues that religion can justify inequality and keep people accepting their position in society?', ['Functionalist', 'Marxist', 'Interactionist', 'Postmodernist'], 1, 'Marxists see religion as an ideology that can justify inequality and comfort people, which may keep them accepting their position in society.'),
                match('xq-p16-soc-topics-q2', 'Match each term to its meaning.', ['Extended family', 'Conjugal roles', 'Secularisation'], ['Decline of religion’s social influence', 'Relatives beyond the nuclear family', 'Roles of partners in a household'], [1, 2, 0], 'An extended family includes relatives beyond the nuclear family, conjugal roles are the roles of partners, and secularisation is the decline of religion’s social influence.'),
                tf('xq-p16-soc-topics-q3', 'Feminists argue that religion can be patriarchal and reinforce women’s lower status.', true, 'Feminists point to male leadership, teachings about women’s roles and religious practices that treat women as subordinate.'),
              ],
              blocks: [key('Family life and religion can support people, but sociologists also show how they can maintain inequality.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Topics in sociology',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-soc-topics-c1', 'Which change has increased family diversity in the UK since the mid-twentieth century?', ['Rising divorce and cohabitation', 'A ban on remarriage', 'Fewer single-person households', 'Shorter life expectancy'], 0, 'More divorce, remarriage and cohabitation have increased the range of family types and household arrangements.'),
          multi('xq-p16-soc-topics-c2', 'Which of these are family types studied by sociologists?', ['Nuclear', 'Lone-parent', 'Reconstituted', 'Legislative'], [0, 1, 2], 'Nuclear, lone-parent and reconstituted are family types. Legislative describes laws, not families.'),
          fill('xq-p16-soc-topics-c3', 'A functionalist view says religion helps to create social [[1]] by sharing values.', [['solidarity', 'cohesion']], 'Functionalists argue that sharing religious values helps to create social solidarity and cohesion.'),
          tf('xq-p16-soc-topics-c4', 'A household and a family are always exactly the same thing.', false, 'A household is everyone who shares a home. Its members may not be related, so a household is not always a family.'),
        ],
      },
      booster: [
        mcq('xq-p16-soc-topics-b1', 'What does the term “conjugal roles” mean?', ['The roles of parents and children', 'The roles of partners in a household', 'The roles of teachers and pupils', 'The roles of religious leaders'], 1, 'Conjugal roles are the roles of partners within a household, such as who does housework, childcare and paid work.'),
        fill('xq-p16-soc-topics-b2', 'The process by which religion loses social importance is called [[1]].', [['secularisation', 'secularization']], 'Secularisation is the decline in the social importance and influence of religion.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-sociology',
    topic: {
      id: 'p16-soc-crime',
      title: 'Crime and deviance with theory and methods',
      strand: 'Crime and theory',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Evaluate sociological explanations of crime and deviance, the reliability of crime data, and the theories that shape sociology.',
      objectives: ['Evaluate theories of crime, deviance and society.'],
      lessons: [
        {
          id: 'xl-p16-soc-crime',
          title: 'Crime, deviance and theory',
          subtitle: 'Explanations, data and evaluation',
          objective: 'Compare sociological theories of crime and deviance and evaluate crime data.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Deviance', meaning: 'Behaviour that breaks social norms.' },
            { term: 'Crime', meaning: 'Behaviour that breaks the criminal law.' },
            { term: 'Official statistics', meaning: 'Data collected and published by agencies such as the police and courts.' },
          ],
          flashcards: [
            fc('What is the difference between crime and deviance?', 'Crime breaks the law; deviance breaks social norms.'),
            fc('What do functionalists say crime does for society?', 'It can mark the boundaries of acceptable behaviour and help society adapt to change.'),
          ],
          pages: [
            pg('p16-soc-crime-1', 'teach', 'Crime, deviance and theory', {
              tutorLine: 'Crime is a topic where sociologists disagree strongly. Let us compare their explanations and check how reliable the evidence is.',
              blocks: [
                p('**Crime** is behaviour that breaks the criminal law, while **deviance** is behaviour that breaks social norms, which may not be illegal. Sociologists see crime as socially constructed: what counts as crime changes over time and between places. **Functionalists** argue that crime is inevitable and normal. It marks the boundaries of acceptable behaviour and can help society adapt to change, though too much or too little crime is harmful. **Interactionists** focus on **labelling**: when a person is labelled deviant, a **self-fulfilling prophecy** can follow, and agencies such as the media can amplify deviance. **Marxists** see crime as rooted in inequality and capitalism. Laws tend to serve the powerful, and corporate and white-collar crimes are often treated more leniently than street crimes. **Feminists** study women as victims, especially of domestic and sexual violence, and ask why women offend less than men.'),
                p('Sociologists also compare **realist** approaches. **Left realists** link crime to inequality and relative deprivation and favour community-based solutions. **Right realists** see offenders as making rational choices and favour tougher punishments and target hardening. Crime data must be evaluated carefully. **Official statistics** record only crimes reported and recorded by the police, so many crimes stay hidden in the **dark figure**. **Victim surveys**, such as the Crime Survey for England and Wales, ask people about their experiences, and **self-report studies** ask people about offences they have committed. Each source has strengths and limitations.'),
                ul([
                  'Official statistics are cheap and cover the whole country, but they reflect reporting and policing as well as crime.',
                  'Victim surveys capture crimes not reported to the police, but they rely on memory and exclude some groups.',
                  'Self-report studies reveal hidden offending, but people may not answer honestly.',
                ]),
                key('Different theories disagree about the causes of crime and the best way to reduce it; the theory also shapes the methods a sociologist chooses.', 'Remember'),
                tip('A common mistake is to treat official statistics as a complete measure of crime. Always mention the dark figure and under-reporting.', 'Exam tip'),
              ],
            }),
            pg('p16-soc-crime-2', 'example', 'Apply theory and evaluate evidence', {
              blocks: [
                eg('Apply labelling theory', ['A young person is caught stealing and is publicly called a thief.', 'Others begin to expect further theft from them.', 'They start to see themselves as a thief and steal again.'], 'A self-fulfilling prophecy through labelling'),
                eg('Evaluate the statistic', ['Police-recorded crime rose in a district this year.', 'A victim survey in the same area showed no change in victimisation.', 'The rise may reflect more reporting or recording, not more crime.'], 'A rise in recorded crime can reflect policing, not offending'),
                tip('Use the item in the question as evidence, then add a theoretical point to evaluate it.', 'Quick tip'),
              ],
            }),
            pg('p16-soc-crime-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about what each theory would say.',
              questions: [
                mcq('xq-p16-soc-crime-p1', 'Which perspective argues that crime can help society mark the boundaries of acceptable behaviour?', ['Marxist', 'Functionalist', 'Feminist', 'Left realist'], 1, 'Functionalists argue that crime can perform functions for society, such as marking the boundaries between acceptable and unacceptable behaviour.'),
                tf('xq-p16-soc-crime-p2', 'Self-report studies ask people about offending they have committed, including offences not known to police.', true, 'Self-report studies ask people to report whether they have committed offences, which can reveal hidden offending not recorded by the police.'),
                fill('xq-p16-soc-crime-p3', 'The difference between recorded crime and the crimes actually committed is often called the [[1]] figure of crime.', [['dark']], 'The dark figure of crime is the amount of crime that is not known to the police or not recorded in official statistics.'),
              ],
            }),
            pg('p16-soc-crime-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-soc-crime-q1', 'Which theory explains crime by the labels others give to a person?', ['Strain theory', 'Labelling theory', 'Right realism', 'Biological determinism'], 1, 'Labelling theory argues that when others label a person as deviant, the label can shape the person’s self-image and lead to further deviance.'),
                match('xq-p16-soc-crime-q2', 'Match each approach to its main idea.', ['Left realism', 'Right realism', 'Feminist criminology'], ['Focuses on gender, victimisation and patriarchy', 'Favours tougher punishments based on rational choice', 'Links crime to inequality and favours community solutions'], [2, 1, 0], 'Left realists link crime to inequality and community solutions, right realists stress rational choice and tougher punishments, and feminist criminology focuses on gender, victimisation and patriarchy.'),
                tf('xq-p16-soc-crime-q3', 'White-collar crimes are often treated more leniently than street crimes.', true, 'White-collar and corporate crimes are often under-policed and punished less severely than street crimes, which Marxists use to argue that law enforcement is selective.'),
              ],
              blocks: [key('Theories of crime disagree about causes, victims and solutions; crime statistics must be evaluated for what they leave out.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Crime and deviance with theory and methods',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-soc-crime-c1', 'Which survey asks people in England and Wales about their experience of crime?', ['The Crime Survey for England and Wales', 'Police recorded crime figures', 'School attendance records', 'The census only'], 0, 'The Crime Survey for England and Wales asks people about their experiences of crime, so it captures crimes that were not reported to the police.'),
          multi('xq-p16-soc-crime-c2', 'Which of these are reasons official crime statistics may understate crime?', ['Some victims do not report crimes', 'Some crimes are not recorded by police', 'Many crimes are never witnessed', 'All people tell researchers everything'], [0, 1, 2], 'Under-reporting, under-recording and unwitnessed crime all mean official statistics miss crimes. The idea that all people tell researchers everything is unrealistic.'),
          fill('xq-p16-soc-crime-c3', 'The view that law reflects the interests of the powerful is associated with the [[1]] perspective.', [['marxist', 'marxism', 'conflict']], 'Marxists argue that law making and law enforcement reflect the interests of the powerful, so crime and deviance are linked to inequality and power.'),
          tf('xq-p16-soc-crime-c4', 'Feminist sociologists argue that crime data often overlooks violence against women.', true, 'Feminists point out that much violence against women, such as domestic abuse, is under-reported and under-recorded in official data.'),
        ],
      },
      booster: [
        mcq('xq-p16-soc-crime-b1', 'Which term means behaviour that breaks social norms but not necessarily the law?', ['Crime', 'Deviance', 'Delinquency', 'Legality'], 1, 'Deviance is behaviour that breaks social norms. It may or may not break the law.'),
        fill('xq-p16-soc-crime-b2', 'A sociologist who argues crime is a product of inequality between rich and poor is likely to take a [[1]] approach.', [['marxist', 'conflict']], 'Marxists link crime to inequality and class conflict, arguing that the law serves the powerful.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-economics',
    topic: {
      id: 'p16-econ-micro',
      title: 'Individuals, firms, markets and market failure',
      strand: 'Microeconomics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explain how supply and demand shape prices, why markets fail, and how competition and government intervention affect firms.',
      objectives: ['Explain markets, market failure, competition and government intervention.'],
      lessons: [
        {
          id: 'xl-p16-econ-micro',
          title: 'Markets, market failure and intervention',
          subtitle: 'Microeconomics',
          objective: 'Explain demand, supply, elasticity, market failure, market structure and government intervention.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Demand', meaning: 'The amount of a good consumers are willing and able to buy at each price.' },
            { term: 'Market failure', meaning: 'When the free market does not allocate resources efficiently.' },
            { term: 'Externality', meaning: 'A cost or benefit from a transaction that falls on someone not directly involved in it.' },
          ],
          flashcards: [
            fc('What happens to quantity demanded when price rises, all else equal?', 'It falls (the law of demand).'),
            fc('What is a negative externality?', 'A cost imposed on a third party, such as pollution from a factory.'),
          ],
          pages: [
            pg('p16-econ-micro-1', 'teach', 'Markets, market failure and intervention', {
              tutorLine: 'Let us start with how markets set prices, then ask when markets go wrong and what governments can do about it.',
              blocks: [
                p('**Demand** is the amount consumers are willing and able to buy at each price. When price rises, quantity demanded falls, other things equal. **Supply** is the amount firms are willing to sell at each price. The **equilibrium price** is where demand equals supply. A change in price causes a **movement along** the curve; a change in another factor, such as income or costs, **shifts** the curve. **Price elasticity of demand** measures how much quantity demanded responds to a price change. Goods with many substitutes tend to have elastic demand; necessities tend to have inelastic demand.'),
                p('Firms combine **fixed costs** (which do not change with output) and **variable costs** (which do) to make total, average and marginal costs. **Economies of scale** occur when average cost falls as output rises. **Market failure** happens when the free market does not allocate resources efficiently. Causes include **externalities** (costs or benefits falling on third parties), **public goods** (non-rival and non-excludable, so firms cannot charge for them), merit and demerit goods, **monopoly power**, information gaps and inequality. Governments can intervene with taxes, subsidies, price controls, regulation, direct provision or tradable permits, but intervention can fail too.'),
                table(['Market structure', 'Number of firms', 'Example feature'], [
                  ['Perfect competition', 'Many', 'Identical products, free entry'],
                  ['Monopolistic competition', 'Many', 'Differentiated products'],
                  ['Oligopoly', 'Few', 'Interdependence, barriers to entry'],
                  ['Monopoly', 'One', 'High barriers to entry, price power'],
                ]),
                key('Markets coordinate decisions through prices, but they can fail when externalities, public goods, market power or information problems exist.', 'Remember'),
                tip('A common mistake is to confuse a shift in demand with a movement along the curve. Only a change in the good’s own price moves you along the curve.', 'Exam tip'),
              ],
            }),
            pg('p16-econ-micro-2', 'example', 'Explain price changes and externalities', {
              blocks: [
                eg('Explain the effect of higher cocoa costs', ['The cost of cocoa rises, so producing chocolate costs more at every price.', 'Supply of chocolate decreases, so the supply curve shifts left.', 'At the old price there is now a shortage, so the equilibrium price rises and quantity falls.'], 'Higher equilibrium price, lower quantity'),
                eg('Classify the spillover effect', ['A factory burns coal and releases smoke.', 'People nearby develop breathing problems and pay for healthcare.', 'The smoke imposes a cost on a third party, so it is a negative externality.'], 'Negative externality'),
                tip('For each policy question, give one benefit, one limitation and a judgement about which is bigger here.', 'Quick tip'),
              ],
            }),
            pg('p16-econ-micro-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check each definition carefully.',
              questions: [
                mcq('xq-p16-econ-micro-p1', 'Which of these is a characteristic of a public good?', ['It is both rival and excludable', 'It is non-rival and non-excludable', 'It is only provided by monopolies', 'It always has zero cost'], 1, 'Public goods are non-rival, meaning one person’s use does not reduce another’s, and non-excludable, meaning people cannot be stopped from using them.'),
                tf('xq-p16-econ-micro-p2', 'A fall in the price of a substitute good is likely to shift the demand curve for the original good to the left.', true, 'When a substitute becomes cheaper, some consumers switch to it, so demand for the original good falls and its demand curve shifts left.'),
                fill('xq-p16-econ-micro-p3', 'A good that is non-excludable and non-rival is called a [[1]] good.', [['public']], 'A public good is both non-excludable (people cannot be prevented from using it) and non-rival (one person’s use does not reduce availability to others).'),
              ],
            }),
            pg('p16-econ-micro-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-econ-micro-q1', 'What does price elasticity of demand measure?', ['How much quantity demanded responds to a change in price', 'How much price responds to a change in income', 'The total revenue of a firm', 'How much supply changes when costs change'], 0, 'Price elasticity of demand measures the responsiveness of quantity demanded to a change in the good’s own price.'),
                match('xq-p16-econ-micro-q2', 'Match each term to its meaning.', ['Externality', 'Public good', 'Government failure'], ['A cost or benefit to a third party', 'A good that is non-rival and non-excludable', 'Intervention that creates more inefficiency than it solves'], [0, 1, 2], 'An externality is a third-party cost or benefit, a public good is non-rival and non-excludable, and government failure is intervention that makes the allocation worse.'),
                tf('xq-p16-econ-micro-q3', 'A monopoly is a market with a single seller.', true, 'A monopoly is a market with one seller and high barriers that stop new firms entering.'),
              ],
              blocks: [key('Prices coordinate markets, market failure gives a reason for government action, and market structure shapes how firms behave.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Individuals, firms, markets and market failure',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-econ-micro-c1', 'Which policy is most likely to reduce a negative externality from a factory?', ['A subsidy to increase its output', 'A tax on the pollution it creates', 'A lower price for its product', 'Removing all regulation'], 1, 'Taxing pollution raises the cost of polluting and gives the factory an incentive to pollute less, so it targets the negative externality directly.'),
          multi('xq-p16-econ-micro-c2', 'Which of these are causes of market failure?', ['Positive externalities', 'Public goods', 'Monopoly power', 'Perfect information'], [0, 1, 2], 'Externalities, public goods and monopoly power can all cause market failure. Perfect information helps markets work well rather than causing failure.'),
          fill('xq-p16-econ-micro-c3', 'When a firm’s average cost falls as output rises, it benefits from economies of [[1]].', [['scale']], 'Economies of scale are the cost advantages that a firm gets as it grows larger and spreads fixed costs over more output.'),
          tf('xq-p16-econ-micro-c4', 'A movement along the demand curve is caused by a change in the good’s own price.', true, 'A change in the good’s own price changes quantity demanded, which is shown as a movement along the demand curve.'),
        ],
      },
      booster: [
        mcq('xq-p16-econ-micro-b1', 'What is the equilibrium price?', ['The price where demand equals supply', 'The highest price a firm can charge', 'The lowest price allowed by law', 'The price where demand is zero'], 0, 'The equilibrium price is the price at which quantity demanded equals quantity supplied, so there is no shortage or surplus.'),
        fill('xq-p16-econ-micro-b2', 'A cost imposed on a third party is called a [[1]] externality.', [['negative']], 'A negative externality is a cost imposed on someone who is not part of the transaction, such as pollution affecting local residents.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-economics',
    topic: {
      id: 'p16-econ-macro',
      title: 'The national and international economy',
      strand: 'Macroeconomics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Understand how economists measure economic performance and how fiscal, monetary and supply-side policies work in an open economy.',
      objectives: ['Explain economic performance, policy and the global economy.'],
      lessons: [
        {
          id: 'xl-p16-econ-macro',
          title: 'Measuring and managing the economy',
          subtitle: 'Macroeconomics',
          objective: 'Explain the main macroeconomic measures, policies and global links.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Inflation', meaning: 'A sustained rise in the general price level.' },
            { term: 'Aggregate demand', meaning: 'Total planned spending on goods and services in an economy at a given price level.' },
            { term: 'Exchange rate', meaning: 'The price of one currency in terms of another.' },
          ],
          flashcards: [
            fc('What does GDP measure?', 'The total value of output produced in an economy over a period.'),
            fc('What is inflation?', 'A sustained rise in the general price level.'),
          ],
          pages: [
            pg('p16-econ-macro-1', 'teach', 'Measuring and managing the economy', {
              tutorLine: 'Now let us zoom out from single markets to the whole economy: how we measure it, what can go wrong, and the policies governments use.',
              blocks: [
                p('Economists measure performance with several indicators. **Gross domestic product (GDP)** is the total value of output produced in an economy over a period. **Real GDP** has been adjusted for inflation; **nominal GDP** has not. **GDP per capita** divides GDP by the population. **Unemployment** counts people willing and able to work who cannot find a job; types include frictional, structural and cyclical unemployment. **Inflation** is a sustained rise in the general price level, measured in the UK by the Consumer Prices Index (CPI). Demand-pull inflation occurs when total demand rises faster than supply; cost-push inflation occurs when costs rise. The **balance of payments** records flows of money between a country and the rest of the world.'),
                p('**Aggregate demand (AD)** is total planned spending: consumption plus investment plus government spending plus exports minus imports (C + I + G + X − M). **Aggregate supply (AS)** is the total output firms are willing to produce. An increase in AD can raise output and prices in the short run, while long-run growth depends on the productive capacity of the economy. The **multiplier** effect means an initial change in spending can lead to a larger final change in national income.'),
                p('Policymakers use three main tools. **Fiscal policy** uses government spending and taxation. **Monetary policy** uses interest rates and the money supply; in the UK the central bank sets interest rates and aims for 2% CPI inflation. **Supply-side policy** aims to increase productive capacity through education, training, infrastructure and reduced regulation. In the global economy, **globalisation** links countries through trade and investment. Countries trade because of **comparative advantage**. **Protectionism** uses tariffs, quotas and subsidies to restrict imports, and exchange rates affect the price of exports and imports.'),
                table(['Objective', 'Main indicator', 'Policy that may help'], [
                  ['Economic growth', 'Real GDP', 'Fiscal or monetary expansion'],
                  ['Low inflation', 'CPI', 'Higher interest rates'],
                  ['Low unemployment', 'Unemployment rate', 'Spending to raise demand'],
                  ['External balance', 'Current account', 'Exchange rate or supply-side policy'],
                ]),
                key('Macroeconomic policy tries to balance growth, price stability, employment and external balance, but these goals can conflict.', 'Remember'),
                tip('A common mistake is to assume a rise in real GDP means everyone is better off. Growth may be unevenly shared and may harm the environment.', 'Exam tip'),
              ],
            }),
            pg('p16-econ-macro-2', 'example', 'Policy in action', {
              blocks: [
                eg('Trace the effect of an income tax cut', ['The government cuts income tax.', 'Households keep more take-home pay, so consumption rises.', 'Aggregate demand rises, putting upward pressure on output and prices in the short run.'], 'AD rises'),
                eg('Identify the policy', ['The central bank raises interest rates.', 'Borrowing becomes more expensive and saving more rewarding.', 'Consumption and investment may fall, reducing inflationary pressure.'], 'Monetary policy'),
                tip('Show the chain of reasoning step by step: policy, then behaviour, then the effect on demand or supply.', 'Quick tip'),
              ],
            }),
            pg('p16-econ-macro-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Match each tool to the right policy type.',
              questions: [
                mcq('xq-p16-econ-macro-p1', 'Which policy is an example of fiscal policy?', ['Changing the rate of income tax', 'Changing the base interest rate', 'Setting the inflation target', 'Buying government bonds'], 0, 'Fiscal policy uses government spending and taxation. Income tax is a tax, so changing its rate is fiscal policy.'),
                tf('xq-p16-econ-macro-p2', 'A sustained increase in the general price level is called inflation.', true, 'Inflation is a sustained rise in the general price level, which reduces the purchasing power of money.'),
                fill('xq-p16-econ-macro-p3', 'A tax on imported goods is called a [[1]].', [['tariff']], 'A tariff is a tax on imports, which raises their price and can protect domestic producers.'),
              ],
            }),
            pg('p16-econ-macro-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-econ-macro-q1', 'Which component of aggregate demand is most directly affected by a rise in interest rates?', ['Consumer spending only', 'Investment by firms', 'Exports only', 'Government spending'], 1, 'Higher interest rates raise the cost of borrowing, which directly reduces investment by firms. Consumption is also affected, but investment responds most directly through borrowing costs.'),
                match('xq-p16-econ-macro-q2', 'Match each term to its meaning.', ['Inflation', 'Unemployment', 'Exchange rate'], ['The price of one currency in another currency', 'A sustained rise in the general price level', 'People willing and able to work who cannot find a job'], [1, 2, 0], 'Inflation is a sustained rise in prices, unemployment is when willing and able people cannot find work, and the exchange rate is the price of one currency in another.'),
                tf('xq-p16-econ-macro-q3', 'Supply-side policies aim to increase the productive capacity of the economy.', true, 'Supply-side policies such as education, training and infrastructure aim to raise the economy’s productive capacity and lower costs.'),
              ],
              blocks: [key('Economic performance is measured by growth, inflation, unemployment and the balance of payments, and policy has to manage trade-offs between them.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: The national and international economy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-econ-macro-c1', 'What does GDP measure?', ['The total income of the government', 'The total value of output produced in an economy', 'The rate of inflation', 'The level of unemployment'], 1, 'GDP is the total value of output produced in an economy over a period, and it is used as a measure of economic activity.'),
          multi('xq-p16-econ-macro-c2', 'Which of these are macroeconomic objectives?', ['Economic growth', 'Low unemployment', 'Stable prices', 'Maximising one firm’s profit'], [0, 1, 2], 'Growth, low unemployment and stable prices are macroeconomic objectives. Maximising one firm’s profit is a microeconomic aim.'),
          fill('xq-p16-econ-macro-c3', 'Demand-pull inflation happens when total [[1]] rises faster than the economy can supply.', [['demand', 'aggregate demand', 'spending']], 'Demand-pull inflation occurs when aggregate demand grows faster than the economy’s capacity to supply, pushing prices up.'),
          tf('xq-p16-econ-macro-c4', 'A tariff is a tax on imports.', true, 'A tariff is a tax placed on imported goods, which raises their price and can reduce the quantity imported.'),
        ],
      },
      booster: [
        mcq('xq-p16-econ-macro-b1', 'Which policy involves changing government spending and taxation?', ['Monetary policy', 'Fiscal policy', 'Supply-side policy', 'Exchange rate policy'], 1, 'Fiscal policy is the use of government spending and taxation to influence the economy.'),
        fill('xq-p16-econ-macro-b2', 'The study of the whole economy is called [[1]].', [['macroeconomics']], 'Macroeconomics studies the economy as a whole, including growth, inflation, unemployment and policy.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-economics',
    topic: {
      id: 'p16-econ-issues',
      title: 'Economic principles and issues',
      strand: 'Synoptic study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Bring microeconomic and macroeconomic ideas together to interpret data, weigh arguments and evaluate real-world economic issues.',
      objectives: ['Apply economic models and data to real-world issues.'],
      lessons: [
        {
          id: 'xl-p16-econ-issues',
          title: 'Synoptic thinking: models, data and evaluation',
          subtitle: 'Economic principles and issues',
          objective: 'Apply economic models and interpret data to evaluate real-world economic issues.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Opportunity cost', meaning: 'The next best alternative given up when a choice is made.' },
            { term: 'Evaluation', meaning: 'Weighing the strengths and weaknesses of an argument or policy to reach a supported judgement.' },
            { term: 'Index number', meaning: 'A value expressed relative to a chosen base value, often set at 100.' },
          ],
          flashcards: [
            fc('What is opportunity cost?', 'The value of the next best alternative that is given up.'),
            fc('How do you change an index value to a percentage change?', 'Subtract the earlier index from the later index, divide by the earlier index and multiply by 100.'),
          ],
          pages: [
            pg('p16-econ-issues-1', 'teach', 'Using models, data and evaluation', {
              tutorLine: 'Economics becomes powerful when you combine models with evidence and reach a judgement. Let us practise that.',
              blocks: [
                p('**Synoptic thinking** means using ideas from different parts of the course together. Start by choosing the right model: demand and supply for a single market, aggregate demand and aggregate supply for the whole economy, or cost and revenue for a firm. State the model’s assumptions, then apply it step by step to the case. Every decision involves **opportunity cost**, the next best alternative given up.'),
                p('**Data skills** are central. An **index number** shows a value relative to a base, often set at 100. To find a percentage change: subtract the earlier value from the later value, divide by the earlier value and multiply by 100. For example, an index rising from 120 to 132 has risen by (132 − 120) ÷ 120 × 100 = 10%. Always check whether figures are real (adjusted for inflation) or nominal, and remember that correlation does not prove causation.'),
                p('**Evaluation** is what lifts an answer to the top level. Ask: does the effect depend on elasticity, time period or the size of the change? What happens in the short run and the long run? Who gains and who loses? Could there be unintended consequences, such as government failure? Finish with a justified judgement: not just “it depends” but “it depends on X, and here X is likely to mean the effect is small”.'),
                ul([
                  'Decide the direction of the change first, then discuss its size.',
                  'Use numbers from the data to support each point you make.',
                  'Link micro and macro effects: a tax on a firm also affects consumers, jobs and government revenue.',
                ]),
                key('Strong evaluation combines a model, evidence from the data and a clear judgement about how convincing the argument is.', 'Remember'),
                tip('A common mistake is to quote data without saying what it shows. After every figure, add “which suggests that…”.', 'Exam tip'),
              ],
            }),
            pg('p16-econ-issues-2', 'example', 'Work with data and evaluate', {
              blocks: [
                eg('Calculate a percentage change', ['An index rises from 120 to 132.', 'Change = 132 − 120 = 12.', 'Percentage change = 12 ÷ 120 × 100 = 10%.'], '10%'),
                eg('Evaluate a policy', ['A government raises a tax on sugary drinks to cut consumption.', 'Demand may be price inelastic, so consumption may fall only a little.', 'The tax raises revenue, but low-income households pay a larger share of their income.'], 'Limited health gain; regressive effect on poorer households'),
                tip('Use “however” to introduce the other side, and “on balance” to reach a judgement.', 'Quick tip'),
              ],
            }),
            pg('p16-econ-issues-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Show your working for calculations.',
              questions: [
                mcq('xq-p16-econ-issues-p1', 'What does opportunity cost mean?', ['The money paid for a good', 'The next best alternative given up', 'The total cost of production', 'The profit lost through taxes'], 1, 'Opportunity cost is the value of the next best alternative that is given up when a choice is made.'),
                tf('xq-p16-econ-issues-p2', 'A correlation between two economic variables proves that one causes the other.', false, 'A correlation shows a relationship, not cause and effect. A third variable may explain both, so more evidence is needed.'),
                fill('xq-p16-econ-issues-p3', 'If an index goes from 80 to 100, the percentage change is [[1]]%.', [['25']], 'Percentage change = (100 − 80) ÷ 80 × 100 = 20 ÷ 80 × 100 = 25%.'),
              ],
            }),
            pg('p16-econ-issues-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-econ-issues-q1', 'Which sentence is the best example of evaluation?', ['Demand rises when price falls.', 'The tax will reduce consumption by 5% in year one.', 'The tax may work in the short run, but demand is likely to be price inelastic, so the fall in consumption will probably be small.', 'Governments should always use taxes.'], 2, 'Evaluation weighs both sides and reaches a supported judgement. Only the sentence about the tax considers a condition (inelastic demand) and its consequence for the size of the effect.'),
                match('xq-p16-econ-issues-q2', 'Match each term to its meaning.', ['Short run', 'Price inelastic demand', 'Government failure'], ['Quantity demanded changes little when price changes', 'Policy creates costs that exceed its benefits', 'A period in which at least one factor of production is fixed'], [2, 1, 0], 'The short run is when at least one factor cannot be changed, price inelastic demand means quantity responds little to price, and government failure is when intervention makes things worse.'),
                fill('xq-p16-econ-issues-q3', 'Goods with many substitutes tend to have relatively [[1]] price elastic demand.', [['elastic', 'price elastic']], 'When close substitutes exist, consumers can switch easily, so quantity demanded responds strongly to price: demand is elastic.'),
              ],
              blocks: [key('Use models to explain, data to support and evaluation to judge. Answer the question that is asked.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Economic principles and issues',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-econ-issues-c1', 'An index rises from 50 to 55. What is the percentage increase?', ['5%', '10%', '15%', '20%'], 1, 'Percentage change = (55 − 50) ÷ 50 × 100 = 5 ÷ 50 × 100 = 10%.'),
          multi('xq-p16-econ-issues-c2', 'Which of these are useful evaluation points?', ['Time lags before a policy works', 'Differences in impact between the short and long run', 'Who gains and who loses from a policy', 'Repeating the question'], [0, 1, 2], 'Time lags, short-versus-long-run effects and the impact on different groups all add depth to evaluation. Repeating the question adds nothing.'),
          fill('xq-p16-econ-issues-c3', 'The next best alternative given up when making a choice is called [[1]] cost.', [['opportunity']], 'Opportunity cost is the value of the next best alternative that is given up.'),
          tf('xq-p16-econ-issues-c4', 'Real GDP has been adjusted for inflation while nominal GDP has not.', true, 'Real GDP is adjusted to remove the effect of price changes, while nominal GDP is measured at current prices.'),
        ],
      },
      booster: [
        mcq('xq-p16-econ-issues-b1', 'What does a value of 110 on an index with a base of 100 show?', ['A 10% rise since the base period', 'A 110% rise since the base period', 'A 1% fall since the base period', 'No change since the base period'], 0, 'An index of 110 with a base of 100 means the value is 10% higher than in the base period.'),
        fill('xq-p16-econ-issues-b2', 'When the price of a product rises by 10% and quantity demanded falls by 20%, demand is price [[1]].', [['elastic']], 'Quantity demanded changed by a larger percentage than price, so demand is price elastic.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-business',
    topic: {
      id: 'p16-bus-functions',
      title: 'Business functions',
      strand: 'Business functions',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how marketing, finance, operations and human resources decisions work together to help a business meet its aims.',
      objectives: ['Explain marketing, finance, operations and human resource decisions.'],
      lessons: [
        {
          id: 'xl-p16-bus-functions',
          title: 'Inside the business: functions and decisions',
          subtitle: 'Business functions',
          objective: 'Explain the main decisions taken in marketing, finance, operations and human resource management.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Marketing mix', meaning: 'The combination of product, price, place and promotion used to meet customer needs.' },
            { term: 'Cash flow', meaning: 'The movement of money into and out of a business over a period.' },
            { term: 'Operations management', meaning: 'The planning and control of the processes that produce goods and services.' },
          ],
          flashcards: [
            fc('What are the four Ps of the marketing mix?', 'Product, price, place and promotion.'),
            fc('What is the difference between cash and profit?', 'Cash is money available; profit is income minus costs over a period. A profitable firm can still run out of cash.'),
          ],
          pages: [
            pg('p16-bus-functions-1', 'teach', 'Marketing, finance, operations and people', {
              tutorLine: 'A business is a team of functions. Let us look at what each one does and how they depend on each other.',
              blocks: [
                p('**Marketing** identifies and meets customer needs. Businesses use market research to understand customers, then divide the market into **segments** and design a **marketing mix**. The four Ps are **product**, **price**, **place** and **promotion**. Services add people, process and physical evidence. Marketing also considers branding and the product life cycle.'),
                p('**Finance** provides the money the business needs and controls it. Sources of finance are **internal** (retained profit, selling assets) or **external** (bank loans, overdrafts, share capital, crowdfunding, trade credit). Finance staff prepare **cash flow forecasts**, budgets and break-even analysis. Cash flow is the money moving in and out; profit is income minus costs. A profitable business can still fail if it runs out of cash.'),
                p('**Operations** manages how goods and services are produced. Key choices include the production method (job, batch or flow), **lean production**, **quality management**, inventory control (such as just-in-time and buffer stock), technology and the supply chain. **Human resources (HR)** manages people: workforce planning, recruitment, selection, training, motivation and employee relations. Financial methods of motivation include pay and bonuses; non-financial methods include job enrichment, teamwork and autonomy.'),
                ul([
                  'A decision in one function affects the others: higher output needs operations capacity and finance to pay for it.',
                  'Cash flow forecasts help a firm spot months when cash will be short.',
                  'Training improves skills but has a cost and takes time away from work.',
                ]),
                key('Marketing, finance, operations and HR are linked: a decision in one function always has consequences for the others.', 'Remember'),
                tip('A common mistake is to think marketing only means advertising. Marketing covers the whole mix, from product design to pricing and distribution.', 'Exam tip'),
              ],
            }),
            pg('p16-bus-functions-2', 'example', 'Choose and connect', {
              blocks: [
                eg('Choose a source of finance', ['A profitable bakery wants to open a second shop using cash saved from sales.', 'It does not want to borrow or bring in new owners.', 'Retained profit is an internal source of finance that fits.'], 'Retained profit'),
                eg('Link the functions', ['A firm launches a premium version of its product.', 'Operations may need better materials and quality checks.', 'Finance must pay for the launch, and HR may need to train staff.'], 'All functions must coordinate'),
                tip('When a question says “analyse”, build a chain: decision, effect on one function, effect on another.', 'Quick tip'),
              ],
            }),
            pg('p16-bus-functions-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about which function makes each decision.',
              questions: [
                mcq('xq-p16-bus-functions-p1', 'Which of these is part of the marketing mix?', ['Cash flow forecast', 'Promotion', 'Break-even output', 'Job design'], 1, 'Promotion is one of the four Ps of the marketing mix, along with product, price and place.'),
                tf('xq-p16-bus-functions-p2', 'A profitable business can still fail if it runs out of cash.', true, 'Profit and cash are different. A firm can be profitable on paper but still fail if it cannot pay its bills on time.'),
                fill('xq-p16-bus-functions-p3', 'The four Ps of the marketing mix are product, price, place and [[1]].', [['promotion']], 'The four Ps are product, price, place and promotion.'),
              ],
            }),
            pg('p16-bus-functions-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-bus-functions-q1', 'Which term means producing only what is needed, just in time for it to be used?', ['Lean production only', 'Just-in-time inventory', 'Batch production', 'Quality control'], 1, 'Just-in-time inventory is an approach where materials arrive just as they are needed, which reduces stock-holding costs.'),
                match('xq-p16-bus-functions-q2', 'Match each term to its meaning.', ['Cash flow', 'Break-even', 'Retained profit'], ['The point where total revenue equals total costs', 'Profit kept in the business as a source of finance', 'Money moving in and out of a business over time'], [2, 0, 1], 'Cash flow is the movement of money in and out, break-even is where revenue equals total costs, and retained profit is profit kept in the business.'),
                tf('xq-p16-bus-functions-q3', 'Non-financial methods such as job enrichment can motivate employees.', true, 'Non-financial methods such as job enrichment, teamwork and greater responsibility can motivate employees without extra pay.'),
              ],
              blocks: [key('Marketing, finance, operations and HR each make key decisions, and they must work together to meet the business’s aims.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Business functions',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-bus-functions-c1', 'Which function is responsible for recruiting and training staff?', ['Marketing', 'Finance', 'Human resources', 'Operations'], 2, 'Human resources manages people, including workforce planning, recruitment, selection and training.'),
          multi('xq-p16-bus-functions-c2', 'Which of these are external sources of finance?', ['Bank loan', 'Share capital', 'Overdraft', 'Retained profit'], [0, 1, 2], 'Bank loans, share capital and overdrafts come from outside the business, so they are external sources. Retained profit is internal.'),
          fill('xq-p16-bus-functions-c3', 'Producing a small number of identical items in one production run is called [[1]] production.', [['batch']], 'Batch production makes a set quantity of identical items at the same time, such as a batch of bread or shoes.'),
          tf('xq-p16-bus-functions-c4', 'Market segmentation divides customers into groups with similar characteristics or needs.', true, 'Market segmentation groups customers by characteristics such as age, income or lifestyle, so the marketing mix can be aimed at each group.'),
        ],
      },
      booster: [
        mcq('xq-p16-bus-functions-b1', 'What is a cash flow forecast?', ['A plan of expected money in and out over time', 'A record of last year’s profit', 'A list of employees and their wages', 'A marketing plan'], 0, 'A cash flow forecast estimates the money a business expects to receive and pay out over a period, showing when cash may be short.'),
        fill('xq-p16-bus-functions-b2', 'The point at which total revenue equals total costs is called the [[1]] point.', [['break-even', 'breakeven']], 'At the break-even point total revenue equals total costs, so the business makes neither a profit nor a loss.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-business',
    topic: {
      id: 'p16-bus-strategy',
      title: 'Strategic management and change',
      strand: 'Strategy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Analyse how businesses choose strategies, manage change and make decisions in competitive and uncertain markets.',
      objectives: ['Analyse business strategy, change and decision-making.'],
      lessons: [
        {
          id: 'xl-p16-bus-strategy',
          title: 'Strategy, change and decisions',
          subtitle: 'Strategic management',
          objective: 'Analyse strategic choices, change management and business decision-making.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Strategy', meaning: 'The long-term plan a business uses to achieve its aims in a changing environment.' },
            { term: 'Ansoff matrix', meaning: 'A tool that classifies growth strategies by how new the product and market are.' },
            { term: 'Stakeholder', meaning: 'Any group or person with an interest in the actions of a business.' },
          ],
          flashcards: [
            fc('What are the four options in the Ansoff matrix?', 'Market penetration, market development, product development and diversification.'),
            fc('What is a SWOT analysis?', 'A review of strengths, weaknesses, opportunities and threats.'),
          ],
          pages: [
            pg('p16-bus-strategy-1', 'teach', 'Strategy, change and decisions', {
              tutorLine: 'Strategy is about choosing where to compete and how to win. Let us look at the tools strategists use and why change is hard.',
              blocks: [
                p('**Strategy** is the long-term plan a business uses to reach its aims. It starts with a mission and objectives, then analyses the environment and the business itself, often using **SWOT** (strengths, weaknesses, opportunities, threats) and **PESTLE** (political, economic, social, technological, legal, environmental). The **Ansoff matrix** classifies growth strategies: **market penetration** (existing product, existing market), **market development** (existing product, new market), **product development** (new product, existing market) and **diversification** (new product, new market). **Porter** described three generic strategies: **cost leadership**, **differentiation** and **focus** on a niche.'),
                p('To judge whether an industry is attractive, **Porter’s five forces** model looks at the threat of new entrants, the bargaining power of buyers and suppliers, the threat of substitutes and rivalry among existing firms. These models help organise thinking, but they are snapshots: markets change, data can be subjective, and a model does not make the decision for you. Decision-making often uses a formal process: set objectives, gather data, evaluate options, choose, implement and review. Tools such as **decision trees** estimate expected values, and financial measures such as payback help compare options.'),
                p('**Change** comes from technology, competition, regulation, the economy and customer tastes. Change can be planned or emerge gradually. Employees often resist change because they fear losing status, pay, security or familiar routines. Leaders can reduce resistance through clear communication, involvement, training and support. Leadership styles (autocratic, paternalistic, democratic, laissez-faire) and **organisational culture** affect how well change is accepted. **Stakeholders** such as owners, employees, customers, suppliers and local communities may have different aims, so decisions involve trade-offs.'),
                ul([
                  'A SWOT point matters only if you explain why it helps or harms the business.',
                  'For every strategy, ask what could go wrong and how likely it is.',
                  'A recommendation should follow the evidence in the case, not personal opinion.',
                ]),
                key('Strategy models help organise thinking, but real decisions depend on evidence, timing and people.', 'Remember'),
                tip('A common mistake is to list SWOT points without saying why each factor matters for the question.', 'Exam tip'),
              ],
            }),
            pg('p16-bus-strategy-2', 'example', 'Apply strategy tools', {
              blocks: [
                eg('Choose an Ansoff option', ['A coffee shop chain opens in a new country with the same drinks it already sells.', 'The product is already known; the market is new.', 'This is market development.'], 'Market development'),
                eg('Use a decision tree', ['A project has a 0.5 chance of a £200,000 profit and a 0.5 chance of a £20,000 loss.', 'Expected value = 0.5 × £200,000 + 0.5 × (−£20,000) = £100,000 − £10,000 = £90,000.', 'Compare the expected value with the cost of the project before deciding.'], '£90,000 expected value'),
                tip('State the tool, apply it to the case and then comment on its usefulness or limits.', 'Quick tip'),
              ],
            }),
            pg('p16-bus-strategy-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Check the meaning of each tool before you answer.',
              questions: [
                mcq('xq-p16-bus-strategy-p1', 'Which strategy involves selling a new product to a new market?', ['Market penetration', 'Market development', 'Product development', 'Diversification'], 3, 'Diversification means entering a new market with a new product, which carries the highest risk in the Ansoff matrix.'),
                tf('xq-p16-bus-strategy-p2', 'A SWOT analysis includes internal strengths and weaknesses and external opportunities and threats.', true, 'Strengths and weaknesses are internal to the business, while opportunities and threats come from the external environment.'),
                fill('xq-p16-bus-strategy-p3', 'Porter described three generic strategies: cost leadership, differentiation and [[1]].', [['focus']], 'Porter’s three generic strategies are cost leadership, differentiation and focus (concentrating on a narrow market segment).'),
              ],
            }),
            pg('p16-bus-strategy-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-bus-strategy-q1', 'Which Porter generic strategy is based on offering unique features that customers value?', ['Cost leadership', 'Differentiation', 'Market penetration', 'Retrenchment'], 1, 'Differentiation means offering unique features that customers value, which can allow the business to charge a higher price.'),
                match('xq-p16-bus-strategy-q2', 'Match each term to its meaning.', ['Ansoff matrix', 'SWOT analysis', 'Stakeholder'], ['Any group with an interest in a firm’s actions', 'A tool classifying growth by product and market newness', 'A review of internal strengths and weaknesses and external factors'], [1, 2, 0], 'The Ansoff matrix classifies growth by product and market newness, SWOT reviews internal and external factors, and a stakeholder is any group with an interest in the firm.'),
                tf('xq-p16-bus-strategy-q3', 'Employees often resist change because they fear losing status, pay or security.', true, 'Resistance to change often comes from fear of losing status, pay, security or familiar routines, which is why communication and involvement matter.'),
              ],
              blocks: [key('Strategy tools help a business choose a direction, but success depends on evidence, communication and managing change.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Strategic management and change',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-bus-strategy-c1', 'Which of these is an external threat in a SWOT analysis?', ['A new competitor entering the market', 'A loyal customer base', 'Strong management skills', 'Efficient production methods'], 0, 'A new competitor is an external threat. A loyal customer base and strong management are internal strengths, and efficient production is an internal strength.'),
          multi('xq-p16-bus-strategy-c2', 'Which of these are reasons a strategy may fail?', ['Poor communication with staff', 'Unexpected changes in the market', 'Ignoring stakeholder reactions', 'Clear objectives and enough resources'], [0, 1, 2], 'Poor communication, unexpected market changes and ignored stakeholders can all make a strategy fail. Clear objectives and resources support success.'),
          fill('xq-p16-bus-strategy-c3', 'A formal decision-making model starts with setting [[1]] and ends with reviewing the results.', [['objectives', 'aims']], 'The formal model begins with objectives, then gathers data, evaluates options, decides, implements and reviews.'),
          tf('xq-p16-bus-strategy-c4', 'Porter’s five forces model helps analyse the attractiveness of an industry.', true, 'Porter’s five forces looks at competition and bargaining power in an industry to judge how attractive it is for firms.'),
        ],
      },
      booster: [
        mcq('xq-p16-bus-strategy-b1', 'Which generic strategy focuses on a small market segment?', ['Cost leadership', 'Differentiation', 'Focus', 'Diversification'], 2, 'A focus strategy targets a narrow market segment, either through low cost or differentiation.'),
        fill('xq-p16-bus-strategy-b2', 'Selling a new product to an existing market is called product [[1]].', [['development']], 'Product development means selling a new or improved product to an existing market.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-business',
    topic: {
      id: 'p16-bus-exam',
      title: 'Decision-making and exam skills',
      strand: 'Exam preparation',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Practise interpreting business case studies and data, using calculations and building evaluation for exam-style answers.',
      objectives: ['Interpret case studies, data and financial information.'],
      lessons: [
        {
          id: 'xl-p16-bus-exam',
          title: 'Working with evidence in case studies',
          subtitle: 'Data, calculations and evaluation',
          objective: 'Interpret business case studies and data, calculate key figures and build evaluative arguments.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Case study', meaning: 'Information about a real or realistic business that you use to answer a question.' },
            { term: 'Gross profit margin', meaning: 'Gross profit divided by revenue, shown as a percentage.' },
            { term: 'Mark-up', meaning: 'The difference between the cost of a product and its selling price, often shown as a percentage of cost.' },
          ],
          flashcards: [
            fc('How do you calculate the gross profit margin?', 'Gross profit ÷ revenue × 100.'),
            fc('What is the first step in answering a case-study question with data?', 'Read the question and the data carefully, identify the focus and check the units.'),
          ],
          pages: [
            pg('p16-bus-exam-1', 'teach', 'Reading cases, data and calculations', {
              tutorLine: 'Exams reward students who use the evidence in front of them. Let us practise reading a case, doing the numbers and reaching a judgement.',
              blocks: [
                p('Every case-study answer starts with careful reading. Identify the **business**, its **objectives**, the **market** it operates in and the **constraints** it faces. Look for who is affected: owners, employees, customers, suppliers and the local community. In the question, underline the command word: **calculate** means show your working; **analyse** means build a chain of reasoning; **evaluate** means weigh both sides and reach a judgement. Quote or refer to evidence from the case to support each point.'),
                p('**Calculations** appear in almost every paper. Learn the formulas: revenue = price × quantity; total cost = fixed costs + variable costs; profit = revenue − total costs; gross profit = revenue − cost of sales; operating profit = gross profit − operating expenses; contribution per unit = selling price − variable cost per unit; break-even output = fixed costs ÷ contribution per unit; margin of safety = actual output − break-even output. Percentages such as margins and mark-up show relationships between figures. Always show your working and give units.'),
                p('**Evaluation** is where top answers are won. After analysing, add “however” and explain what the effect depends on: the size of the change, the time period, the market, the firm’s resources or the reaction of competitors. Consider the short run and the long run, and who gains or loses. End with a **justified conclusion** that answers the question directly, for example: “On balance, the price rise is likely to increase profit in the short run, but only if demand stays price inelastic.”'),
                table(['Figure', 'Formula'], [
                  ['Revenue', 'Price × quantity sold'],
                  ['Total cost', 'Fixed costs + variable costs'],
                  ['Break-even output', 'Fixed costs ÷ contribution per unit'],
                  ['Gross profit margin', 'Gross profit ÷ revenue × 100'],
                ]),
                key('Use the case and the figures as evidence in every answer, and state units and time periods.', 'Remember'),
                tip('A common mistake is to write definitions when the question asks you to apply the case. Apply your knowledge to the specific business.', 'Exam tip'),
              ],
            }),
            pg('p16-bus-exam-2', 'example', 'Calculate and evaluate', {
              blocks: [
                eg('Calculate break-even output', ['Fixed costs are £9,000. Each unit sells for £15 and has a variable cost of £6.', 'Contribution per unit = £15 − £6 = £9.', 'Break-even output = £9,000 ÷ £9 = 1,000 units.'], '1,000 units'),
                eg('Build an evaluation', ['A firm raises its selling price by 10%.', 'Revenue may rise if demand is price inelastic and most customers stay.', 'However, customers may switch to rivals in a competitive market. On balance, this works only if the product is clearly differentiated.'], 'Justified judgement'),
                tip('Underline the units in the question, such as £, %, units or months, and keep them in your answer.', 'Quick tip'),
              ],
            }),
            pg('p16-bus-exam-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Show your working where a calculation is needed.',
              questions: [
                mcq('xq-p16-bus-exam-p1', 'A product costs £20 to make and is sold for £25. What is the mark-up as a percentage of cost?', ['5%', '25%', '20%', '80%'], 1, 'Mark-up on cost = (selling price − cost) ÷ cost × 100 = (25 − 20) ÷ 20 × 100 = 25%.'),
                tf('xq-p16-bus-exam-p2', 'Contribution per unit is the selling price minus the variable cost per unit.', true, 'Contribution per unit = selling price − variable cost per unit. It shows how much each sale adds towards covering fixed costs and then profit.'),
                fill('xq-p16-bus-exam-p3', 'Revenue is calculated by multiplying price by [[1]].', [['quantity', 'quantity sold', 'sales volume', 'output']], 'Revenue = price × quantity sold. It is the total money received from sales.'),
              ],
            }),
            pg('p16-bus-exam-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-bus-exam-q1', 'What is the best first step in answering a case-study question with a table of data?', ['Copy the whole table into your answer', 'Read the question focus and check the units', 'Write the conclusion straight away', 'Guess the answer'], 1, 'Read the question and the data carefully and check the units before you start writing, so your answer stays focused on what is asked.'),
                match('xq-p16-bus-exam-q2', 'Match each term to its meaning.', ['Profit', 'Gross profit', 'Margin of safety'], ['Revenue minus cost of sales', 'Revenue minus all costs', 'Sales above the break-even level'], [1, 0, 2], 'Profit is revenue minus all costs, gross profit is revenue minus cost of sales, and the margin of safety is how far sales can fall before the business reaches break-even.'),
                tf('xq-p16-bus-exam-q3', 'A recommendation should be supported with evidence from the case study.', true, 'A recommendation needs evidence from the case, such as figures, facts or stakeholder views, to be convincing and earn evaluation marks.'),
              ],
              blocks: [key('Read the case carefully, show your calculations with units, and evaluate with a clear, supported judgement.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Decision-making and exam skills',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-bus-exam-c1', 'Fixed costs are £12,000 and contribution per unit is £8. What is the break-even output?', ['1,500 units', '960 units', '150 units', '15,000 units'], 0, 'Break-even output = fixed costs ÷ contribution per unit = £12,000 ÷ £8 = 1,500 units.'),
          multi('xq-p16-bus-exam-c2', 'Which of these should an evaluation paragraph include?', ['A judgement about the issue', 'Reasons that depend on the case', 'Consideration of short and long run effects', 'A new unrelated topic'], [0, 1, 2], 'Good evaluation includes a judgement, reasons that depend on the case and a short- and long-run view. Unrelated material adds no marks.'),
          fill('xq-p16-bus-exam-c3', 'Total cost equals fixed costs plus [[1]] costs.', [['variable']], 'Total cost is made up of fixed costs plus variable costs. Variable costs change with output.'),
          tf('xq-p16-bus-exam-c4', 'Total fixed costs stay the same when output increases.', true, 'Fixed costs, such as rent, do not change with output in the short run, so total fixed costs stay the same.'),
        ],
      },
      booster: [
        mcq('xq-p16-bus-exam-b1', 'What is the formula for profit?', ['Revenue × quantity', 'Revenue − total costs', 'Total costs − fixed costs', 'Price − variable cost'], 1, 'Profit = revenue − total costs. It is the money left after all costs of producing and selling are paid.'),
        fill('xq-p16-bus-exam-b2', 'Selling price minus variable cost per unit is called the [[1]] per unit.', [['contribution']], 'Contribution per unit = selling price − variable cost per unit. It contributes to covering fixed costs and then to profit.'),
      ],
    },
  },
];
