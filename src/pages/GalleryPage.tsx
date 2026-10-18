import { useEffect, useState } from 'react';
import { IoChevronBack, IoChevronForward, IoClose } from 'react-icons/io5';
import { PageHero } from '../components/PageHero';
import { ScreenLayout } from '../components/ScreenLayout';
import { communityPhotos, photos } from '../data/images';
import './GalleryPage.css';

export function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);
  const total = communityPhotos.length;
  const photo = active === null ? null : communityPhotos[active];

  useEffect(() => {
    if (active === null) return undefined;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowLeft') setActive((current) => (current === null ? current : (current - 1 + total) % total));
      if (event.key === 'ArrowRight') setActive((current) => (current === null ? current : (current + 1) % total));
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, total]);

  const step = (direction: -1 | 1) => {
    setActive((current) => (current === null ? current : (current + direction + total) % total));
  };

  return (
    <ScreenLayout>
      <PageHero
        kicker="Photos"
        title="Gallery"
        subtitle="Moments from the people and places connected with Pillars of Hope."
        background={photos.schoolyard}
      />
      <section className="gallery-section">
        <div className="container">
          <div className="gallery-grid">
            {communityPhotos.map((item, index) => (
              <button key={item.src} type="button" className="gallery-thumb" onClick={() => setActive(index)}>
                <img src={item.src} alt={item.alt} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {photo && active !== null ? (
        <div className="gallery-modal" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setActive(null)}>
          <div className="gallery-viewer" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="gallery-close" onClick={() => setActive(null)} aria-label="Close">
              <IoClose />
            </button>
            <img src={photo.src} alt={photo.alt} />
            <div className="gallery-controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
                <IoChevronBack />
              </button>
              <p>
                {active + 1}/{total}
              </p>
              <button type="button" onClick={() => step(1)} aria-label="Next photo">
                <IoChevronForward />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </ScreenLayout>
  );
}
