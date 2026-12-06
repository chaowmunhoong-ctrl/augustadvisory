import LineIcon from '../components/LineIcon';
import PageHero from '../components/PageHero';
import ClosingBand from '../components/ClosingBand';
import Reveal from '../components/Reveal';
import Parallax from '../components/Parallax';
import PhotoSlot from '../components/PhotoSlot';

export const metadata = {
  title: 'About Us - August Advisory',
  description: 'Learn about August Advisory, your trusted accounting and CFO advisory partner for Malaysian businesses.',
};

const values = [
  { icon: 'integrity', title: 'Integrity', text: "We give honest advice, even when it's not what you want to hear. Our clients trust us because we always put their best interests first." },
  { icon: 'excellence', title: 'Excellence', text: 'We hold ourselves to a high standard in everything we do, from the accuracy of a tax filing to the quality of a financial report.' },
  { icon: 'collaboration', title: 'Collaboration', text: 'We work alongside you, not just for you. Understanding your business deeply is how we deliver advice that actually moves the needle.' },
];

// About page, round 4 (job #103, 6 Dec 2026): same look as the home page, each block its own colour.
export default function About() {
  return (
    <div className="bg-white">
      <PageHero
        label="About us"
        title="Your Trusted Financial Partner"
        text="August Advisory was built on a simple belief: that every Malaysian business, regardless of size, deserves access to professional financial guidance that is honest, practical, and genuinely useful."
        slot="page-about"
        alt="An August Advisory adviser welcoming a business owner to the office"
      />

      {/* Story: photo left, words right (white) */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal from="wipe" className="lg:col-span-5">
            <Parallax className="rounded-3xl shadow-lg h-[280px] sm:h-[400px]">
              <PhotoSlot slot="why" alt="An August adviser going through a client's accounts" className="w-full h-full" />
            </Parallax>
          </Reveal>
          <Reveal from="right" className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-5" style={{ color: '#2C3E50' }}>Our Story</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-4" style={{ color: '#5A6C7D' }}>{'August Advisory was founded with a clear purpose: to give Malaysian businesses access to the kind of financial expertise that was once reserved only for large corporations. Too many SMEs and startups were navigating complex tax laws, compliance requirements, and financial decisions without the right guidance, and that needed to change.'}</p>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#5A6C7D' }}>{'Today, we serve businesses across a wide range of industries, from early-stage startups setting up their first company to established businesses looking for a reliable long-term advisory partner. Our approach is always the same: understand your business first, then deliver solutions that fit.'}</p>
          </Reveal>
        </div>
      </section>

      {/* Mission and vision (teal band) */}
      <section className="px-4 sm:px-6 py-14 sm:py-20" style={{ backgroundColor: '#348981' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16">
          <Reveal from="left">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-white">Our Mission</h2>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#E6F2F0' }}>{'To empower Malaysian businesses with the financial clarity, compliance confidence, and strategic insight they need to grow sustainably, through professional, reliable, and personalized accounting and advisory services that make a real difference.'}</p>
          </Reveal>
          <Reveal from="right">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-white">Our Vision</h2>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#E6F2F0' }}>{'To be the most trusted and preferred accounting and CFO advisory firm in Malaysia, known not just for our expertise, but for the relationships we build and the results we deliver for every client we serve.'}</p>
          </Reveal>
        </div>
      </section>

      {/* Values (light grey) */}
      <section className="px-4 sm:px-6 py-14 sm:py-20" style={{ backgroundColor: '#F4F8F8' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8" style={{ color: '#2C3E50' }}>Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} from="up" delay={i * 110}>
                <div className="p-7 rounded-2xl bg-white h-full shadow-sm">
                  <div className="mb-4"><span className="inline-flex items-center justify-center w-12 h-12 rounded-xl" style={{ backgroundColor: '#E8F5F3', color: '#348981' }}><LineIcon name={v.icon} size={24} /></span></div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#348981' }}>{v.title}</h3>
                  <p className="text-gray-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand
        title="Let's Work Together"
        text="Whether you're just getting started or looking to level up your financial operations, we'd love to learn about your business and explore how we can help."
        slot="closing"
        position="right center"
      />
    </div>
  );
}
