// =====================================================================
//  MA LISTE DE NOËL : c'est le SEUL fichier à modifier
// =====================================================================
//
//  Ajouter un cadeau : copie un bloc { ... }, colle-le à la suite,
//  puis change le texte. N'oublie pas la virgule après chaque "}".
//
//  Champs d'un cadeau :
//    nom        (obligatoire)  ce qui s'affiche en titre
//    categorie  (obligatoire)  sert au tri ; une nouvelle catégorie
//                              crée automatiquement une nouvelle section
//    lien       (facultatif)   adresse du produit, entre guillemets
//    prix       (facultatif)   ex. "19,99 €"
//    marchand   (facultatif)   sinon déduit du lien (Amazon, Decathlon...)
//    note       (facultatif)   précision : taille, couleur, "ou équivalent"...
//    statut     (facultatif)   ""               = normal
//                              "participation"  = cadeau à plusieurs
//                              "offert"         = déjà offert (affiché barré)
//
//  Retirer un cadeau : supprime son bloc { ... } en entier.
//  Les guillemets " sont obligatoires autour de chaque texte.
// =====================================================================

const MISE_A_JOUR = "30/11/2026";

const MESSAGE =
  "Les liens sont des exemples : un modèle équivalent ailleurs me va très bien. " +
  "Pour éviter les doublons, prévenez les autres avant d'acheter. Merci !";

// Ordre d'affichage des sections (une catégorie absente d'ici s'affiche à la fin)
const ORDRE_CATEGORIES = ["Cuisine", "Gourmandises", "Sport", "High-tech", "Divers"];

const LISTE = [

  // ---------- Cuisine ----------
  {
    nom: "Chalumeau de cuisine",
    categorie: "Cuisine",
    lien: "https://www.amazon.fr/dp/B0D2VXPBNV",
    prix: "18,80 €",
    note: "Ankway rechargeable, butane non inclus.",
    statut: ""
  },
  {
    nom: "Pinceaux de cuisine 30 mm en soie naturelle",
    categorie: "Cuisine",
    lien: "https://www.debuyer.com/fr/lot-de-pinceaux-patissiers-soie-naturelle-1220.html",
    prix: "8,20 €",
    note: "Lot de 2, largeur 30 mm.",
    statut: ""
  },
  {
    nom: "Plaque à pizza en tôle bleue 40 x 30 cm",
    categorie: "Cuisine",
    lien: "https://www.amazon.fr/dp/B00DYSQSSS",
    prix: "19,72 €",
    note: "Exemple : Pentole Agnelli. Toute plaque en tôle bleue de cette taille convient.",
    statut: ""
  },

  // ---------- Sport ----------
  {
    nom: "Pompe à vélo à pied",
    categorie: "Sport",
    lien: "https://www.decathlon.fr/p/pompe-a-pied-velo-500/344428/m8787649",
    prix: "19,99 €",
    note: "",
    statut: ""
  },
  {
    nom: "Short de sport",
    categorie: "Sport",
    lien: "",
    prix: "",
    note: "Taille M. Pas de modèle précis.",
    statut: ""
  },

  // ---------- High-tech ----------
  {
    nom: "Montre Garmin Venu 4 (45 mm)",
    categorie: "High-tech",
    lien: "",
    prix: "",
    note: "Déjà achetée pendant le Black Friday (29/11). Participation complète ou partielle bienvenue.",
    statut: "participation"
  },

];
