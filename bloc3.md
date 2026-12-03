Validé pour la section 1. Deux choses, dans cet ordre.

A. Petit ajustement du Hero
Ajoute une pastille ronde ambre (var(--amber)), fixe, sans animation ni halo,
devant la ligne de statut « À la recherche d'un stage en développement
front-end React ou full-stack ». Elle est décorative (aria-hidden).
Ne modifie rien d'autre dans le Hero.

B. SECTION 2 : À PROPOS
Crée la section avec id="apropos" (pour que le lien du menu fonctionne),
dans src/sections/About.jsx. Contenu dans src/data/about.js. Réutilise les
tokens et les styles existants, sans en créer de nouveaux inutilement.

Texte (5 à 6 lignes maximum, ton direct, phrases courtes) à partir de ces
faits, et seulement ceux-là :
- Développeur web basé à Cotonou, au Bénin, spécialisé React.
- Licence en systèmes informatiques et logiciels, GASA Formation (2024).
- Formation en cours en IA, machine learning et data science, Bénin Excellence
  (2025–2026).
- A participé à un bootcamp sur la validation lean et le démarrage de startups :
  il part d'un besoin réel, valide vite, puis construit.
- Recherche un stage (front-end React ou full-stack), ouvert au présentiel à
  Cotonou, au remote et à l'international.

Mise en page :
- Desktop : texte à gauche, à droite 3 faits clés (lieu, licence, formation en
  cours), reliés par un trait vertical d'accent. Une colonne sur mobile.
- Titre « À propos » en Bricolage Grotesque, lignes de texte de 75
  caractères maximum.
- Pas de photo, aucune image d'humain, aucune barre de pourcentage, aucun
  superlatif creux (« passionné », « expert »).
- Aucune animation.

Règles : rien d'inventé, ce qui manque est en [À COMPLÉTER]. Ajoute la section
dans App.jsx après le Hero. À la fin : liste des fichiers créés ou modifiés,
les [À COMPLÉTER], et une amélioration de designer. Puis attends ma
validation.