import React from 'react';
import Link from 'next/link';
import NewsletterSection from './components/NewsletterSection';
import LineIcon, { IconBadge } from './components/LineIcon';
import PhotoSlot, { photoFor } from './components/PhotoSlot';
import { totals } from './lib/deadlines';
import Reveal from './components/Reveal';
import CountUp from './components/CountUp';
import Parallax from './components/Parallax';

// Home page (job #103, round 2, Jeffrey 6 Dec 2026): the live design kept, with a new hero photo,
// a photo on each service tile and one short "95 deadlines" band. Photos: public/images/photos/,
// made with the August OpenAI key by claude-workspace/marketing/august-website-photos/make-photos.js.
const servicePhoto: Record<string, string> = {
  'CFO Advisory': 'svc-cfo', 'Financial Operations': 'svc-financial', 'Taxation': 'svc-taxation', 'Payroll & Compliance': 'svc-payroll',
  'Corporate Secretarial': 'svc-secretarial', 'Stamp Duty & e-Stamping': 'svc-estamp', 'Training & Advisory Workshops': 'svc-training',
};

const serviceIcon: Record<string, string> = {
  'CFO Advisory': 'cfo', 'Financial Operations': 'financial', 'Taxation': 'taxation', 'Payroll & Compliance': 'payroll',
  'Corporate Secretarial': 'secretarial', 'Stamp Duty & e-Stamping': 'estamp', 'Training & Advisory Workshops': 'training',
};
const serviceLink: Record<string, string> = {
  'CFO Advisory': 'cfo', 'Financial Operations': 'financial', 'Taxation': 'taxation', 'Payroll & Compliance': 'payroll',
  'Corporate Secretarial': 'secretarial', 'Stamp Duty & e-Stamping': 'estamp', 'Training & Advisory Workshops': 'einvoice',
};
const featureIcon: Record<string, string> = {
  'One-Stop Advisory Partner': 'onestop', 'Tailored to Your Business': 'tailored', 'Built for Malaysian Businesses': 'malaysia',
};

const services = [
  {
    title: 'CFO Advisory',
    description: 'CFO-level strategic thinking without the full-time cost, built for businesses that want to grow smarter.',
    icon: '📊'
  },
  {
    title: 'Financial Operations',
    description: 'Accurate books, timely reports, and organized records so you always know where your business stands.',
    icon: '💼'
  },
  {
    title: 'Taxation',
    description: 'Stay compliant and minimize your tax liability, from corporate filings to e-Invoice readiness.',
    icon: '📋'
  },
  {
    title: 'Payroll & Compliance',
    description: 'Accurate payroll processing and on-time statutory submissions including EPF, SOCSO, EIS, PCB, and more.',
    icon: '👥'
  },
  {
    title: 'Corporate Secretarial',
    description: 'From company incorporation to annual SSM filings, we keep your business legally compliant.',
    icon: '🏢'
  },
  {
    title: 'Stamp Duty & e-Stamping',
    description: 'Fast and accurate electronic stamping for tenancy agreements, loan agreements, and statutory documents.',
    icon: '🔏'
  },
  {
    title: 'Training & Advisory Workshops',
    description: 'Practical workshops on e-Invoice compliance, accounting software (SQL, Xero, Bukku), and tax awareness for SMEs.',
    icon: '📱'
  },
];

const features = [
  {
    title: 'One-Stop Advisory Partner',
    description: 'From accounting to CFO strategy, everything your business needs is under one roof.',
    icon: '🏆'
  },
  {
    title: 'Tailored to Your Business',
    description: 'No cookie-cutter solutions. We take the time to understand your business before we advise.',
    icon: '🎯'
  },
  {
    title: 'Built for Malaysian Businesses',
    description: 'Deep knowledge of local regulations, tax laws, and compliance requirements so you never have to worry about falling behind.',
    icon: '🇲🇾'
  },
];

export default function Home() {
  return (
    <div style={{ backgroundColor: '#F0FFFE' }}>
      {/* Hero Section */}
      <section
        className="relative w-full flex items-center overflow-hidden"
        style={{ minHeight: '600px' }}
      >
        {/* Ken Burns background */}
        <div
          className="absolute inset-0 hero-bg"
          style={{
            backgroundImage: `url(${photoFor('hero') || '/Images/hero-image.png'})`,
            backgroundSize: 'cover',
            backgroundPosition: 'left center',
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to left, rgba(255,255,255,0.96) 30%, rgba(255,255,255,0.3) 55%, rgba(255,255,255,0) 70%)' }} />
        {/* Phones: the text sits over the photo, so add an even white layer to keep it readable */}
        <div className="absolute inset-0 sm:hidden" style={{ background: 'rgba(255,255,255,0.85)' }} />

        {/* Text block on the right */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 flex justify-end">
          <div className="w-full sm:w-1/2 lg:w-2/5 text-left py-16">
            <p className="hero-text-1 text-lg font-bold tracking-widest uppercase mb-4" style={{ color: '#348981' }}>
              Accounting & CFO Advisory
            </p>
            <h1 className="hero-text-2 text-4xl sm:text-5xl font-extrabold mb-5 leading-tight uppercase" style={{ color: '#2C3E50' }}>
              Professional & Trusted Accounting
            </h1>
            <p className="hero-text-3 text-base sm:text-lg leading-relaxed mb-8" style={{ color: '#5A6C7D' }}>
              August Advisory is your one-stop business advisory partner, helping Malaysian businesses stay compliant, operate efficiently, and grow with confidence.
            </p>
            <div className="hero-text-4 flex flex-wrap gap-4">
              <Link href="/contact"
                className="inline-block px-8 py-3 rounded-full font-bold text-white hover:opacity-90 transition"
                style={{ backgroundColor: '#348981' }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="text-sm font-bold tracking-[0.18em] uppercase mb-3" style={{ color: '#348981' }}>What we do</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: '#2C3E50' }}>Our Services</h2>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#5A6C7D' }}>
              From day-to-day bookkeeping to strategic CFO advisory, we handle the financial side of your business so you can focus on what matters most.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <Reveal key={service.title} from="up" delay={(i % 4) * 110} className="h-full">
                <Link href={`/services#${serviceLink[service.title]}`}
                  className="group h-full flex flex-col rounded-2xl border bg-white overflow-hidden transition-colors duration-200 hover:border-[#348981] hover:shadow-md"
                  style={{ borderColor: '#E3EAED' }}>
                  <div className="overflow-hidden">
                    <PhotoSlot slot={servicePhoto[service.title]} alt="" position="center 30%" className="w-full h-40 transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col flex-1 p-6 pt-0">
                    <div className="-mt-6 relative w-fit rounded-xl ring-4 ring-white"><IconBadge name={serviceIcon[service.title]} /></div>
                    <h3 className="text-lg font-semibold mt-4 mb-2" style={{ color: '#2C3E50' }}>{service.title}</h3>
                    <p className="text-sm leading-relaxed mb-5" style={{ color: '#5A6C7D' }}>{service.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold" style={{ color: '#348981' }}>Learn more <LineIcon name="arrow" size={16} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
            {/* 8th tile fills the grid: help choosing */}
            <Reveal from="up" delay={330} className="h-full">
              <div className="h-full flex flex-col p-6 rounded-2xl" style={{ backgroundColor: '#2C3E50' }}>
                <h3 className="text-lg font-semibold mb-2 text-white">Not sure where to start?</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#C9D6DF' }}>Every business is different. Reach out and we&apos;ll recommend the right combination of services for your stage, industry and goals.</p>
                <Link href="/contact" className="mt-auto inline-flex items-center justify-center px-5 py-2.5 rounded-full font-semibold text-sm text-white hover:opacity-90 transition" style={{ backgroundColor: '#348981' }}>Book a Consultation</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 95 deadlines: one short band in its own soft teal colour (Jeffrey 6 Dec: keep it short, numbers that run) */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6" style={{ backgroundColor: '#E6F2F0' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal from="wipe" className="lg:col-span-5 rounded-3xl shadow-lg">
            <Parallax className="rounded-3xl h-[240px] sm:h-[320px]">
              <PhotoSlot slot="deadlines" alt="A desk calendar with dates circled, a calculator and a coffee" className="w-full h-full" />
            </Parallax>
          </Reveal>
          <Reveal from="right" className="lg:col-span-7">
            <p className="text-sm font-bold tracking-[0.18em] uppercase mb-3" style={{ color: '#348981' }}>Compliance calendar</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: '#2C3E50' }}>
              <span style={{ color: '#348981' }}><CountUp to={totals.all} /></span> submission deadlines a year
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: '#5A6C7D' }}>
              A typical company with staff, SST and e-Invoicing has almost two deadlines every week: EPF, SOCSO, EIS, HRDF, PCB and CP204 on the 15th, e-Invoices on the 7th, plus SST and the yearly returns. We keep the calendar so you never miss one.
            </p>
            <div className="grid grid-cols-3 gap-3 mb-6 max-w-md">
              {([[totals.monthly, 'monthly'], [totals.sst, 'SST returns'], [totals.yearly, 'yearly']] as [number, string][]).map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white px-4 py-3 text-center shadow-sm">
                  <span className="block text-3xl font-bold" style={{ color: '#348981' }}><CountUp to={n} /></span>
                  <span className="block text-xs sm:text-sm" style={{ color: '#5A6C7D' }}>{l}</span>
                </div>
              ))}
            </div>
            <a href="https://wa.me/60102462151" className="inline-flex items-center gap-1 font-semibold" style={{ color: '#348981' }}>
              Hand us the calendar: WhatsApp 010-246 2151 <LineIcon name="arrow" size={16} />
            </a>
            <p className="text-xs leading-relaxed mt-6" style={{ color: '#6F8290' }}>
              Counted for a company with employees, registered with HRD Corp and for SST, issuing consolidated e-Invoices, with a December year end. Due dates may move for weekends or public holidays. For illustration only.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us: white, photo slides in from the left */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal from="wipe" className="lg:col-span-5 rounded-3xl shadow-lg">
            <Parallax className="rounded-3xl h-[320px] sm:h-[420px] lg:h-[520px]">
              <PhotoSlot slot="why" alt="An adviser going through the accounts with a business owner in her office" className="w-full h-full" />
            </Parallax>
          </Reveal>
          <Reveal from="right" className="lg:col-span-7">
            <p className="text-sm font-bold tracking-[0.18em] uppercase mb-3" style={{ color: '#348981' }}>Why choose us</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: '#2C3E50' }}>Why August Advisory?</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-8" style={{ color: '#5A6C7D' }}>
              We don&apos;t just crunch numbers. We help you make better decisions, stay compliant, and build a stronger business.
            </p>
            <div className="space-y-4">
              {features.map(feature => (
                <div key={feature.title} className="flex gap-5 p-5 rounded-2xl border" style={{ borderColor: '#E3EAED' }}>
                  <IconBadge name={featureIcon[feature.title]} />
                  <span>
                    <span className="block text-lg font-semibold mb-1" style={{ color: '#2C3E50' }}>{feature.title}</span>
                    <span className="block text-base leading-relaxed" style={{ color: '#5A6C7D' }}>{feature.description}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <NewsletterSection />

      {/* CTA: team photo, white fade on the left for the words (like the hero) */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
        <Parallax strength={0.18} className="absolute inset-0">
          <PhotoSlot slot="closing" alt="" className="w-full h-full" position="right center" />
        </Parallax>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.97) 35%, rgba(255,255,255,0.75) 55%, rgba(255,255,255,0) 75%)' }} />
        <div className="absolute inset-0 sm:hidden" style={{ background: 'rgba(255,255,255,0.85)' }} />
        <Reveal from="left" className="relative max-w-6xl mx-auto">
          <div className="max-w-xl">
            <p className="text-sm font-bold tracking-[0.18em] uppercase mb-3" style={{ color: '#348981' }}>Get started</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: '#2C3E50' }}>Ready to Get Started?</h2>
            <p className="mb-8 text-base sm:text-lg leading-relaxed" style={{ color: '#5A6C7D' }}>
              Reach out today and let&apos;s have a conversation about your business goals. We&apos;ll recommend the right approach based on where you are and where you want to go.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="px-8 py-3 rounded-full font-semibold text-white text-center hover:opacity-90 transition" style={{ backgroundColor: '#348981' }}>Book a Consultation</Link>
              <a href="https://wa.me/60102462151" className="px-8 py-3 rounded-full font-semibold border text-center bg-white transition hover:bg-[#E8F5F3]" style={{ borderColor: '#348981', color: '#348981' }}>WhatsApp 010-246 2151</a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
