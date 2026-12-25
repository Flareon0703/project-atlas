import { useSyncExternalStore } from 'react';
import { STATUS_LABEL, type VerificationStatus } from '../../curriculum/types';
import { Icon, type IconName } from './Icon';

export function ProgressBar({ value, label, tone = 'blue', size = 'md' }: { value: number; label?: string; tone?: 'blue' | 'sun' | 'mint'; size?: 'sm' | 'md' | 'lg' }) {
  const pct = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  return (
    <div className={`progress progress--${size}${tone !== 'blue' ? ` progress--${tone}` : ''}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)} aria-label={label ?? 'Progress'}>
      <div className="progress__fill" style={{ width: `${pct * 100}%` }} />
    </div>
  );
}

const STATUS_TONE: Record<VerificationStatus, string> = {
  'not-researched': 'chip--neutral',
  researching: 'chip--lilac',
  mapped: 'chip--sun',
  'in-development': 'chip--sun',
  'awaiting-review': 'chip--lilac',
  verified: 'chip--good',
  published: 'chip--good',
  'needs-updating': 'chip--bad',
};

export function StatusChip({ status, short = false }: { status: VerificationStatus; short?: boolean }) {
  const label = STATUS_LABEL[status];
  return <span className={`chip ${STATUS_TONE[status]}`}>{short ? label.split(' ')[0] : label}</span>;
}

export function StatTile({ icon, label, value, tone = 'blue' }: { icon: IconName; label: string; value: string | number; tone?: 'blue' | 'sun' | 'mint' | 'lilac' }) {
  return (
    <div className={`stat-tile stat-tile--${tone}`}>
      <span className="stat-tile__icon"><Icon name={icon} size={20} /></span>
      <span className="stat-tile__value">{value}</span>
      <span className="stat-tile__label">{label}</span>
    </div>
  );
}

/* ----------------------------- Tiny toast store ----------------------------- */

export interface ToastItem { id: number; text: string }
let toasts: ToastItem[] = [];
let toastSeq = 0;
const toastListeners = new Set<() => void>();

export function pushToast(text: string): void {
  toastSeq += 1;
  const item = { id: toastSeq, text };
  toasts = [...toasts, item].slice(-3);
  toastListeners.forEach((l) => l());
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== item.id);
    toastListeners.forEach((l) => l());
  }, 4800);
}

export function dismissToast(id: number): void {
  toasts = toasts.filter((t) => t.id !== id);
  toastListeners.forEach((l) => l());
}

function useToasts(): ToastItem[] {
  return useSyncExternalStore(
    (l) => { toastListeners.add(l); return () => { toastListeners.delete(l); }; },
    () => toasts,
    () => toasts,
  );
}

export function ToastStack() {
  const items = useToasts();
  if (items.length === 0) return null;
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className="toast">
          <span className="grow">{t.text}</span>
          <button type="button" className="toast__close" aria-label="Dismiss notification" onClick={() => dismissToast(t.id)}>
            <Icon name="close" size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
