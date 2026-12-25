import { course, eg, fc, fill, key, mcq, multi, p, pg, REVIEW_DATE, table, tf, tip, written } from './builders';
import type { Course } from './types';

const KS4_SRC = 'https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives';

export const engKs4Sociology: Course = course({
  id: 'eng-ks4-sociology',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'sociology',
  title: 'GCSE Sociology',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'GCSE Sociology: the sociological approach, families, education, research methods, crime and deviance, and social stratification. Mapped to AQA (8192).',
  tutorId: 'socrates',
  yearHint: 'Years 10–11',
  specs: ['aqa-gcse-sociology'],
  sources: [KS4_SRC],
  topics: [
    {
      id: 'ks4-soc-families',
      title: 'The sociological approach and families',
      strand: 'Families',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'An introduction to the sociological approach and family types, followed by the functionalist, Marxist and feminist views of the family.',
      objectives: [
        'Explain sociological theories of families and changing family patterns.',
      ],
      skills: ['Describing family types', 'Applying sociological perspectives', 'Evaluating theories of the family'],
      lessons: [
        {
          id: 'g4so-families',
          title: 'Sociological approaches and families',
          subtitle: 'What sociology says about the family',
          objective: 'Describe family types and explain functionalist, Marxist and feminist views of the family.',
          minutes: 10,
          tutorId: 'socrates',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Nuclear family', meaning: 'Two parents and their dependent children living together.' },
            { term: 'Extended family', meaning: 'Relatives beyond the nuclear family, such as grandparents, aunts, uncles and cousins, who live together or stay in close contact.' },
            { term: 'Primary socialisation', meaning: 'Learning the basic norms and values of society in early childhood, mainly from the family.' },
            { term: 'Patriarchy', meaning: 'A system in which men hold most power and women are disadvantaged, in the home, the workplace and wider society.' },
          ],
          flashcards: [
            fc('Name Murdock’s four functions of the family.', 'Sexual, reproductive, economic and educational.'),
            fc('What does Parsons mean by the “functional fit” of the nuclear family?', 'The nuclear family fits modern industrial society: it is geographically mobile and carries out primary socialisation and the stabilisation of adult personalities.'),
            fc('How do Marxist sociologists see the family?', 'As an institution that supports capitalism, for example by socialising the workforce, providing unpaid domestic work and acting as a unit of consumption.'),
            fc('What did Willmott and Young (1973) mean by a symmetrical family?', 'A family in which the roles of men and women are becoming more similar and more shared, especially among younger couples.'),
          ],
          pages: [
            pg('g4so-fam-p1', 'teach', 'Families and the sociological approach', {
              tutorLine: 'Good day. I am Socrates, your sociology tutor. Sociology asks how society shapes our lives. Let us begin with the family and the theories sociologists use to understand it.',
              blocks: [
                p('Sociology studies how society shapes people’s lives, and how people shape society in turn. Sociologists look at **social structures**, such as families, schools and the class system, and at how people experience them in everyday life.'),
                p('There is no single “normal” family. Sociologists describe several **family types**:'),
                table(['Family type', 'Description'], [
                  ['Nuclear family', 'Two parents and their dependent children living together.'],
                  ['Extended family', 'Relatives beyond the nuclear family, such as grandparents, who live together or stay in close contact.'],
                  ['Lone-parent family', 'One parent living with dependent children.'],
                  ['Reconstituted (step) family', 'A family formed when a parent repartners; it may include step-parents and step-siblings.'],
                  ['Same-sex family', 'Two parents of the same sex living with their children.'],
                ]),
                p('Families are the main agent of **primary socialisation**: young children learn basic norms and values, such as manners, sharing and right and wrong, mainly from their family.'),
                key('Different theories see the family differently: functionalists see it as useful for society, Marxists see it as supporting inequality, and feminists see it as unequal between men and women.', 'Three viewpoints'),
                tip('In an exam answer, name the perspective, explain its view of the family and then give an example or a sociologist.', 'Exam tip'),
              ],
            }),
            pg('g4so-fam-p2', 'example', 'Applying theories to the family', {
              blocks: [
                eg('Functionalist view: Murdock and Parsons', [
                  'George Murdock (1949) studied 250 societies and argued that the family has four functions: sexual, reproductive, economic and educational.',
                  'Talcott Parsons (1955) argued that the nuclear family fits industrial society. It is geographically mobile, so families can move for work, and it carries out two key functions: primary socialisation of children and stabilisation of adult personalities, which gives adults emotional support.',
                ], 'The family contributes to social order and stability.'),
                eg('Marxist view: the family and capitalism', [
                  'Marxists see society as divided between the ruling class (capitalists), who own the means of production, and the working class, who sell their labour.',
                  'The family supports capitalism. It socialises children to accept authority and hierarchy, provides unpaid domestic work that keeps workers fit for work, and acts as a unit of consumption: families buy goods, which makes profit for capitalists.',
                ], 'Eli Zaretsky (1976) argued that the family offers a private refuge from the pressures of a capitalist workplace.'),
                eg('Feminist view: the family and patriarchy', [
                  'Feminists argue that families are based on patriarchy, where men have more power and women have less.',
                  'Women often do most of the housework and childcare. Ann Oakley (1974) studied housewives and found that their work was isolating and repetitive and was not shared by men. Willmott and Young (1973) claimed that a symmetrical family with more shared roles was emerging, but critics argue their evidence under-estimated women’s workload.',
                ], 'Feminists ask who benefits from the family and argue that men benefit more than women.'),
                tip('Strong answers compare theories at the end: “Functionalists see the family as helpful for society, whereas Marxists argue that it mainly benefits the capitalist class.”', 'Compare and evaluate'),
              ],
            }),
            pg('g4so-fam-p3', 'practice', 'Your turn', {
              tutorLine: 'Now test yourself. Explain each answer as if you were speaking to an examiner.',
              questions: [
                mcq('g4so-fam-practice-1', 'Which sociologist argued that the family performs four functions: sexual, reproductive, economic and educational?', ['Talcott Parsons', 'George Murdock', 'Karl Marx', 'Ann Oakley'], 1, 'Murdock (1949) studied 250 societies and identified these four functions. Parsons focused on primary socialisation and the stabilisation of adult personalities.'),
                multi('g4so-fam-practice-2', 'Select ALL the statements that reflect a Marxist view of the family.', ['The family acts as a unit of consumption that helps capitalism make profit.', 'The family socialises children to accept authority and hierarchy.', 'The family is always shared equally between men and women.', 'The family provides unpaid domestic work that keeps workers fit for work.'], [0, 1, 3], 'Marxists emphasise how the family reproduces the workforce, socialises children to accept hierarchy and acts as a unit of consumption. Gender inequality is the focus of feminist sociology.'),
                fill('g4so-fam-practice-3', 'The term [[1]] describes a family in which men and women share roles more equally; Willmott and Young used it in 1973.', [['symmetrical', 'symmetrical family']], 'Willmott and Young called families with more shared roles “symmetrical families”.'),
                written('g4so-fam-practice-4', 'Explain one function of the family according to functionalist sociologists.', 2, [
                  { text: 'Names a function, such as primary socialisation of children, stabilisation of adult personalities, reproduction, economic support or regulation of sexual behaviour.', accepted: ['primary socialisation', 'socialisation', 'stabilisation', 'reproduction', 'economic', 'sexual'] },
                  { text: 'Explains it: for example, children learn norms and values so they can take part in society, or adults receive emotional support that helps them cope with work.', accepted: ['norms', 'values', 'society', 'emotional', 'support', 'stress', 'children', 'social order'] },
                ], 'One function is primary socialisation. The family teaches children the basic norms and values of society, such as politeness and respect for rules, so that they can fit in at school and later at work.', 'Give one function, then explain how it helps society or the individual.', { hint: 'Think about what children learn in the family and how adults are supported.' }),
                tf('g4so-fam-practice-5', 'The feminist perspective argues that men generally benefit more from family life than women.', true, 'Feminists argue that families are patriarchal and that women carry a heavier load of housework and childcare.'),
              ],
            }),
            pg('g4so-fam-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4so-fam-q1', 'Functionalists believe the nuclear family is well suited to modern industrial society.', true, 'Parsons argued the nuclear family is geographically mobile and performs key functions for industrial society.'),
                mcq('g4so-fam-q2', 'Which term means learning basic norms and values in early childhood, mainly from the family?', ['Secondary socialisation', 'Primary socialisation', 'Social control', 'Social mobility'], 1, 'Primary socialisation happens in early childhood, mainly within the family. Secondary socialisation happens later, for example at school.'),
                mcq('g4so-fam-q3', 'Which of these is a reconstituted family?', ['A married couple living with their two young children', 'A parent living alone with one child', 'A couple living with the children they had from earlier relationships', 'A grandmother, grandfather, aunt and cousins all living together'], 2, 'A reconstituted (step) family is formed when a parent repartners, so it includes children from earlier relationships.'),
                multi('g4so-fam-q4', 'Select ALL the family types listed below.', ['Nuclear family', 'Extended family', 'Lone-parent family', 'Industrial family'], [0, 1, 2], 'Nuclear, extended and lone-parent families are family types. “Industrial family” is not a recognised family type in sociology.'),
              ],
              blocks: [key('Name the theory, explain its view and support it with an example or a sociologist. That turns a description into an explanation.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'The sociological approach and families checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4so-fam-cp1', 'Which sociologist argued that the nuclear family is geographically mobile and fits industrial society?', ['George Murdock', 'Talcott Parsons', 'Eli Zaretsky', 'Ann Oakley'], 1, 'Parsons (1955) argued the nuclear family fits industrial society because it is geographically mobile and carries out primary socialisation and the stabilisation of adult personalities.'),
          mcq('g4so-fam-cp2', 'Which perspective argues that the family helps capitalism by acting as a unit of consumption?', ['Functionalist', 'Marxist', 'Feminist', 'Interactionist'], 1, 'Marxists argue the family helps capitalism, for example by acting as a unit of consumption and by providing unpaid domestic work.'),
          fill('g4so-fam-cp3', 'A system in which men hold most power and women are disadvantaged is called [[1]].', [['patriarchy']], 'Patriarchy is the term feminists use to describe male dominance in the family and wider society.'),
          multi('g4so-fam-cp4', 'Select ALL the functions of the family identified by Murdock.', ['Sexual', 'Reproductive', 'Economic', 'Punitive'], [0, 1, 2], 'Murdock identified four functions: sexual, reproductive, economic and educational. “Punitive” is not one of them.'),
          written('g4so-fam-cp5', 'Explain one criticism of the functionalist view of the family.', 2, [
            { text: 'Identifies a criticism: for example, it ignores inequality between men and women, ignores conflict and abuse, or ignores how the family benefits capitalism.', accepted: ['feminist', 'patriarchy', 'marxist', 'conflict', 'abuse', 'inequality', 'women', 'ignores'] },
            { text: 'Develops it: for example, feminists argue the family benefits men more than women, or Marxists argue it benefits the ruling class rather than all of society.', accepted: ['men benefit', 'ruling class', 'capitalism', 'capitalist', 'housework', 'domestic', 'unpaid', 'power'] },
          ], 'Feminists criticise the functionalist view because it assumes the family is harmonious for everyone. They argue the family is patriarchal and benefits men more than women, with women doing most of the unpaid housework and childcare.', 'Name a perspective that disagrees, then explain its criticism.', { hint: 'Think about feminists and Marxists.' }),
        ],
      },
      booster: [
        mcq('g4so-fam-b1', 'Which sociologist wrote about the “symmetrical family” with Willmott in 1973?', ['Ann Oakley', 'Eli Zaretsky', 'Michael Young', 'Talcott Parsons'], 2, 'Willmott and Young (1973) wrote about the symmetrical family, arguing that roles were becoming more shared.'),
        tf('g4so-fam-b2', 'A nucleated family includes grandparents living in the same household.', false, 'A nuclear family is two parents and their dependent children. Grandparents living with the family would make it an extended family.'),
        fill('g4so-fam-b3', 'The sociologist who argued that the family acts as a “unit of consumption” for capitalism was a [[1]].', [['marxist']], 'Marxists argue the family acts as a unit of consumption that helps capitalism make profit.'),
      ],
    },
    {
      id: 'ks4-soc-education',
      title: 'Education and research methods',
      strand: 'Education; research methods',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How schools socialise young people, why some pupils achieve more than others, and how sociologists use and evaluate research methods to study education.',
      objectives: [
        'Explain functions of education and factors affecting achievement.',
        'Evaluate research methods.',
      ],
      skills: ['Applying perspectives to education', 'Evaluating research methods', 'Explaining achievement patterns'],
      lessons: [
        {
          id: 'g4so-education',
          title: 'Functions of education and research methods',
          subtitle: 'What schools do and how we study them',
          objective: 'Explain the functions of education, factors affecting achievement and how sociologists evaluate research methods.',
          minutes: 10,
          tutorId: 'socrates',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Meritocracy', meaning: 'The idea that people achieve rewards and status through their own effort and ability.' },
            { term: 'Hidden curriculum', meaning: 'The informal lessons of school, such as punctuality, obedience and respect for hierarchy, learned through routine.' },
            { term: 'Labelling', meaning: 'Giving someone a name or definition, such as “bright” or “troublemaker”, that shapes how others treat them.' },
            { term: 'Material deprivation', meaning: 'Lacking the money and resources to take part fully in education, such as books, a computer or a quiet place to study.' },
          ],
          flashcards: [
            fc('Name two functions of education according to functionalists.', 'Passing on society’s norms and values (socialisation), teaching skills needed for work, and allocating pupils to roles through exams and qualifications (role allocation).'),
            fc('What is the hidden curriculum?', 'The informal lessons of school, such as obeying rules and respecting hierarchy, learned through school routine rather than through lessons.'),
            fc('What is a self-fulfilling prophecy?', 'A prediction about a pupil, such as that they will succeed, that comes true because teachers treat the pupil in ways that make it happen.'),
            fc('What is the difference between validity and reliability?', 'Validity means the research measures what it claims to measure. Reliability means repeating the study would produce similar results.'),
          ],
          pages: [
            pg('g4so-edu-p1', 'teach', 'What does education do?', {
              tutorLine: 'Schools teach more than subjects. They are also an agent of secondary socialisation, shaping how young people think and behave. Let us ask what education does for society and for individuals.',
              blocks: [
                p('Education is an agent of **secondary socialisation**. At school, young people learn academic knowledge and also wider norms and values, such as punctuality, teamwork and respecting rules.'),
                table(['Function (functionalist view)', 'What it means'], [
                  ['Socialisation', 'Schools pass on shared norms and values, helping pupils fit into society.'],
                  ['Economic role', 'Schools teach the knowledge, skills and habits that the economy needs from workers.'],
                  ['Role allocation', 'Exams and qualifications sort pupils into different levels of education and jobs, so the right people fill the right roles.'],
                  ['Social control', 'School routines, rules and rewards teach pupils to follow instructions and accept authority.'],
                ]),
                p('Functionalists argue that education is **meritocratic**: pupils who work hard and have ability can gain qualifications and move up in society, whatever their background.'),
                p('Marxists disagree. They argue that education **reproduces class inequality**: the **hidden curriculum** teaches pupils to obey authority and accept hierarchy, so working-class pupils often end up in working-class jobs. Marxists call the idea of equal opportunity a “myth of meritocracy”.'),
                key('Functionalists see education as fair and useful for society. Marxists see it as a system that keeps class inequality going from one generation to the next.', 'Two views of education'),
                tip('Name the perspective, explain its view with a key term, then give an example from school life.', 'Exam tip'),
              ],
            }),
            pg('g4so-edu-p2', 'example', 'Achievement patterns and research methods', {
              blocks: [
                eg('Why do pupils achieve differently?', [
                  'Cultural deprivation: some working-class children may not be socialised with the language, values or support that schools reward, so they start school at a disadvantage.',
                  'Material deprivation: low family income can mean less money for books, trips, tutoring or a quiet place to study, and can affect health and attendance.',
                  'Cultural capital (Bourdieu): middle-class families pass on knowledge, language, confidence and experiences that match what schools value.',
                  'Labelling and the self-fulfilling prophecy: teachers may label pupils, for example as “bright” or “troublemaker”, and treat them differently. Rosenthal and Jacobson (1968) found that pupils whose teachers expected them to “bloom” improved more over the year.',
                  'Pupil subcultures: Paul Willis (1977) studied working-class boys who formed an anti-school subculture and resisted school rules, which prepared them for manual work rather than exams.',
                ], 'No single factor explains everything. Sociologists weigh up home, school and wider society.'),
                eg('Choosing and evaluating a research method', [
                  'Questionnaires: quick and cheap, can reach many people, and give reliable answers because every person is asked the same questions. However, answers may be shallow or lack validity, and people may lie or give what they think is the right answer.',
                  'Interviews: detailed and valid because the researcher can ask follow-up questions, but they are time-consuming, so fewer people can be studied and results are harder to generalise.',
                  'Observations: show what pupils actually do rather than what they say, but people may change their behaviour when they know they are watched.',
                  'Official statistics: large-scale data on exam results and attendance, but they may not explain the reasons behind the patterns.',
                  'Experiments: can test cause and effect, but schools are artificial settings and experiments on pupils raise ethical issues.',
                ], 'Evaluate with PET: Practical issues, Ethics (consent, privacy, protection from harm) and Theoretical issues (validity, reliability, representativeness).'),
                tip('“Representativeness” means the people studied reflect the wider group, so the findings can be generalised. A large random sample is more representative than a small, hand-picked one.', 'Key idea'),
              ],
            }),
            pg('g4so-edu-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions. Use key terms in your answers and explain what you mean.',
              questions: [
                mcq('g4so-edu-practice-1', 'Which term describes the informal lessons of school, such as obeying rules and respecting authority?', ['The formal curriculum', 'The hidden curriculum', 'The national curriculum', 'Primary socialisation'], 1, 'The hidden curriculum is learned through school routines and rules rather than through timetabled subjects.'),
                multi('g4so-edu-practice-2', 'Select ALL the factors that sociologists link to differences in educational achievement.', ['Material deprivation', 'Labelling by teachers', 'Cultural capital', 'Eye colour'], [0, 1, 2], 'Material deprivation, labelling and cultural capital are all linked by sociologists to differences in achievement. Eye colour is not a sociological explanation.'),
                mcq('g4so-edu-practice-3', 'Which research method is most likely to be chosen to collect detailed, in-depth views from a small number of pupils?', ['A questionnaire', 'An unstructured interview', 'Official statistics', 'A survey of 2,000 schools'], 1, 'Unstructured interviews are detailed and flexible, so they produce rich data, but only a small number of pupils can be studied.'),
                written('g4so-edu-practice-4', 'Explain one advantage of using questionnaires to research pupils’ views about school.', 2, [
                  { text: 'Names an advantage, such as being quick and cheap, reaching a large number of pupils, being anonymous, or giving reliable answers.', accepted: ['quick', 'cheap', 'large sample', 'many pupils', 'anonymous', 'reliable', 'same questions', 'honest'] },
                  { text: 'Explains it: for example, because every pupil answers the same questions, the results can be compared; or because they are anonymous, pupils may answer more honestly.', accepted: ['compare', 'reliable', 'honest', 'honestly', 'generalise', 'representative', 'time', 'embarrassed'] },
                ], 'One advantage is that questionnaires are quick and cheap, so a researcher can ask a large number of pupils the same questions. This gives reliable answers that can be compared and may be representative of the wider group.', 'Name one advantage, then explain how it helps the researcher.', { hint: 'Think about time, cost, numbers of pupils and honesty.' }),
                tf('g4so-edu-practice-5', 'Reliability refers to whether a research method measures what it claims to measure.', false, 'That is validity. Reliability means the research would produce similar results if it were repeated.'),
              ],
            }),
            pg('g4so-edu-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4so-edu-q1', 'Marxists argue that the education system helps reproduce class inequality.', true, 'Marxists argue that education reproduces class inequality through the hidden curriculum, labelling and the myth of meritocracy.'),
                mcq('g4so-edu-q2', 'What did Rosenthal and Jacobson (1968) find about teacher expectations?', ['Pupils labelled as likely to succeed improved more than other pupils', 'Pupils in smaller classes always did better', 'Boys outperformed girls in every subject', 'Teacher expectations made no difference to pupils'], 0, 'In the “Pygmalion in the Classroom” study, pupils whose teachers expected them to bloom made greater progress.'),
                mcq('g4so-edu-q3', 'Paul Willis (1977) studied working-class boys who formed an anti-school subculture. Which concept does his study best illustrate?', ['Material deprivation', 'Pupil subcultures as a response to labelling', 'Full acceptance of the hidden curriculum', 'Official statistics'], 1, 'Willis showed how working-class boys resisted school and formed a subculture that was linked to their future working-class jobs.'),
                fill('g4so-edu-q4', 'The idea that people achieve rewards and status through their own effort and ability is called [[1]].', [['meritocracy']], 'Meritocracy is the belief that rewards go to those who work hard and have ability. Functionalists see education as meritocratic; Marxists call this a myth.'),
              ],
              blocks: [key('Education socialises, allocates roles and supports the economy. Class, labelling and cultural capital help explain why achievement is not equal.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Education and research methods checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4so-edu-cp1', 'Which of these is a functionalist view of education?', ['Education reproduces class inequality and benefits the ruling class.', 'Education passes on shared norms and values and teaches skills needed for work.', 'Education has no effect on society.', 'Education is only about labelling pupils.'], 1, 'Functionalists argue that education socialises young people into shared norms and values and teaches skills needed for the economy.'),
          multi('g4so-edu-cp2', 'Select ALL the statements that are functionalist views of education.', ['Schools pass on shared norms and values.', 'Schools teach skills that the economy needs.', 'Schools sort pupils into roles through qualifications and exams.', 'Schools mainly benefit the ruling class at the expense of the working class.'], [0, 1, 2], 'Socialisation, the economic role and role allocation are functionalist functions of education. The final statement is a Marxist view.'),
          mcq('g4so-edu-cp3', 'A research method that measures what it claims to measure has high:', ['Reliability', 'Validity', 'Representativeness', 'Ethics'], 1, 'Validity is about accuracy: does the method measure what it claims to measure? Reliability is about consistency.'),
          fill('g4so-edu-cp4', 'Research that measures what it claims to measure has high [[1]].', [['validity']], 'Validity means the research gives a true picture of what it claims to measure.'),
          written('g4so-edu-cp5', 'Explain one way material deprivation may affect a pupil’s education.', 2, [
            { text: 'Names a factor linked to low income, such as lack of money for books, a computer, trips or tutoring, poor housing, a poor diet, or needing a part-time job.', accepted: ['money', 'books', 'computer', 'trips', 'tutoring', 'housing', 'overcrowded', 'diet', 'part-time job', 'resources', 'quiet place'] },
            { text: 'Explains the effect on education: for example, less time or space to do homework, missed school trips and opportunities, absence because of illness, or tiredness in lessons.', accepted: ['homework', 'study', 'absence', 'ill', 'tired', 'opportunities', 'concentrate', 'progress', 'achievement', 'missing school'] },
          ], 'Material deprivation can mean a pupil does not have a quiet place to study or a computer at home. This can make homework harder to complete, so the pupil may fall behind and achieve less at school.', 'Name one way low income affects a pupil, then explain how it affects their learning.', { hint: 'Think about books, space to study, health, trips and part-time work.' }),
        ],
      },
      booster: [
        mcq('g4so-edu-b1', 'Which term describes the informal lessons of school, such as punctuality and obedience?', ['The hidden curriculum', 'The national curriculum', 'Meritocracy', 'Social mobility'], 0, 'The hidden curriculum is learned through the routines, rules and rewards of school life.'),
        tf('g4so-edu-b2', 'Questionnaires usually produce more detailed answers than unstructured interviews.', false, 'Unstructured interviews are more detailed because the researcher can ask follow-up questions and probe answers. Questionnaires produce shorter, standardised answers.'),
        fill('g4so-edu-b3', 'The sociologist who argued that middle-class families pass on cultural capital to their children was [[1]].', [['bourdieu', 'pierre bourdieu']], 'Pierre Bourdieu argued that middle-class families pass on cultural capital, such as language, knowledge and confidence, which schools value.'),
      ],
    },
    {
      id: 'ks4-soc-crime',
      title: 'Crime, deviance and social stratification',
      strand: 'Crime and social stratification',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How sociologists explain crime and deviance, how crime is measured, and how social class, poverty and life chances are connected.',
      objectives: [
        'Explain crime, deviance, social class, poverty and life chances.',
      ],
      skills: ['Explaining crime and deviance', 'Evaluating sources of crime data', 'Linking class, poverty and life chances'],
      lessons: [
        {
          id: 'g4so-crime',
          title: 'Crime, deviance and social stratification',
          subtitle: 'Who commits crime, and why does class matter?',
          objective: 'Explain crime and deviance, evaluate how crime is measured, and explain how class and poverty shape life chances.',
          minutes: 10,
          tutorId: 'socrates',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Crime', meaning: 'Behaviour that breaks the criminal law and can be punished by the legal system.' },
            { term: 'Deviance', meaning: 'Behaviour that goes against society’s norms and values but is not necessarily illegal.' },
            { term: 'Social control', meaning: 'The ways society encourages people to follow norms and laws: formally through police and courts, and informally through family, peers and school.' },
            { term: 'Life chances', meaning: 'The opportunities people have in life, such as education, health, housing, jobs and income, which are shaped by their social position.' },
          ],
          flashcards: [
            fc('What is the difference between crime and deviance?', 'Crime breaks the written criminal law. Deviance breaks social norms and may not be illegal, such as queue-jumping.'),
            fc('What is the dark figure of crime?', 'Crime that is not included in official statistics, for example because it is not reported or not recorded by police.'),
            fc('State two functions of crime according to Durkheim.', 'Crime marks the boundaries between right and wrong (boundary maintenance) and can help society adapt and change (adaptation and change).'),
            fc('What does Merton’s strain theory argue?', 'People commit crime when they cannot reach society’s goals, such as success, through approved means, such as education and work, so they turn to deviant means.'),
          ],
          pages: [
            pg('g4so-cri-p1', 'teach', 'Crime, deviance and social control', {
              tutorLine: 'What counts as crime changes across time and place. Sociologists therefore ask who makes the rules, who breaks them and who decides what counts as deviant.',
              blocks: [
                p('**Crime** is behaviour that breaks the criminal law. **Deviance** is behaviour that goes against social norms but is not necessarily illegal, such as queue-jumping or wearing unusual clothes to a formal event. Both are **socially constructed**: society defines what counts as crime and deviance, and these definitions change over time and between places.'),
                table(['Type of social control', 'Agents and examples'], [
                  ['Formal social control', 'Police, courts, prisons and the law. These are written rules with official punishments.'],
                  ['Informal social control', 'Family, friends, school and work. These use disapproval, praise, teasing or exclusion to encourage people to conform.'],
                ]),
                p('Sociologists use several theories to explain crime:'),
                table(['Perspective', 'Explanation of crime'], [
                  ['Functionalism', 'Durkheim argued that crime is normal and can be useful. It performs boundary maintenance: punishing criminals reminds everyone of the rules and brings society together. It also allows adaptation and change when people challenge old norms. Merton’s strain theory says people commit crime when they cannot reach society’s goals, such as success, by approved means, such as education and hard work.'],
                  ['Interactionism', 'Becker argued that an act becomes deviant when it is labelled as deviant. Once labelled, a person may gain a master status and live up to the label through a self-fulfilling prophecy.'],
                  ['Marxism', 'The ruling class make the laws that protect their property and profits. The criminal justice system tends to treat crimes of the powerful more leniently than street crime. Capitalism encourages people to put their own interests first.'],
                  ['Realism', 'Left realists link crime to relative deprivation and marginalisation. Right realists see crime as a rational choice and argue for tougher punishment and more social control.'],
                ]),
                key('Criminologists also study patterns of crime by social class, gender, ethnicity and age. The patterns show that crime is not spread evenly through society.', 'Patterns matter'),
              ],
            }),
            pg('g4so-cri-p2', 'example', 'Measuring crime and life chances', {
              blocks: [
                eg('Official statistics and the dark figure of crime', [
                  'Official statistics are crimes recorded by the police. They are easy to compare across areas and over time, but they only show recorded crime.',
                  'The dark figure of crime is crime that is not in official statistics. Crimes may go unreported because victims feel embarrassed, frightened or think nothing will be done.',
                  'Crimes may also go unrecorded because police decide an incident is not a crime or record it differently in different areas.',
                  'Victim surveys, such as the Crime Survey for England and Wales, ask the public which crimes they have experienced. They can find crimes that were never reported to the police, but they depend on people’s memory and willingness to answer.',
                  'Self-report studies ask people to admit their own offences. They show that some crimes, such as petty theft and drug use, are more common than official statistics suggest.',
                ], 'No single source gives the whole picture. Sociologists compare sources to judge how reliable a claim about crime is.'),
                eg('Social class, poverty and life chances', [
                  'Social class shapes life chances: income, education, health, housing, and even the likelihood of contact with the criminal justice system.',
                  'Absolute poverty means lacking the basic resources needed to survive, such as food and shelter. Relative poverty means being poor compared with the standard of living in society.',
                  'Poverty can affect education through material deprivation. Poorer areas may have fewer jobs, poorer housing and more pressure on family life, which can limit opportunities.',
                  'Social mobility is movement between social classes. Functionalists argue that education supports a meritocracy, while Marxists argue that class inequalities are reproduced from generation to generation.',
                  'The welfare state, introduced from 1945, set up the NHS and social security to support people’s life chances, though inequalities remain.',
                ], 'Sociologists ask how society distributes opportunities, not just how individuals behave.'),
                tip('Link the two topics: some sociologists explain crime through poverty and blocked opportunities, while Marxists point out that crimes of the powerful are less likely to be recorded or punished.', 'Make links'),
              ],
            }),
            pg('g4so-cri-p3', 'practice', 'Your turn', {
              tutorLine: 'Take your time with these. Ask yourself which perspective a question is testing.',
              questions: [
                mcq('g4so-cri-practice-1', 'Which term describes behaviour that breaks the criminal law?', ['Deviance', 'Crime', 'Social control', 'Norms'], 1, 'Crime is behaviour that breaks the criminal law. Deviance breaks social norms but is not necessarily illegal.'),
                tf('g4so-cri-practice-2', 'Deviance always involves breaking the criminal law.', false, 'Deviance can be legal, such as queue-jumping or wearing odd clothes. It breaks social norms rather than necessarily the law.'),
                multi('g4so-cri-practice-3', 'Select ALL the statements that are Marxist views of crime and law.', ['Laws are made mainly by the ruling class to protect their interests.', 'The criminal justice system treats the crimes of the powerful more leniently than street crime.', 'Crime is caused only by the choices of individuals.', 'Capitalism encourages people to put their own interests first, which can lead to crime.'], [0, 1, 3], 'Marxists argue that law protects ruling-class interests, that crimes of the powerful are treated more leniently, and that capitalism encourages selfishness. Saying crime is only a matter of individual choice is not a Marxist view.'),
                written('g4so-cri-practice-4', 'Explain one function of crime according to Durkheim.', 2, [
                  { text: 'Names a function: boundary maintenance, adaptation and change, or social cohesion.', accepted: ['boundary maintenance', 'boundaries', 'adaptation', 'change', 'cohesion', 'right and wrong', 'reminds'] },
                  { text: 'Explains it: for example, punishing criminals reminds people of the rules and brings them together, or deviance allows new ideas and social change.', accepted: ['punish', 'rules', 'reminds', 'together', 'unites', 'norms', 'new ideas', 'challenge', 'change'] },
                ], 'Durkheim argued that crime helps society mark the boundaries between right and wrong. When a crime is punished, other people are reminded of the shared rules and feel united against the offender.', 'Name the function, then explain how it helps society.', { hint: 'Think about what happens to the rest of society when a crime is punished.' }),
                mcq('g4so-cri-practice-5', 'Which term means crime that does not appear in official statistics?', ['Deviance', 'The dark figure of crime', 'Strain', 'Social mobility'], 1, 'The dark figure of crime is crime that is not reported to or recorded by the police.'),
              ],
            }),
            pg('g4so-cri-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4so-cri-q1', 'According to Merton’s strain theory, people may turn to crime when they cannot reach society’s goals through approved means.', true, 'Merton argued that a gap between society’s goals and the approved means of reaching them creates strain, which can lead to deviance.'),
                mcq('g4so-cri-q2', 'A sociologist who argues that an act becomes deviant when it is labelled as deviant is using which perspective?', ['Functionalism', 'Interactionism', 'Marxism', 'Right realism'], 1, 'Interactionists such as Becker focus on labelling: deviance is behaviour that others label as deviant.'),
                mcq('g4so-cri-q3', 'What does relative poverty mean?', ['Being unable to afford basic food and shelter', 'Being poorer than the average standard of living in society', 'Choosing to live simply', 'Living in a poor country'], 1, 'Relative poverty is measured against the normal standard of living in a society, not just survival needs.'),
                fill('g4so-cri-q4', 'The opportunities people have in life, such as education, health and jobs, are called life [[1]].', [['chances']], 'Life chances are shaped by social position, including social class, income and education.'),
              ],
              blocks: [key('Crime is socially constructed and unevenly distributed. Official statistics, victim surveys and self-report studies each show only part of the picture.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Crime, deviance and social stratification checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4so-cri-cp1', 'Which sociologist argued that crime is normal in society and helps mark the boundaries between right and wrong?', ['Émile Durkheim', 'Howard Becker', 'Robert Merton', 'Karl Marx'], 0, 'Durkheim argued that crime performs boundary maintenance: punishment reminds people of shared rules and unites society.'),
          mcq('g4so-cri-cp2', 'The Crime Survey for England and Wales is an example of which kind of source?', ['Official statistics', 'A victim survey', 'A self-report study', 'A longitudinal study'], 1, 'The Crime Survey for England and Wales asks people whether they have experienced crime, so it is a victim survey.'),
          fill('g4so-cri-cp3', 'The dark figure of crime refers to crime that is not [[1]] in official statistics.', [['recorded']], 'The dark figure is crime that is not reported or not recorded, so it never appears in official statistics.'),
          written('g4so-cri-cp4', 'Explain one reason why official crime statistics may not show the true level of crime.', 2, [
            { text: 'Names a reason: for example, crimes are not reported to the police, or the police do not record every report.', accepted: ['not reported', 'unreported', 'not recorded', 'unrecorded', 'dark figure', 'police', 'victims'] },
            { text: 'Explains it: for example, victims may feel embarrassed, frightened or think nothing will be done; police may decide an incident is not a crime or record crimes differently in different areas.', accepted: ['embarrassed', 'frightened', 'afraid', 'nothing will be done', 'not a crime', 'differently', 'minor', 'trust'] },
          ], 'One reason is that many crimes are never reported. Victims may feel embarrassed or frightened, or they may think the police cannot help, so the crime never appears in official statistics. This is part of the dark figure of crime.', 'Name a reason, then explain why it happens.', { hint: 'Think about victims and about how police record crime.' }),
          multi('g4so-cri-cp5', 'Select ALL the factors that influence a person’s life chances.', ['Social class', 'Income', 'Education', 'Hair colour'], [0, 1, 2], 'Social class, income and education all shape life chances. Hair colour is not a sociological factor that shapes opportunity.'),
        ],
      },
      booster: [
        mcq('g4so-cri-b1', 'Which perspective argues that the law mainly protects the interests of the ruling class?', ['Functionalists', 'Marxists', 'Interactionists', 'Feminists'], 1, 'Marxists argue that the ruling class make and enforce laws that protect their property and profits.'),
        tf('g4so-cri-b2', 'Poverty can reduce a young person’s life chances.', true, 'Poverty can limit education, health, housing and job opportunities, so it reduces life chances.'),
        fill('g4so-cri-b3', 'Merton’s explanation that people turn to crime when they cannot reach society’s goals by approved means is called strain [[1]].', [['theory']], 'Merton’s strain theory explains deviance as a response to the gap between society’s goals and the approved means of achieving them.'),
      ],
    },
  ],
});
