import { experience } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-intro">
          Teaching, volunteering, and engineering field placements across Tanzania.
        </p>
        <div className="experience-grid">
          {experience.map((item) => (
            <article key={`${item.organization}-${item.period}`} className="experience-card">
              <span className="experience-period">{item.period}</span>
              <h3>{item.title}</h3>
              <p className="experience-org">{item.organization}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
