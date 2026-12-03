// Données de la Section 1 (Hero & Header)
export const profileData = {
  name: "Hafiz",
  title: "Développeur web full-stack, spécialisé React",
  status: "À la recherche d'un stage en développement front-end React ou full-stack",
  phrase: "Je conçois des applications web qui servent un vrai métier : outils de gestion, e-commerce et pages pensées pour être trouvées sur Google.",
  
  navigation: [
    { label: "À propos", href: "/#apropos", isSecondary: true },
    { label: "Compétences", href: "/#competences", isSecondary: true },
    { label: "Projets", href: "/#projets", isSecondary: false },
    { label: "Contact", href: "/#contact", isSecondary: false },
  ],

  buttons: {
    primary: {
      label: "Voir mes projets",
      href: "/#projets",
    },
    secondary: {
      label: "Me contacter",
      href: "/#contact",
    },
  },

  tree: {
    ariaLabel: "Arborescence de composants React du portfolio",
    lines: [
      { i: 1, indent: 0, tag: "Portfolio", isClosing: false },
      { i: 2, indent: 1, tag: "Hero", isClosing: false, isSelfClosing: true, prop: "nom", val: '"Hafiz"' },
      { i: 3, indent: 1, tag: "Projets", isClosing: false },
      { i: 4, indent: 2, tag: "Vigil", isClosing: false, isSelfClosing: true, prop: "statut", val: '"en cours"' },
      { i: 5, indent: 2, tag: "YalauFleet", isClosing: false, isSelfClosing: true },
      { i: 6, indent: 2, tag: "Archives", isClosing: false, isSelfClosing: true },
      { i: 7, indent: 1, tag: "Projets", isClosing: true },
      { i: 8, indent: 1, tag: "Contact", isClosing: false, isSelfClosing: true },
      { i: 9, indent: 0, tag: "Portfolio", isClosing: true },
    ],
  },
};
