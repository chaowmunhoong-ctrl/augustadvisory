import PageHero from '../components/PageHero';
import ClosingBand from '../components/ClosingBand';
import Reveal from '../components/Reveal';
export const metadata = {
  title: 'Team - August Advisory',
  description: 'Meet the expert team at August Advisory.',
};

const founder = {
  name: 'Hazel Lim',
  title: 'Founder & CFO Advisor',
  bio: 'Hazel founded August Advisory with a clear purpose: to give Malaysian businesses access to the kind of financial expertise that was once reserved for large corporations. With a background spanning accounting, tax compliance, and CFO-level advisory, she has helped businesses at every stage navigate complex financial challenges and build stronger foundations for growth. Hazel believes that great financial advice should be honest, practical, and delivered in plain language. That is exactly the standard she holds August Advisory to, every day.',
};

export default function Team() {
  return (
    <div className="bg-white">
      <PageHero
        label="Our team"
        title="The People Behind Your Financial Success"
        text="Our team brings together experienced accountants, tax professionals, and financial advisors who are genuinely invested in your business outcomes, not just your compliance deadlines."
        slot="closing"
        alt="The August Advisory team in a meeting"
        position="right center"
      />

      {/* Founder Profile */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <Reveal from="left" className="flex justify-center">
              <img
                src={`/images/${founder.name.split(' ')[0]}.png`}
                alt={founder.name}
                className="w-full"
              />
            </Reveal>

            {/* Profile Info */}
            <Reveal from="right">
              <p className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: '#348981' }}>
                Meet Our Founder
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: '#2C3E50' }}>
                {founder.name}
              </h2>
              <p className="text-lg font-semibold mb-6" style={{ color: '#348981' }}>
                {founder.title}
              </p>
              <p className="text-base leading-relaxed text-gray-700 mb-8">
                {founder.bio}
              </p>
              <a href="/contact" className="text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition inline-block" style={{ backgroundColor: '#348981' }}>
                Connect with Hazel
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingBand
        title="Let's Talk About Your Business"
        text="Tell us where your business is today and what you want to fix or grow. We'll suggest the right next step."
        slot="page-about"
        button="Contact Us"
      />
    </div>
  );
}
