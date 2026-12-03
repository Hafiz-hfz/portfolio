import React from 'react';
import { aboutData } from '../data/about.js';

export default function About() {
  const { title, paragraphs, facts } = aboutData;

  return (
    <section id="apropos">
      <div className="wrap about">
        <div className="about-content">
          <h2>{title}</h2>
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className="facts">
          {facts.map((fact, index) => (
            <div key={index} className="fact-item">
              <b>{fact.label}</b>
              <span>{fact.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
