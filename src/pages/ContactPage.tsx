import { ContactUs } from '../components/ContactUs';
import { PageHero } from '../components/PageHero';
import { ScreenLayout } from '../components/ScreenLayout';
import { photos } from '../data/images';

export function ContactPage() {
  return (
    <ScreenLayout>
      <PageHero
        kicker="Reach out"
        title="Contact Us"
        subtitle="Inquiries, donations, and volunteering — we would love to hear from you."
        background={photos.homeVisit}
      />
      <ContactUs />
    </ScreenLayout>
  );
}
