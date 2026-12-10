/* ==========================================================================
   CONTENU DU SITE : c'est ici que l'on modifie presque tout.

   - Coordonnées, horaires, carte, prix, galerie, réseaux sociaux.
   - La page, le formulaire et les données pour Google se mettent à jour seuls.

   Règles à respecter :
   - garder les guillemets "…" autour des textes et les virgules en fin de ligne ;
   - écrire les prix avec un POINT et sans le signe € :  7.5  s'affiche  7,50 €
   ========================================================================== */

const CONTENU = {

  // true  = site de démonstration : mention en pied de page, et Google ne
  //         l'affiche pas dans ses résultats (le restaurant n'existe pas).
  // false = vrai client. NE PAS OUBLIER de changer avant la mise en ligne !
  demonstration: true,


  // ---------------------------------------------------------- Coordonnées ---
  nom: "Chez Nour",

  telephone: "06 67 42 18 14",          // bouton « Appeler » et pied de page
  mobileSms: "06 67 42 18 14",          // reçoit les demandes ; "" = pas de SMS
  email: "willemkraiem@gmail.com",      // reçoit les demandes ; "" = pas d'e-mail

  adresse: {
    rue: "Rue Oberkampf",
    codePostal: "75011",
    ville: "Paris",
  },

  // Laisser "" pour que le lien soit créé à partir de l'adresse,
  // ou coller le lien « Partager » de la fiche Google Maps du restaurant.
  lienGoogleMaps: "",

  acces: [
    "Métro Parmentier (ligne 3) ou Oberkampf (lignes 5 et 9)",
    "À un quart d’heure à pied de la place de la République",
  ],

  // Supprimer une ligne pour retirer le réseau du pied de page.
  reseaux: [
    { nom: "Instagram", lien: "https://www.instagram.com/" },
    { nom: "Facebook",  lien: "https://www.facebook.com/" },
  ],


  // ------------------------------------------------------------- Horaires ---
  // Un service = ["ouverture", "fermeture"]. Jour de fermeture = [].
  // Les heures proposées dans le formulaire viennent de ce tableau.
  horaires: [
    { jour: "Lundi",    services: [] },
    { jour: "Mardi",    services: [["12:00", "14:30"], ["19:00", "22:30"]] },
    { jour: "Mercredi", services: [["12:00", "14:30"], ["19:00", "22:30"]] },
    { jour: "Jeudi",    services: [["12:00", "14:30"], ["19:00", "22:30"]] },
    { jour: "Vendredi", services: [["12:00", "14:30"], ["19:00", "23:00"]] },
    { jour: "Samedi",   services: [["12:00", "15:00"], ["19:00", "23:00"]] },
    { jour: "Dimanche", services: [["12:00", "15:30"]] },
  ],


  // --------------------------------------------------------- Réservations ---
  reservation: {
    intervalle: 30,          // une heure proposée toutes les 30 minutes
    derniereArrivee: 60,     // dernière table 60 minutes avant la fermeture
    personnesMax: 8,         // au-delà, le site invite à téléphoner
  },


  // ------------------------------------------------------------- La carte ---
  // Pour un plat végétarien, ajouter :  vegetarien: true
  // « arabe » et « photo » sont facultatifs.
  carte: [
    {
      titre: "Mezzés", arabe: "مازة",
      photo: { fichier: "carte-falafels.jpg", format: "paysage",
               alt: "Assiette de falafels dorés avec une salade de concombre et de tomate" },
      plats: [
        { nom: "Houmous", prix: 7, vegetarien: true,
          description: "Pois chiches entiers, tahini, citron, beaucoup d’huile d’olive" },
        { nom: "Moutabal", prix: 7.5, vegetarien: true,
          description: "Aubergine brûlée à la flamme, tahini, grenade" },
        { nom: "Taboulé", prix: 8, vegetarien: true,
          description: "Le vrai : du persil, encore du persil, un peu de boulgour" },
        { nom: "Fattouche", prix: 8.5, vegetarien: true,
          description: "Salade croquante, pain frit, sumac, mélasse de grenade" },
        { nom: "Labné au zaatar", prix: 6.5, vegetarien: true,
          description: "Yaourt égoutté une nuit, thym sauvage, sésame" },
        { nom: "Falafels", prix: 7.5, vegetarien: true,
          description: "Les six, frits à la commande, sauce tarator" },
        { nom: "Kebbés", prix: 8.5,
          description: "Les quatre, bœuf, boulgour et pignons" },
        { nom: "La table de mezzés", prix: 34,
          description: "Pour deux : huit petits plats et le pain qui va avec" },
      ],
    },
    {
      titre: "Sur la braise", arabe: "مشاوي",
      photo: { fichier: "carte-braise.jpg", format: "paysage",
               alt: "Longues brochettes de kafta qui fument au-dessus des braises" },
      plats: [
        { nom: "Kafta", prix: 17,
          description: "Bœuf et agneau hachés, persil, oignon, sept épices" },
        { nom: "Chich taouk", prix: 17.5,
          description: "Poulet mariné au citron et à l’ail, crème d’ail toum" },
        { nom: "Brochettes d’agneau", prix: 21,
          description: "Gigot, sumac, tomates et oignons grillés" },
        { nom: "Grillades mélangées", prix: 24,
          description: "Une de chaque, riz aux vermicelles" },
        { nom: "Chou-fleur entier", prix: 14, vegetarien: true,
          description: "Rôti, tahini, grenade, coriandre" },
      ],
    },
    {
      titre: "À la marmite", arabe: "طبخات",
      plats: [
        { nom: "Maqloubé", prix: 18,
          description: "Riz, aubergine et agneau, retournés dans l’assiette" },
        { nom: "Moussaka du Liban", prix: 14, vegetarien: true,
          description: "Aubergine, pois chiches et tomate, servie tiède" },
        { nom: "Daoud bacha", prix: 16.5,
          description: "Boulettes de bœuf, tomate, pignons, mélasse de grenade" },
      ],
    },
    {
      titre: "Desserts", arabe: "حلويات",
      photo: { fichier: "carte-knafe.jpg", format: "paysage",
               alt: "Part de knafé au fromage fondant, couverte de pistaches et de sirop" },
      plats: [
        { nom: "Knafé", prix: 7.5,
          description: "Servi chaud : fromage fondant, cheveux d’ange, pistache" },
        { nom: "Baklawas", prix: 6.5,
          description: "Quatre pièces, pistache et noix" },
        { nom: "Mouhalabieh", prix: 6,
          description: "Crème de lait à la fleur d’oranger" },
      ],
    },
    {
      titre: "À boire", arabe: "مشروبات",
      plats: [
        { nom: "Citronnade de Saïda", prix: 4.5, description: "Citron pressé, fleur d’oranger, menthe" },
        { nom: "Jallab", prix: 5, description: "Datte, raisin, eau de rose, pignons" },
        { nom: "Ayran", prix: 3.5, description: "Yaourt salé, bien frais" },
        { nom: "Café à la cardamome", prix: 2.8, description: "Bouilli trois fois, dans sa rakwé" },
        { nom: "Café blanc", prix: 3, description: "Sans café : eau chaude et fleur d’oranger" },
        { nom: "Eau minérale", prix: 4, description: "Plate ou gazeuse, 75 cl" },
      ],
    },
  ],

  notesCarte: [
    "(v) Plat végétarien.",
    "Prix nets, service compris.",
    "Viandes d’origine française.",
    "Allergènes : demandez-nous la liste.",
  ],


  // -------------------------------------------------------------- Photos ---
  // Pour changer une photo : la déposer dans images/galerie/ puis écrire son
  // nom ici. « format » : "paysage" ou "portrait". « alt » décrit l'image aux
  // personnes aveugles et à Google.
  galerie: [
    { fichier: "houmous.jpg",  format: "portrait", legende: "Le houmous, encore tiède", alt: "Assiette de houmous aux pois chiches et au persil, noyée d’huile d’olive" },
    { fichier: "kafta.jpg",    format: "paysage",  legende: "La kafta", alt: "Gros plan sur des brochettes de kafta grillées" },
    { fichier: "taboule.jpg",  format: "paysage",  legende: "Le taboulé, très vert", alt: "Grand bol de taboulé au persil et à la tomate" },
    { fichier: "poulet.jpg",   format: "portrait", legende: "Le poulet, avant le service", alt: "Rangée de brochettes de poulet mariné sur la grille" },
    { fichier: "agneau.jpg",   format: "paysage",  legende: "L’agneau et ses sauces", alt: "Brochettes d’agneau grillées avec houmous et yaourt au paprika" },
    { fichier: "baklawas.jpg", format: "paysage",  legende: "Les baklawas du samedi", alt: "Plateaux de baklawas à la pistache" },
  ],
};
