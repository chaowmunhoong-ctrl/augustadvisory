import React from 'react';
import PageHero from '../components/PageHero';
import ClosingBand from '../components/ClosingBand';
import Reveal from '../components/Reveal';
import Parallax from '../components/Parallax';
import PhotoSlot from '../components/PhotoSlot';
import { IconBadge } from '../components/LineIcon';

export const metadata = {
  title: 'Services - August Advisory',
  description: 'Comprehensive accounting, tax, payroll, and CFO advisory services for Malaysian businesses.',
};

// Same line icons as the home page
const serviceIcon: Record<string, string> = {
  cfo: 'cfo', financial: 'financial', taxation: 'taxation', secretarial: 'secretarial',
  payroll: 'payroll', estamp: 'estamp', einvoice: 'training',
};

const servicePhoto: Record<string, string> = {
  cfo: 'svc-cfo', financial: 'svc-financial', taxation: 'svc-taxation', secretarial: 'svc-secretarial',
  payroll: 'svc-payroll', estamp: 'svc-estamp', einvoice: 'svc-training',
};

const serviceDetails = [
  {
    id: 'cfo',
    title: 'CFO Advisory',
    icon: '📊',
    description: 'Most growing businesses don\'t need a full-time CFO, but they do need CFO-level thinking. We step in as your strategic financial partner, giving you the clarity to make smarter decisions and the controls to protect what you\'ve built.',
    details: [
      'Financial strategy & planning',
      'Budgeting & forecasting',
      'Cost control & profitability analysis',
      'Risk management & internal controls',
      'Financial reporting & compliance',
      'Tax planning advisory',
    ],
  },
  {
    id: 'financial',
    title: 'Financial Operations Support',
    icon: '💼',
    description: 'Behind every successful business is a well-organized set of books. We manage your day-to-day financial operations so you have real-time visibility into your finances and more time to focus on running your business.',
    details: [
      'Organize and maintain financial records',
      'Monthly & quarterly management reporting',
      'Accounts payable & receivable management',
      'Bank and credit card reconciliations',
      'Accounting software setup & optimization',
    ],
  },
  {
    id: 'taxation',
    title: 'Taxation Services',
    icon: '📋',
    description: 'Tax compliance in Malaysia is complex and constantly evolving. We handle your filings, provide proactive tax planning to minimize your liabilities, and stand by your side if LHDN ever comes knocking.',
    details: [
      'Corporate income tax compliance & filing',
      'Tax planning & advisory',
      'e-Invoice implementation & management',
      'Withholding tax calculations & submissions',
      'Tax audit & investigation support',
      'Payroll-related tax filings & compliance',
    ],
  },
  {
    id: 'secretarial',
    title: 'Corporate Secretarial',
    icon: '🏢',
    description: 'From company incorporation to ongoing statutory compliance, we take care of all the regulatory requirements so your business remains in good standing with the authorities at all times.',
    details: [
      'Company incorporation & business setup',
      'Statutory compliance management',
      'Annual SSM filings & corporate records',
      'Board resolutions & meeting minutes',
      'Nominee director & shareholder services',
    ],
  },
  {
    id: 'payroll',
    title: 'Payroll & Compliance',
    icon: '👥',
    description: 'Payroll is more than just paying salaries. It involves EPF, SOCSO, EIS, PCB, and annual submissions, all with strict deadlines. We manage the entire cycle so you stay compliant and your employees are paid accurately and on time.',
    details: [
      'Monthly payroll processing',
      'EPF, SOCSO, EIS & PCB submissions',
      'Annual Form E & EA preparation',
      'Payroll reporting & payslip generation',
      'New employee onboarding & offboarding',
    ],
  },
  {
    id: 'estamp',
    title: 'Stamp Duty & e-Stamping',
    icon: '🔏',
    description: 'Stamping your legal documents correctly is a statutory requirement in Malaysia. We handle the entire e-Stamping process on LHDN\'s portal, ensuring your documents are properly stamped, compliant, and submitted on time.',
    details: [
      'e-Stamping of tenancy agreements',
      'Stamping of loan & financing agreements',
      'Employment contract stamping',
      'Stamping of statutory & legal documents',
    ],
  },
  {
    id: 'einvoice',
    title: 'Training & Advisory Workshops',
    icon: '📱',
    description: 'Equipping business owners and their teams with the knowledge to stay compliant and operate efficiently. From e-Invoice readiness to accounting software onboarding, our practical workshops are designed for real-world application.',
    details: [
      'e-Invoice implementation & compliance training',
      'Accounting software training (SQL, Xero, Bukku)',
      'Bookkeeping fundamentals for business owners',
      'Payroll & HR compliance workshops',
      'Tax awareness sessions for SME owners',
    ],
  },
];

export default function Services() {
  return (
    <div className="bg-white">
      <PageHero
        label="Our services"
        title="Everything Your Business Needs, Under One Roof"
        text="We provide tailored accounting, tax, payroll, and CFO advisory services designed around your business so you can operate with confidence, stay compliant, and focus on growth."
        slot="page-services"
        alt="August Advisory accountants reviewing a client's monthly accounts"
      />

      {/* One block per service, photo and words swap sides, background alternates (round 4) */}
      {serviceDetails.map((service, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={service.id} id={service.id} className="px-4 sm:px-6 py-14 sm:py-20 scroll-mt-20 overflow-hidden"
            style={{ backgroundColor: flip ? '#F4F8F8' : '#FFFFFF' }}>
            <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <Reveal from="wipe" className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                <Parallax className="rounded-3xl shadow-lg h-[240px] sm:h-[320px]">
                  <PhotoSlot slot={servicePhoto[service.id]} alt={service.title} className="w-full h-full" position="center 30%" />
                </Parallax>
              </Reveal>
              <Reveal from={flip ? 'left' : 'right'} className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                <div className="mb-4"><IconBadge name={serviceIcon[service.id]} /></div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4" style={{ color: '#2C3E50' }}>{service.title}</h2>
                <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: '#5A6C7D' }}>{service.description}</p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-start">
                      <span className="font-bold mr-2" style={{ color: '#348981' }}>✓</span>
                      <span className="text-gray-700 text-sm sm:text-base">{detail}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        );
      })}

      <ClosingBand
        title="Not Sure Where to Start?"
        text="Every business is different. Reach out to us and we'll recommend the right combination of services based on your stage, industry, and goals. No obligation."
        slot="closing"
        position="right center"
      />
    </div>
  );
}
