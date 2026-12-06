// The "95 deadlines a year" facts (job #103, from the August video "95 deadlines", storyboards/compliance-95.md).
// One place for every date, so the home section (and a later /deadlines page) never disagree.
// Sources checked 6 Dec 2026: see claude-workspace/marketing/august-website-redesign/SOURCES.md.

export type Deadline = { name: string; what: string };

// Every month, on or before the 7th (for the month before)
export const on7th: Deadline[] = [
  { name: 'Consolidated e-Invoice', what: 'Sales to buyers who did not ask for their own e-Invoice' },
  { name: 'Consolidated self-billed e-Invoice', what: 'Where you issue self-billed e-Invoices on a monthly basis' },
];

// Every month, on or before the 15th (for the month before)
export const on15th: Deadline[] = [
  { name: 'CP204 tax instalment', what: 'Monthly payment of your estimated company tax' },
  { name: 'EPF (KWSP)', what: 'Employer and employee contributions' },
  { name: 'SOCSO and EIS (PERKESO)', what: 'Social security and employment insurance' },
  { name: 'HRDF levy (HRD Corp)', what: 'For employers registered with HRD Corp' },
  { name: 'PCB (MTD)', what: 'Monthly tax deduction from salaries' },
];

// Yearly, for a company with a December financial year end
export const yearly: { name: string; when: string; month: number }[] = [
  { name: 'Form EA to every employee', when: 'By end of February', month: 1 },
  { name: 'Form E (employer return)', when: 'By 31 March', month: 2 },
  { name: 'CP58 to agents and dealers', when: 'By 31 March', month: 2 },
  { name: 'Form C (company tax return)', when: 'Within 7 months of year end (31 July)', month: 6 },
  { name: 'CP204 tax estimate for next year', when: '30 days before the new year starts (early December)', month: 11 },
];

// SST-02 returns: two-month taxable periods, due by the last day of the following month.
// Assumed periods Jan-Feb, Mar-Apr... so returns fall due in Mar, May, Jul, Sep, Nov and Jan.
export const sstMonths = [0, 2, 4, 6, 8, 10];

export const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Count per month: 7 monthly + SST + yearly. Adds up to 95.
export const perMonth = monthNames.map((m, i) => ({
  month: m,
  monthly: on7th.length + on15th.length,
  sst: sstMonths.includes(i) ? 1 : 0,
  yearly: yearly.filter(y => y.month === i).length,
})).map(r => ({ ...r, total: r.monthly + r.sst + r.yearly }));

export const totals = {
  monthly: (on7th.length + on15th.length) * 12, // 84
  sst: sstMonths.length,                         // 6
  yearly: yearly.length,                         // 5
  get all() { return this.monthly + this.sst + this.yearly; }, // 95
};

// Not counted in the 95: they depend on what happens in the business
export const extras: Deadline[] = [
  { name: 'CP37 withholding tax', what: 'After payments to non-residents, such as royalties, interest or certain services' },
  { name: 'CP204A revised estimate', what: 'Optional revision of the tax estimate, in the 6th, 9th or 11th month' },
  { name: 'Stamp duty', what: 'On agreements and documents you sign, such as tenancy and loan agreements' },
];
