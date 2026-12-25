import { course, eg, fc, fill, key, mcq, multi, p, pg, REVIEW_DATE, table, tf, tip, ul, written } from './builders';
import type { Course } from './types';

const KS4_SRC = 'https://www.gov.uk/government/publications/gcse-subject-content-and-assessment-objectives';

export const engKs4Re: Course = course({
  id: 'eng-ks4-re',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 're',
  title: 'GCSE Religious Studies',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Beliefs, teachings and practices of Christianity and Islam, plus philosophical and ethical themes: arguments for God, the problem of evil, relationships, the value of life, peace and conflict, and crime and punishment. Mapped to the common core of GCSE Religious Studies (AQA 8062).',
  tutorId: 'sage',
  yearHint: 'Years 10–11',
  specs: ['aqa-gcse-re'],
  sources: [KS4_SRC],
  topics: [
    {
      id: 'ks4-re-religions',
      title: 'Study of religions',
      strand: 'Beliefs and practices',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Key beliefs and teachings of Christianity and Islam, and how they shape worship, the sacraments, the Five Pillars and festivals.',
      objectives: [
        'Describe and explain beliefs, teachings and practices in two religions.',
        'Explain how beliefs shape the way Christians and Muslims worship and live.',
        'Use key terms accurately when explaining beliefs and practices.',
      ],
      skills: ['Explaining beliefs with key terms', 'Linking beliefs to practices', 'Comparing two religions accurately'],
      specRefs: { 'aqa-gcse-re': 'Component 1: Study of religions — Christianity: beliefs and teachings, practices; Islam: beliefs and teachings, practices' },
      lessons: [
        {
          id: 'g4rs-religions',
          title: 'Beliefs and practices in Christianity and Islam',
          subtitle: 'One God, two faiths: teachings and how believers worship',
          objective: 'Describe key beliefs of Christianity and Islam and explain how they shape worship, festivals and daily life.',
          minutes: 12,
          tutorId: 'sage',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Trinity', meaning: 'The Christian belief that God is one God in three persons: the Father, the Son (Jesus) and the Holy Spirit.' },
            { term: 'Tawhid', meaning: 'The Islamic belief in the absolute oneness of Allah. Worshipping anything or anyone else is called shirk.' },
            { term: 'Resurrection', meaning: 'The Christian belief that Jesus rose from the dead on the third day after his crucifixion.' },
            { term: 'Prophethood (risalah)', meaning: 'The Islamic belief that Allah sent prophets to guide people, ending with Muhammad as the final prophet.' },
            { term: 'Sacrament', meaning: 'A Christian sacred rite believed to give God’s grace, such as baptism and the Eucharist.' },
            { term: 'Five Pillars', meaning: 'The five main duties of Sunni Muslims: Shahadah, Salah, Zakat, Sawm and Hajj.' },
          ],
          flashcards: [
            fc('What is the Trinity?', 'The Christian belief that God is one God in three persons: Father, Son and Holy Spirit.'),
            fc('What is Tawhid?', 'The Islamic belief in the absolute oneness of Allah, who has no partners or equals.'),
            fc('Name the Five Pillars of Islam.', 'Shahadah (declaration of faith), Salah (prayer), Zakat (charity), Sawm (fasting) and Hajj (pilgrimage).'),
            fc('What do Christians remember in the Eucharist?', 'The Last Supper, when Jesus shared bread and wine with his disciples, and his death on the cross.'),
          ],
          pages: [
            pg('g4rs-rel-p1', 'teach', 'What Christians believe', {
              tutorLine: 'Hello, I’m Sage. In Religious Studies you describe beliefs accurately and explain how they shape people’s lives. We’ll start with Christianity and Islam, the two religions most often studied together.',
              blocks: [
                p('Christians believe in one God who is **Father, Son and Holy Spirit**. This is the **Trinity**: one God in three persons, not three separate gods. Christians worship one God who is revealed in three ways.'),
                p('Christians believe **Jesus** is the **Son of God**, fully God and fully human. He lived in first-century Palestine, preached about the Kingdom of God, was crucified under the Roman governor Pontius Pilate, and rose from the dead on the third day. The **resurrection** is the central event of Christian faith because it shows that Jesus has power over death.'),
                p('Christians believe the death and resurrection of Jesus bring **salvation** — being saved from sin and its consequences. They believe this comes through **grace**, God’s undeserved love, and through faith in Jesus. The story of **Adam and Eve** in Genesis explains **original sin**: the idea that human beings turned away from God and need to be restored.'),
                p('The **Bible** has two parts: the **Old Testament** (shared with Judaism) and the **New Testament**, which tells the story of Jesus and the early Church. Some Christians read the Bible literally; most understand some passages as stories or poetry that teach religious truth. Christians believe God will judge every person, and that after death believers enter **heaven**, while those who reject God face **hell**.'),
                key('Christians believe in one God in three persons (the Trinity). Jesus is fully God and fully human, and his death and resurrection bring salvation.', 'Remember'),
              ],
            }),
            pg('g4rs-rel-p2', 'teach', 'What Muslims believe', {
              tutorLine: 'Now let’s look at Islam. Muslims believe in one God, Allah, who has no partners, no equals and no image. This belief is called Tawhid.',
              blocks: [
                p('**Islam** means “submission to the will of Allah”, and a **Muslim** is someone who submits to Allah. The most important belief is **Tawhid**: Allah is one, eternal and without partners or equals. Worshipping anyone or anything else is called **shirk**, which Muslims believe is the greatest sin.'),
                p('Muslims believe Allah sent **prophets** to guide humanity, including Ibrahim (Abraham), Musa (Moses) and Isa (Jesus). **Muhammad** (570–632 CE) is the final prophet, often called the “Seal of the Prophets”. Muslims believe the **Qur’an** was revealed to Muhammad by the angel **Jibril** (Gabriel) over about 23 years, and that it is the literal word of Allah.'),
                p('The **Hadith** and **Sunnah** record the words and actions of Muhammad. Together with the Qur’an they show Muslims how to put their faith into practice, for example how to pray and how to treat others. Muslims believe in **angels**, in the **Day of Judgement**, and in **akhirah** — the afterlife, where the righteous enter **Jannah** (paradise) and the wicked face **Jahannam** (hell).'),
                p('After Muhammad died, the community differed over who should lead. **Sunni** Muslims chose **Abu Bakr** as the first caliph. **Shi’a** Muslims believe **Ali**, Muhammad’s cousin and son-in-law, was the rightful leader. Both groups share the core beliefs described here.'),
                table(['Belief', 'Christianity', 'Islam'], [
                  ['God', 'One God in three persons: Father, Son and Holy Spirit (the Trinity)', 'Allah is one, without partners or equals (Tawhid)'],
                  ['Jesus', 'The Son of God, fully God and fully human, crucified and raised from the dead', 'A great prophet and the Messiah; the Qur’an teaches that he was not crucified, but raised to Allah'],
                  ['Scripture', 'The Bible: Old and New Testaments', 'The Qur’an (the word of Allah) and the Hadith'],
                  ['Life after death', 'Judgement, heaven and hell', 'The Day of Judgement, Jannah (paradise) and Jahannam (hell)'],
                ]),
                key('Muslims believe in Tawhid: Allah is one, with no partners or equals. Muhammad is the final prophet, and the Qur’an is the word of Allah.', 'Remember'),
              ],
            }),
            pg('g4rs-rel-p3', 'example', 'How belief shapes practice', {
              blocks: [
                p('Exam questions often ask you to explain how a belief affects what believers do. The link between the belief and the practice is the key to a strong answer.'),
                eg('Christianity: the Eucharist', ['Belief: Jesus shared bread and wine with his disciples at the Last Supper and died on the cross to bring salvation.', 'Practice: many churches celebrate the Eucharist (Holy Communion) with bread and wine.', 'Link: believers receive the bread and wine to remember Jesus’ sacrifice and to receive God’s grace.'], 'Belief in salvation through Jesus’ death → celebrating the Eucharist.'),
                eg('Islam: fasting in Ramadan', ['Belief: the Qur’an commands Muslims to fast, and Muslims believe the first verses of the Qur’an were revealed during Ramadan.', 'Practice: Muslims fast from dawn to sunset for the month of Ramadan (Sawm, one of the Five Pillars).', 'Link: fasting builds self-control, reminds Muslims of the poor and brings them closer to Allah.'], 'Obedience to Allah’s command → fasting in Ramadan.'),
                p('**Christian practices** include **liturgical worship** in a set order (such as a Eucharist service), **non-liturgical worship** where prayers and songs come freely, and **private worship** at home. Most Christians practise the **sacraments**: **baptism** (infant baptism or believer’s baptism) and the **Eucharist**. Some make **pilgrimage**, for example to **Lourdes** for healing or **Iona** for quiet reflection. The main festivals are **Christmas** and **Easter**. Many Christians show **agape** love through charity and helping others.'),
                p('**Muslim practices** rest on the **Five Pillars**: **Shahadah** (declaring that there is no god but Allah and Muhammad is his messenger), **Salah** (ritual prayer five times a day facing Makkah), **Zakat** (giving 2.5% of savings above a set amount to the poor each year), **Sawm** (fasting in daylight hours during Ramadan) and **Hajj** (pilgrimage to Makkah once in a lifetime for those who are able). Muslims worship in a **mosque** and many attend Friday prayers (**Jumu’ah**). The festivals are **Id-ul-Fitr** at the end of Ramadan and **Id-ul-Adha** at the end of Hajj. **Greater jihad** is the daily struggle to live as a good Muslim; **lesser jihad** is armed struggle in defence of the faith, which may only be undertaken under strict rules and never to force someone to convert.'),
                tip('To move from describing to explaining, join the belief to the practice with words such as “therefore”, “because” and “this shows that”.', 'Exam tip'),
              ],
            }),
            pg('g4rs-rel-p4', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on Christian and Muslim beliefs and practices. Read each option carefully.',
              questions: [
                mcq('g4rs-rel-p1q1', 'Which of these is a Christian belief about Jesus?', ['He is the Son of God, fully God and fully human', 'He is one of many equal gods', 'He is only a human teacher and not God', 'He is an angel who brought the Qur’an'], 0, 'Christians believe Jesus is the Son of God: fully God and fully human.'),
                multi('g4rs-rel-p2q1', 'Select ALL the pillars of Islam.', ['Shahadah (declaration of faith)', 'Salah (prayer five times a day)', 'Zakat (giving to the poor)', 'Easter worship'], [0, 1, 2], 'Shahadah, Salah and Zakat are Pillars of Islam. Easter is a Christian festival.'),
                fill('g4rs-rel-p3q1', 'At the Last Supper, Jesus shared [[1]] and wine with his disciples.', [['bread']], 'In the Eucharist, Christians remember the Last Supper, when Jesus shared bread and wine.'),
                mcq('g4rs-rel-p4q1', 'Why do many Christians celebrate the Eucharist?', ['To remember Jesus’ sacrifice and receive God’s grace', 'To mark the end of Ramadan', 'To celebrate the start of Hajj', 'To show that Jesus was only a prophet'], 0, 'The Eucharist remembers the Last Supper and Jesus’ death on the cross, through which Christians believe they receive God’s grace.'),
              ],
            }),
            pg('g4rs-rel-p5', 'quiz', 'Check and recap', {
              questions: [
                mcq('g4rs-rel-q1', 'Which statement best describes the Trinity?', ['One God in three persons: Father, Son and Holy Spirit', 'Three separate gods who share power', 'The belief that Jesus was only a prophet', 'The belief that Allah has no names'], 0, 'The Trinity is the Christian belief that God is one God revealed in three persons: Father, Son (Jesus) and Holy Spirit.'),
                tf('g4rs-rel-q2', 'Muslims believe that the Qur’an is the literal word of Allah, revealed to Muhammad.', true, 'Muslims believe the Qur’an is the word of Allah, revealed to Muhammad through the angel Jibril.'),
                fill('g4rs-rel-q3', 'The Islamic belief in the absolute oneness of Allah is called [[1]].', [['tawhid']], 'Tawhid is the belief in the oneness of Allah. Worshipping anything else is shirk.'),
                mcq('g4rs-rel-q4', 'Which of these is one of the Five Pillars of Islam?', ['Hajj', 'Easter', 'Baptism', 'Trinity'], 0, 'Hajj, the pilgrimage to Makkah, is one of the Five Pillars. Easter, baptism and the Trinity belong to Christianity.'),
              ],
              blocks: [key('Christians believe in the Trinity and in salvation through Jesus. Muslims believe in Tawhid and follow the Five Pillars. Beliefs shape worship, festivals and daily life.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Study of religions checkpoint',
        passMark: 0.7,
        minutes: 10,
        questions: [
          mcq('g4rs-rel-cp1', 'Which of these best explains what Christians mean by “salvation”?', ['Being saved from sin and its consequences through Jesus', 'A pilgrimage to Lourdes', 'The declaration that there is no god but Allah', 'Reading the Qur’an in Arabic'], 0, 'Christians believe salvation is being saved from sin through the life, death and resurrection of Jesus.'),
          tf('g4rs-rel-cp2', 'Salah is the Islamic practice of ritual prayer five times each day.', true, 'Salah is one of the Five Pillars and is performed five times a day facing Makkah.'),
          mcq('g4rs-rel-cp3', 'What is the main difference between Sunni and Shi’a Muslims?', ['They share the core beliefs but differ over who should have led the community after Muhammad', 'They worship different gods', 'Sunni Muslims do not believe in the Qur’an', 'Shi’a Muslims do not pray'], 0, 'Sunni and Shi’a Muslims share the core beliefs of Islam. They differ over leadership after Muhammad: Sunni Muslims chose Abu Bakr, while Shi’a Muslims believe Ali was the rightful successor.'),
          written('g4rs-rel-cp4', 'Explain how one belief of Christianity or Islam shapes the way believers worship or live.', 2, [
            { text: 'A correct belief, such as the Trinity, salvation, Tawhid or prophethood.', accepted: ['trinity', 'salvation', 'tawhid', 'allah', 'prophet', 'qur’an', 'qur\'an', 'resurrection', 'jesus', 'judgement', 'angel', 'five pillars'] },
            { text: 'A linked practice or way of living, such as the Eucharist, baptism, Salah, Zakat, Sawm, Hajj or charity.', accepted: ['eucharist', 'communion', 'baptism', 'salah', 'prayer', 'zakat', 'charity', 'give', 'sawm', 'fast', 'hajj', 'pilgrimage', 'worship', 'festival', 'help', 'forgive'] },
          ], 'Christians believe Jesus died to bring salvation. Therefore they celebrate the Eucharist with bread and wine to remember his sacrifice and receive God’s grace.', 'Name the belief, then say what believers do because of it.', { hint: 'Choose one belief and give one clear practice or action that follows from it.' }),
          mcq('g4rs-rel-cp5', 'Which of these is a festival celebrated by Muslims?', ['Id-ul-Fitr', 'Christmas', 'Easter', 'Lent'], 0, 'Id-ul-Fitr marks the end of Ramadan. Christmas, Easter and Lent are Christian observances.'),
        ],
      },
      booster: [
        mcq('g4rs-rel-b1', 'Which of these is the Christian belief that God is one God in three persons?', ['The Trinity', 'Tawhid', 'Akhirah', 'Shahadah'], 0, 'The Trinity is the belief that God is Father, Son and Holy Spirit.'),
        mcq('g4rs-rel-b2', 'What is the Shahadah?', ['The Muslim declaration of faith', 'The Christian sacrament of baptism', 'The first book of the Bible', 'A Muslim festival'], 0, 'The Shahadah is the declaration that there is no god but Allah and Muhammad is his messenger.'),
        tf('g4rs-rel-b3', 'Many Christians believe that the Eucharist gives them God’s grace.', true, 'Most Christians believe the sacraments, including the Eucharist, are a means of receiving God’s grace.'),
      ],
    },
    {
      id: 'ks4-re-themes',
      title: 'Philosophical and ethical themes',
      strand: 'Themes',
      yearHint: 'Year 11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Arguments for and against belief in God, the problem of evil, revelation, and Christian and Muslim responses to questions about relationships, the value of life, war, crime and punishment.',
      objectives: [
        'Discuss religion, relationships, life, peace and crime from different viewpoints.',
        'Explain arguments for and against belief in God.',
        'Use evidence and key terms to evaluate different beliefs.',
      ],
      skills: ['Evaluating arguments for and against', 'Comparing religious and non-religious views', 'Structuring balanced extended answers'],
      specRefs: { 'aqa-gcse-re': 'Component 2: Thematic studies — relationships and families; religion and life; religion, peace and conflict; religion, crime and punishment; philosophy: the existence of God and revelation' },
      lessons: [
        {
          id: 'g4rs-themes',
          title: 'Philosophy and ethics: belief, life, peace and justice',
          subtitle: 'Arguments about God, and what religions teach about how to live',
          objective: 'Explain arguments for and against belief in God and compare Christian and Muslim views on relationships, the value of life, war and punishment.',
          minutes: 13,
          tutorId: 'sage',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Natural evil', meaning: 'Suffering caused by natural events such as earthquakes, floods and disease, rather than by human actions.' },
            { term: 'Moral evil', meaning: 'Suffering caused by human choices, such as cruelty, theft and war.' },
            { term: 'Free will', meaning: 'The ability to choose between right and wrong. Many believers say God gave humans free will, and moral evil comes from misusing it.' },
            { term: 'Revelation', meaning: 'The ways God is believed to make himself known, through nature, reason, scripture, prophets and religious experience.' },
            { term: 'Just war', meaning: 'A war that meets moral conditions such as a just cause, legitimate authority, right intention and being a last resort, associated with Thomas Aquinas.' },
            { term: 'Retribution', meaning: 'Punishment that is meant to be a deserved consequence of a crime, often described as “an eye for an eye”.' },
          ],
          flashcards: [
            fc('Name two traditional arguments for the existence of God.', 'Any two of: the design argument, the first cause (cosmological) argument, miracles and religious experience.'),
            fc('What is the problem of evil?', 'If God is all-powerful and all-loving, why does evil and suffering exist?'),
            fc('Give one condition of a just war.', 'Any one of: just cause, legitimate authority, right intention, last resort, proportionality, reasonable chance of success, civilians not targeted.'),
            fc('Name one aim of punishment.', 'Retribution, deterrence, reformation or protection of society.'),
            fc('How do many Christians describe marriage?', 'A covenant — a lifelong promise made before God.'),
          ],
          pages: [
            pg('g4rs-thm-p1', 'teach', 'Does God exist? Arguments and the problem of evil', {
              tutorLine: 'Hello, I’m Sage. In this lesson we look at big questions. You do not need to decide what you believe, but you do need to explain the different viewpoints fairly.',
              blocks: [
                p('Philosophers and believers use several arguments to support belief in God:'),
                ul([
                  '**The design argument**: the universe appears ordered and suited to life, like a watch that points to a watchmaker. Supporters say this order points to a designer God.',
                  '**The first cause (cosmological) argument**: everything that begins to exist has a cause. The universe began to exist, so many argue it must have a cause — God.',
                  '**Miracles and religious experience**: events that seem to break the laws of nature, or deep experiences of God’s presence, lead some people to believe.',
                ]),
                p('Non-religious people and some philosophers reply that science can explain the universe without God: the **Big Bang** explains its beginning and **evolution by natural selection** explains how life became so well suited to its environment. They argue that apparent design can come from natural laws and chance.'),
                p('The **problem of evil and suffering** challenges belief in God. If God is all-powerful, all-knowing and all-loving, why is there evil? **Natural evil** is suffering caused by natural events such as earthquakes and disease. **Moral evil** is suffering caused by human choices, such as war and cruelty.'),
                p('Believers respond in different ways. Many say God gave humans **free will**, and moral evil comes from misusing it. Some say suffering can help people grow and become more compassionate, a response sometimes called soul-making. Catholics often point to the Fall and original sin. Many Christians and Muslims look forward to heaven or Jannah, where suffering will end. Others accept that the problem remains a mystery that no one can fully explain.'),
                key('Arguments for God include design, first cause, miracles and religious experience. The problem of evil asks how an all-powerful, all-loving God can allow suffering.', 'Remember'),
              ],
            }),
            pg('g4rs-thm-p2', 'teach', 'Revelation and ethical themes', {
              tutorLine: 'Now let’s look at revelation and at four themes: relationships and families, religion and life, peace and conflict, and crime and punishment.',
              blocks: [
                p('**Revelation** means the ways God is believed to make himself known. **General revelation** is available to everyone through nature, reason and conscience. **Special revelation** comes through scripture, prophets, Jesus and religious experience. Christians believe God is revealed above all in Jesus and the Bible. Muslims believe the Qur’an is the final revelation from Allah.'),
                p('**Relationships and families**: Christians see marriage as a **covenant**, a lifelong promise made before God. Muslims marry through a **nikah** contract, and many value the **ummah**, the worldwide community of Muslims. Most Christians and Muslims believe men and women have equal dignity, but they disagree about some roles in the home and in worship. Views on contraception and divorce vary: the Catholic Church teaches that artificial contraception and divorce are wrong, while the Church of England and most Muslim scholars allow divorce in specific circumstances with conditions.'),
                p('**Religion and life**: most scientists explain the universe as beginning with the **Big Bang** about 13.8 billion years ago, with life evolving by natural selection. Some Christians read the Creation story in Genesis as literal history; many more see it as a religious account of God as creator. Muslims believe Allah created the universe, and the Qur’an’s “six days” are often understood as long ages. Most Christians and Muslims believe human life is **sacred** and oppose abortion in most cases, though some accept it where the mother’s life is at risk. Many believe humans are **stewards** (or **khalifahs**) who must care for the world and treat animals with respect.'),
                p('**Peace and conflict**: many Christians and Muslims accept **just war** theory, linked to Thomas Aquinas, when war is a last resort with a just cause, right intention and legitimate authority, and civilians are protected. Some are **pacifists**, believing violence is always wrong, such as the Quakers. Mainstream Christian and Muslim leaders condemn terrorism.'),
                p('**Crime and punishment**: the aims of punishment are **retribution**, **deterrence**, **reformation** and **protection**. Christians and Muslims generally accept punishment that protects society and helps offenders change, and both teach **forgiveness**. Views on **capital punishment** differ. The UK abolished the death penalty for murder in law in the 1960s (1973 in Northern Ireland).'),
                tip('In “Evaluate” questions, give both sides, use key terms and religious teachings, then reach a clear judgement.', 'Exam tip'),
              ],
            }),
            pg('g4rs-thm-p3', 'example', 'Explaining and evaluating a viewpoint', {
              blocks: [
                eg('Explaining a religious view', ['Question: Explain why many Christians oppose abortion.', 'Belief: life is sacred, created by God, and the Ten Commandments teach “You shall not murder”.', 'Explanation: abortion ends an unborn life, so many Christians believe it goes against God’s command to protect the weak.', 'Result: this is why many Christians support adoption and practical help for parents instead.'], 'Belief → reason → result.'),
                eg('Evaluating a statement: “The problem of evil proves that God does not exist.”', ['Agree: an all-powerful, all-loving God would remove suffering, yet natural evil such as earthquakes harms innocent people.', 'Disagree: many Christians argue that free will explains moral evil, that suffering can help people grow, and that God shares in suffering through Jesus on the cross.', 'Judgement: the argument is a serious challenge, but it does not prove that God does not exist, because believers offer answers, even if many still find evil hard to accept.'], 'Both sides, then a judgement.'),
                p('Useful sentence starters: “Some Christians believe that…”, “Many Muslims teach that…”, “A non-religious view is that…”, “However, others argue that…”, “On balance, the strongest view is…”.'),
                tip('Develop every point: state it, explain it, give a religious teaching or example, then say why it matters.', 'Exam tip'),
              ],
            }),
            pg('g4rs-thm-p4', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on the philosophical and ethical themes. Look carefully at the key terms.',
              questions: [
                mcq('g4rs-thm-p1q1', 'Which of these is an argument FOR the existence of God?', ['The design argument: the universe appears ordered, like a watch made by a watchmaker', 'The problem of evil', 'The Big Bang theory', 'Evolution by natural selection'], 0, 'The design argument uses apparent order in the universe to argue for a designer God. The problem of evil is a challenge to belief in God.'),
                multi('g4rs-thm-p2q1', 'Select ALL the conditions of a just war.', ['Just cause', 'Legitimate authority', 'Right intention', 'Civilians must not be targeted'], [0, 1, 2, 3], 'A just war needs a just cause, legitimate authority, right intention and many other conditions, including protecting civilians and using force only as a last resort.'),
                mcq('g4rs-thm-p3q1', 'Which of these best describes “moral evil”?', ['Suffering caused by human choices, such as war or cruelty', 'Suffering caused by an earthquake', 'Suffering caused by a disease', 'A flood that destroys homes'], 0, 'Moral evil results from human actions. Earthquakes, diseases and floods are examples of natural evil.'),
                mcq('g4rs-thm-p4q1', 'What is the main aim of “reformation” as an aim of punishment?', ['To help the offender change and live lawfully in future', 'To make the offender suffer as revenge', 'To warn other people not to commit crimes', 'To remove the offender from society'], 0, 'Reformation aims to change the offender for the better. Deterrence warns others, retribution is deserved suffering, and protection removes the offender from society.'),
              ],
            }),
            pg('g4rs-thm-p5', 'quiz', 'Check and recap', {
              questions: [
                tf('g4rs-thm-q1', 'Many Christians believe that human life is sacred because it is created by God.', true, 'Most Christians believe life is a gift from God and therefore has special value.'),
                mcq('g4rs-thm-q2', 'Which of these is a response some believers give to the problem of evil?', ['God gave humans free will, so moral evil comes from human choices', 'God does not care about suffering', 'Evil is not real', 'Science has proved that God exists'], 0, 'Many believers argue that free will explains moral evil. Others point to soul-making, original sin or hope in heaven, but they do not say evil is not real or that God does not care.'),
                fill('g4rs-thm-q3', 'Believers who accept that war can be justified in certain conditions support [[1]] war theory.', [['just']], 'Just war theory sets out conditions such as a just cause, legitimate authority and right intention.'),
                mcq('g4rs-thm-q4', 'What is “general revelation”?', ['Knowledge of God available to everyone through nature, reason and conscience', 'A message from God given only to one prophet', 'The words of the Qur’an', 'A scientific theory about the Big Bang'], 0, 'General revelation is available to all people through nature, reason and conscience. Special revelation comes through scripture, prophets and religious experience.'),
              ],
              blocks: [key('Arguments for God include design, first cause, miracles and religious experience. The problem of evil is answered in different ways. Christians and Muslims apply their beliefs to relationships, life, war and punishment.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Philosophical and ethical themes checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('g4rs-thm-cp1', 'Which of these best explains the first cause argument for the existence of God?', ['Everything that begins to exist has a cause, so the universe must have a cause — God', 'The universe is so ordered that it must have been designed', 'Miracles show that God answers prayers', 'The problem of evil proves that God exists'], 0, 'The first cause (cosmological) argument reasons from the existence of the universe to a cause, which it identifies with God. The design argument is different.'),
          multi('g4rs-thm-cp2', 'Select ALL the aims of punishment.', ['Retribution', 'Deterrence', 'Reformation', 'Protection of society'], [0, 1, 2, 3], 'The four main aims of punishment are retribution, deterrence, reformation and protection of society.'),
          mcq('g4rs-thm-cp3', 'What do many Christians mean when they say marriage is a “covenant”?', ['A lifelong promise made before God', 'A legal contract that can be ended easily', 'A celebration that lasts one day', 'A ceremony that only takes place in a mosque'], 0, 'Many Christians describe marriage as a covenant: a solemn, lifelong promise made before God.'),
          written('g4rs-thm-cp4', '“The problem of evil shows that belief in God cannot be reasonable.” Evaluate this statement. Give arguments for and against, and reach a conclusion.', 4, [
            { text: 'An argument in agreement, e.g. an all-powerful, all-loving God would stop suffering, yet natural evil harms innocent people.', accepted: ['all-loving', 'all-powerful', 'innocent', 'natural evil', 'earthquake', 'suffering', 'would stop', 'would remove', 'problem of evil'] },
            { text: 'A counter-argument, e.g. free will explains moral evil; suffering can help people grow; Jesus shares in suffering; heaven gives hope.', accepted: ['free will', 'soul-making', 'grow', 'character', 'jesus', 'heaven', 'test', 'greater good', 'compassion', 'strengthen'] },
            { text: 'A religious teaching or example, e.g. Genesis and original sin; the cross; the Qur’an teaching that Allah is merciful and just.', accepted: ['genesis', 'original sin', 'the fall', 'cross', 'crucifixion', 'qur’an', 'qur\'an', 'allah', 'bible', 'jesus', 'merciful'] },
            { text: 'A clear judgement that weighs both sides and explains which is stronger.', accepted: ['on balance', 'judgement', 'conclusion', 'therefore', 'stronger', 'convincing', 'i think', 'in conclusion', 'ultimately'] },
          ], 'Some people agree that the problem of evil makes belief in God unreasonable, because an all-powerful, all-loving God would not allow innocent people to suffer in earthquakes and diseases. However, many Christians argue that God gave humans free will, which explains moral evil, and that suffering can help people grow in compassion. They also point to Jesus, who suffered on the cross, as evidence that God shares in human pain. On balance, the problem of evil is a serious challenge, but it does not prove that belief in God is unreasonable, because believers can explain evil through free will and the hope of heaven.', 'Write a balanced answer: agree, disagree using religious responses, use a teaching or example, then judge.', { minWords: 40, hint: 'Plan one paragraph to agree, one to disagree and one short conclusion.' }),
          tf('g4rs-thm-cp5', 'Many Muslims believe humans are khalifahs, which means they have a duty to care for the world as stewards.', true, 'Khalifah means steward or deputy. Many Muslims believe Allah appointed humans to look after the Earth.'),
        ],
      },
      booster: [
        mcq('g4rs-thm-b1', 'What is natural evil?', ['Suffering caused by natural events such as earthquakes and disease', 'Suffering caused by human cruelty', 'A punishment sent by God for sin', 'The belief that God does not exist'], 0, 'Natural evil is suffering caused by natural events, such as earthquakes, floods and disease, rather than by human actions.'),
        mcq('g4rs-thm-b2', 'Which of these is a pacifist view?', ['War and violence are always wrong', 'War is always right if you win', 'Only civilians may be attacked', 'Punishment should always be capital'], 0, 'Pacifists, such as the Quakers, believe that war and violence are always wrong.'),
        tf('g4rs-thm-b3', 'The UK abolished the death penalty for murder in law in the 1960s.', true, 'Capital punishment for murder was abolished in Great Britain by the Murder (Abolition of Death Penalty) Act 1965 (made permanent in 1969) and in Northern Ireland in 1973.'),
      ],
    },
  ],
});
