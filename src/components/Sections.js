import { services, media, industries, projects } from '@/lib/content';
import { ShieldCheck, Cable, Wifi, KeyRound, Camera, Headphones, ArrowRight, CheckCircle2, Building2 } from 'lucide-react';
import SmartImage from './SmartImage';

const icons = [Camera, Building2, Cable, KeyRound, ShieldCheck, Headphones];

export function ServiceGrid() {
  return (
    <section className="section container">
      <div className="section-head">
        <div>
          <p className="eyebrow">What we install</p>
          <h2>Security, network, cabling, access — shown like a real install company.</h2>
        </div>
        <p>Commercial clients should understand what you do without reading a paragraph: cameras, racks, structured cable, readers, intercom, Wi‑Fi, and ongoing support.</p>
      </div>
      <div className="service-grid">
        {services.map(([title, short, detail], index) => {
          const Icon = icons[index];
          return (
            <article className="service-card" key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{short}</p>
              <small>{detail}</small>
              <span>System detail <ArrowRight size={15}/></span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function InstallProof() {
  const blocks = [
    ['Rack backbone', media.homeInstall, 'Patch panels, network equipment, cabling, labels, and service-ready organization.'],
    ['Surveillance install', media.homeCamera, 'Camera placement, mounting locations, viewing angles, and remote access setup.'],
    ['Cable infrastructure', media.capCable, 'Structured pathways that support cameras, Wi‑Fi, access readers, and business systems.'],
  ];
  return (
    <section className="install-proof container">
      <div className="install-copy">
        <p className="eyebrow">Physical install proof</p>
        <h2>The site should show the work: devices, racks, cable paths, and finished systems.</h2>
        <p>Luxury does not mean vague. For this business, premium means clean wiring, professional mounting, labelled infrastructure, documented handover, and systems that are easy to support later.</p>
        <ul>
          {['Clean device placement and concealed routes', 'Rack discipline and labelled terminations', 'Testing, documentation, and support-ready handover'].map((x) => <li key={x}><CheckCircle2 size={18}/>{x}</li>)}
        </ul>
      </div>
      <div className="proof-grid">
        {blocks.map(([title, src, text]) => (
          <article key={title} className="proof-card">
            <SmartImage src={src} alt={title} />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function IndustryGrid() {
  return (
    <section className="section container">
      <div className="section-head">
        <div>
          <p className="eyebrow">Industries</p>
          <h2>Different spaces. Different risks. One clean infrastructure standard.</h2>
        </div>
        <p>Each property type needs a different mix of camera coverage, access, cabling, Wi‑Fi, and service windows.</p>
      </div>
      <div className="media-grid">
        {industries.map(([title, src, text]) => (
          <article className="media-card" key={title}>
            <div className="media-card-img"><SmartImage src={src} alt={title} /></div>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectGrid() {
  return (
    <section className="section container">
      <div className="section-head">
        <div>
          <p className="eyebrow">Project examples</p>
          <h2>Case-study structure that feels commercial, not residential handyman.</h2>
        </div>
        <p>These blocks are ready to become real case studies once you have actual project photos and results.</p>
      </div>
      <div className="media-grid project-layout">
        {projects.map(([title, src, text]) => (
          <article className="media-card project-card" key={title}>
            <div className="media-card-img"><SmartImage src={src} alt={title} /></div>
            <div>
              <span>Commercial install</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    ['01', 'Assess', 'Walk the property, identify risks, coverage gaps, rack location, access needs, and timeline.'],
    ['02', 'Design', 'Plan camera views, cable routes, access points, network equipment, and installation phases.'],
    ['03', 'Install', 'Mount, pull, terminate, label, configure, and keep the site clean while work is active.'],
    ['04', 'Validate', 'Test camera views, access control, Wi‑Fi coverage, rack labels, and handover details.'],
    ['05', 'Support', 'Maintain, expand, troubleshoot, and keep the system service-ready long after install.'],
  ];
  return (
    <section className="section container">
      <div className="section-head compact-head">
        <div>
          <p className="eyebrow">Process</p>
          <h2>A clean install starts before the first cable is pulled.</h2>
        </div>
      </div>
      <div className="process-row">
        {steps.map(([num, title, text]) => <article key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
  );
}

export function Comparison() {
  return (
    <section className="section container comparison">
      <div>
        <p className="eyebrow">Positioning</p>
        <h2>Do not sell “camera install.” Sell commercial infrastructure that is installed properly.</h2>
      </div>
      <div className="compare-grid">
        <article>
          <h3>Cheap installer look</h3>
          {['Device-first thinking', 'Random cable routes', 'Weak documentation', 'No system ownership'].map((x) => <p key={x}>× {x}</p>)}
        </article>
        <article className="winner">
          <h3>Nexaline standard</h3>
          {['Infrastructure-first design', 'Clean physical execution', 'Labelled rack + terminations', 'Support-ready handover'].map((x) => <p key={x}>✓ {x}</p>)}
        </article>
      </div>
    </section>
  );
}
