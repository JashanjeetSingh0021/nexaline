'use client';
import { useEffect, useState } from 'react';
import PageHero from '@/components/PageHero';
import { pageViews, cities, media } from '@/lib/content';
import { ArrowRight, CheckCircle2, MapPin, Mail, Phone } from 'lucide-react';

export default function Contact() {
  const [active, setActive] = useState(0);
  const city = cities[active];

  useEffect(() => {
    const timer = setInterval(() => setActive((current) => (current + 1) % cities.length), 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Contact + coverage"
        title="Commercial network and security install coverage across Alberta and British Columbia."
        text="Use the city board as regional anchors. Nexaline is positioned for business assessments, planned installs, and support across both provinces."
        view={pageViews.contact}
      />

      <section className="territory container">
        <div className="territory-copy">
          <p className="eyebrow">Interactive service territory</p>
          <h2>{city.name}, {city.province}</h2>
          <p>{city.note}</p>
          <ul>
            <li><CheckCircle2 size={18}/> Alberta-wide commercial coverage</li>
            <li><CheckCircle2 size={18}/> British Columbia-wide commercial coverage</li>
            <li><CheckCircle2 size={18}/> Cameras, access, racks, Wi‑Fi, cabling, and support</li>
          </ul>
        </div>
        <div className="territory-board">
          <div className="territory-image" style={{ backgroundImage: `url(${media[city.key]})` }} />
          <div className="territory-overlay" />
          <div className="territory-info">
            <span>{city.province}</span>
            <strong>{city.name}</strong>
            <small>Anchor city — coverage extends across the full province.</small>
          </div>
          <div className="city-buttons">
            {cities.map((c, i) => <button key={c.name} onClick={() => setActive(i)} className={i === active ? 'active' : ''}>{c.name}</button>)}
          </div>
        </div>
      </section>

      <section className="contact-layout container">
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <p className="eyebrow">Start a project</p>
          <h2>Tell us what you need installed.</h2>
          <div className="form-grid">
            <input placeholder="Full name" />
            <input placeholder="Company" />
            <input placeholder="Email" />
            <input placeholder="Phone" />
          </div>
          <select defaultValue="">
            <option value="" disabled>Service needed</option>
            <option>Security cameras</option>
            <option>Network / Wi‑Fi</option>
            <option>Structured cabling</option>
            <option>Access control</option>
            <option>Full commercial system</option>
          </select>
          <textarea placeholder="Property type, city, timeline, and what systems you need." />
          <button>Send project request <ArrowRight size={18}/></button>
        </form>
        <aside className="contact-card">
          <h3>Project intake</h3>
          <p>Good installs start with the property type, service window, cable routes, device locations, network room, and business risk.</p>
          <div><Phone size={17}/><span><strong>Phone</strong>(403) 555-0123</span></div>
          <div><Mail size={17}/><span><strong>Email</strong>hello@nexaline.ca</span></div>
          <div><MapPin size={17}/><span><strong>Coverage</strong>All Alberta + all British Columbia</span></div>
        </aside>
      </section>
    </>
  );
}
