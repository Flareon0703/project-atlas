import { eg, fc, fill, key, match, mcq, multi, num, order, p, pg, REVIEW_DATE, table, tf, tip, ul, vocab } from '../builders';
import type { TopicExpansion } from './types';

/** England KS2: History (3 topics), Geography (4), Computing (4), Art & Design (2). */
export const expE3: TopicExpansion[] = [
  /* ----------------------------- KS2 History ----------------------------- */
  {
    courseId: 'eng-ks2-history',
    topic: {
      id: 'ks2-britain',
      title: 'Britain from the Stone Age to 1066',
      strand: 'British history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Follow British history from the Stone Age through the Romans, Anglo-Saxons and Vikings to the Norman Conquest of 1066.',
      objectives: [
        'Changes in Britain from the Stone Age to the Iron Age.',
        'The Roman Empire and its impact on Britain, Anglo-Saxons and Vikings.',
      ],
      lessons: [
        {
          id: 'xl-ks2-britain',
          title: 'Britain from the Stone Age to 1066',
          subtitle: 'Invaders, settlers and a changing country',
          objective: 'Place the main periods of British history from the Stone Age to 1066 in order and recall a key change from each.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Invade', meaning: 'Enter a country by force to take control of it.' },
            { term: 'Hill fort', meaning: 'A settlement on a hill surrounded by banks and ditches for defence, built in the Iron Age.' },
            { term: 'Danelaw', meaning: 'The part of England where Viking laws and customs ruled in Anglo-Saxon times.' },
          ],
          flashcards: [
            fc('When did the Romans invade Britain?', 'In AD 43.'),
            fc('What happened at the Battle of Hastings in 1066?', 'William of Normandy defeated King Harold, and the Normans took control of England.'),
          ],
          pages: [
            pg('ks2-britain-1', 'teach', 'A long story in periods', {
              tutorLine: 'I am Chronos, and I look after time. Let us travel from the Stone Age to 1066 in one lesson.',
              blocks: [
                p('British history from the Stone Age to 1066 covers thousands of years. Different groups of people came to Britain, and each one changed how people lived. Historians split this long story into **periods**.'),
                table(['Period', 'When (about)', 'Key changes'], [
                  ['Stone Age', 'From the first people to about 2500 BCE', 'Hunter-gatherers, then farming; stone tools; Stonehenge'],
                  ['Bronze Age', 'About 2500–800 BCE', 'Tools and weapons made of bronze; metalworking; trade'],
                  ['Iron Age', 'About 800 BCE–AD 43', 'Iron tools; hill forts; farming tribes'],
                  ['Roman Britain', 'AD 43–about AD 410', 'Towns, straight roads and bath houses; Hadrian’s Wall'],
                  ['Anglo-Saxon Britain', 'About AD 410–1066', 'Kingdoms and villages; Christianity; Old English'],
                  ['Viking Age', 'Late 700s–1066', 'Raids, then settlement; the Danelaw'],
                ]),
                p('The Romans invaded Britain in **AD 43**. They built towns, straight roads and bath houses, and introduced Latin. Hadrian’s Wall was begun in **AD 122** to mark the northern edge of the Roman Empire. Roman rule in Britain ended about **AD 410**.'),
                p('After the Romans left, Anglo-Saxon kingdoms grew. From the late 700s, Vikings from Scandinavia raided Britain and then settled. **King Alfred** of Wessex resisted the Vikings, and the area of Viking rule became known as the **Danelaw**.'),
                key('In 1066 King Edward the Confessor died. Harold Godwinson became king, but William, Duke of Normandy, claimed the throne and invaded. Harold was killed at the Battle of Hastings in October 1066, and William became king.', '1066'),
                tip('A timeline helps you remember the order: Stone Age, Bronze Age, Iron Age, Romans, Anglo-Saxons and Vikings, then 1066.', 'Timeline tip'),
              ],
            }),
            pg('ks2-britain-2', 'example', 'Reading a timeline', {
              blocks: [
                eg('Which came first: the Roman invasion or the building of hill forts?', ['Locate the Iron Age on the timeline: about 800 BCE to AD 43.', 'Hill forts belong to the Iron Age.', 'Locate the Roman invasion: AD 43, after the Iron Age.', 'The dates show that hill forts came first.'], 'Hill forts came first'),
                eg('Put these events in order: Battle of Hastings, Hadrian’s Wall begun, Romans invade Britain.', ['Romans invade Britain: AD 43.', 'Hadrian’s Wall begun: AD 122.', 'Battle of Hastings: 1066.', 'Order: AD 43, then AD 122, then 1066.'], 'Romans invade, Hadrian’s Wall, Battle of Hastings'),
                tip('Always compare the dates. BCE dates count down towards the year 1, and AD dates count up from it.', 'Quick tip'),
              ],
            }),
            pg('ks2-britain-3', 'practice', 'Your turn', {
              tutorLine: 'Try these questions on your own. Check the period table if you need help.',
              questions: [
                mcq('xq-ks2-britain-p1', 'Who invaded Britain in AD 43?', ['The Vikings', 'The Romans', 'The Anglo-Saxons', 'The Normans'], 1, 'The Roman army invaded Britain in AD 43 and ruled much of it for hundreds of years.'),
                tf('xq-ks2-britain-p2', 'Hadrian’s Wall was begun by the Romans.', true, 'The Romans began Hadrian’s Wall in AD 122 to mark the northern edge of their empire.'),
                fill('xq-ks2-britain-p3', 'The Battle of Hastings took place in [[1]].', [['1066']], 'The Battle of Hastings was fought in October 1066, when William of Normandy defeated King Harold.'),
              ],
            }),
            pg('ks2-britain-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-britain-q1', 'Which period came first?', ['Iron Age', 'Bronze Age', 'Stone Age', 'Roman Britain'], 2, 'The Stone Age came first, followed by the Bronze Age, the Iron Age and then Roman Britain.'),
                match('xq-ks2-britain-q2', 'Match each group to a change it brought to Britain.', ['Romans', 'Vikings', 'Anglo-Saxons'], ['Raids and settlement from Scandinavia', 'Towns, roads and bath houses', 'Kingdoms and villages after Roman rule'], [1, 0, 2], 'The Romans built towns, roads and bath houses. The Vikings raided and settled. The Anglo-Saxons formed kingdoms and villages after the Romans left.'),
                order('xq-ks2-britain-q3', 'Put these periods in order, earliest first.', ['Roman Britain', 'Stone Age', 'Viking Age', 'Bronze Age'], [1, 3, 0, 2], 'The order is Stone Age, Bronze Age, Roman Britain, then the Viking Age.'),
              ],
              blocks: [key('Britain changed many times between the Stone Age and 1066: stone tools gave way to metal, the Romans built towns and roads, and Anglo-Saxons and Vikings shaped the kingdoms.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Britain from the Stone Age to 1066',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-britain-c1', 'Which people built hill forts in Britain?', ['The Romans', 'The Vikings', 'Iron Age tribes', 'The Normans'], 2, 'Hill forts were built in the Iron Age, before the Romans invaded in AD 43.'),
          tf('xq-ks2-britain-c2', 'The Roman period in Britain ended before the Anglo-Saxon kingdoms grew.', true, 'Roman rule ended about AD 410, and Anglo-Saxon kingdoms then grew across much of Britain.'),
          fill('xq-ks2-britain-c3', 'The area of England ruled by Vikings was known as the [[1]].', [['danelaw', 'dane law']], 'The Danelaw was the part of England where Viking laws and customs ruled.'),
          order('xq-ks2-britain-c4', 'Put these events in the right order, earliest first.', ['Battle of Hastings', 'Romans invade Britain', 'Hadrian’s Wall is begun', 'Vikings begin to raid Britain'], [1, 2, 3, 0], 'The Romans invaded in AD 43, Hadrian’s Wall was begun in AD 122, Viking raids began in the late 700s, and the Battle of Hastings was in 1066.'),
        ],
      },
      booster: [
        mcq('xq-ks2-britain-b1', 'Who became king of England after winning the Battle of Hastings?', ['Harold Godwinson', 'William of Normandy', 'Alfred the Great', 'Edward the Confessor'], 1, 'William of Normandy won the Battle of Hastings in 1066 and became king.'),
        fill('xq-ks2-britain-b2', 'The Stone Age, Bronze Age and [[1]] Age came before the Romans.', [['iron']], 'The Iron Age came before the Roman invasion of AD 43.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-history',
    topic: {
      id: 'ks2-civilisations',
      title: 'Ancient civilisations',
      strand: 'World history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Discover the achievements of Ancient Egypt and compare them with Sumer and the Indus Valley.',
      objectives: ['Study the achievements of an ancient civilisation, such as Ancient Egypt, Sumer or the Indus Valley.'],
      lessons: [
        {
          id: 'xl-ks2-civilisations',
          title: 'Ancient civilisations along great rivers',
          subtitle: 'Ancient Egypt, Sumer and the Indus Valley',
          objective: 'Describe the main achievements of Ancient Egypt and explain why early civilisations grew beside rivers.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Civilisation', meaning: 'A large, organised society with cities, writing, rulers and shared ways of living.' },
            { term: 'Hieroglyphs', meaning: 'The picture writing used in Ancient Egypt.' },
            { term: 'Pharaoh', meaning: 'The king or ruler of Ancient Egypt.' },
          ],
          flashcards: [
            fc('Why did the Ancient Egyptians farm beside the Nile?', 'The river flooded each year and left fertile mud for growing crops.'),
            fc('What is a pyramid?', 'A huge stone tomb built for an Egyptian pharaoh.'),
          ],
          pages: [
            pg('ks2-civilisations-1', 'teach', 'Cities, writing and rulers', {
              tutorLine: 'Hello, I am Chronos. Let us visit three of the earliest civilisations in the world.',
              blocks: [
                p('An **ancient civilisation** is a large, organised society with cities, writing, rulers and shared ways of living. Three famous early civilisations grew up along great rivers: **Ancient Egypt** on the Nile, **Sumer** in Mesopotamia between the Tigris and Euphrates, and the **Indus Valley** on the River Indus.'),
                p('Ancient Egypt lasted for thousands of years. The River **Nile** flooded each year and left fertile mud, so farmers could grow crops in the desert. Egypt was ruled by kings called **pharaohs**.'),
                ul(['**Hieroglyphs**: a writing system using picture symbols.', '**Pyramids**: huge stone tombs built for pharaohs.', '**Mummification**: preserving a dead body so it could be buried carefully.', '**Irrigation**: canals and channels that carried river water to fields.']),
                key('Sumer developed one of the earliest writing systems, called cuneiform, and built walled cities. The Indus Valley had carefully planned cities with streets and drains.', 'Other civilisations'),
                tip('The Nile’s yearly flood is often called the gift of the river, because it brought water and new fertile soil to the fields.', 'Flood and farming'),
              ],
            }),
            pg('ks2-civilisations-2', 'example', 'Learning from evidence', {
              blocks: [
                eg('Why did so many early civilisations grow beside rivers?', ['People need water to drink and to water crops.', 'Rivers flood and leave fertile mud for farming.', 'Rivers carry boats, so people can trade.', 'These three reasons made river valleys good places to settle.'], 'Water, fertile soil and transport'),
                eg('How do historians know about Ancient Egypt?', ['They study buildings such as pyramids and temples.', 'They study objects found by archaeologists, from pots to mummies.', 'They read hieroglyphs carved on stone and written on papyrus.', 'Each kind of evidence adds to what we know.'], 'From buildings, objects and writing'),
                tip('A common mistake is to think the pyramids were houses. They were tombs built for pharaohs.', 'Watch out'),
              ],
            }),
            pg('ks2-civilisations-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-civilisations-p1', 'Which river was the centre of Ancient Egyptian life?', ['The Amazon', 'The Nile', 'The Indus', 'The Rhine'], 1, 'Ancient Egypt grew along the River Nile, whose yearly floods left fertile mud for farming.'),
                tf('xq-ks2-civilisations-p2', 'Pharaohs were the rulers of Ancient Egypt.', true, 'The pharaoh was the king and ruler of Ancient Egypt.'),
                fill('xq-ks2-civilisations-p3', 'Ancient Egyptian picture writing is called [[1]].', [['hieroglyphs', 'hieroglyphics', 'hieroglyph']], 'Hieroglyphs were the picture symbols used for writing in Ancient Egypt.'),
              ],
            }),
            pg('ks2-civilisations-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-civilisations-q1', 'What did the yearly flooding of the Nile leave behind that helped farmers?', ['Sandy desert', 'Fertile mud', 'Ice', 'Salt'], 1, 'When the flood water drained away, it left fertile mud called silt, which was good for growing crops.'),
                multi('xq-ks2-civilisations-q2', 'Which of these are achievements of Ancient Egypt?', ['Building pyramids', 'Writing with hieroglyphs', 'Inventing the internet', 'Mummifying bodies'], [0, 1, 3], 'The Ancient Egyptians built pyramids, wrote with hieroglyphs and mummified bodies. The internet came thousands of years later.'),
                match('xq-ks2-civilisations-q3', 'Match each civilisation to where it grew.', ['Ancient Egypt', 'Sumer', 'Indus Valley'], ['On the River Indus', 'On the River Nile', 'Between the Tigris and Euphrates'], [1, 2, 0], 'Ancient Egypt grew on the Nile, Sumer between the Tigris and Euphrates, and the Indus Valley on the Indus.'),
              ],
              blocks: [key('Ancient Egypt, Sumer and the Indus Valley grew beside great rivers. Rivers gave water, fertile soil and transport, and each civilisation created cities, writing and impressive buildings.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Ancient civilisations',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-civilisations-c1', 'Where did Sumer grow up?', ['Along the Nile', 'Between the Tigris and Euphrates', 'On the Indus', 'In the Andes'], 1, 'Sumer was in Mesopotamia, the land between the Tigris and Euphrates rivers.'),
          tf('xq-ks2-civilisations-c2', 'Indus Valley cities were carefully planned, with streets and drains.', true, 'Archaeologists have found that Indus Valley cities such as Mohenjo-Daro had planned streets and drainage systems.'),
          fill('xq-ks2-civilisations-c3', 'The huge stone tombs built for Egyptian pharaohs are called [[1]].', [['pyramids', 'pyramid']], 'Pyramids were huge stone tombs built for Egyptian pharaohs.'),
          multi('xq-ks2-civilisations-c4', 'Why did early civilisations grow beside rivers?', ['Water for drinking and crops', 'Fertile soil left by floods', 'Rivers made farming impossible', 'Easy transport by boat'], [0, 1, 3], 'Rivers supplied water, fertile soil from floods and a way to travel and trade. They did not make farming impossible.'),
        ],
      },
      booster: [
        mcq('xq-ks2-civilisations-b1', 'Which writing system used picture symbols in Ancient Egypt?', ['Cuneiform', 'Hieroglyphs', 'The alphabet', 'Latin'], 1, 'Hieroglyphs were the picture writing of Ancient Egypt.'),
        tf('xq-ks2-civilisations-b2', 'Archaeologists study objects to learn about the past.', true, 'Archaeologists dig up and study objects to find out how people lived long ago.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-history',
    topic: {
      id: 'ks2-local-history',
      title: 'A local history study',
      strand: 'Local history',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Learn how historians use maps, photographs, buildings and memories to find out how your local area changed.',
      objectives: ['Study a local site, event or person and how it changed over time.'],
      lessons: [
        {
          id: 'xl-ks2-local-history',
          title: 'History on your doorstep',
          subtitle: 'Sources, questions and change over time',
          objective: 'Choose useful sources to find out about a local place and explain how and why it has changed.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Local history', meaning: 'The history of the place where you live.' },
            { term: 'Source', meaning: 'Anything that gives us information about the past.' },
            { term: 'Primary source', meaning: 'A source made at the time being studied, such as an old photograph.' },
          ],
          flashcards: [
            fc('Name three sources for local history.', 'Old maps, old photographs and census records (also buildings, museum objects and people’s memories).'),
            fc('What is a primary source?', 'A source from the time being studied.'),
          ],
          pages: [
            pg('ks2-local-history-1', 'teach', 'Detectives of the past', {
              tutorLine: 'I am Chronos. The history of your own street can be just as exciting as the history of kings.',
              blocks: [
                p('**Local history** is the history of the place where you live. It looks at buildings, streets, families, businesses and events that have shaped your area.'),
                ul(['**Old and new maps** show how streets and fields have changed.', '**Photographs** show what buildings and people looked like long ago.', '**Census records** list who lived in a house and what jobs they did.', '**Buildings** carry clues: dates, old shop signs and different kinds of brick.', '**People’s memories** tell you about changes they saw, called oral history.', '**Local museums, libraries and churches** often keep records and objects.']),
                vocab([['Source', 'Anything that gives us information about the past.'], ['Evidence', 'A fact or clue from a source that supports an answer.']]),
                key('A **primary source** comes from the time being studied, such as a photograph taken in 1920 of a street in 1920. A **secondary source** uses primary sources, such as a book that tells the history of the town.', 'Kinds of source'),
                tip('Ask questions like: What changed? Why did it change? Who did it affect?', 'Good questions'),
              ],
            }),
            pg('ks2-local-history-2', 'example', 'Investigating a high street', {
              blocks: [
                eg('How did the shops on a high street change over 100 years?', ['Compare an old map with a new map to see new roads or buildings.', 'Compare an old photograph with what is there today.', 'Use a census to find the jobs people did on the street.', 'Put the changes in order to explain the story of the street.'], 'Maps, photos and census records show the changes'),
                eg('A factory opens near a village. How might this change the place?', ['New houses may be built for workers.', 'More shops and services may open.', 'The roads may become busier.', 'The village may grow into a town.'], 'The place grows and changes'),
                tip('Do not just list changes. Explain why they happened and what difference they made to people.', 'Quick tip'),
              ],
            }),
            pg('ks2-local-history-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-local-history-p1', 'Which of these is the best source to see what a street looked like 100 years ago?', ['A photograph taken 100 years ago', 'A new map of the street', 'A picture book about another town', 'A story about the future'], 0, 'A photograph taken 100 years ago is from that time, so it shows the street as it really looked.'),
                tf('xq-ks2-local-history-p2', 'An old building can give clues about the history of a place.', true, 'Old buildings show how people built, worked and lived in the past.'),
                fill('xq-ks2-local-history-p3', 'A record that lists who lived in a house is called a [[1]] record.', [['census']], 'A census record lists the people who lived in each house and what jobs they did.'),
              ],
            }),
            pg('ks2-local-history-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-local-history-q1', 'Which source comes from the time being studied?', ['A primary source', 'A secondary source', 'A guess', 'A plan for the future'], 0, 'A primary source is made at the time being studied, such as a photograph taken then.'),
                match('xq-ks2-local-history-q2', 'Match each source to what it can tell you.', ['Census record', 'Old photograph', 'Oral history from an older resident'], ['Who lived in a house and their jobs', 'What a person remembers about changes', 'What a place looked like at the time'], [0, 2, 1], 'A census lists people and jobs, a photograph shows how a place looked, and oral history records a person’s memories.'),
                multi('xq-ks2-local-history-q3', 'Which questions help you study change in your local area?', ['What changed?', 'Why did it change?', 'Who was affected by the change?', 'What will the weather be tomorrow?'], [0, 1, 2], 'What, why and who are history questions about change. Tomorrow’s weather is a weather forecast, not history.'),
              ],
              blocks: [key('Local historians use sources such as maps, photographs, buildings and memories to find out what changed, why it changed and who it affected.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: A local history study',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-local-history-c1', 'Where might you find records about your local area?', ['A local library or museum', 'A cookery book', 'A space website', 'A dictionary'], 0, 'Libraries and museums keep maps, photographs, records and objects about the local area.'),
          tf('xq-ks2-local-history-c2', 'Old maps can show how streets and fields have changed over time.', true, 'By comparing an old map with a new one, you can see new streets, buildings and changes in land use.'),
          fill('xq-ks2-local-history-c3', 'A source created at the time being studied is called a [[1]] source.', [['primary']], 'A primary source comes from the time itself, such as a photograph taken then.'),
          match('xq-ks2-local-history-c4', 'Match each change to how it might affect people.', ['A new factory opens', 'A railway station closes', 'An old house is knocked down'], ['People may travel less easily', 'People who remember it may lose a landmark', 'Many jobs are created'], [2, 0, 1], 'A factory brings jobs, a closed station makes travel harder, and knocking down an old house can take away a familiar landmark.'),
        ],
      },
      booster: [
        mcq('xq-ks2-local-history-b1', 'What does a local history study focus on?', ['The place where you live', 'Only ancient Egypt', 'Only kings and queens', 'The whole universe'], 0, 'Local history is the history of the place where you live.'),
        fill('xq-ks2-local-history-b2', 'People telling what they remember about the past is called [[1]] history.', [['oral']], 'Oral history means recording people’s spoken memories of the past.'),
      ],
    },
  },

  /* ---------------------------- KS2 Geography ---------------------------- */
  {
    courseId: 'eng-ks2-geography',
    topic: {
      id: 'ks2-world-locational',
      title: 'Locating the world',
      strand: 'Locational knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Locate continents and oceans, and use the Equator, latitude and longitude to find places on Earth.',
      objectives: [
        'Locate the world’s countries, focusing on Europe and North and South America.',
        'Identify latitude, longitude, hemispheres and the Equator.',
      ],
      lessons: [
        {
          id: 'xl-ks2-world-locational',
          title: 'Finding places on our planet',
          subtitle: 'Continents, oceans, latitude and longitude',
          objective: 'Name the continents and oceans, and use latitude, longitude and the Equator to locate places.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Equator', meaning: 'The line of latitude at 0° that circles Earth halfway between the poles.' },
            { term: 'Hemisphere', meaning: 'Half of Earth. The Equator divides it into the Northern and Southern Hemispheres.' },
            { term: 'Prime Meridian', meaning: 'The line of longitude at 0°, which passes through Greenwich in London.' },
          ],
          flashcards: [
            fc('What does the Equator divide?', 'The Northern Hemisphere and the Southern Hemisphere.'),
            fc('Which line of longitude is 0°?', 'The Prime Meridian, which passes through Greenwich in London.'),
          ],
          pages: [
            pg('ks2-world-locational-1', 'teach', 'Seven continents and five oceans', {
              tutorLine: 'I am Terra. Let us look at the whole world and learn how to find any place on it.',
              blocks: [
                p('Earth has **seven continents**: Africa, Antarctica, Asia, Europe, North America, Oceania (Australia and nearby islands) and South America. It has **five oceans**: the Pacific, Atlantic, Indian, Southern and Arctic.'),
                p('The **Equator** is an imaginary line of latitude that circles Earth halfway between the North and South Poles. It divides Earth into the **Northern Hemisphere** and the **Southern Hemisphere**.'),
                p('Lines of **latitude** run east to west and measure how far north or south a place is. Lines of **longitude** run north to south between the poles and measure how far east or west a place is. The **Prime Meridian** is 0° longitude and passes through Greenwich in London.'),
                table(['Line', 'What it tells you', 'Key fact'], [
                  ['Equator', '0° latitude', 'Divides the Northern and Southern Hemispheres'],
                  ['Prime Meridian', '0° longitude', 'Passes through Greenwich, London'],
                  ['Northern Hemisphere', 'North of the Equator', 'Contains Europe, North America and most of Asia'],
                  ['Western Hemisphere', 'West of the Prime Meridian', 'Contains North America and South America'],
                ]),
                key('Latitude and longitude together give the position of any place on Earth. Latitude is given first, then longitude.', 'Position'),
                tip('Europe and North America are both in the Northern and Western Hemispheres. Most of South America is in the Southern and Western Hemispheres.', 'Where are they?'),
              ],
            }),
            pg('ks2-world-locational-2', 'example', 'Using lines of latitude and longitude', {
              blocks: [
                eg('Is Brazil north or south of the Equator?', ['Find Brazil in South America in an atlas.', 'Find the Equator on the map.', 'Most of Brazil lies south of the Equator.', 'So Brazil is in the Southern Hemisphere.'], 'Mostly south of the Equator'),
                eg('How do latitude and longitude help a pilot?', ['Latitude tells the pilot how far north or south the destination is.', 'Longitude tells the pilot how far east or west it is.', 'Together they give a position anywhere on Earth.'], 'They give an exact position'),
                tip('A common mistake is to swap latitude and longitude. Remember: lines of latitude are flat like the Equator; lines of longitude go from pole to pole.', 'Watch out'),
              ],
            }),
            pg('ks2-world-locational-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. A globe or atlas may help.',
              questions: [
                mcq('xq-ks2-world-locational-p1', 'Which line divides Earth into the Northern and Southern Hemispheres?', ['The Prime Meridian', 'The Equator', 'The Arctic Circle', 'The Greenwich line'], 1, 'The Equator runs halfway between the poles and divides Earth into the Northern and Southern Hemispheres.'),
                tf('xq-ks2-world-locational-p2', 'Lines of longitude run from the North Pole to the South Pole.', true, 'Lines of longitude join the North Pole to the South Pole and measure how far east or west a place is.'),
                fill('xq-ks2-world-locational-p3', 'The Prime Meridian has a longitude of [[1]] degrees.', [['0', 'zero']], 'The Prime Meridian is the starting line for longitude and has a value of 0°.'),
              ],
            }),
            pg('ks2-world-locational-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-world-locational-q1', 'Which continent is in both the Northern and Western Hemispheres?', ['North America', 'Antarctica', 'Australia', 'Africa'], 0, 'North America lies north of the Equator and west of the Prime Meridian, so it is in the Northern and Western Hemispheres.'),
                match('xq-ks2-world-locational-q2', 'Match each place to its continent.', ['France', 'Brazil', 'Canada'], ['South America', 'North America', 'Europe'], [2, 0, 1], 'France is in Europe, Brazil is in South America and Canada is in North America.'),
                multi('xq-ks2-world-locational-q3', 'Which of these are oceans of the world?', ['Pacific Ocean', 'Atlantic Ocean', 'Sahara Ocean', 'Indian Ocean'], [0, 1, 3], 'The Pacific, Atlantic and Indian Oceans are real oceans. There is no Sahara Ocean; the Sahara is a desert.'),
              ],
              blocks: [key('Earth has seven continents and five oceans. The Equator divides the Northern and Southern Hemispheres, and the Prime Meridian is 0° longitude.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Locating the world',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-world-locational-c1', 'How many continents are there on Earth?', ['Three', 'Five', 'Seven', 'Ten'], 2, 'Earth has seven continents: Africa, Antarctica, Asia, Europe, North America, Oceania and South America.'),
          tf('xq-ks2-world-locational-c2', 'The Prime Meridian passes through Greenwich in London.', true, 'The Prime Meridian is 0° longitude and passes through Greenwich in London.'),
          fill('xq-ks2-world-locational-c3', 'Lines of latitude measure how far north or [[1]] a place is.', [['south']], 'Lines of latitude run east to west and measure distance north or south of the Equator.'),
          order('xq-ks2-world-locational-c4', 'Put these places in order from north to south.', ['South Pole', 'Equator', 'North Pole', 'Tropic of Cancer'], [2, 3, 1, 0], 'From north to south: the North Pole, the Tropic of Cancer (about 23.5° north), the Equator (0°) and the South Pole.'),
        ],
      },
      booster: [
        mcq('xq-ks2-world-locational-b1', 'On which continent is Brazil?', ['North America', 'South America', 'Europe', 'Africa'], 1, 'Brazil is the largest country in South America.'),
        tf('xq-ks2-world-locational-b2', 'The Equator is a line of longitude.', false, 'The Equator is a line of latitude at 0°, not a line of longitude.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-geography',
    topic: {
      id: 'ks2-uk-regions',
      title: 'UK regions and counties',
      strand: 'Place knowledge',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Name the four countries of the UK, their capitals, nearby seas, and examples of regions, counties and landmarks.',
      objectives: ['Name and locate counties, cities and regions of the UK and their characteristics.'],
      lessons: [
        {
          id: 'xl-ks2-uk-regions',
          title: 'The countries of the United Kingdom',
          subtitle: 'Countries, capitals, counties and coastlines',
          objective: 'Name the four UK countries and their capitals, and describe the UK’s seas, counties and regions.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'County', meaning: 'An area of land with its own name and history, such as Kent or Cornwall.' },
            { term: 'Capital city', meaning: 'The city where a country’s government is based.' },
            { term: 'Great Britain', meaning: 'The island that has England, Scotland and Wales on it.' },
          ],
          flashcards: [
            fc('What are the four countries of the United Kingdom?', 'England, Scotland, Wales and Northern Ireland.'),
            fc('What is the capital city of Wales?', 'Cardiff.'),
          ],
          pages: [
            pg('ks2-uk-regions-1', 'teach', 'Four countries, many places', {
              tutorLine: 'I am Terra. Let us explore the United Kingdom, the country we call home.',
              blocks: [
                p('The **United Kingdom** is made up of four countries: **England, Scotland, Wales and Northern Ireland**. Each has its own capital city: London, Edinburgh, Cardiff and Belfast.'),
                p('The UK is divided into regions and counties. A **county** is an area of land with its own name and history, such as Kent, Cornwall or Yorkshire. **Regions** are larger areas, such as the North West or the South West of England.'),
                table(['Country', 'Capital', 'Example feature'], [
                  ['England', 'London', 'The Pennines and the Lake District'],
                  ['Scotland', 'Edinburgh', 'The Highlands and Loch Ness'],
                  ['Wales', 'Cardiff', 'Eryri (Snowdonia) and the Brecon Beacons'],
                  ['Northern Ireland', 'Belfast', 'The Giant’s Causeway and Lough Neagh'],
                ]),
                p('The UK is an island country in north-west Europe. It is surrounded by the **Atlantic Ocean**, the **North Sea**, the **English Channel** and the **Irish Sea**.'),
                key('Great Britain is the island with England, Scotland and Wales on it. The United Kingdom also includes Northern Ireland.', 'Great Britain and the UK'),
                tip('Use an atlas to find counties and cities. Check the key and the compass rose so you know what each symbol means.', 'Atlas tip'),
              ],
            }),
            pg('ks2-uk-regions-2', 'example', 'Finding your way around the UK', {
              blocks: [
                eg('Which sea lies between Great Britain and Ireland?', ['Find Great Britain and Ireland on a map of the UK.', 'Look at the water between the two islands.', 'That water is the Irish Sea.'], 'The Irish Sea'),
                eg('Is Cornwall a county or a country?', ['Cornwall is in the south-west of England.', 'It is part of England, not a separate country.', 'It is an area with its own name and history, so it is a county.'], 'A county'),
                tip('A common mistake is to think England, Scotland, Wales and Northern Ireland are separate countries from the UK. They are the four countries that make up the UK.', 'Watch out'),
              ],
            }),
            pg('ks2-uk-regions-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. An atlas may help.',
              questions: [
                mcq('xq-ks2-uk-regions-p1', 'What is the capital city of Wales?', ['Belfast', 'Edinburgh', 'Cardiff', 'London'], 2, 'Cardiff is the capital city of Wales.'),
                tf('xq-ks2-uk-regions-p2', 'Northern Ireland is part of the United Kingdom.', true, 'The United Kingdom is made up of England, Scotland, Wales and Northern Ireland.'),
                fill('xq-ks2-uk-regions-p3', 'The capital city of Scotland is [[1]].', [['edinburgh']], 'Edinburgh is the capital city of Scotland.'),
              ],
            }),
            pg('ks2-uk-regions-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-uk-regions-q1', 'Which sea lies between Great Britain and Ireland?', ['The North Sea', 'The Irish Sea', 'The English Channel', 'The Atlantic Ocean'], 1, 'The Irish Sea lies between the islands of Great Britain and Ireland.'),
                match('xq-ks2-uk-regions-q2', 'Match each country to its capital city.', ['England', 'Scotland', 'Northern Ireland'], ['Belfast', 'London', 'Edinburgh'], [1, 2, 0], 'The capitals are London for England, Edinburgh for Scotland and Belfast for Northern Ireland.'),
                multi('xq-ks2-uk-regions-q3', 'Which of these are countries of the United Kingdom?', ['England', 'Wales', 'France', 'Scotland'], [0, 1, 3], 'England, Wales and Scotland are three of the four UK countries. France is a separate country in Europe.'),
              ],
              blocks: [key('The UK is made up of England, Scotland, Wales and Northern Ireland, with capitals London, Edinburgh, Cardiff and Belfast.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: UK regions and counties',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-uk-regions-c1', 'Which of these is a county in England?', ['Kent', 'Cardiff', 'Loch Ness', 'Belfast'], 0, 'Kent is a county in the south-east of England. Cardiff and Belfast are capital cities and Loch Ness is a lake.'),
          tf('xq-ks2-uk-regions-c2', 'Great Britain is the name of the island that has England, Scotland and Wales on it.', true, 'Great Britain is the island that contains England, Scotland and Wales. The UK also includes Northern Ireland.'),
          fill('xq-ks2-uk-regions-c3', 'The mountain region in Scotland is called the [[1]].', [['highlands', 'highland']], 'The Highlands are a large mountain region in Scotland.'),
          match('xq-ks2-uk-regions-c4', 'Match each place to its country.', ['Giant’s Causeway', 'Loch Ness', 'Eryri (Snowdonia)'], ['Wales', 'Northern Ireland', 'Scotland'], [1, 2, 0], 'The Giant’s Causeway is in Northern Ireland, Loch Ness is in Scotland, and Eryri (Snowdonia) is in Wales.'),
        ],
      },
      booster: [
        mcq('xq-ks2-uk-regions-b1', 'Which country has the capital city Belfast?', ['Scotland', 'Wales', 'Northern Ireland', 'England'], 2, 'Belfast is the capital city of Northern Ireland.'),
        tf('xq-ks2-uk-regions-b2', 'The UK is surrounded by the sea.', true, 'The UK is an island country, surrounded by the Atlantic Ocean, the North Sea, the English Channel and the Irish Sea.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-geography',
    topic: {
      id: 'ks2-physical',
      title: 'Physical geography',
      strand: 'Physical geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Explore rivers, mountains, volcanoes, earthquakes, the water cycle and the main climate zones of the world.',
      objectives: [
        'Describe and understand rivers, mountains, the water cycle and climate zones.',
        'Describe how mountains, volcanoes and earthquakes are formed.',
      ],
      lessons: [
        {
          id: 'xl-ks2-physical',
          title: 'Rivers, mountains and the water cycle',
          subtitle: 'How physical features shape our planet',
          objective: 'Describe the water cycle, how rivers flow and how mountains, volcanoes and earthquakes form, and name the main climate zones.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Evaporation', meaning: 'When liquid water is heated and turns into water vapour.' },
            { term: 'Tectonic plates', meaning: 'Huge pieces of Earth’s crust that move slowly over time.' },
            { term: 'Climate zone', meaning: 'A large area with a similar pattern of temperature and rainfall.' },
          ],
          flashcards: [
            fc('What are the four main parts of the water cycle?', 'Evaporation, condensation, precipitation and collection.'),
            fc('What is the highest mountain in the UK?', 'Ben Nevis in Scotland.'),
          ],
          pages: [
            pg('ks2-physical-1', 'teach', 'Water, rock and weather', {
              tutorLine: 'I am Terra. Today we look at the natural features that shape our planet.',
              blocks: [
                p('**Physical geography** is about the natural features of Earth: rivers, mountains, volcanoes, earthquakes and climate.'),
                p('The **water cycle** moves water around the planet. The Sun heats water in seas and lakes, so it **evaporates** into water vapour. The vapour rises, cools and **condenses** into clouds. Water falls as **precipitation** (rain, snow or hail) and **collects** in rivers, lakes and the sea.'),
                ul(['Rivers begin at their **source** in hills or mountains and flow downhill to their **mouth**, where they meet the sea or a lake.', 'Mountains form when huge pieces of Earth’s crust, called **tectonic plates**, move and push the land upwards.', 'Volcanoes form where hot, melted rock called **magma** reaches the surface through an opening, often near plate boundaries.', 'Earthquakes happen when rocks at plate boundaries suddenly slip and release energy.']),
                p('**Climate zones** are large areas with similar patterns of temperature and rainfall. They include polar, temperate, arid (dry), tropical and Mediterranean zones. The UK is in a **temperate** zone with mild, changeable weather.'),
                key('In the UK, Ben Nevis in Scotland is the highest mountain, and the River Severn is the longest river.', 'UK facts'),
                tip('A common mistake is to mix up evaporation and condensation. Evaporation turns liquid water into vapour; condensation turns vapour into liquid droplets.', 'Watch out'),
              ],
            }),
            pg('ks2-physical-2', 'example', 'Explaining physical features', {
              blocks: [
                eg('How does a river get from a mountain to the sea?', ['Rain falls on the mountain.', 'Water runs downhill in small streams.', 'The streams join to make a river.', 'The river flows to its mouth, where it meets the sea.'], 'From source to mouth'),
                eg('Why do volcanoes and earthquakes often happen in the same places?', ['Both are linked to tectonic plates.', 'Plates meet at boundaries.', 'At boundaries, rock can melt to form magma, or slip suddenly to cause an earthquake.'], 'Both happen near plate boundaries'),
                tip('Remember the water cycle order with this sentence: Evaporation, Condensation, Precipitation, Collection.', 'Quick tip'),
              ],
            }),
            pg('ks2-physical-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-physical-p1', 'What is the process called when water turns into water vapour?', ['Condensation', 'Evaporation', 'Precipitation', 'Collection'], 1, 'Evaporation happens when water is heated, for example by the Sun, and turns into water vapour.'),
                tf('xq-ks2-physical-p2', 'Mountains can form when tectonic plates push land upwards.', true, 'When tectonic plates move and collide, they can push the land up into mountains.'),
                fill('xq-ks2-physical-p3', 'Water that falls from clouds as rain, snow or hail is called [[1]].', [['precipitation']], 'Precipitation is any water that falls from clouds, such as rain, snow or hail.'),
              ],
            }),
            pg('ks2-physical-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-physical-q1', 'What is the highest mountain in the UK?', ['Snowdon', 'Scafell Pike', 'Ben Nevis', 'Helvellyn'], 2, 'Ben Nevis, in Scotland, is the highest mountain in the UK.'),
                order('xq-ks2-physical-q2', 'Put the water cycle in order.', ['Condensation into clouds', 'Evaporation caused by the Sun', 'Precipitation falling', 'Water collecting in rivers and seas'], [1, 0, 2, 3], 'The Sun causes evaporation, vapour condenses into clouds, precipitation falls, and water collects in rivers and seas.'),
                match('xq-ks2-physical-q3', 'Match each physical feature to its description.', ['Source', 'Mouth', 'Tectonic plates'], ['Huge moving pieces of Earth’s crust', 'The place where a river begins', 'The place where a river flows into the sea or a lake'], [1, 2, 0], 'A source is where a river begins, a mouth is where it meets the sea or a lake, and tectonic plates are huge moving pieces of Earth’s crust.'),
              ],
              blocks: [key('The water cycle keeps moving water around Earth, rivers flow from source to mouth, and mountains, volcanoes and earthquakes are linked to moving tectonic plates.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Physical geography',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-physical-c1', 'How is the UK climate best described?', ['Polar', 'Temperate', 'Tropical', 'Arid'], 1, 'The UK is in a temperate climate zone with mild, changeable weather.'),
          tf('xq-ks2-physical-c2', 'Earthquakes happen when rocks at plate boundaries suddenly slip.', true, 'At plate boundaries, rocks can stick and then slip suddenly, releasing energy as an earthquake.'),
          fill('xq-ks2-physical-c3', 'The longest river in the UK is the River [[1]].', [['severn']], 'The River Severn is the longest river in the UK.'),
          match('xq-ks2-physical-c4', 'Match each word to its meaning.', ['Evaporation', 'Condensation', 'Precipitation'], ['Water falling from clouds', 'Liquid water turning into vapour', 'Vapour cooling into liquid droplets'], [1, 2, 0], 'Evaporation turns liquid water into vapour, condensation turns vapour into droplets, and precipitation is water falling from clouds.'),
        ],
      },
      booster: [
        mcq('xq-ks2-physical-b1', 'What is the hot, melted rock inside the Earth called?', ['Lava', 'Magma', 'Silt', 'Vapour'], 1, 'Magma is melted rock below the surface. When it reaches the surface it is called lava.'),
        tf('xq-ks2-physical-b2', 'A river flows from its mouth to its source.', false, 'A river flows the other way: from its source, where it begins, down to its mouth, where it meets the sea or a lake.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-geography',
    topic: {
      id: 'ks2-human-fieldwork',
      title: 'Human geography and fieldwork',
      strand: 'Human geography',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Compare types of settlement and land use, sort economic activity into primary, secondary and tertiary, and plan simple fieldwork.',
      objectives: [
        'Describe types of settlement, land use and economic activity.',
        'Use maps, atlases and fieldwork to observe and record features.',
      ],
      lessons: [
        {
          id: 'xl-ks2-human-fieldwork',
          title: 'People, places and fieldwork',
          subtitle: 'Settlements, land use, jobs and finding out for yourself',
          objective: 'Describe settlement types, land use and types of economic activity, and explain how geographers record fieldwork.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Settlement', meaning: 'A place where people live, such as a village, town or city.' },
            { term: 'Land use', meaning: 'What an area of land is used for, such as housing, farming or shops.' },
            { term: 'Fieldwork', meaning: 'Finding out about a place by visiting it and observing and recording what is there.' },
          ],
          flashcards: [
            fc('What are the three main types of economic activity?', 'Primary (taking resources), secondary (making things) and tertiary (providing services).'),
            fc('Which direction is at the top of most maps?', 'North.'),
          ],
          pages: [
            pg('ks2-human-fieldwork-1', 'teach', 'How people use places', {
              tutorLine: 'I am Terra. Human geography is about people: where we live, how we use land and the jobs we do.',
              blocks: [
                p('**Human geography** is about how people use and change places. It includes settlements, land use and economic activity.'),
                table(['Settlement type', 'What it is'], [
                  ['Hamlet', 'A very small group of houses'],
                  ['Village', 'A small settlement with a few services, such as a shop or a school'],
                  ['Town', 'A larger settlement with more shops and services, and often a market'],
                  ['City', 'A very large settlement with many services'],
                ]),
                ul(['**Land use**: what an area is used for, such as housing, shops, factories, farming, parks or transport.', '**Primary** economic activity: taking natural resources from the land or sea, such as farming, fishing and mining.', '**Secondary** economic activity: making things, such as factories producing goods.', '**Tertiary** economic activity: providing services, such as shops, schools, hospitals and transport.']),
                p('Geographers do **fieldwork** to find out about a place. They use maps and atlases, observe carefully, and record what they see with tallies, sketch maps, photographs and questionnaires.'),
                key('On most maps, north is at the top. A map key explains the symbols, and a compass rose shows the directions north, east, south and west.', 'Map skills'),
                tip('When you do fieldwork, record things in the same way each time so your results are fair and easy to compare.', 'Fieldwork tip'),
              ],
            }),
            pg('ks2-human-fieldwork-2', 'example', 'Sorting and surveying', {
              blocks: [
                eg('Is a bakery a primary, secondary or tertiary activity?', ['A bakery makes bread from flour and other ingredients.', 'Making goods in a workshop or factory is a secondary activity.', 'The bread is then sold in a shop, which is a tertiary service.', 'The baking itself is secondary activity.'], 'Secondary activity'),
                eg('How would you record traffic past your school?', ['Choose a safe place to stand with an adult.', 'Decide a time period, such as 10 minutes.', 'Use a tally chart to count cars, buses, bicycles and vans.', 'Present the results in a bar chart.'], 'A tally chart, then a bar chart'),
                tip('Use a sketch map with a key to show what is around you. Mark north with an arrow.', 'Sketch map tip'),
              ],
            }),
            pg('ks2-human-fieldwork-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-human-fieldwork-p1', 'Which settlement is the smallest?', ['City', 'Town', 'Village', 'Hamlet'], 3, 'A hamlet is a very small group of houses, smaller than a village, town or city.'),
                tf('xq-ks2-human-fieldwork-p2', 'On most maps, north is at the top.', true, 'Most maps put north at the top, but always check the compass rose or north arrow.'),
                fill('xq-ks2-human-fieldwork-p3', 'Farming and fishing are examples of [[1]] economic activity.', [['primary']], 'Primary activity takes natural resources from the land or sea, like farming and fishing.'),
              ],
            }),
            pg('ks2-human-fieldwork-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-human-fieldwork-q1', 'Which of these is an example of land use?', ['A housing estate', 'A compass rose', 'A question', 'A rain cloud'], 0, 'Land use is what an area of land is used for. A housing estate is used for homes.'),
                match('xq-ks2-human-fieldwork-q2', 'Match each settlement to its description.', ['Hamlet', 'Town', 'City'], ['A very large settlement with many services', 'A very small group of houses', 'A larger settlement with more shops and services than a village'], [1, 2, 0], 'A hamlet is a very small group of houses, a town is larger than a village with more shops and services, and a city is a very large settlement with many services.'),
                multi('xq-ks2-human-fieldwork-q3', 'Which tools might you use in geography fieldwork?', ['A tally chart', 'A sketch map', 'A questionnaire', 'A stethoscope'], [0, 1, 2], 'Tally charts, sketch maps and questionnaires help you record information in fieldwork. A stethoscope is used by doctors.'),
              ],
              blocks: [key('Settlements range from hamlets to cities. Land use and jobs can be sorted into groups, and fieldwork uses maps, tallies and other methods to record what a place is like.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Human geography and fieldwork',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-human-fieldwork-c1', 'A shop is an example of which type of economic activity?', ['Primary', 'Secondary', 'Tertiary', 'None'], 2, 'A shop provides a service to customers, so it is a tertiary activity.'),
          tf('xq-ks2-human-fieldwork-c2', 'A map key explains what the symbols on a map mean.', true, 'The key, or legend, tells you what each symbol on the map stands for.'),
          fill('xq-ks2-human-fieldwork-c3', 'A factory that makes cars is an example of [[1]] economic activity.', [['secondary']], 'Making goods in a factory is a secondary activity.'),
          match('xq-ks2-human-fieldwork-c4', 'Match each word to its meaning.', ['Land use', 'Fieldwork', 'Settlement'], ['A place where people live', 'What an area is used for', 'Finding out about a place by observing and recording'], [1, 2, 0], 'Land use is what an area is used for, fieldwork is observing and recording in a place, and a settlement is a place where people live.'),
        ],
      },
      booster: [
        mcq('xq-ks2-human-fieldwork-b1', 'Which direction is opposite to north?', ['East', 'West', 'South', 'Up'], 2, 'South is the opposite direction to north on a compass.'),
        fill('xq-ks2-human-fieldwork-b2', 'Taking resources from the land or sea, such as mining, is [[1]] economic activity.', [['primary']], 'Mining takes a natural resource from the land, so it is primary activity.'),
      ],
    },
  },

  /* ---------------------------- KS2 Computing ---------------------------- */
  {
    courseId: 'eng-ks2-computing',
    topic: {
      id: 'ks2-programming',
      title: 'Algorithms and programming',
      strand: 'Programming',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Plan algorithms with sequence, selection and repetition, then test and debug simple programs.',
      objectives: [
        'Design, write and debug programs that accomplish specific goals.',
        'Use sequence, selection and repetition in programs.',
      ],
      lessons: [
        {
          id: 'xl-ks2-programming',
          title: 'Giving computers clear instructions',
          subtitle: 'Algorithms, sequence, selection, repetition and debugging',
          objective: 'Write and debug a simple algorithm using sequence, selection and repetition.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Algorithm', meaning: 'A set of clear steps for getting a job done.' },
            { term: 'Selection', meaning: 'Choosing what to do using an if … then … else instruction.' },
            { term: 'Debug', meaning: 'Find and fix mistakes in a program.' },
          ],
          flashcards: [
            fc('What are the three main building blocks of a program?', 'Sequence, selection and repetition.'),
            fc('What is a bug?', 'A mistake in a program.'),
          ],
          pages: [
            pg('ks2-programming-1', 'teach', 'Steps a computer can follow', {
              tutorLine: 'I am Byte. Computers follow instructions exactly, so today we learn how to give them clear steps.',
              blocks: [
                p('An **algorithm** is a set of clear steps for getting a job done. A **program** is an algorithm written in a language a computer can follow. Computers follow instructions exactly, so the steps must be in the right order.'),
                ul(['**Sequence**: instructions in order, one after another.', '**Selection**: choosing what to do using an if … then … else instruction.', '**Repetition**: repeating instructions using a loop, such as repeat 4 times.', '**Input**: data going into the program. **Output**: the result the program shows or does.']),
                p('A **bug** is a mistake in a program. **Debugging** means finding the bug and fixing it. You can debug by reading your code carefully, testing small parts and checking what happens after each change.'),
                key('Good programs are planned before they are written. Break a big task into smaller steps, then test each step.', 'Plan first'),
                tip('A common mistake is putting steps in the wrong order. A computer will not guess what you meant, so it will do exactly what you wrote.', 'Watch out'),
              ],
            }),
            pg('ks2-programming-2', 'example', 'Writing and debugging an algorithm', {
              blocks: [
                eg('Write an algorithm to draw a square with a turtle.', ['Start at a corner.', 'Repeat 4 times: move forward 10 steps, then turn right 90 degrees.', 'After four repeats the turtle is back where it started.', 'Test it: if the shape is not closed, check the number of repeats and the angle.'], 'Repeat 4 times: move forward, turn right 90°'),
                eg('A program should say "Well done" when a score is over 10. How does selection help?', ['Use an if … then … instruction.', 'If the score is over 10, then output "Well done".', 'Otherwise, do nothing and carry on.', 'The program chooses which path to take based on the score.'], 'If score > 10 then say Well done'),
                tip('If your turtle draws the wrong shape, test one step at a time. Good debuggers change one thing, then test again.', 'Debugging tip'),
              ],
            }),
            pg('ks2-programming-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-programming-p1', 'What is an algorithm?', ['A set of clear steps to finish a task', 'A type of computer screen', 'A mistake in a program', 'A kind of keyboard'], 0, 'An algorithm is a set of clear steps for getting a job done.'),
                tf('xq-ks2-programming-p2', 'Selection means choosing between different paths using if … then … else.', true, 'Selection lets a program choose what to do next by checking a condition with if … then … else.'),
                fill('xq-ks2-programming-p3', 'A mistake in a program is called a [[1]].', [['bug']], 'A bug is a mistake in a program, and finding and fixing it is called debugging.'),
              ],
            }),
            pg('ks2-programming-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-programming-q1', 'Which instruction repeats steps?', ['A sequence', 'A loop', 'A bug', 'An input'], 1, 'A loop repeats instructions, for example "repeat 4 times".'),
                order('xq-ks2-programming-q2', 'Put the steps in order to draw a square in a turtle program.', ['Turn right 90 degrees', 'Repeat 4 times', 'Move forward 10 steps'], [1, 2, 0], 'The loop comes first, then inside it the turtle moves forward and turns right 90 degrees.'),
                match('xq-ks2-programming-q3', 'Match each term to its meaning.', ['Bug', 'Debug', 'Sequence'], ['Finding and fixing mistakes', 'Instructions in order', 'A mistake in a program'], [2, 0, 1], 'A bug is a mistake, debugging is finding and fixing it, and sequence means instructions in order.'),
              ],
              blocks: [key('Programs use sequence, selection and repetition. Clear steps and careful testing help you find and fix bugs.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Algorithms and programming',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-programming-c1', 'In "if score > 10 then say well done", what is this an example of?', ['Repetition', 'Selection', 'A bug', 'An output'], 1, 'The if … then instruction chooses what to do based on a condition, which is selection.'),
          tf('xq-ks2-programming-c2', 'Computers follow instructions exactly as they are written.', true, 'Computers do not guess. They follow the instructions exactly, even when there is a mistake.'),
          fill('xq-ks2-programming-c3', 'Repeating instructions many times is called [[1]].', [['repetition', 'iteration', 'a loop', 'looping']], 'Repetition means doing the same instructions again and again, usually with a loop.'),
          order('xq-ks2-programming-c4', 'Put these steps in order to make a jam sandwich algorithm.', ['Spread the jam on the bread', 'Get two slices of bread', 'Put the slices together'], [1, 0, 2], 'First get the bread, then spread the jam, then put the slices together.'),
        ],
      },
      booster: [
        mcq('xq-ks2-programming-b1', 'What is the output of a program?', ['The result it shows or does', 'The mistake in the code', 'The steps in order', 'The person who wrote it'], 0, 'Output is the result that the program shows or does, such as text on the screen or a movement.'),
        tf('xq-ks2-programming-b2', 'A loop is used to repeat instructions.', true, 'A loop repeats instructions, for example "repeat 4 times".'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-computing',
    topic: {
      id: 'ks2-data',
      title: 'Data and information',
      strand: 'Data',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Collect data, organise it in tables and charts, read pictograms and bar charts, and understand records in a database.',
      objectives: ['Collect, organise and present data using tables, charts and databases.'],
      lessons: [
        {
          id: 'xl-ks2-data',
          title: 'Turning data into information',
          subtitle: 'Tables, pictograms, bar charts and databases',
          objective: 'Organise data in a table or chart, read a pictogram or bar chart using its key or scale, and explain what a database record is.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Data', meaning: 'Facts or information we collect, such as numbers or answers.' },
            { term: 'Pictogram', meaning: 'A chart where pictures stand for amounts, explained by a key.' },
            { term: 'Database', meaning: 'An organised store of data that can be searched and sorted.' },
          ],
          flashcards: [
            fc('In a pictogram, one star stands for 5 children. What do 4 stars show?', '20 children.'),
            fc('What is a record in a database?', 'One complete set of information about one thing, made of fields.'),
          ],
          pages: [
            pg('ks2-data-1', 'teach', 'Collect, organise, present', {
              tutorLine: 'I am Byte. Data is all around us. Let us learn how to organise it so it tells us something useful.',
              blocks: [
                p('**Data** is a collection of facts or information. We collect data by counting or asking questions, such as how many children walk to school. **Information** is data that has been organised so it is useful.'),
                p('Tables, tally charts, pictograms and bar charts help us organise and present data. In a **table**, data is arranged in rows and columns. In a **pictogram**, a picture stands for a set number of items, shown in a key.'),
                ul(['**Tally marks** are drawn in groups of five to count quickly.', 'A **bar chart** uses bars to show amounts. Taller bars mean bigger numbers.', 'The **axis** labels and title tell you what the chart shows.', '**Databases** store data in records, and each record has fields such as name or score.']),
                key('Always read the key or scale first. If one picture stands for 2 children, then 3 pictures show 6 children.', 'Read the key'),
                tip('A common mistake is to read the bars without checking the scale. Check the numbers on the axis first.', 'Watch out'),
              ],
            }),
            pg('ks2-data-2', 'example', 'Reading charts', {
              blocks: [
                eg('A tally shows four lines with a fifth line across. How many is that?', ['Each line is one.', 'Four lines plus one across makes five.', 'Tally marks are grouped in fives so you can count quickly.'], '5'),
                eg('In a bar chart, apples have a bar at 6 and bananas have a bar at 4. How many more chose apples?', ['Read the bar for apples: 6.', 'Read the bar for bananas: 4.', 'Subtract: 6 − 4 = 2.'], '2 more children'),
                tip('Give every chart a title and label both axes so other people can understand it.', 'Clear charts'),
              ],
            }),
            pg('ks2-data-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-data-p1', 'In a pictogram, one star stands for 5 children. How many children do 3 stars show?', ['8', '10', '15', '53'], 2, 'Each star stands for 5 children, so 3 stars show 3 × 5 = 15 children.'),
                tf('xq-ks2-data-p2', 'A database can store many records.', true, 'A database is an organised store of data, and it can hold many records that you can search and sort.'),
                fill('xq-ks2-data-p3', 'In a table, data is arranged in rows and [[1]].', [['columns']], 'A table arranges data in rows and columns.'),
              ],
            }),
            pg('ks2-data-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-data-q1', 'Which chart uses bars to show amounts?', ['A pictogram', 'A bar chart', 'A tally', 'A database'], 1, 'A bar chart uses bars to show amounts, and the height of each bar tells you the value.'),
                order('xq-ks2-data-q2', 'Put these steps for making a bar chart in order.', ['Colour the bars to the right height', 'Draw and label the axes', 'Choose a title and check the scale'], [1, 0, 2], 'First draw and label the axes, then colour the bars to the right height, then add a title and check the scale.'),
                match('xq-ks2-data-q3', 'Match each term to its meaning.', ['Data', 'Record', 'Field'], ['One part of a record, such as a name', 'Facts or information we collect', 'One complete set of information about one thing'], [1, 2, 0], 'Data is the facts we collect, a record is all the information about one thing, and a field is one part of a record.'),
              ],
              blocks: [key('Data becomes useful information when it is organised in tables, charts and databases. Always read the key and scale carefully.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Data and information',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-data-c1', 'What is the first thing to check when reading a bar chart?', ['The colour of the bars', 'The scale on the axis', 'The name of the person who drew it', 'The size of the paper'], 1, 'The scale on the axis tells you how much each step on the axis is worth, so check it first.'),
          tf('xq-ks2-data-c2', 'In a pictogram, each picture always stands for one item.', false, 'The key tells you how many items each picture stands for. One picture could stand for 2, 5 or 10 items.'),
          fill('xq-ks2-data-c3', 'A collection of facts we have gathered is called [[1]].', [['data']], 'Data is a collection of facts or information we have gathered.'),
          num('xq-ks2-data-c4', 'A class of 10 children voted for fruit. 4 chose apple, 3 chose banana and the rest chose orange. How many chose orange?', 3, '4 + 3 = 7 children chose apple or banana. 10 − 7 = 3 children chose orange.', { unit: 'children', hint: 'Add the apple and banana votes, then subtract from 10.' }),
        ],
      },
      booster: [
        mcq('xq-ks2-data-b1', 'What does a database store?', ['Only pictures', 'Records of information', 'Only numbers', 'Nothing'], 1, 'A database stores records of information, which can be searched and sorted.'),
        fill('xq-ks2-data-b2', 'In a bar chart, a taller bar shows a [[1]] number.', [['bigger', 'larger', 'higher', 'greater']], 'A taller bar shows a bigger number on the scale.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-computing',
    topic: {
      id: 'ks2-networks',
      title: 'Computer networks and the internet',
      strand: 'Networks',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Find out how networks connect devices, how the internet carries data in packets, and how the World Wide Web uses it.',
      objectives: ['Understand how networks work and how the internet provides services such as the web.'],
      lessons: [
        {
          id: 'xl-ks2-networks',
          title: 'How computers talk to each other',
          subtitle: 'Networks, packets and the World Wide Web',
          objective: 'Explain what a network and the internet are, and describe the jobs of routers, servers, packets, browsers and URLs.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Network', meaning: 'A group of computers and devices joined together to share data and resources.' },
            { term: 'Server', meaning: 'A computer that stores and shares data, such as web pages, for other computers.' },
            { term: 'URL', meaning: 'The address of a web page.' },
          ],
          flashcards: [
            fc('What does a router do?', 'It connects a home or school network to the internet.'),
            fc('Are the internet and the World Wide Web the same thing?', 'No. The internet is the network; the web is one service that runs on it.'),
          ],
          pages: [
            pg('ks2-networks-1', 'teach', 'Joined-up computers', {
              tutorLine: 'I am Byte. Let us find out what really happens when you open a web page.',
              blocks: [
                p('A **computer network** is a group of computers and other devices joined together so they can share information and resources, such as printers or files.'),
                p('The **internet** is a huge network of networks that connects computers all over the world. The **World Wide Web** is one service that runs on the internet: a collection of web pages linked by hyperlinks. People use a **web browser** to view web pages.'),
                ul(['A **router** connects a home or school network to the internet.', 'A **server** is a computer that stores and shares data, such as web pages, for other computers.', 'Devices can connect by cable or wirelessly, for example with **Wi-Fi**.', 'Data is broken into small pieces called **packets** that travel across the network and are put back together at the end.', 'Every web page has an address called a **URL**.']),
                key('The internet and the World Wide Web are not the same thing. The internet is the network; the web is one service that uses it.', 'Important difference'),
                tip('Email, video calls and online games also use the internet. They are not part of the World Wide Web.', 'More services'),
              ],
            }),
            pg('ks2-networks-2', 'example', 'What happens when you open a web page?', {
              blocks: [
                eg('You type a URL and press Enter. What happens next?', ['The browser asks the network for the page at that URL.', 'The request travels through your router and across the internet.', 'It reaches a server that stores the web page.', 'The page is sent back in packets, and the browser puts them together and shows the page.'], 'The browser fetches the page from a server'),
                eg('Why is the web not the same as the internet?', ['The internet is the physical network of connected computers.', 'The web is a set of linked pages that uses that network.', 'Email and video calls also use the internet but are not web pages.'], 'The web is one service on the internet'),
                tip('A common mistake is to say "the internet" when you mean the World Wide Web. Remember: the internet is bigger.', 'Watch out'),
              ],
            }),
            pg('ks2-networks-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-networks-p1', 'What is the internet?', ['A single web page', 'A global network of connected computers', 'A kind of printer', 'A web browser'], 1, 'The internet is a huge network of networks that connects computers all over the world.'),
                tf('xq-ks2-networks-p2', 'A router connects a home network to the internet.', true, 'The router links the devices in a home or school network to the internet.'),
                fill('xq-ks2-networks-p3', 'Web pages are joined together by [[1]].', [['hyperlinks', 'links']], 'Hyperlinks, often just called links, connect one web page to another.'),
              ],
            }),
            pg('ks2-networks-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-networks-q1', 'Which device stores web pages for other computers to view?', ['A server', 'A keyboard', 'A mouse', 'A printer'], 0, 'A server stores and shares data, such as web pages, for other computers to view.'),
                match('xq-ks2-networks-q2', 'Match each term to its meaning.', ['Browser', 'URL', 'Packet'], ['The address of a web page', 'A small piece of data sent across a network', 'A program used to view web pages'], [2, 0, 1], 'A browser is a program that views web pages, a URL is a web page’s address, and a packet is a small piece of data sent across a network.'),
                multi('xq-ks2-networks-q3', 'Which of these are services that use the internet?', ['Sending email', 'Making a video call', 'Viewing a web page', 'Writing with a pencil'], [0, 1, 2], 'Email, video calls and web pages all use the internet. Writing with a pencil does not.'),
              ],
              blocks: [key('Networks connect devices so they can share data. The internet is the global network, and the World Wide Web is one service that runs on it.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Computer networks and the internet',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-networks-c1', 'What is the World Wide Web?', ['The same thing as the internet', 'A collection of linked web pages that uses the internet', 'A type of computer', 'A wireless cable'], 1, 'The World Wide Web is a collection of web pages linked by hyperlinks, and it runs on the internet.'),
          tf('xq-ks2-networks-c2', 'A server can store files for other computers to use.', true, 'A server is a computer that stores and shares data, such as files and web pages, for other computers.'),
          fill('xq-ks2-networks-c3', 'A home network connects to the internet through a [[1]].', [['router']], 'The router connects a home or school network to the internet.'),
          match('xq-ks2-networks-c4', 'Match each item to what it uses or is.', ['Wireless connection', 'Wired connection', 'Browser'], ['A program on your device', 'A cable', 'Wi-Fi'], [2, 1, 0], 'A wireless connection uses Wi-Fi, a wired connection uses a cable, and a browser is a program on your device.'),
        ],
      },
      booster: [
        mcq('xq-ks2-networks-b1', 'What do we call a computer that stores and shares data for other computers?', ['A browser', 'A server', 'A packet', 'A hyperlink'], 1, 'A server stores and shares data for other computers.'),
        tf('xq-ks2-networks-b2', 'Data travels across networks in small pieces called packets.', true, 'Data is split into small packets that travel across the network and are put back together at the end.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-computing',
    topic: {
      id: 'ks2-safety',
      title: 'Online safety',
      strand: 'Online safety',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Keep personal information private, use strong passwords, act kindly online and know how to get help when something worries you.',
      objectives: [
        'Use technology safely, respectfully and responsibly.',
        'Recognise acceptable and unacceptable online behaviour.',
      ],
      lessons: [
        {
          id: 'xl-ks2-safety',
          title: 'Safe, kind and smart online',
          subtitle: 'Privacy, passwords, kindness and getting help',
          objective: 'Explain how to keep personal information safe, choose strong passwords, respond to unkind behaviour online and get help from a trusted adult.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Personal information', meaning: 'Facts about you, such as your full name, address, school or phone number.' },
            { term: 'Report', meaning: 'Tell an app, game or website about behaviour that breaks its rules.' },
            { term: 'Trusted adult', meaning: 'A grown-up you can rely on, such as a parent, carer or teacher.' },
          ],
          flashcards: [
            fc('Name three things you should keep private online.', 'Your full name, home address, school, phone number, passwords and photos.'),
            fc('What should you do if someone is unkind to you online?', 'Do not reply. Save the evidence, block and report, and tell a trusted adult.'),
          ],
          pages: [
            pg('ks2-safety-1', 'teach', 'Staying safe and kind online', {
              tutorLine: 'I am Byte. The internet is great for learning and fun, and these rules help you enjoy it safely.',
              blocks: [
                p('Being safe online means protecting your **personal information**, being kind to others and asking for help when something worries you.'),
                ul(['**Personal information** includes your full name, home address, school, phone number, passwords and photos. Keep it private.', 'A **strong password** is long and hard to guess. Use different passwords for different sites and never share them, except with a trusted adult.', 'Be kind online. Do not send mean messages or share embarrassing pictures of others.', 'If someone is unkind online, do not reply. Save the evidence, block and report, and tell a trusted adult.', 'Not everything online is true. Check information in more than one place.', 'Never agree to meet someone you only know online. Tell a trusted adult.']),
                key('A trusted adult can be a parent, carer or teacher. Tell them straight away if something online makes you feel worried, scared or upset.', 'Get help'),
                tip('If you make a mistake online, tell a trusted adult quickly. They can help you fix the problem.', 'No secrets'),
              ],
            }),
            pg('ks2-safety-2', 'example', 'What would you do?', {
              blocks: [
                eg('A stranger in a game asks where you go to school.', ['Do not answer the question.', 'Do not share any personal information.', 'Tell a trusted adult what happened.', 'Use the game’s block and report buttons if needed.'], 'Keep it private and tell a trusted adult'),
                eg('Someone posts a mean comment about your friend.', ['Do not reply with another mean comment.', 'Save a screenshot of the comment as evidence.', 'Report the comment to the website or app.', 'Support your friend and tell a trusted adult.'], 'Do not reply, report it and get help'),
                tip('Strong passwords use a mix of letters, numbers and symbols, and they are long. Never use your name or "password".', 'Password tip'),
              ],
            }),
            pg('ks2-safety-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-safety-p1', 'Which of these should you keep private online?', ['Your favourite colour', 'Your home address', 'Your favourite animal', 'The name of a book you like'], 1, 'Your home address is personal information, so keep it private online.'),
                tf('xq-ks2-safety-p2', 'You should tell a trusted adult if someone sends you unkind messages online.', true, 'Telling a trusted adult helps you deal with unkind messages and keeps you safe.'),
                fill('xq-ks2-safety-p3', 'A password should be long and hard to [[1]].', [['guess']], 'A strong password is long and hard for other people to guess.'),
              ],
            }),
            pg('ks2-safety-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-safety-q1', 'What should you do first if someone is unkind to you in an online game?', ['Send an unkind message back', 'Do not reply, then tell a trusted adult', 'Share your password with them', 'Delete the game forever'], 1, 'Do not reply to unkind messages. Save the evidence, report it and tell a trusted adult.'),
                multi('xq-ks2-safety-q2', 'Which of these are good online safety habits?', ['Using different passwords for different sites', 'Checking information in more than one place', 'Sharing your home address in a chat', 'Telling a trusted adult if something worries you'], [0, 1, 3], 'Different passwords, checking information and telling a trusted adult all keep you safe. Never share your home address in a chat.'),
                match('xq-ks2-safety-q3', 'Match each situation to the safest action.', ['A stranger online asks to meet you', 'Someone posts an unkind comment about you', 'A website asks for your bank details'], ['Report it and tell a trusted adult', 'Close the page and tell a trusted adult', 'Say no, do not go, and tell a trusted adult'], [2, 0, 1], 'Never meet someone you only know online, report unkind comments, and close any page that asks for bank details without telling an adult.'),
              ],
              blocks: [key('Keep personal information private, use strong passwords, be kind, check what you read and always tell a trusted adult when something worries you.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Online safety',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-safety-c1', 'Which password is the strongest?', ['password', '1234', 'Blue7Kite!Sun42', 'your name'], 2, 'A strong password is long and mixes letters, numbers and symbols, so Blue7Kite!Sun42 is the strongest.'),
          tf('xq-ks2-safety-c2', 'Everything you read online is true.', false, 'Anyone can put information online, so check facts in more than one reliable place.'),
          fill('xq-ks2-safety-c3', 'If someone online makes you feel unsafe, tell a [[1]] adult.', [['trusted', 'safe']], 'Tell a trusted adult, such as a parent, carer or teacher, straight away.'),
          match('xq-ks2-safety-c4', 'Match each word to its meaning.', ['Personal information', 'Report', 'Block'], ['Stop a user from contacting you', 'Facts about you such as your address', 'Tell the app or website about bad behaviour'], [1, 2, 0], 'Personal information is facts about you, reporting means telling the app about bad behaviour, and blocking stops a user from contacting you.'),
        ],
      },
      booster: [
        mcq('xq-ks2-safety-b1', 'What should you do before sharing a photo of a friend?', ['Share it straight away', 'Ask your friend and a trusted adult first', 'Post your friend’s address too', 'Share your password'], 1, 'Ask your friend and a trusted adult before sharing a photo of someone else.'),
        tf('xq-ks2-safety-b2', 'It is safe to meet someone in person that you only know from an online game.', false, 'Never agree to meet someone you only know online. Tell a trusted adult if someone asks you to.'),
      ],
    },
  },

  /* ----------------------------- KS2 Art & Design ----------------------------- */
  {
    courseId: 'eng-ks2-art',
    topic: {
      id: 'ks2-art-techniques',
      title: 'Creating and techniques',
      strand: 'Creating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Use a sketchbook to record ideas, build drawing and colour-mixing skills, and try sculpture, printing and collage.',
      objectives: [
        'Create sketch books to record observations and develop ideas.',
        'Improve mastery of drawing, painting and sculpture techniques.',
      ],
      lessons: [
        {
          id: 'xl-ks2-art-techniques',
          title: 'Skills in the art room',
          subtitle: 'Sketchbooks, drawing, painting and sculpture',
          objective: 'Describe how artists use sketchbooks and use drawing, colour mixing, sculpture, printing and collage techniques.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Sketchbook', meaning: 'A book where artists record what they see and try out ideas.' },
            { term: 'Tone', meaning: 'How light or dark something is.' },
            { term: 'Tint', meaning: 'A lighter colour made by adding white to a colour.' },
          ],
          flashcards: [
            fc('Which two primary colours make green?', 'Yellow and blue.'),
            fc('What is hatching?', 'Drawing close parallel lines to build tone.'),
          ],
          pages: [
            pg('ks2-art-techniques-1', 'teach', 'Tools and techniques', {
              tutorLine: 'I am Pixel. Every artist practises skills, and a sketchbook is the perfect place to try them.',
              blocks: [
                p('Artists use **sketchbooks** to record what they see, try out ideas and plan a piece of artwork. Filling a sketchbook with experiments helps you improve.'),
                p('Drawing skills include line, shape, **tone** and texture. Tone means how light or dark something is. You can build tone with shading, **hatching** (close parallel lines) or **cross-hatching** (lines crossing over each other).'),
                table(['Colour mixing', 'Result'], [
                  ['Red + yellow', 'Orange'],
                  ['Yellow + blue', 'Green'],
                  ['Red + blue', 'Purple'],
                  ['Add white', 'A tint (lighter)'],
                  ['Add black', 'A shade (darker)'],
                ]),
                ul(['**Painting**: mix colours carefully, try different brushes and layer paint when it is dry.', '**Sculpture**: shape materials such as clay, or join materials safely. Score and slip clay to join two pieces.', '**Printing**: make a printing block and press it onto paper to repeat a pattern.', '**Collage**: arrange and glue pieces of paper or fabric to create a picture.']),
                key('The primary colours are red, yellow and blue. Mixing two primary colours makes a secondary colour: orange, green or purple.', 'Colour facts'),
                tip('Do not mix too many colours at once, or the result turns muddy brown. Rinse your brush between colours.', 'Mixing tip'),
              ],
            }),
            pg('ks2-art-techniques-2', 'example', 'Practising in a sketchbook', {
              blocks: [
                eg('How would you make a green leaf look realistic?', ['Mix yellow and blue to make green.', 'Add a little white to make a lighter tint for the bright side.', 'Add a little black or more blue for a darker shade.', 'Use cross-hatching to build shadow under the leaf.'], 'Mix green, then add tints and shades and shade with hatching'),
                eg('You want to join two pieces of clay. What should you do?', ['Scratch the joining surfaces, called scoring.', 'Add a little water or slip to make the surfaces sticky.', 'Press the pieces together firmly and smooth the join.', 'Leave the model to dry.'], 'Score, slip, press together and smooth'),
                tip('Keep your sketchbook experiments safe. Try the same object three times with different materials, such as pencil, charcoal and print.', 'Sketchbook idea'),
              ],
            }),
            pg('ks2-art-techniques-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-art-techniques-p1', 'Which two colours mix to make green?', ['Red and yellow', 'Yellow and blue', 'Red and blue', 'Black and white'], 1, 'Yellow and blue are primary colours, and mixing them makes green.'),
                tf('xq-ks2-art-techniques-p2', 'Hatching means drawing close parallel lines to build tone.', true, 'Hatching uses close parallel lines to make an area look darker or lighter.'),
                fill('xq-ks2-art-techniques-p3', 'Adding white to a colour makes a [[1]] of that colour.', [['tint']], 'Adding white makes a lighter version of a colour, called a tint.'),
              ],
            }),
            pg('ks2-art-techniques-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-art-techniques-q1', 'What is a sketchbook used for?', ['Recording observations and trying out ideas', 'Only storing finished paintings', 'Mixing paint only', 'Washing brushes'], 0, 'A sketchbook is for recording observations, practising skills and developing ideas.'),
                match('xq-ks2-art-techniques-q2', 'Match each technique to what it is.', ['Cross-hatching', 'Collage', 'Sculpture'], ['Gluing pieces of paper or fabric to make a picture', 'Making a 3D artwork from materials such as clay', 'Lines crossing over each other to build tone'], [2, 0, 1], 'Cross-hatching uses crossing lines for tone, collage glues pieces of paper or fabric, and sculpture makes a 3D artwork.'),
                multi('xq-ks2-art-techniques-q3', 'Which of these are primary colours?', ['Red', 'Green', 'Yellow', 'Blue'], [0, 2, 3], 'The primary colours are red, yellow and blue. Green is a secondary colour made by mixing yellow and blue.'),
              ],
              blocks: [key('Use a sketchbook to record and try ideas. Build tone in drawing, mix colours from the primaries, and explore sculpture, printing and collage.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Creating and techniques',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-art-techniques-c1', 'Red and blue mixed together make which colour?', ['Green', 'Orange', 'Purple', 'Grey'], 2, 'Red and blue are primary colours, and mixing them makes purple.'),
          tf('xq-ks2-art-techniques-c2', 'Adding black to a colour makes a darker shade.', true, 'Adding black makes a colour darker, which is called a shade.'),
          fill('xq-ks2-art-techniques-c3', 'The lightness or darkness of a colour is called [[1]].', [['tone', 'value']], 'Tone describes how light or dark a colour is.'),
          match('xq-ks2-art-techniques-c4', 'Match each colour to how it is made.', ['Orange', 'Green', 'Purple'], ['Blue + red', 'Yellow + blue', 'Red + yellow'], [2, 1, 0], 'Orange is red + yellow, green is yellow + blue, and purple is red + blue.'),
        ],
      },
      booster: [
        mcq('xq-ks2-art-techniques-b1', 'Which drawing skill shows how light or dark something is?', ['Shape', 'Tone', 'Pattern', 'Line'], 1, 'Tone means how light or dark something is.'),
        tf('xq-ks2-art-techniques-b2', 'You should rinse your brush when changing colours.', true, 'Rinsing your brush stops colours mixing into muddy browns when you change colour.'),
      ],
    },
  },
  {
    courseId: 'eng-ks2-art',
    topic: {
      id: 'ks2-art-greats',
      title: 'Great artists and designers',
      strand: 'Evaluating',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'Meet famous artists, architects and designers, and learn to evaluate creative work with evidence and reasons.',
      objectives: ['Learn about great artists, architects and designers in history and evaluate their work.'],
      lessons: [
        {
          id: 'xl-ks2-art-greats',
          title: 'Artists who changed how we see',
          subtitle: 'Artists, architects, designers and how to evaluate their work',
          objective: 'Name several great artists, architects and designers, describe what they are known for, and evaluate a work of art using evidence and reasons.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Architect', meaning: 'A person who designs buildings.' },
            { term: 'Evaluate', meaning: 'Describe a work and say what works well, giving reasons.' },
            { term: 'Composition', meaning: 'The way the parts of an artwork are arranged.' },
          ],
          flashcards: [
            fc('Who painted The Starry Night and Sunflowers?', 'Vincent van Gogh.'),
            fc('Who designed St Paul’s Cathedral in London?', 'Sir Christopher Wren.'),
          ],
          pages: [
            pg('ks2-art-greats-1', 'teach', 'Names to know', {
              tutorLine: 'I am Pixel. Artists, architects and designers have shaped the world we look at every day.',
              blocks: [
                p('Artists, architects and designers create works that people still study and enjoy. Learning about them helps us describe and evaluate art.'),
                table(['Person', 'Field', 'Famous for'], [
                  ['Vincent van Gogh (Dutch, 1853–1890)', 'Artist', 'Swirling brushwork and vivid colours, for example The Starry Night and Sunflowers'],
                  ['Frida Kahlo (Mexican, 1907–1954)', 'Artist', 'Powerful self-portraits'],
                  ['Andy Warhol (American, 1928–1987)', 'Artist', 'Pop art with repeated images of everyday objects and celebrities'],
                  ['Sir Christopher Wren (English, 1632–1723)', 'Architect', 'St Paul’s Cathedral in London, rebuilt after the Great Fire of London'],
                  ['Antoni Gaudí (Spanish, 1852–1926)', 'Architect', 'Curving buildings such as the Sagrada Família in Barcelona'],
                  ['Zaha Hadid (Iraqi-British, 1950–2016)', 'Architect', 'Flowing, curved modern buildings'],
                  ['William Morris (British, 1834–1896)', 'Designer', 'Repeating patterns for wallpaper, fabrics and books'],
                ]),
                p('When we **evaluate** a work of art, we describe what we see, think about how it was made, and explain what we like or dislike and why.'),
                ul(['**Describe**: colours, shapes, lines, patterns, materials and subjects.', '**Analyse**: how the parts are arranged, such as the composition.', '**Interpret**: what the work might mean or how it makes you feel.', '**Judge**: say what works well and give reasons.']),
                key('Use evidence from the artwork in your evaluation. Instead of "It is nice", say "The bright yellow and swirling blue lines make the sky feel full of movement".', 'Good evaluation'),
                tip('Being able to disagree politely and give reasons is part of evaluating art well.', 'Disagree well'),
              ],
            }),
            pg('ks2-art-greats-2', 'example', 'Evaluating a work of art', {
              blocks: [
                eg('Look at Sunflowers by Vincent van Gogh. How could you evaluate it?', ['Describe: a vase of yellow sunflowers against a yellow background.', 'Analyse: thick, visible brushstrokes give the petals texture.', 'Interpret: the yellow colours feel warm and full of energy.', 'Judge: the thick paint and bold colour make the flowers feel alive.'], 'Bold yellow colour and thick brushstrokes give energy'),
                eg('Why do architects design curved buildings like those of Zaha Hadid?', ['Curves can make a building look as if it is flowing.', 'They can be striking and modern.', 'People evaluate the design by describing the shape and how it fits its site.'], 'To look flowing and modern'),
                tip('Use art words such as colour, shape, line, pattern, texture, tone and composition in your evaluation.', 'Word bank'),
              ],
            }),
            pg('ks2-art-greats-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own.',
              questions: [
                mcq('xq-ks2-art-greats-p1', 'Which artist painted The Starry Night and Sunflowers?', ['Frida Kahlo', 'Vincent van Gogh', 'Andy Warhol', 'William Morris'], 1, 'Vincent van Gogh painted The Starry Night and Sunflowers, with vivid colours and swirling brushwork.'),
                tf('xq-ks2-art-greats-p2', 'Frida Kahlo is well known for her self-portraits.', true, 'Frida Kahlo painted many famous self-portraits.'),
                fill('xq-ks2-art-greats-p3', 'Sir Christopher Wren designed St Paul’s [[1]] in London.', [['cathedral']], 'Sir Christopher Wren designed St Paul’s Cathedral in London.'),
              ],
            }),
            pg('ks2-art-greats-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks2-art-greats-q1', 'What kind of buildings is Zaha Hadid known for?', ['Square wooden huts', 'Curved modern buildings', 'Castles with thick walls', 'Underground tunnels only'], 1, 'Zaha Hadid was famous for flowing, curved modern buildings.'),
                match('xq-ks2-art-greats-q2', 'Match each person to their work.', ['Andy Warhol', 'William Morris', 'Antoni Gaudí'], ['Repeating patterns for wallpaper and fabrics', 'Curving buildings such as the Sagrada Família', 'Pop art with repeated images of everyday objects'], [2, 0, 1], 'Warhol made pop art, Morris designed repeating patterns, and Gaudí designed curving buildings.'),
                multi('xq-ks2-art-greats-q3', 'Which questions help you evaluate a work of art?', ['What colours and shapes can I see?', 'How were the materials used?', 'What do I like and why?', 'How much does the artist weigh?'], [0, 1, 2], 'Describing what you see, how it was made and what you like with reasons are all part of evaluating art. The artist’s weight is not relevant.'),
              ],
              blocks: [key('Great artists, architects and designers each have a style to recognise. Evaluate art by describing it, analysing how it is made and giving reasons for your judgement.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Great artists and designers',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks2-art-greats-c1', 'Which of these did Andy Warhol create?', ['Pop art with repeated images', 'St Paul’s Cathedral', 'The Starry Night', 'Wallpaper patterns'], 0, 'Andy Warhol was famous for pop art, which repeated images of everyday objects and celebrities.'),
          tf('xq-ks2-art-greats-c2', 'William Morris designed repeating patterns for wallpaper and fabrics.', true, 'William Morris was a designer known for repeating patterns for wallpaper, fabrics and books.'),
          fill('xq-ks2-art-greats-c3', 'An [[1]] designs buildings.', [['architect']], 'An architect is a person who designs buildings.'),
          match('xq-ks2-art-greats-c4', 'Match each person to their country.', ['Frida Kahlo', 'Antoni Gaudí', 'Zaha Hadid'], ['Iraq', 'Mexico', 'Spain'], [1, 2, 0], 'Frida Kahlo was Mexican, Antoni Gaudí was Spanish, and Zaha Hadid was born in Iraq and later worked in Britain.'),
        ],
      },
      booster: [
        mcq('xq-ks2-art-greats-b1', 'What is an evaluation of art?', ['A description with reasons about what works and why', 'Only saying whether you like it', 'Copying the artwork exactly', 'Counting the paint tubes'], 0, 'An evaluation describes the artwork and gives reasons for what works well and why.'),
        tf('xq-ks2-art-greats-b2', 'Van Gogh is famous for his vivid colours and swirling brushwork.', true, 'Van Gogh’s paintings are famous for their vivid colours and swirling brushstrokes.'),
      ],
    },
  },
];
