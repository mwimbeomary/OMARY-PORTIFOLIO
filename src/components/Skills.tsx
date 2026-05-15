import { skills } from '../data/portfolio';

export function Skills() {
  const technical = skills.filter((s) => s.category === 'technical');
  const soft = skills.filter((s) => s.category === 'soft');

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-intro">
          Technical expertise from my studies and teaching, plus professional soft skills.
        </p>
        <div className="skills-grid">
          <div className="skills-group">
            <h3>Technical</h3>
            <ul className="skill-tags">
              {technical.map((skill) => (
                <li key={skill.name}>{skill.name}</li>
              ))}
            </ul>
          </div>
          <div className="skills-group">
            <h3>Professional</h3>
            <ul className="skill-tags">
              {soft.map((skill) => (
                <li key={skill.name}>{skill.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
