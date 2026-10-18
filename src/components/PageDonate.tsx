import { IoCallOutline, IoLocationOutline, IoMailOutline, IoPersonOutline } from 'react-icons/io5';
import './PageDonate.css';

export function PageDonate() {
  return (
    <section className="donate-section">
      <div className="container donate-container">
        <p className="kicker">Support our work</p>
        <h2 className="section-title">How to Donate</h2>
        <p className="section-lead donate-lead">
          Your gift helps us provide school uniforms and essential school supplies to children whose parents or
          guardians cannot afford them. Reach Piason Rabson using the details below to make a donation.
        </p>
        <div className="info-card">
          <p>
            <IoPersonOutline /> <span><strong>Founder:</strong> Piason Rabson</span>
          </p>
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
          <p>
            <IoLocationOutline />
            <span>
              <strong>Head Office:</strong> Blantyre, Kameza
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
