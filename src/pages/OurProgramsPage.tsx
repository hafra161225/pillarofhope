import { OurPrograms } from '../components/OurPrograms';
import { PageHero } from '../components/PageHero';
import { ScreenLayout } from '../components/ScreenLayout';
import { photos } from '../data/images';

export function OurProgramsPage() {
  return (
    <ScreenLayout>
      <PageHero
        kicker="What we do"
        title="Our Programs"
        subtitle="School uniforms and essential school supplies for children whose families cannot afford them."
        background={photos.classroom}
      />
      <OurPrograms showHeading={false} />
    </ScreenLayout>
  );
}
