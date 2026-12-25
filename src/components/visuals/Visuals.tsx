import { useState } from 'react';
import type { WidgetSpec } from '../../content/types';
import './visuals.css';

const ACCENT = '#3E7BFA';
const SOFT = '#E3EEFF';
const INK = '#232849';

function fracCells(parts: number, shaded: number) {
  const p = Math.max(1, Math.min(24, Math.round(parts)));
  const s = Math.max(0, Math.min(p, Math.round(shaded)));
  return { p, s };
}

function FractionBar({ parts, shaded, label }: { parts: number; shaded: number; label?: string }) {
  const { p, s } = fracCells(parts, shaded);
  const w = 320;
  const cellW = w / p;
  return (
    <g>
      {Array.from({ length: p }, (_, i) => (
        <rect key={i} x={i * cellW} y={0} width={cellW} height={44} fill={i < s ? ACCENT : SOFT} stroke="#FFFFFF" strokeWidth={2} />
      ))}
      <rect x={0} y={0} width={w} height={44} rx={8} fill="none" stroke={ACCENT} strokeWidth={3} />
      {label && (
        <text x={w / 2} y={68} textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>
          {label}
        </text>
      )}
    </g>
  );
}

function NumberLineViz({ min, max, ticks, marks }: { min: number; max: number; ticks: number; marks?: { value: number; label: string }[] }) {
  const x0 = 22;
  const x1 = 338;
  const n = Math.max(1, Math.min(24, Math.round(ticks)));
  const pos = (v: number) => x0 + ((v - min) / (max - min || 1)) * (x1 - x0);
  const labelEvery = n <= 8 ? 1 : n <= 12 ? 2 : Math.ceil(n / 8);
  return (
    <g>
      <line x1={x0} y1={54} x2={x1} y2={54} stroke={INK} strokeWidth={3} />
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = min + ((max - min) * i) / n;
        const x = pos(v);
        return (
          <g key={i}>
            <line x1={x} y1={46} x2={x} y2={62} stroke={INK} strokeWidth={2.5} />
            {i % labelEvery === 0 && (
              <text x={x} y={82} textAnchor="middle" fontSize="12" fill={INK}>
                {Number.isInteger(v) ? v : v.toFixed(1)}
              </text>
            )}
          </g>
        );
      })}
      {(marks ?? []).map((m, i) => (
        <g key={i}>
          <circle cx={pos(m.value)} cy={54} r={8} fill="#F26B21" stroke="#FFFFFF" strokeWidth={2.5} />
          <text x={pos(m.value)} y={28 + (i % 2) * 14} textAnchor="middle" fontSize="13" fontWeight="700" fill="#B84A12">
            {m.label}
          </text>
        </g>
      ))}
    </g>
  );
}

function PercentGrid({ shaded, label }: { shaded: number; label?: string }) {
  const s = Math.max(0, Math.min(100, Math.round(shaded)));
  return (
    <g>
      {Array.from({ length: 100 }, (_, i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        return <rect key={i} x={col * 16} y={row * 16} width={14} height={14} rx={2} fill={i < s ? ACCENT : SOFT} />;
      })}
      <text x={160} y={180} fontSize="15" fontWeight="700" fill={INK}>
        {s} out of 100 = {s}%{label ? ` · ${label}` : ''}
      </text>
    </g>
  );
}

function Particles({ state }: { state: 'solid' | 'liquid' | 'gas' }) {
  const points: { x: number; y: number }[] = [];
  if (state === 'solid') {
    for (let r = 0; r < 3; r += 1) for (let c = 0; c < 5; c += 1) points.push({ x: 70 + c * 32, y: 58 + r * 28 });
  } else if (state === 'liquid') {
    for (let i = 0; i < 15; i += 1) points.push({ x: 56 + ((i * 47) % 190), y: 104 + ((i * 29) % 28) });
  } else {
    for (let i = 0; i < 12; i += 1) points.push({ x: 42 + ((i * 71) % 230), y: 32 + ((i * 41) % 104) });
  }
  return (
    <g className={`particles particles--${state}`}>
      <rect x={0} y={0} width={320} height={150} rx={14} fill="#F6F9FF" stroke="#C9D8F5" strokeWidth={2} />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={8} fill={state === 'gas' ? '#7A5AE6' : state === 'liquid' ? '#2E9BE8' : '#4DBB6C'} style={{ animationDelay: `${(i % 6) * 0.25}s` }} />
      ))}
    </g>
  );
}

const CELL_PARTS: Record<string, { name: string; description: string }> = {
  membrane: { name: 'Cell membrane', description: 'A thin flexible layer around the cell that controls what enters and leaves.' },
  cytoplasm: { name: 'Cytoplasm', description: 'The jelly-like substance where most chemical reactions happen.' },
  nucleus: { name: 'Nucleus', description: 'Contains the genetic material (DNA) and controls the cell’s activities.' },
  mitochondria: { name: 'Mitochondria', description: 'Where aerobic respiration happens. They release energy for the cell.' },
  ribosomes: { name: 'Ribosomes', description: 'Tiny structures that make proteins.' },
  wall: { name: 'Cell wall', description: 'A rigid layer made of cellulose outside the membrane. It gives the cell shape and support.' },
  chloroplasts: { name: 'Chloroplasts', description: 'Contain chlorophyll and absorb light energy for photosynthesis.' },
  vacuole: { name: 'Permanent vacuole', description: 'A large space filled with cell sap that helps keep the cell firm.' },
};

function CellViz({ animal }: { animal: boolean }) {
  const [sel, setSel] = useState<string | null>(null);
  const ids: string[] = animal
    ? ['membrane', 'cytoplasm', 'nucleus', 'mitochondria', 'ribosomes']
    : ['wall', 'membrane', 'cytoplasm', 'nucleus', 'mitochondria', 'ribosomes', 'chloroplasts', 'vacuole'];
  const active = sel ? CELL_PARTS[sel] : null;
  const hi = (id: string) => (sel === id ? '#FFD166' : undefined);
  return (
    <g>
      {animal ? (
        <ellipse cx={170} cy={100} rx={140} ry={86} fill="#FFF3EA" stroke={hi('membrane') ?? '#E8A23A'} strokeWidth={5} onClick={() => setSel('membrane')} style={{ cursor: 'pointer' }} />
      ) : (
        <>
          <rect x={20} y={16} width={300} height={168} rx={18} fill="#FFFBE8" stroke={hi('wall') ?? '#7FA04A'} strokeWidth={8} onClick={() => setSel('wall')} style={{ cursor: 'pointer' }} />
          <rect x={30} y={26} width={280} height={148} rx={12} fill="#F2FAE3" stroke={hi('membrane') ?? '#9CC063'} strokeWidth={3} onClick={() => setSel('membrane')} style={{ cursor: 'pointer' }} />
          <ellipse cx={190} cy={100} rx={64} ry={44} fill="#DFF1FF" stroke={hi('vacuole') ?? '#8DC4EE'} strokeWidth={3} onClick={() => setSel('vacuole')} style={{ cursor: 'pointer' }} />
        </>
      )}
      <circle cx={animal ? 170 : 104} cy={animal ? 100 : 78} r={26} fill={hi('nucleus') ?? '#B79CF2'} stroke="#7A5AE6" strokeWidth={3} onClick={() => setSel('nucleus')} style={{ cursor: 'pointer' }} />
      <circle cx={animal ? 170 : 104} cy={animal ? 100 : 78} r={9} fill="#7A5AE6" onClick={() => setSel('nucleus')} />
      {[[animal ? 86 : 240, 70], [animal ? 250 : 244, 124], [animal ? 170 : 60, 152]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={17} ry={9} fill={hi('mitochondria') ?? '#FFB4A2'} stroke="#E8673C" strokeWidth={2.5} transform={`rotate(${i % 2 ? 24 : -18} ${x} ${y})`} onClick={() => setSel('mitochondria')} style={{ cursor: 'pointer' }} />
      ))}
      {[[animal ? 118 : 40, 112], [animal ? 214 : 158, 52], [animal ? 214 : 72, 136], [animal ? 128 : 236, 60], [animal ? 222 : 264, 148]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4.5} fill={hi('ribosomes') ?? '#4DBB6C'} onClick={() => setSel('ribosomes')} style={{ cursor: 'pointer' }} />
      ))}
      {!animal &&
        [[58, 52], [268, 72], [256, 140], [48, 132]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={13} ry={8} fill={hi('chloroplasts') ?? '#4DBB6C'} stroke="#2F8E4F" strokeWidth={2} transform={`rotate(${i % 2 ? 28 : -24} ${x} ${y})`} onClick={() => setSel('chloroplasts')} style={{ cursor: 'pointer' }} />
        ))}
      <rect x={70} y={158} width={160} height={40} rx={10} fill="none" onClick={() => setSel('cytoplasm')} style={{ cursor: 'pointer' }} />
      <text x={150} y={226} fontSize="13" textAnchor="middle" fill={INK} fontWeight={active ? 700 : 400}>
        {active ? `${active.name}: ${active.description}` : 'Choose a part below, or select it in the cell.'}
      </text>
      <foreignObject x={0} y={232} width={340} height={70}>
        <div className="cell-parts">
          {ids.map((id) => (
            <button key={id} type="button" className={`cell-chip${sel === id ? ' cell-chip--on' : ''}`} onClick={() => setSel(id)}>
              {CELL_PARTS[id].name}
            </button>
          ))}
        </div>
      </foreignObject>
    </g>
  );
}

function AtomViz({ symbol, element, protons, neutrons, electrons, shells }: { symbol: string; element: string; protons: number; neutrons: number; electrons: number; shells: number[] }) {
  const cx = 150;
  const cy = 118;
  const nucleus = { x: cx, y: cy };
  const particles: { x: number; y: number; p: boolean }[] = [];
  const total = Math.max(1, protons + neutrons);
  for (let i = 0; i < total; i += 1) {
    const angle = i * 2.4;
    const r = 4 + Math.sqrt(i) * 5.2;
    particles.push({ x: nucleus.x + Math.cos(angle) * r, y: nucleus.y + Math.sin(angle) * r, p: i % 2 === 0 });
  }
  const maxShell = Math.max(shells.length, 1);
  const R = 30 + maxShell * 27;
  return (
    <g>
      <text x={150} y={24} textAnchor="middle" fontSize="20" fontWeight="800" fill={INK}>
        {symbol} · {element}
      </text>
      {shells.map((count, i) => {
        const r = 30 + (i + 1) * 27;
        return (
          <g key={i}>
            <circle cx={nucleus.x} cy={nucleus.y} r={r} fill="none" stroke="#B8C9EE" strokeWidth={2} />
            {Array.from({ length: count }, (_, j) => {
              const a = (j / count) * Math.PI * 2 - Math.PI / 2 + i * 0.6;
              return <circle key={j} cx={nucleus.x + Math.cos(a) * r} cy={nucleus.y + Math.sin(a) * r} r={5} fill="#3E7BFA" stroke="#FFFFFF" strokeWidth={1.5} />;
            })}
          </g>
        );
      })}
      {particles.map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={6.5} fill={pt.p ? '#F26B21' : '#9AA7C7'} />
      ))}
      <text x={150} y={cy + R + 26} textAnchor="middle" fontSize="13" fill={INK}>
        Protons {protons} · Neutrons {neutrons} · Electrons {electrons}
      </text>
    </g>
  );
}

function RatioViz({ partsA, partsB, labelA, labelB }: { partsA: number; partsB: number; labelA?: string; labelB?: string }) {
  const a = Math.max(0, Math.round(partsA));
  const b = Math.max(0, Math.round(partsB));
  const total = Math.max(1, a + b);
  const wA = (a / total) * 300;
  return (
    <g>
      <text x={0} y={40} fontSize="14" fontWeight="700" fill={INK}>{labelA ?? 'A'} ({a})</text>
      <text x={300} y={40} fontSize="14" fontWeight="700" fill={INK} textAnchor="end">{labelB ?? 'B'} ({b})</text>
      <rect x={0} y={52} width={wA} height={34} rx={6} fill={ACCENT} />
      <rect x={wA} y={52} width={300 - wA} height={34} rx={6} fill="#F26B21" />
      <text x={150} y={112} textAnchor="middle" fontSize="14" fill={INK}>
        {labelA ?? 'A'} : {labelB ?? 'B'} = {a} : {b}
      </text>
    </g>
  );
}

function AngleViz({ degrees, label }: { degrees: number; label?: string }) {
  const d = Math.max(1, Math.min(359, degrees));
  const rad = (d * Math.PI) / 180;
  const vx = 36;
  const vy = 128;
  const L = 150;
  const ex = vx + Math.cos(rad) * L;
  const ey = vy - Math.sin(rad) * L;
  const arcR = 42;
  const ax = vx + arcR * Math.cos(rad);
  const ay = vy - arcR * Math.sin(rad);
  const large = d > 180 ? 1 : 0;
  return (
    <g>
      <line x1={vx} y1={vy} x2={vx + L} y2={vy} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <line x1={vx} y1={vy} x2={ex} y2={ey} stroke={ACCENT} strokeWidth={4} strokeLinecap="round" />
      <path d={`M ${vx + arcR} ${vy} A ${arcR} ${arcR} 0 ${large} 0 ${ax} ${ay}`} fill="none" stroke="#F26B21" strokeWidth={3} />
      <circle cx={vx} cy={vy} r={6} fill={INK} />
      <text x={vx + 56} y={vy - 26} fontSize="16" fontWeight="800" fill="#B84A12">
        {d}°{label ? ` · ${label}` : ''}
      </text>
    </g>
  );
}

function describe(spec: WidgetSpec): string {
  switch (spec.widget) {
    case 'fractionBar':
      return `Bar model showing ${spec.shaded} shaded parts out of ${spec.parts}${spec.compare ? `, compared with ${spec.compare.shaded} out of ${spec.compare.parts}` : ''}.`;
    case 'numberLine':
      return `Number line from ${spec.min} to ${spec.max}${spec.marks?.length ? ` with marks at ${spec.marks.map((m) => m.label).join(', ')}` : ''}.`;
    case 'percentGrid':
      return `Hundred square with ${spec.shaded} of 100 squares shaded.`;
    case 'particles':
      return `Particle model of a ${spec.initial ?? 'solid'}.`;
    case 'cell':
      return `Labelled diagram of a ${spec.animal ? 'typical animal cell' : 'typical plant cell'}.`;
    case 'atom':
      return `Atomic model of ${spec.element} (${spec.symbol}): ${spec.protons} protons, ${spec.neutrons} neutrons and ${spec.electrons} electrons.`;
    case 'timeline':
      return `Timeline with ${spec.events.length} events.`;
    case 'ratioBar':
      return `Bar model of a ratio with ${spec.partsA} parts and ${spec.partsB} parts.`;
    case 'angle':
      return `Diagram of an angle of ${spec.degrees} degrees.`;
    default:
      return 'Diagram';
  }
}

export function Visual({ spec, caption }: { spec: WidgetSpec; caption?: string }) {
  const [matter, setMatter] = useState<'solid' | 'liquid' | 'gas'>(spec.widget === 'particles' ? spec.initial ?? 'solid' : 'solid');

  let content: React.ReactNode = null;
  let viewBox = '0 0 340 200';
  let wide = true;

  switch (spec.widget) {
    case 'fractionBar': {
      const hasCompare = Boolean(spec.compare);
      viewBox = `0 0 340 ${hasCompare ? 170 : 90}`;
      content = (
        <>
          <g transform="translate(10 8)">
            <FractionBar parts={spec.parts} shaded={spec.shaded} label={spec.label} />
          </g>
          {spec.compare && (
            <g transform="translate(10 86)">
              <FractionBar parts={spec.compare.parts} shaded={spec.compare.shaded} label={spec.compare.label} />
            </g>
          )}
        </>
      );
      break;
    }
    case 'numberLine':
      viewBox = '0 0 360 96';
      content = <NumberLineViz min={spec.min} max={spec.max} ticks={spec.ticks} marks={spec.marks} />;
      break;
    case 'percentGrid':
      viewBox = '0 0 380 192';
      content = <PercentGrid shaded={spec.shaded} label={spec.label} />;
      break;
    case 'particles':
      viewBox = '0 0 320 150';
      content = <Particles state={matter} />;
      break;
    case 'cell':
      viewBox = '0 0 340 306';
      content = <CellViz animal={Boolean(spec.animal)} />;
      break;
    case 'atom':
      viewBox = `0 0 300 ${190 + Math.max(spec.shells.length, 1) * 27}`;
      content = <AtomViz symbol={spec.symbol} element={spec.element} protons={spec.protons} neutrons={spec.neutrons} electrons={spec.electrons} shells={spec.shells} />;
      break;
    case 'ratioBar':
      viewBox = '0 0 300 124';
      content = <RatioViz partsA={spec.partsA} partsB={spec.partsB} labelA={spec.labelA} labelB={spec.labelB} />;
      break;
    case 'angle':
      viewBox = '0 0 220 150';
      wide = false;
      content = <AngleViz degrees={spec.degrees} label={spec.label} />;
      break;
    case 'timeline':
      return (
        <figure className="visual visual--timeline">
          <ol className="timeline">
            {spec.events.map((e, i) => (
              <li key={i}>
                <span className="timeline__when">{e.when}</span>
                <span className="timeline__text">{e.text}</span>
              </li>
            ))}
          </ol>
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      );
    default:
      return null;
  }

  return (
    <figure className="visual">
      <div className="visual__stage">
        <svg viewBox={viewBox} className={`visual__svg${wide ? '' : ' visual__svg--narrow'}`} role="img" aria-label={describe(spec)}>
          {content}
        </svg>
      </div>
      {spec.widget === 'particles' && spec.interactive !== false && (
        <div className="visual__controls" role="group" aria-label="Choose a state of matter">
          {(['solid', 'liquid', 'gas'] as const).map((s) => (
            <button key={s} type="button" className={`pill-btn${matter === s ? ' pill-btn--active' : ''}`} aria-pressed={matter === s} onClick={() => setMatter(s)}>
              {s[0].toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
