import PageHero from '@/components/PageHero';
import { IndustryGrid, Process } from '@/components/Sections';
import { pageViews } from '@/lib/content';

export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for properties where downtime, blind spots, and messy installs are expensive."
        text="Offices, warehouses, hospitality, retail, clinics, multi-family, and construction sites each need a different mix of cameras, access, cable, Wi‑Fi, and support."
        view={pageViews.industries}
      />
      <IndustryGrid />
      <Process />
    </>
  );
}
