import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projects.js';
import VigilDemo from '../components/VigilDemo.jsx';
import YalauDemo from '../components/YalauDemo.jsx';
import NotFound from './NotFound.jsx';

function ScreenItem({ capture }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="screen-placeholder" role="img" aria-label={capture.alt}>
        <span>[CAPTURE À AJOUTER]</span>
      </div>
    );
  }

  return (
    <figure className="screen-figure">
      <img
        src={capture.src}
        alt={capture.alt}
        width={capture.width || 1200}
        height={capture.height || 750}
        loading="lazy"
        onError={() => setHasError(true)}
      />
      {capture.caption && <figcaption>{capture.caption}</figcaption>}
    </figure>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    return <NotFound />;
  }

  const project = projectsData[currentIndex];

  // Pas de page détail pour les projets d'archive
  if (project.categorie === 'archive') {
    return <NotFound />;
  }

  const mainProjects = projectsData.filter((p) => p.categorie === 'principal');
  const currentMainIndex = mainProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    currentMainIndex !== -1
      ? mainProjects[(currentMainIndex + 1) % mainProjects.length]
      : mainProjects[0];

  const isWip =
    project.statut &&
    (project.statut.toLowerCase().includes('terrain') ||
      project.statut.toLowerCase().includes('cours'));

  return (
    <main className="wrap detail-page">
      {/* 1. Lien retour à la liste */}
      <nav aria-label="Fil d'Ariane">
        <Link to="/#projets" className="back-link">
          ← Retour aux projets
        </Link>
      </nav>

      {/* 2 & 3. Titre, badge et phrase */}
      <header className="detail-header">
        <div className="detail-title-row">
          <h1>{project.titre}</h1>
          {project.statut && (
            <span className={`tag ${isWip ? 'wip' : ''}`}>{project.statut}</span>
          )}
        </div>
        <p className="detail-lead">{project.phrase}</p>
      </header>

      {/* Contexte (si spécifié) */}
      {project.contexte && (
        <section className="detail-section">
          <h2>Contexte</h2>
          <p>{project.contexte}</p>
        </section>
      )}

      {/* 4. Problème */}
      <section className="detail-section">
        <h2>Problème</h2>
        <p>{project.probleme}</p>
      </section>

      {/* 5. Solution */}
      <section className="detail-section">
        <h2>Solution</h2>
        <p>{project.solution}</p>
      </section>

      {/* 6. Mon rôle */}
      <section className="detail-section">
        <h2>Mon rôle</h2>
        <p>{project.role}</p>
      </section>

      {/* 7. Stack */}
      <section className="detail-section">
        <h2>Stack</h2>
        <p>{project.stack}</p>
      </section>

      {/* 8. Fonctionnalités */}
      <section className="detail-section">
        <h2>Fonctionnalités</h2>
        {project.fonctionnalites && project.fonctionnalites.length > 0 ? (
          <ul>
            {project.fonctionnalites.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>[À COMPLÉTER]</p>
        )}
      </section>

      {/* 9. Captures */}
      <section className="detail-section">
        <h2>Captures d'écran</h2>
        {project.captures && project.captures.length > 0 ? (
          <div className="screens-grid">
            {project.captures.map((cap, index) => (
              <ScreenItem key={index} capture={cap} />
            ))}
          </div>
        ) : (
          <div className="screen-placeholder">
            <span>[CAPTURE À AJOUTER]</span>
          </div>
        )}
      </section>

      {/* 10. Démo interactive / Reconstitution */}
      {project.hasDemo && (
        <section className="detail-section">
          <h2>
            {project.slug === 'yalau-fleet'
              ? "Reconstitution d'interface"
              : 'Démo interactive'}
          </h2>
          {project.slug === 'vigil' && <VigilDemo />}
          {project.slug === 'yalau-fleet' && <YalauDemo />}
        </section>
      )}

      {/* 11. Résultat */}
      <section className="detail-section">
        <h2>Résultat</h2>
        <p>{project.resultat}</p>
      </section>

      {/* 12. Liens */}
      <section className="detail-section">
        <h2>Liens</h2>
        <p>{project.liens}</p>
      </section>

      {/* 13. Projet suivant */}
      <footer className="next-project">
        <Link to={`/projets/${nextProject.slug}`} className="btn alt">
          Projet suivant : {nextProject.titre} →
        </Link>
      </footer>
    </main>
  );
}
