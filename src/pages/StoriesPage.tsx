import { PageHero } from '../components/PageHero';
import { PageStories } from '../components/PageStories';
import { ScreenLayout } from '../components/ScreenLayout';
import { photos } from '../data/images';

export function StoriesPage() {
  return (
    <ScreenLayout>
      <PageHero
        kicker="Impact"
        title="Stories"
        subtitle="Heartwarming moments from our programs, volunteers, and the seniors we support."
        background={photos.childrenIndoor}
      />
      <PageStories />
    </ScreenLayout>
  );
}
