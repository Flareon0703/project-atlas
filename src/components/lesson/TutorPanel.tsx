import { useEffect, useRef, useState } from 'react';
import { askTutor, isOnlineAiReady } from '../../ai/service';
import type { AiMode, PracticeItem, TutorRequest, TutorResponse } from '../../ai/types';
import { getTutor } from '../../data/tutors';
import { useAtlas } from '../../state/store';
import { TutorFace } from '../characters/TutorCharacter';
import { Icon } from '../ui/Icon';
import { TutorLine } from './TutorLine';

interface PanelMessage {
  id: number;
  from: 'tutor' | 'learner';
  text: string;
  source?: 'offline' | 'ai';
  notice?: string;
  practice?: PracticeItem[];
}

export interface TutorPanelProps {
  tutorId: string;
  context: TutorRequest['context'];
  /** Label for the floating button, e.g. "Ask Felix". */
  buttonLabel?: string;
}

/**
 * Floating subject-tutor panel. Uses the always-available offline Atlas Tutor by default;
 * if the learner connected their own free AI provider in Profile, that is used first with
 * an automatic fallback and a clear "AI-generated" label.
 */
export function TutorPanel({ tutorId, context, buttonLabel }: TutorPanelProps) {
  const data = useAtlas();
  const tutor = getTutor(tutorId);
  const ai = data.settings.ai;
  const online = isOnlineAiReady(ai);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<PanelMessage[]>([]);
  const seq = useRef(0);
  const fabRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Move keyboard focus into the panel when it opens so keyboard users are not stranded.
  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => {
      const input = panelRef.current?.querySelector<HTMLInputElement>('.tutor-panel__form input');
      input?.focus();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [open]);

  const push = (msg: Omit<PanelMessage, 'id'>) => {
    seq.current += 1;
    setMessages((prev) => [...prev, { ...msg, id: seq.current }].slice(-8));
  };

  const ask = async (mode: AiMode, text?: string) => {
    if (busy) return;
    const message = (text ?? '').trim();
    if (mode === 'chat' && !message) return;
    if (message) push({ from: 'learner', text: message });
    setBusy(true);
    try {
      const res: TutorResponse = await askTutor(
        { mode, tutorId, message: message || undefined, context },
        { ai },
      );
      push({ from: 'tutor', text: res.text, source: res.source, notice: res.notice, practice: res.practice });
    } catch {
      push({ from: 'tutor', text: 'I could not answer that just now. Please try again, or read the lesson page again.', source: 'offline' });
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input;
    setInput('');
    void ask('chat', text);
  };

  const openPanel = () => {
    setOpen(true);
    if (messages.length === 0) {
      push({ from: 'tutor', text: `${tutor.voice.greeting} Ask me to explain the idea again, give you a hint, or make extra practice.`, source: 'offline' });
    }
  };

  const closePanel = () => {
    setOpen(false);
    // Return focus to the floating button, which remounts after the panel closes.
    window.setTimeout(() => fabRef.current?.focus(), 0);
  };

  return (
    <>
      {!open && (
        <button type="button" ref={fabRef} className="tutor-fab" onClick={openPanel} aria-label={buttonLabel ?? `Ask ${tutor.name}, your tutor`}>
          <TutorFace tutorId={tutorId} size={40} />
          <span>{buttonLabel ?? `Ask ${tutor.name}`}</span>
        </button>
      )}
      {open && (
        <aside
          className="tutor-panel"
          role="dialog"
          aria-modal="false"
          aria-label={`${tutor.name} study helper`}
          ref={panelRef}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation();
              closePanel();
            }
          }}
        >
          <header className="tutor-panel__head">
            <div className="row">
              <TutorFace tutorId={tutorId} size={38} />
              <div>
                <strong>{tutor.name}</strong>
                <div className="tiny muted">Subject tutor · {tutor.subjectLabel}</div>
              </div>
            </div>
            <button type="button" className="icon-btn" aria-label="Close tutor panel" onClick={closePanel}>
              <Icon name="close" size={16} />
            </button>
          </header>

          <div className="tutor-panel__mode tiny">
            {online ? (
              <span className="ai-badge">Online AI connected · replies labelled AI-generated</span>
            ) : (
              <span className="ai-badge ai-badge--offline">Atlas Tutor (offline) · uses this lesson only</span>
            )}
          </div>

          <div className="tutor-panel__body">
            {messages.length === 0 && <p className="small muted">Choose an option below to get started.</p>}
            {messages.map((m) =>
              m.from === 'learner' ? (
                <div key={m.id} className="tutor-panel__learner">{m.text}</div>
              ) : (
                <div key={m.id} className="tutor-panel__reply">
                  <TutorLine tutorId={tutorId} text={m.text} showCharacter={false} autoSpeak label={m.source === 'ai' ? 'AI reply' : 'Atlas Tutor'} className="tutor-line--compact">
                    {m.source === 'ai' && <p className="tiny mb-0"><span className="ai-badge">AI-generated · not verified by Atlas</span></p>}
                    {m.notice && <p className="tiny notice notice--warn mb-0">{m.notice}</p>}
                    {m.practice && m.practice.length > 0 && (
                      <ol className="tutor-practice">
                        {m.practice.map((p, i) => (
                          <li key={i}>
                            <p className="mb-1">{p.prompt}</p>
                            <details>
                              <summary>Show answer</summary>
                              <p className="mb-1"><strong>Answer:</strong> {p.answer}</p>
                              <p className="mb-0 small muted">{p.explanation}</p>
                            </details>
                          </li>
                        ))}
                      </ol>
                    )}
                  </TutorLine>
                </div>
              ),
            )}
            {busy && <p className="small muted">Thinking…</p>}
          </div>

          <div className="tutor-panel__quick" role="group" aria-label="Quick actions">
            <button type="button" className="btn btn--small btn--ghost" disabled={busy} onClick={() => void ask('explain')}>Explain again</button>
            {context.question && (
              <button type="button" className="btn btn--small btn--ghost" disabled={busy} onClick={() => void ask('hint')}>Give me a hint</button>
            )}
            <button type="button" className="btn btn--small btn--ghost" disabled={busy} onClick={() => void ask('practice')}>More practice</button>
            <button type="button" className="btn btn--small btn--ghost" disabled={busy} onClick={() => void ask('plan')}>What should I study?</button>
          </div>

          <form className="tutor-panel__form" onSubmit={submit}>
            <input
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask ${tutor.name} a question…`}
              aria-label={`Ask ${tutor.name} a question`}
              maxLength={500}
            />
            <button type="submit" className="btn btn--primary btn--small" disabled={busy || !input.trim()} aria-label="Send question">
              <Icon name="send" size={16} />
            </button>
          </form>
          <p className="tiny muted tutor-panel__foot">
            {online
              ? 'Your message goes to the AI provider you chose in Profile. Offline Atlas Tutor is used automatically if it fails.'
              : 'Offline Atlas Tutor answers only from the lesson content. No data leaves your device.'}
          </p>
        </aside>
      )}
    </>
  );
}
