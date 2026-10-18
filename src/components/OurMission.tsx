import { photos } from '../data/images';
import { PrimaryButton } from './PrimaryButton';
import './OurMission.css';

export function OurMission() {
  return (
    <section className="mission-section">
      <div className="container mission-container">
        <div className="mission-content">
          <div className="mission-text">
            <p className="kicker">Our Mission</p>
            <h2 className="section-title">Giving Every Child a Chance to Learn</h2>
            <p className="mission-description">
              Our mission is to support those children by providing school uniforms and essential school supplies to
              children whose parents or guardians cannot afford them.
            </p>
            <PrimaryButton to="/about">Learn More</PrimaryButton>
          </div>
          <div className="mission-image">
            <img src={photos.classroom} alt="Children in blue school uniforms standing in a classroom" />
          </div>
        </div>
      </div>
    </section>
  );
}
