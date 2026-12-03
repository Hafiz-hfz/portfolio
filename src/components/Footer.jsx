import React from 'react';
import { contactData } from '../data/contact.js';

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <p>{contactData.footerText}</p>
    </footer>
  );
}
