import React from 'react';
import { Link } from 'react-router-dom';
import { skillsData } from '../data/skills.js';

export default function Skills() {
  return (
    <section id="competences">
      <div className="wrap">
        <div style={{ marginBottom: '2.2rem' }}>
          <h2>Compétences</h2>
        </div>

        <div className="skills-grid">
          {skillsData.map((group) => (
            <article key={group.id} className="skill-card">
              <h3>{group.title}</h3>

              <ul className="chips" aria-label={`Compétences en ${group.title}`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`chip ${skill.highlighted ? 'highlighted' : ''}`}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>

              {group.usage && (
                <div className="skill-usage">
                  <span>{group.usage.label} </span>
                  {group.usage.items.map((item, index) => (
                    <React.Fragment key={index}>
                      {item.isLink ? (
                        <Link to={item.to}>{item.name}</Link>
                      ) : (
                        <span>
                          {item.name}
                          {item.badge && (
                            <span className="tag archive-tag">{item.badge}</span>
                          )}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
