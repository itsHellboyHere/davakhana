'use client';

import { useAdmin } from './AdminProvider';
import ui from './ui.module.css';

export function ScheduleSwitch() {
  const { data, setSchedule } = useAdmin();
  return (
    <div className={ui.switch} role="group" aria-label="How often you count stock">
      <button aria-pressed={data.every === 'week'} onClick={() => setSchedule('week')}><span className="trim">Weekly</span></button>
      <button aria-pressed={data.every === 'month'} onClick={() => setSchedule('month')}><span className="trim">Monthly</span></button>
    </div>
  );
}
