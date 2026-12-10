// src/config/modeles.js
// Tous les réglages des modèles 3D.
// Mets seulement le nom du fichier qui est dans public/models, extension comprise.
// Le chemin complet est ajouté automatiquement (ça marche aussi sur GitHub Pages).
// Tant qu'un nom contient encore < >, le modèle est ignoré (pas d'erreur).

// true  = affiche toutes les voitures de la liste en grille, derrière le mur du fond, pour les repérer
// false = affiche seulement les voitures placées dans OCCUPATION
export const MODE_GALERIE = false;

// --- Radio ---
export const RADIO = {
    fichier: "Radio by Quaternius - TPqvwkyWdV.glb",
    position: "0 0.04 -9 ",   // au sol, sous le 2e néon
    rotation: "-90 30 0",
    taille: 0.45,         // plus grande dimension au sol, en mètres
};

// --- Voitures ---
export const TAILLE_VOITURE = 4.2; // longueur en mètres

export const VOITURES = [
    "Car by Poly by Google - 75h3mi6uHuC.glb",                      // 1
    "Red Car by J-Toastie - dVLJ5CjB0h.glb",                         // 2
    "SUV by Quaternius - xsMtZhBkxL.glb",                            // 3
    "Toyota Hilux 97 by Muhammad Reyhan - 8-0nFArehjd.glb",          // 4
    // Ajoute les autres voitures ici, une par ligne, au fur et à mesure :
    // "<NOM DU FICHIER>",                                           // 5
];

// --- Places de parking (3 m de large, 5 m de profondeur) ---
// G = côté gauche, D = côté droit, numérotées depuis la caméra.
// Si une voiture est garée à l'envers, ajoute 180 à sa rotation Y.
export const PLACES = {
    G1: { position: "-5.5 0 0.5", rotation: "0 -90 0" },
    G2: { position: "-5.5 0 -2.5", rotation: "0 -90 0" },
    G3: { position: "-5.5 0 -5.5", rotation: "0 -90 0" },
    G4: { position: "-5.5 0 -8.5", rotation: "0 -90 0" },
    G5: { position: "-5.5 0 -11.5", rotation: "0 -90 0" },
    D1: { position: "5.5 0 0.5", rotation: "0 90 0" },
    D2: { position: "5.5 0 -2.5", rotation: "0 90 0" },
    D3: { position: "5.5 0 -5.5", rotation: "0 90 0" },
    D4: { position: "5.5 0 -8.5", rotation: "0 90 0" },
    D5: { position: "5.5 0 -11.5", rotation: "0 90 0" },
};

// --- Placement aléatoire ---
// true  = voitures réparties au hasard sur les places, un peu de travers
//         (OCCUPATION est ignoré). Le placement est toujours le même à chaque
//         chargement : change GRAINE (n'importe quel nombre) pour en tirer un autre.
// false = utilise OCCUPATION ci-dessous
export const PLACEMENT_ALEATOIRE = true;
export const GRAINE = 7;
export const NOMBRE_VOITURES_GAREES = 6; // sur 10 places
export const DECALAGE_MAX = 0.3;        // décalage max dans la place, en mètres
export const ANGLE_MAX = 6;             // rotation max de travers, en degrés
export const CHANCE_MARCHE_ARRIERE = 0.3; // 30 % des voitures garées dans l'autre sens

// --- Quelle voiture sur quelle place (si PLACEMENT_ALEATOIRE = false) ---
// Numéro = numéro de la voiture dans la liste VOITURES (1, 2, 3...).
// Retire une ligne pour laisser la place vide.
export const OCCUPATION = {
    G1: 1,
    D1: 2,
    G2: 3,
    D2: 4,
};