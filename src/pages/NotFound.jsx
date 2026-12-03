import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="wrap" style={{ padding: '5rem 0', textAlign: 'center' }}>
      <h1>404 – Page non trouvée</h1>
      <p style={{ color: 'var(--muted)', margin: '1rem 0 2rem' }}>
        La page demandée n'existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn main">
        Retour à l'accueil
      </Link>
    </main>
  );
}
