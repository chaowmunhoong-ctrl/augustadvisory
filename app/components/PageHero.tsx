import Reveal from './Reveal';
import Parallax from './Parallax';
import PhotoSlot from './PhotoSlot';

// Top of every sub page (job #103, round 4, 6 Dec 2026): same look as the home page.
// Words slide in from the left, the photo wipes open on the right and drifts while scrolling.
export default function PageHero({ label, title, text, slot, alt, position = 'center' }: {
  label: string; title: string; text: string; slot: string; alt: string; position?: string;
}) {
  return (
    <section style={{ backgroundColor: '#E8F5F3' }} className="px-4 sm:px-6 py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Reveal from="left" className="lg:col-span-6">
          <p className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: '#348981' }}>{label}</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight" style={{ color: '#2C3E50' }}>{title}</h1>
          <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: '#5A6C7D' }}>{text}</p>
        </Reveal>
        <Reveal from="wipe" className="lg:col-span-6">
          <Parallax className="rounded-3xl shadow-lg h-[240px] sm:h-[340px] lg:h-[380px]">
            <PhotoSlot slot={slot} alt={alt} className="w-full h-full" position={position} priority />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
