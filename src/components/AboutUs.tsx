import { Link } from 'react-router-dom';
import { IoLocationOutline } from 'react-icons/io5';
import { photos } from '../data/images';
import './AboutUs.css';

const offices = [{ label: 'Head Office', place: 'Blantyre, Kameza' }];

const waysToHelp = [
  {
    to: '/our-programs',
    title: 'Our Programs',
    description: 'School uniforms and essential supplies for children who need them.',
  },
  {
    to: '/volunteer',
    title: 'Volunteer',
    description: 'Join our team and help children get the uniforms and supplies they need.',
  },
  {
    to: '/donate',
    title: 'Donate',
    description: 'Help provide school uniforms and essential school supplies.',
  },
];

export function AboutUs() {
  return (
    <>
      <section className="about-section">
        <div className="container about-container">
          <div className="about-content">
            <div className="about-text">
              <p className="kicker">About us</p>
              <h2 className="section-title">Who We Are</h2>
              <p className="about-description">
                Pillars of Hope is a non-profit organization giving every child a chance to learn. We support children
                by providing school uniforms and essential school supplies when their parents or guardians cannot afford
                them.
              </p>
              <p className="about-description">
                Founded by Hannah Bwanali and Piason Rabson, our team of dedicated staff and volunteers works to get those uniforms and
                supplies to the children who need them.
              </p>
            </div>
            <div className="about-image">
              <img src={photos.schoolyard} alt="Children and an adult standing together outdoors" />
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="container">
          <div className="about-mission-content">
            <div className="about-image">
              <img src={photos.homeVisit} alt="A woman prepares a meal outside a brick home" />
            </div>
            <div className="about-text">
              <p className="kicker">Our mission</p>
              <h2 className="section-title">Giving Every Child a Chance to Learn</h2>
              <p className="about-description">
                Our mission is to support those children by providing school uniforms and essential school supplies to
                children whose parents or guardians cannot afford them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-details">
        <div className="container">
          <div className="about-details-block">
            <p className="kicker">Where we work</p>
            <h2 className="section-title">Our office</h2>
            <div className="about-offices">
              {offices.map((office) => (
                <article key={office.label} className="about-office">
                  <IoLocationOutline />
                  <div>
                    <h3>{office.label}</h3>
                    <p>{office.place}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="about-details-block">
            <p className="kicker">Get involved</p>
            <h2 className="section-title">Ways to support children</h2>
            <div className="about-ways">
              {waysToHelp.map((way) => (
                <Link key={way.to} to={way.to} className="about-way">
                  <h3>{way.title}</h3>
                  <p>{way.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
