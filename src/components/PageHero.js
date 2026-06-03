import Link from 'next/link';
import PanoramaViewer from './PanoramaViewer';
import { ArrowRight } from 'lucide-react';

export default function PageHero({ eyebrow, title, text, view }) {
  return (
    <section className="page-hero container">
      <div className="hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="hero-actions">
          <Link className="primary" href="/contact">Book a Site Assessment <ArrowRight size={17}/></Link>
          <Link className="secondary" href="/capabilities">Explore Capabilities</Link>
        </div>
      </div>
      <PanoramaViewer view={view} />
    </section>
  );
}
