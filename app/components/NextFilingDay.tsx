'use client';

import { useSyncExternalStore } from 'react';

// Small card in the home hero: the next monthly filing day (the 7th or the 15th), worked out in Malaysia time.
// Worked out in the browser only (server value is empty), so the date is always today's, not the build day's.
function nextFilingDay(): string {
  const my = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kuala_Lumpur' }));
  const d = my.getDate();
  const target = new Date(my);
  let items = 'Consolidated e-Invoices';
  if (d <= 7) target.setDate(7);
  else if (d <= 15) { target.setDate(15); items = 'CP204, EPF, SOCSO and EIS, HRDF, PCB'; }
  else target.setMonth(target.getMonth() + 1, 7);
  return target.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) + '|' + items;
}
const noSubscribe = () => () => {};

export default function NextFilingDay() {
  const value = useSyncExternalStore(noSubscribe, nextFilingDay, () => '');
  const next = value ? { date: value.split('|')[0], items: value.split('|')[1] } : null;

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur px-5 py-4 shadow-lg border" style={{ borderColor: '#E3EAED', minWidth: 240 }}>
      <p className="text-xs font-semibold" style={{ color: '#348981' }}>Next filing day</p>
      <p className="text-xl font-bold mt-0.5" style={{ color: '#2C3E50' }}>{next ? next.date : ' '}</p>
      <p className="text-sm" style={{ color: '#5A6C7D' }}>{next ? next.items : ' '}</p>
    </div>
  );
}
