Validé pour la section 3A. Ne modifie pas la page de Vigil, sauf le point 1.

1. Dans VigilDemo.jsx, ajoute un bouton discret « Réinitialiser la
   simulation » à côté de la pastille « données fictives ». Il remet la
   démo à son état initial. Accessible au clavier, annonce le résultat avec
   aria-live.

2. PAGE DÉTAIL YALAU FLEET (slug : yalau-fleet), même gabarit que Vigil.
   Remplis projects.js avec uniquement ces faits :
   - statut : « Validé et testé par l'entreprise » ; période : avril 2026
   - phrase : « Outil de gestion pour entreprise de logistique : contrôle
     du carburant, suivi des livraisons et suivi des chauffeurs. »
   - solution : contrôle du carburant ; suivi des livraisons ; suivi des
     chauffeurs.
   - contexte : l'entreprise a accepté le projet et l'a testé.
   NE PAS écrire que l'outil est utilisé en production ni qu'il a des
   utilisateurs.
   - problème, rôle, stack, résultat, liens : [À COMPLÉTER]

3. Reconstitution d'interface, composant src/components/YalauDemo.jsx
   (React + CSS, sans bibliothèque), étiqueté « Reconstitution · données
   fictives » :
   - jauges de niveau de carburant par véhicule (véhicules nommés
     « Camion 1 », « Camion 2 », etc.) ;
   - liste de livraisons avec statuts (en cours, livrée, en retard) ;
   - liste de chauffeurs identifiés par « Chauffeur A », « Chauffeur B »,
     sans avatar ni image de personne.
   Un filtre simple (par statut de livraison) pour la rendre interactive.
   Même bouton « Réinitialiser » que pour Vigil.

4. Lance npm run build. Réponds avec : fichiers modifiés, [À COMPLÉTER],
   une amélioration de designer. Puis attends ma validation.