import { eg, fc, fill, key, match, mcq, multi, order, p, pg, REVIEW_DATE, table, tf, tip, ul } from '../builders';
import type { TopicExpansion } from './types';

/** England: GCSE Drama, GCSE Media Studies, A-Level English Language and A-Level English Literature (first lesson per topic). */
export const expE8: TopicExpansion[] = [
  {
    courseId: 'eng-ks4-drama',
    topic: {
      id: 'ks4-drama-understand',
      title: 'Understanding drama',
      strand: 'Understanding drama',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to study a set play and write a confident evaluation of live theatre.',
      objectives: ['Study a set play and live theatre evaluation.'],
      lessons: [
        {
          id: 'xl-ks4-drama-understand',
          title: 'Reading drama for performance',
          subtitle: 'Set plays and live theatre evaluation',
          objective: 'Explain how a set play works on stage and evaluate a live theatre performance with evidence.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Stage directions', meaning: 'The written instructions in a script that tell actors and designers how to move, speak and present the scene.' },
            { term: 'Character motivation', meaning: 'The reasons behind what a character says and does in a scene.' },
            { term: 'Evaluation', meaning: 'A judgement about how well something worked, supported by reasons and evidence.' },
          ],
          flashcards: [
            fc('How does a play script differ from a novel?', 'A script is written to be performed and relies on dialogue and stage directions; a novel is written to be read.'),
            fc('Name three elements of live theatre you can evaluate.', 'Acting, staging and design, plus direction, lighting, sound and costume.'),
          ],
          pages: [
            pg('ks4-drama-understand-1', 'teach', 'From page to stage', {
              tutorLine: 'Hi, I am Nova. Let us look at how a script becomes theatre and how to evaluate a live performance.',
              blocks: [
                p('A **set play** is a play named on your exam paper. You study its plot, characters, themes, language, structure and context, and you also imagine how it works on stage. An examiner wants evidence from the text, not just your opinion.'),
                ul(['Plot and structure: what happens, and why events are ordered this way.', 'Characters: their words, actions, relationships and motivation.', 'Themes and ideas: what the play explores, such as love, power or justice.', 'Context: when the play was written and how that shapes its meaning.', 'Performance choices: voice, movement, staging and design.']),
                key('Always link a point to evidence from the script, then explain the effect on the audience.', 'Evidence and effect'),
                p('A **live theatre evaluation** answers a question about a performance you have seen. Strong answers cover acting, staging, set, costume, lighting and sound, and explain how each choice shaped the audience’s response.'),
                tip('Use the word “because”: “The actor paused before the final line because it made the audience feel the character’s doubt.”', 'Adding analysis'),
              ],
            }),
            pg('ks4-drama-understand-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Analysing how a character feels', ['Read the stage directions around the character’s line.', 'Notice the verbs in the directions, such as “trembles” or “turns away”.', 'Ask what the character wants in this scene.', 'Explain how an actor could show that feeling through voice and movement.'], 'A clear response moves from the text to a performance choice, then to the effect on the audience.'),
                eg('Evaluating a moment you saw', ['Describe the moment in a sentence.', 'Name the element: acting, staging, lighting or sound.', 'Give a detail: a pause, a colour change or a sudden sound.', 'Explain the impact: tension, humour, sympathy or shock.'], 'This four-step pattern works for almost every evaluation question.'),
                tip('Choose two or three precise moments from the performance instead of describing the whole play.', 'Be selective'),
              ],
            }),
            pg('ks4-drama-understand-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks4-drama-understand-p1', 'Which of these is a stage direction?', ['A line spoken by a character', 'A note telling the actor how to move or speak', 'A description of the play on a poster', 'A question asked by the audience'], 1, 'Stage directions are the instructions in the script that tell actors and designers how to present the scene.'),
                tf('xq-ks4-drama-understand-p2', 'A live theatre evaluation should explain how production choices affected the audience.', true, 'Evaluation goes beyond description: it explains the effect of acting, staging and design choices on the audience.'),
                fill('xq-ks4-drama-understand-p3', 'When writing about a set play, a point is stronger when it is supported by [[1]] from the script.', [['evidence', 'quotations', 'quotes', 'examples']], 'Examiners reward answers that use evidence from the script to support each point.'),
              ],
            }),
            pg('ks4-drama-understand-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-drama-understand-q1', 'What does “context” mean when studying a set play?', ['The theatre where you saw the play', 'The historical, social and cultural background that shapes the play', 'The seating plan of the stage', 'The notes at the back of the script only'], 1, 'Context is the background in which a play was written and set, such as its time, place and social attitudes.'),
                order('xq-ks4-drama-understand-q2', 'Put these steps in the best order for writing a theatre evaluation paragraph.', ['Explain the effect on the audience', 'Describe the moment briefly', 'Name the production element used', 'Give a specific detail'], [1, 2, 3, 0], 'A strong paragraph describes the moment, names the element, gives a specific detail and then explains the effect on the audience.'),
                fill('xq-ks4-drama-understand-q3', 'Costume, lighting and sound are all examples of [[1]] choices in a performance.', [['design', 'production', 'technical', 'staging']], 'Costume, lighting, sound and set are design choices that a production team uses to create meaning on stage.'),
              ],
              blocks: [key('Name the technique, give evidence from the script or performance, then explain the effect on the audience.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Understanding drama',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-drama-understand-c1', 'In a play script, what do stage directions describe?', ['The writer’s biography', 'The box office prices', 'How scenes should be staged, acted and designed', 'The audience’s opinions'], 2, 'Stage directions give instructions about staging, acting, movement and design.'),
          tf('xq-ks4-drama-understand-c2', 'When evaluating live theatre, describing what happened is enough without explaining the effect.', false, 'Description alone is not evaluation. You must explain how a choice affected the audience.'),
          match('xq-ks4-drama-understand-c3', 'Match each production role to its main job.', ['Director', 'Set designer', 'Lighting designer'], ['Creates the scenery and props on stage', 'Decides how light shapes mood and focus', 'Guides the actors and shapes the overall production'], [2, 0, 1], 'The director guides the actors and the whole production, the set designer creates the scenery, and the lighting designer uses light to shape mood and focus.'),
          fill('xq-ks4-drama-understand-c4', 'Themes, characters and [[1]] are all key parts of studying a set play.', [['plot', 'structure', 'context']], 'A set play study covers plot, characters, themes, language, structure and context.'),
        ],
      },
      booster: [
        mcq('xq-ks4-drama-understand-b1', 'Which sentence is the best example of evaluation?', ['The lights went blue.', 'The blue lighting made the final scene feel cold and lonely.', 'The play has two acts.', 'I sat in row F.'], 1, 'Evaluation explains the effect of a production choice, not just what happened.'),
        fill('xq-ks4-drama-understand-b2', 'A script is written to be [[1]] on stage.', [['performed', 'staged', 'acted']], 'Scripts are written for performance, unlike novels, which are written to be read.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-drama',
    topic: {
      id: 'ks4-drama-devising',
      title: 'Devising drama',
      strand: 'Devising',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to build original theatre from a stimulus, rehearse it and evaluate your own performance.',
      objectives: ['Devise and perform original drama and evaluate your own work.'],
      lessons: [
        {
          id: 'xl-ks4-drama-devising',
          title: 'Devising from a stimulus',
          subtitle: 'Creating and evaluating original drama',
          objective: 'Explain how to devise original drama from a stimulus and evaluate your own work honestly.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Stimulus', meaning: 'The starting point for devising, such as an image, object, poem, news story or piece of music.' },
            { term: 'Improvisation', meaning: 'Acting without a written script to explore ideas and scenes.' },
            { term: 'Evaluation', meaning: 'A reasoned judgement on what worked, what did not and what to improve.' },
          ],
          flashcards: [
            fc('What is a stimulus in drama?', 'A starting point that sparks ideas for original drama.'),
            fc('Name two rehearsal techniques used when devising.', 'Hot seating and improvisation, also still images, thought tracking and role-on-the-wall.'),
          ],
          pages: [
            pg('ks4-drama-devising-1', 'teach', 'Starting with a spark', {
              tutorLine: 'Hello, I am Nova. Let us plan how a group turns a stimulus into original theatre.',
              blocks: [
                p('**Devising** means creating original drama rather than performing a published script. A group starts with a **stimulus** and builds a piece through discussion, research, improvisation and rehearsal.'),
                ul(['Choose a stimulus that interests the group and allows for varied ideas.', 'Research the theme so the drama feels truthful.', 'Explore ideas with improvisation and record useful moments.', 'Select and structure the best material into a clear piece of theatre.', 'Refine with conventions such as still images, narration, slow motion or physical theatre.']),
                key('A devised piece needs a clear intention: what do you want the audience to think or feel?', 'Intention'),
                p('**Evaluation** is a marked part of coursework in many GCSE courses. A strong evaluation explains the process, analyses choices, gives evidence such as rehearsal examples and audience feedback, and sets targets for improvement.'),
                tip('Keep notes at every rehearsal: what you tried, what changed and why.', 'A simple habit'),
              ],
            }),
            pg('ks4-drama-devising-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Turning a stimulus into a scene', ['Look at a photograph of an empty train station.', 'Discuss ideas: waiting, leaving, saying goodbye.', 'Improvise a short scene between two people saying goodbye.', 'Pick the moment of greatest tension and rehearse it first as a still image, then as a scene.'], 'The final piece grew directly from the stimulus.'),
                eg('Writing an evaluation paragraph', ['State what your group wanted the audience to feel.', 'Describe one devising choice, such as using slow motion.', 'Explain how you developed it in rehearsal.', 'Assess its impact, using audience feedback where possible.', 'Set a specific target for next time.'], 'This structure turns an opinion into a well-evidenced evaluation.'),
                tip('Name the rehearsal technique you used, such as hot seating, and say what it helped the group discover.', 'Be specific'),
              ],
            }),
            pg('ks4-drama-devising-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks4-drama-devising-p1', 'What is a stimulus in drama devising?', ['A published play script', 'A starting point that sparks ideas for original drama', 'A type of stage lighting', 'A ticket for the theatre'], 1, 'A stimulus is the starting point for devising, such as an image, object, poem or news story.'),
                tf('xq-ks4-drama-devising-p2', 'Evaluation of devised work should include what you would improve next time.', true, 'Strong evaluation looks forward as well as back: it sets specific targets for improvement.'),
                fill('xq-ks4-drama-devising-p3', 'In devising, ideas are explored through [[1]], where performers act without a written script.', [['improvisation', 'improvisations']], 'Improvisation lets a group try out ideas and scenes without a written script.'),
              ],
            }),
            pg('ks4-drama-devising-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-drama-devising-q1', 'Which is the best example of a specific target in a drama evaluation?', ['Our piece was good.', 'We should practise more.', 'We will use clearer projection so every audience member can hear the dialogue.', 'The audience liked it.'], 2, 'A specific target says exactly what will be improved and why, so it can be acted on in the next rehearsal.'),
                order('xq-ks4-drama-devising-q2', 'Put the devising process into a sensible order.', ['Rehearse and refine the piece', 'Explore ideas through improvisation', 'Choose and research a stimulus', 'Select and structure the material'], [2, 1, 3, 0], 'A group starts with a stimulus, explores ideas through improvisation, selects and structures the best material, then rehearses and refines it.'),
                fill('xq-ks4-drama-devising-q3', 'A piece of devised drama should have a clear [[1]]: the effect it wants to have on the audience.', [['intention', 'purpose', 'aim', 'message']], 'A clear intention explains what the group wants the audience to think or feel.'),
              ],
              blocks: [key('Devising moves from stimulus to research, improvisation, selection, rehearsal and evaluation. Evidence from rehearsals makes evaluation strong.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Devising drama',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-drama-devising-c1', 'Which of these is NOT a useful source for a drama stimulus?', ['A newspaper article', 'A poem', 'A piece of music', 'A blank exam paper'], 3, 'Stimuli are sources that spark ideas. A blank exam paper gives the group nothing to explore.'),
          tf('xq-ks4-drama-devising-c2', 'Devised drama must always be performed from an existing published script.', false, 'Devised drama is original work created by the group; a published script is used for scripted performance instead.'),
          match('xq-ks4-drama-devising-c3', 'Match each devising activity to its purpose.', ['Improvisation', 'Research', 'Rehearsal'], ['Makes the drama more accurate and truthful', 'Explores ideas and scenes without a script', 'Refines the piece so it is ready for an audience'], [1, 0, 2], 'Improvisation explores ideas without a script, research makes the drama truthful, and rehearsal refines the piece for performance.'),
          multi('xq-ks4-drama-devising-c4', 'Which two are good evidence to include in a drama evaluation?', ['What you did in rehearsal', 'The price of the theatre ticket', 'Audience feedback', 'Another group’s teacher’s opinion'], [0, 2], 'Rehearsal examples and audience feedback are direct evidence about your own process and its impact.'),
        ],
      },
      booster: [
        mcq('xq-ks4-drama-devising-b1', 'What does “devising” mean in drama?', ['Performing a script exactly as written', 'Creating original drama from ideas and exploration', 'Reading a play silently', 'Designing a poster'], 1, 'Devising is creating original drama through exploration, improvisation and rehearsal.'),
        tf('xq-ks4-drama-devising-b2', 'Keeping notes during rehearsal helps you write a detailed evaluation later.', true, 'Rehearsal notes give you specific examples to analyse in your evaluation.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-drama',
    topic: {
      id: 'ks4-drama-texts',
      title: 'Texts in practice',
      strand: 'Performing texts',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to perform extracts from plays by using voice, movement, space and theatrical conventions.',
      objectives: ['Perform extracts from plays and explore theatrical conventions.'],
      lessons: [
        {
          id: 'xl-ks4-drama-texts',
          title: 'Bringing a script to life',
          subtitle: 'Performing extracts and using conventions',
          objective: 'Explain how voice, movement and stage conventions bring a script extract to life.',
          minutes: 8,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Blocking', meaning: 'The planned movements and positions of actors on stage.' },
            { term: 'Monologue', meaning: 'A long speech by one character, usually revealing their thoughts or feelings.' },
            { term: 'Subtext', meaning: 'The meaning beneath the words: what a character really feels or wants but does not say directly.' },
          ],
          flashcards: [
            fc('What is a monologue?', 'A long speech by one character.'),
            fc('What is subtext?', 'The unspoken meaning beneath a character’s words.'),
          ],
          pages: [
            pg('ks4-drama-texts-1', 'teach', 'From words to action', {
              tutorLine: 'Let us explore how an actor turns lines on a page into a living character.',
              blocks: [
                p('Performing a text is more than saying the lines. An actor makes choices about **voice** (pitch, pace, pause, volume, tone), **movement** (gesture, posture, facial expression) and **space** (levels, distance, blocking).'),
                ul(['Script conventions: dialogue, stage directions, acts and scenes, asides and monologues.', 'Character objective: what the character wants in the scene.', 'Subtext: what the character hides beneath the words.', 'Theatrical conventions: still images, slow motion, direct address, asides and physical theatre.']),
                key('Every performance choice should come from a reason: what the character wants, or what the audience should feel.', 'Choices with reasons'),
                p('A common mistake is to “act the punctuation”: pausing at every comma and shouting every exclamation mark. Instead, ask what the character is thinking and how that shapes the voice and body.'),
                tip('Try a line three ways in rehearsal, such as angry, afraid or tired. Compare how each version changes the audience’s view of the character.', 'Experiment'),
              ],
            }),
            pg('ks4-drama-texts-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Preparing a monologue', ['Read the speech several times and summarise what the character wants.', 'Mark the words that carry the strongest feeling.', 'Decide where the character pauses, speeds up or slows down.', 'Choose one gesture and one change of posture that fit the moment.'], 'The performance now has shape and purpose.'),
                eg('Using an aside', ['Find where the aside appears in the script.', 'Decide whether the character speaks to the audience or to the other characters.', 'Step out of the scene and change your voice to show the switch.', 'Return to the scene so the audience understands the change.'], 'Conventions such as asides let the audience hear a character’s private thoughts.'),
                tip('Mark your script with short notes for voice and movement, not full sentences.', 'Keep notes quick'),
              ],
            }),
            pg('ks4-drama-texts-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks4-drama-texts-p1', 'What is subtext in a play?', ['The stage directions', 'The meaning or feeling beneath the spoken words', 'The title of the play', 'The list of characters'], 1, 'Subtext is the meaning or feeling beneath the words: what a character really thinks or wants.'),
                tf('xq-ks4-drama-texts-p2', 'Blocking means the movements and positions of actors on stage.', true, 'Blocking is the planned movement and positioning of actors in a scene.'),
                fill('xq-ks4-drama-texts-p3', 'A long speech by one character is called a [[1]].', [['monologue', 'soliloquy']], 'A monologue is a long speech by one character; a soliloquy is a monologue in which a character speaks their true thoughts alone.'),
              ],
            }),
            pg('ks4-drama-texts-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-drama-texts-q1', 'Which of these is a vocal skill an actor uses?', ['Pace', 'Costume', 'Set design', 'Box office management'], 0, 'Pace is how fast or slowly an actor speaks, which is a vocal skill.'),
                match('xq-ks4-drama-texts-q2', 'Match each term to its meaning.', ['Aside', 'Monologue', 'Subtext'], ['A long speech by one character', 'A remark spoken to the audience that other characters do not hear', 'An unspoken meaning beneath the lines'], [1, 0, 2], 'An aside is a remark for the audience, a monologue is a long speech by one character, and subtext is the unspoken meaning beneath the lines.'),
                order('xq-ks4-drama-texts-q3', 'Put these steps in order for rehearsing an extract.', ['Choose the best vocal and movement choices', 'Read the extract and work out what the character wants', 'Rehearse and respond to feedback', 'Perform the extract to an audience'], [1, 0, 2, 3], 'First work out what the character wants, then choose voice and movement, rehearse with feedback, and finally perform.'),
              ],
              blocks: [key('Voice, movement, space and conventions all carry meaning. Base each choice on what the character wants and what the audience should feel.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Texts in practice',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-drama-texts-c1', 'Why does an actor use levels on stage?', ['To sort the props by colour', 'To show status and make the stage picture clear', 'To decide the ticket price', 'To shorten the play'], 1, 'Levels, such as standing or kneeling, help show status and make the stage picture clear for the audience.'),
          tf('xq-ks4-drama-texts-c2', 'Stage directions are instructions written into a script for performers and designers.', true, 'Stage directions tell performers and designers how to present the action, movement and design.'),
          fill('xq-ks4-drama-texts-c3', 'The distance and positions between actors on stage are known as [[1]].', [['proxemics', 'blocking', 'spacing']], 'Proxemics is the study of distance and position between performers on stage.'),
          match('xq-ks4-drama-texts-c4', 'Match each convention to what it does.', ['Direct address', 'Slow motion', 'Still image'], ['Freezes actors in a pose to highlight a moment', 'The character speaks straight to the audience', 'Movement is slowed down to emphasise a moment'], [1, 2, 0], 'Direct address speaks straight to the audience, slow motion emphasises movement, and a still image freezes actors in a pose.'),
        ],
      },
      booster: [
        mcq('xq-ks4-drama-texts-b1', 'Which of these is a movement skill?', ['Pitch', 'Posture', 'Pause', 'Volume'], 1, 'Posture, how an actor holds their body, is a movement skill. Pitch, pause and volume are vocal skills.'),
        fill('xq-ks4-drama-texts-b2', 'The written instructions in a script are called [[1]] directions.', [['stage']], 'Stage directions are the written instructions in a script.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-media',
    topic: {
      id: 'ks4-media-language',
      title: 'Media language and representation',
      strand: 'Media language',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How camera, sound, editing and design create meaning, and how media represent people and groups.',
      objectives: ['Analyse how media language creates meaning.', 'Explain how media represent people, groups and ideas.'],
      lessons: [
        {
          id: 'xl-ks4-media-language',
          title: 'Reading media language',
          subtitle: 'Techniques, effects and representation',
          objective: 'Identify media language techniques and explain how they shape representations.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Media language', meaning: 'The techniques media producers use to create meaning, such as camerawork, sound, editing, typography and colour.' },
            { term: 'Representation', meaning: 'The way media present people, places and ideas to an audience.' },
            { term: 'Stereotype', meaning: 'A simplified, widely held generalisation about a group of people.' },
          ],
          flashcards: [
            fc('Name four types of media language.', 'Camerawork, sound, editing and design, plus written codes such as headlines and typography.'),
            fc('What is a stereotype?', 'A simplified generalisation about a group of people.'),
          ],
          pages: [
            pg('ks4-media-language-1', 'teach', 'The toolkit of meaning', {
              tutorLine: 'Hi, I am Nova. Every media product is built from choices. Let us learn to spot them.',
              blocks: [
                p('**Media language** is the toolkit producers use to shape meaning. It includes **visual codes** (camera shots, angles, movement, lighting, colour, mise-en-scène), **audio codes** (dialogue, music, sound effects, silence), **technical codes** (editing, transitions) and **written codes** (headlines, captions, typography).'),
                table(['Type of code', 'Examples'], [['Camera', 'Close-up, wide shot, low angle, high angle, pan, zoom'], ['Sound', 'Diegetic sound from the scene; non-diegetic sound added for the audience'], ['Editing', 'Pace, cuts, fades, split screens'], ['Design', 'Costume, props, setting, colour palette'], ['Words', 'Headlines, captions, slogans, font choice']]),
                p('**Representation** is how media present people, places and ideas. Producers choose what to show, what to leave out and how to show it, so every representation is a construction rather than a simple copy of reality.'),
                key('Strong analysis names the technique, explains its effect and links it to meaning, such as power, sympathy or danger.', 'Technique, effect, meaning'),
                tip('Use precise terms: the denotation is the literal object; the connotation is the idea or feeling it suggests.', 'Precise vocabulary'),
              ],
            }),
            pg('ks4-media-language-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Analysing a low-angle shot of a politician', ['Name the technique: a low-angle shot, looking up at the person.', 'Explain the effect: the person appears powerful and dominant.', 'Link to meaning: the audience is positioned to see the politician as in control.'], 'Low angle gives a sense of power and authority.'),
                eg('Analysing representation', ['Identify the group being represented.', 'Describe how they are shown: what they wear, say and do.', 'Explain whether the representation repeats a stereotype or challenges it.', 'Discuss who benefits from this version of reality.'], 'Representation analysis asks how a group is shown and with what effect.'),
                tip('Always move from what you see to what it means: the red dress is not just red, it may suggest danger or romance.', 'From detail to meaning'),
              ],
            }),
            pg('ks4-media-language-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks4-media-language-p1', 'Which term describes sound that comes from within the scene, such as dialogue or footsteps?', ['Non-diegetic sound', 'Diegetic sound', 'Ambient music', 'Voiceover'], 1, 'Diegetic sound comes from the world of the scene, such as dialogue, footsteps or a door slamming.'),
                tf('xq-ks4-media-language-p2', 'A stereotype is a detailed, accurate picture of every member of a group.', false, 'A stereotype is a simplified generalisation that does not describe every member of a group.'),
                fill('xq-ks4-media-language-p3', 'The literal meaning of an image is called its [[1]]; the ideas it suggests are its connotations.', [['denotation']], 'Denotation is the literal, surface meaning; connotation is the idea or feeling it suggests.'),
              ],
            }),
            pg('ks4-media-language-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-media-language-q1', 'What is the effect of a close-up shot of a character’s face?', ['It shows the whole setting', 'It makes the character appear small and weak', 'It draws attention to the character’s emotions', 'It slows the editing pace'], 2, 'A close-up fills the frame with the face, guiding the audience to notice the character’s emotions and reactions.'),
                match('xq-ks4-media-language-q2', 'Match each media language term to its meaning.', ['Mise-en-scène', 'Non-diegetic sound', 'Typography'], ['Music or narration added to shape the audience’s mood', 'Everything placed in front of the camera, including costume and props', 'The style and design of text on screen or page'], [1, 0, 2], 'Mise-en-scène is everything in front of the camera, non-diegetic sound is added sound such as music, and typography is the style and design of text.'),
                multi('xq-ks4-media-language-q3', 'Which two are examples of media language?', ['Colour palette', 'The price of a magazine', 'Camera angle', 'The number of pages in a newspaper'], [0, 2], 'Colour palette and camera angle are techniques that create meaning, so they are media language.'),
              ],
              blocks: [key('Media language techniques create meaning; representation is how media construct people, places and ideas for an audience.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Media language and representation',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-media-language-c1', 'Which of these is an example of representation?', ['Choosing a font for a headline', 'Showing a group of young people as cheerful and energetic in an advert', 'Using a tripod for a camera', 'Mixing sound at a desk'], 1, 'Representation is how a group of people is shown, so presenting young people as cheerful and energetic is an example of representation.'),
          tf('xq-ks4-media-language-c2', 'Every media representation is a construction because producers select and arrange what is shown.', true, 'Producers choose what to include, leave out and emphasise, so every representation is constructed.'),
          fill('xq-ks4-media-language-c3', 'A high-angle shot looks [[1]] at a subject and can make them seem small or vulnerable.', [['down']], 'A high-angle shot looks down on a subject, which can make them seem small, weak or vulnerable.'),
          match('xq-ks4-media-language-c4', 'Match each term to its example.', ['Stereotype', 'Countertype', 'Mise-en-scène'], ['A banker shown as kind and generous, challenging expectations', 'A simplified generalisation about a group', 'The costume, lighting and props in a scene'], [1, 0, 2], 'A stereotype is a simplified generalisation, a countertype challenges expectations, and mise-en-scène is the costume, lighting and props in a scene.'),
        ],
      },
      booster: [
        mcq('xq-ks4-media-language-b1', 'What does typography mean in media studies?', ['The style and design of text', 'The camera angle', 'The choice of music', 'The editing speed'], 0, 'Typography is the style and design of text, including font, size and layout.'),
        fill('xq-ks4-media-language-b2', 'A low-[[1]] shot looks up at a subject and makes them appear powerful.', [['angle']], 'A low-angle shot looks up at the subject and makes them appear powerful.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-media',
    topic: {
      id: 'ks4-media-industries',
      title: 'Media industries and audiences',
      strand: 'Industries and audiences',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How media companies are owned and funded, how they reach audiences, and how audiences respond to media.',
      objectives: ['Explain how media industries target and construct audiences.'],
      lessons: [
        {
          id: 'xl-ks4-media-industries',
          title: 'Who makes media and who watches it',
          subtitle: 'Ownership, funding, regulation and audiences',
          objective: 'Explain how media ownership, funding and regulation shape products and audiences.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Public service broadcaster', meaning: 'A broadcaster required to serve the public interest, such as the BBC in the UK.' },
            { term: 'Conglomerate', meaning: 'A large company that owns many other companies across different media.' },
            { term: 'Target audience', meaning: 'The group a media product is designed for.' },
          ],
          flashcards: [
            fc('What is a public service broadcaster?', 'A broadcaster required to serve the public interest, such as the BBC.'),
            fc('Which body regulates UK television and radio?', 'Ofcom.'),
          ],
          pages: [
            pg('ks4-media-industries-1', 'teach', 'How media industries work', {
              tutorLine: 'Let us look behind the screen at who makes media, who pays for it and who decides what we see.',
              blocks: [
                p('Media industries make and share products. **Production** creates the product, **distribution** delivers it to audiences through cinema, broadcast, streaming or online platforms, and **exhibition** is where the audience uses it.'),
                p('Ownership shapes what gets made. Some companies are **public service broadcasters**, funded collectively and required to serve everyone. Others are **commercial**, funded by advertising, subscriptions or sales. **Conglomerates** own many companies across different media, which spreads risk and gives their brands wide reach.'),
                ul(['Funding: television licence fee, advertising, subscriptions and single purchases.', 'Regulation: Ofcom for UK broadcasting and telecoms, the BBFC for cinema ratings, and IPSO for parts of the press.', 'Target audience: the group a product is designed for, described by demographics (age, gender, income) and psychographics (interests and attitudes).']),
                p('Audience theories help explain why people use media. **Uses and gratifications** says audiences use media for reasons such as information, entertainment, personal identity and social interaction. **Reception theory** (Stuart Hall) says audiences can read a text in a preferred, negotiated or oppositional way.'),
                key('Audiences are not passive: they choose, interpret and reshape media in different ways.', 'Active audiences'),
                tip('Support every point about industry or audience with a named example.', 'Use examples'),
              ],
            }),
            pg('ks4-media-industries-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Why does a broadcaster make a nature documentary?', ['Identify the broadcaster’s funding model.', 'Explain how the programme fits its public remit or its brand.', 'Consider the target audience: families, international viewers and advertisers.'], 'A public service broadcaster may make it to meet its educational remit; a commercial channel may make it to attract a large family audience for advertisers.'),
                eg('Applying reception theory to an advert', ['Describe the intended or preferred meaning of the advert.', 'Explain how one viewer accepts it fully.', 'Explain how another viewer takes a negotiated reading: accepts part of the message but questions the rest.', 'Explain how a third viewer takes an oppositional reading and rejects it.'], 'Reception theory shows that the same text can be read differently by different people.'),
                tip('When you name a theory, add one sentence applying it to a specific product.', 'Theory plus example'),
              ],
            }),
            pg('ks4-media-industries-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks4-media-industries-p1', 'What does a commercial broadcaster mainly depend on to pay for its programmes?', ['The television licence fee', 'Advertising or subscriptions', 'Government taxes only', 'Donations from schools'], 1, 'Commercial broadcasters are funded mainly by advertising, subscriptions or sales rather than the licence fee.'),
                tf('xq-ks4-media-industries-p2', 'A conglomerate is a company that owns many other companies across different media.', true, 'A conglomerate owns many companies across different media, spreading risk and increasing reach.'),
                fill('xq-ks4-media-industries-p3', 'The UK regulator for television and radio is [[1]].', [['ofcom']], 'Ofcom is the UK regulator for broadcasting and telecommunications.'),
              ],
            }),
            pg('ks4-media-industries-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-media-industries-q1', 'Which theory says audiences use media for information, entertainment, identity and social interaction?', ['Reception theory', 'Uses and gratifications', 'Genre theory', 'Representation theory'], 1, 'Uses and gratifications explains that audiences actively choose media to meet needs such as information, entertainment, identity and social interaction.'),
                match('xq-ks4-media-industries-q2', 'Match each term to its meaning.', ['Production', 'Distribution', 'Exhibition'], ['Where and how the audience watches or uses the product', 'The stage where the media product is made', 'How the product is delivered to audiences, such as streaming or cinema'], [1, 2, 0], 'Production is where the product is made, distribution is how it reaches audiences, and exhibition is where the audience uses it.'),
                multi('xq-ks4-media-industries-q3', 'Which two describe a public service broadcaster?', ['Funded by advertisers alone', 'Expected to serve the public interest', 'Often funded by the licence fee', 'Required to make no news programmes'], [1, 2], 'Public service broadcasters such as the BBC are expected to serve the public interest and are funded by the licence fee.'),
              ],
              blocks: [key('Industries shape products through ownership, funding and regulation; audiences actively choose and interpret media.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Media industries and audiences',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-media-industries-c1', 'Which of these is a demographic category used to describe an audience?', ['Hobbies', 'Age', 'Favourite film', 'Political opinions'], 1, 'Demographics describe audiences by categories such as age, gender and income; hobbies and opinions are psychographic.'),
          tf('xq-ks4-media-industries-c2', 'Regulation means rules set by an official body about what media can show or broadcast.', true, 'Regulation is a set of rules enforced by official bodies such as Ofcom or the BBFC.'),
          fill('xq-ks4-media-industries-c3', 'Stuart Hall’s [[1]] theory describes preferred, negotiated and oppositional readings.', [['reception', 'audience reception']], 'Stuart Hall’s reception theory says audiences can take preferred, negotiated or oppositional readings of a text.'),
          match('xq-ks4-media-industries-c4', 'Match each regulator to its area.', ['Ofcom', 'BBFC', 'IPSO'], ['Ratings for cinema films', 'UK broadcasting and telecoms', 'Standards in parts of the press'], [1, 0, 2], 'Ofcom regulates UK broadcasting and telecoms, the BBFC rates cinema films, and IPSO handles standards in parts of the press.'),
        ],
      },
      booster: [
        mcq('xq-ks4-media-industries-b1', 'What is a target audience?', ['Everyone in the country', 'The group a media product is designed for', 'The people who act in a film', 'The journalists who write the news'], 1, 'A target audience is the group a media product is designed to attract.'),
        tf('xq-ks4-media-industries-b2', 'Reception theory says every viewer reads a text in exactly the same way.', false, 'Reception theory says viewers can read the same text differently, through preferred, negotiated or oppositional readings.'),
      ],
    },
  },
  {
    courseId: 'eng-ks4-media',
    topic: {
      id: 'ks4-media-products',
      title: 'Close study products and coursework',
      strand: 'Products',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to analyse set products using the media framework and how to plan and produce your own media product.',
      objectives: ['Analyse set products across media forms and create a media product.'],
      lessons: [
        {
          id: 'xl-ks4-media-products',
          title: 'Close study products and making media',
          subtitle: 'Analysing set products and planning your own',
          objective: 'Analyse set products across media forms and outline the stages of creating a media product.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Close study product', meaning: 'A set media product, chosen by the exam board, that learners analyse in detail.' },
            { term: 'Media form', meaning: 'The type of media product, such as television, film, radio, magazines, online media or video games.' },
            { term: 'Statement of intent', meaning: 'A short written explanation of the choices and audience targeting in your own media product.' },
          ],
          flashcards: [
            fc('What is a close study product?', 'A set media product, chosen by the exam board, analysed in depth.'),
            fc('Name the four areas of the GCSE media framework.', 'Media language, representation, media industries and audiences.'),
          ],
          pages: [
            pg('ks4-media-products-1', 'teach', 'Studying products and making them', {
              tutorLine: 'Let us see how close study products are analysed, and how you plan a product of your own.',
              blocks: [
                p('Exam boards name **close study products (CSPs)** from different media forms: television, film, radio, newspapers, magazines, advertising, marketing, music video, online and social media, and video games. Each CSP is studied in depth using the **theoretical framework**.'),
                ul(['Media language: which techniques create meaning and why?', 'Representation: how are people, places and ideas shown?', 'Media industries: who made it, who owns it and how is it funded?', 'Audiences: who is it for and how might they respond?']),
                p('For the non-exam assessment, you create your own media product in response to a brief. You research the form and genre, plan the design, produce the product and write a **statement of intent** explaining your choices and how the product targets its audience.'),
                key('Strong CSP answers move from description to analysis: they identify a technique, explain its effect and link it to the audience or institution.', 'From description to analysis'),
                tip('Keep a comparison chart for each CSP: form, producer, audience and two examples of media language.', 'Revision habit'),
              ],
            }),
            pg('ks4-media-products-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Analysing a magazine cover as a CSP', ['Name the media form and genre.', 'Pick out the masthead, cover lines, central image and colour scheme.', 'Explain how these attract the target reader and suggest the magazine’s values.', 'Link to the publisher: how does the cover sell the brand?'], 'A magazine cover works as both a text to read and a poster that sells the magazine.'),
                eg('Planning a coursework product', ['Choose the product form and audience from the brief.', 'Draft designs, layouts and sample copy, checking camera angles or typography.', 'Make the product, then explain your specific choices in the statement of intent.'], 'Research, plan, make, explain: this is the pattern of a successful media production.'),
                tip('Take screenshots or notes at each stage of planning so your statement of intent can describe real decisions.', 'Evidence your process'),
              ],
            }),
            pg('ks4-media-products-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-ks4-media-products-p1', 'What does CSP stand for in GCSE Media Studies?', ['Core Study Project', 'Close Study Product', 'Creative Set Piece', 'Critical Sound Production'], 1, 'CSP stands for Close Study Product: a set product chosen by the exam board for detailed analysis.'),
                tf('xq-ks4-media-products-p2', 'A statement of intent explains the choices made in a media production.', true, 'The statement of intent explains your creative choices and how the product targets its audience.'),
                fill('xq-ks4-media-products-p3', 'The four areas of the theoretical framework are media language, representation, audiences and media [[1]].', [['industries', 'industry']], 'The framework covers media language, representation, media industries and audiences.'),
              ],
            }),
            pg('ks4-media-products-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-ks4-media-products-q1', 'Which question belongs to the media industries area?', ['What colour is the main image?', 'Who produced and funded the product?', 'Which camera angle is used?', 'How are women represented?'], 1, 'Media industries questions ask who made, owns, funded and regulated the product.'),
                match('xq-ks4-media-products-q2', 'Match each part of the framework to its main question.', ['Media language', 'Representation', 'Audiences'], ['How are people, places or groups shown?', 'Who is the product made for and how might they respond?', 'How do technical and visual codes create meaning?'], [2, 0, 1], 'Media language asks how codes create meaning, representation asks how people and groups are shown, and audiences asks who the product is for and how they respond.'),
                order('xq-ks4-media-products-q3', 'Put the stages of a media coursework project in order.', ['Make the product', 'Research the form, genre and audience', 'Write the statement of intent', 'Plan the design and content'], [1, 3, 0, 2], 'Research comes first, then planning, then making the product, and finally the statement of intent explains the choices made.'),
              ],
              blocks: [key('Analyse CSPs with the whole framework, and explain your own production choices through research, planning and the statement of intent.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Close study products and coursework',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-ks4-media-products-c1', 'Which of these is a media form studied in GCSE Media Studies?', ['Video games', 'Algebra', 'Chess', 'Sculpture'], 0, 'Video games are one of the media forms studied, alongside television, film, magazines, online media and others.'),
          tf('xq-ks4-media-products-c2', 'Close study products are chosen by learners and do not need analysis of industry or audience.', false, 'CSPs are set by the exam board and are analysed using all four areas of the framework, including industries and audiences.'),
          fill('xq-ks4-media-products-c3', 'Your written explanation of the choices and audience targeting in your own media product is called a statement of [[1]].', [['intent']], 'The statement of intent explains your choices and how the product targets its audience.'),
          match('xq-ks4-media-products-c4', 'Match each media form to a key feature to analyse.', ['Music video', 'Newspaper front page', 'Video game'], ['Masthead, headline and lead story', 'Camera work, performance and editing', 'Genre, player interaction and age rating'], [1, 0, 2], 'A music video is analysed through camera work, performance and editing; a front page through its masthead, headline and lead story; a video game through genre, interaction and age rating.'),
        ],
      },
      booster: [
        mcq('xq-ks4-media-products-b1', 'What does “distribution” mean in the media industries?', ['How a product reaches its audience', 'The cost of popcorn', 'The colour of a poster', 'The number of pages in a script'], 0, 'Distribution is how a media product reaches its audience, for example through streaming, cinema or broadcast.'),
        tf('xq-ks4-media-products-b2', 'Research and planning should come before making a media product.', true, 'Research and planning guide the production so the product suits its brief and audience.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-english',
    topic: {
      id: 'p16-englang-individual',
      title: 'Language, the individual and society',
      strand: 'Language analysis',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to analyse language at every level and explain how texts create meanings and represent people and groups.',
      objectives: ['Analyse how language is used to create meanings and representations.'],
      lessons: [
        {
          id: 'xl-p16-englang-individual',
          title: 'Language analysis and representation',
          subtitle: 'Frameworks for close reading',
          objective: 'Analyse texts using linguistic frameworks and explain how they create meanings and representations.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Lexis', meaning: 'The vocabulary of a language, or the word choices made in a text.' },
            { term: 'Pragmatics', meaning: 'How context and shared knowledge shape implied meaning.' },
            { term: 'Representation', meaning: 'The way language shows people, groups, places or ideas to a reader.' },
          ],
          flashcards: [
            fc('Name the main levels of language analysis.', 'Phonology, graphology, lexis, semantics, grammar, discourse and pragmatics.'),
            fc('What is representation in language study?', 'The way language presents people, groups, places or ideas to a reader.'),
          ],
          pages: [
            pg('p16-englang-individual-1', 'teach', 'The language toolkit', {
              tutorLine: 'Hi, I am Lex. Let us build a toolkit for close language analysis.',
              blocks: [
                p('A-level language study starts with a toolkit of **language levels**. Close analysis moves through these levels and shows how they work together to create meaning.'),
                ul(['Phonology: sounds, alliteration, rhyme and rhythm.', 'Graphology: visual appearance, layout, font and images.', 'Lexis: word choice, including denotation and connotation.', 'Semantics: literal and implied meaning.', 'Grammar: word classes, phrases, sentences and clauses.', 'Discourse: structure and cohesion above sentence level.', 'Pragmatics: implied meaning, politeness, context and reader positioning.']),
                p('**Representation** is about how language constructs people, groups and ideas. A text may represent a person through the nouns and adjectives chosen for them, through the verbs that describe their actions, through what is quoted or reported, and through what is left out altogether.'),
                key('Analyse with a purpose: name the feature, quote the evidence and explain the effect and the representation it helps to create.', 'Feature, evidence, effect'),
                p('Writers position readers, for example by direct address, by rhetorical questions or by an assumed shared view. A common mistake is to list features without explaining why the writer made that choice.'),
                tip('Avoid listing features without explaining their effect. Always link the technique to meaning.', 'Mistake to avoid'),
              ],
            }),
            pg('p16-englang-individual-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Analysing word choice', ['Quote the phrase: “a busy family kitchen”.', 'Name the feature: the adjective “busy” and the noun “kitchen”.', 'Explain the connotation: warmth, activity and everyday life.', 'Link to representation: the writer presents the family as normal and relatable.'], 'Lexis, connotation, representation.'),
                eg('Analysing a reporting verb', ['Quote the reporting verb, such as “claimed”.', 'Explain its effect: it suggests the writer doubts the speaker.', 'Discuss how this shapes the representation of the speaker.'], '“Claimed” positions the reader to question what the speaker says.'),
                tip('Always quote the exact word or phrase you are analysing, then explain its effect.', 'Quote and explain'),
              ],
            }),
            pg('p16-englang-individual-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-englang-individual-p1', 'Which language level studies how sentences and clauses are structured?', ['Phonology', 'Graphology', 'Grammar', 'Pragmatics'], 2, 'Grammar is the level that studies the structure of words, phrases, clauses and sentences.'),
                tf('xq-p16-englang-individual-p2', 'Pragmatics is concerned with implied meaning and the context of an utterance.', true, 'Pragmatics studies how context and shared knowledge shape implied meaning.'),
                fill('xq-p16-englang-individual-p3', 'The verb “slammed” instead of “closed” would be analysed at the level of [[1]], word choice.', [['lexis', 'lexicon', 'lexical choice']], 'Lexis is the level of word choice, including the connotations of verbs such as “slammed”.'),
              ],
            }),
            pg('p16-englang-individual-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-englang-individual-q1', 'Why is direct address, such as using “you”, effective in an advert?', ['It makes the text more formal', 'It positions the reader and creates a personal connection', 'It removes all opinion', 'It changes the phonology'], 1, 'Direct address speaks straight to the reader, creating a personal connection and positioning them as part of the message.'),
                match('xq-p16-englang-individual-q2', 'Match each language level to its focus.', ['Graphology', 'Discourse', 'Semantics'], ['The structure of whole texts', 'The visual appearance and layout', 'Meaning in words and sentences'], [1, 0, 2], 'Graphology is about visual appearance and layout, discourse is the structure of whole texts, and semantics is meaning in words and sentences.'),
                multi('xq-p16-englang-individual-q3', 'Which two choices can help represent a group positively in a news report?', ['Including their own words in quotes', 'Deleting all mention of them', 'Using neutral or positive adjectives for their actions', 'Replacing their names with nicknames'], [0, 2], 'Quoting a group directly and using neutral or positive adjectives give them a fairer, more positive representation.'),
              ],
              blocks: [key('Name the language level, quote the evidence, explain the effect and link it to meaning or representation.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Language, the individual and society',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-englang-individual-c1', 'A writer describes a new library as “a beacon of hope”. Which level is most directly being used?', ['Phonology', 'Lexis and semantics', 'Graphology', 'Discourse'], 1, 'The metaphor “a beacon of hope” works through word choice and figurative meaning, so it is lexis and semantics.'),
          tf('xq-p16-englang-individual-c2', 'Analysing language means listing features; the effect on the reader does not need to be explained.', false, 'Listing features is not enough. Strong analysis explains the effect of each feature on the reader.'),
          fill('xq-p16-englang-individual-c3', 'The level of language that studies sounds, rhyme and rhythm is [[1]].', [['phonology', 'phonological']], 'Phonology is the study of speech sounds and patterns such as rhyme and rhythm.'),
          match('xq-p16-englang-individual-c4', 'Match each term to its example.', ['Direct address', 'Rhetorical question', 'Reported speech'], ['“Is it time to act?”', 'The article says that the mayor claimed...', 'The text says “you” and “your”'], [2, 0, 1], 'Direct address uses “you”, a rhetorical question asks for effect, and reported speech repeats what someone said.'),
        ],
      },
      booster: [
        mcq('xq-p16-englang-individual-b1', 'What is a connotation of the word “home”?', ['A house needing repairs', 'Comfort, safety and belonging', 'A local council office', 'An empty building'], 1, '“Home” connotes comfort, safety and belonging, beyond its literal meaning as a place to live.'),
        fill('xq-p16-englang-individual-b2', 'The analysis of word choice is known as [[1]].', [['lexis']], 'Lexis is the level of language that studies word choice and vocabulary.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-english',
    topic: {
      id: 'p16-englang-diversity',
      title: 'Language diversity and change',
      strand: 'Language and society',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How accent, dialect, gender, occupation and technology shape variation and change in English.',
      objectives: ['Explore accent, dialect, gender, occupation and social change.'],
      lessons: [
        {
          id: 'xl-p16-englang-diversity',
          title: 'Language diversity and change',
          subtitle: 'Accent, dialect, power and change over time',
          objective: 'Explain key ideas about how English varies between groups and changes over time.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Accent', meaning: 'The way words are pronounced in a particular region or group.' },
            { term: 'Dialect', meaning: 'A variety of language with its own vocabulary, grammar and pronunciation.' },
            { term: 'Sociolect', meaning: 'The language variety associated with a social group or class.' },
          ],
          flashcards: [
            fc('What is the difference between accent and dialect?', 'Accent is pronunciation; dialect includes vocabulary and grammar as well as pronunciation.'),
            fc('What is a prescriptive attitude to language?', 'Judging language as right or wrong against a standard.'),
          ],
          pages: [
            pg('p16-englang-diversity-1', 'teach', 'Variation and change', {
              tutorLine: 'English is not one single thing. Let us explore how it varies and how it changes.',
              blocks: [
                p('Language varies between places, social groups and situations. **Accent** is the way words are pronounced. **Dialect** includes vocabulary and grammar as well as pronunciation. **Idiolect** is an individual’s personal way of speaking, and **sociolect** is the language of a social group.'),
                ul(['Regional variation: dialect words and grammar differ across the UK and Ireland.', 'Standard English: the grammar and vocabulary widely used in formal writing and education; it is not the same as any single accent.', 'Code-switching: moving between varieties or languages depending on context.', 'Occupational and power relations: how workplace language and status affect language choices.']),
                p('Language also changes over time. English borrowed many words from other languages, especially Norman French and Latin, and still coins new words today. **Semantic change** includes broadening (a word gains wider meaning), narrowing (a word loses some meanings), amelioration (a meaning becomes more positive) and pejoration (a meaning becomes more negative).'),
                key('Prescriptivism judges language as correct or incorrect against a standard; descriptivism describes how people actually use language, without saying they are wrong.', 'Prescriptive and descriptive'),
                tip('Use linguistic terms and avoid repeating myths, such as “some dialects are simply incorrect”.', 'Watch for myths'),
              ],
            }),
            pg('p16-englang-diversity-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Explaining a regional variant', ['Quote an example such as “yous” or “my hair needs washed”.', 'Identify whether the feature is lexical, grammatical or phonological.', 'Explain that it is a rule-governed feature of a regional dialect, not a careless mistake.', 'Discuss how attitudes to it vary with context.'], 'Every dialect has its own consistent patterns.'),
                eg('Explaining semantic change', ['Take the word “nice”, which once meant foolish or silly and now means pleasant.', 'Name the type of change: amelioration, because the meaning became more positive.', 'Explain how usage over time drives the change.'], '“Nice” is an example of amelioration.'),
                tip('Show change with a date or period when you can, and link it to a social cause such as new technology or contact with other languages.', 'Link change to causes'),
              ],
            }),
            pg('p16-englang-diversity-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-englang-diversity-p1', 'What is an accent?', ['Vocabulary shared by a social group', 'The way words are pronounced', 'The structure of sentences in formal writing', 'A newly invented word'], 1, 'Accent refers to pronunciation: the way words are spoken.'),
                tf('xq-p16-englang-diversity-p2', 'Code-switching means changing the way you speak to suit the situation or person you are talking to.', true, 'Code-switching is moving between language varieties or languages to fit the context.'),
                fill('xq-p16-englang-diversity-p3', 'When a word gains a more negative meaning over time, linguists call this [[1]].', [['pejoration']], 'Pejoration is semantic change in which a word’s meaning becomes more negative.'),
              ],
            }),
            pg('p16-englang-diversity-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-englang-diversity-q1', 'What is Standard English?', ['The accent of southern England', 'A dialect in which every speaker sounds the same', 'The grammar and vocabulary widely used in formal writing and education', 'A language used only on the internet'], 2, 'Standard English is a set of grammar and vocabulary conventions used in formal writing and education; it can be spoken in any accent.'),
                match('xq-p16-englang-diversity-q2', 'Match each term to its meaning.', ['Idiolect', 'Sociolect', 'Dialect'], ['A regional variety with its own vocabulary and grammar', 'An individual’s personal way of speaking', 'The language variety of a social group or class'], [1, 2, 0], 'Idiolect is an individual’s personal speech, sociolect is linked to a social group or class, and dialect is a regional variety.'),
                multi('xq-p16-englang-diversity-q3', 'Which two are examples of language change?', ['Borrowing words from other languages', 'Borrowing a library book', 'Using the internet for study', 'Coining new words for new technology'], [0, 3], 'Borrowing words from other languages and coining new words for new technology both change the vocabulary of a language.'),
              ],
              blocks: [key('Language varies by region, social group and situation, and it changes over time through borrowing, coinage and semantic shifts.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Language diversity and change',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-englang-diversity-c1', 'Which statement is descriptive rather than prescriptive?', ['Split infinitives are always wrong.', 'Many speakers in this region say “we was”, and linguists record this pattern.', 'People should never end a sentence with a preposition.', 'Text speak is ruining English.'], 1, 'A descriptive statement records how people actually use language without judging it as right or wrong.'),
          tf('xq-p16-englang-diversity-c2', 'An accent includes vocabulary and grammar as well as pronunciation.', false, 'That describes a dialect. An accent is only about pronunciation.'),
          fill('xq-p16-englang-diversity-c3', 'Moving between a local dialect and Standard English in different situations is called code-[[1]].', [['switching']], 'Code-switching is moving between language varieties to suit a situation.'),
          order('xq-p16-englang-diversity-c4', 'Put these periods of English in order from earliest to latest.', ['Modern English', 'Old English', 'Middle English'], [1, 2, 0], 'Old English came first, then Middle English after the Norman Conquest, then Modern English.'),
        ],
      },
      booster: [
        mcq('xq-p16-englang-diversity-b1', 'Which of these describes occupational language?', ['The way people talk at home', 'Language shaped by a particular job or profession', 'The accent of a region', 'The language of poems only'], 1, 'Occupational language is shaped by a particular job or profession, for example legal or medical terminology.'),
        fill('xq-p16-englang-diversity-b2', 'When a word’s meaning becomes broader over time, this is called semantic [[1]].', [['broadening', 'generalisation', 'generalization']], 'Broadening is semantic change in which a word takes on a wider range of meanings.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-english',
    topic: {
      id: 'p16-englang-action',
      title: 'Language in action',
      strand: 'Independent study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to plan a language investigation and write original texts with an analytical commentary.',
      objectives: ['Carry out a language investigation and produce original writing with commentary.'],
      lessons: [
        {
          id: 'xl-p16-englang-action',
          title: 'Language in action',
          subtitle: 'Investigations and original writing',
          objective: 'Explain how to plan a language investigation and write an original text with a commentary.',
          minutes: 9,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Language investigation', meaning: 'An independent project that collects and analyses real language data.' },
            { term: 'Corpus', meaning: 'A collection of texts or recordings used for language analysis.' },
            { term: 'Commentary', meaning: 'An analytical explanation of the language choices made in your own writing.' },
          ],
          flashcards: [
            fc('What is a hypothesis in a language investigation?', 'A testable statement about language that the data will support or challenge.'),
            fc('What is a corpus?', 'A collection of texts or recordings used for language analysis.'),
          ],
          pages: [
            pg('p16-englang-action-1', 'teach', 'Investigating and creating language', {
              tutorLine: 'Let us plan an independent language study and a piece of original writing that shows craft.',
              blocks: [
                p('The **language investigation** is an independent project. You choose a focused question, collect language data, analyse it using linguistic frameworks and draw conclusions.'),
                ul(['Choose a topic you can collect data for, such as classroom talk, sports commentary or advert wording.', 'Write a clear question or hypothesis.', 'Collect data ethically: get consent, keep participants anonymous and never record people without permission.', 'Transcribe spoken data consistently and accurately.', 'Present findings with selected examples and small tables or counts.', 'Analyse with frameworks such as lexis, grammar, pragmatics and discourse.', 'Evaluate: consider sample size, bias and what further research could test.']),
                p('**Original writing** asks you to create a text for a chosen audience, purpose and form, such as a speech, article or short story. The **commentary** explains your language choices and how they meet the audience and purpose.'),
                key('A good investigation is focused and small enough to finish well; a broad topic often produces shallow analysis.', 'Keep it focused'),
                tip('For the commentary, quote your own writing, name the technique and explain its intended effect.', 'Commentary habit'),
              ],
            }),
            pg('p16-englang-action-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Shaping an investigation question', ['Too broad: “How do people talk?”', 'Narrower: “How do football commentators describe goals?”', 'Focused and testable: “Do football commentators use more metaphors when describing a goal than when describing a throw-in?”', 'Now data collection and analysis have a clear target.'], 'A focused question makes the whole project easier.'),
                eg('Writing a commentary sentence', ['Quote your own line: “Do not let this chance slip away.”', 'Name the features: the imperative verb “let” and the metaphor “slip away”.', 'Explain the effect: it urges the reader to act quickly and makes the opportunity feel fragile.'], 'Quote, name, effect, link to purpose.'),
                tip('Keep a research diary: note each decision you make so the evaluation and commentary are easier to write.', 'Track decisions'),
              ],
            }),
            pg('p16-englang-action-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-englang-action-p1', 'What is the main purpose of a commentary in original writing?', ['To retell the story in different words', 'To explain the language choices and how they suit audience and purpose', 'To list every word in the text', 'To review someone else’s writing'], 1, 'A commentary explains your language choices and shows how they meet the audience, purpose and form.'),
                tf('xq-p16-englang-action-p2', 'Collecting data for a language investigation requires consent and anonymity for participants.', true, 'Ethical research requires consent and anonymity, especially when recording other people.'),
                fill('xq-p16-englang-action-p3', 'A testable statement that an investigation aims to support or challenge is called a [[1]].', [['hypothesis', 'research question']], 'A hypothesis is a testable statement that the data will support or challenge.'),
              ],
            }),
            pg('p16-englang-action-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-englang-action-q1', 'Which is the most focused language investigation question?', ['How do people use English?', 'Do teenagers use more slang in text messages to friends than in job applications?', 'What is the history of English?', 'Why do people speak differently?'], 1, 'The question about slang in two specific contexts is focused and testable with collected data.'),
                order('xq-p16-englang-action-q2', 'Put the stages of a language investigation in a sensible order.', ['Analyse the data using language frameworks', 'Collect data ethically', 'Write the conclusion and evaluation', 'Choose a focused question'], [3, 1, 0, 2], 'First choose a focused question, then collect data ethically, analyse it using frameworks, and finally write the conclusion and evaluation.'),
                match('xq-p16-englang-action-q3', 'Match each stage to what it involves.', ['Transcription', 'Commentary', 'Ethics'], ['Explaining your own language choices with evidence', 'Writing out spoken data accurately and consistently', 'Getting consent and protecting participants’ identities'], [1, 0, 2], 'Transcription is writing out spoken data, commentary explains your own choices, and ethics covers consent and anonymity.'),
              ],
              blocks: [key('Investigations move from a focused question to ethical data collection, framework analysis and evaluation; commentaries justify choices for audience and purpose.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Language in action',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-englang-action-c1', 'Why should a language investigation have a clear question or hypothesis?', ['So the project has a defined focus for data and analysis', 'So the investigation can avoid collecting data', 'So the writer can copy other projects', 'So the conclusion can be written before the data'], 0, 'A clear question gives the investigation a defined focus for data collection and analysis.'),
          tf('xq-p16-englang-action-c2', 'For original writing, the audience and purpose have no effect on the language choices.', false, 'Audience and purpose shape every language choice, from register to vocabulary and structure.'),
          fill('xq-p16-englang-action-c3', 'A collection of texts or recordings used for linguistic analysis is called a [[1]].', [['corpus']], 'A corpus is a collection of texts or recordings used for language analysis.'),
          match('xq-p16-englang-action-c4', 'Match each term to its meaning.', ['Transcription', 'Hypothesis', 'Commentary'], ['An analytical explanation of the choices made in your own writing', 'Writing spoken language down faithfully', 'A testable statement the study will examine'], [1, 2, 0], 'Transcription writes spoken language down, a hypothesis is a testable statement, and a commentary explains your own writing choices.'),
        ],
      },
      booster: [
        mcq('xq-p16-englang-action-b1', 'Which of these is an ethical rule for collecting language data?', ['Record anyone without telling them', 'Publish full names of participants', 'Get permission and keep participants anonymous', 'Change people’s words to make them funnier'], 2, 'Ethical research gets permission and keeps participants anonymous.'),
        tf('xq-p16-englang-action-b2', 'A language investigation should evaluate the limits of its own sample.', true, 'Evaluation discusses the sample size, possible bias and what further research could test.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-english-literature',
    topic: {
      id: 'p16-englit-love',
      title: 'Love through the ages',
      strand: 'Literary study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to analyse Shakespeare, poetry and prose linked by the theme of love across different periods.',
      objectives: ['Analyse Shakespeare, poetry and prose linked by the theme of love.'],
      lessons: [
        {
          id: 'xl-p16-englit-love',
          title: 'Love through the ages',
          subtitle: 'Reading love across poetry, prose and drama',
          objective: 'Analyse how writers present different kinds of love across periods and forms.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Courtly love', meaning: 'A medieval tradition in which a poet admires an idealised, often distant lady, blending desire with devotion.' },
            { term: 'Sonnet', meaning: 'A 14-line poem following a fixed rhyme scheme, often used for love poetry.' },
            { term: 'Unrequited love', meaning: 'Love for someone who does not return the feeling.' },
          ],
          flashcards: [
            fc('Name three kinds of love writers present in literature.', 'Romantic love, familial love, unrequited love, friendship, selfless love or obsessive love.'),
            fc('What is courtly love?', 'A medieval tradition of admiring an idealised, often distant beloved.'),
          ],
          pages: [
            pg('p16-englit-love-1', 'teach', 'Many kinds of love', {
              tutorLine: 'Hi, I am Lex. Love is one of the oldest themes in literature, and writers present it in many different ways.',
              blocks: [
                p('Writers present many kinds of love: romantic love, family love, friendship, unrequited love, obsessive love and selfless devotion. A-level study asks you to compare how writers across time present these ideas using form, structure and language.'),
                table(['Kind of love', 'How writers often present it'], [['Romantic', 'Courtship, desire, marriage and the sonnet tradition'], ['Unrequited', 'Longing, distance and images of service or illness'], ['Familial', 'Novels and plays exploring parents, siblings and loyalty'], ['Obsessive or destructive', 'Gothic novels, jealousy and betrayal']]),
                p('**Context** matters. Shakespeare’s sonnets belong to the Elizabethan sonnet tradition, shaped by Petrarchan conventions. In the eighteenth and nineteenth centuries marriage and property were closely tied, which shapes the marriage plots of novels such as **Pride and Prejudice** (1813) and **Wuthering Heights** (1847). Twentieth-century writers expanded love writing to include war, modern city life and changing gender roles.'),
                key('Compare writers’ methods, not just their themes: how does a sonnet’s structure or a novel’s narrative voice shape the view of love?', 'Compare methods'),
                tip('Learn a few short, precise quotations for each text and practise linking them to context and to other texts.', 'Quotations with purpose'),
              ],
            }),
            pg('p16-englit-love-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Comparing two love poems', ['Start with the theme both poems share, such as distance in love.', 'Analyse one poetic method in each poem, such as imagery or the sonnet form.', 'Explain how each method shapes the reader’s view of love.', 'Link to context: different periods and traditions shape each presentation.'], 'A strong comparison pairs theme, method and effect.'),
                eg('Writing about love in a Shakespeare play', ['Choose a moment where characters express love or conflict.', 'Analyse the imagery and the structure of the scene.', 'Consider how the audience responds, given the play’s context.'], 'Drama analysis should include performance and audience.'),
                tip('Use linking phrases such as “whereas” and “similarly” to keep the comparison sharp.', 'Compare directly'),
              ],
            }),
            pg('p16-englit-love-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-englit-love-p1', 'Which tradition influenced the English sonnet’s image of an idealised, distant beloved?', ['Courtly love and the Petrarchan tradition', 'The Gothic novel', 'Realist drama', 'Modernist free verse'], 0, 'The Petrarchan and courtly love traditions idealised a distant beloved, and this shaped the English love sonnet.'),
                tf('xq-p16-englit-love-p2', 'Comparing the presentation of love across texts means looking at both themes and writers’ methods.', true, 'Strong comparison analyses both the ideas about love and the methods writers use to present them.'),
                fill('xq-p16-englit-love-p3', 'A 14-line poem following a fixed rhyme scheme is called a [[1]].', [['sonnet']], 'A sonnet is a 14-line poem with a fixed rhyme scheme, often used for love poetry.'),
              ],
            }),
            pg('p16-englit-love-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-englit-love-q1', 'Which novel, published in 1813, is known for its marriage plot and exploration of love and class?', ['Wuthering Heights', 'Jane Eyre', 'Pride and Prejudice', 'Great Expectations'], 2, 'Pride and Prejudice by Jane Austen was published in 1813 and explores love, marriage and class.'),
                match('xq-p16-englit-love-q2', 'Match each type of love to a typical presentation in literature.', ['Unrequited love', 'Familial love', 'Selfless love'], ['Parents or siblings choosing loyalty and sacrifice', 'A speaker longing for someone who does not return the feeling', 'Someone placing a loved one’s needs above their own'], [1, 0, 2], 'Unrequited love is longing without return, familial love involves parents or siblings, and selfless love puts a loved one’s needs first.'),
                multi('xq-p16-englit-love-q3', 'Which two are important when comparing texts about love?', ['The writers’ methods and choices', 'The price of the books', 'The social and historical context', 'The length of the writers’ names'], [0, 2], 'Comparing texts about love requires attention to writers’ methods and to the social and historical context.'),
              ],
              blocks: [key('Love writing spans forms and periods. Compare themes, methods and contexts together.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Love through the ages',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-englit-love-c1', 'Why does context matter when studying love literature?', ['Attitudes to love and marriage change over time and shape the texts', 'Context only matters for post-1945 texts', 'Context means the number of pages', 'Writers ignore social changes'], 0, 'Attitudes to love, marriage and gender change over time, and writers reflect the context of their period.'),
          tf('xq-p16-englit-love-c2', 'A-level comparisons of love literature should focus only on the theme and ignore form and structure.', false, 'Comparisons must analyse form and structure as well as theme, because writers shape meaning through methods.'),
          fill('xq-p16-englit-love-c3', 'The medieval tradition of the poet serving an idealised, often distant lady is called [[1]] love.', [['courtly']], 'Courtly love is the medieval tradition of devotion to an idealised, often distant lady.'),
          match('xq-p16-englit-love-c4', 'Match each form to how it shapes the presentation of love.', ['Sonnet', 'Novel', 'Play'], ['Dialogue and scene structure show love in action between characters', 'A 14-line poem often builds an argument or turning point', 'Develops relationships and contexts over many chapters'], [1, 2, 0], 'A sonnet builds an argument in 14 lines, a novel develops relationships over chapters, and a play shows love through dialogue and scenes.'),
        ],
      },
      booster: [
        mcq('xq-p16-englit-love-b1', 'What does unrequited love mean?', ['Love returned equally', 'Love for a family member', 'Love for someone who does not return it', 'Love of nature'], 2, 'Unrequited love is love for someone who does not return the feeling.'),
        fill('xq-p16-englit-love-b2', 'A 14-line poem with a fixed rhyme scheme is called a [[1]].', [['sonnet']], 'A sonnet is a 14-line poem with a fixed rhyme scheme.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-english-literature',
    topic: {
      id: 'p16-englit-contexts',
      title: 'Texts in shared contexts',
      strand: 'Literary study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to link drama, poetry and prose by theme or period, and compare how context shapes texts.',
      objectives: ['Explore drama, poetry and prose linked by a theme or period.'],
      lessons: [
        {
          id: 'xl-p16-englit-contexts',
          title: 'Texts in shared contexts',
          subtitle: 'Linking literature by theme and period',
          objective: 'Compare texts linked by a theme or period and explain how context shapes them.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Context', meaning: 'The historical, social and literary background that shapes a text.' },
            { term: 'Theme', meaning: 'A central idea explored in a text, such as war, class or identity.' },
            { term: 'Period', meaning: 'The era or literary movement in which texts were written.' },
          ],
          flashcards: [
            fc('Name two types of context to consider in literary study.', 'Historical and social context, and literary context such as genre and tradition.'),
            fc('What does it mean to compare texts by period?', 'To analyse works written in the same era or movement, exploring shared concerns and differences.'),
          ],
          pages: [
            pg('p16-englit-contexts-1', 'teach', 'Reading texts together', {
              tutorLine: 'Let us see how texts speak to each other when they share a theme or a period.',
              blocks: [
                p('Some A-level texts are linked by a **shared theme** (such as war, class or identity) or by a **period** (such as literature written after 1945). Comparing texts in context means exploring how the time, place and literary traditions behind each text shape what it says and how it says it.'),
                ul(['Historical and social context: events, beliefs and conditions at the time of writing.', 'Literary context: genre, conventions and traditions the writer works with or against.', 'Biographical context: relevant experiences of the writer, used carefully and never in place of analysis of the text.', 'Reception: how readers at the time and later have interpreted the text.']),
                p('For example, poets of the First World War such as Wilfred Owen and Siegfried Sassoon wrote about trench warfare and its human cost, and their poetry is often compared for contrasting attitudes to war. Post-1945 texts such as **The Handmaid’s Tale** (1985) and **A Streetcar Named Desire** (first performed in 1947) are studied in the context of changing ideas about gender, power and society.'),
                key('Context is evidence, not decoration: connect it to specific language, form or structure choices.', 'Context with evidence'),
                tip('Build a linking grid: rows for theme, context, form and methods; columns for each text. Then practise comparing across a row.', 'Linking grid'),
              ],
            }),
            pg('p16-englit-contexts-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Comparing two war poems', ['Identify the attitude to war in each poem.', 'Analyse one method in each, such as imagery or voice.', 'Explain how the writers’ situations and times shape their attitudes.', 'Link the comparison to the theme of war.'], 'Attitude, method, context, theme.'),
                eg('Comparing texts by period (post-1945)', ['Pick two texts written after 1945.', 'Identify a shared concern, such as power or identity.', 'Analyse how each writer’s form shapes the concern.', 'Discuss how post-war social change helps explain the similarities and differences.'], 'A period study connects shared history with different literary choices.'),
                tip('Keep context precise: a short, accurate link to the period is stronger than a long list of historical facts.', 'Be precise'),
              ],
            }),
            pg('p16-englit-contexts-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-englit-contexts-p1', 'Which of these is literary context?', ['The age of the writer', 'The genre and conventions the writer works with', 'The cost of a first edition', 'The number of characters in a play'], 1, 'Literary context is the genre, conventions and traditions that a writer works with or against.'),
                tf('xq-p16-englit-contexts-p2', 'Context should be linked to specific language, form and structure choices in the text.', true, 'Context is only useful when it is connected to specific choices in the text.'),
                fill('xq-p16-englit-contexts-p3', 'Wilfred Owen and Siegfried Sassoon are well-known poets of the [[1]] World War.', [['first', '1st']], 'Wilfred Owen and Siegfried Sassoon wrote poetry about their experiences in the First World War.'),
              ],
            }),
            pg('p16-englit-contexts-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-englit-contexts-q1', 'What is usually meant by “post-1945 literature”?', ['Literature written before the First World War', 'Literature written after the end of the Second World War', 'Literature set in 1945 only', 'Literature written in Latin'], 1, 'Post-1945 literature means literature written after the Second World War ended in 1945.'),
                match('xq-p16-englit-contexts-q2', 'Match each text to its period or context.', ['A Streetcar Named Desire', 'The Handmaid’s Tale', 'First World War poetry'], ['Trench warfare and its human cost', 'First performed in 1947, exploring gender and power', 'A dystopian novel of 1985 about a repressive future society'], [1, 2, 0], 'A Streetcar Named Desire was first performed in 1947, The Handmaid’s Tale is a 1985 dystopian novel, and First World War poetry explores trench warfare.'),
                multi('xq-p16-englit-contexts-q3', 'Which two are useful parts of a comparison of two texts?', ['Comparing writers’ methods', 'Listing the prices of editions', 'Comparing the contexts that shaped each text', 'Counting the number of pages'], [0, 2], 'A strong comparison analyses writers’ methods and the contexts that shaped each text.'),
              ],
              blocks: [key('Shared themes and periods give a basis for comparison. Link context to writers’ specific choices.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Texts in shared contexts',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-englit-contexts-c1', 'Which sentence uses context in the strongest way?', ['The novel was written in 1985.', 'The novel’s depiction of surveillance reflects anxieties in the 1980s about new technology and state power.', 'The author was born in England.', 'The book has 300 pages.'], 1, 'The second sentence links a specific feature of the text to the social concerns of its period.'),
          tf('xq-p16-englit-contexts-c2', 'Biographical context should replace close analysis of the text itself.', false, 'Biographical context can support analysis, but it should never replace close analysis of the text.'),
          fill('xq-p16-englit-contexts-c3', 'The historical, social and literary background of a text is called its [[1]].', [['context']], 'Context is the historical, social and literary background of a text.'),
          order('xq-p16-englit-contexts-c4', 'Put these steps in order for writing a comparison of two texts.', ['Explain how context shapes the differences', 'Choose the theme or period that links the texts', 'Analyse a method used in each text', 'State the attitude or idea in each text'], [1, 3, 2, 0], 'Start with the linking theme or period, state the idea in each text, analyse the methods, and then explain how context shapes the differences.'),
        ],
      },
      booster: [
        mcq('xq-p16-englit-contexts-b1', 'What does “period” mean in a period-based study?', ['The punctuation at the end of a sentence', 'The era in which texts were written', 'The number of acts in a play', 'The time of day the story is set'], 1, 'A period is the era in which texts were written, such as post-1945 literature.'),
        fill('xq-p16-englit-contexts-b2', 'The social and historical background of a text is part of its [[1]].', [['context']], 'Context is the social and historical background that shapes a text.'),
      ],
    },
  },
  {
    courseId: 'eng-post16-english-literature',
    topic: {
      id: 'p16-englit-independent',
      title: 'Independent critical study',
      strand: 'Critical study',
      kind: 'qualification',
      status: 'published',
      lastReviewed: REVIEW_DATE,
      description: 'How to compare critical views and write an extended critical essay with clear argument and evidence.',
      objectives: ['Compare critical views and write an extended essay.'],
      lessons: [
        {
          id: 'xl-p16-englit-independent',
          title: 'Independent critical study',
          subtitle: 'Critical views and the extended essay',
          objective: 'Explain how to evaluate critical interpretations and structure an extended comparative essay.',
          minutes: 10,
          status: 'published',
          lastReviewed: REVIEW_DATE,
          vocab: [
            { term: 'Critical interpretation', meaning: 'A reasoned reading of a text, often shaped by a particular critical approach.' },
            { term: 'Thesis', meaning: 'The main argument that an essay sets out to prove.' },
            { term: 'Counterargument', meaning: 'A different view that you present and then answer in your essay.' },
          ],
          flashcards: [
            fc('What is an independent critical study?', 'A coursework essay comparing texts and evaluating critical views, usually with an extended argument.'),
            fc('What makes a strong essay introduction?', 'A clear thesis statement that sets out your argument and the texts you will compare.'),
          ],
          pages: [
            pg('p16-englit-independent-1', 'teach', 'Building an argument', {
              tutorLine: 'Let us plan an extended essay that argues a clear case and uses critical views well.',
              blocks: [
                p('The **independent critical study** is a piece of extended coursework. You choose two texts (one may be a text written before 1900), set your own question, read critical interpretations and build a reasoned argument.'),
                ul(['Choose texts that allow genuine comparison.', 'Frame a question that invites argument, not a simple list of facts.', 'Read criticism from different viewpoints: introductions, journal articles and academic books.', 'Test every critical view against the texts themselves.', 'Present your own interpretation clearly and use evidence from the texts.', 'Draft, redraft and reference every source accurately.']),
                p('Critical views often come from different **lenses**. A feminist reading asks how gender shapes a text; a Marxist reading asks how class and power are shown; a post-colonial reading asks how empire and identity appear. You do not need to agree with a view, but you must explain how far the texts support it.'),
                key('An extended essay is an argument, not a survey: each paragraph should advance your thesis with evidence and analysis.', 'Argument, not survey'),
                tip('Plan the essay as a chain of claims and evidence. For each paragraph, write the point in one sentence before you write the paragraph.', 'Plan the argument'),
              ],
            }),
            pg('p16-englit-independent-2', 'example', 'Two worked examples', {
              blocks: [
                eg('Evaluating a critical view', ['State the critic’s view in your own words.', 'Reference the specific part you will use.', 'Test it against a short passage from the text.', 'Explain how far the text supports the view and where it complicates it.'], 'Strong independent work accepts, challenges or qualifies a critic with evidence.'),
                eg('Building a comparison paragraph', ['Make a claim comparing both texts.', 'Support it with a precise reference from the first text.', 'Analyse the writer’s method.', 'Support the comparison with evidence from the second text.', 'Explain the difference and link back to the question.'], 'Claim, evidence, analysis, comparison, link.'),
                tip('Keep a quotation bank with brief notes on method and effect, so each paragraph is quick to evidence.', 'Quotation bank'),
              ],
            }),
            pg('p16-englit-independent-3', 'practice', 'Your turn', {
              tutorLine: 'Try these on your own. Take your time!',
              questions: [
                mcq('xq-p16-englit-independent-p1', 'What is a thesis in an extended essay?', ['A short quotation from a critic', 'The main argument the essay sets out to prove', 'The list of references at the end', 'A summary of the plot'], 1, 'A thesis is the main argument that the whole essay sets out to prove.'),
                tf('xq-p16-englit-independent-p2', 'When you use a critical view, you should test it against evidence from the texts.', true, 'Critical views should be tested against the texts, not accepted without evidence.'),
                fill('xq-p16-englit-independent-p3', 'A reading that examines how gender shapes a text is a [[1]] reading.', [['feminist']], 'A feminist reading examines how gender roles and gender relations shape a text.'),
              ],
            }),
            pg('p16-englit-independent-4', 'quiz', 'Check and recap', {
              questions: [
                mcq('xq-p16-englit-independent-q1', 'Which question is best suited to an independent critical study?', ['What is the plot of this novel?', 'Which writer was born first?', 'How far do the two texts present love as a force that gives freedom?', 'How many chapters are in the book?'], 2, 'A question that invites a reasoned argument about both texts is best for an extended essay.'),
                match('xq-p16-englit-independent-q2', 'Match each critical approach to the question it asks.', ['Feminist reading', 'Marxist reading', 'Post-colonial reading'], ['How are class and power shown?', 'How are empire, identity and cultural difference represented?', 'How are gender roles and gender relations represented?'], [2, 0, 1], 'A feminist reading asks about gender, a Marxist reading asks about class and power, and a post-colonial reading asks about empire and identity.'),
                multi('xq-p16-englit-independent-q3', 'Which two make an essay argument stronger?', ['Addressing a counterargument', 'Ignoring all critical views', 'Supporting claims with evidence from the texts', 'Adding every fact you know about the writer'], [0, 2], 'Addressing a counterargument and supporting claims with evidence both strengthen an argument.'),
              ],
              blocks: [key('An extended essay argues a thesis, tests critical views against the texts and supports every claim with evidence.', 'Recap')],
            }),
          ],
        },
      ],
      checkpoint: {
        title: 'Checkpoint: Independent critical study',
        passMark: 70,
        minutes: 5,
        questions: [
          mcq('xq-p16-englit-independent-c1', 'Why should you include a counterargument in an extended essay?', ['It shows you can engage with different views and strengthen your own argument', 'It fills up the word count', 'It avoids the need for evidence', 'It replaces the introduction'], 0, 'Engaging with a counterargument shows you can weigh different views and strengthens your own case.'),
          tf('xq-p16-englit-independent-c2', 'A good extended essay simply lists what many critics have said about the texts.', false, 'An extended essay is an argument with your own thesis; it is not a list of critical opinions.'),
          fill('xq-p16-englit-independent-c3', 'The main claim of your essay is called the [[1]] statement.', [['thesis']], 'The thesis statement sets out the main claim of the essay.'),
          match('xq-p16-englit-independent-c4', 'Match each part of an essay to its purpose.', ['Thesis', 'Counterargument', 'Conclusion'], ['A different view you present and answer', 'Your main claim, stated early in the essay', 'A final judgement that answers the question'], [1, 0, 2], 'The thesis states your main claim, the counterargument presents and answers a different view, and the conclusion gives a final judgement.'),
        ],
      },
      booster: [
        mcq('xq-p16-englit-independent-b1', 'What must be done with sources used in an essay?', ['Hide them so the essay seems original', 'Reference them accurately', 'Copy them word for word without quotation marks', 'Change their meaning to fit the essay'], 1, 'All sources must be referenced accurately to avoid plagiarism and give credit.'),
        fill('xq-p16-englit-independent-b2', 'A reading that asks how class and power appear in a text is a [[1]] reading.', [['marxist']], 'A Marxist reading examines how class and power are represented in a text.'),
      ],
    },
  },
];
