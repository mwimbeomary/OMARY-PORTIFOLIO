import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-content">
        <p className="hero-greeting">Hello, I&apos;m</p>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">
            Contact Me
          </a>
          <a href="#experience" className="btn btn-outline">
            View Experience
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">PGM</span>
            <span className="stat-label">A-Level Combination</span>
          </div>
          <div className="stat">
            <span className="stat-value">B.Eng</span>
            <span className="stat-label">Mechanical Engineering</span>
          </div>
          <div className="stat">
            <span className="stat-value">AMO</span>
            <span className="stat-label">Aviation Maintenance</span>
          </div>
        </div>
      </div>
    </section>
  );
}
