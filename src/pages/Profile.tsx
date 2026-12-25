import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAtlas, getStorageKind } from '../state/store';
import { importLearnerData, resetLearnerData, updateProfile, updateSettings } from '../state/actions';
import { TUTORS, getTutor } from '../data/tutors';
import { getNation } from '../data/nations';
import { getCourse, getSpec, getSubjectFor } from '../curriculum/catalog';
import { serialiseExport, parseImport } from '../storage/transfer';
import { dayKey } from '../lib/dates';
import { PROVIDER_PRESETS } from '../ai/providers';
import { isOnlineAiReady } from '../ai/service';
import { speechEngine } from '../speech/engine';
import { speakTutor, stopSpeech, useSpeechState } from '../speech/useSpeech';
import { TutorCharacter, TutorFace } from '../components/characters/TutorCharacter';
import { Modal } from '../components/ui/Modal';
import { Icon } from '../components/ui/Icon';
import { pushToast } from '../components/ui/Bits';
import type { AiSettings, LearnerData, Settings } from '../state/types';
import './profile.css';

const FRAMES = [
  { id: 'classic', label: 'Classic blue', ring: '#3E7BFA', bg: '#E3EEFF' },
  { id: 'sun', label: 'Sunshine', ring: '#F2A516', bg: '#FFF1C9' },
  { id: 'mint', label: 'Mint', ring: '#1F9D55', bg: '#E2F8EC' },
  { id: 'lilac', label: 'Lilac', ring: '#7A5AE6', bg: '#ECE7FF' },
  { id: 'coral', label: 'Coral', ring: '#E8673C', bg: '#FFE4D8' },
];

const VOICE_MODES: { id: Settings['voiceMode']; label: string; detail: string }[] = [
  { id: 'always', label: 'Always speak', detail: 'Tutor dialogue is read aloud automatically when it appears.' },
  { id: 'on-request', label: 'Speak when requested', detail: 'A Listen button appears on tutor dialogue. Nothing plays until you press it.' },
  { id: 'muted', label: 'Muted', detail: 'Text-only. Listen buttons are hidden everywhere.' },
];

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (next: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} className="switch" onClick={() => onChange(!checked)} />;
}

export function Profile() {
  const data = useAtlas();
  const navigate = useNavigate();
  const settings = data.settings;
  const profile = data.profile;
  const speech = useSpeechState();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<LearnerData | null>(null);
  const [importError, setImportError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [sampleTutor, setSampleTutor] = useState('tavi');
  const [nameDraft, setNameDraft] = useState(profile?.displayName ?? '');

  useEffect(() => {
    speechEngine.init();
    if (speechEngine.getVoices().length === 0) {
      const t = setTimeout(() => { speechEngine.refreshVoices(); }, 400);
      return () => clearTimeout(t);
    }
    return undefined;
  }, []);

  useEffect(() => () => { stopSpeech(); }, []);

  const voices = speechEngine.getVoices();
  const enVoices = useMemo(() => voices.filter((v) => v.lang.toLowerCase().startsWith('en')), [voices]);
  const otherVoices = useMemo(() => voices.filter((v) => !v.lang.toLowerCase().startsWith('en')), [voices]);
  const storageKind = getStorageKind();
  const nation = profile ? getNation(profile.nation) : null;
  const ai = settings.ai;
  const aiReady = isOnlineAiReady(ai);
  const frame = FRAMES.find((f) => f.id === settings.profileFrame) ?? FRAMES[0];

  if (!profile) return null;

  const setAi = (patch: Partial<AiSettings>) => updateSettings({ ai: { ...ai, ...patch } });

  const exportData = () => {
    const text = serialiseExport(data);
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `project-atlas-backup-${dayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    pushToast('Backup file downloaded. Keep it somewhere safe.');
  };

  const onFile = async (file: File | undefined) => {
    setImportError('');
    if (!file) return;
    if (file.size > 4_000_000) {
      setImportError('That file is too large to be an Atlas backup.');
      return;
    }
    const text = await file.text();
    const res = parseImport(text);
    if (!res.ok) {
      setImportError(res.error);
      return;
    }
    setPendingImport(res.data);
  };

  const confirmImport = () => {
    if (!pendingImport) return;
    importLearnerData(pendingImport);
    setPendingImport(null);
    pushToast('Backup imported. Your progress has been restored.');
    navigate('/');
  };

  const doReset = () => {
    resetLearnerData();
    setConfirmReset(false);
    pushToast('Learner data reset. Your settings were kept.');
    navigate('/onboarding', { replace: true });
  };

  const sampleText = (id: string) => {
    const t = getTutor(id);
    return `${t.voice.greeting}`;
  };

  return (
    <div className="profile">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">Profile</p>
          <h1>Your profile and settings</h1>
          <p>Everything here is stored only in this browser on this device. There is no account and nothing is uploaded to Atlas.</p>
        </div>
      </header>

      <div className="profile-grid">
        <div className="stack">
          <section className="card profile-head">
            <div className="profile-avatar" style={{ background: frame.bg, boxShadow: `0 0 0 5px ${frame.ring}` }}>
              <TutorCharacter tutorId="tavi" size={120} expression="happy" crop="face" decorative />
            </div>
            <div className="grow">
              <h2 className="mb-1">Hello{profile.displayName ? `, ${profile.displayName}` : ''}!</h2>
              <div className="row mb-2">
                <span className="chip">{nation?.name}</span>
                <span className="chip">{profile.yearLabel}</span>
                <span className="chip chip--neutral">{profile.subjects.length} subject{profile.subjects.length === 1 ? '' : 's'}</span>
                <span className="chip chip--neutral">{profile.dailyGoalMinutes} min daily goal</span>
              </div>
              <div className="row">
                <label className="field mb-0 grow">
                  <span className="field__label">Display name (optional, stored locally)</span>
                  <span className="row">
                    <input className="input" value={nameDraft} maxLength={30} placeholder="What should Tavi call you?" onChange={(e) => setNameDraft(e.target.value)} />
                    <button type="button" className="btn btn--small btn--primary" onClick={() => { updateProfile({ displayName: nameDraft.trim() || undefined }); pushToast('Display name saved.'); }}>
                      Save
                    </button>
                  </span>
                </label>
              </div>
              <div className="row mt-1">
                {FRAMES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`frame-swatch${settings.profileFrame === f.id ? ' frame-swatch--on' : ''}`}
                    style={{ background: f.bg, boxShadow: `inset 0 0 0 3px ${f.ring}` }}
                    aria-label={`Profile frame: ${f.label}`}
                    aria-pressed={settings.profileFrame === f.id}
                    onClick={() => updateSettings({ profileFrame: f.id })}
                  />
                ))}
                <span className="small muted">Profile frame</span>
              </div>
            </div>
          </section>

          <section className="card" aria-labelledby="voices-title">
            <h2 className="card__title mb-1" id="voices-title"><Icon name="speaker" size={22} /> Tutor Voices</h2>
            <p className="muted small">Choose how your animal tutors speak. Every spoken line is also shown as text, so audio is never required.</p>
            {!speech.supported && <div className="notice notice--warn mb-2">This browser does not support speech synthesis (Web Speech API). Atlas stays fully usable with text only.</div>}
            <div className="voice-modes" role="radiogroup" aria-label="Tutor Voices mode">
              {VOICE_MODES.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={settings.voiceMode === m.id} className={`voice-mode${settings.voiceMode === m.id ? ' voice-mode--on' : ''}`} onClick={() => { updateSettings({ voiceMode: m.id }); if (m.id === 'muted') stopSpeech(); }}>
                  <strong>{m.label}</strong>
                  <span>{m.detail}</span>
                </button>
              ))}
            </div>

            <div className="grid grid--2 mt-2">
              <label className="field mb-0">
                <span className="field__label">Speech speed: {settings.speechRate.toFixed(2)}×</span>
                <input type="range" min={0.7} max={1.5} step={0.05} value={settings.speechRate} aria-label="Speech speed" onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })} />
                <span className="field__hint">Applies on top of each tutor’s own natural pace.</span>
              </label>
              <label className="field mb-0">
                <span className="field__label">Volume: {Math.round(settings.speechVolume * 100)}%</span>
                <input type="range" min={0} max={1} step={0.05} value={settings.speechVolume} aria-label="Speech volume" onChange={(e) => updateSettings({ speechVolume: Number(e.target.value) })} />
                <span className="field__hint">If your device has its own volume keys, both apply.</span>
              </label>
            </div>

            <div className="row mt-2">
              <label className="field mb-0">
                <span className="field__label">Test a voice</span>
                <select className="select" value={sampleTutor} onChange={(e) => setSampleTutor(e.target.value)} aria-label="Tutor to test">
                  {TUTORS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name} the {t.species} — {t.voice.description}</option>
                  ))}
                </select>
              </label>
              <div className="row" style={{ alignSelf: 'flex-end' }}>
                <button type="button" className="btn btn--primary" onClick={() => { if (!speakTutor(sampleTutor, sampleText(sampleTutor))) pushToast(speech.supported ? 'Voices are muted. Choose Always speak or Speak when requested.' : 'Speech is not supported in this browser.'); }}>
                  <Icon name="play" size={16} /> Hear sample
                </button>
                {speech.speaking && <button type="button" className="btn btn--ghost" onClick={() => speechEngine.stop()}><Icon name="stop" size={16} /> Stop</button>}
              </div>
            </div>
            {speech.speaking && <p className="small muted mt-1 mb-0" aria-live="polite">{speech.paused ? 'Paused' : `Speaking as ${getTutor(speech.activeTutorId ?? 'tavi').name}`}{speech.voiceName ? ` · device voice: ${speech.voiceName}` : ''}</p>}
            {speech.error && <p className="small notice notice--warn mt-1 mb-0">The last line could not be played on this device ({speech.error}). Text is always available.</p>}

            <details className="mt-2">
              <summary><strong>Choose a device voice for each tutor ({Object.keys(settings.voiceOverrides).length} customised)</strong></summary>
              <p className="small muted mt-1">Atlas picks the best match on your device for every character. If you want to override it, choose a voice below. Available device voices: {voices.length}. Voices are never promised — devices differ.</p>
              {voices.length === 0 && <div className="notice">Your browser has not reported any voices yet. Some browsers load them only after speech is first used.</div>}
              <div className="tutor-voices">
                {TUTORS.map((t) => (
                  <label key={t.id} className="tutor-voice-row">
                    <TutorFace tutorId={t.id} size={36} />
                    <span className="grow">
                      <strong>{t.name}</strong>
                      <span className="tiny muted"> {t.voice.description}</span>
                    </span>
                    <select
                      className="select select--sm"
                      aria-label={`Device voice for ${t.name}`}
                      value={settings.voiceOverrides[t.id] ?? ''}
                      onChange={(e) => {
                        const next = { ...settings.voiceOverrides };
                        if (e.target.value) next[t.id] = e.target.value;
                        else delete next[t.id];
                        updateSettings({ voiceOverrides: next });
                      }}
                    >
                      <option value="">Automatic (recommended)</option>
                      {enVoices.length > 0 && (
                        <optgroup label="English voices">
                          {enVoices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
                        </optgroup>
                      )}
                      {otherVoices.length > 0 && (
                        <optgroup label="Other languages (tutors speak English)">
                          {otherVoices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
                        </optgroup>
                      )}
                    </select>
                  </label>
                ))}
              </div>
            </details>
          </section>

          <section className="card" aria-labelledby="ai-title">
            <h2 className="card__title mb-1" id="ai-title"><Icon name="sparkle" size={22} /> AI tutor (optional)</h2>
            <p className="muted small">Atlas works fully without AI. The <strong>Offline Atlas Tutor</strong> is free, private and always available: it explains ideas using only the lesson in front of you. You can optionally connect your own free AI provider key for open-ended chat. Keys are stored only in this browser and are never sent to Atlas or included in exports.</p>
            <div className="row mb-2">
              <span className={`chip ${aiReady ? 'chip--good' : 'chip--neutral'}`}>{ai.provider === 'offline' ? 'Offline Atlas Tutor active' : aiReady ? 'Online AI ready' : 'Online AI incomplete — using offline tutor'}</span>
              {ai.provider !== 'offline' && <button type="button" className="btn btn--small btn--ghost" onClick={() => updateSettings({ ai: { provider: 'offline', baseUrl: ai.baseUrl, apiKey: ai.apiKey, model: ai.model } })}>Switch back to offline</button>}
            </div>
            <div className="voice-modes" role="radiogroup" aria-label="AI provider">
              {([
                ['offline', 'Offline Atlas Tutor', 'No key, no internet, no cost. Built from published lesson content.'],
                ['openai-compatible', 'OpenAI-compatible provider', 'Groq, OpenRouter, Ollama or another compatible endpoint. Free tiers have limits.'],
                ['gemini', 'Google Gemini', 'Google AI Studio key. Free tier with daily limits.'],
              ] as [AiSettings['provider'], string, string][]).map(([id, label, detail]) => (
                <button key={id} type="button" role="radio" aria-checked={ai.provider === id} className={`voice-mode${ai.provider === id ? ' voice-mode--on' : ''}`} onClick={() => setAi({ provider: id, baseUrl: id === 'offline' ? ai.baseUrl : ai.baseUrl || (id === 'gemini' ? 'https://generativelanguage.googleapis.com/v1beta' : ''), model: ai.model || (id === 'gemini' ? 'gemini-2.5-flash' : '') })}>
                  <strong>{label}</strong>
                  <span>{detail}</span>
                </button>
              ))}
            </div>
            {ai.provider !== 'offline' && (
              <div className="ai-config mt-2">
                <p className="small mb-1"><strong>Quick presets</strong> (fill the form, then paste your own key):</p>
                <div className="row mb-2">
                  {PROVIDER_PRESETS.filter((p) => (ai.provider === 'gemini' ? p.kind === 'gemini' : p.kind === 'openai-compatible')).map((p) => (
                    <button key={p.id} type="button" className="btn btn--small btn--ghost" onClick={() => setAi({ baseUrl: p.baseUrl, model: p.model })}>{p.label}</button>
                  ))}
                </div>
                <div className="grid grid--2">
                  <label className="field">
                    <span className="field__label">Base URL</span>
                    <input className="input" value={ai.baseUrl ?? ''} placeholder={ai.provider === 'gemini' ? 'https://generativelanguage.googleapis.com/v1beta' : 'https://api.groq.com/openai/v1'} onChange={(e) => setAi({ baseUrl: e.target.value })} spellCheck={false} />
                  </label>
                  <label className="field">
                    <span className="field__label">Model</span>
                    <input className="input" value={ai.model ?? ''} placeholder={ai.provider === 'gemini' ? 'gemini-2.5-flash' : 'llama-3.3-70b-versatile'} onChange={(e) => setAi({ model: e.target.value })} spellCheck={false} />
                  </label>
                </div>
                <label className="field">
                  <span className="field__label">API key (stored locally in this browser only)</span>
                  <input className="input" type="password" autoComplete="off" value={ai.apiKey ?? ''} placeholder={ai.provider === 'openai-compatible' && /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(ai.baseUrl ?? '') ? 'Not needed for local Ollama' : 'Paste your key here'} onChange={(e) => setAi({ apiKey: e.target.value })} spellCheck={false} />
                  <span className="field__hint">Get a key: {ai.provider === 'gemini' ? <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer noopener">Google AI Studio</a> : <><a href="https://console.groq.com/keys" target="_blank" rel="noreferrer noopener">Groq</a> · <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer noopener">OpenRouter</a> · <a href="https://ollama.com/download" target="_blank" rel="noreferrer noopener">Ollama (local)</a></>}. Atlas has no paid API and earns nothing from these providers. Free tiers can change or rate-limit; if a request fails, the offline tutor answers instead and replies are always labelled “AI-generated · not verified by Atlas”.</span>
                </label>
              </div>
            )}
          </section>

          <section className="card" aria-labelledby="data-title">
            <h2 className="card__title mb-1" id="data-title"><Icon name="download" size={22} /> Your data</h2>
            <p className="muted small">Progress belongs to this browser and device. It is saved automatically to <strong>{storageKind === 'indexeddb' ? 'IndexedDB' : storageKind === 'localstorage' ? 'local storage' : 'temporary memory (this browser blocked local storage)'}</strong>. Clearing browser data deletes it, so export a backup if you want to keep it or move to another device.</p>
            {storageKind === 'memory' && <div className="notice notice--warn mb-2">This browser is blocking local storage (for example in some private windows). Progress will be lost when you close the tab. Export a backup before you leave.</div>}
            <div className="row mb-2">
              <button type="button" className="btn btn--primary" onClick={exportData}><Icon name="download" size={17} /> Export My Data</button>
              <button type="button" className="btn btn--ghost" onClick={() => fileRef.current?.click()}><Icon name="upload" size={17} /> Import My Data</button>
              <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" aria-label="Choose an Atlas backup file to import" onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ''; }} />
            </div>
            {importError && <div className="notice notice--bad mb-2" role="alert">{importError}</div>}
            <p className="small muted">The export contains your profile, progress, notes, settings and badges — never your AI API key or studio passphrase. You can import it on any device running Atlas.</p>
            <hr className="profile-rule" />
            <h3 className="mb-1">Reset learner data</h3>
            <p className="small muted">This removes your profile, progress, badges, notes and flashcards from this browser. Your voice, accessibility and AI settings are kept. This cannot be undone.</p>
            <button type="button" className="btn btn--danger" onClick={() => setConfirmReset(true)}><Icon name="trash" size={17} /> Reset learner data…</button>
          </section>

          <section className="card">
            <h2 className="card__title mb-1"><Icon name="learn" size={22} /> Curriculum settings</h2>
            <p className="small muted">Education system, year or stage, subjects and exam boards.</p>
            <ul className="profile-subjects">
              {profile.subjects.map((s) => {
                const c = getCourse(s.courseId);
                if (!c) return null;
                const spec = getSpec(s.specId);
                return (
                  <li key={s.courseId}>
                    <TutorFace tutorId={c.tutorId} size={34} />
                    <span className="grow"><strong>{getSubjectFor(c).name}</strong> <span className="muted small">· {c.title}{spec ? ` · ${spec.code}` : ''}</span></span>
                  </li>
                );
              })}
            </ul>
            <div className="row mt-2">
              <Link to="/onboarding?edit=1" className="btn btn--primary"><Icon name="edit" size={17} /> Edit curriculum settings</Link>
              <Link to="/explore" className="btn btn--ghost">Explore other nations</Link>
            </div>
          </section>
        </div>

        <aside className="stack">
          <section className="card">
            <h2 className="card__title mb-1"><Icon name="eye" size={22} /> Accessibility</h2>
            <p className="small muted">Changes apply straight away across Atlas.</p>
            <div className="field">
              <span className="field__label">Text size</span>
              <div className="row" role="radiogroup" aria-label="Text size">
                {([['standard', 'Standard'], ['large', 'Larger'], ['xlarge', 'Largest']] as [Settings['textScale'], string][]).map(([id, label]) => (
                  <button key={id} type="button" role="radio" aria-checked={settings.textScale === id} className={`minute-chip${settings.textScale === id ? ' minute-chip--on' : ''}`} onClick={() => updateSettings({ textScale: id })}>{label}</button>
                ))}
              </div>
            </div>
            <div className="switch-row">
              <div className="switch-row__text"><strong>Easy-read font</strong><span>Atkinson Hyperlegible: clearer letter shapes for dyslexia and low vision.</span></div>
              <Switch checked={settings.dyslexiaFont} onChange={(v) => updateSettings({ dyslexiaFont: v })} label="Easy-read font" />
            </div>
            <div className="switch-row">
              <div className="switch-row__text"><strong>High contrast</strong><span>Stronger outlines, black text and plain white backgrounds.</span></div>
              <Switch checked={settings.highContrast} onChange={(v) => updateSettings({ highContrast: v })} label="High contrast" />
            </div>
            <div className="switch-row">
              <div className="switch-row__text"><strong>Reduce motion</strong><span>Stops character and particle animations. Your device’s own reduced-motion setting is also respected.</span></div>
              <Switch checked={settings.reducedMotion} onChange={(v) => updateSettings({ reducedMotion: v })} label="Reduce motion" />
            </div>
            <p className="tiny muted mt-1 mb-0">Atlas targets WCAG 2.2 AA. It is tested with keyboard only, screen readers and zoomed text. Always tell us if something is hard to use.</p>
          </section>

          <section className="card card--tight">
            <h2 className="card__title mb-1"><Icon name="studio" size={20} /> Content Studio</h2>
            <p className="small muted">For editors: inspect coverage, move content through the review workflow and export content packs. {settings.adminHash ? 'Your local editor passphrase is set.' : 'Set a local editor passphrase inside the Studio.'}</p>
            <Link to="/studio" className="btn btn--small btn--ghost">Open Content Studio</Link>
          </section>

          <section className="card card--tight">
            <h2 className="card__title mb-1"><Icon name="info" size={20} /> About Atlas</h2>
            <p className="small muted">Philosophy, free promises, privacy summary, licences and known limitations.</p>
            <div className="row">
              <Link to="/about" className="btn btn--small btn--ghost">About & privacy</Link>
              <Link to="/tools" className="btn btn--small btn--ghost">Study tools</Link>
            </div>
          </section>
        </aside>
      </div>

      {pendingImport && (
        <Modal title="Import this backup?" onClose={() => setPendingImport(null)}>
          <p>This file contains an Atlas learner record exported on <strong>{new Date(pendingImport.profile?.createdAt ?? Date.now()).toLocaleDateString('en-GB')}</strong> with <strong>{pendingImport.profile?.subjects.length ?? 0} subjects</strong> and <strong>{pendingImport.xp} XP</strong>.</p>
          <p className="notice notice--warn">Importing <strong>replaces</strong> all learner data currently on this device (profile, progress, badges, notes and flashcards). Export a backup first if you want to keep it.</p>
          <div className="row">
            <button type="button" className="btn btn--primary" onClick={confirmImport}>Replace my data with this backup</button>
            <button type="button" className="btn btn--ghost" onClick={() => setPendingImport(null)}>Cancel</button>
          </div>
        </Modal>
      )}

      {confirmReset && (
        <Modal title="Reset all learner data?" onClose={() => setConfirmReset(false)}>
          <p>This will permanently remove your profile, lesson progress, XP, badges, flashcards, notes and attempts from this browser. Your settings stay.</p>
          <p><strong>This cannot be undone.</strong> If you might want your progress later, export a backup first.</p>
          <div className="row">
            <button type="button" className="btn btn--danger" onClick={doReset}>Yes, reset everything</button>
            <button type="button" className="btn btn--ghost" onClick={() => setConfirmReset(false)}>Keep my progress</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
