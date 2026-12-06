import React from 'react';
import Link from 'next/link';
import NewsletterSection from './components/NewsletterSection';
import LineIcon, { IconBadge } from './components/LineIcon';
import PhotoSlot from './components/PhotoSlot';
import NextFilingDay from './components/NextFilingDay';
import { on7th, on15th, yearly, perMonth, totals, extras } from './lib/deadlines';

// Home page redesign (job #103, 6 Dec 2026, preview branch home-redesign-preview).
// Rules: real photos (PhotoSlot), one memorable part (the 95 deadlines calendar), quiet everywhere else,
// no movement (Jeffrey 2026-11-22), no doodle or cartoon, sentence-case headings.

const TEAL = '#348981';
const NAVY = '#2C3E50';
const GREY = '#5A6C7D';
const LINE = '#E3EAED';
const AMBER = '#D9A441';

const services = [
  { id: 'cfo', icon: 'cfo', title: 'CFO Advisory', text: 'CFO-level thinking without the full-time cost: budgets, forecasts, cost control and better decisions.' },
  { id: 'financial', icon: 'financial', title: 'Financial Operations', text: 'Accurate books, monthly reports and clean records, so you always know where the business stands.' },
  { id: 'taxation', icon: 'taxation', title: 'Taxation', text: 'Corporate tax filings, tax estimates, withholding tax, SST and e-Invoice readiness.' },
  { id: 'payroll', icon: 'payroll', title: 'Payroll & Compliance', text: 'Monthly payroll with EPF, SOCSO, EIS and PCB submitted on time, plus Form E and EA each year.' },
  { id: 'secretarial', icon: 'secretarial', title: 'Corporate Secretarial', text: 'Company incorporation, annual SSM filings, resolutions and statutory records.' },
  { id: 'estamp', icon: 'estamp', title: 'Stamp Duty & e-Stamping', text: 'Fast, accurate e-Stamping of tenancy, loan, employment and other agreements.' },
  { id: 'einvoice', icon: 'training', title: 'Training & Workshops', text: 'Practical sessions on e-Invoice, SQL, Xero and Bukku, and tax awareness for SME owners.' },
];

const reasons = [
  { icon: 'onestop', title: 'One partner for the whole finance side', text: 'Books, payroll, tax, SST, secretarial and CFO advice under one roof, so nothing falls between two providers.' },
  { icon: 'tailored', title: 'We learn your business first', text: 'No cookie-cutter packages. We look at how you work today, then recommend only what you need.' },
  { icon: 'malaysia', title: 'Built for Malaysian rules', text: 'LHDN, KWSP, PERKESO, HRD Corp, Customs and SSM requirements are our everyday work.' },
];

const maxMonth = Math.max(...perMonth.map(m => m.total));

function DateTile({ day, label }: { day: string; label: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <div className="w-[84px] h-[76px] rounded-xl bg-white border flex flex-col overflow-hidden flex-shrink-0" style={{ borderColor: LINE }}>
        <span className="text-[11px] font-semibold text-white text-center py-1" style={{ backgroundColor: TEAL }}>{label}</span>
        <span className="flex-1 flex items-center justify-center text-2xl font-bold" style={{ color: NAVY }}>{day}</span>
      </div>
      <div className="h-px flex-1" style={{ backgroundColor: LINE }} />
    </div>
  );
}

function ItemList({ items }: { items: { name: string; what: string }[] }) {
  return (
    <ul className="space-y-3">
      {items.map(i => (
        <li key={i.name}>
          <span className="block font-semibold" style={{ color: NAVY }}>{i.name}</span>
          <span className="block text-sm leading-relaxed" style={{ color: GREY }}>{i.what}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="bg-white" style={{ fontFamily: 'var(--font-geist-sans), Arial, sans-serif' }}>

      {/* Hero: words left, a real photo right, with the next filing day on it */}
      <section className="px-4 sm:px-6 pt-10 sm:pt-14 lg:pt-20 pb-16 lg:pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight mb-6" style={{ color: NAVY }}>
              Accounting, tax and CFO advice for Malaysian businesses
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: GREY }}>
              August Advisory keeps your books, payroll and filings in order and on time, and gives you the financial thinking to grow with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link href="/contact" className="inline-flex justify-center px-7 py-3.5 rounded-full font-semibold text-white hover:opacity-90 transition" style={{ backgroundColor: TEAL }}>Book a consultation</Link>
              <a href="https://wa.me/60102462151" className="inline-flex justify-center px-7 py-3.5 rounded-full font-semibold border transition hover:bg-[#E8F5F3]" style={{ borderColor: TEAL, color: TEAL }}>WhatsApp 010-246 2151</a>
            </div>
            <dl className="grid sm:grid-cols-3 gap-5 pt-8 border-t" style={{ borderColor: LINE }}>
              {[
                ['Offices', 'Klang head office and Mid Valley, Kuala Lumpur'],
                ['Under one roof', 'Books, payroll, tax, SST and e-Stamping'],
                ['Software', 'SQL Account, Xero and Bukku'],
              ].map(([t, d]) => (
                <div key={t}>
                  <dt className="text-sm font-semibold mb-1" style={{ color: TEAL }}>{t}</dt>
                  <dd className="text-sm leading-relaxed" style={{ color: GREY }}>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6 relative">
            <PhotoSlot slot="hero" priority alt="Two colleagues reviewing documents together at a desk" className="w-full h-[320px] sm:h-[440px] lg:h-[540px] rounded-3xl" />
            <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6">
              <NextFilingDay />
            </div>
          </div>
        </div>
      </section>

      {/* 95 deadlines: the one bold part of the page */}
      <section id="deadlines" className="px-4 sm:px-6 py-16 sm:py-20 lg:py-24" style={{ backgroundColor: '#F4F8F8' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-5" style={{ color: NAVY }}>
                A typical company has 95 submission deadlines a year
              </h2>
              <p className="text-lg leading-relaxed mb-8 max-w-2xl" style={{ color: GREY }}>
                That is a company with staff, SST registration and e-Invoicing. Almost two deadlines every week, before the day-to-day bookkeeping, payments and month-end closing even start.
              </p>
              <div className="flex items-end gap-6 mb-4">
                <span className="text-7xl sm:text-8xl font-bold leading-none tracking-tight" style={{ color: TEAL }}>{totals.all}</span>
                <span className="text-sm pb-2" style={{ color: GREY }}>submissions<br />in one year</span>
              </div>
              {/* One block per deadline */}
              <div className="flex flex-wrap gap-[3px] max-w-xl mb-4" aria-hidden="true">
                {Array.from({ length: totals.all }).map((_, i) => (
                  <span key={i} className="w-[14px] h-[14px] rounded-[3px]"
                    style={{ backgroundColor: i < totals.monthly ? NAVY : i < totals.monthly + totals.sst ? TEAL : AMBER }} />
                ))}
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: GREY }}>
                <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ backgroundColor: NAVY }} />{totals.monthly} monthly (7 a month)</li>
                <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ backgroundColor: TEAL }} />{totals.sst} SST returns</li>
                <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ backgroundColor: AMBER }} />{totals.yearly} yearly</li>
              </ul>
            </div>
            <div className="lg:col-span-5">
              <PhotoSlot slot="deadlines" alt="Calculator, glasses and laptop on an accountant's desk" className="w-full h-[260px] sm:h-[360px] lg:h-[440px] rounded-3xl" />
            </div>
          </div>

          {/* The calendar: what falls on which day */}
          <div className="grid md:grid-cols-3 gap-5 mb-5">
            <div className="rounded-2xl bg-white border p-6 sm:p-7" style={{ borderColor: LINE }}>
              <DateTile day="15" label="Every month" />
              <h3 className="text-lg font-bold mb-4" style={{ color: NAVY }}>Five on the 15th</h3>
              <ItemList items={on15th} />
            </div>
            <div className="rounded-2xl bg-white border p-6 sm:p-7" style={{ borderColor: LINE }}>
              <DateTile day="7" label="Every month" />
              <h3 className="text-lg font-bold mb-4" style={{ color: NAVY }}>Two on the 7th, since e-Invoicing</h3>
              <ItemList items={on7th} />
              <div className="mt-8 pt-6 border-t" style={{ borderColor: LINE }}>
                <h3 className="text-lg font-bold mb-2" style={{ color: NAVY }}>SST-02, every two months</h3>
                <p className="text-sm leading-relaxed" style={{ color: GREY }}>Sales or service tax return and payment, by the last day of the month after each two-month period. Six a year.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-white border p-6 sm:p-7" style={{ borderColor: LINE }}>
              <DateTile day="5" label="Once a year" />
              <h3 className="text-lg font-bold mb-4" style={{ color: NAVY }}>Five yearly submissions</h3>
              <ul className="space-y-3">
                {yearly.map(y => (
                  <li key={y.name}>
                    <span className="block font-semibold" style={{ color: NAVY }}>{y.name}</span>
                    <span className="block text-sm" style={{ color: GREY }}>{y.when}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The year: no quiet month */}
          <div className="rounded-2xl bg-white border p-6 sm:p-8 mb-5" style={{ borderColor: LINE }}>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8">
              <h3 className="text-xl font-bold" style={{ color: NAVY }}>No quiet month. March is the busiest.</h3>
              <p className="text-sm" style={{ color: GREY }}>Submissions due in each month</p>
            </div>
            <div className="grid grid-cols-12 gap-1.5 sm:gap-3 items-end h-56" role="img"
              aria-label={'Submissions per month: ' + perMonth.map(m => `${m.month} ${m.total}`).join(', ')}>
              {perMonth.map(m => {
                const busiest = m.total === maxMonth;
                const unit = 100 / maxMonth;
                return (
                  <div key={m.month} className="flex flex-col items-center justify-end h-full">
                    <span className="text-xs sm:text-sm font-bold mb-1.5" style={{ color: busiest ? TEAL : NAVY }}>{m.total}</span>
                    <div className="w-full max-w-[44px] flex flex-col justify-end rounded-md overflow-hidden" style={{ height: `${m.total * unit}%` }}>
                      {m.yearly > 0 && <span style={{ flex: m.yearly, backgroundColor: AMBER }} />}
                      {m.sst > 0 && <span style={{ flex: m.sst, backgroundColor: TEAL }} />}
                      <span style={{ flex: m.monthly, backgroundColor: busiest ? '#22313F' : NAVY, opacity: busiest ? 1 : 0.85 }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-12 gap-1.5 sm:gap-3 mt-2">
              {perMonth.map(m => (
                <span key={m.month} className="text-[11px] sm:text-xs text-center font-medium" style={{ color: m.total === maxMonth ? TEAL : GREY }}>{m.month}</span>
              ))}
            </div>
          </div>

          {/* Not counted */}
          <div className="rounded-2xl border p-6 sm:p-8 mb-6" style={{ borderColor: LINE, backgroundColor: '#FBFCFC' }}>
            <h3 className="text-lg font-bold mb-1" style={{ color: NAVY }}>Not in the 95</h3>
            <p className="text-sm mb-5" style={{ color: GREY }}>These come up when something happens in the business, so nobody can put them in the calendar ahead of time.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {extras.map(e => (
                <div key={e.name}>
                  <span className="block font-semibold" style={{ color: NAVY }}>{e.name}</span>
                  <span className="block text-sm leading-relaxed" style={{ color: GREY }}>{e.what}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs leading-relaxed max-w-4xl mb-12" style={{ color: '#7A8B99' }}>
            How we counted: a company with employees, registered with HRD Corp and for SST, issuing consolidated e-Invoices, with a December financial year end.
            SST taxable periods assumed as January to February, March to April and so on, so returns fall due in odd months.
            Yearly dates and the busiest month change with your financial year end and SST periods. Due dates follow LHDN, KWSP, PERKESO, HRD Corp and Royal Malaysian Customs rules and may move for weekends or public holidays.
            For illustration only, not advice for your company.
          </p>

          {/* Soft close: who can keep the calendar */}
          <div className="rounded-3xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ backgroundColor: '#1F3A4D' }}>
            <div className="lg:col-span-5">
              <h3 className="text-2xl sm:text-3xl font-bold leading-tight text-white mb-4">What if someone else kept the calendar?</h3>
              <p className="leading-relaxed mb-6" style={{ color: '#C9D6DF' }}>The hard part is not the work. It is never missing one. We take these off your team&apos;s desk and file them on time.</p>
              <div className="flex flex-wrap gap-3">
                <a href="https://wa.me/60102462151" className="inline-flex justify-center whitespace-nowrap px-6 py-3 rounded-full font-semibold text-white hover:opacity-90 transition" style={{ backgroundColor: TEAL }}>WhatsApp 010-246 2151</a>
                <Link href="/contact" className="inline-flex justify-center whitespace-nowrap px-6 py-3 rounded-full font-semibold border border-white/40 text-white hover:bg-white/10 transition">Book a consultation</Link>
              </div>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
              {[
                ['payroll', 'Payroll & Compliance', 'EPF, SOCSO, EIS, HRDF, PCB, Form E and EA', '/services#payroll'],
                ['taxation', 'Taxation', 'CP204, Form C, CP58, withholding tax and e-Invoice', '/services#taxation'],
                ['rules', 'SST', 'SST-02 returns every two months', '/services#taxation'],
                ['estamp', 'Stamp Duty & e-Stamping', 'Agreements stamped on LHDN’s portal', '/services#estamp'],
              ].map(([icon, t, d, href]) => (
                <Link key={t} href={href} className="flex gap-4 items-start rounded-2xl p-5 transition hover:bg-white/10" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
                  <IconBadge name={icon} dark />
                  <span>
                    <span className="block font-semibold text-white">{t}</span>
                    <span className="block text-sm leading-relaxed" style={{ color: '#AFC1CC' }}>{d}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services: one photo, then a clean list */}
      <section className="px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-5" style={{ color: NAVY }}>Our services</h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: GREY }}>
              From day-to-day bookkeeping to CFO advice, we handle the financial side of the business so you can focus on running it.
            </p>
            <PhotoSlot slot="services" alt="A bright, modern open-plan office" className="w-full h-[240px] sm:h-[320px] lg:h-[420px] rounded-3xl" />
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y border-y" style={{ borderColor: LINE }}>
              {services.map(s => (
                <li key={s.id} style={{ borderColor: LINE }}>
                  <Link href={`/services#${s.id}`} className="group flex gap-5 items-start py-5 sm:py-6">
                    <IconBadge name={s.icon} />
                    <span className="flex-1">
                      <span className="block text-lg font-semibold mb-1 group-hover:underline underline-offset-4" style={{ color: NAVY }}>{s.title}</span>
                      <span className="block text-sm sm:text-base leading-relaxed" style={{ color: GREY }}>{s.text}</span>
                    </span>
                    <span className="mt-3 flex-shrink-0" style={{ color: TEAL }}><LineIcon name="arrow" size={20} /></span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base" style={{ color: GREY }}>
              Not sure which you need? <Link href="/contact" className="font-semibold underline underline-offset-4" style={{ color: TEAL }}>Book a consultation</Link> and we will recommend the right mix for your stage and industry.
            </p>
          </div>
        </div>
      </section>

      {/* Why August: words and a photo */}
      <section className="px-4 sm:px-6 py-16 sm:py-20 lg:py-24" style={{ backgroundColor: '#F4F8F8' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <PhotoSlot slot="why" alt="A client and an adviser shaking hands across a desk" className="w-full h-[260px] sm:h-[360px] lg:h-[460px] rounded-3xl" />
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-5" style={{ color: NAVY }}>Why businesses choose August Advisory</h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: GREY }}>We do more than keep the numbers. We help you make better decisions, stay compliant and build a stronger business.</p>
            <ul className="space-y-6">
              {reasons.map(r => (
                <li key={r.title} className="flex gap-4">
                  <IconBadge name={r.icon} />
                  <span>
                    <span className="block text-lg font-semibold mb-1" style={{ color: NAVY }}>{r.title}</span>
                    <span className="block leading-relaxed" style={{ color: GREY }}>{r.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <NewsletterSection />

      {/* Closing: Kuala Lumpur photo */}
      <section className="relative px-4 sm:px-6 py-20 sm:py-28 overflow-hidden">
        <PhotoSlot slot="closing" alt="" className="absolute inset-0 w-full h-full" position="center 40%" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(31,58,77,0.94) 0%, rgba(31,58,77,0.82) 55%, rgba(31,58,77,0.55) 100%)' }} />
        <div className="relative max-w-6xl mx-auto">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white mb-4">Let&apos;s talk about your business</h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: '#D5E0E6' }}>
              Tell us where you are and where you want to go. We will recommend the right approach, with no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex justify-center px-7 py-3.5 rounded-full font-semibold text-white hover:opacity-90 transition" style={{ backgroundColor: TEAL }}>Book a consultation</Link>
              <a href="https://wa.me/60102462151" className="inline-flex justify-center px-7 py-3.5 rounded-full font-semibold border border-white/50 text-white hover:bg-white/10 transition">WhatsApp 010-246 2151</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
