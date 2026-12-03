import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { profileData } from '../data/profile.js';

export default function Header() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        setTheme(savedTheme);
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
      } else {
        setTheme('light');
      }
    } catch (e) {
      // Accès au localStorage restreint
    }
  }, []);

  const toggleTheme = () => {
    try {
      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark' ||
        (document.documentElement.getAttribute('data-theme') !== 'light' &&
          window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);

      const nextTheme = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      setTheme(nextTheme);
      localStorage.setItem('theme', nextTheme);
    } catch (e) {
      // Gestion d'erreur silencieuse si localStorage n'est pas disponible
    }
  };

  return (
    <header className="wrap top">
      <Link className="logo" to="/#top" aria-label={`Retour en haut de page - ${profileData.name}`}>
        {profileData.name}
      </Link>
      <nav aria-label="Navigation principale">
        {profileData.navigation.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={item.isSecondary ? 'nav-secondary' : ''}
          >
            {item.label}
          </Link>
        ))}
        <button
          className="theme-btn"
          type="button"
          onClick={toggleTheme}
          aria-label="Changer de thème clair ou sombre"
        >
          Thème
        </button>
      </nav>
    </header>
  );
}
