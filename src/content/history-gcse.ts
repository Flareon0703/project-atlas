import { course, eg, fc, fill, key, match, mcq, multi, order, p, pg, quote, REVIEW_DATE, table, tf, tip, ul, visual, warn, written } from './builders';
import type { Course } from './types';

const SPECS = ['aqa-gcse-history', 'edexcel-gcse-history', 'ocr-gcse-history'];
const SPEC_REFS = (aqa: string, edexcel: string, ocr: string) => ({ 'aqa-gcse-history': aqa, 'edexcel-gcse-history': edexcel, 'ocr-gcse-history': ocr });

export const engKs4History: Course = course({
  id: 'eng-ks4-history',
  nation: 'england',
  stageId: 'eng-ks4',
  subjectId: 'history',
  title: 'GCSE History',
  subtitle: 'Key Stage 4 · Years 10–11',
  description: 'Three studies: the Norman Conquest (1066–1087), medicine through time (c1250 to the present), Elizabethan England (c1568–1603) and the historical skills examiners test. Mapped to AQA, Pearson Edexcel and OCR.',
  tutorId: 'chronos',
  yearHint: 'Years 10–11',
  specs: SPECS,
  sources: ['https://www.gov.uk/government/publications/gcse-history-subject-content-and-assessment-objectives'],
  topics: [
    {
      id: 'gcse-norman-conquest',
      title: 'The Norman Conquest, 1066–1087',
      strand: 'British depth study — Norman England',
      yearHint: 'Year 10',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on the claimants to the English throne in 1066, the battles of Stamford Bridge and Hastings, and William’s methods of control.',
      objectives: [
        'Explain the reasons for the succession crisis of 1066 and the claims of the main contenders.',
        'Describe the key events of 1066, including Stamford Bridge and the Battle of Hastings.',
        'Explain how William consolidated his control of England after 1066.',
      ],
      skills: ['Analysing causes and consequences', 'Using evidence', 'Writing extended explanations'],
      specRefs: SPEC_REFS('Norman England c1066–c1100 (Paper 2)', 'Anglo-Saxon and Norman England, c1060–88 (Paper 2)', 'The Norman Conquest 1066–1087'),
      lessons: [
        {
          id: 'gcse-1066-claims',
          title: '1066: who should be king?',
          subtitle: 'A crown and four claimants',
          objective: 'Describe the claims of the main contenders for the English throne in 1066 and explain why the succession was disputed.',
          minutes: 9,
          tutorId: 'chronos',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Succession crisis', meaning: 'A situation in which it is unclear who should become the next ruler.' },
            { term: 'Witan', meaning: 'The council of leading nobles and churchmen who advised the Anglo-Saxon king and chose his successor.' },
            { term: 'Claimant', meaning: 'A person who claims the right to the throne.' },
          ],
          flashcards: [fc('Who were the four main claimants to the English throne in 1066?', 'Harold Godwinson, William Duke of Normandy, Harald Hardrada and Edgar the Aetheling.'), fc('Why was there a succession crisis in 1066?', 'Edward the Confessor died without a clear adult heir, and several men had claims to the throne.'), fc('What was the Witan?', 'The council of leading nobles and churchmen who chose the next Anglo-Saxon king.')],
          pages: [
            pg('h1-p1', 'teach', 'A king dies without an heir', {
              tutorLine: 'Welcome, I’m Chronos. In January 1066 England lost its king. What happened next changed the country forever. Let’s examine the evidence.',
              blocks: [
                p('On 5 January 1066, King **Edward the Confessor** died. He had no surviving son, so several powerful men believed they should be the next king. This created a **succession crisis**.'),
                table(['Claimant', 'Who they were', 'Main claim', 'Weakness'], [['Harold Godwinson', 'Earl of Wessex, the richest and most powerful English noble', 'Chosen by the Witan and crowned quickly; powerful and experienced; Edward supposedly named him on his deathbed', 'Had sworn an oath to support William (according to Norman sources)'], ['William, Duke of Normandy', 'Powerful Duke in northern France', 'Said Edward had promised him the throne; claimed Harold had sworn an oath to help him; supported by the Pope', 'A foreign ruler far from England, so support in England was limited'], ['Harald Hardrada', 'King of Norway and a famous Viking warrior', 'His family had a claim from an earlier king; promised support by Harold’s brother Tostig', 'A foreign invader; many English people did not want a Norwegian king'], ['Edgar the Aetheling', 'A young English prince, Edward’s great-nephew', 'Royal bloodline: he was the closest living relative of the old royal family', 'Only a teenager, with little power or support']]),
                key('Each claimant had a different kind of claim: power and election (Harold), a promise and the Pope (William), Viking heritage and force (Hardrada), royal blood (Edgar).', 'The four claims'),
              ],
            }),
            pg('h1-p2', 'example', 'Interpreting the evidence', {
              blocks: [
                eg('Why did Harold Godwinson become king?', ['Edward died on 5 January 1066.', 'The Witan met and chose Harold, one of the leading nobles.', 'Harold was crowned almost immediately, probably on 6 January.', 'He was powerful, English and had the support of leading nobles and the Church.'], 'Harold’s speed and support gave him the crown before anyone else could act.'),
                quote('“The best man in the land and the most valiant.” — a later writer describing how some people saw Harold.', 'A view of Harold’s reputation'),
                warn('Norman sources say Edward promised the throne to William and that Harold swore an oath to support him. Anglo-Saxon sources say little about this. Historians compare sources carefully.', 'Interpreting sources'),
                tip('“Claim” means why someone said the throne should be theirs. A strong claim does not always mean strong support.', 'Key word'),
              ],
            }),
            pg('h1-p3', 'practice', 'Your turn', {
              questions: [
                match('h1-p1q', 'Match each claimant to their main claim.', ['Harold Godwinson', 'William of Normandy', 'Harald Hardrada', 'Edgar the Aetheling'], ['Royal bloodline as Edward’s great-nephew', 'Chosen by the Witan in January 1066', 'Edward’s alleged promise and a blood connection', 'Viking heritage and Tostig’s support'], [1, 2, 3, 0], 'Harold — chosen by the Witan; William — Edward’s alleged promise; Hardrada — Viking heritage and Tostig’s support; Edgar — royal bloodline.'),
                multi('h1-p2q', 'Select ALL the factors that gave Harold Godwinson a strong claim to the throne in January 1066.', ['He was the richest and most powerful English earl', 'The Witan chose him and he was crowned quickly', 'He was promised the crown by the Pope', 'He was a direct son of Edward the Confessor'], [0, 1], 'Harold was powerful, English and chosen by the Witan, then crowned quickly. The Pope supported William, and Harold was Edward’s brother-in-law, not his son.'),
                mcq('h1-p3q', 'Which claimant was a Viking king from Norway?', ['Harald Hardrada', 'William of Normandy', 'Edgar the Aetheling', 'Tostig Godwinson'], 0, 'Harald Hardrada was King of Norway. Tostig was Harold’s brother, not the Norwegian king.'),
              ],
            }),
            pg('h1-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('h1-q1', 'Edward the Confessor left a clear adult son to inherit the throne.', false, 'Edward died without a surviving son, which caused the succession crisis.'),
                mcq('h1-q2', 'Who crowned Harold Godwinson king in January 1066?', ['The Witan', 'The Pope', 'William of Normandy', 'Harald Hardrada'], 0, 'The Witan, the council of leading nobles and churchmen, chose Harold and he was crowned.'),
              ],
              blocks: [key('Edward the Confessor died on 5 January 1066 without a clear adult heir. Four claimants each had a different reason to claim the throne.', 'Remember')],
            }),
          ],
        },
        {
          id: 'gcse-1066-hastings',
          title: 'The Battle of Hastings and William’s control',
          subtitle: 'From invasion to conquest',
          objective: 'Describe the key events of 1066 and explain how William consolidated his control of England after the Battle of Hastings.',
          minutes: 10,
          tutorId: 'chronos',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Shield wall', meaning: 'A defensive line formed by warriors standing close together with overlapping shields.' },
            { term: 'Feigned retreat', meaning: 'A pretended withdrawal from battle used to tempt the enemy to break formation and chase.' },
            { term: 'Harrying of the North', meaning: 'William’s devastating campaign in northern England in 1069–70 to crush resistance.' },
            { term: 'Feudal system', meaning: 'The system by which William granted land to lords in return for loyalty, taxes and military service.' },
            { term: 'Domesday Book', meaning: 'The great survey of England ordered by William, completed in 1086, recording who held land and how much it was worth.' },
          ],
          flashcards: [fc('When and where was the Battle of Hastings fought?', '14 October 1066, near Hastings (at Battle in Sussex).'), fc('Why did William’s feigned retreat work?', 'It tempted some of Harold’s soldiers to break the shield wall and chase downhill, where they could be cut off and defeated.'), fc('Name three ways William kept control after 1066.', 'Building castles (motte-and-bailey), the feudal system, the Harrying of the North (1069–70), and the Domesday Book (1086).')],
          pages: [
            pg('h2-p1', 'teach', '1066: two battles and a crown', {
              tutorLine: 'In 1066 England faced two invasions, a forced march and a battle that lasted all day. Let’s trace the evidence.',
              blocks: [
                visual({ widget: 'timeline', events: [{ when: '5 Jan 1066', text: 'Edward the Confessor dies; Harold Godwinson is crowned king.' }, { when: 'Sept 1066', text: 'Harald Hardrada invades the north; Harold defeats him at Stamford Bridge (25 Sept).' }, { when: '28 Sept 1066', text: 'William lands on the south coast at Pevensey.' }, { when: '14 Oct 1066', text: 'Battle of Hastings: Harold is killed and William’s army wins.' }, { when: '25 Dec 1066', text: 'William is crowned King of England at Westminster.' }] }, 'A timeline of the year 1066.'),
                p('In September 1066, **Harald Hardrada** and Harold’s brother Tostig invaded northern England. Harold marched his army north and won a decisive victory at the **Battle of Stamford Bridge** on 25 September.'),
                p('Three days later, **William of Normandy** landed on the south coast at Pevensey. Harold had to march his tired army all the way south. On **14 October 1066**, the two armies met near Hastings. After a long day’s fighting, Harold was killed and William won. William was crowned on Christmas Day 1066.'),
                key('1066 had three battles: Fulford Gate (Harold lost), Stamford Bridge (Harold beat Hardrada) and Hastings (William beat Harold).', 'Three battles'),
              ],
            }),
            pg('h2-p2', 'teach', 'Why did William win at Hastings?', {
              blocks: [
                ul(['**Harold’s army was exhausted** after defeating Hardrada at Stamford Bridge and marching south quickly.', '**William had cavalry and archers**, which gave him more variety than Harold’s foot soldiers and housecarls.', '**The feigned retreat**: William’s troops pretended to flee, tempting some of Harold’s men to break the shield wall and chase them. They were cut off and destroyed.', '**Harold was killed** (later chronicles say by an arrow in the eye, though this is debated). Without their leader, the English line broke.', '**Leadership and luck**: William led his troops in person and reportedly raised his helmet to show he was still alive when a rumour spread that he had died.']),
                p('After Hastings, William still had to win control of the whole country. It took several years and several methods:'),
                table(['Method of control', 'What William did', 'Why it helped'], [['Castles', 'Built motte-and-bailey castles across England, including at important towns.', 'Provided bases for Norman soldiers and reminded local people who was in charge.'], ['Feudal system', 'Granted land to Norman lords and knights in return for loyalty, taxes and military service.', 'Tied powerful men to William through land and obligation.'], ['Harrying of the North', 'Devastated northern England in 1069–70, burning crops and homes.', 'Crushed resistance brutally and discouraged rebellion.'], ['Domesday Book', 'Ordered a survey of land, people and wealth, completed in 1086.', 'Gave William information to raise taxes and confirm who held what land.']]),
                warn('The Harrying of the North was brutal and caused famine. Historians argue about how many people died. A balanced answer mentions both William’s effectiveness and the suffering it caused.', 'Think critically'),
              ],
            }),
            pg('h2-p3', 'practice', 'Your turn', {
              questions: [
                order('h2-p1q', 'Put these events from 1066 in the correct order.', ['Battle of Hastings', 'Edward the Confessor dies', 'William is crowned king', 'Battle of Stamford Bridge', 'William lands at Pevensey'], [1, 3, 4, 0, 2], 'Edward dies (January) → Stamford Bridge (September) → William lands (28 September) → Battle of Hastings (14 October) → William is crowned (25 December).'),
                mcq('h2-p2q', 'Why did William’s feigned retreat at Hastings help him?', ['It tempted some of Harold’s soldiers to break the shield wall and chase him', 'It gave William’s army a rest for the next day', 'It brought more ships from Normandy', 'It killed Harald Hardrada'], 0, 'Some of Harold’s men broke formation and chased downhill, where they were cut off and defeated.'),
                written('h2-p3q', 'Explain why William won the Battle of Hastings.', 4, [
                  { text: 'Harold’s army was tired after Stamford Bridge and the fast march south.', accepted: ['stamford', 'tired', 'exhausted', 'march', 'forced march'] },
                  { text: 'William used a feigned retreat to break the English shield wall.', accepted: ['feigned retreat', 'pretend', 'pretended', 'fake retreat', 'cavalry', 'archers'] },
                  { text: 'Harold was killed, leaving the English without their leader.', accepted: ['harold was killed', 'harold died', 'harold’s death', 'leader was killed', 'arrow'] },
                  { text: 'William had a stronger mix of cavalry, archers and infantry (or strong leadership, raising his helmet).', accepted: ['cavalry', 'archers', 'leadership', 'helmet', 'lucky', 'luck', 'norman army'] },
                ], 'William won at Hastings for several reasons. Harold’s army was exhausted after marching south from Stamford Bridge. William had cavalry and archers, and he used a feigned retreat to tempt some of Harold’s men to break the shield wall and chase downhill, where they were cut off. Harold was killed during the fighting, probably late in the day, which left the English army without a leader. William also led in person and kept his troops’ morale up. Together these factors let the Normans win.', 'Give several reasons and explain each one, not just list them.', { hint: 'Think about Harold’s tired army, William’s tactics and Harold’s death.' }),
              ],
            }),
            pg('h2-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('h2-q1', 'The Domesday Book was a survey of land and property ordered by William.', true, 'William ordered the Domesday Book survey, which was completed in 1086.'),
                fill('h2-q2', 'William was crowned king on Christmas Day in [[1]].', [['1066']], 'William was crowned at Westminster Abbey on 25 December 1066.'),
              ],
              blocks: [key('William won at Hastings thanks to Harold’s tired army, his own tactics and Harold’s death. He then kept control with castles, the feudal system, the Harrying of the North and the Domesday Book.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Norman Conquest checkpoint',
        passMark: 0.65,
        minutes: 15,
        questions: [
          mcq('hcp-1', 'When did Edward the Confessor die?', ['5 January 1066', '25 September 1066', '14 October 1066', '25 December 1066'], 0, 'Edward the Confessor died on 5 January 1066.'),
          multi('hcp-2', 'Select ALL the claimants to the English throne in 1066.', ['Harold Godwinson', 'William of Normandy', 'Harald Hardrada', 'Tostig Godwinson'], [0, 1, 2], 'The main claimants were Harold Godwinson, William of Normandy, Harald Hardrada and Edgar the Aetheling. Tostig supported Hardrada but did not claim the throne.'),
          match('hcp-3', 'Match each event to its date.', ['Battle of Stamford Bridge', 'Battle of Hastings', 'William lands at Pevensey', 'William is crowned'], ['25 December 1066', '25 September 1066', '14 October 1066', '28 September 1066'], [1, 2, 3, 0], 'Stamford Bridge — 25 September; Pevensey landing — 28 September; Hastings — 14 October; coronation — 25 December 1066.'),
          fill('hcp-4', 'The council that chose Harold Godwinson as king was called the [[1]].', [['witan']], 'The Witan was the council of leading nobles and churchmen.'),
          mcq('hcp-5', 'Which of these was NOT a method William used to keep control of England?', ['Giving English land back to Harold’s family', 'Building castles', 'Introducing the feudal system', 'Ordering the Domesday Book'], 0, 'William did not return land to Harold’s family. He granted land to his Norman followers and used castles, the feudal system and the Domesday Book to control England.'),
          tf('hcp-6', 'The Harrying of the North took place in 1069–70.', true, 'William devastated northern England in 1069–70 to crush resistance.'),
          order('hcp-7', 'Put these events in order, from earliest to latest.', ['William orders the Domesday Book survey', 'Battle of Hastings', 'Harrying of the North', 'William is crowned king'], [1, 3, 2, 0], 'Hastings (Oct 1066) → coronation (Dec 1066) → Harrying of the North (1069–70) → Domesday Book (1086).'),
          written('hcp-8', 'Explain two ways William kept control of England after 1066.', 4, [
            { text: 'Castles: William built motte-and-bailey castles to house soldiers and control towns.', accepted: ['castle', 'motte'] },
            { text: 'Explains how castles helped control: bases for troops, defence, reminder of Norman power.', accepted: ['control', 'soldiers', 'troops', 'power', 'defend', 'base', 'remind'] },
            { text: 'Feudal system or Harrying of the North or Domesday Book.', accepted: ['feudal', 'harrying', 'domesday', 'lords', 'land in return', 'survey'] },
            { text: 'Explains how that method helped: loyalty and military service; crushing resistance and fear; information for taxes and land.', accepted: ['loyal', 'service', 'tax', 'resistance', 'fear', 'crush', 'land', 'rebel', 'wealth'] },
          ], 'One way William kept control was by building castles. Motte-and-bailey castles gave Norman soldiers safe bases in towns and reminded local people of Norman power. A second way was the feudal system: William granted land to Norman lords and knights in return for loyalty, taxes and military service, which tied powerful men to him. He also used brutal force in the Harrying of the North (1069–70) to crush resistance, and the Domesday Book (1086) to record land and wealth for taxation.', 'Give two methods and explain how each one helped William.', { hint: 'Choose two from castles, the feudal system, the Harrying of the North and the Domesday Book.' }),
        ],
      },
      booster: [
        mcq('hb-1', 'Who was King of England at the start of 1066?', ['Edward the Confessor', 'Harold Godwinson', 'William of Normandy', 'Harald Hardrada'], 0, 'Edward the Confessor was king until his death on 5 January 1066.'),
        fill('hb-2', 'The Battle of Hastings was fought in [[1]].', [['1066']], 'The Battle of Hastings took place on 14 October 1066.'),
        tf('hb-3', 'Harold Godwinson won the Battle of Stamford Bridge.', true, 'Harold defeated Harald Hardrada and Tostig at Stamford Bridge on 25 September 1066.'),
        mcq('hb-4', 'What was the Domesday Book?', ['A survey of land and property ordered by William', 'A book of Norman prayers', 'A map of Normandy', 'A law passed by the Witan'], 0, 'The Domesday Book was William’s survey of England’s land and wealth, completed in 1086.'),
      ],
    },
    {
      id: 'gcse-history-other',
      title: 'Depth and thematic studies',
      strand: 'British depth study and thematic study',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on commonly studied options: a thematic study of medicine through time (c1250 to the present) and a British depth study of Elizabethan England (c1568–1603).',
      objectives: [
        'Study a British depth study and a period study in depth.',
        'Study a thematic study over a long period of time.',
      ],
      skills: ['Explaining change and continuity', 'Analysing causes and consequences', 'Supporting judgements with knowledge and evidence'],
      specRefs: SPEC_REFS('Period studies, thematic studies and British depth studies (Paper 1 and Paper 2)', 'Thematic study and historic environment; period study and British depth study', 'British history, European and world history and a thematic study'),
      lessons: [
        {
          id: 'g4h-thematic-medicine',
          title: 'Thematic study: medicine through time',
          subtitle: 'From the four humours to the NHS',
          objective: 'Describe the main ideas about the causes of disease and treatments in each period, and explain why medical knowledge changed slowly at first and faster after 1700.',
          minutes: 12,
          tutorId: 'chronos',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Four humours', meaning: 'The medieval idea that the body contained four fluids and that illness came when they were out of balance.' },
            { term: 'Miasma', meaning: 'The belief that disease came from bad air or poisonous smells.' },
            { term: 'Anatomy', meaning: 'The study of the structure of the body.' },
            { term: 'Vaccination', meaning: 'Giving a person a weak or harmless form of a disease so that the body learns to fight it.' },
            { term: 'Germ theory', meaning: 'The scientific theory that many diseases are caused by tiny living things called microbes.' },
          ],
          flashcards: [
            fc('What did most medieval doctors believe caused illness?', 'An imbalance of the four humours, miasma (bad air) or a punishment from God.'),
            fc('Who published a major book on anatomy in 1543?', 'Andreas Vesalius. He corrected many of Galen’s errors.'),
            fc('What did Edward Jenner prove in 1796?', 'That infection with cowpox protected a person against smallpox (vaccination).'),
            fc('Why did medicine change faster after 1700?', 'Scientific experiments, better microscopes, the germ theory and public pressure for reform.'),
          ],
          pages: [
            pg('g4h-med-p1', 'teach', 'c1250 to the present: medicine through time', {
              tutorLine: 'I’m Chronos. Medicine has changed more since 1700 than in the 500 years before. Let’s follow the theme of medicine through time.',
              blocks: [
                p('A **thematic study** follows one theme, such as medicine, across a long period. It asks what changed, what stayed the same, and why. For centuries most people explained illness with the **four humours** and **miasma** (bad air). Then science began to change medicine.'),
                table(['Period', 'Ideas about the cause of disease', 'Treatments and care', 'Key people and events'], [
                  ['Medieval (c1250–1500)', 'Four humours out of balance; miasma; God’s punishment', 'Bloodletting, purging, herbal remedies, prayer; Church hospitals', 'Hippocrates and Galen were still followed; the Church ran medical training'],
                  ['Renaissance (c1500–1700)', 'Dissection challenged Galen; old ideas stayed popular', 'Herbal remedies; some improvements in surgery; careful observation', 'Vesalius (anatomy, 1543); Paré (wounds); Harvey (blood circulation, 1628)'],
                  ['18th–19th century', 'Germ theory slowly replaced miasma', 'Vaccination, anaesthetics, antiseptics, public health reform', 'Jenner (1796); Simpson (1847); Snow (1854); Lister (1867); Koch (1882)'],
                  ['20th century–today', 'Microbes, genes, lifestyle and environment', 'Penicillin, the NHS (1948), transplants, scans and new vaccines', 'Fleming (1928); Florey and Chain (1940s); Bevan and the NHS (1948)'],
                ]),
                key('Medicine changed slowly before 1700 because people trusted ancient texts and the Church. After 1700, experiments, better microscopes and germ theory helped medicine change much faster.', 'Change and continuity'),
                warn('A thematic study asks about change over time. Do not only list facts: explain what changed, what stayed the same and why.', 'Exam skill'),
              ],
            }),
            pg('g4h-med-p2', 'example', 'Explaining change: worked examples', {
              tutorLine: 'Let’s see how to turn facts into explanations about change.',
              blocks: [
                eg('Why did Jenner’s vaccination matter?', ['Before Jenner, inoculation with smallpox protected some people, but it could make them ill or spread the disease.', 'In 1796 Jenner gave James Phipps cowpox and showed that the boy did not catch smallpox.', 'Vaccination was safer. In 1853 smallpox vaccination became compulsory for infants in England and Wales.'], 'Vaccination used a milder disease to protect against smallpox, so it was safer than inoculation.'),
                eg('How did John Snow link cholera to water?', ['In 1854 Snow mapped cholera deaths in Soho, London.', 'The deaths clustered around the Broad Street water pump.', 'He persuaded the authorities to remove the pump handle.'], 'The pattern of deaths supported his idea that cholera spread through dirty water, not bad air.'),
                eg('How do the discoveries of Pasteur, Lister and Koch connect?', ['Pasteur showed that microbes in the air cause infection and decay.', 'Lister used carbolic acid to kill microbes in wounds and on instruments (1867).', 'Koch identified the specific microbe that causes a disease, such as the tuberculosis bacterium (1882).'], 'Germ theory gave doctors a scientific reason to keep wounds clean and to search for the microbe behind each disease.'),
                tip('For a “change” question: say what changed, give a date and example, then explain why it mattered.', 'Exam tip'),
              ],
            }),
            pg('g4h-med-p3', 'practice', 'Your turn', {
              tutorLine: 'Use what you have learned to answer these questions.',
              questions: [
                order('g4h-med-p1q', 'Put these events in the correct order, from earliest to latest.', ['Jenner shows that cowpox protects against smallpox', 'Vesalius publishes his book on anatomy', 'Lister uses carbolic acid to clean wounds', 'The NHS is founded'], [1, 0, 2, 3], 'Vesalius (1543) → Jenner (1796) → Lister (1867) → the NHS (1948).'),
                match('g4h-med-p2q', 'Match each period to the main medical idea of that time.', ['Medieval period', 'Renaissance', '19th century', '20th century'], ['Germ theory and antiseptics', 'Four humours and miasma', 'Penicillin and the NHS', 'Dissection challenged Galen’s ideas'], [1, 3, 0, 2], 'Medieval — four humours and miasma; Renaissance — dissection challenged Galen; 19th century — germ theory and antiseptics; 20th century — penicillin and the NHS.'),
                mcq('g4h-med-p3q', 'Who showed that blood circulates around the body?', ['William Harvey', 'Andreas Vesalius', 'Joseph Lister', 'Edward Jenner'], 0, 'William Harvey published his work on the circulation of the blood in 1628.'),
                written('g4h-med-p4q', 'Explain why medicine changed slowly between c1250 and c1700.', 4, [
                  { text: 'The Church and universities trusted Galen’s ancient ideas.', accepted: ['church', 'galen', 'ancient', 'universities', 'trusted'] },
                  { text: 'Dissection was limited, and few people could read.', accepted: ['dissection', 'restricted', 'not allowed', 'few', 'could not read', 'illiterat'] },
                  { text: 'Most people believed disease was a punishment from God or caused by bad air, and used folk remedies.', accepted: ['religion', 'prayer', 'god', 'miasma', 'bad air', 'folk', 'superstit'] },
                  { text: 'Communication between doctors was slow, so new ideas spread slowly.', accepted: ['communication', 'slow', 'spread', 'printing', 'travel'] },
                ], 'Medicine changed slowly because the Church and universities trusted Galen’s ancient ideas, and dissection was limited. Most people could not read and believed that disease was a punishment from God or caused by bad air. New ideas spread slowly because communication between doctors was difficult. Some change did happen: Vesalius corrected Galen’s anatomy through dissection, and Harvey proved that blood circulates.', 'Give reasons for slow change and show that some change did happen.', { hint: 'Think about the Church, Galen, and who could read.' }),
              ],
            }),
            pg('g4h-med-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4h-med-q1', 'Edward Jenner developed a vaccination against smallpox.', true, 'In 1796 Jenner showed that cowpox protected people against smallpox.'),
                mcq('g4h-med-q2', 'What did John Snow argue caused cholera in 1854?', ['Dirty water', 'Bad air (miasma)', 'A punishment from God', 'Too much blood'], 0, 'Snow linked cholera deaths in Soho to the polluted Broad Street water pump.'),
                fill('g4h-med-q3', 'The National Health Service (NHS) was founded in [[1]].', [['1948']], 'The NHS began on 5 July 1948.'),
              ],
              blocks: [key('Medicine changed from humours and miasma to germ theory and scientific medicine. Key turning points include Vesalius (1543), Jenner (1796), Snow (1854), Lister (1867) and the NHS (1948).', 'Remember')],
            }),
          ],
        },
        {
          id: 'g4h-depth-elizabeth',
          title: 'British depth study: Elizabethan England',
          subtitle: 'Challenges and control, c1568–1603',
          objective: 'Describe the main challenges Elizabeth I faced, including religion, Mary Queen of Scots, the Spanish Armada and poverty, and explain how she dealt with them.',
          minutes: 11,
          tutorId: 'chronos',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Religious Settlement', meaning: 'Elizabeth’s 1559 laws that set up the Church of England as a middle way between Catholic and Protestant worship.' },
            { term: 'Recusant', meaning: 'A Catholic who refused to attend Church of England services.' },
            { term: 'Armada', meaning: 'The large fleet of ships sent by Spain to invade England in 1588.' },
            { term: 'Poor Law', meaning: 'A law passed by Parliament to help or control people who could not support themselves.' },
            { term: 'Circumnavigate', meaning: 'To sail all the way around the world.' },
          ],
          flashcards: [
            fc('What did Elizabeth I’s Religious Settlement of 1559 do?', 'It set up the Church of England as a Protestant church with some Catholic-style features.'),
            fc('Why was Mary Queen of Scots a threat to Elizabeth?', 'Mary was a Catholic with a claim to the English throne, so Catholics and plotters could rally around her.'),
            fc('When was the Spanish Armada defeated?', 'In 1588.'),
            fc('What did the Elizabethan Poor Laws do?', 'They gave help to the old or ill poor and set the able-bodied poor to work.'),
          ],
          pages: [
            pg('g4h-eliz-p1', 'teach', 'Elizabeth I: problems and solutions', {
              tutorLine: 'I’m Chronos. Elizabeth I became queen in 1558 with three big problems: religion, a rival queen and poverty. Let’s see how she dealt with each.',
              blocks: [
                p('Elizabeth I became queen in 1558. England was divided between **Catholics** and **Protestants**. Elizabeth also faced a rival claimant to her throne, a possible invasion from Spain and growing poverty. Her main aim was stability.'),
                table(['Challenge', 'What happened', 'How Elizabeth responded'], [
                  ['Religion', 'Catholics and Protestants disagreed about how the Church should be run.', 'The Religious Settlement of 1559 set up a Protestant Church of England with some Catholic-style features.'],
                  ['Mary Queen of Scots', 'Mary was a Catholic with a claim to the English throne. She fled to England in 1568.', 'Elizabeth kept Mary in captivity for many years. After the Babington Plot, Mary was executed in 1587.'],
                  ['The Spanish Armada (1588)', 'Philip II of Spain sent a large fleet to invade England.', 'English ships attacked with fireships and faster, more manoeuvrable vessels. Storms later wrecked the Spanish fleet.'],
                  ['Poverty', 'Poor harvests and rising prices made many people poor.', 'Poor Laws (1572, 1576 and 1597–1601) gave help to the old or ill poor and set the able-bodied poor to work.'],
                  ['Exploration', 'English sailors looked for new trade routes and territories.', 'Drake circumnavigated the world (1577–1580). Raleigh tried to set up a colony in Virginia (1584–1587).'],
                ]),
                key('Elizabeth’s main aim was stability: a religious settlement that most people could accept, and firm action against anyone who threatened her throne.', 'A middle way'),
              ],
            }),
            pg('g4h-eliz-p2', 'example', 'Explaining causes: worked examples', {
              tutorLine: 'Let’s see how to explain why something happened, using the Armada and the Poor Laws.',
              blocks: [
                eg('Why did the Spanish Armada fail?', ['The English navy used smaller, faster ships that attacked the Armada from a distance.', 'At Calais, the English sent fireships into the Spanish fleet and forced it to scatter.', 'The Spanish plan needed to meet the Duke of Parma’s army in the Netherlands, but the two forces could not join.', 'Storms around Scotland and Ireland wrecked many Spanish ships on the journey home.'], 'English tactics, Spanish supply problems and bad weather all helped defeat the Armada.'),
                eg('How did the Poor Laws treat different groups?', ['The old or ill poor could receive help from their parish.', 'The able-bodied poor were expected to work, sometimes in a house of correction.', 'Vagabonds who wandered without work could be whipped or sent back to their birthplace.'], 'The laws sorted poor people into groups and treated each group differently.'),
                tip('When a question asks “Explain why…”, give more than one reason and explain each one.', 'Exam tip'),
              ],
            }),
            pg('g4h-eliz-p3', 'practice', 'Your turn', {
              tutorLine: 'Your turn: answer these questions on Elizabethan England.',
              questions: [
                mcq('g4h-eliz-p1q', 'When did the Spanish Armada set sail against England?', ['1588', '1558', '1603', '1568'], 0, 'Philip II sent the Armada in 1588.'),
                tf('g4h-eliz-p2q', 'Mary Queen of Scots was executed in 1587.', true, 'Mary was executed in February 1587 after the Babington Plot.'),
                match('g4h-eliz-p3q', 'Match each person to their role.', ['Francis Drake', 'Walter Raleigh', 'Mary Queen of Scots', 'Philip II'], ['King of Spain who sent the Armada', 'English sailor who circumnavigated the world', 'Catholic claimant to the English throne', 'English explorer who tried to set up a colony in Virginia'], [1, 3, 2, 0], 'Drake sailed around the world; Raleigh tried to set up a colony in Virginia; Mary was a Catholic claimant to the throne; Philip II was King of Spain.'),
                multi('g4h-eliz-p4q', 'Select ALL the reasons the Spanish Armada failed.', ['English ships were faster and more manoeuvrable', 'Fireships broke up the Spanish formation at Calais', 'Storms wrecked many Spanish ships on the journey home', 'The Spanish had no ships'], [0, 1, 2], 'English tactics, fireships and storms all helped defeat the Armada. Spain sent a large fleet of ships.'),
              ],
            }),
            pg('g4h-eliz-p4', 'quiz', 'Check and recap', {
              questions: [
                tf('g4h-eliz-q1', 'The Poor Laws gave help to the old or ill poor.', true, 'The “impotent poor”, who were too old or ill to work, could receive help.'),
                mcq('g4h-eliz-q2', 'What happened to Mary Queen of Scots after the Babington Plot?', ['She was executed in 1587', 'She became Queen of England', 'She was sent back to France', 'She married Philip II'], 0, 'The Babington Plot of 1586 led to Mary being put on trial and executed in 1587.'),
              ],
              blocks: [key('Elizabeth I faced religious division, a rival claimant in Mary Queen of Scots, the Spanish Armada and growing poverty. She used a middle-way religious settlement, surveillance and the execution of Mary, naval tactics and the Poor Laws.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Depth and thematic studies checkpoint',
        passMark: 0.7,
        minutes: 15,
        questions: [
          mcq('g4h-cp1', 'Whose ideas about the four humours were still taught to doctors in medieval Europe?', ['Galen', 'William Harvey', 'Louis Pasteur', 'Robert Koch'], 0, 'Galen was an ancient Roman doctor. His ideas about the four humours were accepted for centuries.'),
          fill('g4h-cp2', 'In 1867 Joseph Lister used carbolic acid to clean wounds and instruments, which helped prevent [[1]].', [['infection', 'infections']], 'Carbolic acid killed microbes, so wounds were less likely to become infected.'),
          match('g4h-cp3', 'Match each person to their achievement.', ['Vesalius', 'Harvey', 'Snow', 'Fleming'], ['Showed that blood circulates around the body', 'Discovered penicillin', 'Improved anatomy by dissection', 'Linked cholera to dirty water'], [2, 0, 3, 1], 'Vesalius improved anatomy; Harvey showed how blood circulates; Snow linked cholera to dirty water; Fleming discovered penicillin.'),
          tf('g4h-cp4', 'Elizabeth I’s Religious Settlement of 1559 made England a fully Catholic country.', false, 'The settlement set up a Protestant Church of England with some Catholic-style features. It was a middle way.'),
          mcq('g4h-cp5', 'Why did Elizabeth I keep Mary Queen of Scots in captivity?', ['Mary was a Catholic with a claim to the English throne and became the focus of plots', 'Mary was too young to rule Scotland', 'Mary was Elizabeth’s daughter', 'Mary wanted to join the Spanish navy'], 0, 'Mary had a strong claim to the throne and was a rallying point for Catholics, so Elizabeth kept her under guard until 1587.'),
          mcq('g4h-cp6', 'Which of these helped defeat the Spanish Armada in 1588?', ['English fireships scattered the Spanish fleet at Calais', 'Spain had no army', 'The Pope ordered Spain to stop', 'Mary Queen of Scots led the English navy'], 0, 'English fireships broke up the Spanish formation, and storms later wrecked many Spanish ships.'),
          written('g4h-cp7', 'Explain why the Spanish Armada was a serious threat to Elizabeth I in 1588.', 4, [
            { text: 'Spain was a powerful Catholic country ruled by Philip II.', accepted: ['spain', 'philip', 'catholic', 'powerful', 'wealthy', 'richest'] },
            { text: 'The Armada was a large fleet carrying an army to invade England.', accepted: ['fleet', 'ships', 'army', 'soldiers', 'invade', 'invasion', 'large'] },
            { text: 'If it succeeded, Elizabeth could be removed and England could become Catholic again.', accepted: ['catholic', 'remove elizabeth', 'protestant', 'religion', 'restore', 'defeat elizabeth'] },
            { text: 'English Catholics or Mary Queen of Scots might support a Catholic invasion.', accepted: ['mary', 'english catholics', 'catholics', 'support', 'rebel', 'plot'] },
          ], 'The Armada was a serious threat because Spain was the richest and most powerful Catholic country in Europe, ruled by Philip II. The fleet was large and carried an army to invade England. If it succeeded, Elizabeth could be removed and England could become Catholic again. Some English Catholics might have welcomed a Catholic ruler. In the end the Armada failed because of English tactics and storms.', 'Give several reasons and explain how each one threatened Elizabeth.', { hint: 'Think about Spain’s power, the size of the fleet, religion and English Catholics.' }),
        ],
      },
      booster: [
        mcq('g4h-ob1', 'What did William Harvey show in 1628?', ['Blood circulates around the body', 'Microbes cause disease', 'Cowpox protects against smallpox', 'Cholera spreads through water'], 0, 'Harvey showed that blood is pumped around the body by the heart.'),
        tf('g4h-ob2', 'The Spanish Armada was defeated in 1588.', true, 'The Armada failed in 1588 after English attacks and storms.'),
        fill('g4h-ob3', 'Elizabeth I’s Religious Settlement was passed in [[1]].', [['1559']], 'The settlement of 1559 set up the Church of England.'),
        mcq('g4h-ob4', 'What was the main aim of the Elizabethan Poor Laws?', ['To help and control people who could not support themselves', 'To raise taxes for the navy', 'To make everyone Catholic', 'To build new grammar schools'], 0, 'The Poor Laws sorted poor people into groups and gave help to those thought deserving.'),
      ],
    },
    {
      id: 'gcse-history-skills',
      title: 'Historical enquiry, sources and interpretations',
      strand: 'History skills',
      yearHint: 'Years 10–11',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Two lessons on the skills historians use: judging how useful a source is for an enquiry question, and explaining why interpretations of the past differ.',
      objectives: [
        'Explain and analyse historical events using second-order concepts.',
        'Analyse and evaluate sources and interpretations.',
      ],
      skills: ['Source analysis', 'Evaluating interpretations', 'Explaining causes, consequences and significance'],
      specRefs: SPEC_REFS('Assessment objectives: knowledge, explanation, source analysis and evaluation', 'Assessment objectives: knowledge, explanation, source analysis and evaluation', 'Assessment objectives: knowledge, explanation, source analysis and evaluation'),
      lessons: [
        {
          id: 'g4h-source-utility',
          title: 'Sources: how useful is the evidence?',
          subtitle: 'Content, origin and purpose',
          objective: 'Judge how useful a historical source is by analysing its content, origin and purpose, and link the judgement to a specific enquiry question.',
          minutes: 10,
          tutorId: 'chronos',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Source', meaning: 'An item of evidence from the past, such as a document, image, building or object.' },
            { term: 'Provenance', meaning: 'Where a source comes from: who made it, when, and for what purpose.' },
            { term: 'Utility', meaning: 'How useful a source is for answering a particular question.' },
            { term: 'Interpretation', meaning: 'A person’s explanation or view of the past, based on the evidence they have chosen.' },
          ],
          flashcards: [
            fc('What three things should you analyse to judge a source?', 'Its content (what it says or shows), its origin (who made it, when and where) and its purpose (why it was made and for whom).'),
            fc('Can a biased source be useful?', 'Yes. It can show what someone believed or wanted other people to think.'),
            fc('What must a “how useful” answer always link to?', 'The specific enquiry question you are answering.'),
          ],
          pages: [
            pg('g4h-src-p1', 'teach', 'Asking the right questions about a source', {
              tutorLine: 'I’m Chronos. A source is only useful if it helps answer a particular question. Let’s learn how historians test evidence.',
              blocks: [
                p('A **source** is useful when it gives information that helps you answer a specific enquiry question. To judge a source, use its **content**, its **origin** and its **purpose**.'),
                table(['Question to ask', 'What it tells you', 'Example'], [
                  ['Content: what does it say or show?', 'The details, facts and opinions inside the source', '“The report says the bridge cut the journey from two hours to twenty minutes.”'],
                  ['Origin: who made it, when and where?', 'Whether the author was in a position to know the facts', '“A local journalist writing when the bridge opened in 1898.”'],
                  ['Purpose: why was it made and for whom?', 'Whether it was meant to inform, persuade or entertain', '“Written for a newspaper to report the opening ceremony.”'],
                ]),
                key('A source can be useful even if it is biased. A biased source is useful for showing what someone believed or wanted people to think.', 'Useful does not mean true'),
                tip('Always link usefulness to the enquiry question: “It is useful for… because it shows…”.', 'Exam tip'),
              ],
            }),
            pg('g4h-src-p2', 'example', 'Judging two Atlas sample sources', {
              tutorLine: 'Here are two sample sources about a new bridge. Let’s judge each one against a specific question.',
              blocks: [
                quote('“The new bridge has cut the journey across the river from two hours to twenty minutes. Every farmer in the valley will now reach market before midday.” — Atlas sample source A: a report by a local journalist, written when the bridge opened in 1898.', 'Source A'),
                quote('“The new bridge charges a toll that many labourers cannot afford. Their old route has been closed.” — Atlas sample source B: a diary entry by a village schoolteacher, 1901.', 'Source B'),
                eg('How useful is Source A for a question about the bridge’s effect on farmers?', ['Content: it says the journey was cut to twenty minutes and that farmers could reach market by midday.', 'Origin and purpose: a local journalist writing when the bridge opened in 1898, probably wanting to report a positive change to readers.', 'Usefulness: it is useful for the journey time and the journalist’s view, but it may overstate the benefits because it was written for a newspaper report.'], 'Useful for the intended benefits, less useful for the problems people faced.'),
                eg('How useful is Source B for a question about problems caused by the bridge?', ['Content: it mentions an unaffordable toll and a closed old route.', 'Origin and purpose: a private diary entry by a schoolteacher in 1901, written for herself rather than to persuade a wide audience.', 'Usefulness: it is useful for showing that some people struggled with the toll, but it is only one person’s opinion.'], 'Useful for showing problems, though it is a single person’s view.'),
                warn('These are original Atlas sample sources for practice, not real historical extracts. In an exam, read the real source’s date, author and content carefully before judging it.', 'About the sources'),
              ],
            }),
            pg('g4h-src-p3', 'practice', 'Your turn', {
              tutorLine: 'Practise judging sources with these questions.',
              questions: [
                mcq('g4h-src-p1q', 'Which question about a source helps you judge its origin?', ['Who made it, when and where?', 'How many words does it contain?', 'Does it make you feel happy?', 'Is it printed in colour?'], 0, 'Origin means where the source comes from: its author, date and place.'),
                mcq('g4h-src-p2q', 'A newspaper report says that a new factory will bring jobs and prosperity. Why might this source still be useful to a historian?', ['It shows what the newspaper wanted readers to believe, and gives some details about the factory', 'It is completely true about everything', 'It was written by a historian', 'Newspapers are never biased'], 0, 'A source can be useful for showing the author’s views and purpose, even if it is one-sided.'),
                tf('g4h-src-p3q', 'A biased source is never useful to a historian.', false, 'A biased source can be very useful for showing what someone believed or wanted other people to think.'),
                multi('g4h-src-p4q', 'Select ALL the ways to judge how useful a source is.', ['Its content: what it says or shows', 'Its origin: who made it, when and where', 'Its purpose: why it was made and who it was for', 'Its length in pages'], [0, 1, 2], 'Content, origin and purpose help you judge usefulness. Length does not tell you how reliable or helpful the information is.'),
              ],
            }),
            pg('g4h-src-p4', 'quiz', 'Check and recap', {
              questions: [
                fill('g4h-src-q1', 'The information about who made a source, when and why is called its [[1]].', [['provenance', 'origin']], 'Provenance (or origin) is where a source comes from and why it was made.'),
                mcq('g4h-src-q2', 'What should a “how useful” answer always link to?', ['The specific enquiry question', 'The colour of the paper', 'The number of sources in the exam', 'The teacher’s opinion'], 0, 'A source is useful if it helps answer the specific question being asked.'),
              ],
              blocks: [key('To judge a source, ask: What is its content? Who made it and when (origin)? Why was it made (purpose)? Then say how useful it is for the specific question.', 'Remember')],
            }),
          ],
        },
        {
          id: 'g4h-interpretations',
          title: 'Interpretations and explaining the past',
          subtitle: 'Why historians disagree',
          objective: 'Explain why interpretations of the past differ, and use the concepts of cause, consequence, change and significance to explain historical events.',
          minutes: 10,
          tutorId: 'chronos',
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Interpretation', meaning: 'A person’s explanation or view of the past, based on the evidence they have chosen.' },
            { term: 'Cause', meaning: 'A reason why something happened.' },
            { term: 'Consequence', meaning: 'A result or effect of an event.' },
            { term: 'Significance', meaning: 'The importance of an event, person or development.' },
          ],
          flashcards: [
            fc('Give two reasons why historians can interpret the same event differently.', 'They use different evidence or ask different questions; they write at different times; their purpose, audience or beliefs affect what they emphasise.'),
            fc('What does “consequence” mean in history?', 'A result or effect of an event.'),
            fc('What kind of question tests “change and continuity”?', 'A question that asks what altered and what stayed the same over a period.'),
          ],
          pages: [
            pg('g4h-int-p1', 'teach', 'Why historians disagree', {
              tutorLine: 'I’m Chronos. Two historians can study the same event and reach different conclusions. That is not a problem: it is part of how history works.',
              blocks: [
                p('An **interpretation** is one person’s view or explanation of the past. Two historians can study the same event and reach different conclusions, because history is an argument based on evidence.'),
                ul(['They ask different questions and focus on different evidence.', 'They write at different times, when new evidence has been found or ideas have changed.', 'Their own beliefs and the purpose of their work (for example a school textbook or a campaign leaflet) affect what they emphasise.', 'They weigh causes differently: one may stress an individual, while another stresses economic or social conditions.']),
                table(['Concept', 'What it means', 'Example question'], [
                  ['Cause', 'Why something happened', 'Why did Britain enter the First World War?'],
                  ['Consequence', 'What happened as a result', 'What were the results of the railway boom?'],
                  ['Change and continuity', 'What altered and what stayed the same', 'How far did women’s lives change, 1900–1950?'],
                  ['Significance', 'Why an event or person matters', 'Why is the Battle of Hastings significant?'],
                ]),
                key('Interpretations are not simply “right” or “wrong”. Explain why they differ and test them against the evidence.', 'Views of the past'),
              ],
            }),
            pg('g4h-int-p2', 'example', 'Evaluating two Atlas sample interpretations', {
              tutorLine: 'Let’s compare two sample interpretations of the same law and ask why they differ.',
              blocks: [
                quote('“The Factory Act of 1847 was a great victory for ordinary workers. It showed that Parliament would listen to their demands.” — Interpretation 1: an Atlas sample extract, written for a trade union leaflet.', 'Interpretation 1'),
                quote('“The Factory Act of 1847 achieved little on its own. Inspectors were few and many employers found ways around it.” — Interpretation 2: an Atlas sample extract, written in a modern economic history textbook.', 'Interpretation 2'),
                eg('Why do the two interpretations differ about the Factory Act of 1847?', ['Interpretation 1 was written for a trade union leaflet, so its purpose is to celebrate a workers’ victory and encourage support.', 'Interpretation 2 was written for a textbook, so it focuses on how well the law worked in practice.', 'They judge success in different ways: passing the law compared with changing conditions in factories.'], 'The interpretations differ because their authors have different purposes and judge success by different measures.'),
                tip('Useful phrase: “Interpretation 1 stresses … whereas Interpretation 2 focuses on … because …”.', 'Exam tip'),
                warn('Both extracts are original Atlas samples written for practice, not real quotations. When using real interpretations, look at who wrote them, when and why.', 'About the extracts'),
              ],
            }),
            pg('g4h-int-p3', 'practice', 'Your turn', {
              tutorLine: 'Practise evaluating interpretations and using historical concepts.',
              questions: [
                mcq('g4h-int-p1q', 'Which of these best explains why interpretations of the same event can differ?', ['Historians have different purposes and use different evidence', 'History never changes', 'Only one historian can be right', 'All historians copy each other'], 0, 'Interpretations differ because historians ask different questions, use different evidence and write for different purposes.'),
                match('g4h-int-p2q', 'Match each historical concept to the question it helps you answer.', ['Cause', 'Consequence', 'Change and continuity', 'Significance'], ['What happened as a result?', 'Why did it happen?', 'Why does the person or event matter?', 'What stayed the same and what altered?'], [1, 0, 3, 2], 'Cause — why did it happen? Consequence — what happened as a result? Change and continuity — what stayed the same and what altered? Significance — why does it matter?'),
                tf('g4h-int-p3q', 'An interpretation of the past should be judged only by whether you agree with it.', false, 'An interpretation should be judged by its evidence, reasoning, purpose and the author’s position, not simply by agreement.'),
                multi('g4h-int-p4q', 'Select ALL the factors that can shape a historian’s interpretation.', ['The evidence they choose to use', 'Their own beliefs and values', 'When and for whom they are writing', 'The colour of the book cover'], [0, 1, 2], 'Evidence, beliefs and purpose can all shape an interpretation. The cover colour does not.'),
              ],
            }),
            pg('g4h-int-p4', 'quiz', 'Check and recap', {
              questions: [
                fill('g4h-int-q1', 'A historian’s view or explanation of the past is called an [[1]].', [['interpretation']], 'An interpretation is one person’s explanation of the past based on evidence.'),
                mcq('g4h-int-q2', '“What happened as a result of the railway boom?” is a question about which concept?', ['Consequence', 'Cause', 'Continuity', 'Significance'], 0, 'Questions about results are about consequence.'),
              ],
              blocks: [key('Explain causes, consequences and change clearly. When interpretations differ, ask who wrote them, when and why, and what evidence they used.', 'Remember')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Historical skills checkpoint',
        passMark: 0.7,
        minutes: 12,
        questions: [
          mcq('g4h-scp1', 'What is the best first step when judging how useful a source is for an enquiry question?', ['Check what the source says and where it comes from', 'Decide whether you like it', 'Count the number of words', 'Assume it is completely true'], 0, 'Start with the content, origin and purpose of the source, then link it to the question.'),
          fill('g4h-scp2', 'The content, origin and purpose of a source all help you judge its [[1]].', [['usefulness', 'utility']], 'Content, origin and purpose are the tests historians use to judge usefulness.'),
          tf('g4h-scp3', 'A source written to persuade people can still be useful to a historian.', true, 'A persuasive source shows what the author wanted people to believe, which can be very useful.'),
          mcq('g4h-scp4', 'Why might two historians disagree about the same event?', ['They use different evidence and have different purposes', 'One of them must be lying', 'History has only one correct interpretation', 'They always use the same sources'], 0, 'Different evidence, questions and purposes lead historians to different interpretations.'),
          match('g4h-scp5', 'Match each concept to the question it helps you answer.', ['Cause', 'Consequence', 'Significance'], ['Why did it happen?', 'Why does it matter?', 'What happened as a result?'], [0, 2, 1], 'Cause — why did it happen? Consequence — what happened as a result? Significance — why does it matter?'),
          written('g4h-scp6', 'Explain why interpretations of the past can differ.', 4, [
            { text: 'Historians use different sources or focus on different evidence.', accepted: ['evidence', 'sources', 'focus', 'choose', 'different'] },
            { text: 'Historians ask different questions or study different aspects of an event.', accepted: ['question', 'aspect', 'focus', 'different'] },
            { text: 'Historians write at different times, when new evidence or ideas exist.', accepted: ['time', 'new evidence', 'later', 'ideas', 'views change'] },
            { text: 'Their purpose, audience or beliefs affect what they emphasise.', accepted: ['purpose', 'audience', 'belief', 'values', 'bias', 'textbook', 'leaflet', 'want'] },
          ], 'Interpretations differ for several reasons. Historians may use different sources or focus on different kinds of evidence. They may ask different questions about the same event. They write at different times, when new evidence has been discovered or attitudes have changed. Their purpose and audience also matter: a trade union leaflet and a school textbook will emphasise different things. For these reasons, two interpretations can both be based on evidence and still disagree.', 'Give more than one reason and explain each one.', { hint: 'Think about evidence, questions, time and purpose.' }),
        ],
      },
      booster: [
        mcq('g4h-sb1', 'What does the “origin” of a source mean?', ['Who made it, when and where', 'How long it is', 'Whether it is interesting', 'How much it costs'], 0, 'Origin is where a source comes from: its author, date and place.'),
        tf('g4h-sb2', 'The question “What were the consequences of the Battle of Hastings?” is about consequence.', true, 'Questions about results are questions about consequence.'),
        mcq('g4h-sb3', 'Which of these is an interpretation of the past?', ['A textbook’s explanation of why the Roman Empire fell', 'A Roman coin', 'A piece of Roman pottery', 'The ruins of a Roman wall'], 0, 'A textbook explanation is a view of the past. The coin, pottery and wall are sources of evidence.'),
      ],
    },
  ],
});
