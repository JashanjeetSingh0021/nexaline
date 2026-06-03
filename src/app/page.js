import PageHero from '@/components/PageHero';
import { ServiceGrid, InstallProof, IndustryGrid, Comparison, Process } from '@/components/Sections';
import { pageViews, media } from '@/lib/content';
import SmartImage from '@/components/SmartImage';

export default function Home() {
  return (
    <>
      <PageHero
        eyebrow="Commercial security · networks · access · cabling"
        title="Network and security installs that look as serious as they perform."
        text="Nexaline designs and installs the physical systems behind secure, connected commercial properties: cameras, racks, structured cabling, access control, Wi‑Fi, intercom, and support."
        view={pageViews.home}
      />
      <ServiceGrid />
      <InstallProof />
      <section className="image-band container">
        <div className="image-band-media"><SmartImage src={media.capRack} alt="Network rack installation" /></div>
        <div className="image-band-copy">
          <p className="eyebrow">Built for commercial spaces</p>
          <h2>From the ceiling camera to the network rack, the whole system needs to make sense.</h2>
          <p>A premium install is not only what the client sees. It is what the next technician sees when they open the rack, trace a cable, check a camera, or expand the system.</p>
        </div>
      </section>
      <IndustryGrid />
      <Comparison />
      <Process />
    </>
  );
}
