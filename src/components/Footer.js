import Link from 'next/link';
import { nav, services } from '@/lib/content';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top container">
        <div>
          <p className="eyebrow">Commercial infrastructure partner</p>
          <h2>Build a property technology backbone that looks clean, works hard, and scales.</h2>
        </div>
        <Link className="footer-button" href="/contact">Request consultation <ArrowRight size={18}/></Link>
      </div>
      <div className="footer-main container">
        <div className="footer-brand">
          <Link href="/" className="brand footer-logo"><span className="brand-mark">N</span><span>NEXALINE</span></Link>
          <p>Network, security, access control, structured cabling, Wi‑Fi, intercom, automation, and low-voltage installation for commercial properties across Alberta and British Columbia.</p>
          <div className="footer-contact">
            <span><Phone size={16}/> (403) 555-0123</span>
            <span><Mail size={16}/> hello@nexaline.ca</span>
            <span><MapPin size={16}/> Alberta + British Columbia</span>
          </div>
        </div>
        <div className="footer-column"><h4>Company</h4>{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>
        <div className="footer-column"><h4>Systems</h4>{services.map(([label]) => <Link key={label} href="/capabilities">{label}</Link>)}</div>
        <div className="footer-column"><h4>Coverage</h4>{['Calgary', 'Edmonton', 'Red Deer', 'Lethbridge', 'Vancouver', 'Victoria', 'Kelowna', 'Kamloops'].map((city) => <Link key={city} href="/contact">{city}</Link>)}</div>
      </div>
      <div className="footer-bottom container">
        <span>© 2026 Nexaline. All rights reserved.</span>
        <span>Owned and operated by Manroop Network Solutions Inc.</span>
        <span>Privacy Policy · Terms</span>
      </div>
    </footer>
  );
}
