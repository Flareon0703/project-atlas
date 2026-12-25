import type { CSSProperties } from 'react';
import type { TutorExpression } from '../../content/types';
import { getTutor } from '../../data/tutors';
import type { TutorDef } from '../../curriculum/types';
import { SPECIES_PALETTES, speciesKeyOf, type SpeciesKey, type SpeciesPalette } from './palettes';
import './characters.css';

export interface TutorCharacterProps {
  tutorId?: string;
  tutor?: TutorDef;
  size?: number;
  expression?: TutorExpression;
  /** When true the character uses the speaking (talking mouth + nod) animation. */
  speaking?: boolean;
  /** 'full' shows body and head; 'face' crops to the head for chips and cards. */
  crop?: 'full' | 'face';
  decorative?: boolean;
  className?: string;
  style?: CSSProperties;
}

const STAR = 'M0,-1 L0.29,-0.34 L1,-0.28 L0.46,0.16 L0.62,0.86 L0,0.5 L-0.62,0.86 L-0.46,0.16 L-1,-0.28 L-0.29,-0.34 Z';

function Star({ x, y, scale, fill, rotate = 0, opacity = 1 }: { x: number; y: number; scale: number; fill: string; rotate?: number; opacity?: number }) {
  return <path d={STAR} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} fill={fill} opacity={opacity} />;
}

function OutfitColours(outfit: TutorDef['outfit'], accent: string, accentSoft: string): { body: string; sleeve: string; trim: string; shirt: string } {
  switch (outfit) {
    case 'hoodie':
      return { body: '#293B76', sleeve: '#293B76', trim: '#1E2C5A', shirt: '#F7F5FF' };
    case 'coat':
      return { body: '#33436F', sleeve: '#33436F', trim: accentSoft, shirt: '#F7F5FF' };
    case 'cardigan':
      return { body: '#46527A', sleeve: '#46527A', trim: '#F7F5FF', shirt: '#F7F5FF' };
    case 'waistcoat':
      return { body: accent, sleeve: '#FFF8EC', trim: '#FFF8EC', shirt: '#FFF8EC' };
    case 'overalls':
      return { body: '#3F5B8F', sleeve: '#FFF4E4', trim: '#2C426B', shirt: '#FFF4E4' };
    case 'suit':
      return { body: '#2C3A6A', sleeve: '#2C3A6A', trim: '#F7F5FF', shirt: '#FFFFFF' };
    default:
      return { body: '#293B76', sleeve: '#293B76', trim: '#1E2C5A', shirt: '#F7F5FF' };
  }
}

/* ----------------------------- back features ----------------------------- */

function BackHeadFeatures({ sk, p }: { sk: SpeciesKey; p: SpeciesPalette }) {
  switch (sk) {
    case 'fox':
      return (
        <g>
          <path d="M56 74 L64 28 L94 54 Z" fill={p.fur} />
          <path d="M144 74 L136 28 L106 54 Z" fill={p.fur} />
          <path d="M64 62 L68 40 L82 54 Z" fill={p.dark} />
          <path d="M136 62 L132 40 L118 54 Z" fill={p.dark} />
        </g>
      );
    case 'dog':
      return (
        <g>
          <ellipse cx="48" cy="96" rx="18" ry="32" fill={p.dark} transform="rotate(14 48 96)" />
          <ellipse cx="152" cy="96" rx="18" ry="32" fill={p.dark} transform="rotate(-14 152 96)" />
        </g>
      );
    case 'redpanda':
      return (
        <g>
          <circle cx="60" cy="64" r="21" fill={p.fur} />
          <circle cx="140" cy="64" r="21" fill={p.fur} />
          <circle cx="60" cy="66" r="12" fill={p.light} />
          <circle cx="140" cy="66" r="12" fill={p.light} />
        </g>
      );
    case 'cat':
      return (
        <g>
          <path d="M60 76 L66 34 L92 54 Z" fill={p.fur} />
          <path d="M140 76 L134 34 L108 54 Z" fill={p.fur} />
          <path d="M67 66 L70 46 L82 56 Z" fill="#FFC7CF" />
          <path d="M133 66 L130 46 L118 56 Z" fill="#FFC7CF" />
        </g>
      );
    case 'raccoon':
      return (
        <g>
          <path d="M60 74 L68 40 L92 56 Z" fill={p.fur} />
          <path d="M140 74 L132 40 L108 56 Z" fill={p.fur} />
          <path d="M68 64 L71 48 L82 57 Z" fill={p.dark} />
          <path d="M132 64 L129 48 L118 57 Z" fill={p.dark} />
        </g>
      );
    case 'parrot':
      return (
        <g>
          <ellipse cx="100" cy="46" rx="10" ry="22" fill={p.dark} transform="rotate(-22 100 46)" />
          <ellipse cx="100" cy="42" rx="10" ry="24" fill={p.fur} transform="rotate(4 100 42)" />
          <ellipse cx="102" cy="46" rx="9" ry="20" fill={p.dark} transform="rotate(26 102 46)" />
        </g>
      );
    case 'deer':
      return (
        <g stroke={p.dark} strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M74 62 Q64 42 70 26" />
          <path d="M70 44 Q58 38 54 28" />
          <path d="M68 34 Q76 26 82 22" />
          <path d="M126 62 Q136 42 130 26" />
          <path d="M130 44 Q142 38 146 28" />
          <path d="M132 34 Q124 26 118 22" />
          <ellipse cx="46" cy="88" rx="20" ry="12" fill={p.fur} stroke="none" transform="rotate(-28 46 88)" />
          <ellipse cx="154" cy="88" rx="20" ry="12" fill={p.fur} stroke="none" transform="rotate(28 154 88)" />
          <ellipse cx="46" cy="88" rx="11" ry="6" fill={p.light} stroke="none" transform="rotate(-28 46 88)" />
          <ellipse cx="154" cy="88" rx="11" ry="6" fill={p.light} stroke="none" transform="rotate(28 154 88)" />
        </g>
      );
    case 'elephant':
      return (
        <g>
          <ellipse cx="40" cy="106" rx="30" ry="38" fill={p.fur} />
          <ellipse cx="160" cy="106" rx="30" ry="38" fill={p.fur} />
          <ellipse cx="42" cy="108" rx="20" ry="27" fill={p.light} opacity="0.8" />
          <ellipse cx="158" cy="108" rx="20" ry="27" fill={p.light} opacity="0.8" />
        </g>
      );
    case 'meerkat':
      return (
        <g>
          <circle cx="60" cy="64" r="12" fill={p.dark} />
          <circle cx="140" cy="64" r="12" fill={p.dark} />
          <circle cx="60" cy="64" r="6" fill={p.light} />
          <circle cx="140" cy="64" r="6" fill={p.light} />
        </g>
      );
    case 'cheetah':
      return (
        <g>
          <circle cx="60" cy="62" r="15" fill={p.fur} />
          <circle cx="140" cy="62" r="15" fill={p.fur} />
          <circle cx="60" cy="62" r="7" fill={p.dark} />
          <circle cx="140" cy="62" r="7" fill={p.dark} />
        </g>
      );
    case 'badger':
      return (
        <g>
          <circle cx="58" cy="64" r="14" fill={p.dark} />
          <circle cx="142" cy="64" r="14" fill={p.dark} />
          <circle cx="58" cy="64" r="7" fill={p.light} />
          <circle cx="142" cy="64" r="7" fill={p.light} />
        </g>
      );
    case 'peacock':
      return (
        <g>
          {[-40, -20, 0, 20, 40].map((a) => (
            <g key={a} transform={`rotate(${a} 100 60)`}>
              <ellipse cx="100" cy="38" rx="6.5" ry="20" fill="#1FA79E" />
              <circle cx="100" cy="22" r="5.5" fill="#F6C445" />
              <circle cx="100" cy="22" r="2.4" fill="#1B5AA0" />
            </g>
          ))}
        </g>
      );
    case 'hedgehog': {
      const pts: string[] = [];
      const spikes = 15;
      for (let i = 0; i <= spikes * 2; i += 1) {
        const angle = Math.PI + (i / (spikes * 2)) * Math.PI; // from left to right over the top
        const outer = i % 2 === 0;
        const r = outer ? 76 : 58;
        const x = 100 + Math.cos(angle) * r;
        const y = 110 + Math.sin(angle) * r;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return (
        <g>
          <polygon points={`${pts.join(' ')} 156,120 44,120`} fill={p.dark} />
          <ellipse cx="60" cy="70" rx="10" ry="10" fill={p.fur} />
          <ellipse cx="140" cy="70" rx="10" ry="10" fill={p.fur} />
        </g>
      );
    }
    case 'owl':
      return (
        <g>
          <path d="M58 76 L60 34 L88 58 Z" fill={p.fur} />
          <path d="M142 76 L140 34 L112 58 Z" fill={p.fur} />
          <path d="M64 66 L65 46 L78 58 Z" fill={p.dark} />
          <path d="M136 66 L135 46 L122 58 Z" fill={p.dark} />
        </g>
      );
    case 'chameleon':
      return (
        <g>
          <path d="M58 84 Q70 48 100 42 Q130 48 142 84 Z" fill={p.dark} />
          <circle cx="62" cy="92" r="19" fill={p.fur} />
          <circle cx="138" cy="92" r="19" fill={p.fur} />
        </g>
      );
    case 'tortoise':
      return (
        <g>
          <path d="M62 68 Q100 44 138 68" stroke={p.dark} strokeWidth="7" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'squirrel':
      return (
        <g>
          <path d="M60 74 L64 40 L88 58 Z" fill={p.fur} />
          <path d="M140 74 L136 40 L112 58 Z" fill={p.fur} />
          <path d="M64 44 L68 30 L74 42 Z" fill={p.dark} />
          <path d="M136 44 L132 30 L126 42 Z" fill={p.dark} />
        </g>
      );
    case 'magpie':
      return (
        <g>
          <ellipse cx="92" cy="52" rx="8" ry="16" fill={p.dark} transform="rotate(-18 92 52)" />
          <ellipse cx="104" cy="50" rx="8" ry="17" fill={p.fur} transform="rotate(16 104 50)" />
        </g>
      );
    case 'beaver':
      return (
        <g>
          <circle cx="60" cy="64" r="12" fill={p.fur} />
          <circle cx="140" cy="64" r="12" fill={p.fur} />
          <circle cx="60" cy="64" r="6" fill={p.dark} />
          <circle cx="140" cy="64" r="6" fill={p.dark} />
        </g>
      );
    case 'otter':
      return (
        <g>
          <circle cx="60" cy="64" r="13" fill={p.fur} />
          <circle cx="140" cy="64" r="13" fill={p.fur} />
          <circle cx="60" cy="66" r="6.5" fill={p.light} />
          <circle cx="140" cy="66" r="6.5" fill={p.light} />
        </g>
      );
    default:
      return null;
  }
}

/** Features that sit behind the whole body (tails). */
function BackBodyFeatures({ sk, p }: { sk: SpeciesKey; p: SpeciesPalette }) {
  if (sk === 'squirrel') {
    return (
      <g>
        <path d="M146 212 Q196 190 182 140 Q172 104 144 118 Q128 132 142 152 Q152 170 134 190 Z" fill={p.fur} />
        <path d="M150 200 Q178 184 170 150 Q164 130 150 136" stroke={p.light} strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.75" />
      </g>
    );
  }
  if (sk === 'chameleon') {
    return (
      <g stroke={p.fur} strokeWidth="13" fill="none" strokeLinecap="round">
        <path d="M150 206 Q186 200 182 172 Q176 148 156 156 Q142 164 152 178 Q160 188 146 178" />
      </g>
    );
  }
  if (sk === 'magpie') {
    return (
      <g>
        <path d="M140 206 Q176 196 170 166 L150 176 Z" fill={p.dark} />
      </g>
    );
  }
  return null;
}

/* ----------------------------- outfit and body ----------------------------- */

function Body({ outfit, accent, soft }: { outfit: TutorDef['outfit']; accent: string; soft: string }) {
  const c = OutfitColours(outfit, accent, soft);
  const hood = outfit === 'hoodie';
  return (
    <g>
      {hood && <ellipse cx="100" cy="112" rx="69" ry="64" fill={c.trim} />}
      {/* torso */}
      <path d="M52 224 Q46 170 74 152 L126 152 Q154 170 148 224 Q100 230 52 224 Z" fill={c.body} />
      {/* sleeves */}
      <ellipse cx="40" cy="192" rx="13" ry="21" fill={c.sleeve} transform="rotate(10 40 192)" />
      <ellipse cx="160" cy="192" rx="13" ry="21" fill={c.sleeve} transform="rotate(-10 160 192)" />
      {/* outfit details */}
      {outfit === 'hoodie' && (
        <g>
          <path d="M80 186 H120 Q124 204 100 206 Q76 204 80 186 Z" fill={c.trim} opacity="0.55" />
          <line x1="90" y1="154" x2="88" y2="172" stroke={c.shirt} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="110" y1="154" x2="112" y2="172" stroke={c.shirt} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {(outfit === 'coat' || outfit === 'suit' || outfit === 'cardigan') && (
        <g>
          <path d="M84 152 L100 182 L116 152 Z" fill={outfit === 'cardigan' ? c.shirt : '#FFFFFF'} />
          {outfit === 'suit' && <path d="M100 158 L93 172 L100 168 L107 172 Z" fill={accent} />}
          {outfit === 'coat' && <path d="M86 152 L72 164 L82 184 L98 178 Z" fill={c.trim} opacity="0.9" />}
          {outfit === 'coat' && <path d="M114 152 L128 164 L118 184 L102 178 Z" fill={c.trim} opacity="0.9" />}
          {outfit === 'cardigan' && (
            <g fill="#F6E3B4">
              <circle cx="100" cy="190" r="2.6" />
              <circle cx="100" cy="200" r="2.6" />
              <circle cx="100" cy="210" r="2.6" />
            </g>
          )}
        </g>
      )}
      {outfit === 'waistcoat' && (
        <g>
          <path d="M72 154 L94 154 L100 190 L88 222 L58 220 Q52 178 72 154 Z" fill={accent} />
          <path d="M128 154 L106 154 L100 190 L112 222 L142 220 Q148 178 128 154 Z" fill={accent} />
          <g fill="#FFF3D6">
            <circle cx="100" cy="196" r="2.8" />
            <circle cx="100" cy="206" r="2.8" />
            <circle cx="100" cy="216" r="2.8" />
          </g>
          <path d="M88 154 Q100 176 112 154" stroke={accent} strokeWidth="5" fill="none" />
        </g>
      )}
      {outfit === 'overalls' && (
        <g>
          <rect x="74" y="176" width="52" height="44" rx="8" fill={c.body} />
          <rect x="76" y="150" width="9" height="34" rx="4" fill={c.body} transform="rotate(-8 76 150)" />
          <rect x="115" y="150" width="9" height="34" rx="4" fill={c.body} transform="rotate(8 115 150)" />
          <circle cx="80" cy="180" r="2.6" fill="#F6E3B4" />
          <circle cx="120" cy="180" r="2.6" fill="#F6E3B4" />
          <path d="M88 190 H112 V204 Q100 210 88 204 Z" fill={c.trim} opacity="0.6" />
        </g>
      )}
      {/* Atlas badge on hoodie */}
      {outfit === 'hoodie' && (
        <g transform="translate(100 196)">
          <circle r="10.5" fill={accent} />
          <Star x={0} y={0} scale={6.2} fill="#FFFFFF" />
        </g>
      )}
      {/* paws */}
      <ellipse cx="38" cy="210" rx="11" ry="9" fill="#F3D9BC" opacity="0.95" />
      <ellipse cx="162" cy="210" rx="11" ry="9" fill="#F3D9BC" opacity="0.95" />
    </g>
  );
}

/* ----------------------------- face parts ----------------------------- */

const EYE_LEFT = 80;
const EYE_RIGHT = 120;
const EYE_Y = 106;

function FacePatches({ sk, p }: { sk: SpeciesKey; p: SpeciesPalette }) {
  switch (sk) {
    case 'raccoon':
      return (
        <g>
          <path d="M54 96 Q100 86 146 96 L146 112 Q140 128 100 128 Q60 128 54 112 Z" fill={p.dark} />
          <ellipse cx="78" cy="92" rx="15" ry="7" fill={p.light} transform="rotate(-12 78 92)" />
          <ellipse cx="122" cy="92" rx="15" ry="7" fill={p.light} transform="rotate(12 122 92)" />
          <ellipse cx="100" cy="136" rx="34" ry="22" fill={p.light} />
        </g>
      );
    case 'badger':
      return (
        <g>
          <path d="M100 56 Q92 86 78 104 Q66 120 74 140 Q90 134 96 112 Q100 96 100 56 Z" fill={p.dark} />
          <path d="M100 56 Q108 86 122 104 Q134 120 126 140 Q110 134 104 112 Q100 96 100 56 Z" fill={p.dark} />
          <path d="M100 56 Q94 90 88 112 Q82 130 86 144 L114 144 Q118 130 112 112 Q106 90 100 56 Z" fill={p.light} />
          <ellipse cx="100" cy="136" rx="22" ry="16" fill={p.light} />
        </g>
      );
    case 'meerkat':
      return (
        <g>
          <ellipse cx="80" cy="106" rx="17" ry="17" fill={p.dark} opacity="0.85" />
          <ellipse cx="120" cy="106" rx="17" ry="17" fill={p.dark} opacity="0.85" />
          <ellipse cx="100" cy="134" rx="28" ry="20" fill={p.light} />
        </g>
      );
    case 'cheetah':
      return (
        <g fill={p.dark}>
          <ellipse cx="100" cy="78" rx="5" ry="6" />
          <circle cx="82" cy="74" r="3.4" />
          <circle cx="118" cy="74" r="3.4" />
          <circle cx="62" cy="104" r="3" opacity="0.8" />
          <circle cx="138" cy="104" r="3" opacity="0.8" />
          <path d="M84 112 Q80 126 88 136" stroke={p.dark} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M116 112 Q120 126 112 136" stroke={p.dark} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <ellipse cx="100" cy="136" rx="30" ry="21" fill={p.light} />
        </g>
      );
    case 'redpanda':
      return (
        <g>
          <ellipse cx="78" cy="90" rx="15" ry="8" fill={p.light} transform="rotate(-14 78 90)" />
          <ellipse cx="122" cy="90" rx="15" ry="8" fill={p.light} transform="rotate(14 122 90)" />
          <ellipse cx="52" cy="126" rx="16" ry="13" fill={p.light} />
          <ellipse cx="148" cy="126" rx="16" ry="13" fill={p.light} />
          <ellipse cx="100" cy="134" rx="32" ry="23" fill={p.light} />
        </g>
      );
    case 'owl':
      return (
        <g>
          <ellipse cx="80" cy="106" rx="27" ry="29" fill={p.light} />
          <ellipse cx="120" cy="106" rx="27" ry="29" fill={p.light} />
          <ellipse cx="100" cy="138" rx="32" ry="22" fill={p.belly} />
        </g>
      );
    case 'hedgehog':
      return (
        <g>
          <ellipse cx="100" cy="112" rx="46" ry="42" fill={p.light} />
          <ellipse cx="100" cy="138" rx="30" ry="20" fill={p.belly} />
        </g>
      );
    case 'penguin':
      return (
        <g>
          <path d="M100 60 Q62 64 58 106 Q56 144 100 152 Q144 144 142 106 Q138 64 100 60 Z" fill={p.light} />
        </g>
      );
    case 'chameleon':
      return (
        <g>
          <ellipse cx="100" cy="136" rx="32" ry="21" fill={p.light} />
        </g>
      );
    default:
      return (
        <g>
          {(sk === 'otter' || sk === 'fox' || sk === 'squirrel' || sk === 'beaver' || sk === 'cat') && (
            <>
              <path d="M56 122 L38 116 L50 136 Z" fill={p.light} />
              <path d="M144 122 L162 116 L150 136 Z" fill={p.light} />
            </>
          )}
          <ellipse cx="100" cy="134" rx="31" ry="22" fill={p.light} />
        </g>
      );
  }
}

function NoseAndBeak({ sk, p }: { sk: SpeciesKey; p: SpeciesPalette }) {
  switch (sk) {
    case 'owl':
    case 'parrot':
    case 'magpie':
    case 'peacock':
    case 'penguin':
      return (
        <g>
          <path d="M88 114 Q100 104 112 114 Q107 132 100 138 Q93 132 88 114 Z" fill={p.beak ?? '#F6B93B'} />
          <path d="M90 116 Q100 110 110 116" stroke={p.dark} strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
        </g>
      );
    case 'elephant':
      return (
        <g>
          <path d="M100 116 Q104 140 98 160 Q94 178 106 180 Q116 182 114 170" stroke={p.fur} strokeWidth="24" fill="none" strokeLinecap="round" />
          <path d="M100 116 Q104 140 98 160 Q94 178 106 180" stroke={p.dark} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.35" />
        </g>
      );
    case 'beaver':
      return (
        <g>
          <ellipse cx="100" cy="122" rx="9" ry="6.5" fill={p.dark} />
          <rect x="93" y="134" width="14" height="15" rx="3.5" fill="#FFFFFF" stroke={p.dark} strokeWidth="2" />
          <line x1="100" y1="134" x2="100" y2="149" stroke={p.dark} strokeWidth="2" />
        </g>
      );
    case 'deer':
      return (
        <g>
          <ellipse cx="100" cy="120" rx="10" ry="7" fill={p.dark} />
          <ellipse cx="94" cy="119" rx="2" ry="1.4" fill="#FFFFFF" opacity="0.6" />
        </g>
      );
    case 'tortoise':
      return (
        <g>
          <ellipse cx="94" cy="120" rx="2.6" ry="3" fill={p.dark} />
          <ellipse cx="106" cy="120" rx="2.6" ry="3" fill={p.dark} />
        </g>
      );
    case 'hedgehog':
      return (
        <g>
          <ellipse cx="100" cy="120" rx="9" ry="7" fill={p.ink} />
          <ellipse cx="97" cy="117.5" rx="2.2" ry="1.3" fill="#FFFFFF" opacity="0.5" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M92 118 Q100 114 108 118 Q106 126 100 128 Q94 126 92 118 Z" fill={p.ink} />
          <ellipse cx="97" cy="118" rx="1.8" ry="1" fill="#FFFFFF" opacity="0.45" />
        </g>
      );
  }
}

function Whiskers({ sk, p }: { sk: SpeciesKey; p: SpeciesPalette }) {
  if (!['otter', 'cat', 'fox', 'squirrel', 'redpanda'].includes(sk)) return null;
  return (
    <g stroke={p.ink} strokeWidth="2" strokeLinecap="round" opacity="0.45">
      <line x1="66" y1="132" x2="42" y2="126" />
      <line x1="66" y1="138" x2="42" y2="140" />
      <line x1="134" y1="132" x2="158" y2="126" />
      <line x1="134" y1="138" x2="158" y2="140" />
    </g>
  );
}

function Glasses() {
  return (
    <g stroke="#C68A2E" strokeWidth="4" fill="none" strokeLinecap="round">
      <circle cx="80" cy="106" r="20" fill="rgba(255,255,255,0.18)" />
      <circle cx="120" cy="106" r="20" fill="rgba(255,255,255,0.18)" />
      <path d="M100 106 Q104 100 100 96" />
      <line x1="60" y1="102" x2="48" y2="98" />
      <line x1="140" y1="102" x2="152" y2="98" />
    </g>
  );
}

/* ----------------------------- eyes and mouth ----------------------------- */

function Eyes({ sk, expr, p }: { sk: SpeciesKey; expr: TutorExpression; p: SpeciesPalette }) {
  const closed = expr === 'happy' || expr === 'celebration';
  const excited = expr === 'excited';
  const big = sk === 'owl' || sk === 'chameleon';
  const dx = expr === 'thinking' ? 4 : 0;
  const dy = expr === 'thinking' ? -3 : 0;

  if (closed) {
    return (
      <g stroke={p.ink} strokeWidth="5" fill="none" strokeLinecap="round">
        <path d={`M${EYE_LEFT - 12} ${EYE_Y + 2} Q${EYE_LEFT} ${EYE_Y - 14} ${EYE_LEFT + 12} ${EYE_Y + 2}`} />
        <path d={`M${EYE_RIGHT - 12} ${EYE_Y + 2} Q${EYE_RIGHT} ${EYE_Y - 14} ${EYE_RIGHT + 12} ${EYE_Y + 2}`} />
      </g>
    );
  }
  if (sk === 'chameleon') {
    return (
      <g>
        <circle cx="72" cy="100" r="19" fill={p.light} stroke={p.dark} strokeWidth="4" />
        <circle cx="128" cy="100" r="19" fill={p.light} stroke={p.dark} strokeWidth="4" />
        <circle cx={72 + dx * 1.4} cy={102 + dy} r="8.5" fill={p.ink} />
        <circle cx={128 + dx * 1.4} cy={102 + dy} r="8.5" fill={p.ink} />
        <circle cx={69 + dx * 1.4} cy={99 + dy} r="2.6" fill="#FFFFFF" />
        <circle cx={125 + dx * 1.4} cy={99 + dy} r="2.6" fill="#FFFFFF" />
      </g>
    );
  }
  const rx = big ? 14 : 13;
  const ry = excited ? 17 : big ? 16 : 14.5;
  return (
    <g>
      {[EYE_LEFT, EYE_RIGHT].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={EYE_Y} rx={rx} ry={ry} fill="#FFFFFF" stroke={p.ink} strokeWidth="2.4" />
          <circle cx={cx + dx} cy={EYE_Y + 2 + dy} r={big ? 7.6 : 6.4} fill={p.ink} />
          <circle cx={cx - 2 + dx} cy={EYE_Y - 2 + dy} r={excited ? 3 : 2.2} fill="#FFFFFF" />
          {excited && <circle cx={cx + 4 + dx} cy={EYE_Y + 6 + dy} r="1.5" fill="#FFFFFF" />}
        </g>
      ))}
    </g>
  );
}

function Brows({ expr, p }: { expr: TutorExpression; p: SpeciesPalette }) {
  const leftLift = expr === 'thinking' || expr === 'explaining' ? -4 : expr === 'excited' || expr === 'celebration' || expr === 'happy' ? -3 : 0;
  const rightLift = expr === 'explaining' || expr === 'excited' || expr === 'celebration' || expr === 'happy' ? -4 : expr === 'supportive' ? -2 : 0;
  const tiltL = expr === 'supportive' ? -8 : expr === 'thinking' ? -10 : 0;
  const tiltR = expr === 'supportive' ? 8 : 0;
  return (
    <g stroke={p.ink} strokeWidth="3.6" strokeLinecap="round" fill="none" opacity="0.8">
      <path d={`M68 ${88 + leftLift} Q80 ${82 + leftLift} 92 ${88 + leftLift}`} transform={`rotate(${tiltL} 80 86)`} />
      <path d={`M108 ${88 + rightLift} Q120 ${82 + rightLift} 132 ${88 + rightLift}`} transform={`rotate(${tiltR} 120 86)`} />
    </g>
  );
}

function Mouth({ expr, p, hasBeak }: { expr: TutorExpression; p: SpeciesPalette; hasBeak: boolean }) {
  if (hasBeak) return null;
  const y = 140;
  const stroke = { stroke: p.ink, strokeWidth: 4.2, fill: 'none', strokeLinecap: 'round' as const };
  switch (expr) {
    case 'speaking':
    case 'explaining':
      return <ellipse className="char-mouth-open" cx="100" cy={y + 2} rx="9.5" ry="8" fill="#5A2430" stroke={p.ink} strokeWidth="2.4" />;
    case 'thinking':
      return <circle cx="104" cy={y + 1} r="3.6" {...stroke} />;
    case 'excited':
      return (
        <g>
          <path d="M85 136 Q100 160 115 136 Z" fill="#5A2430" stroke={p.ink} strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="100" cy="149" rx="5.5" ry="3.4" fill="#F28B9B" />
        </g>
      );
    case 'celebration':
      return (
        <g className="char-mouth-open">
          <path d="M84 134 Q100 162 116 134 Z" fill="#5A2430" stroke={p.ink} strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="100" cy="149" rx="6" ry="3.6" fill="#F28B9B" />
        </g>
      );
    case 'happy':
      return <path d="M84 134 Q100 152 116 134" {...stroke} />;
    case 'supportive':
      return <path d="M89 138 Q100 146 111 138" {...stroke} />;
    default:
      return <path d="M88 138 Q100 147 112 138" {...stroke} />;
  }
}

function Scarf({ accent }: { accent: string }) {
  return (
    <g>
      <path d="M64 146 Q100 166 136 146 L134 164 Q100 182 66 164 Z" fill={accent} />
      <path d="M70 160 Q84 190 78 214 L94 216 Q98 188 88 164 Z" fill={accent} />
      <Star x={82} y={202} scale={7} fill="#FFFFFF" opacity={0.95} />
      <path d="M66 155 Q100 174 134 155" stroke="#FFFFFF" strokeWidth="2.4" fill="none" opacity="0.35" />
    </g>
  );
}

/* ----------------------------- main component ----------------------------- */

export function TutorCharacter({
  tutorId,
  tutor,
  size = 160,
  expression = 'idle',
  speaking = false,
  crop = 'full',
  decorative = false,
  className = '',
  style,
}: TutorCharacterProps) {
  const t = tutor ?? getTutor(tutorId);
  const sk = speciesKeyOf(t.species);
  const p = SPECIES_PALETTES[sk];
  const expr: TutorExpression = speaking ? 'speaking' : expression;
  const accent = t.id === 'tavi' ? t.color : t.color;
  const soft = t.colorSoft;
  const hasBeak = ['owl', 'parrot', 'magpie', 'peacock', 'penguin'].includes(sk);
  const raiseArm = expr === 'explaining' || expr === 'excited' || expr === 'celebration';

  const label = decorative ? undefined : `${t.name} the ${t.species}, ${t.role}`;
  const viewBox = crop === 'face' ? '36 40 128 122' : '0 0 200 232';

  return (
    <svg
      className={`atlas-char atlas-char--${sk} atlas-char--${expr} atlas-char--${t.outfit} ${className}`.trim()}
      viewBox={viewBox}
      width={size}
      role={decorative ? undefined : 'img'}
      aria-label={label}
      aria-hidden={decorative ? true : undefined}
      style={{ ...style, ['--char-accent' as string]: accent, ['--char-soft' as string]: soft }}
    >
      {crop === 'full' && <ellipse cx="100" cy="227" rx="62" ry="7" fill="rgba(29, 43, 86, 0.14)" />}
      <g className="char-anim char-anim--body">
        <BackBodyFeatures sk={sk} p={p} />
        <Body outfit={t.outfit} accent={accent} soft={soft} />
        {raiseArm && (
          <g className="char-arm char-arm--raised">
            <path d="M150 176 Q170 172 172 156" stroke={OutfitColours(t.outfit, accent, soft).sleeve} strokeWidth="22" fill="none" strokeLinecap="round" />
            <ellipse cx="172" cy="150" rx="11" ry="12" fill="#F3D9BC" />
          </g>
        )}
      </g>
      <g className="char-anim char-anim--head">
        <g className="char-head">
          <BackHeadFeatures sk={sk} p={p} />
          <ellipse cx="100" cy="106" rx="57" ry="52" fill={p.fur} />
          <ellipse cx="82" cy="80" rx="22" ry="12" fill="#FFFFFF" opacity="0.1" transform="rotate(-18 82 80)" />
          <FacePatches sk={sk} p={p} />
          <Brows expr={expr} p={p} />
          <Eyes sk={sk} expr={expr} p={p} />
          <NoseAndBeak sk={sk} p={p} />
          <Mouth expr={expr} p={p} hasBeak={hasBeak} />
          <Whiskers sk={sk} p={p} />
          {sk === 'hedgehog' && t.id === 'quill' && <Glasses />}
          {expr !== 'thinking' && expr !== 'supportive' && (
            <g opacity="0.45">
              <ellipse cx="62" cy="126" rx="9" ry="5.5" fill="#FF8E9E" />
              <ellipse cx="138" cy="126" rx="9" ry="5.5" fill="#FF8E9E" />
            </g>
          )}
        </g>
        {t.id === 'tavi' && <Scarf accent={accent} />}
        {(expr === 'excited' || expr === 'celebration') && (
          <g className="char-sparkles">
            <g className="char-sparkle char-sparkle--1"><Star x={34} y={56} scale={9} fill={accent} /></g>
            <g className="char-sparkle char-sparkle--2"><Star x={168} y={48} scale={11} fill="#F6C445" /></g>
            <g className="char-sparkle char-sparkle--3"><Star x={162} y={92} scale={7} fill="#F28B9B" /></g>
          </g>
        )}
      </g>
    </svg>
  );
}

/** Small circular character chip used in headers, lists and chat. */
export function TutorFace({ tutorId, size = 48, expression = 'idle', speaking = false }: { tutorId: string; size?: number; expression?: TutorExpression; speaking?: boolean }) {
  const t = getTutor(tutorId);
  return (
    <span className="tutor-face" style={{ width: size, height: size, background: t.colorSoft }}>
      <TutorCharacter tutor={t} size={size * 1.22} expression={expression} speaking={speaking} crop="face" decorative />
    </span>
  );
}
