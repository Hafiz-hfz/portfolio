import React from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects.js';

function ProjectThumbnail({ slug }) {
  if (slug === 'vigil') {
    return (
      <div className="proj-thumb" aria-hidden="true">
        <div className="ui-bars">
          <div className="ui-bar">
            <div style={{ width: '80%', backgroundColor: 'var(--accent)' }} />
          </div>
          <div className="ui-bar">
            <div style={{ width: '45%', backgroundColor: 'var(--amber)' }} />
          </div>
        </div>
        <div className="ui-row full" />
        <div className="ui-row mid" />
        <div className="ui-row short" />
      </div>
    );
  }

  if (slug === 'yalau-fleet') {
    return (
      <div className="proj-thumb" aria-hidden="true">
        <div className="ui-bars">
          <div className="ui-bar">
            <div style={{ width: '82%', backgroundColor: 'var(--accent)' }} />
          </div>
          <div className="ui-bar">
            <div style={{ width: '54%', backgroundColor: 'var(--accent)' }} />
          </div>
          <div className="ui-bar">
            <div style={{ width: '23%', backgroundColor: 'var(--amber)' }} />
          </div>
        </div>
        <div className="ui-row full" />
        <div className="ui-row mid" />
        <div className="ui-row short" />
      </div>
    );
  }

  return (
    <div className="proj-thumb" aria-hidden="true">
      <div className="ui-placeholder">
        <span>Interface</span>
      </div>
    </div>
  );
}

function ArchiveThumbnail({ slug }) {
  if (slug === 'e-benin-market') {
    return (
      <div className="archive-thumb" aria-hidden="true">
        <div className="grid4">
          <i />
          <i className="highlight" />
          <i />
          <i />
          <i className="highlight" />
          <i />
          <i />
          <i />
        </div>
        <div className="ui-row mid" />
        <div className="ui-row short" />
      </div>
    );
  }

  if (slug === 'webpourartisan') {
    return (
      <div className="archive-thumb" aria-hidden="true">
        <div className="serp-box">
          <div className="serp-item">
            <span className="serp-rank">1. votre-artisan.fr</span>
            <div className="ui-row full" />
            <div className="ui-row mid" />
          </div>
          <div className="serp-item">
            <span className="serp-rank">2. concurrent.fr</span>
            <div className="ui-row short" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="archive-thumb" aria-hidden="true">
      <div className="ui-placeholder">
        <span>Reconstitution</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const mainProjects = projectsData.filter((project) => project.categorie === 'principal');
  const archiveProjects = projectsData.filter((project) => project.categorie === 'archive');

  return (
    <section id="projets">
      <div className="wrap">
        <div className="projects-header">
          <h2>Projets</h2>
        </div>

        {/* Projets principaux */}
        <div className="projects-list">
          {mainProjects.map((project, index) => {
            const isFirst = index === 0;
            const isWip =
              project.statut &&
              (project.statut.toLowerCase().includes('terrain') ||
                project.statut.toLowerCase().includes('cours'));

            return (
              <Link
                key={project.slug}
                to={`/projets/${project.slug}`}
                className={`proj-card ${isFirst ? 'first' : ''}`}
                aria-label={`Voir l'étude de cas du projet ${project.titre}`}
              >
                <ProjectThumbnail slug={project.slug} />
                <div className="proj-body">
                  <h3 className="proj-title">
                    {project.titre}
                    {project.statut && (
                      <span className={`tag ${isWip ? 'wip' : ''}`}>
                        {project.statut}
                      </span>
                    )}
                  </h3>
                  <p className="proj-phrase">{project.phrase}</p>
                  <div className="proj-stack">
                    <strong>Stack :</strong> {project.stack}
                  </div>
                  <span className="proj-link" aria-hidden="true">
                    Voir l'étude de cas →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bloc Archives */}
        <div className="archives-container">
          <div className="archives-header">
            <h3>Archives</h3>
            <p className="archives-lead">Projets qui ne sont plus en ligne.</p>
          </div>

          <div className="archives-grid">
            {archiveProjects.map((project) => (
              <article key={project.slug} className="archive-card">
                <ArchiveThumbnail slug={project.slug} />
                <div className="archive-body">
                  <div className="archive-head">
                    <h4 className="archive-title">
                      {project.titre}{' '}
                      {project.periode && (
                        <span className="archive-period">({project.periode})</span>
                      )}
                    </h4>
                    <div className="archive-badges">
                      <span className="tag offline">Hors ligne</span>
                      <span className="tag reconstitution">Reconstitution</span>
                    </div>
                  </div>

                  <p className="archive-phrase">{project.phrase}</p>

                  <div className="archive-meta">
                    <strong>Résultat :</strong> {project.resultat}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
