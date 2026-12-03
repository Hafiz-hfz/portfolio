SECTION 1 : HERO

Référence visuelle : portfolio-hafiz.html (à la racine). Brief : bloc1.md.
Ne touche à rien d'autre que ce qui est demandé ici.

A. Fondations de style (à créer)
- src/styles/tokens.css : variables CSS du brief maître (palette claire et
  sombre, échelle typographique, espacements, rayons). Le thème sombre
  s'applique avec prefers-color-scheme ET avec l'attribut data-theme
  sur <html> (le choix manuel prime).
- src/styles/global.css : reset léger, typographie de base, focus visible,
  prefers-reduced-motion.
- Polices Bricolage Grotesque, Source Sans 3 et JetBrains Mono chargées
  depuis Google Fonts dans index.html, avec des polices de secours.

B. Contenu (seulement ces faits)
- Nom : « Hafiz » en très grand.
- Titre : « Développeur web full-stack, spécialisé React ».
- Ligne de statut : « À la recherche d'un stage en développement front-end
  React ou full-stack ».
- Phrase : « Je conçois des applications web qui servent un vrai métier :
  outils de gestion, e-commerce et pages pensées pour être trouvées
  sur Google. »
- Boutons : « Voir mes projets » (principal), « Me contacter » (secondaire).
- Navigation : À propos, Compétences, Projets, Contact.
- Tout le texte dans src/data/profile.js, pas dans le JSX.

C. Composants
- Header : logo « Hafiz », navigation, bouton de thème clair/sombre
  (choix mémorisé dans localStorage, avec try/catch).
- Hero : texte à gauche, arborescence à droite (une colonne sur mobile).
- ComponentTree : arborescence de composants React qui s'écrit ligne par
  ligne au chargement (le seul moment animé de la page). Elle liste :
  Portfolio > Hero, Projets (Vigil, YalauFleet, Archives), Contact.
  Désactivée avec prefers-reduced-motion. role="img" avec aria-label.

D. Règles
- Aucun texte, chiffre ou style hors brief. Ce qui manque : [À COMPLÉTER].
- Aucune image ni illustration d'humain ou d'être vivant.
- Responsive mobile d'abord, navigation clavier, contrastes AA.

À la fin : liste les fichiers créés, le contenu des [À COMPLÉTER], la
commande pour lancer le site, et une amélioration que tu ferais en tant
que designer. Puis attends ma validation.