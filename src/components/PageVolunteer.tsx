import { IoCallOutline, IoMailOutline } from 'react-icons/io5';
import './PageVolunteer.css';

const steps = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Reach out via email or phone to express your interest in volunteering.',
  },
  {
    step: '02',
    title: 'Attend Orientation',
    description: 'We’ll guide you through our programs, safety measures, and your responsibilities.',
  },
  {
    step: '03',
    title: 'Start Volunteering',
    description: 'Join our team and help provide school uniforms and essential school supplies.',
  },
];

export function PageVolunteer() {
  return (
    <section className="volunteer-section">
      <div className="container volunteer-container">
        <p className="kicker">Get involved</p>
        <h2 className="section-title">Become a Volunteer</h2>
        <p className="section-lead volunteer-lead">
          Volunteering at Pillars of Hope helps children whose parents or guardians cannot afford school uniforms and
          essential school supplies.
        </p>
        <div className="volunteer-steps">
          {steps.map((step) => (
            <article key={step.step} className="volunteer-step">
              <span className="step-number">{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <div className="info-card volunteer-contact">
          <p>
            <IoMailOutline />
            <span>
              <strong>Email:</strong> <a href="mailto:contactpillarsofhope@gmail.com">contactpillarsofhope@gmail.com</a>
            </span>
          </p>
          <p>
            <IoCallOutline />
            <span>
              <strong>Phone:</strong> <a href="tel:+27735613256">+27 73 561 3256</a>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
