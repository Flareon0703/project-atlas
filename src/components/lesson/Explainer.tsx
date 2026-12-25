import { useEffect, useState } from 'react';
import type { Explainer as ExplainerType } from '../../content/types';
import { useAtlas } from '../../state/store';
import { speechEngine } from '../../speech/engine';
import { speakTutor, useSpeechState } from '../../speech/useSpeech';
import { Visual } from '../visuals/Visuals';
import { Icon } from '../ui/Icon';

/**
 * Original "Animated explainer": a sequence of Atlas visual widgets with captions,
 * a transcript and optional narration. It is an animation, not a fake video player.
 */
export function Explainer({ explainer, tutorId }: { explainer: ExplainerType; tutorId: string }) {
  const settings = useAtlas().settings;
  const speech = useSpeechState();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scene = explainer.scenes[index];
  const total = explainer.scenes.length;
  const seconds = scene?.seconds ?? 6;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => {
      setIndex((i) => {
        if (i + 1 >= total) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, seconds * 1000);
    return () => clearTimeout(timer);
  }, [playing, index, total, seconds]);

  useEffect(() => {
    if (!playing) return undefined;
    // Stop speech when leaving the explainer.
    return () => {
      const active = speechEngine.getState();
      if (active.speaking && active.activeTutorId === tutorId) speechEngine.stop();
    };
  }, [tutorId, playing]);

  useEffect(() => {
    if (!playing || !scene) return;
    if (settings.voiceMode === 'always') speakTutor(tutorId, scene.caption);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, playing]);

  if (!scene) return null;
  const isNarratingThisScene = speech.speaking && speech.activeTutorId === tutorId && speech.text === scene.caption && !speech.paused;

  const go = (next: number) => {
    setIndex(Math.max(0, Math.min(total - 1, next)));
    if (settings.voiceMode === 'always') setPlaying(true);
  };

  return (
    <figure className="explainer" aria-label={`Animated explainer: ${explainer.title}`}>
      <div className="explainer__head">
        <span className="chip chip--lilac">Animated explainer</span>
        <strong>{explainer.title}</strong>
        <span className="explainer__count">Scene {index + 1} of {total}</span>
      </div>
      {index === 0 && <p className="explainer__desc">{explainer.description}</p>}

      <div className="explainer__stage">
        <Visual spec={scene.visual} />
        <p className="explainer__caption" aria-live="polite">{scene.caption}</p>
      </div>

      <div className="explainer__controls">
        <button type="button" className="btn btn--small btn--primary" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause explainer' : 'Play explainer'}>
          <Icon name={playing ? 'pause' : 'play'} size={16} /> {playing ? 'Pause' : index + 1 >= total ? 'Replay' : 'Play'}
        </button>
        <button type="button" className="icon-btn" aria-label="Previous scene" disabled={index === 0} onClick={() => go(index - 1)}>
          <Icon name="arrowLeft" size={16} />
        </button>
        <button type="button" className="icon-btn" aria-label="Next scene" disabled={index + 1 >= total} onClick={() => go(index + 1)}>
          <Icon name="arrowRight" size={16} />
        </button>
        <button type="button" className="icon-btn" aria-label="Back to first scene" onClick={() => go(0)}>
          <Icon name="replay" size={16} />
        </button>
        {speech.supported && settings.voiceMode !== 'muted' && (
          <button type="button" className="btn btn--small btn--ghost" onClick={() => (isNarratingThisScene ? speechEngine.stop() : speakTutor(tutorId, scene.caption))}>
            <Icon name={isNarratingThisScene ? 'stop' : 'speaker'} size={16} /> {isNarratingThisScene ? 'Stop' : 'Narrate scene'}
          </button>
        )}
        <span className="explainer__dots" aria-hidden="true">
          {explainer.scenes.map((_, i) => (
            <span key={i} className={`explainer__dot${i === index ? ' explainer__dot--on' : ''}`} />
          ))}
        </span>
      </div>

      <details className="explainer__transcript">
        <summary>Read the transcript</summary>
        <ol>
          {explainer.scenes.map((s, i) => (
            <li key={i}>
              <button type="button" className="link-btn" onClick={() => go(i)}>Scene {i + 1}</button>: {s.caption}
            </li>
          ))}
        </ol>
      </details>
      <figcaption className="explainer__note">
        Original Atlas animation: interactive diagrams with captions and a transcript. {playing ? '' : 'Press Play to watch it step by step.'}
      </figcaption>
    </figure>
  );
}
