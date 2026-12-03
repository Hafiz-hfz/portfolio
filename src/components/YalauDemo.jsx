import React, { useState } from 'react';

const VEHICULES = [
  { nom: 'Camion 1', niveau: 82, litrage: '246 L / 300 L', alerte: false },
  { nom: 'Camion 2', niveau: 54, litrage: '162 L / 300 L', alerte: false },
  { nom: 'Camion 3', niveau: 23, litrage: '69 L / 300 L', alerte: true },
  { nom: 'Camion 4', niveau: 91, litrage: '273 L / 300 L', alerte: false },
];

const LIVRAISONS_INITIALES = [
  { id: 'L-101', trajet: 'Cotonou → Porto-Novo', vehicule: 'Camion 1', statut: 'en cours' },
  { id: 'L-102', trajet: 'Cotonou → Ouidah', vehicule: 'Camion 2', statut: 'livrée' },
  { id: 'L-103', trajet: 'Cotonou → Parakou', vehicule: 'Camion 3', statut: 'en retard' },
  { id: 'L-104', trajet: 'Cotonou → Abomey-Calavi', vehicule: 'Camion 4', statut: 'livrée' },
  { id: 'L-105', trajet: 'Cotonou → Allada', vehicule: 'Camion 1', statut: 'en cours' },
  { id: 'L-106', trajet: 'Cotonou → Bohicon', vehicule: 'Camion 2', statut: 'en retard' },
];

const CHAUFFEURS = [
  { identifiant: 'Chauffeur A', vehicule: 'Camion 1', statut: 'En mission' },
  { identifiant: 'Chauffeur B', vehicule: 'Camion 2', statut: 'Disponible' },
  { identifiant: 'Chauffeur C', vehicule: 'Camion 3', statut: 'En mission' },
  { identifiant: 'Chauffeur D', vehicule: 'Camion 4', statut: 'En pause' },
];

export default function YalauDemo() {
  const [filterStatut, setFilterStatut] = useState('tous');
  const [resetMessage, setResetMessage] = useState('');

  const livraisonsFiltrees =
    filterStatut === 'tous'
      ? LIVRAISONS_INITIALES
      : LIVRAISONS_INITIALES.filter((l) => l.statut === filterStatut);

  const handleReset = () => {
    setFilterStatut('tous');
    setResetMessage('Simulation réinitialisée à son état initial.');
    setTimeout(() => {
      setResetMessage('');
    }, 4000);
  };

  return (
    <div className="demo-box" role="region" aria-label="Reconstitution d'interface YALAU Fleet">
      <div className="demo-header">
        <div className="demo-header-top">
          <span className="demo-pill">Reconstitution · données fictives</span>
          <button
            type="button"
            className="btn-reset"
            onClick={handleReset}
            aria-label="Réinitialiser la simulation à son état d'origine"
          >
            Réinitialiser la simulation
          </button>
        </div>
        <div aria-live="polite" className="sr-only">
          {resetMessage}
        </div>
        <p className="demo-intro">
          Reconstitution interactive des trois modules métiers : contrôle du carburant, suivi des livraisons et statut des chauffeurs.
        </p>
      </div>

      {/* Module 1 : Jauges de niveau de carburant */}
      <section className="yalau-module" aria-labelledby="module-fuel">
        <h4 id="module-fuel">1. Contrôle du carburant par véhicule</h4>
        <div className="fuel-grid">
          {VEHICULES.map((v) => (
            <div key={v.nom} className="fuel-card">
              <div className="fuel-card-head">
                <span className="fuel-name">{v.nom}</span>
                <span className={`fuel-pct ${v.alerte ? 'fuel-alert' : ''}`}>
                  {v.niveau}%
                </span>
              </div>
              <div className="fuel-track" role="progressbar" aria-valuenow={v.niveau} aria-valuemin="0" aria-valuemax="100" aria-label={`Niveau de carburant pour ${v.nom}`}>
                <div
                  className={`fuel-fill ${v.alerte ? 'fuel-alert-fill' : ''}`}
                  style={{ width: `${v.niveau}%` }}
                />
              </div>
              <span className="fuel-liters">{v.litrage}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Module 2 : Suivi des livraisons et filtre interactif */}
      <section className="yalau-module" aria-labelledby="module-deliveries">
        <div className="module-header-row">
          <h4 id="module-deliveries">2. Suivi des livraisons</h4>
          {/* Filtre interactif par statut */}
          <div className="delivery-filters" role="group" aria-label="Filtrer les livraisons par statut">
            <button
              type="button"
              className={`filter-btn ${filterStatut === 'tous' ? 'active' : ''}`}
              onClick={() => setFilterStatut('tous')}
            >
              Toutes ({LIVRAISONS_INITIALES.length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filterStatut === 'en cours' ? 'active' : ''}`}
              onClick={() => setFilterStatut('en cours')}
            >
              En cours (2)
            </button>
            <button
              type="button"
              className={`filter-btn ${filterStatut === 'livrée' ? 'active' : ''}`}
              onClick={() => setFilterStatut('livrée')}
            >
              Livrée (2)
            </button>
            <button
              type="button"
              className={`filter-btn ${filterStatut === 'en retard' ? 'active' : ''}`}
              onClick={() => setFilterStatut('en retard')}
            >
              En retard (2)
            </button>
          </div>
        </div>

        <div className="deliveries-list" role="list">
          {livraisonsFiltrees.map((l) => {
            let badgeClass = 'status-active';
            if (l.statut === 'livrée') badgeClass = 'status-delivered';
            if (l.statut === 'en retard') badgeClass = 'status-late';

            return (
              <div key={l.id} className="delivery-row" role="listitem">
                <span className="delivery-id">{l.id}</span>
                <span className="delivery-route">{l.trajet}</span>
                <span className="delivery-truck">{l.vehicule}</span>
                <span className={`delivery-badge ${badgeClass}`}>{l.statut}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Module 3 : Suivi des chauffeurs (aucun avatar, aucune photo) */}
      <section className="yalau-module" aria-labelledby="module-drivers">
        <h4 id="module-drivers">3. Suivi des chauffeurs</h4>
        <div className="drivers-grid">
          {CHAUFFEURS.map((c) => (
            <div key={c.identifiant} className="driver-card">
              <span className="driver-id">{c.identifiant}</span>
              <span className="driver-truck">{c.vehicule}</span>
              <span className="driver-status">{c.statut}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
