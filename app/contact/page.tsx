import TrackedLink from '../components/TrackedLink';

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section style={{ backgroundColor: '#E8F5F3' }} className="pt-12 sm:pt-16 pb-12 sm:pb-16 px-4 sm:px-6 text-center">
        <div className="max-w-5xl mx-auto">
          <p className="text-lg font-bold tracking-widest uppercase mb-4" style={{ color: '#348981' }}>GET IN TOUCH</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight" style={{ color: '#2C3E50' }}>
            Let's Talk About Your Business
          </h1>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#5A6C7D' }}>
            Have questions about our services? Not sure where to start? Reach out and let's have a conversation. We'd love to learn about your business and explore how we can support your growth.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-8" style={{ color: '#2C3E50' }}>Get in Touch</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#348981' }}>Email</h3>
                  <p className="text-gray-600">client@augustadvisory.com.my</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#348981' }}>Phone</h3>
                  <p className="text-gray-600">03-3358 2128</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#348981' }}>WhatsApp</h3>
                  <TrackedLink
                    href="https://wa.me/60102462151"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:underline"
                    eventName="whatsapp_click"
                    eventParams={{ location: 'contact_page_text_link' }}
                  >
                    010-246 2151
                  </TrackedLink>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#348981' }}>Head Office (Klang)</h3>
                  <p className="text-gray-600">No. 12-1, Jalan Astaka 1C/KU2,</p>
                  <p className="text-gray-600">Bandar Bukit Raja, 41050 Klang,</p>
                  <p className="text-gray-600">Selangor</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#348981' }}>KL Office</h3>
                  <p className="text-gray-600">B-1-11, Northpoint, Mid Valley City,</p>
                  <p className="text-gray-600">No. 1, Medan Syed Putra Utara,</p>
                  <p className="text-gray-600 mb-2">59200 Kuala Lumpur</p>
                  <p className="text-sm italic" style={{ color: '#348981' }}>By appointment only</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#348981' }}>Operating Hours</h3>
                  <p className="text-gray-600 mb-2">Monday to Friday: 9:00 AM to 6:00 PM</p>
                  <p className="text-gray-600">Saturday and Sunday: Closed</p>
                </div>


              </div>
            </div>

            {/* WhatsApp CTA + Social */}
            <div className="flex flex-col gap-6">
              {/* WhatsApp Card */}
              <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: '#E8F5F3' }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: '#348981' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <p className="text-lg font-bold tracking-widest uppercase mb-2" style={{ color: '#348981' }}>CHAT WITH US</p>
                <h2 className="text-2xl font-bold mb-3" style={{ color: '#2C3E50' }}>Prefer a Quick Chat?</h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: '#5A6C7D' }}>
                  Send us a message on WhatsApp and we'll get back to you as soon as we can. It's the fastest way to reach us.
                </p>
                <TrackedLink
                  href="https://wa.me/60102462151"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-3 rounded-full font-bold text-white hover:opacity-90 transition"
                  style={{ backgroundColor: '#348981' }}
                  eventName="whatsapp_click"
                  eventParams={{ location: 'contact_page_cta_button' }}
                >
                  Message Us on WhatsApp
                </TrackedLink>
              </div>

              {/* Social Media Card */}
              <div className="rounded-2xl p-8" style={{ backgroundColor: '#F0FFFE', border: '1px solid #E0F2F1' }}>
                <h3 className="text-xl font-bold mb-5" style={{ color: '#2C3E50' }}>Follow Us</h3>
                <div className="flex flex-col gap-3">
                  <a href="https://www.facebook.com/augustadvisory" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 px-5 py-3 rounded-xl bg-white hover:shadow-md transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#348981" viewBox="0 0 24 24"><path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                    <span className="font-semibold text-sm" style={{ color: '#2C3E50' }}>Facebook</span>
                  </a>
                  <a href="https://www.linkedin.com/company/august-advisory-sdn-bhd/" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 px-5 py-3 rounded-xl bg-white hover:shadow-md transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#348981" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    <span className="font-semibold text-sm" style={{ color: '#2C3E50' }}>LinkedIn</span>
                  </a>
                  <a href="https://www.youtube.com/@augustadvisorymy" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 px-5 py-3 rounded-xl bg-white hover:shadow-md transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#348981" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    <span className="font-semibold text-sm" style={{ color: '#2C3E50' }}>YouTube</span>
                  </a>
                  <a href="https://instagram.com/august_advisory_sdn_bhd/" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 px-5 py-3 rounded-xl bg-white hover:shadow-md transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#348981" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                    <span className="font-semibold text-sm" style={{ color: '#2C3E50' }}>Instagram</span>
                  </a>
                  <TrackedLink href="https://whatsapp.com/channel/0029Vb8EDWHBKfhzGpiHA90c" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 px-5 py-3 rounded-xl bg-white hover:shadow-md transition"
                    eventName="whatsapp_channel_click"
                    eventParams={{ location: 'contact_page_social' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#348981" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    <span className="font-semibold text-sm" style={{ color: '#2C3E50' }}>WhatsApp Channel</span>
                  </TrackedLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
