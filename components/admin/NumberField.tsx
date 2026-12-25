'use client';

import { MinusIcon, PlusIcon } from '../Icons';
import styles from './NumberField.module.css';

type Props = { label: string; value: string; base: number; onChange: (v: string) => void; placeholder?: string; changed?: boolean };

/** Whole packs only. − and + start from `base` while the box is empty. */
export function NumberField({ label, value, base, onChange, placeholder = '0', changed }: Props) {
  const now = value === '' ? base : Number(value);
  const next = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); onChange(String(Math.max(0, now + (e.key === 'ArrowUp' ? 1 : -1)))); }
    if (e.key === 'Enter' && e.currentTarget.closest('[data-enter-next]')) {
      e.preventDefault();
      const all = [...document.querySelectorAll<HTMLInputElement>('[data-enter-next] input[data-count]')];
      all[all.indexOf(e.currentTarget) + 1]?.focus();
    }
  };
  return (
    <div className={styles.box} data-changed={changed}>
      <button type="button" tabIndex={-1} onClick={() => onChange(String(Math.max(0, now - 1)))} disabled={now <= 0} aria-label={`${label}, one less`}><MinusIcon /></button>
      <input data-count inputMode="numeric" value={value} placeholder={placeholder} aria-label={label} maxLength={5} onFocus={(e) => e.target.select()} onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))} onKeyDown={next} />
      <button type="button" tabIndex={-1} onClick={() => onChange(String(Math.min(99999, now + 1)))} aria-label={`${label}, one more`}><PlusIcon /></button>
    </div>
  );
}
