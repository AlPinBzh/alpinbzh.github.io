// =====================================================================
//  MA LISTE DE NOËL : c'est le SEUL fichier à modifier
// =====================================================================
//
//  Modifier : sur GitHub, ouvre ce fichier, clique sur le crayon,
//  change le texte entre guillemets, puis "Commit changes".
//
//  Ajouter un cadeau : copie un bloc { ... } complet, colle-le à la
//  suite, puis change le texte. Une virgule après chaque "}".
//
//  Champs d'un cadeau :
//    nom        (obligatoire)  l'idée de cadeau, en titre
//    categorie  (obligatoire)  sert au tri ; une nouvelle catégorie
//                              crée automatiquement une nouvelle section
//    ajout      (facultatif)   date d'ajout, ex. "30/11/2026"
//    note       (facultatif)   précision : taille, couleur...
//    statut     (facultatif)   ""               = normal
//                              "participation"  = cadeau à plusieurs
//                              "offert"         = déjà offert (barré)
//    exemples   (facultatif)   liste de liens, autant que tu veux :
//        lien      adresse du produit
//        prix      ex. "19,99 €"
//        photo     adresse de l'image (sur la page du produit :
//                  clic droit sur la photo > "Copier l'adresse de l'image")
//        marchand  facultatif, sinon déduit du lien (Amazon, Decathlon...)
//
//  Retirer un cadeau : supprime son bloc { ... } en entier.
// =====================================================================

const TITRE = "Liste de Noël d'Alex";

const MESSAGE =
  "Liste non exhaustive, ce sont juste quelques idées : rien n'est à prendre obligatoirement. " +
  "J'aime aussi les surprises et vos propres idées. " +
  "La liste va sûrement évoluer dans les jours qui viennent.";

const MISE_A_JOUR = "30/11/2026";

// Ordre d'affichage des sections (une catégorie absente d'ici s'affiche à la fin)
const ORDRE_CATEGORIES = ["Cuisine", "Gourmandises", "Sport", "High-tech", "Divers"];

const LISTE = [

  // ---------- Cuisine ----------
  {
    nom: "Chalumeau de cuisine",
    categorie: "Cuisine",
    ajout: "30/11/2026",
    note: "",
    statut: "",
    exemples: [
      {
        lien: "https://www.amazon.fr/dp/B0D2VXPBNV",
        prix: "18,80 €",
        photo: "https://m.media-amazon.com/images/I/71ZJa516XFL._AC_SX300_.jpg"
      },
    ]
  },
  {
    nom: "Pinceau de cuisine 30 mm en poils naturels",
    categorie: "Cuisine",
    ajout: "30/11/2026",
    note: "",
    statut: "",
    exemples: [
      {
        lien: "https://www.debuyer.com/fr/lot-de-pinceaux-patissiers-soie-naturelle-1220.html",
        prix: "8,20 €",
        photo: "https://media1.debuyer.com/60215-thickbox_default/lot-de-pinceaux-patissiers-soie-naturelle.jpg"
      },
    ]
  },
  {
    nom: "Plaque à pizza en tôle bleue 40 x 30 cm",
    categorie: "Cuisine",
    ajout: "30/11/2026",
    note: "",
    statut: "",
    exemples: [
      {
        lien: "https://www.amazon.fr/dp/B00DYSQSSS",
        prix: "19,72 €",
        photo: "https://m.media-amazon.com/images/I/61JqinH0L5L._AC_SX300_.jpg"
      },
    ]
  },

  // ---------- Sport ----------
  {
    nom: "Pompe à vélo à pied",
    categorie: "Sport",
    ajout: "30/11/2026",
    note: "",
    statut: "",
    exemples: [
      {
        lien: "https://www.decathlon.fr/p/pompe-a-pied-velo-500/344428/m8787649",
        prix: "19,99 €",
        photo: "https://contents.mediadecathlon.com/p2969560/k$c67e1e44f02cca1920a3e974f36737ae/picture.jpg?format=auto&f=400x0"
      },
    ]
  },
  {
    nom: "Short de sport",
    categorie: "Sport",
    ajout: "30/11/2026",
    note: "Taille M",
    statut: "",
    exemples: []
  },

  // ---------- High-tech ----------
  {
    nom: "Montre Garmin Venu 4 (45 mm)",
    categorie: "High-tech",
    ajout: "30/11/2026",
    note: "Achetée le 29/11 pendant le Black Friday. Participation complète ou partielle.",
    statut: "participation",
    exemples: []
  },

];
