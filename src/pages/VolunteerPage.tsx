import { PageHero } from '../components/PageHero';
import { PageVolunteer } from '../components/PageVolunteer';
import { ScreenLayout } from '../components/ScreenLayout';
import { photos } from '../data/images';

export function VolunteerPage() {
  return (
    <ScreenLayout>
      <PageHero
        kicker="Get involved"
        title="Volunteer"
        subtitle="Join our team and help children get the uniforms and supplies they need to learn."
        background={photos.schoolyard}
      />
      <PageVolunteer />
    </ScreenLayout>
  );
}
