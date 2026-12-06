import fs from 'fs';
import path from 'path';

// A place on the page for a real photo (job #103).
// Order: the final August photo (public/images/photos/<slot>.jpg, made on the PC with the August OpenAI key
// by claude-workspace/marketing/august-website-photos/make-photos.js), then the preview-only sample photo
// (public/images/sample-preview/<slot>.jpg, branch home-redesign-preview only), else a calm teal block.
// Checked at build time, so a new photo shows after the next deploy with no code change.
export function photoFor(slot: string): string | null {
  for (const dir of ['photos', 'sample-preview']) {
    const rel = `/images/${dir}/${slot}.jpg`;
    if (fs.existsSync(path.join(process.cwd(), 'public', rel))) return rel;
  }
  return null;
}

export default function PhotoSlot({ slot, alt, className = '', position = 'center', priority = false }: {
  slot: string; alt: string; className?: string; position?: string; priority?: boolean;
}) {
  const src = photoFor(slot);
  if (!src) {
    return <div className={className} aria-hidden="true" style={{ background: 'linear-gradient(135deg, #E8F5F3 0%, #CFE7E3 55%, #A9D3CC 100%)' }} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={`object-cover ${className}`} style={{ objectPosition: position }}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
  );
}
