import { eg, fc, fill, key, match, mcq, multi, ol, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/**
 * England expansion E7: KS3 Citizenship, KS3 Religious Education,
 * GCSE Design & Technology, GCSE Art & Design, GCSE Music.
 */
export const expE7: TopicExpansion[] = [
  /* ------------------------------ KS3 Citizenship ------------------------------ */
  {
    courseId: 'eng-ks3-citizenship',
    topic: {
      id: 'ks3-cit-duties',
      title: 'Rights, responsibilities and democracy',
      strand: 'Politics and democracy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: "Explore how UK parliamentary democracy works, why elections matter, and how citizens' rights and responsibilities fit together.",
      objectives: [
        'Understand the operation of parliamentary democracy and the functions of elections.',
        'Understand rights and responsibilities of citizens.',
      ],
      lessons: [
        {
          id: 'xl-ks3-cit-duties',
          title: 'Democracy, rights and responsibilities',
          subtitle: 'How citizens take part in the UK',
          objective: 'Explain how parliamentary democracy and elections work, and describe the rights and responsibilities of UK citizens.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Democracy', meaning: 'A system where the people choose their representatives and hold them to account.' },
            { term: 'Parliament', meaning: 'The body that makes UK laws. It is made up of the House of Commons and the House of Lords.' },
            { term: 'Election', meaning: 'A vote in which people choose who will represent them.' },
          ],
          flashcards: [
            fc('What is the main job of an MP?', 'To represent the people of their constituency in the House of Commons.'),
            fc('Give one responsibility that goes with the right to free speech.', 'Use your words without deliberately harming others.'),
          ],
          pages: [
            pg('ks3-cit-duties-1', 'teach', 'How UK democracy works', {
              tutorLine: "Hello, I'm Civic. Let's look at how people in the UK choose their representatives and how rights come with responsibilities.",
              blocks: [
                p('The UK is a **parliamentary democracy**. Voters elect Members of Parliament (MPs) to the House of Commons. Parliament makes the laws, and the government must answer to Parliament and to the courts.'),
                p('At a **general election**, the UK is divided into areas called constituencies. Voters in each constituency elect one MP. The party that can command a majority in the House of Commons usually forms the government, and its leader becomes Prime Minister.'),
                table(['Right', 'What it means', 'Responsibility that goes with it'], [
                  ['Right to vote', 'Citizens aged 18 or over can vote in a general election.', 'Learn about the choices and use your vote.'],
                  ['Right to free speech', 'You can say and write what you think.', 'Do not use words to harm or threaten others.'],
                  ['Right to education', 'Every child has the right to go to school.', 'Attend and make the most of lessons.'],
                ]),
                key('Democracy means rule by the people. In the UK, people take part mainly by voting, but also by contacting their MP, joining campaigns or signing petitions.', 'Remember'),
                tip('Voting is not the only way to take part. You can sign a petition or write to your MP at any time, not only at elections.', 'Common mistake'),
              ],
            }),
            pg('ks3-cit-duties-2', 'example', 'How a general election works', {
              blocks: [
                eg('From your vote to a government', [
                  'Voters in each constituency choose one candidate to be their MP.',
                  'The candidate with the most votes in the constituency becomes its MP.',
                  'The party that wins a majority of seats in the House of Commons forms the government.',
                  'The leader of that party is invited to become Prime Minister.',
                ], 'A government with a majority in the Commons'),
                eg('A right and a responsibility in school', [
                  'Right: every pupil has the right to be heard in a class discussion.',
                  'Responsibility: every pupil must listen to others without interrupting.',
                  'The two go together: if nobody listened, the right to be heard would mean nothing.',
                ], 'Rights and responsibilities support each other'),
                tip('In exam answers, name the right and then say what responsibility goes with it.', 'Answering tip'),
              ],
            }),
            pg('ks3-cit-duties-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own. Take your time.',
              questions: [
                mcq('xq-ks3-cit-duties-p1', 'What is the main role of an election in a democracy?', ['To let the Prime Minister make all laws alone', 'To decide who owns all the land', 'To choose who represents people in Parliament', 'To choose judges for every court'], 2, 'Elections let voters choose their representatives, such as MPs, who then make decisions on their behalf.'),
                tf('xq-ks3-cit-duties-p2', 'In the UK, citizens aged 18 or over generally have the right to vote in a general election.', true, 'The voting age for UK general elections is 18. Some people, such as most prisoners, cannot vote, so the right has limits.'),
                fill('xq-ks3-cit-duties-p3', 'In a democracy, the people choose their representatives by voting in an [[1]].', [['election']], 'An election is the vote in which people choose who will represent them.'),
              ],
            }),
            pg('ks3-cit-duties-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-cit-duties-q1', 'Which body is made up of MPs elected by voters?', ['The House of Lords', 'The House of Commons', 'The Supreme Court', 'The Bank of England'], 1, 'MPs are elected to the House of Commons. Members of the House of Lords are not elected by the public.'),
                match('xq-ks3-cit-duties-q2', 'Match each right to the responsibility that goes with it.', ['Right to vote', 'Right to free speech', 'Right to education'], ['Use words without deliberately harming others', 'Go to school and make the most of lessons', 'Learn about the choices and vote'], [2, 0, 1], 'The right to vote goes with learning about the choices; free speech goes with not harming others; the right to education goes with attending and trying your best.'),
                fill('xq-ks3-cit-duties-q3', 'The leader of the party that can command a majority in the House of Commons usually becomes the [[1]].', [['prime minister']], 'By convention, the monarch invites the leader who can command a majority in the Commons to form a government and become Prime Minister.'),
              ],
              blocks: [key('Democracy means rule by the people. Elections choose MPs, the majority party forms the government, and every right comes with a responsibility.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Rights, responsibilities and democracy',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-cit-duties-c1', 'How many MPs are elected to the House of Commons?', ['100', '325', '1,000', '650'], 3, 'The UK is divided into 650 constituencies and each one elects one MP, so there are 650 MPs in the House of Commons.'),
          tf('xq-ks3-cit-duties-c2', 'A UK general election must be held at least every five years.', true, 'Parliament is dissolved automatically after five years, so a general election must take place at least that often.'),
          order('xq-ks3-cit-duties-c3', 'Put the steps of forming a government in the right order.', ['The leader of that party becomes Prime Minister', 'Voters elect an MP in each constituency', 'The party able to command a majority forms the government'], [1, 2, 0], 'First voters elect MPs, then the party with a majority forms the government, and then its leader becomes Prime Minister.'),
          fill('xq-ks3-cit-duties-c4', 'An MP represents the people who live in a particular area called a [[1]].', [['constituency']], 'A constituency is a voting area. Each constituency elects one MP to the House of Commons.'),
        ],
      },
      booster: [
        mcq('xq-ks3-cit-duties-b1', 'Which of these is a responsibility of a citizen?', ['Paying tax on earnings as the law requires', 'Choosing the colour of the Prime Minister\'s car', 'Making laws without Parliament', 'Deciding all court sentences'], 0, 'Citizens have a duty to obey the law, and that includes paying the tax that the law requires.'),
        tf('xq-ks3-cit-duties-b2', 'In the UK, Parliament makes laws and the government must answer to it.', true, 'The UK has a parliamentary democracy: Parliament makes the laws and the government is accountable to Parliament.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-citizenship',
    topic: {
      id: 'ks3-cit-law',
      title: 'Law and justice',
      strand: 'Politics and law',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how Parliament makes laws, how the police and courts enforce them, and why sentencing aims to be fair.',
      objectives: [
        'Understand how the law is made and enforced, and the justice system.',
        'Understand the role of police, courts and sentencing.',
      ],
      lessons: [
        {
          id: 'xl-ks3-cit-law',
          title: 'How laws are made and enforced',
          subtitle: 'Parliament, police, courts and sentencing',
          objective: 'Describe how a law is made in Parliament and explain the roles of the police, courts and sentencing in the justice system.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Bill', meaning: 'A proposed new law that Parliament debates and votes on.' },
            { term: 'Act of Parliament', meaning: 'A law that has passed through Parliament and received Royal Assent.' },
            { term: 'Sentence', meaning: 'The punishment or order a court gives to someone who is guilty of a crime.' },
          ],
          flashcards: [
            fc('What is the final step before a bill becomes an Act of Parliament?', 'Royal Assent.'),
            fc('What is the job of a jury in a serious criminal case?', 'To listen to the evidence and decide whether the defendant is guilty.'),
          ],
          pages: [
            pg('ks3-cit-law-1', 'teach', 'From bill to law, and from law to court', {
              tutorLine: "Let's follow a new law from its first idea in Parliament to its enforcement in the courts.",
              blocks: [
                p('Parliament makes the law. A proposed new law is called a **bill**. MPs in the House of Commons debate it and vote. The House of Lords also examines it and can suggest changes. When both Houses agree, the bill receives **Royal Assent** and becomes an **Act of Parliament**.'),
                ul([
                  'The police investigate crimes, arrest suspects and help keep public order.',
                  'The courts decide whether a defendant is guilty and what sentence to give.',
                  'Prisons, fines and community orders are used to carry out sentences.',
                ]),
                key('A bill becomes an Act of Parliament only after it passes through both Houses of Parliament and receives Royal Assent.', 'Remember'),
                tip('The police do not decide guilt. In a serious criminal case, a jury listens to the evidence and decides whether the defendant is guilty.', 'Common mistake'),
              ],
            }),
            pg('ks3-cit-law-2', 'example', 'Making a law and deciding a sentence', {
              blocks: [
                eg('From idea to law', [
                  'An MP or a government minister proposes a new law, called a Bill.',
                  'MPs in the House of Commons debate it and vote on it.',
                  'The House of Lords reviews it and can suggest changes.',
                  'When both Houses agree, the Bill receives Royal Assent and becomes an Act of Parliament.',
                ], 'An Act of Parliament'),
                eg('What is sentencing for?', [
                  'A judge or magistrate considers the crime, the law and the circumstances.',
                  'The sentence might be a fine, a community order or a prison term.',
                  'Sentences aim to punish, to deter others, to protect the public and to help the offender change (rehabilitation).',
                ], 'A sentence balances punishment, protection and rehabilitation'),
                tip('If a question asks for the aims of sentencing, name more than one aim and explain it briefly.', 'Answering tip'),
              ],
            }),
            pg('ks3-cit-law-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about each stage of the law.',
              questions: [
                mcq('xq-ks3-cit-law-p1', 'What is a proposed new law called before Parliament approves it?', ['An Act', 'A sentence', 'A verdict', 'A bill'], 3, 'A bill is a draft law. It becomes an Act of Parliament only after passing through both Houses and receiving Royal Assent.'),
                tf('xq-ks3-cit-law-p2', 'In a serious criminal case, a jury decides whether the defendant is guilty.', true, 'In serious cases heard in the Crown Court, the jury listens to the evidence and decides the verdict. The judge then decides the sentence.'),
                fill('xq-ks3-cit-law-p3', 'After both Houses agree and the monarch gives Royal Assent, a bill becomes an [[1]] of Parliament.', [['act']], 'Royal Assent turns a bill into an Act of Parliament, which is the law.'),
              ],
            }),
            pg('ks3-cit-law-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks3-cit-law-q1', 'Which of these is a role of the police?', ['To decide the sentence for every crime', 'To make new laws in Parliament', 'To investigate crimes and arrest suspects', 'To write Acts of Parliament'], 2, 'The police investigate crime and arrest suspects. Courts decide guilt and sentence, and Parliament makes the law.'),
                match('xq-ks3-cit-law-q2', 'Match each role in the justice system to its job.', ['Magistrate', 'Jury', 'Judge'], ['Decides the sentence in a serious case', 'Hears less serious cases and decides guilt', 'Listens to evidence and decides guilt'], [1, 2, 0], 'Magistrates hear less serious cases in the magistrates\' court. A jury decides guilt in serious cases, and the judge decides the sentence.'),
                fill('xq-ks3-cit-law-q3', 'A punishment given by a court, such as a fine or a prison term, is called a [[1]].', [['sentence']], 'The sentence is the court\'s decision about what penalty the offender must face.'),
              ],
              blocks: [key('Parliament makes the law, the police enforce it, the courts decide guilt and sentence, and sentences aim to punish, deter, protect and rehabilitate.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Law and justice',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-cit-law-c1', 'Which two Houses debate a bill in the UK Parliament?', ['The House of Commons and the House of Lords', 'The House of Commons and the Supreme Court', 'The police and the courts', 'The House of Lords and the Cabinet'], 0, 'Parliament has two Houses: the elected House of Commons and the House of Lords. Both debate and vote on bills.'),
          tf('xq-ks3-cit-law-c2', 'Royal Assent is needed before a bill becomes an Act of Parliament.', true, 'After both Houses agree the wording, the monarch gives Royal Assent and the bill becomes an Act of Parliament.'),
          order('xq-ks3-cit-law-c3', 'Put these steps of making a law in the right order.', ['The bill receives Royal Assent', 'A bill is proposed in Parliament', 'Both Houses debate and vote on the bill'], [1, 2, 0], 'First a bill is proposed, then both Houses debate and vote on it, and last it receives Royal Assent.'),
          mcq('xq-ks3-cit-law-c4', 'What is one aim of sentencing?', ['To let the jury choose the sentence', 'To rehabilitate the offender so they are less likely to reoffend', 'To replace the need for courts', 'To create new Acts of Parliament'], 1, 'Rehabilitation aims to help the offender change and live lawfully, so they are less likely to commit crimes again.'),
        ],
      },
      booster: [
        tf('xq-ks3-cit-law-b1', 'The police decide whether a defendant is guilty in a serious case.', false, 'In a serious case, the jury decides guilt and the judge decides the sentence. The police investigate and arrest suspects.'),
        fill('xq-ks3-cit-law-b2', 'A judge may order a [[1]], which is money paid as a penalty.', [['fine']], 'A fine is a sum of money that an offender must pay as a punishment.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-citizenship',
    topic: {
      id: 'ks3-cit-action',
      title: 'Community and taking action',
      strand: 'Citizenship in action',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore how identities shape our communities and learn practical ways citizens can influence change together.',
      objectives: ['Explore identities, communities and how citizens can influence change.'],
      lessons: [
        {
          id: 'xl-ks3-cit-action',
          title: 'Citizens taking action',
          subtitle: 'Identities, communities and peaceful change',
          objective: 'Describe different ways citizens can influence change in their community and explain how identities shape participation.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Community', meaning: 'A group of people who share a place, an interest or an identity.' },
            { term: 'Petition', meaning: 'A formal written request for change that many people sign.' },
            { term: 'Campaign', meaning: 'A planned set of actions to bring about a particular change.' },
          ],
          flashcards: [
            fc('Name two peaceful ways citizens can influence change.', 'For example: voting, signing a petition, writing to an MP or councillor, volunteering or joining a peaceful campaign.'),
            fc('What is a petition?', 'A formal written request for change that many people sign.'),
          ],
          pages: [
            pg('ks3-cit-action-1', 'teach', 'Who we are and how we make change', {
              tutorLine: "Hello, I'm Civic. Let's think about the communities we belong to and how people work together to make change.",
              blocks: [
                p('Everyone has several **identities**. You might be a family member, a pupil, a neighbour, a member of a sports club or part of a faith or cultural group. These identities help shape the **communities** you belong to.'),
                p('Citizens can influence change in many peaceful ways. Change usually starts when people notice a problem, gather evidence and take action together.'),
                ul([
                  'Voting in elections and taking part in consultations.',
                  'Contacting an MP, councillor or other representative.',
                  'Signing or starting a petition. A petition with a large number of signatures can get an issue noticed and discussed.',
                  'Joining or starting a campaign, charity or community group.',
                  'Volunteering, or taking part in a peaceful protest.',
                ]),
                key('Citizens can influence change in many ways, not only by voting. These include petitions, contacting representatives, campaigning and volunteering.', 'Remember'),
                tip('A petition is often only the first step. It raises awareness, but real change usually needs more than one action, such as meeting decision-makers or working out a plan.', 'Common mistake'),
              ],
            }),
            pg('ks3-cit-action-2', 'example', 'A campaign to improve a local park', {
              blocks: [
                eg('How residents improved their park', [
                  'Problem: the park has broken benches and lots of litter, so fewer families use it.',
                  'Evidence: residents count the litter, photograph the benches and survey neighbours.',
                  'Aim: the group agrees one clear aim — safe benches and a weekly litter pick.',
                  'Action: they write to the local council, present a petition and offer to help run a clean-up day.',
                  'Result: the council repairs the benches and the group helps organise monthly litter picks.',
                ], 'A plan agreed with the council'),
                eg('How a school council makes change', [
                  'Pupils share ideas in tutor groups and the council lists them.',
                  'The council surveys pupils to find the most important issue, such as more playground games equipment.',
                  'It chooses one realistic goal and works out the cost.',
                  'Pupils present a plan to the headteacher, carry it out, then review what worked.',
                ], 'A small change chosen and planned by pupils'),
                tip('A strong campaign has a clear aim, evidence and a specific person or group who can make the change.', 'Quick tip'),
              ],
            }),
            pg('ks3-cit-action-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about peaceful ways to act.',
              questions: [
                mcq('xq-ks3-cit-action-p1', 'Which action is a peaceful way to ask Parliament to consider an issue?', ['Damaging public buildings', 'Starting or signing a petition', 'Threatening voters', 'Ignoring the problem completely'], 1, 'A petition is a formal, peaceful request. A petition with a large number of signatures can be considered for debate in Parliament.'),
                tf('xq-ks3-cit-action-p2', 'Only adults can take action to improve their community.', false, 'Young people can take action too, for example through a school council, volunteering, fundraising or a supervised community project.'),
                fill('xq-ks3-cit-action-p3', 'A group of people who share a place, an interest or an identity forms a [[1]].', [['community']], 'A community is a group of people connected by where they live, what they share or who they are.'),
              ],
            }),
            pg('ks3-cit-action-4', 'quiz', 'Check and recap', {
              questions: [
                multi('xq-ks3-cit-action-q1', 'Which of these are peaceful ways citizens can influence change?', ['Signing a petition', 'Joining a charity that helps young people', 'Writing to an MP', 'Spoiling election posters'], [0, 1, 2], 'Signing petitions, joining charities and writing to an MP are all peaceful and lawful. Spoiling posters is criminal damage.'),
                match('xq-ks3-cit-action-q2', 'Match each action to its description.', ['Petition', 'Election', 'Volunteering'], ['Giving your time for free to help others', 'A formal request for change signed by many people', 'Voting to choose representatives'], [1, 0, 2], 'A petition is a signed request for change, an election is a vote to choose representatives, and volunteering means giving your time for free.'),
                fill('xq-ks3-cit-action-q3', 'One way to influence a decision by the local council is to write to your [[1]].', [['councillor', 'councilor']], 'A councillor is elected to the local council and can raise your issue with the council.'),
              ],
              blocks: [key('Our identities shape the communities we belong to. Citizens of all ages can make peaceful change through petitions, campaigns, volunteering and contacting representatives.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Community and taking action',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-cit-action-c1', 'What is a community?', ['A type of government tax', 'A court that decides serious crimes', 'A law made by Parliament', 'A group of people who share a place, interest or identity'], 3, 'A community is a group of people connected by a shared place, interest or identity.'),
          tf('xq-ks3-cit-action-c2', 'A petition with a large number of signatures can bring attention to an issue.', true, 'Many petitions are discussed only if they gather a large number of signatures, so a popular petition can put an issue on the agenda.'),
          mcq('xq-ks3-cit-action-c3', 'Which of these is the best first step when a group wants to improve something locally?', ['Break a window in protest', 'Do nothing and hope for change', 'Research the problem and gather evidence', 'Send abusive messages to officials'], 2, 'Gathering evidence shows what the problem is and why it matters, which makes the campaign stronger and peaceful.'),
          order('xq-ks3-cit-action-c4', 'Put these campaign steps in a sensible order.', ['Carry out the plan and review the result', 'Agree a clear aim and gather evidence', 'Speak to people with the power to act'], [1, 2, 0], 'First agree the aim and gather evidence, then speak to decision-makers, then carry out the plan and review it.'),
        ],
      },
      booster: [
        tf('xq-ks3-cit-action-b1', 'Writing to an MP is a way to raise an issue with an elected representative.', true, 'An MP can raise an issue in Parliament or ask a government minister about it on your behalf.'),
        fill('xq-ks3-cit-action-b2', 'A formal request for change signed by many people is called a [[1]].', [['petition']], 'A petition is a formal request for change that people sign to show their support.'),
      ],
    },
  },

  /* ------------------------------ KS3 Religious Education ------------------------------ */
  {
    courseId: 'eng-ks3-re',
    topic: {
      id: 'ks3-re-beliefs',
      title: 'Beliefs and teachings',
      strand: 'Beliefs and practices',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Examine core beliefs and teachings of the main religions and non-religious worldviews, and how believers put them into practice.',
      objectives: ['Examine beliefs and teachings of principal religions and worldviews.'],
      lessons: [
        {
          id: 'xl-ks3-re-beliefs',
          title: 'What do people believe?',
          subtitle: 'Core beliefs in religions and worldviews',
          objective: 'Describe a key belief from several principal religions and from a non-religious worldview, and explain why these beliefs matter.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Worldview', meaning: 'The big picture of how a person understands life, value and purpose.' },
            { term: 'Belief', meaning: 'Something a person accepts as true, often without being able to prove it.' },
            { term: 'Scripture', meaning: 'Holy writings that a religious community treats as important or sacred.' },
          ],
          flashcards: [
            fc('What is the holy book of Islam?', 'The Qur\'an.'),
            fc('What is a worldview?', 'The big picture of how a person understands life, value and purpose.'),
          ],
          pages: [
            pg('ks3-re-beliefs-1', 'teach', 'Beliefs that shape lives', {
              tutorLine: "Hello, I'm Sage. Let's look at some of the core beliefs that religions and non-religious worldviews offer.",
              blocks: [
                p('Everyone has a **worldview**: the big picture answers they give about life, value and purpose. In the UK, the main religions taught in schools are Christianity, Islam, Judaism, Hinduism, Sikhism and Buddhism. Many people also hold non-religious worldviews, such as **humanism**.'),
                ul([
                  'Christianity: belief in one God as Father, Son (Jesus Christ) and Holy Spirit. Many Christians follow the Bible and Jesus\'s teaching to love God and love others.',
                  'Islam: belief in one God (Allah), and that Muhammad is his prophet. The Qur\'an is the holy book, and the Five Pillars guide Muslim life.',
                  'Judaism: belief in one God, whose covenant (special agreement) with the Jewish people is recorded in the Torah. Many Jews follow the commandments (mitzvot).',
                  'Hinduism: belief in Brahman as the ultimate reality, with many deities; many Hindus believe in reincarnation, karma and dharma.',
                  'Sikhism: belief in one God and in the teachings of the Ten Gurus. The Guru Granth Sahib is the holy scripture, and service (sewa) is central.',
                  'Buddhism: follows the Buddha\'s teaching, including the Four Noble Truths and the Eightfold Path. Buddhism does not teach a creator God.',
                  'Humanism: a non-religious worldview that values reason, evidence, compassion and human rights, without belief in a god.',
                ]),
                key('Many beliefs cannot be proved or disproved by science. Believers may hold them because of scripture, tradition, reason or personal experience.', 'Remember'),
                tip('A religion is more than a set of ideas. Beliefs are usually tied to practices, such as worship, prayer, study or service.', 'Common mistake'),
              ],
            }),
            pg('ks3-re-beliefs-2', 'example', 'Belief in action and comparing views', {
              blocks: [
                eg('How belief can shape an action', [
                  'A Sikh believes in serving others as part of their faith.',
                  'One way to put this into practice is helping at a langar, a free community meal open to everyone.',
                  'The belief shapes daily life and brings people together.',
                ], 'Service (sewa) shaped by faith'),
                eg('Comparing two worldviews', [
                  'A Buddhist might explain suffering through the Four Noble Truths and try to follow the Eightfold Path.',
                  'A humanist might look for practical and evidence-based ways to reduce suffering and improve wellbeing.',
                  'Both take suffering seriously, but they explain it in different ways.',
                ], 'Different beliefs can lead to similar care for others'),
                tip('When comparing worldviews, give one similarity and one difference, with a reason for each.', 'Answering tip'),
              ],
            }),
            pg('ks3-re-beliefs-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. There is no need to rush.',
              questions: [
                mcq('xq-ks3-re-beliefs-p1', 'Who do Muslims believe received the Qur\'an from God?', ['Prophet Muhammad', 'Guru Nanak', 'Moses', 'Jesus'], 0, 'Muslims believe God revealed the Qur\'an to the Prophet Muhammad. Guru Nanak is linked to Sikhism, Moses to Judaism and Christianity, and Jesus to Christianity.'),
                tf('xq-ks3-re-beliefs-p2', 'A worldview is only a set of ideas about the weather.', false, 'A worldview is much bigger than that: it is the big picture of how a person understands life, value and purpose.'),
                fill('xq-ks3-re-beliefs-p3', 'The holy book of Judaism is called the [[1]].', [['torah']], 'The Torah is the central Jewish scripture, kept in the form of a scroll in the synagogue.'),
              ],
            }),
            pg('ks3-re-beliefs-4', 'quiz', 'Check and recap', {
              questions: [
                match('xq-ks3-re-beliefs-q1', 'Match each religion to a key belief.', ['Islam', 'Sikhism', 'Christianity'], ['Belief in one God as Father, Son and Holy Spirit', 'Belief in one God, with the Qur\'an as holy book', 'Belief in one God and the Ten Gurus, with the Guru Granth Sahib as scripture'], [1, 2, 0], 'Islam focuses on one God and the Qur\'an; Sikhism follows the Ten Gurus and the Guru Granth Sahib; Christianity teaches one God as Father, Son and Holy Spirit.'),
                mcq('xq-ks3-re-beliefs-q2', 'Which of these is a non-religious worldview?', ['Hinduism', 'Sikhism', 'Humanism', 'Judaism'], 2, 'Humanism is a non-religious worldview. Hindus, Sikhs and Jews belong to religious traditions.'),
                fill('xq-ks3-re-beliefs-q3', 'Buddhists follow the Eightfold [[1]] as a path to end suffering.', [['path']], 'The Eightfold Path is part of the Buddha\'s teaching in the Four Noble Truths, guiding right living and mental training.'),
              ],
              blocks: [key('Religions and worldviews offer different answers to big questions. These beliefs matter because they shape how people live, worship and treat others.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Beliefs and teachings',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-re-beliefs-c1', 'What does "worldview" mean?', ['A building where people pray', 'The big picture of how a person understands life, value and purpose', 'A scientific instrument used to study stars', 'A law made by Parliament'], 1, 'A worldview is a person\'s overall way of seeing life, value and purpose, whether religious or non-religious.'),
          tf('xq-ks3-re-beliefs-c2', 'Buddhism teaches the Four Noble Truths.', true, 'The Four Noble Truths are central to the Buddha\'s teaching. They describe suffering, its cause, its end and the path to its end.'),
          match('xq-ks3-re-beliefs-c3', 'Match each religion to its scripture.', ['Christianity', 'Hinduism', 'Sikhism'], ['Vedas and Upanishads', 'Guru Granth Sahib', 'Bible'], [2, 0, 1], 'The Bible is the Christian scripture, Hindus revere the Vedas and Upanishads, and Sikhs treat the Guru Granth Sahib as their scripture.'),
          mcq('xq-ks3-re-beliefs-c4', 'Which is a key humanist belief?', ['Only written scripture can decide what is right', 'Reincarnation decides every outcome', 'All events are fixed by fate', 'People can live good lives and make moral choices without belief in a god'], 3, 'Humanists believe people can be good and make moral choices using reason, empathy and experience, without belief in a god.'),
        ],
      },
      booster: [
        tf('xq-ks3-re-beliefs-b1', 'Sikhs show service to others (sewa) as part of their faith.', true, 'Sewa, selfless service, is a key Sikh value, shown for example by serving food at a langar.'),
        fill('xq-ks3-re-beliefs-b2', 'The Qur\'an is the holy book of [[1]].', [['islam']], 'The Qur\'an is the holy book of Islam.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-re',
    topic: {
      id: 'ks3-re-practices',
      title: 'Practices and ethics',
      strand: 'Ethics',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'See how beliefs shape worship, daily discipline and ethical choices, and how believers decide what is right.',
      objectives: ['Explore how beliefs shape practices, values and ethical decisions.'],
      lessons: [
        {
          id: 'xl-ks3-re-practices',
          title: 'Belief in action',
          subtitle: 'Worship, values and making ethical choices',
          objective: 'Describe how beliefs shape practices and values, and explain how religious and non-religious people make ethical decisions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Worship', meaning: 'Showing love and respect to God or a deity, often through prayer, song or ceremony.' },
            { term: 'Ethical', meaning: 'To do with what is right and wrong.' },
            { term: 'Pilgrimage', meaning: 'A journey to a holy place for religious reasons.' },
          ],
          flashcards: [
            fc('Give two practices Muslims follow.', 'For example: praying five times a day, fasting in Ramadan, giving zakat or going on pilgrimage (Hajj).'),
            fc('What is an ethical decision?', 'A choice about what is right or wrong.'),
          ],
          pages: [
            pg('ks3-re-practices-1', 'teach', 'How beliefs shape daily life', {
              tutorLine: "Hello, I'm Sage. Let's see how beliefs turn into actions, habits and choices about right and wrong.",
              blocks: [
                p('Believers often put their faith into practice through **worship**, festivals, prayer, study and rules for daily living. Practices remind believers of their beliefs and connect them with their community.'),
                ul([
                  'Christians worship in churches and celebrate festivals such as Christmas and Easter.',
                  'Muslims pray five times a day, fast during the month of Ramadan, give zakat (charity) and go on pilgrimage (Hajj) to Makkah.',
                  'Many Jews keep Shabbat, the weekly day of rest, and celebrate festivals such as Pesach (Passover).',
                  'Hindus celebrate festivals such as Diwali and worship at home and in the mandir (temple).',
                  'Sikhs show service (sewa) to others, for example by serving free meals in the langar.',
                  'Humanists do not worship, but many value ceremonies that mark important moments and a life guided by reason and compassion.',
                ]),
                key('Ethical decisions are choices about what is right and wrong. Religions often guide these choices through scripture, tradition and religious leaders, but believers may still disagree about difficult issues.', 'Remember'),
                tip('Not every believer follows every practice in the same way. There is often a range of views within one religion.', 'Common mistake'),
              ],
            }),
            pg('ks3-re-practices-2', 'example', 'Why practices matter', {
              blocks: [
                eg('Why Muslims fast in Ramadan', [
                  'Muslims believe God revealed the Qur\'an to the Prophet Muhammad during Ramadan.',
                  'During daylight hours, healthy adult Muslims do not eat or drink.',
                  'The fast helps build self-control and reminds them of those who are hungry.',
                  'It is a practice of obedience and gratitude that brings the community together.',
                ], 'A practice that strengthens faith and compassion'),
                eg('Different reasons for the same good action', [
                  'Many religious believers help others because their faith teaches love and charity.',
                  'Many humanists help others because empathy and shared humanity give good reasons to do so.',
                  'Both may volunteer at a food bank, though they explain their reasons differently.',
                ], 'Different beliefs, similar action'),
                tip('When explaining a practice, link it back to the belief behind it.', 'Answering tip'),
              ],
            }),
            pg('ks3-re-practices-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-ks3-re-practices-p1', 'What do many Muslims do during the month of Ramadan?', ['Fast during daylight hours', 'Give up all prayers', 'Move to another country', 'Stop helping the poor'], 0, 'During Ramadan, many Muslims fast from food and drink between dawn and sunset. It is one of the Five Pillars of Islam.'),
                tf('xq-ks3-re-practices-p2', 'Zakat is the duty of giving money to help those in need in Islam.', true, 'Zakat is one of the Five Pillars. It requires Muslims who can afford it to give a share of their wealth to help those in need.'),
                fill('xq-ks3-re-practices-p3', 'For many Jews, the weekly day of rest is called [[1]].', [['shabbat', 'sabbath']], 'Shabbat begins on Friday evening and lasts until Saturday evening. It is a day of rest, prayer and family time.'),
              ],
            }),
            pg('ks3-re-practices-4', 'quiz', 'Check and recap', {
              questions: [
                match('xq-ks3-re-practices-q1', 'Match each practice to the religion it comes from.', ['Langar (free community meal)', 'Zakat (giving to the poor)', 'Shabbat (weekly day of rest)'], ['Judaism', 'Sikhism', 'Islam'], [1, 2, 0], 'Langar comes from Sikhism, zakat is a pillar of Islam, and Shabbat is the Jewish day of rest.'),
                mcq('xq-ks3-re-practices-q2', 'What is an ethical decision?', ['A choice about which building to repair', 'A rule about the weather', 'A type of worship song', 'A choice about what is right or wrong'], 3, 'Ethics is about right and wrong, so an ethical decision is a choice about what is right to do.'),
                multi('xq-ks3-re-practices-q3', 'Which of these can guide a believer\'s ethical choices?', ['Scripture', 'Religious leaders', 'Conscience', 'The weather forecast'], [0, 1, 2], 'Believers may look to scripture, religious leaders and their own conscience. The weather forecast gives no moral guidance.'),
              ],
              blocks: [key('Beliefs shape practices such as worship, fasting and charity. Believers use scripture, tradition, leaders and conscience to make ethical choices.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Practices and ethics',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-re-practices-c1', 'What is the Muslim fast during Ramadan?', ['Giving up sleep for a month', 'Walking to Makkah', 'Not eating or drinking during daylight hours', 'Giving money to the poor'], 2, 'The fast of Ramadan is not eating or drinking between dawn and sunset.'),
          tf('xq-ks3-re-practices-c2', 'All believers of one religion follow every practice in exactly the same way.', false, 'Believers within one religion often interpret and follow practices differently, depending on their tradition, community and personal views.'),
          fill('xq-ks3-re-practices-c3', 'Giving money to help the poor is called zakat in [[1]].', [['islam']], 'Zakat is one of the Five Pillars of Islam.'),
          mcq('xq-ks3-re-practices-c4', 'How do humanists usually decide what is right?', ['By using reason, evidence and concern for human wellbeing', 'By following the Qur\'an', 'By following the Torah', 'By following the Vedas'], 0, 'Humanists generally make ethical decisions using reason, evidence and empathy, without relying on religious scripture.'),
        ],
      },
      booster: [
        tf('xq-ks3-re-practices-b1', 'Pilgrimage means a journey to a holy place for religious reasons.', true, 'A pilgrimage is a journey to a holy place. For example, many Muslims go to Makkah and many Hindus go to holy rivers.'),
        mcq('xq-ks3-re-practices-b2', 'Which festival do Christians celebrate as the birth of Jesus?', ['Diwali', 'Christmas', 'Ramadan', 'Vesak'], 1, 'Christmas is the Christian festival that celebrates the birth of Jesus.'),
      ],
    },
  },
  {
    courseId: 'eng-ks3-re',
    topic: {
      id: 'ks3-re-questions',
      title: 'Big questions and comparing worldviews',
      strand: 'Philosophy',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare how religions and worldviews answer big questions about meaning, purpose, suffering and life after death.',
      objectives: [
        'Compare responses to ultimate and ethical questions.',
        'Discuss questions of truth, meaning and purpose.',
      ],
      lessons: [
        {
          id: 'xl-ks3-re-questions',
          title: 'Big questions of life',
          subtitle: 'Meaning, purpose, suffering and life after death',
          objective: 'Compare different responses to ultimate questions, such as the meaning of life and why suffering exists, and explain how people discuss truth and purpose.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Ultimate question', meaning: 'A question about existence, meaning, purpose or value that cannot be settled by simple observation.' },
            { term: 'Philosophy', meaning: 'The study of big questions about knowledge, truth, existence and what is right.' },
            { term: 'Suffering', meaning: 'Pain or hardship experienced by people or animals.' },
          ],
          flashcards: [
            fc('Give one ultimate question people ask.', 'For example: Why is there suffering? What is the purpose of life? What happens when we die?'),
            fc('How can people disagree about a big question respectfully?', 'Listen carefully, give reasons, and respect the person even when you disagree with the idea.'),
          ],
          pages: [
            pg('ks3-re-questions-1', 'teach', 'The big questions', {
              tutorLine: "Hello, I'm Sage. Let's look at the biggest questions people ask and how different worldviews answer them.",
              blocks: [
                p('Some questions are called **ultimate questions**. They ask about the meaning of life, whether God exists, why there is suffering and what happens when we die. Religions, philosophies and humanism give different answers, and some people believe some answers are beyond full human knowledge.'),
                p('Two ultimate questions often studied in schools are: **Why is there suffering?** and **What happens when we die?**'),
                ul([
                  'Why is there suffering? Many Christians believe God gave humans free will and can bring good out of suffering; Buddhists teach that suffering comes from craving and that the Eightfold Path helps to end it; Hindus link suffering with karma and rebirth; humanists say suffering has natural causes, so people should use reason and compassion to reduce it.',
                  'What happens when we die? Christians often believe in resurrection and eternal life with God; many Hindus believe in reincarnation and moksha (liberation); Buddhists teach rebirth and the goal of nirvana; humanists generally believe that death is the end of life.',
                ]),
                key('People who disagree about a big question can still listen to each other, ask questions and treat each other with respect.', 'Remember'),
                tip('A good comparison says how answers are similar and how they differ, and gives a reason for each view.', 'Common mistake'),
              ],
            }),
            pg('ks3-re-questions-2', 'example', 'Comparing answers with respect', {
              blocks: [
                eg('Two answers to suffering', [
                  'A Buddhist might say that suffering (dukkha) is part of life and comes from craving.',
                  'The Buddha taught the Four Noble Truths and the Eightfold Path as a way to reduce suffering.',
                  'A humanist might say that suffering has natural causes, such as disease or injustice, and people should use reason and care to reduce it.',
                  'Similarity: both want to reduce suffering. Difference: the Buddhist answer is linked to spiritual liberation, while the humanist answer is not.',
                ], 'Similar aim, different explanation'),
                eg('Disagreeing well', [
                  'Two pupils disagree about whether an ultimate question has an answer.',
                  'One explains their view and gives reasons for it.',
                  'The other listens, asks a thoughtful question and gives their own view.',
                  'They show that you can disagree with an idea while respecting the person who holds it.',
                ], 'Respectful disagreement'),
                tip('Use phrases such as "Some Buddhists believe… whereas many humanists believe…" to show that not everyone in a group thinks the same.', 'Quick tip'),
              ],
            }),
            pg('ks3-re-questions-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time.',
              questions: [
                mcq('xq-ks3-re-questions-p1', 'What is an ultimate question?', ['A question about a maths homework answer', 'A question about meaning, purpose or existence', 'A question about the date of a school trip', 'A question about a football score'], 1, 'Ultimate questions are big questions about life, meaning, purpose and existence, rather than everyday facts.'),
                tf('xq-ks3-re-questions-p2', 'All religions give exactly the same answer to the question of what happens after death.', false, 'Religions, and people within them, give different answers. For example, many Christians believe in resurrection, many Hindus in reincarnation, and many humanists believe death is the end.'),
                fill('xq-ks3-re-questions-p3', 'In Buddhism, the truths about suffering and how to end it are called the Four Noble [[1]].', [['truths']], 'The Four Noble Truths are the Buddha\'s teaching about the nature of suffering, its cause, its end and the path to its end.'),
              ],
            }),
            pg('ks3-re-questions-4', 'quiz', 'Check and recap', {
              questions: [
                multi('xq-ks3-re-questions-q1', 'Which are ultimate questions that philosophers and religious believers both ask?', ['Why is there suffering?', 'What is the purpose of life?', 'What happens when we die?', 'What is the capital of France?'], [0, 1, 2], 'Suffering, purpose and death are ultimate questions. The capital of France is a factual question with a single accepted answer.'),
                match('xq-ks3-re-questions-q2', 'Match the worldview to its belief about life after death.', ['Hinduism', 'Christianity', 'Humanism'], ['Many believe in heaven and resurrection', 'Many believe death is the end of life', 'Many believe in reincarnation'], [2, 0, 1], 'Many Hindus believe in reincarnation, many Christians believe in resurrection and eternal life, and humanists generally believe death is the end.'),
                mcq('xq-ks3-re-questions-q3', 'How can a learner discuss big questions respectfully?', ['Shout down people who disagree', 'Refuse to hear other views', 'Repeat a rumour about a classmate', 'Listen carefully and give reasons for their own view'], 3, 'Respectful discussion means listening to others, giving reasons for your own view and treating people fairly even when ideas differ.'),
              ],
              blocks: [key('Ultimate questions about suffering, purpose and death get different answers from different worldviews. Good comparisons explain similarities, differences and reasons, with respect.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Big questions and comparing worldviews',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks3-re-questions-c1', 'Which question is an ultimate question?', ['What is 7 × 8?', 'Where is the school library?', 'Why does anything exist?', 'How many days are in June?'], 2, 'Asking why anything exists is a question about existence and meaning, not a factual question with a simple answer.'),
          tf('xq-ks3-re-questions-c2', 'A good comparison of worldviews explains both similarities and differences.', true, 'A comparison should show what the views share as well as where they differ, with reasons.'),
          match('xq-ks3-re-questions-c3', 'Match the religion to its belief about the afterlife.', ['Buddhism', 'Christianity', 'Hinduism'], ['Reincarnation and moksha', 'Rebirth and nirvana', 'Resurrection and eternal life with God (for many Christians)'], [1, 2, 0], 'Buddhists teach rebirth with nirvana as the goal; many Christians believe in resurrection; many Hindus believe in reincarnation and moksha.'),
          fill('xq-ks3-re-questions-c4', 'The study of big questions about knowledge, truth and existence is called [[1]].', [['philosophy']], 'Philosophy is the study of big questions about knowledge, truth, existence, meaning and what is right.'),
        ],
      },
      booster: [
        tf('xq-ks3-re-questions-b1', 'Humanists believe that people can have purpose and meaning without believing in a god.', true, 'Humanists believe people can find purpose through relationships, interests and helping others, without belief in a god.'),
        mcq('xq-ks3-re-questions-b2', 'Which religion teaches rebirth and the goal of nirvana?', ['Buddhism', 'Judaism', 'Sikhism', 'Christianity'], 0, 'In Buddhism, the cycle of rebirth continues until a person reaches nirvana, the end of suffering.'),
      ],
    },
  },

  /* ------------------------------ GCSE Design & Technology ------------------------------ */
  {
    courseId: 'eng-ks4-dt',
    topic: {
      id: 'ks4-dt-core',
      title: 'Core technical principles',
      strand: 'Core principles',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn core design and technology ideas: materials and their properties, energy sources, systems and the environmental impact of products.',
      objectives: ['Explain materials, energy, systems and the environmental impact of design.'],
      lessons: [
        {
          id: 'xl-ks4-dt-core',
          title: 'Core principles of design and technology',
          subtitle: 'Materials, energy, systems and sustainability',
          objective: 'Explain how materials, energy and systems are used in products and how design choices affect the environment.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Finite resource', meaning: 'A resource that will run out because there is a limited amount of it, such as coal or oil.' },
            { term: 'Renewable energy', meaning: 'Energy from a source that is naturally replaced, such as wind, sunlight or flowing water.' },
            { term: 'Input', meaning: 'The energy, material or information that goes into a system to make it work.' },
          ],
          flashcards: [
            fc('Name three renewable energy sources.', 'Any three of: wind, solar, hydroelectric, tidal, wave, geothermal, biomass.'),
            fc('What are the three parts of a system?', 'Input, process and output.'),
          ],
          pages: [
            pg('ks4-dt-core-1', 'teach', 'Materials, energy and systems', {
              tutorLine: "Hello, I'm Sketch. Let's look at the big ideas every designer needs: choosing materials, using energy and understanding systems.",
              blocks: [
                p('Designers choose materials for their **properties**: how strong, hard, flexible, waterproof or conductive a material is, and how much it costs. Materials are usually grouped into families.'),
                table(['Material family', 'Examples', 'Typical uses'], [
                  ['Papers and boards', 'Corrugated card, cartridge paper', 'Packaging, sketchbooks, model making'],
                  ['Timbers', 'Pine, oak, plywood, MDF', 'Furniture, frames, shelving'],
                  ['Metals', 'Aluminium, steel, copper', 'Drinks cans, tools, electrical wiring'],
                  ['Polymers', 'PET, acrylic, HDPE', 'Drinks bottles, casings, pipes'],
                  ['Composites', 'GRP (glass reinforced plastic), carbon fibre', 'Boat hulls, bicycle frames'],
                  ['Textiles', 'Cotton, polyester, wool', 'Clothing, bags, furnishings'],
                ]),
                p('Energy comes from **finite** sources such as coal, oil and natural gas, which will run out, or **renewable** sources such as wind, solar and hydroelectric power, which are naturally replaced. A **system** has an input, a process and an output. For example, a torch: the input is a press of the switch and energy from the battery, the process is the completed circuit, and the output is light.'),
                key('Designers think about the whole life cycle of a product: extracting raw materials, manufacturing, using it, and disposing of or recycling it. Reducing material and waste lowers environmental impact.', 'Remember'),
                tip('Renewable does not mean free or harmless. Wind turbines and solar panels still have to be made, which uses energy and materials, and they can affect the landscape.', 'Common mistake'),
              ],
            }),
            pg('ks4-dt-core-2', 'example', 'Choosing materials and tracing a system', {
              blocks: [
                eg('Choosing a material for a drinks bottle', [
                  'It must hold liquid without leaking, so the material must be waterproof.',
                  'It should be light and strong so it is easy to carry and does not break easily.',
                  'PET plastic is light, shatter-resistant and recyclable, so it is often chosen for bottles.',
                  'The designer also checks how the bottle will be collected, recycled or disposed of.',
                ], 'PET plastic'),
                eg('A simple system: a torch', [
                  'Input: the user presses the switch and the battery supplies electrical energy.',
                  'Process: the circuit is completed, so current flows through the lamp.',
                  'Output: the lamp gives out light, along with some waste heat.',
                ], 'Input → process → output'),
                tip('When describing a system, name the input, the process and the output in that order, using the word "so" or "which" to link them.', 'Answering tip'),
              ],
            }),
            pg('ks4-dt-core-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own. Think about properties, energy and systems.',
              questions: [
                mcq('xq-ks4-dt-core-p1', 'Which material is a composite?', ['Oak', 'Copper', 'Carbon fibre', 'Polyester'], 2, 'Carbon fibre is made from strong fibres held in a polymer matrix, so it is a composite. Oak is timber, copper is a metal and polyester is a polymer.'),
                tf('xq-ks4-dt-core-p2', 'Solar power is a finite energy resource.', false, 'Solar power is renewable: sunlight is naturally replaced and will not run out. Coal, oil and gas are finite.'),
                fill('xq-ks4-dt-core-p3', 'In a system, the part that receives energy or information and starts the process is called the [[1]].', [['input']], 'A system starts with an input: the energy, material or information that goes in.'),
              ],
            }),
            pg('ks4-dt-core-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-dt-core-q1', 'Which property makes aluminium suitable for drinks cans?', ['It melts at room temperature', 'It is light, strong and corrosion-resistant', 'It is magnetic', 'It floats on water'], 1, 'Aluminium is light, strong and resistant to corrosion, and it can be recycled. It is not magnetic and it is denser than water.'),
                match('xq-ks4-dt-core-q2', 'Match each product to a sensible material.', ['Window glazing', 'School chair frame', 'Water bottle'], ['PET plastic', 'Strong steel or aluminium tube', 'Toughened glass'], [2, 1, 0], 'Toughened glass is safe for window glazing, strong metal tube makes a sturdy chair frame, and PET plastic is used for light, recyclable bottles.'),
                multi('xq-ks4-dt-core-q3', 'Which are ways designers can reduce a product\'s impact on the environment?', ['Designing for disassembly and recycling', 'Using recycled materials where suitable', 'Making products last longer', 'Using more single-use packaging'], [0, 1, 2], 'Designing for recycling, using recycled materials and making products last longer all reduce waste and resource use. Single-use packaging does the opposite.'),
              ],
              blocks: [key('Choose materials for their properties, think about the whole life cycle, and remember that systems have an input, a process and an output.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Core technical principles',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-dt-core-c1', 'Which energy source is renewable?', ['Coal', 'Oil', 'Natural gas', 'Wind'], 3, 'Wind is naturally replaced, so it is renewable. Coal, oil and natural gas are finite fossil fuels.'),
          tf('xq-ks4-dt-core-c2', 'A finite resource will eventually run out if it is used up.', true, 'Finite resources such as coal, oil and metal ores exist in limited amounts, so they will run out if they are not replaced.'),
          order('xq-ks4-dt-core-c3', 'Put the stages of a product life cycle in the right order.', ['Disposal or recycling', 'Extracting raw materials', 'Manufacturing the product', 'Using the product'], [1, 2, 3, 0], 'A product life cycle runs from extracting raw materials, to manufacturing, to use, and finally to disposal or recycling.'),
          fill('xq-ks4-dt-core-c4', 'A material made from two or more different materials to give improved properties is called a [[1]].', [['composite']], 'A composite combines materials, for example carbon fibres in a polymer matrix, to give properties neither material has alone.'),
        ],
      },
      booster: [
        mcq('xq-ks4-dt-core-b1', 'In a system, what comes after the input?', ['The process', 'The packaging', 'The disposal', 'The cost'], 0, 'A system takes an input, does something to it in the process, and gives an output.'),
        tf('xq-ks4-dt-core-b2', 'Recycling a product at the end of its life can reduce waste going to landfill.', true, 'Recycling turns used materials into new products, which keeps waste out of landfill and saves raw materials.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-dt',
    topic: {
      id: 'ks4-dt-specialist',
      title: 'Specialist technical principles',
      strand: 'Specialist principles',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Study working properties, stock forms, joining methods and processes for timbers, metals, polymers and textiles.',
      objectives: ['Develop detailed knowledge of selected materials and processes.'],
      lessons: [
        {
          id: 'xl-ks4-dt-specialist',
          title: 'Materials, stock forms and processes',
          subtitle: 'Working properties, joining and finishing',
          objective: 'Describe stock forms, working properties and joining or finishing processes for common materials.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Stock form', meaning: 'A standard shape or size in which a material is supplied, such as a sheet, rod or plank.' },
            { term: 'Tolerance', meaning: 'The acceptable limits of size for a finished part.' },
            { term: 'Jig', meaning: 'A device that holds a workpiece or guides a tool to make a process more accurate and repeatable.' },
          ],
          flashcards: [
            fc('Name two stock forms of metal.', 'For example: sheet, rod, bar, tube or wire.'),
            fc('How can two pieces of acrylic be joined?', 'With a solvent cement, which softens the surfaces so they fuse together.'),
          ],
          pages: [
            pg('ks4-dt-specialist-1', 'teach', 'Stock forms, properties and joining', {
              tutorLine: "Hello, I'm Sketch. Let's go deeper into materials: how they are supplied, how they behave and how they are joined and finished.",
              blocks: [
                p('Materials come in standard **stock forms**. Using standard sizes saves money and waste. Working properties describe how a material behaves when it is cut, shaped, joined or finished.'),
                table(['Material', 'Stock forms', 'Common joining methods'], [
                  ['Timber', 'Planks, strip, mouldings, sheet (plywood, MDF)', 'Screws, nails, wood joints, PVA glue'],
                  ['Metal', 'Sheet, rod, bar, tube, wire', 'Welding, rivets, bolts, soldering'],
                  ['Polymers', 'Sheet, rod, tube, granules for moulding', 'Solvent cement, heat welding, fasteners'],
                  ['Textiles', 'Rolls of cloth in set widths', 'Stitching seams, bonding, fasteners'],
                ]),
                ul([
                  'Hardwoods such as oak are generally strong and take a good finish; softwoods such as pine are easier to cut and cheaper.',
                  'Thermoplastics such as acrylic can be reheated and reshaped; thermosetting polymers such as epoxy cannot be softened again once set.',
                  'Finishing protects a material and improves its look: varnish on timber, paint or anodising on metal, polishing on acrylic, and printing or embroidery on textiles.',
                ]),
                key('Tolerances are the acceptable limits of size. Jigs and templates help make parts accurately and identically in repeated production.', 'Remember'),
                tip('Do not mix up the joining methods: screws and PVA glue are for timber, welding and rivets for metal, solvent cement for polymers, and stitching for textiles.', 'Common mistake'),
              ],
            }),
            pg('ks4-dt-specialist-2', 'example', 'Choosing a stock form and a joint', {
              blocks: [
                eg('Choosing stock for a bookshelf', [
                  'A shelf needs a flat, rigid board.',
                  'A plank or a sheet of plywood can be cut to size with little waste.',
                  'The cut edges are sanded, the shelf is fixed to brackets with screws, and it is finished with varnish to protect it.',
                ], 'Cut timber board or plywood, fixed with screws and varnished'),
                eg('Joining two pieces of acrylic', [
                  'Acrylic is a thermoplastic polymer supplied as sheet or rod.',
                  'A solvent cement softens the surfaces so the two edges fuse together.',
                  'The joint is held still until it sets, then left to harden before it is handled.',
                ], 'A solvent cement joint'),
                tip('When choosing a material or process, give a reason linked to the product\'s use, such as strength, cost, appearance or safety.', 'Answering tip'),
              ],
            }),
            pg('ks4-dt-specialist-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about stock forms and material behaviour.',
              questions: [
                mcq('xq-ks4-dt-specialist-p1', 'Which stock form is a solid, long piece of metal with a circular cross-section?', ['Sheet', 'Tube', 'Granule', 'Rod'], 3, 'A rod is solid with a circular cross-section. A tube is hollow, a sheet is flat and thin, and granules are small pellets.'),
                tf('xq-ks4-dt-specialist-p2', 'Thermosetting polymers can be softened and reshaped many times by reheating.', false, 'Thermosetting polymers set permanently and cannot be softened again by reheating. Thermoplastics, such as acrylic, can be reheated and reshaped.'),
                fill('xq-ks4-dt-specialist-p3', 'The acceptable limits of size for a manufactured part are called its [[1]].', [['tolerance', 'tolerances']], 'Tolerances set how much bigger or smaller than the target size a part may be and still work properly.'),
              ],
            }),
            pg('ks4-dt-specialist-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-dt-specialist-q1', 'Which joint is commonly used to fix two pieces of timber at a right angle with a metal fastener?', ['Rivet', 'Solvent cement', 'Countersunk screw', 'Solder'], 2, 'A countersunk screw sits flush with the surface and is a common way to join timber. Rivets and solder are used for metal and solvent cement for polymers.'),
                match('xq-ks4-dt-specialist-q2', 'Match the material to a suitable joining method.', ['Two pieces of steel', 'Two pieces of acrylic', 'Two pieces of cotton'], ['Stitching a seam', 'Solvent cement', 'Welding or riveting'], [2, 1, 0], 'Steel is joined by welding or rivets, acrylic by solvent cement, and cotton by stitching a seam.'),
                fill('xq-ks4-dt-specialist-q3', 'A device that holds a workpiece or guides a tool to make a job more accurate is called a [[1]].', [['jig']], 'A jig holds a workpiece or guides a tool, so repeated cuts or holes are accurate and match each other.'),
              ],
              blocks: [key('Know the stock forms, working properties and joining methods for timber, metal, polymers and textiles. Use tolerances and jigs for accurate work.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Specialist technical principles',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-dt-specialist-c1', 'Which of these is a thermoplastic?', ['Acrylic', 'Epoxy resin', 'Melamine formaldehyde', 'Urea formaldehyde'], 0, 'Acrylic is a thermoplastic: it softens when heated and can be reshaped. Epoxy and the urea and melamine resins are thermosetting.'),
          tf('xq-ks4-dt-specialist-c2', 'Plywood is a manufactured board made from thin layers of timber glued together.', true, 'Plywood is made from thin layers (plies) of timber glued with the grain of each layer at right angles for strength.'),
          match('xq-ks4-dt-specialist-c3', 'Match each stock form to its description.', ['Sheet', 'Tube', 'Granule'], ['Hollow length with a circular hole through it', 'Small pellets used for moulding', 'Flat, thin material'], [2, 0, 1], 'A sheet is flat and thin, a tube is hollow with a circular hole, and granules are small pellets used for moulding.'),
          fill('xq-ks4-dt-specialist-c4', 'Changing the surface of a material to protect it or improve its look is called [[1]].', [['finishing', 'finish']], 'Finishing includes varnishing timber, painting metal and polishing acrylic. It protects the material and improves its appearance.'),
        ],
      },
      booster: [
        mcq('xq-ks4-dt-specialist-b1', 'Which timber is a hardwood?', ['Pine', 'Oak', 'Cedar', 'Larch'], 1, 'Oak is a hardwood. Pine, cedar and larch are softwoods.'),
        tf('xq-ks4-dt-specialist-b2', 'A jig helps a worker make repeated cuts at the same size or angle.', true, 'Because a jig holds the workpiece or guides the tool, each cut or hole is made in the same place.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-dt',
    topic: {
      id: 'ks4-dt-designing',
      title: 'Designing and making principles',
      strand: 'Designing and making',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Follow the design process: research a problem, write a brief and specification, prototype, then evaluate against requirements.',
      objectives: ['Design and make prototypes and evaluate them against requirements.'],
      lessons: [
        {
          id: 'xl-ks4-dt-designing',
          title: 'From design brief to prototype',
          subtitle: 'Research, specifications, making and evaluation',
          objective: 'Explain the stages of designing and making, and evaluate a prototype against a design specification.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Design brief', meaning: 'A short statement of the problem to solve and who the product is for.' },
            { term: 'Specification', meaning: 'A list of measurable requirements that the finished product must meet.' },
            { term: 'Prototype', meaning: 'A first working model used to test an idea before making the final product.' },
          ],
          flashcards: [
            fc('What is the difference between a design brief and a specification?', 'The brief states the problem and the user; the specification lists measurable requirements the product must meet.'),
            fc('What should an evaluation compare?', 'The finished prototype and the requirements in the specification, using evidence such as test results or user feedback.'),
          ],
          pages: [
            pg('ks4-dt-designing-1', 'teach', 'How designers work', {
              tutorLine: "Hello, I'm Sketch. Let's walk through how a designer turns a problem into a tested prototype.",
              blocks: [
                p('Designers usually start with a **problem** or a **need**, such as "school bags are hurting pupils\' shoulders". They write a design brief and do research before drawing any final idea.'),
                ol([
                  'Brief: state the problem and who the product is for.',
                  'Research: study existing products, survey users, and check materials and processes.',
                  'Specification: turn the brief into measurable criteria, such as "fits a laptop up to 35 cm wide" or "costs under £15".',
                  'Design ideas and modelling: sketch, make card or CAD models, and test them.',
                  'Make the prototype and test it.',
                  'Evaluate: compare the result with every point in the specification and suggest improvements.',
                ]),
                key('A good evaluation compares the prototype with each requirement in the specification and gives evidence, such as test results or user feedback.', 'Remember'),
                tip('An evaluation is not just "it looks good". It should say what meets the brief, what does not, and what to change next time.', 'Common mistake'),
              ],
            }),
            pg('ks4-dt-designing-2', 'example', 'Writing a specification and evaluating', {
              blocks: [
                eg('Writing specification points for a lunchbox', [
                  'Brief: a lunchbox for a primary pupil that keeps food cool.',
                  'Testable requirement: "keeps food cool for at least 4 hours".',
                  'Another: "opens easily with one hand" — a pupil can test this.',
                  'Vague words such as "nice" or "good" are replaced with something measurable.',
                ], 'Measurable criteria'),
                eg('Evaluating a cardboard phone stand', [
                  'Test: the stand held a phone at two angles without tipping, so the stability point is met.',
                  'Specification point "costs less than £2" was met: the card cost 80p.',
                  'Specification point "lasts 6 months" was not tested, so it needs a longer trial.',
                  'Improvement: laminate the base to stop it bending.',
                ], 'Meets most points; needs a stronger base'),
                tip('Use the words of the specification in your evaluation, then add the evidence you collected.', 'Answering tip'),
              ],
            }),
            pg('ks4-dt-designing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think like a designer.',
              questions: [
                mcq('xq-ks4-dt-designing-p1', 'What is a design specification?', ['A sketch of the final product only', 'A list of measurable requirements the product must meet', 'The price of the finished product in the shops', 'A list of tools used in the school workshop'], 1, 'A specification lists measurable requirements, such as size, cost, weight or safety, so the finished product can be checked against them.'),
                tf('xq-ks4-dt-designing-p2', 'Testing a prototype against the specification is part of evaluation.', true, 'Evaluation compares the prototype with the specification using tests or user feedback, and suggests improvements.'),
                fill('xq-ks4-dt-designing-p3', 'A first working model of a product is called a [[1]].', [['prototype', 'prototypes']], 'A prototype is a first working model that is made and tested before the final product.'),
              ],
            }),
            pg('ks4-dt-designing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-dt-designing-q1', 'Which is the best specification point?', ['The product should look nice', 'The product should be good', 'The product should feel okay', 'The product must hold at least 2 kg without breaking'], 3, 'Holding at least 2 kg can be measured and tested. "Nice", "good" and "okay" are opinions that cannot be measured.'),
                order('xq-ks4-dt-designing-q2', 'Put the design stages in a sensible order.', ['Evaluate the prototype against the specification', 'Write a design brief and research the problem', 'Make and test a prototype', 'Write a specification with measurable requirements'], [1, 3, 2, 0], 'First write the brief and research, then write the specification, then make and test a prototype, then evaluate it.'),
                match('xq-ks4-dt-designing-q3', 'Match each stage to what happens there.', ['Research', 'Prototype', 'Evaluation'], ['Compare results with the specification', 'A first working model is made and tested', 'Existing products and user needs are studied'], [2, 1, 0], 'Research studies existing products and users, a prototype is made and tested, and evaluation compares the result with the specification.'),
              ],
              blocks: [key('Designers move from brief and research to a measurable specification, then to a tested prototype and an evidence-based evaluation.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Designing and making principles',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-dt-designing-c1', 'Why should a specification use measurable criteria?', ['So the designer does not need to test the product', 'So the product will automatically be cheap', 'So the final product can be tested and judged fairly against it', 'So only one material can be used'], 2, 'Measurable criteria, such as size, weight or cost, let the designer test the prototype and judge fairly whether it meets the brief.'),
          tf('xq-ks4-dt-designing-c2', 'A prototype is only useful if it is perfect first time.', false, 'A prototype is a first working model made to find problems and test ideas. What you learn from it, including its faults, helps you improve the design.'),
          fill('xq-ks4-dt-designing-c3', 'Comparing a finished prototype with the requirements and suggesting improvements is called [[1]].', [['evaluation', 'evaluating']], 'Evaluation compares the prototype with the specification, using evidence, and suggests improvements.'),
          mcq('xq-ks4-dt-designing-c4', 'A user survey about a new pencil case is an example of what?', ['Research to find user needs', 'Evaluation of a finished product', 'A manufacturing tolerance', 'Sending a law to Parliament'], 0, 'A user survey is research: it collects information about what users need before the product is designed.'),
        ],
      },
      booster: [
        tf('xq-ks4-dt-designing-b1', 'A design brief says what problem the product will solve and who it is for.', true, 'The design brief is a short statement of the problem and the intended user or client.'),
        mcq('xq-ks4-dt-designing-b2', 'Which of these is a measurable specification point?', ['Must be stylish', 'Must be the best', 'Must weigh less than 300 g', 'Must be very cool'], 2, 'Weighing less than 300 g can be measured with scales. The other points are opinions.'),
      ],
    },
  },
  /* ------------------------------ GCSE Art & Design ------------------------------ */
  {
    courseId: 'eng-ks4-art',
    topic: {
      id: 'ks4-art-portfolio',
      title: 'Portfolio: ideas and techniques',
      strand: 'Creating art',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Develop a portfolio by investigating artists, recording observations, experimenting with techniques and refining your ideas.',
      objectives: [
        'Develop ideas through investigations and skilled use of techniques.',
        'Record observations and reflect on work.',
      ],
      lessons: [
        {
          id: 'xl-ks4-art-portfolio',
          title: 'Building an art portfolio',
          subtitle: 'Investigating, recording, experimenting and refining',
          objective: 'Describe how artists develop ideas through research, observation, experimentation and reflection in a portfolio.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Portfolio', meaning: 'A collection of work that shows how your creative ideas have developed.' },
            { term: 'Composition', meaning: 'The way shapes, colours, lines and space are arranged in an artwork.' },
            { term: 'Annotation', meaning: 'Short written notes beside your artwork that explain what you did, why, and what you will try next.' },
          ],
          flashcards: [
            fc('What four things should an art portfolio show?', 'Research and ideas, recording observations, exploring techniques and materials, and refining work towards a personal final piece.'),
            fc('What is annotation?', 'Short written notes next to your work explaining what you did, why you did it and what you will try next.'),
          ],
          pages: [
            pg('ks4-art-portfolio-1', 'teach', 'Your creative journey on the page', {
              tutorLine: "Hello, I'm Pixel. Let's see how a strong portfolio shows the story of an idea, from first look to final piece.",
              blocks: [
                p('An art **portfolio** is a record of your creative journey. It shows how an idea grows from a first observation into a finished personal response. Examiners look for four things: developing ideas through artists and research, exploring techniques and materials, recording observations, and making a personal, meaningful final piece.'),
                table(['Stage', 'What it looks like', 'Key question'], [
                  ['Research', 'Studies of artists, photographers or cultures with your own opinion', 'What can I learn from this artist?'],
                  ['Observation', 'Drawings, photographs and colour studies made from real life', 'What do I actually see?'],
                  ['Experiment', 'Trying different media, marks, tools and viewpoints', 'What happens if I change the material or the viewpoint?'],
                  ['Refine', 'Improving selected experiments and planning a final piece', 'How can I make my idea stronger?'],
                ]),
                key('Annotation means writing short notes next to your work: what you did, why you did it and what you will try next.', 'Remember'),
                tip('A portfolio is not just finished pictures. Rough studies, changes of direction and even mistakes show your thinking and earn credit.', 'Common mistake'),
              ],
            }),
            pg('ks4-art-portfolio-2', 'example', 'Developing an idea and annotating it', {
              blocks: [
                eg('From sketch to final piece', [
                  'Observe: make ten quick pencil drawings of tree bark in the school grounds.',
                  'Research: study how an artist such as Van Gogh used visible, energetic brush marks.',
                  'Experiment: try ink, string printing and thick paint to find expressive marks.',
                  'Refine: choose the strongest marks, combine them with a limited colour palette, and plan a final painting.',
                ], 'A developed personal response'),
                eg('Writing useful annotation', [
                  'Weak: "I like this."',
                  'Better: "I like how the artist used short, curved strokes to show movement in water."',
                  'Best: "I will try short curved strokes in blue and white to show the movement of the river near my home."',
                ], 'Annotation links looking, learning and planning'),
                tip('Link each experiment to your idea: write what worked, what failed and what you will change next.', 'Quick tip'),
              ],
            }),
            pg('ks4-art-portfolio-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about how you would build a portfolio.',
              questions: [
                mcq('xq-ks4-art-portfolio-p1', 'What is a portfolio?', ['Only the final finished artwork', 'A collection of work that records your creative ideas and development', 'A list of prices for art materials', 'A type of paint brush'], 1, 'A portfolio is a body of work that shows how your ideas, skills and experiments developed over time.'),
                tf('xq-ks4-art-portfolio-p2', 'Experiments that do not work should be removed from a portfolio so that no one sees them.', false, 'Keeping experiments that did not work, with notes on what you learned, shows your thinking and helps you improve.'),
                fill('xq-ks4-art-portfolio-p3', 'Writing short notes beside your artwork to explain your ideas is called [[1]].', [['annotation', 'annotating']], 'Annotation is the short written reflection next to your artwork, explaining what you did, why and what comes next.'),
              ],
            }),
            pg('ks4-art-portfolio-4', 'quiz', 'Check and recap', {
              questions: [
                multi('xq-ks4-art-portfolio-q1', 'Which of these belong in an art portfolio?', ['Drawings from observation', 'Notes about an artist\'s technique', 'Experiments with different media', 'A shopping list for lunch'], [0, 1, 2], 'Drawings, artist notes and experiments all show your ideas and skills developing. A lunch shopping list has nothing to do with the project.'),
                order('xq-ks4-art-portfolio-q2', 'Put these portfolio stages in the order ideas usually develop.', ['Refine towards a final piece', 'Record observations from real life', 'Research artists and ideas', 'Experiment with materials'], [1, 2, 3, 0], 'Ideas usually start with observations, then research, then experiments, and finally refinement towards the final piece.'),
                match('xq-ks4-art-portfolio-q3', 'Match the stage to the question it answers.', ['Observation', 'Research', 'Reflection'], ['What did I learn from other artists?', 'What should I change or try next?', 'What do I actually see?'], [2, 0, 1], 'Observation asks what you actually see; research asks what you can learn from other artists; reflection asks what to change or try next.'),
              ],
              blocks: [key('A strong portfolio shows research, observations, experiments and refinement, supported by honest annotation and a personal final piece.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Portfolio: ideas and techniques',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-art-portfolio-c1', 'Which phrase best describes "recording observations"?', ['Copying a finished painting exactly', 'Writing a list of materials to buy', 'Choosing a frame for your picture', 'Drawing or photographing what you see from real life'], 3, 'Recording observations means capturing what you actually see, for example through drawings, photographs or colour studies from real life.'),
          tf('xq-ks4-art-portfolio-c2', 'Annotation should explain what you did and why.', true, 'Annotation is there to explain your choices, what you learned and what you will do next.'),
          fill('xq-ks4-art-portfolio-c3', 'The arrangement of shapes, colours, lines and space in an artwork is called its [[1]].', [['composition']], 'Composition is how the parts of an artwork are arranged within the space.'),
          mcq('xq-ks4-art-portfolio-c4', 'Why do artists experiment with different media in a portfolio?', ['To discover which techniques best express their ideas', 'To fill pages quickly without thinking', 'To avoid making any final piece', 'To show that they never make mistakes'], 0, 'Experimenting with different media helps an artist find the best way to express an idea and develop new skills.'),
        ],
      },
      booster: [
        tf('xq-ks4-art-portfolio-b1', 'A strong final piece usually grows out of earlier studies and experiments.', true, 'Studies, research and experiments feed into the final piece, showing how the idea developed.'),
        mcq('xq-ks4-art-portfolio-b2', 'What is the main purpose of research in a portfolio?', ['To find pictures to copy exactly', 'To count how many artists exist', 'To avoid using your own imagination', 'To learn from other artists and develop your own ideas'], 3, 'Research gives you techniques, ideas and viewpoints to learn from, which you then use to develop your own work.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-art',
    topic: {
      id: 'ks4-art-assignment',
      title: 'Externally set assignment',
      strand: 'Creating art',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Prepare for the externally set assignment: choose a theme, plan a personal response and make the most of your supervised time.',
      objectives: ['Develop a personal response to an externally set theme.'],
      lessons: [
        {
          id: 'xl-ks4-art-assignment',
          title: 'The externally set assignment',
          subtitle: 'Responding to a theme in a personal way',
          objective: 'Explain how to plan, prepare and create a personal response to an externally set art theme.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Externally set assignment', meaning: 'A task set by the exam board. You prepare in advance and make the final outcome in supervised time.' },
            { term: 'Theme', meaning: 'The starting idea or title given by the exam board that you respond to.' },
            { term: 'Personal response', meaning: 'An artwork that shows your own idea, experience or viewpoint on the theme.' },
          ],
          flashcards: [
            fc('What is an externally set assignment?', 'A task set by the exam board. You get the theme early to prepare, then make your final outcome in supervised time.'),
            fc('What makes an art response personal?', 'It shows your own idea, experience or viewpoint on the theme.'),
          ],
          pages: [
            pg('ks4-art-assignment-1', 'teach', 'How the assignment works', {
              tutorLine: "Hello, I'm Pixel. Let's plan how to turn an exam board theme into a personal, well-prepared artwork.",
              blocks: [
                p('An **externally set assignment** is a task set by the exam board. You receive the theme and papers in advance, have a period of preparation, and then make your final outcome in a set number of hours under supervised conditions. You choose how to respond: the **theme** is a starting point, not a set question.'),
                p('For example, a theme such as "Out of Place" could lead to a single red chair in an empty corridor, a portrait of someone new in a school, or a collage of foreign tickets and maps.'),
                ol([
                  'Choose and mind-map the theme: what does it mean to you?',
                  'Research two or three artists or cultures linked to your angle.',
                  'Record observations from real life that relate to the theme.',
                  'Experiment with media and refine your strongest ideas.',
                  'Plan the final piece: layout, materials, scale and the time you will need.',
                  'In the supervised time, make the final piece and reflect on it.',
                ]),
                key('A personal response uses the theme to express your own idea or experience. It shows the journey from research to final outcome.', 'Remember'),
                tip('Do not stop at the first obvious idea. A more personal angle, backed by strong studies in your sketchbook, usually scores higher.', 'Common mistake'),
              ],
            }),
            pg('ks4-art-assignment-2', 'example', 'Planning a response to the theme "Change"', {
              blocks: [
                eg('From theme to final plan', [
                  'Mind-map: seasons, growing up, city skylines, a butterfly, peeling paint.',
                  'Choose one angle: the changing skyline of your town, drawn from old photographs and new observations.',
                  'Research: look at how an artist uses layers and collage to show change over time.',
                  'Experiment: mix ink washes with torn photographs to compare old and new.',
                  'Plan the final piece: a layered mixed-media collage, about 40 × 50 cm, with a clear before-and-after structure.',
                ], 'A layered mixed-media skyline'),
                eg('Using preparation time well', [
                  'List the pages you will need: mind map, artist study, observations, experiments and final plan.',
                  'Set a time for each page and keep your strongest work.',
                  'Test the materials and tools you will use in the supervised time so there are no surprises.',
                ], 'A clear, organised plan'),
                tip('Make a short checklist of what you will do in the first, middle and last hour of the supervised time.', 'Quick tip'),
              ],
            }),
            pg('ks4-art-assignment-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about how you would prepare.',
              questions: [
                mcq('xq-ks4-art-assignment-p1', 'What is an externally set assignment in art?', ['A group project marked by your class', 'A piece of homework chosen by your parents', 'A task set by the exam board that you respond to personally', 'A test with only right and wrong answers'], 2, 'The exam board sets the theme and papers, and you prepare and make a personal response under supervised conditions.'),
                tf('xq-ks4-art-assignment-p2', 'In an externally set art assignment, there is only one correct way to respond to the theme.', false, 'The theme is a starting point. Artists respond in many different personal ways, and there is no single correct answer.'),
                fill('xq-ks4-art-assignment-p3', 'The starting idea given by the exam board for your assignment is called the [[1]].', [['theme', 'themes']], 'The theme is the title or idea set by the exam board that you explore and respond to.'),
              ],
            }),
            pg('ks4-art-assignment-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-art-assignment-q1', 'What makes a response "personal"?', ['It expresses your own idea, experience or viewpoint on the theme', 'It copies another student\'s work', 'It uses only one colour', 'It is finished in five minutes'], 0, 'A personal response grows from your own thinking and experience, supported by your research and experiments.'),
                order('xq-ks4-art-assignment-q2', 'Put these preparation steps in a sensible order.', ['Experiment with media and refine ideas', 'Mind-map the theme and choose an angle', 'Plan the final piece and how long it will take', 'Research artists linked to your angle'], [1, 3, 0, 2], 'Start by mind-mapping and choosing an angle, then research artists, then experiment and refine, then plan the final piece.'),
                match('xq-ks4-art-assignment-q3', 'Match the stage to what it gives you.', ['Mind map', 'Artist research', 'Final plan'], ['Ideas for how to develop the theme', 'A clear list of materials, scale and steps', 'New techniques and different viewpoints'], [0, 2, 1], 'A mind map gives ideas, artist research gives new techniques and viewpoints, and a final plan lists materials, scale and steps.'),
              ],
              blocks: [key('The externally set assignment rewards personal ideas built on preparation: mind-mapping, research, observation, experiments and a clear final plan.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Externally set assignment',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-art-assignment-c1', 'When do you make the final outcome of an externally set assignment?', ['Before you see the theme', 'In supervised time with limited hours', 'Only after the exam board marks your sketchbook', 'By copying a finished artwork from the internet'], 1, 'The final outcome is made in supervised time, using the preparation you did in advance.'),
          tf('xq-ks4-art-assignment-c2', 'Researching artists is useful only if you copy their work exactly.', false, 'Research is useful when you learn from artists\' techniques and ideas and use them to develop your own personal response.'),
          fill('xq-ks4-art-assignment-c3', 'In the externally set assignment, the finished artwork at the end of your project is called the final [[1]].', [['piece', 'outcome', 'artwork']], 'The final piece, or final outcome, is the artwork you make in supervised time in response to the theme.'),
          mcq('xq-ks4-art-assignment-c4', 'Which of these is the best reason to review your work before the supervised time?', ['To avoid doing any preparation', 'To decide what to improve and what to keep', 'To make sure you have no ideas left', 'To finish everything in the first ten minutes'], 1, 'Reviewing your preparation helps you choose your strongest ideas and set targets for the final piece.'),
        ],
      },
      booster: [
        tf('xq-ks4-art-assignment-b1', 'A personal response to a theme can come from your own experience.', true, 'Your own experience, viewpoint and interests can give a response a strong personal angle.'),
        mcq('xq-ks4-art-assignment-b2', 'What should you do first after reading the exam theme?', ['Begin the final piece immediately', 'Put the paper away', 'Ask a friend to do the work', 'Mind-map what the theme means to you'], 3, 'Mind-mapping the theme helps you explore ideas and choose a personal angle before anything else.'),
      ],
    },
  },

  /* ------------------------------ GCSE Music ------------------------------ */
  {
    courseId: 'eng-ks4-music',
    topic: {
      id: 'ks4-music-performing',
      title: 'Performing',
      strand: 'Performing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Perform solo and ensemble music accurately and expressively, with sensible planning and confident stage preparation.',
      objectives: ['Perform a solo and an ensemble piece with accuracy and expression.'],
      lessons: [
        {
          id: 'xl-ks4-music-performing',
          title: 'Performing solo and in an ensemble',
          subtitle: 'Accuracy, expression and working with others',
          objective: 'Describe how to prepare and give a solo and ensemble performance with accurate pitch, rhythm and expressive control.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Solo', meaning: 'A performance by one musician alone.' },
            { term: 'Ensemble', meaning: 'A group of musicians who perform together.' },
            { term: 'Dynamics', meaning: 'How loud or soft the music is.' },
          ],
          flashcards: [
            fc('What is the difference between a solo and an ensemble performance?', 'A solo is performed by one musician alone; an ensemble is performed by a group together.'),
            fc('What does "dynamics" mean in music?', 'How loud or soft the music is.'),
          ],
          pages: [
            pg('ks4-music-performing-1', 'teach', 'What makes a good performance', {
              tutorLine: "Hello, I'm Melody. Let's look at what makes a performance accurate, expressive and together with other players.",
              blocks: [
                p('A **solo** performance is played or sung alone; an **ensemble** performance is made by a group playing together. A good performance combines **technical accuracy** (right notes, rhythm, pulse and intonation) with **expression**: dynamics (loud and soft), tempo, phrasing, articulation and tone colour.'),
                ul([
                  'Before performing: warm up, check your instrument or voice, set the starting tempo and know your starting note.',
                  'In an ensemble: watch the conductor or leader, listen to the other parts, count your rests carefully and keep a steady pulse.',
                  'Expression: shape phrases, use dynamic contrast and bring out the mood of the music.',
                ]),
                key('Accuracy and expression both matter. A performance that is accurate but always the same volume and speed sounds flat, while one that is expressive but full of errors falls apart.', 'Remember'),
                tip('In an ensemble, louder is not always better. Balance and listening to the other parts are part of a good performance.', 'Common mistake'),
              ],
            }),
            pg('ks4-music-performing-2', 'example', 'Preparing a solo and fixing an ensemble problem', {
              blocks: [
                eg('Preparing a solo performance', [
                  'Choose a piece you can play accurately but that also gives room for expression.',
                  'Mark the score: breathing points, dynamics such as p and f, and any places where the tempo changes.',
                  'Practise the hardest bars slowly, then join the sections together.',
                  'Record yourself, ask a teacher or friend for feedback, and set two clear targets.',
                ], 'A confident, shaped performance'),
                eg('The ensemble keeps speeding up', [
                  'The group notices that a fast passage gets faster and faster.',
                  'The leader sets a steady pulse with clear counting.',
                  'Everyone practises counting aloud and listens to the pulse.',
                  'The group records a rehearsal and checks the tempo at the start and at the end.',
                ], 'A steady pulse'),
                tip('Set yourself one accuracy target and one expression target for every practice session.', 'Quick tip'),
              ],
            }),
            pg('ks4-music-performing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about accuracy, expression and ensemble playing.',
              questions: [
                mcq('xq-ks4-music-performing-p1', 'What does "ensemble" mean?', ['A solo performance without accompaniment', 'A type of drum used in orchestras', 'A group of musicians performing together', 'A crowd watching a performance'], 2, 'An ensemble is a group of musicians who perform together, such as a band, choir or orchestra.'),
                tf('xq-ks4-music-performing-p2', 'Dynamics in music are about how loud or soft the music is.', true, 'Dynamics describe the volume of the music, from very soft (pp) to very loud (ff).'),
                fill('xq-ks4-music-performing-p3', 'The highness or lowness of a note is called its [[1]].', [['pitch']], 'Pitch is how high or low a note sounds. Notes are named by letters A to G on the stave.'),
              ],
            }),
            pg('ks4-music-performing-4', 'quiz', 'Check and recap', {
              questions: [
                multi('xq-ks4-music-performing-q1', 'Which are part of an accurate ensemble performance?', ['Keeping a steady pulse with the group', 'Listening to the other parts', 'Counting rests carefully', 'Playing as fast as possible'], [0, 1, 2], 'Keeping a steady pulse, listening to others and counting rests all help an ensemble stay accurate and together. Playing as fast as possible does not.'),
                match('xq-ks4-music-performing-q2', 'Match the musical term to its meaning.', ['Dynamics', 'Tempo', 'Articulation'], ['How notes are started and joined, such as smooth or detached', 'How loud or soft the music is', 'How fast or slow the music is'], [1, 2, 0], 'Dynamics is loud or soft, tempo is fast or slow, and articulation describes how notes are started and joined.'),
                fill('xq-ks4-music-performing-q3', 'A performance by one musician alone is called a [[1]] performance.', [['solo']], 'A solo performance features one musician alone, without a group.'),
              ],
              blocks: [key('A good performance is accurate and expressive. In an ensemble, listen, balance and keep a steady pulse together.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Performing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-music-performing-c1', 'What is a balanced ensemble performance?', ['Every part can be heard at the right level', 'Only the loudest player is heard', 'Nobody follows the pulse', 'Everyone plays a different piece'], 0, 'Balance means the parts are heard at sensible levels for the music, so the melody and accompaniment are clear.'),
          tf('xq-ks4-music-performing-c2', 'Expression includes shaping phrases and using dynamic contrast.', true, 'Expression comes from shaping phrases, using contrast in dynamics and tempo, and giving the music character.'),
          match('xq-ks4-music-performing-c3', 'Match each marking to what it tells a performer.', ['p', 'f', 'tempo'], ['Loud', 'How fast the music goes', 'Soft'], [2, 0, 1], 'The dynamic marking p means soft and f means loud. Tempo means how fast or slow the music goes.'),
          fill('xq-ks4-music-performing-c4', 'A group of musicians performing together is called an [[1]].', [['ensemble']], 'An ensemble is a group of musicians performing together.'),
        ],
      },
      booster: [
        tf('xq-ks4-music-performing-b1', 'Listening to the other musicians helps an ensemble stay together.', true, 'Ensemble playing depends on listening: it helps you stay in time, in tune and balanced with the other parts.'),
        mcq('xq-ks4-music-performing-b2', 'What is the best way to prepare the hardest passage of a piece?', ['Skip it every time', 'Play it only once at full speed', 'Practise it slowly, then build up the speed', 'Hope it will go right on the day'], 2, 'Slow practice lets you get the notes, rhythm and fingering right, then you can gradually speed up.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-music',
    topic: {
      id: 'ks4-music-composing',
      title: 'Composing',
      strand: 'Composing',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compose and develop musical ideas using motifs, structure and musical elements to answer a given brief.',
      objectives: ['Compose and develop musical ideas in response to briefs.'],
      lessons: [
        {
          id: 'xl-ks4-music-composing',
          title: 'Composing and developing ideas',
          subtitle: 'Motifs, structure and answering a brief',
          objective: 'Explain how to create, develop and structure musical ideas in response to a brief, using the musical elements.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Motif', meaning: 'A short musical idea, such as a rhythm or a few notes, that can be repeated and developed.' },
            { term: 'Structure', meaning: 'The plan of sections in a piece of music, such as A–B–A.' },
            { term: 'Sequence', meaning: 'A musical pattern repeated at a higher or lower pitch.' },
          ],
          flashcards: [
            fc('What is a motif?', 'A short musical idea that can be repeated and developed.'),
            fc('Name two ways to develop a motif.', 'For example: repeat it, change its pitch or rhythm, use a sequence (higher or lower), or change the instruments or dynamics.'),
          ],
          pages: [
            pg('ks4-music-composing-1', 'teach', 'Starting with a small idea', {
              tutorLine: "Hello, I'm Melody. Let's see how a short musical idea can grow into a whole piece that answers a brief.",
              blocks: [
                p('Composing often starts with a **motif**: a short rhythm or a few notes that can be repeated, changed and combined. A **brief** sets the task, for example "compose a fanfare for a school sports day" or "write music to accompany a short film about the sea".'),
                p('Composers develop ideas using musical elements and techniques: repetition, changing the pitch or rhythm, augmentation (making notes longer), sequences (a pattern at a higher or lower pitch), inversion (turning the melody upside down), and changing instruments, dynamics or texture.'),
                key('A strong composition has a clear structure: ideas are introduced, developed and brought to a satisfying close.', 'Remember'),
                tip('You do not need hundreds of ideas. One good motif, developed in several ways, often makes a better piece than lots of unrelated tunes.', 'Common mistake'),
              ],
            }),
            pg('ks4-music-composing-2', 'example', 'Developing a motif and answering a brief', {
              blocks: [
                eg('Five ways to develop one motif', [
                  'Motif: three notes rising, with a short-short-long rhythm.',
                  'Repeat: play the same motif again.',
                  'Sequence: play the motif one step higher.',
                  'Change the rhythm: make the last note twice as long (augmentation).',
                  'Combine: play the original in one part and the sequence as an answer in another.',
                ], 'One motif creates a whole passage'),
                eg('Answering the brief: music for a film scene about the sea', [
                  'Brief: the sea is calm, then becomes a storm. Mood: peaceful, then dramatic.',
                  'Idea: a gentle, flowing motif in a slow tempo for the calm section.',
                  'Develop: faster tempo, louder dynamics, low brass and drums for the storm.',
                  'Structure: calm (A) — storm (B) — calm returns (A).',
                ], 'An A–B–A piece that fits the brief'),
                tip('Check your finished piece against every word of the brief: mood, length, instrument and purpose.', 'Answering tip'),
              ],
            }),
            pg('ks4-music-composing-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about motifs, development and structure.',
              questions: [
                mcq('xq-ks4-music-composing-p1', 'What is a motif?', ['A type of concert hall', 'A short musical idea', 'The words of a song', 'The speed of a piece'], 1, 'A motif is a short musical idea, such as a rhythm or a few notes, which can be repeated and developed.'),
                tf('xq-ks4-music-composing-p2', 'A sequence repeats a musical idea at a higher or lower pitch.', true, 'A sequence takes a pattern and repeats it one or more steps higher or lower.'),
                fill('xq-ks4-music-composing-p3', 'The plan of sections in a piece, such as A–B–A, is called its [[1]].', [['structure']], 'Structure is how the sections of a piece are ordered, for example A–B–A where the first idea returns.'),
              ],
            }),
            pg('ks4-music-composing-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-music-composing-q1', 'Which of these best develops a short motif?', ['Playing it once and stopping', 'Deleting it from the score', 'Changing the title of the piece', 'Using a sequence at a higher pitch'], 3, 'A sequence repeats the motif at a different pitch, so the idea is developed and stays recognisable.'),
                match('xq-ks4-music-composing-q2', 'Match each musical element to how it can be used in a composition.', ['Dynamics', 'Tempo', 'Texture'], ['How the parts are layered together', 'How loud or soft the music is', 'How fast or slow the music is'], [1, 2, 0], 'Dynamics is loud or soft, tempo is fast or slow, and texture is how the parts are layered together.'),
                order('xq-ks4-music-composing-q3', 'Put the composition process in a sensible order.', ['Develop the idea using repetition, sequence and dynamics', 'Choose or create a short motif', 'Evaluate and refine the finished piece against the brief', 'Plan the structure of the whole piece'], [1, 0, 3, 2], 'Start with a motif, develop it, plan the structure, and finally evaluate and refine the piece against the brief.'),
              ],
              blocks: [key('Compose from a short motif, develop it with repetition, sequence and the musical elements, and shape it into a clear structure that answers the brief.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Composing',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-music-composing-c1', 'What is a brief?', ['The task or set of requirements a composition must meet', 'A long pause in the music', 'A type of instrument', 'A printed programme for a concert'], 0, 'A brief is the task or set of requirements, such as mood, length, instruments or purpose, that a composition must answer.'),
          tf('xq-ks4-music-composing-c2', 'Repeating a musical idea exactly, many times without any change, is the only way to develop it.', false, 'Development can use repetition, sequences, changes of rhythm or pitch, inversion, new instruments, dynamics or texture. Exact repetition alone is limited.'),
          fill('xq-ks4-music-composing-c3', 'A short musical idea that is developed in a composition is called a [[1]].', [['motif']], 'A motif is a short musical idea that can be repeated and changed throughout a piece.'),
          mcq('xq-ks4-music-composing-c4', 'A calm piece suddenly becomes loud and fast for a storm scene. Which elements changed most?', ['The title only', 'The composer\'s name', 'The audience', 'Dynamics and tempo'], 3, 'The storm scene gets louder (dynamics) and faster (tempo) to sound dramatic.'),
        ],
      },
      booster: [
        tf('xq-ks4-music-composing-b1', 'A sequence is a pattern repeated at a higher or lower pitch.', true, 'A sequence repeats a musical pattern at a different pitch level, higher or lower.'),
        mcq('xq-ks4-music-composing-b2', 'Which structure means the opening idea returns at the end?', ['A–A–B', 'A–B–C', 'A–B–A', 'A–B–C–D'], 2, 'In A–B–A, the first section (A) returns after the contrasting section (B).'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-music',
    topic: {
      id: 'ks4-music-listening',
      title: 'Listening and appraising',
      strand: 'Listening',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Listen to set works and unfamiliar music, identify musical elements and explain how they shape mood and style.',
      objectives: ['Identify and analyse musical elements in set works and unfamiliar music.'],
      lessons: [
        {
          id: 'xl-ks4-music-listening',
          title: 'Listening and appraising music',
          subtitle: 'Hearing the elements and describing their effects',
          objective: 'Identify musical elements by ear and describe how they are used in set works and unfamiliar music.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Appraising', meaning: 'Listening carefully and judging or describing what you hear.' },
            { term: 'Melody', meaning: 'A sequence of notes heard as one musical line, often the tune.' },
            { term: 'Harmony', meaning: 'Notes sounding together, such as the chords that support a melody.' },
          ],
          flashcards: [
            fc('Name three musical elements you can describe when listening.', 'Any three of: pitch, duration, dynamics, tempo, timbre, texture, structure, melody, harmony.'),
            fc('What does "timbre" mean?', 'The tone colour of a sound, for example a light, airy flute or a warm, rich cello.'),
          ],
          pages: [
            pg('ks4-music-listening-1', 'teach', 'Listening in layers', {
              tutorLine: "Hello, I'm Melody. Let's listen carefully and learn how to describe music using the musical elements.",
              blocks: [
                p('When you listen and **appraise**, you describe what you hear using the musical elements: pitch, duration (rhythm, metre, tempo), dynamics, timbre (tone colour), texture, structure, melody and harmony. Listening in layers helps: first notice the overall mood and instruments, then focus on the pulse and rhythm, then the melody, bass and harmony, and finally how the sections differ.'),
                table(['Element', 'What to listen for'], [
                  ['Timbre', 'Tone colour: a flute sounds light and airy, a trumpet bright, a cello warm and rich'],
                  ['Texture', 'One melody alone (monophonic), melody with chords (homophonic), or interweaving lines (polyphonic)'],
                  ['Dynamics', 'Changes from soft (p) to loud (f), crescendos and diminuendos'],
                  ['Structure', 'Repeated sections, verses and choruses, A–B–A, theme and variations'],
                ]),
                key('A good listening answer names the element, gives evidence from what you heard and explains the effect, for example: "the tempo slows and the dynamics drop to pp, creating a sad, fading mood".', 'Remember'),
                tip('Do not just list instruments. Say what role each part plays, such as "the flute plays the melody while the piano plays steady chords".', 'Common mistake'),
              ],
            }),
            pg('ks4-music-listening-2', 'example', 'Describing a section and comparing pieces', {
              blocks: [
                eg('Describing a set work section', [
                  'Opening: a solo piano plays a quiet melody, so the texture is thin and the dynamics are soft.',
                  'Midway: strings enter with held chords under the melody, so the texture becomes fuller.',
                  'At the end: the music slows and the dynamics drop to pianissimo (very soft), giving a calm, sad ending.',
                  'Link to the elements: the composer changes texture, tempo and dynamics to shape the mood.',
                ], 'Element, evidence, effect'),
                eg('Comparing two unfamiliar pieces', [
                  'Piece A: fast tempo, loud dynamics, strong drum rhythm and trumpets playing the main tune — it suggests a festival dance.',
                  'Piece B: slow tempo, soft strings and a sad minor-key melody — it suggests a lament.',
                  'They differ in tempo, dynamics, timbre and mood.',
                ], 'Describe similarities and differences'),
                tip('Use comparative words: faster, softer, brighter, more polyphonic.', 'Quick tip'),
              ],
            }),
            pg('ks4-music-listening-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Think about the elements and how they create mood.',
              questions: [
                mcq('xq-ks4-music-listening-p1', 'Which musical element describes the tone colour of a sound?', ['Timbre', 'Tempo', 'Pulse', 'Duration'], 0, 'Timbre is the tone colour: it is what makes a flute sound different from a trumpet playing the same note.'),
                tf('xq-ks4-music-listening-p2', 'A texture of one melody alone is called monophonic.', true, 'Monophonic means one melody line with no accompaniment.'),
                fill('xq-ks4-music-listening-p3', 'The element that describes how loud or soft the music is is called [[1]].', [['dynamics']], 'Dynamics is the volume of the music, from very soft to very loud.'),
              ],
            }),
            pg('ks4-music-listening-4', 'quiz', 'Check and recap', {
              questions: [
                match('xq-ks4-music-listening-q1', 'Match each term to its meaning.', ['Homophonic', 'Polyphonic', 'Timbre'], ['Tone colour of a sound', 'A melody with accompanying chords', 'Two or more independent melodic lines'], [1, 2, 0], 'Homophonic means a melody with chords, polyphonic means two or more independent lines, and timbre is the tone colour.'),
                mcq('xq-ks4-music-listening-q2', 'A piece gets gradually louder. Which element is changing?', ['Timbre', 'Dynamics', 'Structure', 'Harmony'], 1, 'Dynamics is loudness, so getting gradually louder is a change in dynamics (a crescendo).'),
                multi('xq-ks4-music-listening-q3', 'Which are good things to include in a listening answer?', ['The musical element that changes', 'Evidence from what you heard', 'The effect of the change on the mood', 'Only the name of one instrument'], [0, 1, 2], 'A strong answer names the element, gives evidence and explains the effect. Naming only an instrument does not explain the music.'),
              ],
              blocks: [key('Listen in layers and describe music by element, evidence and effect. This works for set works and for music you have never heard before.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Listening and appraising',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-music-listening-c1', 'What does "tempo" mean?', ['How loud the music is', 'How fast or slow the music is', 'The tone colour of an instrument', 'The pattern of regular beats'], 1, 'Tempo is the speed of the music. Dynamics is loud or soft, and timbre is tone colour.'),
          tf('xq-ks4-music-listening-c2', 'A crescendo means the music gradually gets louder.', true, 'A crescendo is a gradual increase in loudness, the opposite of a diminuendo.'),
          match('xq-ks4-music-listening-c3', 'Match the instrument to a typical tone colour.', ['Flute', 'Trumpet', 'Cello'], ['Warm and rich', 'Bright and powerful', 'Light and airy'], [2, 1, 0], 'A flute often sounds light and airy, a trumpet bright and powerful, and a cello warm and rich.'),
          fill('xq-ks4-music-listening-c4', 'The study of music by listening carefully and describing what you hear is called [[1]].', [['appraising', 'appraisal']], 'Appraising is listening carefully and describing or judging what you hear using the musical elements.'),
        ],
      },
      booster: [
        tf('xq-ks4-music-listening-b1', 'A slowdown in tempo can make music feel calmer or sadder.', true, 'Tempo affects mood: slowing down often makes music feel calmer, more solemn or sadder.'),
        mcq('xq-ks4-music-listening-b2', 'Which texture has two or more independent melodies playing together?', ['Monophonic', 'Homophonic', 'Silent', 'Polyphonic'], 3, 'Polyphonic texture has two or more independent melodic lines sounding together.'),
      ],
    },
  },
];
