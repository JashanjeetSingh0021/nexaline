'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav } from '@/lib/content';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link href="/" className="brand"><span className="brand-mark">N</span><span>NEXALINE</span></Link>
      <nav className="desktop-nav">
        {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        <Link className="nav-cta" href="/contact">Book a Site Assessment</Link>
      </nav>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
      {open && <div className="mobile-nav">{nav.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href}>{label}</Link>)}<Link onClick={() => setOpen(false)} className="nav-cta" href="/contact">Book a Site Assessment</Link></div>}
    </header>
  );
}
