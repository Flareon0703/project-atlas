import { useMemo, useState } from 'react';
import { useAtlas } from '../state/store';
import { ACHIEVEMENTS, achievementProgress, countEarned, type AchievementDef } from '../gamification/achievements';
import { levelInfo } from '../gamification/xp';
import { cardAccuracy } from '../revision/srs';
import { formatDate } from '../lib/dates';
import { BadgeMedal } from '../components/ui/BadgeMedal';
import { ProgressBar, StatTile } from '../components/ui/Bits';
import { TutorLine } from '../components/lesson/TutorLine';
import './achievements.css';

function countCompleted(data: ReturnType<typeof useAtlas>): number {
  let n = 0;
  for (const cp of Object.values(data.courses)) for (const tp of Object.values(cp.topics)) for (const lp of Object.values(tp.lessons)) if (lp.status === 'completed') n += 1;
  return n;
}

type Filter = 'all' | 'earned' | 'progress';

export function Achievements() {
  const data = useAtlas();
  const [filter, setFilter] = useState<Filter>('all');
  const lvl = levelInfo(data.xp);
  const earned = countEarned(data);
  const completed = countCompleted(data);
  const checkpointsPassed = useMemo(() => Object.values(data.courses).reduce((s, cp) => s + Object.values(cp.topics).filter((t) => t.checkpoint?.passed).length, 0), [data.courses]);
  const accuracy = cardAccuracy(data.revisionSessions);

  const list = ACHIEVEMENTS.filter((a) => {
    if (filter === 'earned') return Boolean(data.achievements[a.id]);
    if (filter === 'progress') return !data.achievements[a.id];
    return true;
  });

  const taviText =
    earned === 0
      ? 'Badges celebrate small steps, not competition. Complete a lesson or keep a short streak and your first medal will appear here. There are no leaderboards and no paid boosts — everyone earns badges the same way: by learning.'
      : `You have earned ${earned} of ${ACHIEVEMENTS.length} badges. Every one of them came from real learning — there are no shortcuts, no purchases and no public leaderboards. ${earned < ACHIEVEMENTS.length ? 'The next one is closer than you think.' : 'You have collected every badge currently available. Amazing!'}`;

  return (
    <div className="achievements">
      <header className="page-head">
        <div>
          <p className="page-head__eyebrow">Achievements</p>
          <h1>Badges and milestones</h1>
          <p>Celebrate progress with XP, levels and original Atlas badges. Learning is its own reward — these are just the stickers on the chart.</p>
        </div>
      </header>

      <section className="card level-card">
        <div className="level-ring" role="img" aria-label={`Level ${lvl.level}: ${lvl.title}`} style={{ background: `conic-gradient(#3e7bfa ${Math.round(lvl.progress * 360)}deg, #e6eefc 0deg)` }}>
          <span className="level-ring__inner">
            <span className="level-ring__num">{lvl.level}</span>
            <span className="level-ring__cap">Level</span>
          </span>
        </div>
        <div className="grow">
          <h2 className="mb-1">{lvl.title}</h2>
          <p className="mb-1"><strong>{data.xp} XP</strong> total · {lvl.xpForNext} XP to level {lvl.level + 1}</p>
          <ProgressBar value={lvl.progress} label="Level progress" size="lg" />
          <p className="small muted mt-1 mb-0">Below level 10? Keep exploring — level titles continue all the way to Master Learner and beyond. XP comes from lessons, checkpoints, quizzes, revision, mock papers and the optional daily challenge. You never lose XP.</p>
        </div>
      </section>

      <div className="grid grid--4 mb-2">
        <StatTile icon="learn" label="Lessons completed" value={completed} tone="blue" />
        <StatTile icon="medal" label="Checkpoints passed" value={checkpointsPassed} tone="mint" />
        <StatTile icon="flame" label="Best streak (days)" value={data.streak.best} tone="sun" />
        <StatTile icon="revision" label="Flashcard recall" value={accuracy === null ? '—' : `${Math.round(accuracy * 100)}%`} tone="lilac" />
      </div>

      <TutorLine tutorId="tavi" text={taviText} showCharacter characterSize={130} expression={earned > 0 ? 'happy' : 'supportive'} label="Tavi · Your Atlas guide" />

      <div className="tabs" role="tablist" aria-label="Filter achievements">
        {([['all', `All (${ACHIEVEMENTS.length})`], ['earned', `Earned (${earned})`], ['progress', `In progress (${ACHIEVEMENTS.length - earned})`]] as [Filter, string][]).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={filter === id} className={`tab${filter === id ? ' tab--active' : ''}`} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="card card--soft center">
          <p className="mb-0">{filter === 'earned' ? 'No badges yet — they are waiting for your first small step.' : filter === 'progress' ? 'You have earned every badge. Incredible!' : 'No badges to show.'}</p>
        </div>
      ) : (
        <div className="badge-grid">
          {list.map((a: AchievementDef) => {
            const isEarned = Boolean(data.achievements[a.id]);
            const prog = achievementProgress(a, data);
            return (
              <article key={a.id} className={`badge-card${isEarned ? ' badge-card--earned' : ''}`}>
                <BadgeMedal achievement={a} earned={isEarned} size={76} />
                <div className="grow">
                  <div className="row row--between">
                    <h3 className="mb-0">{a.title}</h3>
                    <span className={`chip chip--${a.tier === 'gold' ? 'sun' : a.tier === 'silver' ? 'neutral' : 'lilac'}`}>{a.tier}</span>
                  </div>
                  <p className="small muted mb-1">{a.description}</p>
                  {isEarned ? (
                    <p className="small mb-0"><span className="chip chip--good"><IconCheck /> Earned {formatDate(data.achievements[a.id])}</span></p>
                  ) : (
                    <>
                      <div className="progress-label"><span>{prog.current} / {prog.target}</span><span>{Math.round(prog.percent * 100)}%</span></div>
                      <ProgressBar value={prog.percent} label={`${a.title} progress`} size="sm" />
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function IconCheck() {
  return <span aria-hidden="true" style={{ fontWeight: 900 }}>✓</span>;
}
