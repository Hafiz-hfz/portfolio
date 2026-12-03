import React, { useState } from 'react';

const SECTEURS_DISPONIBLES = [
  'Opérations',
  'Transport',
  'Fournitures',
  'Marketing',
  'Restauration',
];

const INITIAL_EXPENSES = [
  { id: 1, secteur: 'Opérations', montant: 160000, motif: 'Maintenance serveurs' },
  { id: 2, secteur: 'Transport', montant: 110000, motif: 'Carburant livraison' },
  { id: 3, secteur: 'Fournitures', montant: 65000, motif: 'Papeterie et matériel' },
  { id: 4, secteur: 'Marketing', montant: 45000, motif: 'Campagne de visibilité' },
];

export default function VigilDemo() {
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [montantInput, setMontantInput] = useState('');
  const [secteurInput, setSecteurInput] = useState('Opérations');
  const [motifInput, setMotifInput] = useState('');
  const [formError, setFormError] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const SOLDE_INITIAL = 1500000;
  const totalDepenses = expenses.reduce((acc, curr) => acc + curr.montant, 0);
  const soldeRestant = SOLDE_INITIAL - totalDepenses;

  // Calcul de la répartition par secteur
  const sectorTotals = SECTEURS_DISPONIBLES.map((secteur) => {
    const total = expenses
      .filter((e) => e.secteur === secteur)
      .reduce((acc, curr) => acc + curr.montant, 0);
    const pourcentage = totalDepenses > 0 ? Math.round((total / totalDepenses) * 100) : 0;
    return { secteur, total, pourcentage };
  }).filter((item) => item.total > 0);

  // Identification du secteur le plus dépensier
  const topSector = sectorTotals.reduce(
    (max, item) => (item.total > (max ? max.total : 0) ? item : max),
    null
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const montant = parseInt(montantInput, 10);
    if (isNaN(montant) || montant <= 0) {
      setFormError('Veuillez saisir un montant valide supérieur à 0.');
      return;
    }

    const newExpense = {
      id: Date.now(),
      secteur: secteurInput,
      montant,
      motif: motifInput.trim() || 'Dépense enregistrée',
    };

    setExpenses([newExpense, ...expenses]);
    setMontantInput('');
    setMotifInput('');
    setFormError('');
  };

  const handleReset = () => {
    setExpenses(INITIAL_EXPENSES);
    setMontantInput('');
    setMotifInput('');
    setSecteurInput('Opérations');
    setFormError('');
    setResetMessage('Simulation réinitialisée à son état initial.');
    setTimeout(() => {
      setResetMessage('');
    }, 4000);
  };

  return (
    <div className="demo-box" role="region" aria-label="Démo interactive de gestion des dépenses Vigil">
      <div className="demo-header">
        <div className="demo-header-top">
          <span className="demo-pill">Démo interactive – Données fictives</span>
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
          Testez l'enregistrement d'une dépense et observez le calcul en direct du solde et de la répartition par secteur.
        </p>
      </div>

      <div className="demo-kpis">
        <div className="demo-kpi">
          <span className="kpi-label">Solde global des comptes</span>
          <span className="kpi-value">{soldeRestant.toLocaleString('fr-FR')} FCFA</span>
          <span className="kpi-hint">Base fictive : {SOLDE_INITIAL.toLocaleString('fr-FR')} FCFA</span>
        </div>
        <div className="demo-kpi">
          <span className="kpi-label">Total des dépenses</span>
          <span className="kpi-value">{totalDepenses.toLocaleString('fr-FR')} FCFA</span>
          <span className="kpi-hint">{expenses.length} dépenses enregistrées</span>
        </div>
        <div className="demo-kpi">
          <span className="kpi-label">Secteur le plus dépensier</span>
          <span className="kpi-value highlight">{topSector ? topSector.secteur : 'Aucun'}</span>
          <span className="kpi-hint">{topSector ? `${topSector.total.toLocaleString('fr-FR')} FCFA (${topSector.pourcentage}%)` : '-'}</span>
        </div>
      </div>

      <div className="demo-grid">
        {/* Formulaire de saisie */}
        <form className="demo-form" onSubmit={handleSubmit}>
          <h4>Enregistrer une dépense</h4>
          {formError && <p className="demo-error">{formError}</p>}
          <div className="form-field">
            <label htmlFor="montant">Montant (FCFA)</label>
            <input
              id="montant"
              type="number"
              min="100"
              step="100"
              placeholder="Ex : 25000"
              value={montantInput}
              onChange={(e) => setMontantInput(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="secteur">Secteur</label>
            <select
              id="secteur"
              value={secteurInput}
              onChange={(e) => setSecteurInput(e.target.value)}
            >
              {SECTEURS_DISPONIBLES.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="motif">Motif (optionnel)</label>
            <input
              id="motif"
              type="text"
              placeholder="Ex : Achat fournitures"
              value={motifInput}
              onChange={(e) => setMotifInput(e.target.value)}
            />
          </div>

          <button type="submit" className="btn main demo-submit">
            Enregistrer la dépense
          </button>
        </form>

        {/* Graphique de répartition par secteur (CSS / SVG accessible) */}
        <div className="demo-chart-container">
          <h4>Répartition par secteur</h4>
          <div className="sector-bars" role="list" aria-label="Répartition des dépenses par secteur">
            {sectorTotals.map((item) => {
              const isTop = topSector && topSector.secteur === item.secteur;
              return (
                <div key={item.secteur} className="sector-bar-row" role="listitem">
                  <div className="sector-bar-label">
                    <span>
                      {item.secteur}
                      {isTop && <span className="top-badge">Plus dépensier</span>}
                    </span>
                    <span className="sector-amount">
                      {item.total.toLocaleString('fr-FR')} FCFA ({item.pourcentage}%)
                    </span>
                  </div>
                  <div className="sector-bar-track">
                    <div
                      className={`sector-bar-fill ${isTop ? 'top-fill' : ''}`}
                      style={{ width: `${item.pourcentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
