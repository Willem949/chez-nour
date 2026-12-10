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

  // Numéros réservés à la fiction par l'Arcep : ils ne sonnent chez personne.
  telephone: "01 99 00 92 70",
  mobileSms: "06 39 98 92 70",          // reçoit les demandes ; "" = pas de SMS
  email: "reservation@chez-nour.example", // reçoit les demandes ; "" = pas d'e-mail

  adresse: {
    rue: "Rue Saint-Denis",
    codePostal: "92700",
    ville: "Colombes",
  },

  // Laisser "" pour que le lien soit créé à partir de l'adresse,
  // ou coller le lien « Partager » de la fiche Google Maps du restaurant.
  lienGoogleMaps: "",

  acces: [
    "Gare de Colombes (Transilien J) à quelques minutes à pied",
    "En plein centre-ville, dans la rue commerçante",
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
  carte: [
    {
      titre: "Entrées",
      plats: [
        { nom: "Houmous de la maison", prix: 7, vegetarien: true,
          description: "Pois chiches, tahini, citron, huile d’olive et pain chaud" },
        { nom: "Caviar d’aubergine fumée", prix: 7.5, vegetarien: true,
          description: "Aubergine grillée à la flamme, ail doux, grenade" },
        { nom: "Salade méchouia", prix: 7.5, vegetarien: true,
          description: "Poivrons et tomates grillés, œuf dur, olives noires" },
        { nom: "Brick à l’œuf et au thon", prix: 8,
          description: "Feuille croustillante, câpres, persil, quartier de citron" },
        { nom: "Feuilles de vigne farcies", prix: 8, vegetarien: true,
          description: "Riz, menthe et pignons, yaourt au concombre" },
      ],
    },
    {
      titre: "Plats",
      plats: [
        { nom: "Couscous à la souris d’agneau", prix: 22.5,
          description: "Agneau confit quatre heures, légumes du marché, pois chiches" },
        { nom: "Couscous aux sept légumes", prix: 16, vegetarien: true,
          description: "Semoule roulée à la main, bouillon au ras-el-hanout" },
        { nom: "Tajine de poulet au citron confit", prix: 18.5,
          description: "Poulet fermier, olives vertes, oignons fondants" },
        { nom: "Dorade royale grillée", prix: 21,
          description: "Entière, sauce chermoula, pommes de terre au four" },
        { nom: "Keftas de bœuf au cumin", prix: 17,
          description: "Grillées à la braise, riz aux vermicelles, sauce tahini" },
        { nom: "Moussaka d’Athènes", prix: 16.5,
          description: "Aubergines, bœuf mijoté, béchamel gratinée, salade verte" },
      ],
    },
    {
      titre: "Desserts",
      plats: [
        { nom: "Baklavas à la pistache", prix: 6.5,
          description: "Trois pièces, miel de fleurs et beurre clarifié" },
        { nom: "Salade d’oranges à la cannelle", prix: 5.5,
          description: "Fleur d’oranger, amandes effilées, menthe fraîche" },
        { nom: "Mouhalabieh", prix: 6,
          description: "Crème de lait à la rose, éclats de pistache" },
        { nom: "Gâteau à l’huile d’olive", prix: 6.5,
          description: "Citron de Menton, crème fraîche" },
      ],
    },
    {
      titre: "Boissons",
      plats: [
        { nom: "Thé à la menthe", prix: 3.5, description: "Servi à la théière, pignons de pin" },
        { nom: "Citronnade maison", prix: 4.5, description: "Citron pressé, menthe, fleur d’oranger" },
        { nom: "Jus de grenade", prix: 5.5, description: "Pressé à la commande, 25 cl" },
        { nom: "Café turc", prix: 2.8, description: "À la cardamome" },
        { nom: "Eau minérale", prix: 4, description: "Plate ou gazeuse, 75 cl" },
      ],
    },
  ],

  notesCarte: [
    "Prix nets en euros, service compris.",
    "Viandes d’origine française.",
    "La liste des allergènes est disponible sur demande.",
  ],


  // -------------------------------------------------------------- Galerie ---
  // Pour mettre une vraie photo : la déposer dans images/galerie/ puis changer
  // le nom du fichier ici (ex. "couscous.jpg"). Idéal : 1200 × 900 px, < 200 Ko.
  // « alt » décrit l'image aux personnes aveugles et à Google.
  // La première image est affichée en grand. Prévoir 6 images.
  galerie: [
    { fichier: "couscous.svg",  legende: "Le couscous à l’agneau",  alt: "Assiette de couscous garnie d’agneau, de carottes, de courgettes et de pois chiches" },
    { fichier: "the-menthe.svg", legende: "Le thé à la menthe",     alt: "Trois verres de thé à la menthe sur un plateau en laiton" },
    { fichier: "dorade.svg",    legende: "La dorade grillée",       alt: "Dorade entière grillée, servie avec des rondelles de citron" },
    { fichier: "mezze.svg",     legende: "Houmous, olives et pain", alt: "Table de mezzés avec houmous, bol d’olives et pain rond" },
    { fichier: "oranges.svg",   legende: "Les oranges à la cannelle", alt: "Rondelles d’oranges à la cannelle dans une assiette bleue" },
    { fichier: "baklava.svg",   legende: "Les baklavas",            alt: "Baklavas à la pistache disposés en rosace" },
  ],
};
