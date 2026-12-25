'use client';

import { daysFromNow, shortDate } from '@/lib/format';
import { nextDue } from '@/lib/stock';
import { useAdmin } from './AdminProvider';
import { ScheduleSwitch } from './ScheduleSwitch';
import styles from './UpdateSchedule.module.css';

export function UpdateSchedule() {
  const { data } = useAdmin();
  const due = nextDue(data.lastUpdate, data.every), days = daysFromNow(due);
  const when = days < 0 ? `was due on ${shortDate(due)}` : days === 0 ? 'is due today' : days === 1 ? 'is due tomorrow' : `is due on ${shortDate(due)}`;
  return (
    <section className={styles.bar} aria-label="Stock count schedule">
      <div>
        <h2>Your next shelf count {when}</h2>
        <p>Last counted on {shortDate(new Date(data.lastUpdate))}</p>
      </div>
      <ScheduleSwitch />
    </section>
  );
}
