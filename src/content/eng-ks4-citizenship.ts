import { course, eg, fc, fill, key, match, mcq, multi, ol, order, p, pg, REVIEW_DATE, tf, tip, ul, warn, written } from './builders';
import type { Course } from './types';

const SPEC = 'aqa-gcse-citizenship';

export const engKs4Citizenship: Course = course({
  id: 'eng-ks4-citizenship',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'citizenship',
  title: 'GCSE Citizenship Studies',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Life in modern Britain, rights and the legal system, and active citizenship. Learn how the UK is governed, how the law protects citizens and how to plan and evaluate your own citizenship action. Mapped to AQA GCSE Citizenship Studies (8100).',
  tutorId: 'civic',
  yearHint: 'Years 10–11',
  specs: [SPEC],
  sources: ['https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'ks4-cit-britain',
      title: 'Life in modern Britain',
      strand: 'Politics and society',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Shared democratic values, the institutions that govern the UK and the country’s role in the wider world.',
      objectives: [
        'Explain the UK’s democratic values, institutions and role in the world.',
        'Describe how Parliament, government, elections and devolution work.',
        'Explain how citizens can take part in democracy between elections.',
      ],
      skills: ['Explaining democratic values', 'Describing institutions', 'Analysing the UK’s world role'],
      specRefs: { [SPEC]: '3.2.1 Life in modern Britain' },
      lessons: [
        {
          id: 'g4ci-britain',
          title: 'Life in modern Britain: values, institutions and the world',
          subtitle: 'How democracy works in the UK',
          objective: 'Explain the UK’s democratic values, its main institutions and its role in the world, and describe how citizens can hold the government to account.',
          minutes: 10,
          tutorId: 'civic',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Constitutional monarchy', meaning: 'A system where a monarch is head of state, but Parliament makes the laws and the monarch’s role is limited by law and convention.' },
            { term: 'Parliament', meaning: 'The body that makes UK laws: the elected House of Commons, the House of Lords and the monarch.' },
            { term: 'First-past-the-post', meaning: 'The voting system used for UK general elections. The candidate with the most votes in each constituency wins the seat.' },
            { term: 'Devolution', meaning: 'The transfer of certain powers from the UK Parliament to the Scottish Parliament, the Senedd and the Northern Ireland Assembly.' },
          ],
          flashcards: [
            fc('What is a constitutional monarchy?', 'A monarch is head of state, but Parliament makes the laws and the monarch’s role is limited by law and convention.'),
            fc('What are the two Houses of Parliament?', 'The House of Commons (elected MPs) and the House of Lords (appointed and hereditary peers and bishops).'),
            fc('What voting system is used in UK general elections?', 'First-past-the-post: the candidate with the most votes in each constituency wins the seat.'),
            fc('Name two international organisations the UK belongs to.', 'Any two of: the United Nations (permanent member of the Security Council), NATO, the Commonwealth.'),
          ],
          pages: [
            pg('g4ci-br-p1', 'teach', 'A democracy built on shared values', {
              tutorLine: 'Hey, I’m Civic! Citizenship is about how we live together in the UK. Today we look at the values, institutions and world role that shape life in modern Britain.',
              blocks: [
                p('The UK is a **constitutional monarchy** and a **parliamentary democracy**. The monarch is the head of state, but Parliament makes the laws and the government, led by the Prime Minister, runs the country. The UK does not have a single written constitution. Its rules come from Acts of Parliament, court decisions and long-standing conventions.'),
                ul([
                  '**Shared values**: democracy, the rule of law, individual liberty, and mutual respect and tolerance of those with different faiths and beliefs. Schools often call these fundamental British values.',
                  '**Institutions**: Parliament (House of Commons and House of Lords), the government and civil service, the monarchy, the courts, local councils and the media.',
                  '**Rights and duties**: citizens can vote, stand for election, protest peacefully and contact their MP. They also have duties, such as obeying the law and serving on a jury when called.',
                  '**A global role**: the UK is a permanent member of the United Nations Security Council, a founding member of NATO (1949) and a member of the Commonwealth. It left the European Union in 2020.',
                ]),
                key('Democracy means rule by the people. In the UK, people take part by voting, joining political parties or pressure groups, contacting representatives, volunteering and campaigning peacefully.', 'What is democracy?'),
                tip('In an exam answer, name the institution (for example, Parliament) and say what it does (it makes and scrutinises laws). Naming an institution alone earns little credit.', 'Exam tip'),
              ],
            }),
            pg('g4ci-br-p2', 'example', 'How the UK is governed', {
              blocks: [
                eg('How a new law is made', [
                  'The government publishes proposals in a Green Paper or White Paper for discussion. A minister then introduces a **Bill** to Parliament.',
                  'The Bill is debated and voted on in the House of Commons and the House of Lords. MPs and peers suggest amendments.',
                  'Both Houses must agree the final wording. The monarch then gives **Royal Assent**, and the Bill becomes an **Act of Parliament**.',
                  'Ministers and the civil service put the law into practice, and the courts interpret it when disputes arise.',
                ], 'A Bill becomes an Act of Parliament when both Houses agree and the monarch gives Royal Assent.'),
                eg('How a general election works', [
                  'The UK is divided into 650 constituencies. Each constituency elects one MP.',
                  'Voters use **first-past-the-post**: they choose one candidate, and the candidate with the most votes wins the seat.',
                  'The party that wins a majority of seats (more than half, so at least 326) usually forms the government. Its leader becomes Prime Minister.',
                  'The largest party outside government becomes the official Opposition and challenges the government’s decisions.',
                ], 'First-past-the-post usually produces a single-party majority, but a party can win many votes across the country and still win few seats.'),
                tip('Devolution gives the Scottish Parliament, the Senedd in Wales and the Northern Ireland Assembly powers over areas such as health and education. Matters such as defence, foreign affairs and immigration remain reserved to the UK Parliament.', 'Devolution'),
              ],
            }),
            pg('g4ci-br-p3', 'practice', 'Your turn', {
              tutorLine: 'Use what you have learned about government and democracy to answer these questions.',
              questions: [
                mcq('g4ci-br-p1q', 'How is an MP elected in a UK general election?', ['By winning the most votes in their constituency under first-past-the-post', 'By winning more than half of all votes in the whole country', 'By being chosen by the monarch', 'By a vote of the House of Lords'], 0, 'Each constituency elects one MP. The candidate with the most votes wins under first-past-the-post.'),
                multi('g4ci-br-p2q', 'Select ALL the organisations of which the UK is a member or a permanent part.', ['The United Nations Security Council', 'NATO', 'The Commonwealth', 'The European Union'], [0, 1, 2], 'The UK is a permanent member of the UN Security Council, a founding member of NATO and a member of the Commonwealth. It left the European Union in 2020.'),
                mcq('g4ci-br-p3q', 'What is devolution?', ['The transfer of certain powers to the Scottish Parliament, the Senedd and the Northern Ireland Assembly', 'The removal of the monarchy', 'The right of MPs to choose the Prime Minister directly', 'Giving all law-making power to local councils'], 0, 'Devolution is the transfer of powers such as health and education to the devolved legislatures. Some matters remain reserved to the UK Parliament.'),
                written('g4ci-br-p4q', 'Explain one way that citizens can hold the government to account between general elections.', 2, [
                  { text: 'A valid method: contacting their MP, joining or supporting a pressure group, petitioning, campaigning, protesting peacefully, or using newspapers and social media.', accepted: ['mp', 'pressure group', 'petition', 'campaign', 'protest', 'media', 'social media', 'lobby', 'public meeting', 'council', 'march'] },
                  { text: 'An explanation of how the method puts pressure on the government, for example MPs can raise questions in Parliament, or a pressure group can attract publicity and influence policy.', accepted: ['raise', 'question', 'parliament', 'publicity', 'influence', 'policy', 'pressure', 'debate', 'scrutin', 'account', 'attention', 'minister', 'answer', 'explain'] },
                ], 'Citizens can contact their MP, who can raise the issue in Parliament or write to a minister. This puts pressure on the government because ministers must answer questions and explain their decisions in public.', 'Name one method, then explain how it puts pressure on those in power.', { hint: 'Think about what an MP or a pressure group can do in public.' }),
              ],
            }),
            pg('g4ci-br-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ci-br-q1', 'The UK has a single written constitution that sets out all its rules in one document.', false, 'The UK does not have a single written constitution. Its rules come from Acts of Parliament, court decisions and conventions.'),
                fill('g4ci-br-q2', 'The UK is a parliamentary [[1]], because people vote to choose their representatives.', [['democracy']], 'In a parliamentary democracy, people vote to choose representatives who make decisions on their behalf.'),
                mcq('g4ci-br-q3', 'Which body makes the laws of the UK?', ['Parliament', 'The civil service', 'Local councils', 'The police'], 0, 'Parliament, with the House of Commons and the House of Lords and Royal Assent from the monarch, makes the laws.'),
              ],
              blocks: [key('Democracy depends on participation: voting, contacting representatives, joining pressure groups, volunteering and campaigning peacefully.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Life in modern Britain checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4ci-br-cp1', 'What is meant by a constitutional monarchy?', ['A monarch is head of state, but Parliament makes the laws and the monarch’s role is limited by law and convention', 'The monarch makes all the laws personally', 'The country has no monarch', 'A president is elected as head of state'], 0, 'In a constitutional monarchy the monarch is head of state, but the monarch’s role is limited by law and convention, and Parliament makes the laws.'),
          match('g4ci-br-cp2', 'Match each institution to its main role.', ['House of Commons', 'House of Lords', 'The courts', 'The civil service'], ['Implements government policy and runs public services', 'Interprets the law and decides legal cases', 'Elected MPs who debate and pass laws', 'Appointed and hereditary peers who revise proposed laws'], [2, 3, 1, 0], 'The House of Commons has elected MPs; the House of Lords revises proposed laws; the courts interpret the law; the civil service carries out policy.'),
          tf('g4ci-br-cp3', 'The UK is a permanent member of the United Nations Security Council.', true, 'The UK is one of the five permanent members of the UN Security Council.'),
          fill('g4ci-br-cp4', 'The UK left the [[1]] in 2020.', [['European Union', 'EU']], 'The UK left the European Union in 2020.'),
          written('g4ci-br-cp5', 'Explain how a Bill becomes an Act of Parliament.', 2, [
            { text: 'A Bill is debated, voted on and amended in both the House of Commons and the House of Lords.', accepted: ['bill', 'commons', 'lords', 'debate', 'amend', 'both houses', 'vote'] },
            { text: 'Both Houses must agree the final wording and the monarch gives Royal Assent.', accepted: ['royal assent', 'monarch', 'king', 'agree', 'both houses', 'act of parliament', 'becomes law', 'becomes an act'] },
          ], 'A Bill is debated and amended in both the House of Commons and the House of Lords. When both Houses agree the wording, the monarch gives Royal Assent and the Bill becomes an Act of Parliament.', 'Start with debate in both Houses, then say how the Bill becomes law.', { hint: 'Think of the two Houses and the monarch’s final step.' }),
        ],
      },
      booster: [
        mcq('g4ci-br-b1', 'How often must a UK general election be held, at the latest?', ['At least every five years', 'Every two years', 'Every ten years', 'Only when the monarch decides'], 0, 'General elections must be held at least every five years.'),
        fill('g4ci-br-b2', 'In a general election, the leader of the party with a majority of seats becomes the [[1]].', [['Prime Minister']], 'The leader of the majority party is invited to form the government and becomes Prime Minister.'),
        tf('g4ci-br-b3', 'The House of Lords is made up entirely of elected members.', false, 'The House of Lords is not elected. It includes appointed life peers, some hereditary peers and bishops.'),
      ],
    },
    {
      id: 'ks4-cit-rights',
      title: 'Rights and responsibilities',
      strand: 'Law and rights',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How rights are protected by law in the UK, the difference between criminal and civil law, and how courts and police treat citizens fairly.',
      objectives: [
        'Explain rights, the legal system and how citizens are protected.',
        'Describe the Human Rights Act 1998, the Equality Act 2010 and the rule of law.',
        'Explain the difference between criminal and civil law and the role of courts, juries and the police.',
      ],
      skills: ['Explaining legal rights', 'Comparing criminal and civil law', 'Applying the rule of law'],
      specRefs: { [SPEC]: '3.2.2 Rights and responsibilities' },
      lessons: [
        {
          id: 'g4ci-rights',
          title: 'Rights, laws and the legal system',
          subtitle: 'How the law protects citizens',
          objective: 'Explain how the rule of law, the Human Rights Act 1998 and the Equality Act 2010 protect citizens, and describe how criminal and civil courts work.',
          minutes: 10,
          tutorId: 'civic',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Rule of law', meaning: 'The principle that everyone, including the government, must obey the law.' },
            { term: 'Human Rights Act 1998', meaning: 'The Act that brought the rights in the European Convention on Human Rights into UK law.' },
            { term: 'Protected characteristic', meaning: 'One of nine characteristics protected from discrimination by the Equality Act 2010, such as age, disability, race or sex.' },
            { term: 'Standard of proof', meaning: 'How certain a court must be before deciding a case: “beyond reasonable doubt” in criminal cases, “on the balance of probabilities” in civil cases.' },
          ],
          flashcards: [
            fc('What does the rule of law mean?', 'Everyone, including the government, must obey the law.'),
            fc('Which Act brought the European Convention on Human Rights into UK law?', 'The Human Rights Act 1998.'),
            fc('Name three protected characteristics in the Equality Act 2010.', 'Any three of: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, sexual orientation.'),
            fc('What is the standard of proof in a criminal case?', 'Beyond reasonable doubt.'),
          ],
          pages: [
            pg('g4ci-ri-p1', 'teach', 'Rights and the rule of law', {
              tutorLine: 'Hey, I’m Civic! Rights only mean something if the law protects them. Today we look at the laws that protect people in the UK and how the legal system works.',
              blocks: [
                p('The **rule of law** means that everyone, including the government, must obey the law. Laws are made by Parliament, developed by judges through court decisions, and applied by the courts.'),
                p('The **Human Rights Act 1998** brings the rights in the European Convention on Human Rights into UK law. Public authorities, such as the police and councils, must respect them. Examples include the right to life, the right to a fair trial, freedom of expression, respect for private and family life, and freedom of thought, conscience and religion.'),
                p('The **Equality Act 2010** protects people from unfair treatment because of nine protected characteristics. It covers areas such as work, education, housing and services.'),
                ul([
                  '**Protected characteristics**: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation.',
                  '**Criminal law** deals with offences against the community, such as theft or assault. The state prosecutes the accused, and the standard of proof is “beyond reasonable doubt”. Punishments include fines, community orders and imprisonment.',
                  '**Civil law** settles disputes between people or organisations, such as consumer complaints, family matters or employment disputes. The standard of proof is “on the balance of probabilities”, and remedies include compensation or an injunction.',
                ]),
                key('Rights come with responsibilities: respect the rights of others, obey the law, and take part in the justice system, for example by serving on a jury when called.', 'Rights and duties'),
                tip('Rights are not unlimited. Freedom of expression does not protect threats, harassment or hate speech that breaks the law, because the law must balance one person’s rights against the rights of others.', 'Balancing rights'),
              ],
            }),
            pg('g4ci-ri-p2', 'example', 'How courts and police protect citizens', {
              blocks: [
                eg('Criminal case: a burglary', [
                  'The police investigate, gather evidence and may arrest a suspect. Under the Police and Criminal Evidence Act 1984 (PACE), a suspect has rights: to be told why they are arrested, to remain silent, to have someone informed of their arrest, and to free independent legal advice.',
                  'The Crown Prosecution Service (CPS) decides whether there is enough evidence for a prosecution. Less serious cases go to a magistrates’ court; serious cases go to the Crown Court, where a jury of 12 decides whether the defendant is guilty.',
                  'If the defendant is found guilty, the judge or magistrates decide the sentence. The defendant can appeal against the conviction or the sentence to a higher court.',
                ], 'The legal system aims to be fair by testing the evidence, protecting the rights of the accused and allowing appeals.'),
                eg('Civil case: a faulty washing machine', [
                  'A customer and a retailer disagree about a refund for a faulty machine. This is a civil dispute, not a crime.',
                  'The customer may try to settle the dispute directly, then use a small claims procedure or an ombudsman. If the case goes to court, the standard of proof is “on the balance of probabilities”.',
                  'If the customer wins, the court can order a remedy such as a refund, compensation or an injunction.',
                ], 'Civil law settles disputes and usually aims to put the wronged person back in the position they should have been in.'),
                tip('Do not confuse the two systems. In criminal cases the state prosecutes, and the aims are punishment and protecting the public. In civil cases a claimant sues, and the aim is to resolve a dispute or compensate the wronged person.', 'Criminal or civil?'),
              ],
            }),
            pg('g4ci-ri-p3', 'practice', 'Your turn', {
              tutorLine: 'Use what you have learned about rights and the courts to answer these questions.',
              questions: [
                mcq('g4ci-ri-p1q', 'Which Act brought the rights of the European Convention on Human Rights into UK law?', ['The Human Rights Act 1998', 'The Equality Act 2010', 'The Police and Criminal Evidence Act 1984', 'The Data Protection Act 2018'], 0, 'The Human Rights Act 1998 brought the rights of the European Convention on Human Rights into UK law.'),
                multi('g4ci-ri-p2q', 'Select ALL the protected characteristics covered by the Equality Act 2010.', ['Disability', 'Race', 'Sex', 'Supporting a particular football team'], [0, 1, 2], 'Disability, race and sex are protected characteristics. Supporting a football team is not protected by the Equality Act.'),
                mcq('g4ci-ri-p3q', 'What is the standard of proof in a criminal case?', ['Beyond reasonable doubt', 'On the balance of probabilities', 'Beyond all possible doubt', 'On the opinion of the police'], 0, 'In criminal cases the prosecution must prove guilt beyond reasonable doubt. Civil cases use the balance of probabilities.'),
                written('g4ci-ri-p4q', 'Explain two rights that a person who is arrested by the police has.', 2, [
                  { text: 'A right from PACE: to be told why they are arrested, to have someone informed of the arrest, to receive free independent legal advice, or to remain silent.', accepted: ['told why', 'told the reason', 'why they', 'reason', 'someone informed', 'informed', 'legal advice', 'solicitor', 'lawyer', 'silent', 'silence'] },
                  { text: 'A second, different right and/or an explanation of how the rights protect the suspect, for example legal advice helps them understand the case against them.', accepted: ['legal advice', 'solicitor', 'lawyer', 'someone informed', 'informed', 'silent', 'silence', 'told why', 'told the reason', 'protect', 'understand', 'fair', 'explain', 'defend'] },
                ], 'A suspect has the right to be told why they are being arrested, and the right to free and independent legal advice. These rights protect the suspect because they make sure the person understands the accusation and can defend themselves fairly.', 'Think about PACE: being told the reason, contacting someone, and getting legal help.', { hint: 'Name two separate rights, such as being told why and getting legal advice.' }),
              ],
            }),
            pg('g4ci-ri-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4ci-ri-q1', 'In a civil case, the aim is usually to settle a dispute or compensate the wronged person.', true, 'Civil law resolves disputes between people or organisations, often through remedies such as compensation.'),
                fill('g4ci-ri-q2', 'The highest court in the United Kingdom is the [[1]] Court.', [['Supreme']], 'The Supreme Court is the highest court in the United Kingdom.'),
                mcq('g4ci-ri-q3', 'What is the role of the Crown Prosecution Service (CPS)?', ['To decide whether there is enough evidence to charge a suspect and to bring the case to court', 'To make new laws', 'To defend every accused person for free', 'To decide the sentence in every criminal case'], 0, 'The CPS reviews evidence from the police and decides whether a suspect should be charged and prosecuted.'),
              ],
              blocks: [key('Rights are protected by laws such as the Human Rights Act 1998 and the Equality Act 2010, and by a justice system that tests evidence, protects suspects’ rights and allows appeals.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Rights and responsibilities checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4ci-ri-cp1', 'Which of these is a protected characteristic under the Equality Act 2010?', ['Religion or belief', 'Favourite film', 'Shoe size', 'Handwriting style'], 0, 'Religion or belief is one of the nine protected characteristics. Hobbies and physical details such as shoe size are not listed.'),
          match('g4ci-ri-cp2', 'Match each term to its meaning.', ['Rule of law', 'Criminal law', 'Civil law', 'Jury'], ['A group of 12 citizens who decide guilt in a Crown Court trial', 'Offences against the community, prosecuted by the state', 'Everyone, including the government, must obey the law', 'Disputes between people or organisations, settled with remedies such as compensation'], [2, 1, 3, 0], 'Rule of law: everyone obeys the law; criminal law: offences prosecuted by the state; civil law: disputes with remedies; jury: 12 citizens deciding guilt.'),
          tf('g4ci-ri-cp3', 'In a civil case, the standard of proof is on the balance of probabilities.', true, 'Civil cases are decided on the balance of probabilities: which side’s case is more likely.'),
          fill('g4ci-ri-cp4', 'A serious criminal case such as murder is usually tried in the [[1]] Court before a judge and jury.', [['Crown']], 'Serious criminal cases are tried in the Crown Court before a judge and a jury of 12.'),
          written('g4ci-ri-cp5', 'Explain how the Equality Act 2010 helps to protect citizens.', 2, [
            { text: 'It protects people from unfair treatment or discrimination because of nine protected characteristics, such as age, disability, race, sex, religion or belief.', accepted: ['discriminat', 'unfair', 'protected characteristic', 'age', 'disability', 'race', 'sex', 'religion', 'belief', 'gender', 'pregnan', 'marriage'] },
            { text: 'It applies in areas such as work, education, housing and services, so people have equal chances and can challenge unfair treatment in a court or tribunal.', accepted: ['work', 'employ', 'education', 'school', 'service', 'housing', 'shop', 'tribunal', 'court', 'equal', 'chance', 'claim', 'treat'] },
          ], 'The Equality Act 2010 protects people from discrimination because of characteristics such as age, disability, race, sex and religion. It applies in areas such as work, education and services, so people must be treated fairly and can challenge unfair treatment in a court or tribunal.', 'Name what it protects and where it applies.', { hint: 'Think of the protected characteristics and places such as work and school.' }),
        ],
      },
      booster: [
        mcq('g4ci-ri-b1', 'Who decides whether a defendant is guilty in a Crown Court trial?', ['The jury', 'The police officer who investigated', 'The judge alone', 'The victim'], 0, 'In a Crown Court trial the jury of 12 decides whether the defendant is guilty. The judge decides the sentence.'),
        fill('g4ci-ri-b2', 'The rights in the [[1]] Convention on Human Rights were brought into UK law by the Human Rights Act 1998.', [['European']], 'The Human Rights Act 1998 brings the European Convention on Human Rights into UK law.'),
        tf('g4ci-ri-b3', 'Laws in the UK are made by Parliament and can also be developed by judges through decisions in court cases.', true, 'Parliament makes legislation, and judges interpret and develop the law through decisions in cases, often called common law.'),
      ],
    },
    {
      id: 'ks4-cit-action',
      title: 'Active citizenship',
      strand: 'Citizenship in action',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How citizens investigate an issue and take action to influence a decision, from the first question to the final evaluation.',
      objectives: [
        'Investigate a citizenship issue and plan action to influence it.',
        'Identify the people and organisations who have the power to make change.',
        'Evaluate a citizenship action using evidence and clear criteria.',
      ],
      skills: ['Researching an issue', 'Planning a campaign', 'Evaluating an action'],
      specRefs: { [SPEC]: '3.3 Active citizenship' },
      lessons: [
        {
          id: 'g4ci-action',
          title: 'Active citizenship: investigate, act, evaluate',
          subtitle: 'From an issue you care about to real action',
          objective: 'Describe the steps of a citizenship action project — research, planning, action and evaluation — and explain how to choose the best method to influence a decision.',
          minutes: 9,
          tutorId: 'civic',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Citizenship action', meaning: 'A planned project that citizens carry out to try to change something in their community or country.' },
            { term: 'Stakeholder', meaning: 'A person or group who has an interest in an issue or is affected by it.' },
            { term: 'Evaluation', meaning: 'A judgement about how well something worked, based on evidence.' },
          ],
          flashcards: [
            fc('What are the four main stages of a citizenship action project?', 'Investigate and research, plan, take action, and evaluate.'),
            fc('Why should you evaluate a citizenship action?', 'To judge how well it met its aims, using evidence, and to learn what to improve next time.'),
          ],
          pages: [
            pg('g4ci-ac-p1', 'teach', 'How citizens make change', {
              tutorLine: 'Hi, I’m Civic. Change rarely happens by accident. Citizens make it happen with a clear plan. Today we learn the steps of a citizenship action project.',
              blocks: [
                p('**Active citizenship** means taking action to change something for the better. A citizenship action project has four stages. Each stage builds on the one before it.'),
                ol(['**Investigate:** choose an issue, find out the facts and check who has the power to change it.', '**Plan:** set clear aims, choose your method, choose your audience and plan the resources and time you need.', '**Take action:** carry out the plan, record what happens and collect evidence.', '**Evaluate:** judge how well the action met its aims, using evidence, and suggest improvements.']),
                key('Strong actions start with a question such as: Who has the power to change this? A head teacher, a council, an MP, a company or a minister? Your method should match that person or group.', 'Find the decision-maker'),
                warn('A petition or social media post alone does not change a rule. Change happens when the people with power to decide are persuaded or pressed to act. Plan how you will reach them.', 'Beyond clicks'),
                tip('Use methods that suit the issue: a letter or meeting for one decision-maker, a survey to gather evidence, a campaign or petition for wider support, or volunteering to meet a need directly.', 'Pick the right method'),
              ],
            }),
            pg('g4ci-ac-p2', 'example', 'A worked action project', {
              blocks: [
                eg('The issue: litter in the town park', [
                  'Investigate: Pupils count litter in the park over one week and find that bins overflow at weekends. They find out that the local council runs the park.',
                  'Plan: Aim — to get two extra bins and a weekend emptying service. Method — a survey of 120 park users, a letter to the council’s parks manager and a presentation to the youth council. Evidence — photos and litter counts.',
                  'Take action: The pupils present their findings, send the letter and invite the parks manager to visit the park with them.',
                  'Evaluate: The council agrees to one extra bin. The pupils judge that their evidence was strong, but their petition was started too late. Their next step is to apply again with a longer campaign.',
                ], 'The pupils influenced a real decision because their action was aimed at the right person and backed by evidence.'),
                tip('A good evaluation uses evidence, not just feelings. Compare what you achieved with your original aims and say what you would do differently.', 'Evaluate with evidence'),
              ],
            }),
            pg('g4ci-ac-p3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions about planning and evaluating citizenship action.',
              questions: [
                mcq('g4ci-ac-p1q', 'A group wants the local council to fix a dangerous crossing outside their school. Who is the best person or body to target first?', ['The council’s transport or highways department', 'A famous football player', 'The pupils’ parents only', 'A shop across the road'], 0, 'The council is responsible for most local roads and crossings, so its transport or highways department has the power to act.'),
                multi('g4ci-ac-p2q', 'Select ALL the steps that belong to the planning stage of a citizenship action.', ['Setting clear aims', 'Choosing the method and audience', 'Deciding what resources and time are needed', 'Counting the final votes'], [0, 1, 2], 'Setting aims, choosing the method and audience, and planning resources all happen during planning. Counting final votes would only happen during an election.'),
                mcq('g4ci-ac-p3q', 'Which sentence is the BEST evaluation of a campaign?', ['We met two of our three aims because 250 people signed the petition, but the council has not yet replied to our letter.', 'We all liked doing the campaign.', 'Our campaign was rubbish and nothing happened.', 'Other schools should copy us.'], 0, 'A good evaluation refers to the aims and uses evidence. The first sentence does both.'),
                written('g4ci-ac-p4q', 'Explain why research is important before taking action on an issue.', 2, [
                  { text: 'It gives accurate facts and evidence, which makes the case more credible and persuasive to the people with power.', accepted: ['evidence', 'facts', 'accurate', 'credible', 'persuasive', 'persuade', 'proof', 'data', 'statistic', 'reliable', 'true'] },
                  { text: 'It helps the group understand the issue, identify who has the power to change it, and choose the best method and audience.', accepted: ['who has the power', 'decision', 'decision-maker', 'council', 'mp', 'audience', 'method', 'understand', 'cause', 'who is responsible', 'target', 'choose'] },
                ], 'Research gives the group accurate facts and evidence, which makes its case more convincing. It also helps the group understand the issue, find out who has the power to change it and choose the best method and audience.', 'Think about two benefits: better evidence, and knowing whom to target.', { hint: 'One reason is about facts. The other is about the decision-maker.' }),
              ],
            }),
            pg('g4ci-ac-p4', 'quiz', 'Check and recap', {
              questions: [
                order('g4ci-ac-q1', 'Put the stages of a citizenship action project in the usual order.', ['Evaluate', 'Take action', 'Plan', 'Investigate'], [3, 2, 1, 0], 'A citizenship action project usually goes: investigate, plan, take action, then evaluate.'),
                tf('g4ci-ac-q2', 'An evaluation should be based on evidence and compare the results with the aims.', true, 'A good evaluation compares what happened with the aims and supports its judgement with evidence.'),
                mcq('g4ci-ac-q3', 'Which method best shows how many people in a town support a new cycle lane?', ['A survey of a representative sample of residents', 'Asking only your best friends', 'Reading one newspaper article', 'A guess based on the weather'], 0, 'A survey of a representative sample gives a fair picture of how many residents support the idea.'),
              ],
              blocks: [key('Investigate, plan, take action, evaluate. Target the people with power to change things, and judge your action with evidence.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Active citizenship checkpoint',
        passMark: 0.7,
        minutes: 8,
        questions: [
          mcq('g4ci-ac-cp1', 'What is the first stage of a citizenship action project?', ['Investigate the issue and find out who has the power to change it', 'Celebrate the result', 'Send a letter to everyone in the country', 'Ask friends to guess what will happen'], 0, 'Projects start by investigating the issue and identifying the decision-makers.'),
          match('g4ci-ac-cp2', 'Match each stage to what happens in it.', ['Investigate', 'Plan', 'Take action', 'Evaluate'], ['Carry out the method and collect evidence of what happens', 'Judge how well the aims were met, using evidence', 'Find out the facts and who has the power to change things', 'Set aims, choose a method and audience, and arrange resources'], [2, 3, 0, 1], 'Investigate: facts and decision-makers; plan: aims, method, audience and resources; take action: carry out the plan; evaluate: judge results against aims with evidence.'),
          tf('g4ci-ac-cp3', 'A petition sent to someone with no power to change the issue is likely to succeed.', false, 'A petition needs to reach the people or organisations who can actually make the change.'),
          fill('g4ci-ac-cp4', 'To judge how well an action met its aims, a group should write an [[1]] based on evidence.', [['evaluation']], 'An evaluation judges how well the action worked, using evidence.'),
          written('g4ci-ac-cp5', 'A class wants more vegetarian food in the school canteen. Describe two steps they should take to plan a citizenship action on this issue.', 2, [
            { text: 'A step from planning: set a clear aim, research the issue (for example a survey of pupils), or identify the decision-maker such as the head teacher or catering manager.', accepted: ['aim', 'survey', 'research', 'head teacher', 'headteacher', 'catering', 'cook', 'decision', 'who has the power', 'governors', 'questionnaire', 'count', 'pupils'] },
            { text: 'A second, different step: choose a method and audience (for example a letter, meeting or petition), or decide the resources and timing.', accepted: ['letter', 'meeting', 'petition', 'presentation', 'audience', 'method', 'resources', 'time', 'timetable', 'campaign'] },
          ], 'The class should set a clear aim, such as getting two vegetarian options each day, and research pupils’ views with a survey. They should identify the decision-maker, such as the head teacher or catering manager, then choose a method such as a letter and a meeting to present their evidence.', 'Think about research, aims, the decision-maker, and the method.', { hint: 'Name two different planning steps, such as a survey and a letter to the head teacher.' }),
        ],
      },
      booster: [
        mcq('g4ci-ac-b1', 'Why should a campaign target a specific audience?', ['So the action reaches the people who can make the decision', 'So nobody else hears about the campaign', 'Because it is easier than thinking about the issue', 'Because the law requires every campaign to be secret'], 0, 'Targeting the right audience means reaching the people with the power or influence to bring about the change.'),
        fill('g4ci-ac-b2', 'Reviewing what happened against your aims at the end of a project is called [[1]].', [['evaluation', 'evaluating']], 'Evaluation compares the results with the aims and judges how well the action worked.'),
        tf('g4ci-ac-b3', 'Recording evidence during the action makes the final evaluation stronger.', true, 'Evidence such as numbers, letters and feedback lets a group make a fair judgement about what was achieved.'),
      ],
    },
  ],
});

export default engKs4Citizenship;
