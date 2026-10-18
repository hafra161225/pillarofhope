import { PageDonate } from '../components/PageDonate';
import { PageHero } from '../components/PageHero';
import { ScreenLayout } from '../components/ScreenLayout';
import { photos } from '../data/images';

export function DonatePage() {
  return (
    <ScreenLayout>
      <PageHero
        kicker="Give hope"
        title="Donate"
        subtitle="Help provide school uniforms and essential school supplies for children."
        background={photos.buildingWindows}
      />
      <PageDonate />
    </ScreenLayout>
  );
}
