export const revalidate = 300;

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBlogPosts, type BlogPost as Post } from '../../lib/blog';
import TrackedLink from '../../components/TrackedLink';

const getPosts = () => getBlogPosts();

function formatDate(iso: string) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-MY', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  } catch { return ''; }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const posts = await getPosts();
  const post = posts.find(p => String(p.id) === id);
  if (!post) return { title: 'Post Not Found | August Advisory' };

  const lines = post.caption.split('\n').map(l => l.trim()).filter(Boolean);
  const isNewFormat = new Date(post.websitePublishedAt) >= new Date('2026-09-06');
  const hasTitle = isNewFormat && lines.length > 1;
  const rawTitle = hasTitle ? lines[0] : lines.join(' ').slice(0, 80);
  const title = rawTitle.length > 60 ? rawTitle.slice(0, rawTitle.lastIndexOf(' ', 57)) + '…' : rawTitle;
  const bodyLines = hasTitle ? lines.slice(1) : lines;
  const description = bodyLines.join(' ').slice(0, 160);
  const image = post.imageFileId
    ? `https://drive.google.com/thumbnail?id=${post.imageFileId}&sz=w1200`
    : undefined;

  return {
    title: `${title} | August Advisory`,
    description,
    openGraph: {
      title: `${title} | August Advisory`,
      description,
      url: `https://www.augustadvisory.com.my/blog/${id}`,
      siteName: 'August Advisory',
      ...(image && { images: [{ url: image, width: 1200, height: 1200 }] }),
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | August Advisory`,
      description,
      ...(image && { images: [image] }),
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const posts = await getPosts();
  const post = posts.find(p => String(p.id) === id);

  if (!post) notFound();

  const currentIndex = posts.findIndex(p => String(p.id) === id);
  const prevPost = posts[currentIndex + 1] ?? null; // older
  const nextPost = posts[currentIndex - 1] ?? null; // newer

  const lines = post.caption.split('\n').map(l => l.trim()).filter(Boolean);
  const isNewFormat = new Date(post.websitePublishedAt) >= new Date('2026-09-06');
  const hasTitle = isNewFormat && lines.length > 1;
  const postTitle = hasTitle ? lines[0] : '';
  const bodyLines = hasTitle ? lines.slice(1) : lines;
  const paragraphs = bodyLines.join('\n\n').split(/\n\n+/).filter(Boolean);
  const postDescription = paragraphs.join(' ').slice(0, 160);

  // Headings (Jeffrey, 2026-11-29): a line standing on its own (blank line before and after) that reads like a heading
  // is shown bold, same rule as the Facebook posts. "Lesson 1: ..." style headings are bold at any length.
  const raw = post.caption.split('\n').map(l => l.trim());
  const standalone: boolean[] = [];
  raw.forEach((l, i) => { if (l) standalone.push((i === 0 || !raw[i - 1]) && (i === raw.length - 1 || !raw[i + 1])); });
  const bodyStandalone = hasTitle ? standalone.slice(1) : standalone;
  function isHeading(p: string, i: number) {
    if (!isNewFormat || i === 0 || !bodyStandalone[i]) return false;
    const numbered = /^(lesson|step|tip|point|reason|sign|mistake|change|blind spot)\s*\d+\s*[:.]/i.test(p);
    if (/^(case reference|source|sources|reference)\b/i.test(p) || /whatsapp|augustadvisory|https?:\/\//i.test(p)) return false;
    if (/[.!,;:]$/.test(p)) return false;
    return numbered || p.length <= 70;
  }

  function postSnippet(p: Post) {
    const l = p.caption.split('\n').map(s => s.trim()).filter(Boolean);
    const t = l[0] || '';
    return t.length > 60 ? t.slice(0, t.lastIndexOf(' ', 57)) + '…' : t;
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: postTitle.slice(0, 110),
    description: postDescription,
    datePublished: post.websitePublishedAt,
    publisher: {
      '@type': 'Organization',
      name: 'August Advisory',
      url: 'https://www.augustadvisory.com.my',
    },
    ...(post.imageFileId && {
      image: `https://drive.google.com/thumbnail?id=${post.imageFileId}&sz=w1200`,
    }),
  };

  return (
    <div className="bg-white">
      <style>{`
        .nav-pill:active { background-color: #348981 !important; color: #fff !important; transform: scale(0.95); }
        .nav-all:active { color: #1a4f4c !important; text-decoration: underline; }
        .follow-btn:active { background-color: #256b64 !important; }
      `}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero image */}
      {post.imageFileId && (
        <div className="flex justify-center py-8 px-6" style={{ backgroundColor: '#E8F5F3' }}>
          <div className="w-full max-w-lg aspect-square overflow-hidden rounded-2xl">
            <img
              src={`https://drive.google.com/thumbnail?id=${post.imageFileId}&sz=w1200`}
              alt={postTitle.slice(0, 80)}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <section className="py-14 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold mb-6" style={{ color: '#348981' }}>
            {formatDate(post.websitePublishedAt)}
          </p>

          {postTitle && (
            <h1 className="text-2xl sm:text-3xl font-bold leading-snug mb-8" style={{ color: '#2C3E50' }}>
              {postTitle}
            </h1>
          )}

          <div className="space-y-5">
            {paragraphs.map((para, i) => isHeading(para, i) ? (
              <h2 key={i} className="text-lg sm:text-xl font-bold leading-snug pt-3" style={{ color: '#2C3E50' }}>
                {para}
              </h2>
            ) : (
              <p key={i} className="text-base leading-relaxed" style={{ color: '#2C3E50', whiteSpace: 'pre-wrap' }}>
                {para}
              </p>
            ))}
          </div>

          {/* Bottom navigation */}
          <div className="mt-12 pt-8 flex items-center justify-between gap-3" style={{ borderTop: '1px solid #E5E7EB' }}>
            {prevPost ? (
              <a href={`/blog/${prevPost.id}`} className="nav-pill flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border-2 hover:opacity-80 transition" style={{ color: '#348981', borderColor: '#348981' }}>← Previous</a>
            ) : <span />}
            <a href="/blog" className="nav-all text-sm font-semibold hover:opacity-70 transition" style={{ color: '#5A6C7D' }}>All Posts</a>
            {nextPost ? (
              <a href={`/blog/${nextPost.id}`} className="nav-pill flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border-2 hover:opacity-80 transition" style={{ color: '#348981', borderColor: '#348981' }}>Next →</a>
            ) : <span />}
          </div>

          {/* WhatsApp Channel CTA */}
          <div className="mt-14 p-8 rounded-2xl flex flex-col sm:flex-row items-center gap-6" style={{ backgroundColor: '#E8F5F3' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#348981" viewBox="0 0 24 24" className="flex-shrink-0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            <div className="flex-1 text-center sm:text-left">
              <p className="font-bold text-base mb-1" style={{ color: '#2C3E50' }}>Get more updates like this</p>
              <p className="text-sm" style={{ color: '#5A6C7D' }}>Follow our WhatsApp channel for the latest tax, SST and compliance news.</p>
            </div>
            <TrackedLink
              href="https://whatsapp.com/channel/0029Vb8EDWHBKfhzGpiHA90c"
              target="_blank"
              rel="noopener noreferrer"
              className="follow-btn flex-shrink-0 px-6 py-3 rounded-full font-bold text-white hover:opacity-90 transition text-sm"
              style={{ backgroundColor: '#348981' }}
              eventName="whatsapp_channel_click"
              eventParams={{ location: 'blog_post_cta' }}
            >
              Follow Now
            </TrackedLink>
          </div>
        </div>
      </section>
    </div>
  );
}
