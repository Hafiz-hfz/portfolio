import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Gère le défilement et le focus accessible à chaque changement de route ou de hash.
 * - Si un hash est présent (ex: /#apropos), fait défiler jusqu'à la section et place le focus dessus.
 * - Si aucun hash n'est présent, remonte tout en haut (0, 0) et place le focus sur le titre h1.
 */
export default function ScrollToTopAndFocus() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const elementId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const targetElement = document.getElementById(elementId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
          targetElement.setAttribute('tabindex', '-1');
          targetElement.focus({ preventScroll: true });
        }
      }, 50);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
      const timer = setTimeout(() => {
        const h1 = document.querySelector('h1');
        if (h1) {
          h1.setAttribute('tabindex', '-1');
          h1.focus({ preventScroll: true });
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [pathname, hash]);

  return null;
}
