import Link from 'next/link';
import Reveal from './Reveal';
import Parallax from './Parallax';
import PhotoSlot from './PhotoSlot';

// Last band of the sub pages (job #103, round 4): dark navy so it stands apart, photo on the right.
export default function ClosingBand({ title, text, slot, position = 'center', button = 'Book a Consultation' }: {
  title: string; text: string; slot: string; position?: string; button?: string;
}) {
  return (
    <section style={{ backgroundColor: '#1F3A4D' }} className="px-4 sm:px-6 py-14 sm:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Reveal from="left" className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight text-white">{title}</h2>
          <p className="mb-8 text-base sm:text-lg leading-relaxed" style={{ color: '#C9D6DF' }}>{text}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="px-8 py-3 rounded-full font-semibold text-white text-center hover:opacity-90 transition" style={{ backgroundColor: '#348981' }}>{button}</Link>
            <a href="https://wa.me/60102462151" className="px-8 py-3 rounded-full font-semibold border border-white/60 text-white text-center transition hover:bg-white/10">WhatsApp 010-246 2151</a>
          </div>
        </Reveal>
        <Reveal from="wipe" className="lg:col-span-6">
          <Parallax className="rounded-3xl h-[220px] sm:h-[300px]">
            <PhotoSlot slot={slot} alt="" className="w-full h-full" position={position} />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
