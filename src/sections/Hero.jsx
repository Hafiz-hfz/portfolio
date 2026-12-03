import React from 'react';
import { profileData } from '../data/profile.js';
import ComponentTree from '../components/ComponentTree.jsx';

export default function Hero() {
  const { name, title, status, phrase, buttons } = profileData;

  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>{name}</h1>
          <p className="hero-role">{title}</p>
          <p className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {status}
          </p>
          <p className="hero-description">{phrase}</p>
          <div className="btns">
            <a className="btn main" href={buttons.primary.href}>
              {buttons.primary.label}
            </a>
            <a className="btn alt" href={buttons.secondary.href}>
              {buttons.secondary.label}
            </a>
          </div>
        </div>
        <div>
          <ComponentTree />
        </div>
      </div>
    </section>
  );
}
