import PageHero from '@/components/PageHero';
import { ServiceGrid, InstallProof, Process } from '@/components/Sections';
import { pageViews, media } from '@/lib/content';
import SmartImage from '@/components/SmartImage';

const details = [
  ['Surveillance systems', media.homeCamera, 'Camera selection, locations, angles, wiring, NVR configuration, remote viewing, and handover.'],
  ['Network rooms + racks', media.capRack, 'Switches, patch panels, cable management, labelling, power planning, and future expansion.'],
  ['Structured cable pathways', media.capCable, 'Runs for cameras, access points, readers, intercom, workstations, POS, and facility systems.'],
  ['Access control + entry', media.capAccess, 'Readers, credentials, doors, permissions, entry points, and secure access workflows.'],
];

export default function Capabilities() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="One coordinated low-voltage backbone, not disconnected devices."
        text="Every camera, reader, access point, cable run, rack, sensor, and support visit should connect into a system that is clean, understandable, and expandable."
        view={pageViews.capabilities}
      />
      <ServiceGrid />
      <section className="section container">
        <div className="section-head"><div><p className="eyebrow">System layers</p><h2>The physical pieces buyers expect to see.</h2></div><p>This page now visually explains the actual work: devices, cabling, racks, entry points, and support.</p></div>
        <div className="media-grid two-col">
          {details.map(([title, src, text]) => <article className="media-card" key={title}><div className="media-card-img"><SmartImage src={src} alt={title} /></div><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
      </section>
      <InstallProof />
      <Process />
    </>
  );
}
