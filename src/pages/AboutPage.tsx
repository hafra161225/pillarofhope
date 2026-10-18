import { AboutUs } from '../components/AboutUs';
import { PageHero } from '../components/PageHero';
import { ScreenLayout } from '../components/ScreenLayout';
import { photos } from '../data/images';

export function AboutPage() {
  return (
    <ScreenLayout>
      <PageHero
        kicker="About us"
        title="About Us"
        subtitle="Learn more about Pillars of Hope and our mission to give every child a chance to learn."
        background={photos.homeVisit}
      />
      <AboutUs />
    </ScreenLayout>
  );
}
