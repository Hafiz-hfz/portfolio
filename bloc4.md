Validé pour la section 2. Ne mets en place aucun changement visuel sur le
Hero ni sur À propos.

SECTION 3A : PROJETS (structure + Vigil)

1. Routage (React Router)
- Route / : page d'accueil (Hero, À propos, Projets…).
- Route /projets/:slug : page détail d'un projet.
- Les liens du menu doivent fonctionner depuis toutes les pages : sur une
  page détail, « À propos » mène à /#apropos, etc. Au changement de page,
  remonter en haut, et gérer le focus pour les lecteurs d'écran.
- Page 404 simple.

2. Données : src/data/projects.js
Structure : slug, titre, phrase, statut (texte du badge), période, stack,
problème, solution, rôle, fonctionnalités, résultat, liens, catégorie
(« principal » ou « archive »). Tout champ inconnu = [À COMPLÉTER].
Ne remplis que Vigil pour l'instant. Les autres projets viendront au prompt
suivant : mets-les en place comme entrées minimales (titre + statut) sans
contenu inventé.

3. Section Projets sur l'accueil (id="projets"), src/sections/Projects.jsx
Titre « Projets ». Cartes en liste verticale, le premier projet plus large.
Carte : aperçu d'interface (composant React/CSS), titre, une phrase, badge de
statut, stack, lien « Voir l'étude de cas ». Toute la carte est cliquable
et accessible au clavier. Pas de zoom ni de survol animé.

4. PROJET VIGIL (badge « MVP en test sur le terrain »)
- Phrase : « Outil qui aide les dirigeants d'entreprise à mieux contrôler et
  suivre les dépenses. »
- Fonctionnalités : enregistrer chaque dépense ; voir le solde global de tous
  les comptes ; voir quel secteur dépense le plus.
- Statut : MVP terminé, en phase terrain.
- Stack, résultat, liens : [À COMPLÉTER].
- Captures : public/screens/vigil-*.png. Si aucune n'existe, affiche des
  emplacements vides marqués [CAPTURE À AJOUTER]. Chaque capture a un
  texte alternatif descriptif, des dimensions explicites (pas de saut de
  mise en page) et un chargement différé.
- Démo interactive (données FICTIVES, signalées « données fictives ») :
  une petite saisie de dépense et un graphique de répartition par secteur,
  en React, sans bibliothèque de graphiques lourde (SVG ou CSS).

5. Page détail
Retour à la liste, titre, badge, puis : problème, solution, mon rôle, stack,
fonctionnalités, captures, démo, résultat, liens, puis « Projet suivant ».

Règles : rien d'inventé, aucun chiffre, aucune image d'humain. À la fin :
fichiers créés ou modifiés, [À COMPLÉTER], npm run build, et une amélioration
de designer. Puis attends ma validation.