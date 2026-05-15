import { about } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-intro about-text">{about}</p>
        <div className="about-highlights">
          <article className="highlight-card">
            <span className="highlight-icon" aria-hidden="true">✈</span>
            <h3>Aviation Passion</h3>
            <p>
              Field experience at Precision Air AMO, deepening my knowledge in aircraft
              maintenance and approved maintenance organization standards.
            </p>
          </article>
          <article className="highlight-card">
            <span className="highlight-icon" aria-hidden="true">📚</span>
            <h3>Teaching Excellence</h3>
            <p>
              Strong educator in Physics, Geography, and Mathematics — founded Makoka
              Education Center and volunteered at multiple schools.
            </p>
          </article>
          <article className="highlight-card">
            <span className="highlight-icon" aria-hidden="true">⚙</span>
            <h3>Engineering</h3>
            <p>
              Bachelor of Mechanical Engineering with hands-on placements at TAZARA and
              Precision Air.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
