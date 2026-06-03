import PageHero from '@/components/PageHero';
import { ProjectGrid, Comparison } from '@/components/Sections';
import { pageViews } from '@/lib/content';

export default function Projects() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="The work should be visible: racks, cable paths, cameras, readers, and finished systems."
        text="This page is structured to become a real case-study library: the problem, the install, the infrastructure, and the result."
        view={pageViews.projects}
      />
      <ProjectGrid />
      <Comparison />
    </>
  );
}
