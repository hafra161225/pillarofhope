import { useState } from 'react';
import { IoCloseOutline, IoMenuOutline } from 'react-icons/io5';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../data/nav';
import './Header.css';

const primaryLinks = NAV_ITEMS.filter((item) => item.to !== '/donate');

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo-link" onClick={closeMenu}>
          <img src="/assets/logo.png" alt="Pillars of Hope Organization" className="logo" />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/donate" className={({ isActive }) => `nav-cta${isActive ? ' active' : ''}`}>
            Donate
          </NavLink>
        </nav>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <IoCloseOutline size={26} /> : <IoMenuOutline size={26} />}
        </button>
      </div>

      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-label="Mobile">
        {primaryLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
            onClick={closeMenu}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink to="/donate" className="mobile-nav-cta" onClick={closeMenu}>
          Donate
        </NavLink>
      </nav>
    </header>
  );
}
