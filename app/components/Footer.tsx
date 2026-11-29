import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="text-white py-12" style={{ backgroundColor: '#348981' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">August Advisory</h3>
            <p className="text-sm opacity-90">Your one-stop accounting and CFO advisory partner, helping Malaysian businesses stay compliant, grow confidently, and thrive.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="text-sm space-y-2">
              <li><Link href="/services#cfo" className="opacity-80 hover:opacity-100">CFO Advisory</Link></li>
              <li><Link href="/services#financial" className="opacity-80 hover:opacity-100">Financial Operations</Link></li>
              <li><Link href="/services#taxation" className="opacity-80 hover:opacity-100">Taxation</Link></li>
              <li><Link href="/services#payroll" className="opacity-80 hover:opacity-100">Payroll & Compliance</Link></li>
              <li><Link href="/services#estamp" className="opacity-80 hover:opacity-100">Stamp Duty & e-Stamping</Link></li>
              <li><Link href="/services#einvoice" className="opacity-80 hover:opacity-100">Training & Workshops</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="text-sm space-y-2">
              <li><Link href="/about" className="opacity-80 hover:opacity-100">About Us</Link></li>
              <li><Link href="/team" className="opacity-80 hover:opacity-100">Team</Link></li>
              <li><Link href="/contact" className="opacity-80 hover:opacity-100">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-sm mb-2 opacity-90">Email: client@augustadvisory.com.my</p>
            <p className="text-sm mb-2 opacity-90">Phone: 03-3358 2128</p>
            <p className="text-sm opacity-90">Head Office: Klang, Selangor</p>
            <p className="text-sm opacity-90">Branch: Mid Valley, Kuala Lumpur</p>
          </div>
        </div>
        <div className="border-t border-white border-opacity-20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm opacity-90">
          <p>&copy; 2026 August Advisory Sdn Bhd (202201029858). All rights reserved.</p>
          <div className="flex gap-5">
            <a href="https://www.facebook.com/augustadvisory" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 opacity-80 transition" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </a>
            <a href="https://www.linkedin.com/company/august-advisory-sdn-bhd/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 opacity-80 transition" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://www.youtube.com/@augustadvisorymy" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 opacity-80 transition" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
