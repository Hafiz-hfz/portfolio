import React, { useState, useEffect, useRef } from 'react';
import { contactData } from '../data/contact.js';

export default function Contact() {
  const [copyMessage, setCopyMessage] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showAnnouncement = (message) => {
    setCopyMessage('');
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    // Réinitialiser brièvement pour garantir une nouvelle annonce aria-live en cas de clics répétés
    requestAnimationFrame(() => {
      setCopyMessage(message);
    });
    timerRef.current = setTimeout(() => {
      setCopyMessage('');
    }, 4000);
  };

  const handleCopyEmail = async () => {
    const { email, copiedAnnouncement, copyErrorAnnouncement } = contactData;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        showAnnouncement(copiedAnnouncement);
        return;
      }
    } catch {
      // Repli vers la méthode classique ci-dessous
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(textarea);
      showAnnouncement(succeeded ? copiedAnnouncement : copyErrorAnnouncement);
    } catch {
      showAnnouncement(copyErrorAnnouncement);
    }
  };

  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact">
          <div className="contact-info">
            <h2>{contactData.title}</h2>
            <p>{contactData.description}</p>
          </div>

          <div className="contact-actions">
            <div className="btns">
              <a
                className="btn main"
                href={`mailto:${contactData.email}`}
              >
                {contactData.emailButtonLabel}
              </a>

              <button
                type="button"
                className="btn alt"
                onClick={handleCopyEmail}
              >
                {contactData.copyButtonLabel}
              </button>

              {contactData.externalLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  className="btn alt"
                >
                  {item.label}
                </a>
              ))}

              {contactData.placeholders.map((item) => (
                <a
                  key={item.id}
                  role="link"
                  aria-disabled="true"
                  className="btn alt is-disabled"
                  title={`${item.label} — ${item.status}`}
                >
                  {item.label}{' '}
                  <span className="placeholder-tag">{item.status}</span>
                </a>
              ))}
            </div>

            <p
              className="contact-feedback"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {copyMessage}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
