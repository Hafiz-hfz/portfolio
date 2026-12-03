// Données de la Section 4 (Compétences)
export const skillsData = [
  {
    id: "frontend",
    title: "Front-end",
    skills: [
      { name: "React.js", highlighted: true },
      { name: "JavaScript ES6+", highlighted: false },
      { name: "HTML5", highlighted: false },
      { name: "CSS3", highlighted: false },
    ],
    usage: {
      label: "Utilisé dans :",
      items: [
        {
          name: "Vigil",
          to: "/projets/vigil",
          isLink: true,
          badge: null,
        },
      ],
    },
  },
  {
    id: "backend-data",
    title: "Back-end et données",
    skills: [
      { name: "Python", highlighted: false },
      { name: "SQL", highlighted: false },
      { name: "API REST", highlighted: false },
    ],
    usage: null, // Aucune ligne "Utilisé dans"
  },
  {
    id: "tools-visibility",
    title: "Outils et visibilité",
    skills: [
      { name: "Git", highlighted: false },
      { name: "SEO", highlighted: false },
    ],
    usage: {
      label: "Utilisé dans :",
      items: [
        {
          name: "E-Benin Market et Webpourartisan",
          to: null,
          isLink: false,
          badge: "archive",
        },
      ],
    },
  },
];
