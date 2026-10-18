import { FormEvent, useState } from 'react';
import { IoCallOutline, IoLocationOutline, IoMailOutline, IoPersonOutline } from 'react-icons/io5';
import { PrimaryButton } from './PrimaryButton';
import './ContactUs.css';

const people = [
  { role: 'Co-founder', name: 'Hannah Bwanali', phone: '+27 68 346 7593', tel: '+27683467593' },
  { role: 'Co-founder', name: 'Piason Rabson', phone: '+27 73 561 3256', tel: '+27735613256' },
  { role: 'Secretary', name: 'Lucina Tsamba', phone: '+265 991 862 124', tel: '+265991862124' },
];

const offices = [
  {
    label: 'Head Office',
    place: 'Blantyre, Kameza',
    query: 'Kameza, Blantyre, Malawi',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=34.993%2C-15.750%2C35.043%2C-15.700&layer=mapnik&marker=-15.725%2C35.018',
  },
];

export function ContactUs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) {
        setStatus('error');
        return;
      }
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="contact-section">
      <div className="container contact-container">
        <p className="kicker">We’d love to hear from you</p>
        <h2 className="section-title">Send a Message</h2>
        <p className="section-lead contact-lead">
          Fill out the form below, or reach us directly by email or phone. We will respond as soon as possible.
        </p>
        <div className="contact-grid">
          <form className="contact-form" onSubmit={submitForm}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <textarea
              placeholder="Your Message"
              rows={6}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
            <PrimaryButton type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </PrimaryButton>
            {status === 'sent' ? <p className="contact-status">Thank you. Your message has been sent.</p> : null}
            {status === 'error' ? (
              <p className="contact-status contact-status-error">
                We could not send that message. Please email contactpillarsofhope@gmail.com.
              </p>
            ) : null}
          </form>
          <div className="info-card contact-details">
            <h3>Contact Information</h3>
            <ul className="contact-people">
              {people.map((person) => (
                <li key={person.tel} className="contact-person">
                  <span className="contact-person-icon" aria-hidden="true">
                    <IoPersonOutline />
                  </span>
                  <div>
                    <span className="contact-role">{person.role}</span>
                    <strong className="contact-name">{person.name}</strong>
                    <a className="contact-phone" href={`tel:${person.tel}`}>
                      <IoCallOutline aria-hidden="true" />
                      {person.phone}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <div className="contact-meta">
              <div className="contact-meta-row">
                <IoMailOutline aria-hidden="true" />
                <div>
                  <span className="contact-meta-label">Email</span>
                  <a className="contact-meta-value" href="mailto:contactpillarsofhope@gmail.com">
                    contactpillarsofhope@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-meta-row">
                <IoLocationOutline aria-hidden="true" />
                <div>
                  <span className="contact-meta-label">Head Office</span>
                  <span className="contact-meta-value">Blantyre, Kameza</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-maps">
          {offices.map((office) => {
            const query = encodeURIComponent(office.query);

            return (
              <article key={office.label} className="contact-map">
                <h3>{office.label}</h3>
                <p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {office.place}
                  </a>
                </p>
                <iframe
                  title={`Map of ${office.label}, ${office.place}`}
                  src={office.map}
                  loading="lazy"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
