import type { AchievementDef } from '../../gamification/achievements';

const TIER: Record<string, { ring: string; inner: string; ribbon: string }> = {
  bronze: { ring: '#C77B3B', inner: '#FFE2C6', ribbon: '#9A5A20' },
  silver: { ring: '#7F93B4', inner: '#EEF3FB', ribbon: '#5A6D8E' },
  gold: { ring: '#E8A51B', inner: '#FFF1C6', ribbon: '#B57A00' },
};

/** Original SVG badge art: a medal with a tier ring and a short glyph. No emoji. */
export function BadgeMedal({ achievement, earned, size = 64 }: { achievement: AchievementDef; earned: boolean; size?: number }) {
  const t = TIER[achievement.tier] ?? TIER.bronze;
  const ring = earned ? t.ring : '#C9D4E8';
  const inner = earned ? t.inner : '#F1F5FC';
  const ribbon = earned ? t.ribbon : '#AEBBD4';
  const ink = earned ? '#2B3155' : '#8E9BB8';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" className="badge-medal">
      <path d="M20 4h9l5 14h-8z" fill={ribbon} opacity="0.85" />
      <path d="M44 4h-9l-5 14h8z" fill={ribbon} opacity="0.55" />
      <circle cx="32" cy="38" r="23" fill={ring} />
      <circle cx="32" cy="38" r="18.5" fill={inner} />
      <circle cx="32" cy="38" r="18.5" fill="none" stroke={ring} strokeWidth="2" strokeDasharray="3 4" opacity="0.7" />
      <text x="32" y="43.5" textAnchor="middle" fontSize={achievement.glyph.length > 2 ? 12 : 15} fontFamily="Fredoka, Nunito, sans-serif" fontWeight="700" fill={ink}>
        {achievement.glyph}
      </text>
      {!earned && (
        <g transform="translate(42 47)">
          <circle r="7.5" fill="#FFFFFF" stroke={ring} strokeWidth="2.5" />
          <path d="M-2.4 -2.4 L2.4 2.4 M2.4 -2.4 L-2.4 2.4" stroke={ring} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
