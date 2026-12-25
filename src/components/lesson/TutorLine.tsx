import type { TutorExpression } from '../../content/types';
import { getTutor } from '../../data/tutors';
import { useAtlas } from '../../state/store';
import { speechEngine } from '../../speech/engine';
import { speakTutor, useAutoSpeak, useSpeechState } from '../../speech/useSpeech';
import { TutorCharacter } from '../characters/TutorCharacter';
import { Icon } from '../ui/Icon';

export interface TutorLineProps {
  tutorId: string;
  text: string;
  /** Automatically read aloud when Tutor Voices is set to "Always speak". Default true. */
  autoSpeak?: boolean;
  showCharacter?: boolean;
  characterSize?: number;
  expression?: TutorExpression;
  /** Small caption above the text, e.g. "Hint" or "Feedback". */
  label?: string;
  className?: string;
  /** Extra content inside the bubble under the text (buttons, practice items…). */
  children?: React.ReactNode;
}

/**
 * A tutor speech bubble: character + dialogue text + speech controls.
 * The spoken text is always identical to the displayed text, and the character only
 * animates as speaking while its own line is actually playing.
 */
export function TutorLine({ tutorId, text, autoSpeak = true, showCharacter = true, characterSize = 132, expression = 'idle', label, className = '', children }: TutorLineProps) {
  const settings = useAtlas().settings;
  const speech = useSpeechState();
  const tutor = getTutor(tutorId);
  useAutoSpeak(tutorId, text, autoSpeak);

  const isThisLine = speech.text === text && speech.activeTutorId === tutorId;
  const speakingNow = speech.speaking && isThisLine && !speech.paused;
  const pausedHere = speech.paused && isThisLine && speech.speaking;
  const mode = settings.voiceMode;
  const canSpeak = speech.supported && mode !== 'muted';
  const expr: TutorExpression = speakingNow ? 'speaking' : expression;

  const onListen = () => {
    if (speakingNow) speechEngine.pause();
    else if (pausedHere) speechEngine.resume();
    else speakTutor(tutorId, text);
  };

  return (
    <div className={`tutor-line ${className}`.trim()}>
      {showCharacter && (
        <div className="tutor-line__art" style={{ width: characterSize }}>
          <TutorCharacter tutor={tutor} size={characterSize} expression={expr} speaking={speakingNow} />
        </div>
      )}
      <div className="tutor-line__bubble">
        <div className="tutor-line__head">
          <div className="tutor-line__who">
            <strong>{tutor.name}</strong>
            <span>{label ?? tutor.role}</span>
          </div>
          {canSpeak && (
            <div className="speech-controls" role="group" aria-label={`Read ${tutor.name}’s words aloud`}>
              <button
                type="button"
                className="speech-btn"
                onClick={onListen}
                aria-label={speakingNow ? `Pause ${tutor.name}` : pausedHere ? `Resume ${tutor.name}` : `Read ${tutor.name}’s words aloud`}
                title={speakingNow ? 'Pause' : pausedHere ? 'Resume' : 'Read aloud'}
              >
                <Icon name={speakingNow ? 'pause' : 'play'} size={17} />
                <span>{speakingNow ? 'Pause' : pausedHere ? 'Resume' : 'Listen'}</span>
              </button>
              {(speakingNow || pausedHere) && (
                <>
                  <button type="button" className="speech-btn speech-btn--icon" onClick={() => speechEngine.replay()} aria-label="Replay from the start" title="Replay">
                    <Icon name="replay" size={17} />
                  </button>
                  <button type="button" className="speech-btn speech-btn--icon" onClick={() => speechEngine.stop()} aria-label="Stop reading" title="Stop">
                    <Icon name="stop" size={17} />
                  </button>
                </>
              )}
            </div>
          )}
        </div>
        <p className="tutor-line__text">{text}</p>
        {pausedHere && <p className="tutor-line__status">Paused</p>}
        {mode !== 'muted' && !speech.supported && <p className="tutor-line__status">Speech is not available in this browser. The words are always shown as text.</p>}
        {children}
      </div>
    </div>
  );
}
