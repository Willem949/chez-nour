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
  // « photo » est facultatif : l'image s'affiche au-dessus du titre.
  carte: [
    {
      titre: "Entrées",
      plats: [
        { nom: "Houmous, pain chaud", prix: 7, vegetarien: true,
          description: "Pois chiches, tahini, citron, olives noires" },
        { nom: "Salade méchouia", prix: 7.5, vegetarien: true,
          description: "Poivrons et tomates grillés, œuf dur, huile d’olive" },
        { nom: "Caviar d’aubergine", prix: 7.5, vegetarien: true,
          description: "Aubergine brûlée à la flamme, ail, grenade" },
        { nom: "Brick à l’œuf", prix: 8,
          description: "Thon, câpres, persil, citron" },
        { nom: "Feuilles de vigne", prix: 8, vegetarien: true,
          description: "Riz, menthe, pignons, yaourt au concombre" },
      ],
    },
    {
      titre: "Plats",
      photo: { fichier: "carte-chakchouka.jpg", format: "portrait",
               alt: "Chakchouka dans sa poêle en fonte : tomates, poivrons et deux œufs" },
      plats: [
        { nom: "Couscous aux légumes", prix: 16, vegetarien: true,
          description: "Légumes du marché, pois chiches, oignons confits" },
        { nom: "Couscous à l’agneau", prix: 19.5,
          description: "Épaule mijotée, bouillon, harissa à part" },
        { nom: "Souris d’agneau confite", prix: 23,
          description: "Cinq heures au four, champignons, carottes, haricots verts" },
        { nom: "Tajine de poulet", prix: 18.5,
          description: "Citron confit, olives violettes, courgettes" },
        { nom: "Keftas à la poêle", prix: 17,
          description: "Bœuf, cumin et coriandre, poivrons, aubergines, tomates" },
        { nom: "Dorade grillée", prix: 21,
          description: "Entière, citron, pommes de terre et légumes" },
        { nom: "Chakchouka", prix: 14, vegetarien: true,
          description: "Tomates, poivrons, deux œufs, pain pour saucer" },
      ],
    },
    {
      titre: "Desserts",
      photo: { fichier: "carte-the.jpg", format: "paysage",
               alt: "Deux verres de thé à la menthe fraîche" },
      plats: [
        { nom: "Pâtisseries au miel", prix: 6.5,
          description: "Trois pièces, selon le jour" },
        { nom: "Oranges à la cannelle", prix: 5.5,
          description: "Fleur d’oranger, amandes grillées" },
        { nom: "Mouhalabieh", prix: 6,
          description: "Crème de lait à la rose, pistaches" },
        { nom: "Gâteau à l’huile d’olive", prix: 6.5,
          description: "Citron, crème épaisse" },
      ],
    },
    {
      titre: "Boissons",
      plats: [
        { nom: "Thé à la menthe", prix: 3.5, description: "Menthe fraîche, pignons" },
        { nom: "Citronnade", prix: 4.5, description: "Citrons pressés le matin" },
        { nom: "Jus de grenade", prix: 5.5, description: "25 cl, pressé à la commande" },
        { nom: "Café turc", prix: 2.8, description: "Avec ou sans cardamome" },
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


  // --------------------------------------------- Photos (bande à défiler) ---
  // Pour changer une photo : la déposer dans images/galerie/ puis écrire son
  // nom ici. Idéal : 1000 px de large environ et moins de 200 Ko.
  // format : "paysage" (3:2) ou "portrait" (4:5).
  // « alt » décrit la photo aux personnes aveugles et à Google.
  galerie: [
    { fichier: "keftas.jpg",      format: "paysage",  legende: "Keftas à la poêle",       alt: "Keftas grillées dans une grande poêle avec poivrons, tomates et aubergines" },
    { fichier: "houmous.jpg",     format: "portrait", legende: "Houmous, pois chiches et paprika", alt: "Assiette de houmous sur une table en bois, avec du pain" },
    { fichier: "agneau.jpg",      format: "paysage",  legende: "Souris d’agneau confite", alt: "Souris d’agneau confites, champignons, carottes et haricots verts" },
    { fichier: "tajine.jpg",      format: "paysage",  legende: "Tajine",                  alt: "Tajine aux courgettes, carottes et olives dans son plat en terre" },
    { fichier: "olives.jpg",      format: "portrait", legende: "Olives marinées",         alt: "Olives vertes et violettes marinées" },
    { fichier: "patisseries.jpg", format: "paysage",  legende: "Pâtisseries au miel",     alt: "Grand plateau de petites pâtisseries orientales" },
    { fichier: "dorade.jpg",      format: "paysage",  legende: "Dorade grillée",          alt: "Dorade grillée au citron, pommes de terre et légumes" },
    { fichier: "braise.jpg",      format: "paysage",  legende: "Au feu de bois",          alt: "Pièce de viande sur une grille, devant les braises" },
  ],
};
