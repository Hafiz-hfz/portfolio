import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { timelineData } from '../data/timeline.js';

export default function Timeline() {
  const listRef = useRef(null);

  useEffect(() => {
    // Vérification de la préférence utilisateur pour la réduction des mouvements
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const listElement = listRef.current;
    if (!listElement) return;

    const items = listElement.querySelectorAll('.timeline-item');
    if (!items || items.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      return;
    }

    // Activer le mode animé uniquement lorsque les animations sont supportées et autorisées
    listElement.classList.add('timeline-animated');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="parcours">
      <div className="wrap">
        <div style={{ marginBottom: '2.2rem' }}>
          <h2>Parcours</h2>
        </div>

        <ol
          ref={listRef}
          className="timeline-list"
          aria-label="Chronologie du parcours"
        >
          {timelineData.map((item) => (
            <li
              key={item.id}
              className={`timeline-item ${item.isCurrent ? 'current' : ''}`}
            >
              <time className="timeline-time">{item.date}</time>
              <b className="timeline-title">
                {item.link ? (
                  <Link
                    to={item.link}
                    className="timeline-link"
                    aria-label={`Voir le détail du projet ${item.title}`}
                  >
                    {item.title}
                    <span className="timeline-arrow" aria-hidden="true"> →</span>
                  </Link>
                ) : (
                  item.title
                )}
              </b>
              <span className="timeline-desc">{item.description}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
