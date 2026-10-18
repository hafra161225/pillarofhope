import { useEffect, useState } from 'react';
import { photos } from '../data/images';
import { PrimaryButton } from './PrimaryButton';
import './Hero.css';

const slides = [
  {
    title: 'Giving Every Child a Chance to Learn',
    subtitle: 'Our Mission',
    description:
      'Our mission is to support those children by providing school uniforms and essential school supplies to children whose parents or guardians cannot afford them.',
    image: photos.classroom,
    ctaText: 'Learn More',
    ctaLink: '/about',
  },
  {
    title: 'Uniforms and School Supplies',
    subtitle: 'For families who cannot afford them',
    description:
      'We provide school uniforms and essential school supplies to children whose parents or guardians cannot afford them.',
    image: photos.schoolyard,
    ctaText: 'See Programs',
    ctaLink: '/our-programs',
  },
  {
    title: 'Join Our Community',
    subtitle: 'Volunteer and give',
    description:
      'Help us give children a chance to learn by supporting school uniforms and essential school supplies.',
    image: photos.childrenIndoor,
    ctaText: 'Get Involved',
    ctaLink: '/volunteer',
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <section className="hero-section">
      <div className="hero-slide" style={{ backgroundImage: `url(${slide.image})` }}>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-text">
            <p className="kicker light">Pillars of Hope</p>
            <h1 className="hero-title">{slide.title}</h1>
            <h2 className="hero-subtitle">{slide.subtitle}</h2>
            <p className="hero-description">{slide.description}</p>
            <PrimaryButton to={slide.ctaLink}>{slide.ctaText}</PrimaryButton>
          </div>
        </div>
      </div>
      <div className="hero-dots">
        {slides.map((item, slideIndex) => (
          <button
            key={item.title}
            type="button"
            className={`hero-dot${slideIndex === index ? ' active' : ''}`}
            aria-label={`Go to slide ${slideIndex + 1}`}
            onClick={() => setIndex(slideIndex)}
          />
        ))}
      </div>
    </section>
  );
}
