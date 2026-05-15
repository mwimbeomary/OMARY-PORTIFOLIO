import { profile } from '../data/portfolio';

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-intro">
          Interested in collaboration, opportunities, or teaching? Reach out anytime.
        </p>
        <div className="contact-grid">
          <a href={`mailto:${profile.email}`} className="contact-card">
            <span className="contact-label">Email</span>
            <span className="contact-value">{profile.email}</span>
          </a>
          {profile.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="contact-card">
              <span className="contact-label">Phone</span>
              <span className="contact-value">{phone}</span>
            </a>
          ))}
          <div className="contact-card contact-card-static">
            <span className="contact-label">Location</span>
            <span className="contact-value">{profile.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
