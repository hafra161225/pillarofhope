import { Hero } from '../components/Hero';
import { OurMission } from '../components/OurMission';
import { OurPrograms } from '../components/OurPrograms';
import { ScreenLayout } from '../components/ScreenLayout';

export function HomePage() {
  return (
    <ScreenLayout>
      <Hero />
      <OurMission />
      <OurPrograms />
    </ScreenLayout>
  );
}
