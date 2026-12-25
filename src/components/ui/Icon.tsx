import type { CSSProperties } from 'react';

export type IconName =
  | 'home'
  | 'learn'
  | 'revision'
  | 'medal'
  | 'profile'
  | 'globe'
  | 'tools'
  | 'studio'
  | 'info'
  | 'speaker'
  | 'pause'
  | 'play'
  | 'stop'
  | 'replay'
  | 'arrowRight'
  | 'arrowLeft'
  | 'lock'
  | 'check'
  | 'star'
  | 'flame'
  | 'clock'
  | 'close'
  | 'menu'
  | 'plus'
  | 'edit'
  | 'trash'
  | 'download'
  | 'upload'
  | 'sparkle'
  | 'map'
  | 'send'
  | 'eye';

const PATHS: Record<IconName, string> = {
  home: 'M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M9.5 19.5v-6h5v6',
  learn: 'M4 5.5c2.8-1 5-1 8 .5 3-1.5 5.2-1.5 8-.5v12c-2.8-1-5-1-8 .5-3-1.5-5.2-1.5-8-.5zM12 6v12',
  revision: 'M5 7.5h10a3 3 0 0 1 3 3v7.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 18zM8 4h10.5A1.5 1.5 0 0 1 20 5.5V13M8.5 11.5h7M8.5 15h5',
  medal: 'M8 3.5 12 9l4-5.5M12 9.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  globe: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c2.5 2.4 3.8 5.3 3.8 8.5s-1.3 6.1-3.8 8.5c-2.5-2.4-3.8-5.3-3.8-8.5S9.5 5.9 12 3.5z',
  tools: 'M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.3-.7-.7-2.3z',
  studio: 'M4 20h16M5 20V9.5L12 4l7 5.5V20M9 20v-6h6v6',
  info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 11v5.5M12 7.7v.6',
  speaker: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',
  pause: 'M8 5.5v13M16 5.5v13',
  play: 'M8 5.5v13l11-6.5z',
  stop: 'M6.5 6.5h11v11h-11z',
  replay: 'M4.5 12a7.5 7.5 0 1 0 2.3-5.4M4.5 4.5v4h4',
  arrowRight: 'M4.5 12h15M13.5 6l6 6-6 6',
  arrowLeft: 'M19.5 12h-15M10.5 6l-6 6 6 6',
  lock: 'M6.5 11h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  check: 'M4.5 12.5 9.5 17.5 19.5 6.5',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8z',
  flame: 'M12 21c3.3 0 5.5-2.2 5.5-5.3 0-2.4-1.3-4.1-2.6-5.6-.4 1.3-1 2-1.8 2.6.2-2.9-1.1-6-4.1-8.2.2 2.5-.9 4.3-2.2 6.2-.8 1.2-1.3 2.6-1.3 4.5C5.5 18.5 8.2 21 12 21z',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  plus: 'M12 5v14M5 12h14',
  edit: 'M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19zM14 6.5 17.5 10',
  trash: 'M4.5 6.5h15M9 6.5V4.5h6v2M6.5 6.5l.8 13h9.4l.8-13M10 10.5v5.5M14 10.5v5.5',
  download: 'M12 4v11M7.5 11l4.5 4.5L16.5 11M5 19.5h14',
  upload: 'M12 15.5V4.5M7.5 8.5 12 4l4.5 4.5M5 19.5h14',
  sparkle: 'M12 3.5l1.7 4.8 4.8 1.7-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z',
  map: 'M4 6.5 9 4.5l6 2 5-2v13l-5 2-6-2-5 2zM9 4.5v13M15 6.5v13',
  send: 'M4 11.5 20 4.5l-6 15-2.7-6.3z',
  eye: 'M3.5 12S6.5 6 12 6s8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
};

export function Icon({ name, size = 22, className, style, strokeWidth = 2 }: { name: IconName; size?: number; className?: string; style?: CSSProperties; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#3E7BFA" />
      <path d="M24 10 36 38h-6.4l-2.2-5.6h-7L18 38h-6zm0 9.6-2.2 6.2h4.4z" fill="#FFFFFF" />
      <path d="M37 9l1.4 3.6L42 14l-3.6 1.4L37 19l-1.4-3.6L32 14l3.6-1.4z" fill="#FFD166" />
    </svg>
  );
}
