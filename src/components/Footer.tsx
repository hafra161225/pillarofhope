import { IoCallOutline, IoLocationOutline, IoLogoWhatsapp, IoMailOutline } from 'react-icons/io5';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../data/nav';
import './Footer.css';

const exploreLinks = NAV_ITEMS.filter((item) => item.to !== '/donate');

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-panel">
          <div className="footer-accent" />

          <div className="footer-content">
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <img src="/assets/logo.png" alt="Pillars of Hope Organization" />
              </Link>
              <p>
                Giving every child a chance to learn, with school uniforms and essential school supplies for families
                who cannot afford them.
              </p>
              <NavLink to="/donate" className="btn-primary footer-cta">
                Donate
              </NavLink>
            </div>

            <div className="footer-section">
              <h4>Explore</h4>
              <ul className="footer-nav">
                {exploreLinks.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} end={item.to === '/'}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Visit & contact</h4>
              <ul className="footer-contact">
                <li>
                  <span className="footer-icon">
                    <IoLocationOutline />
                  </span>
                  <span className="footer-meta">
                    <strong>Head Office</strong>
                    Blantyre, Kameza
                  </span>
                </li>
                <li>
                  <a href="https://wa.me/27683467593" target="_blank" rel="noreferrer">
                    <span className="footer-icon">
                      <IoLogoWhatsapp />
                    </span>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="tel:+27683467593">
                    <span className="footer-icon">
                      <IoCallOutline />
                    </span>
                    +27 68 346 7593
                  </a>
                </li>
                <li>
                  <a href="mailto:contactpillarsofhope@gmail.com">
                    <span className="footer-icon">
                      <IoMailOutline />
                    </span>
                    contactpillarsofhope@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {year} Pillars of Hope Organization. All rights reserved.</p>
            <p>
              Blantyre, Kameza
              <Link to="/admin" className="footer-admin">
                Admin
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
