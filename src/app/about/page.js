import PageHero from '@/components/PageHero';
import { pageViews, media } from '@/lib/content';
import SmartImage from '@/components/SmartImage';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Nexaline"
        title="A premium install brand backed by an Alberta registered company."
        text="Nexaline is the commercial technology brand operated by Manroop Network Solutions Inc., focused on clean, support-ready network, security, access, and low-voltage systems."
        view={pageViews.about}
      />
      <section className="about-panel container">
        <div>
          <p className="eyebrow">Operating principle</p>
          <h2>Make the install clean enough to trust and documented enough to support.</h2>
          <p>Commercial clients do not only need devices. They need a partner who understands cable paths, device placement, service windows, rack discipline, property operations, and long-term maintenance.</p>
          <ul>
            {['Clean execution', 'Reliable infrastructure', 'Support-ready documentation', 'Long-term commercial thinking'].map((x) => <li key={x}><CheckCircle2 size={18}/>{x}</li>)}
          </ul>
        </div>
        <div className="about-images">
          <SmartImage src={media.aboutPlanning} alt="Infrastructure planning" />
          <SmartImage src={media.aboutTeam} alt="Commercial project planning" />
        </div>
      </section>
    </>
  );
}
