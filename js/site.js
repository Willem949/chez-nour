/* ==========================================================================
   FONCTIONNEMENT DU SITE
   Lit js/contenu.js et remplit la page. En temps normal, rien à modifier ici.

   1. Petits outils           5. Horaires et « ouvert / fermé »
   2. Coordonnées             6. Formulaire de réservation
   3. La carte                7. Menu mobile et barre d'action
   4. Photos                  8. Données Schema.org pour Google
   ========================================================================== */
(() => {
  "use strict";

  const C = CONTENU;

  /* ------------------------------------------------------ 1. Petits outils */

  const $ = (selecteur) => document.querySelector(selecteur);
  const $$ = (selecteur) => [...document.querySelectorAll(selecteur)];

  /** Crée un élément HTML. Les textes sont insérés sans risque d'injection. */
  function creer(balise, attributs = {}, ...enfants) {
    const element = document.createElement(balise);
    for (const [cle, valeur] of Object.entries(attributs)) element.setAttribute(cle, valeur);
    element.append(...enfants.filter((enfant) => enfant !== null));
    return element;
  }

  /** 7.5 → « 7,50 € »   8 → « 8 € » */
  const formaterPrix = (prix) =>
    prix.toLocaleString("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
    });

  /** "01 23 45 67 89" → "+33123456789" */
  const numeroInternational = (numero) => numero.replace(/[^\d+]/g, "").replace(/^0/, "+33");

  /** "19:30" → 1170 (minutes depuis minuit) */
  const enMinutes = (heure) => {
    const [h, m] = heure.split(":").map(Number);
    return h * 60 + m;
  };

  /** 1170 → « 19 h 30 »   1140 → « 19 h » */
  const formaterHeure = (minutes) => {
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;
    return `${h} h${m ? ` ${String(m).padStart(2, "0")}` : ""}`;
  };

  /** Services d'un jour (0 = lundi), en minutes. Gère une fermeture après minuit. */
  const servicesDuJour = (indexJour) =>
    C.horaires[indexJour].services.map(([ouverture, fermeture]) => {
      const debut = enMinutes(ouverture);
      const fin = enMinutes(fermeture);
      return { debut, fin: fin <= debut ? fin + 1440 : fin };
    });

  /** Date et heure qu'il est au restaurant, où que se trouve le visiteur. */
  function maintenant() {
    const texte = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Paris" });
    const [date, heure] = texte.split(" "); // "2026-01-31", "19:30:00"
    return { date, minutes: enMinutes(heure), jour: indexDuJour(date) };
  }

  /** "2026-01-31" → objet Date local (sans décalage de fuseau horaire) */
  const lireDate = (date) => {
    const [a, m, j] = date.split("-").map(Number);
    return new Date(a, m - 1, j);
  };

  /** "2026-01-31" → 0 pour lundi … 6 pour dimanche */
  const indexDuJour = (date) => (lireDate(date).getDay() + 6) % 7;


  /* -------------------------------------------------------- 2. Coordonnées */

  const { rue, codePostal, ville } = C.adresse;
  const adresseComplete = `${rue}, ${codePostal} ${ville}`;

  const lienMaps =
    C.lienGoogleMaps ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      // En démonstration, le restaurant n'existe pas : on cherche la rue seule.
      C.demonstration ? adresseComplete : `${C.nom}, ${adresseComplete}`
    )}`;

  // <a data-lien="telephone"> reçoit la bonne adresse de lien…
  const liens = {
    telephone: `tel:${numeroInternational(C.telephone)}`,
    email: `mailto:${C.email}`,
    maps: lienMaps,
  };
  $$("[data-lien]").forEach((a) => (a.href = liens[a.dataset.lien]));

  // …et <span data-texte="telephone"> reçoit le bon texte.
  const textes = {
    nom: C.nom,
    telephone: C.telephone.replaceAll(" ", " "),
    email: C.email,
    rue,
    ville: `${codePostal} ${ville}`,
    annee: String(new Date().getFullYear()),
    personnesMax: String(C.reservation.personnesMax),
  };
  $$("[data-texte]").forEach((el) => (el.textContent = textes[el.dataset.texte]));

  $("#acces")?.append(...C.acces.map((ligne) => creer("li", {}, ligne)));

  $("#reseaux")?.append(
    ...C.reseaux.map(({ nom, lien }) =>
      creer("li", {}, creer("a", { href: lien, target: "_blank", rel: "noopener" }, nom))
    )
  );

  // Démonstration : mention visible et page retirée des résultats de Google.
  if (C.demonstration) {
    $$("[data-demonstration]").forEach((el) => (el.hidden = false));
    document.head.append(creer("meta", { name: "robots", content: "noindex" }));
  }


  /* ----------------------------------------------------------- 3. La carte */

  const creerPlat = (plat) =>
    creer("li", { class: "plat" },
      creer("h4", {},
        plat.nom,
        plat.vegetarien
          ? creer("abbr", { title: "Plat végétarien" }, "\u00a0(v)")
          : null
      ),
      creer("span", { class: "plat-prix" }, formaterPrix(plat.prix)),
      creer("p", {}, plat.description)
    );

  const creerPhoto = ({ fichier, format, alt }, dossier) =>
    creer("img", {
      class: `photo ${format}`, loading: "lazy", decoding: "async",
      src: `images/${dossier}${fichier}`, alt,
    });

  $("#carte-liste")?.append(
    ...C.carte.map(({ titre, arabe, plats, photo }) =>
      creer("section", { class: "categorie" },
        photo ? creerPhoto(photo, "") : null,
        creer("h3", {}, titre, arabe ? creer("span", { lang: "ar", dir: "rtl" }, arabe) : null),
        creer("ul", { role: "list" }, ...plats.map(creerPlat))
      )
    )
  );
  $("#carte-notes")?.append(C.notesCarte.join(" "));


  /* ------------------------------------------------------------ 4. Photos */

  const bande = $("#galerie-liste");
  if (bande) {
    bande.append(
      ...C.galerie.map((photo) =>
        creer("li", {},
          creer("figure", {},
            creerPhoto(photo, "galerie/"),
            creer("figcaption", {}, photo.legende)
          )
        )
      )
    );
    // Flèches (ordinateur) ; sur téléphone, on fait glisser avec le doigt.
    $$("[data-defiler]").forEach((bouton) =>
      bouton.addEventListener("click", () =>
        bande.scrollBy({ left: Number(bouton.dataset.defiler) * bande.clientWidth * 0.7, behavior: "smooth" })
      )
    );
    const majFleches = () => {
      const [precedent, suivant] = $$("[data-defiler]");
      precedent.disabled = bande.scrollLeft < 5;
      suivant.disabled = bande.scrollLeft + bande.clientWidth > bande.scrollWidth - 5;
    };
    bande.addEventListener("scroll", majFleches, { passive: true });
    majFleches();
  }


  /* ---------------------------------- 5. Horaires et « ouvert / fermé » */

  const aujourdhui = maintenant();

  $("#horaires")?.append(
    ...C.horaires.map(({ jour }, index) => {
      const services = servicesDuJour(index);
      const cellule = creer("td", {});
      if (services.length === 0) cellule.append("Fermé");
      services.forEach(({ debut, fin }) =>
        cellule.append(creer("span", {}, `${formaterHeure(debut)} – ${formaterHeure(fin)}`))
      );
      return creer("tr", index === aujourdhui.jour ? { class: "aujourdhui" } : {},
        creer("th", { scope: "row" }, jour),
        cellule
      );
    })
  );

  /** « Ouvert jusqu'à 22 h 30 » ou « Fermé, ouvre mardi à 12 h » */
  function statutOuverture() {
    const { jour, minutes } = maintenant();

    // Service en cours (y compris celui de la veille s'il dépasse minuit)
    const enCours =
      servicesDuJour(jour).find((s) => minutes >= s.debut && minutes < s.fin) ||
      servicesDuJour((jour + 6) % 7).find((s) => minutes + 1440 < s.fin);
    if (enCours) return { ouvert: true, texte: `Ouvert jusqu’à ${formaterHeure(enCours.fin)}` };

    // Sinon, prochaine ouverture dans les 7 jours
    for (let i = 0; i <= 7; i++) {
      const suivant = servicesDuJour((jour + i) % 7).find((s) => i > 0 || s.debut > minutes);
      if (!suivant) continue;
      const quand = ["", "demain "][i] ?? `${C.horaires[(jour + i) % 7].jour.toLowerCase()} `;
      return { ouvert: false, texte: `Fermé, ouvre ${quand}à ${formaterHeure(suivant.debut)}` };
    }
    return { ouvert: false, texte: "Fermé" };
  }

  function afficherStatut() {
    const { ouvert, texte } = statutOuverture();
    $$("[data-statut]").forEach((el) => {
      el.textContent = texte;
      el.classList.toggle("ouvert", ouvert);
    });
  }
  afficherStatut();
  setInterval(afficherStatut, 60_000);


  /* ------------------------------------------ 6. Formulaire de réservation */

  const formulaire = $("#formulaire");
  if (formulaire) initialiserFormulaire();

  function initialiserFormulaire() {
    const { nom, date, heure, personnes, telephone, envoi } = formulaire.elements;
    const confirmation = $("#confirmation");
    const bouton = formulaire.querySelector("[type=submit]");

    // Nos propres messages d'erreur, en français, remplacent ceux du navigateur.
    formulaire.noValidate = true;
    date.min = aujourdhui.date;

    for (let n = 1; n <= C.reservation.personnesMax; n++) {
      personnes.append(new Option(`${n} personne${n > 1 ? "s" : ""}`, n, n === 2, n === 2));
    }

    // --- SMS ou e-mail : SMS par défaut sur téléphone, e-mail sur ordinateur
    const choix = [...envoi];
    const possible = { sms: Boolean(C.mobileSms), email: Boolean(C.email) };
    const prefere = matchMedia("(pointer: coarse)").matches ? "sms" : "email";
    const parDefaut = possible[prefere] ? prefere : choix.find((c) => possible[c.value]).value;
    choix.forEach((c) => (c.checked = c.value === parDefaut));
    $("#choix-envoi").hidden = !(possible.sms && possible.email);

    const majBouton = () =>
      (bouton.textContent = envoi.value === "sms" ? "Préparer le SMS" : "Préparer l’e-mail");
    choix.forEach((c) => c.addEventListener("change", majBouton));
    majBouton();

    // --- Heures proposées selon le jour choisi
    function creneaux(dateChoisie) {
      const { intervalle, derniereArrivee } = C.reservation;
      const { date: ceJour, minutes } = maintenant();
      const liste = [];
      for (const { debut, fin } of servicesDuJour(indexDuJour(dateChoisie))) {
        for (let t = debut; t <= fin - derniereArrivee; t += intervalle) {
          if (dateChoisie > ceJour || t > minutes) liste.push(t);
        }
      }
      return liste;
    }

    function majHeures() {
      const avant = heure.value;
      const liste = date.value ? creneaux(date.value) : [];
      heure.replaceChildren(
        new Option(date.value ? (liste.length ? "Choisir" : "Aucune table") : "Choisir une date", "")
      );
      [
        ["Déjeuner", liste.filter((t) => t < 17 * 60)],
        ["Dîner", liste.filter((t) => t >= 17 * 60)],
      ].forEach(([service, heures]) => {
        if (heures.length === 0) return;
        heure.append(
          creer("optgroup", { label: service }, ...heures.map((t) => new Option(formaterHeure(t), t)))
        );
      });
      if (liste.includes(Number(avant)) && avant) heure.value = avant;
      heure.disabled = liste.length === 0;
    }
    majHeures();

    // --- Vérification des champs
    const verifications = [
      [nom, () => (nom.value.trim() ? "" : "Indiquez votre nom.")],
      [date, () => {
        if (!date.value) return "Choisissez une date.";
        if (date.value < maintenant().date) return "Cette date est déjà passée.";
        const jour = C.horaires[indexDuJour(date.value)];
        if (jour.services.length === 0)
          return `Nous sommes fermés le ${jour.jour.toLowerCase()}. Choisissez un autre jour.`;
        if (creneaux(date.value).length === 0)
          return "Il est trop tard pour réserver aujourd’hui. Choisissez un autre jour.";
        return "";
      }],
      [heure, () => (heure.disabled || heure.value ? "" : "Choisissez une heure.")],
      [telephone, () => {
        const numero = telephone.value.replace(/[\s.\-()]/g, "");
        return /^(0[1-9]\d{8}|(\+|00)\d{8,15})$/.test(numero)
          ? ""
          : "Indiquez un numéro valide, par exemple 06 12 34 56 78.";
      }],
    ];

    function verifier([champ, regle]) {
      const message = regle();
      $(`#erreur-${champ.id}`).textContent = message;
      champ.setAttribute("aria-invalid", String(Boolean(message)));
      return !message;
    }

    date.addEventListener("change", () => {
      majHeures();
      if (date.value) verifier(verifications[1]);
    });
    // Une erreur affichée disparaît dès que le champ est corrigé.
    verifications.forEach((v) =>
      v[0].addEventListener("input", () => {
        if (v[0].getAttribute("aria-invalid") === "true") verifier(v);
      })
    );

    // --- Envoi : ouvre le SMS ou l'e-mail déjà rédigé
    formulaire.addEventListener("submit", (evenement) => {
      evenement.preventDefault();
      majHeures(); // retire les heures passées si la page est restée ouverte
      const enErreur = verifications.filter((v) => !verifier(v));
      if (enErreur.length) return enErreur[0][0].focus();

      const jour = lireDate(date.value).toLocaleDateString("fr-FR", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
      });
      const message = [
        "Bonjour,",
        `Je souhaite réserver une table au restaurant ${C.nom}.`,
        "",
        `Nom : ${nom.value.trim()}`,
        `Date : ${jour}`,
        `Heure : ${formaterHeure(Number(heure.value))}`,
        `Personnes : ${personnes.value}`,
        `Téléphone : ${telephone.value.trim()}`,
        "",
        "Merci de me confirmer la réservation.",
      ].join("\n").replaceAll(" ", " ");

      const parSms = envoi.value === "sms";
      const corps = encodeURIComponent(message.replaceAll("\n", "\r\n"));
      const sujet = encodeURIComponent(`Réservation ${jour}, ${personnes.value} pers.`);
      const lien = parSms
        ? `sms:${numeroInternational(C.mobileSms)}?&body=${encodeURIComponent(message)}` // « ?& » : iPhone et Android
        : `mailto:${C.email}?subject=${sujet}&body=${corps}`;

      $("#confirmation-titre").textContent = parSms ? "Votre SMS est prêt" : "Votre e-mail est prêt";
      $("#confirmation-destinataire").textContent = parSms ? C.mobileSms : C.email;
      $("#confirmation-message").value = message;
      $("#copier").textContent = "Copier le message";
      confirmation.hidden = false;
      confirmation.focus();
      window.location.href = lien;
    });

    $("#copier").addEventListener("click", async () => {
      const zone = $("#confirmation-message");
      try {
        await navigator.clipboard.writeText(zone.value);
        $("#copier").textContent = "Message copié";
      } catch {
        zone.select(); // copie automatique refusée : le texte est sélectionné
        $("#copier").textContent = "Texte sélectionné, copiez-le";
      }
    });
  }


  /* ------------------------------------- 7. Menu mobile et barre d'action */

  const boutonMenu = $("#bouton-menu");
  const menu = $("#menu");
  if (boutonMenu && menu) {
    const basculer = (ouvert) => {
      boutonMenu.setAttribute("aria-expanded", String(ouvert));
      menu.classList.toggle("ouvert", ouvert);
    };
    boutonMenu.addEventListener("click", () =>
      basculer(boutonMenu.getAttribute("aria-expanded") !== "true")
    );
    menu.addEventListener("click", (e) => e.target.closest("a") && basculer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("ouvert")) {
        basculer(false);
        boutonMenu.focus();
      }
    });
  }

  // Barre « Appeler / Réserver » du téléphone : cachée tant que les boutons de
  // l'accueil ou le formulaire sont à l'écran.
  const barre = $("#barre-action");
  if (barre && "IntersectionObserver" in window) {
    const visibles = new Set();
    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
      barre.classList.toggle("cachee", visibles.size > 0);
    });
    [$("#accueil-boutons"), $("#reservation")].forEach((el) => observateur.observe(el));
  }


  /* ------------------------------------ 8. Données Schema.org pour Google */

  if ($("#carte-liste")) {
    const joursAnglais = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const url = $("link[rel=canonical]").href;
    const donnees = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "@id": `${url}#restaurant`,
      name: C.nom,
      description: $("meta[name=description]").content,
      url,
      image: $("meta[property='og:image']").content,
      telephone: numeroInternational(C.telephone),
      email: C.email || undefined,
      priceRange: "€€",
      servesCuisine: ["Libanaise", "Moyen-orientale"],
      acceptsReservations: true,
      hasMap: lienMaps,
      address: {
        "@type": "PostalAddress",
        streetAddress: rue,
        postalCode: codePostal,
        addressLocality: ville,
        addressRegion: "Île-de-France",
        addressCountry: "FR",
      },
      openingHoursSpecification: C.horaires.flatMap(({ services }, i) =>
        services.map(([opens, closes]) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${joursAnglais[i]}`,
          opens,
          closes,
        }))
      ),
      // Seulement les vraies pages du restaurant, pas l'accueil d'Instagram
      sameAs: C.reseaux.map((r) => r.lien).filter((lien) => new URL(lien).pathname.length > 1),
      hasMenu: {
        "@type": "Menu",
        url: `${url}#carte`,
        hasMenuSection: C.carte.map(({ titre, plats }) => ({
          "@type": "MenuSection",
          name: titre,
          hasMenuItem: plats.map((p) => ({
            "@type": "MenuItem",
            name: p.nom,
            description: p.description,
            suitableForDiet: p.vegetarien ? "https://schema.org/VegetarianDiet" : undefined,
            offers: { "@type": "Offer", price: p.prix.toFixed(2), priceCurrency: "EUR" },
          })),
        })),
      },
    };
    const script = creer("script", { type: "application/ld+json" });
    script.textContent = JSON.stringify(donnees);
    document.head.append(script);
  }
})();
