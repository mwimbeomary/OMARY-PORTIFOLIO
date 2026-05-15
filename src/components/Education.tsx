import { education } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-intro">
          My academic journey from primary school through mechanical engineering.
        </p>
        <ol className="timeline">
          {education.map((item, index) => (
            <li key={item.school} className="timeline-item">
              <span className="timeline-marker">{index + 1}</span>
              <div className="timeline-content">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.school}</h3>
                <p className="timeline-level">{item.level}</p>
                {item.details && <p className="timeline-details">{item.details}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
