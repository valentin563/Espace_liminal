// src/scene/placerModeles.js
// Crée les entités A-Frame des modèles 3D à partir de src/config/modeles.js
import {
    MODE_GALERIE,
    RADIO,
    VOITURES,
    TAILLE_VOITURE,
    PLACES,
    OCCUPATION,
    PLACEMENT_ALEATOIRE,
    NOMBRE_VOITURES_GAREES,
    DECALAGE_MAX,
    ANGLE_MAX,
    CHANCE_MARCHE_ARRIERE,
    GRAINE,
} from "../config/modeles.js";

// Un nom contenant encore < > n'a pas été rempli : on l'ignore
function estRempli(fichier) {
    return fichier && !fichier.includes("<");
}

// "SUV by Quaternius.glb" -> "/models/SUV%20by%20Quaternius.glb"
// BASE_URL vient de Vite : il ajoute le nom du dépôt sur GitHub Pages
function chemin(fichier) {
    return `${import.meta.env.BASE_URL}models/${encodeURIComponent(fichier)}`;
}

function creerModele(scene, { fichier, position, rotation = "0 0 0", taille }) {
    if (!estRempli(fichier)) return null;

    const el = document.createElement("a-entity");
    el.setAttribute("gltf-model", `url(${chemin(fichier)})`);
    el.setAttribute("position", position);
    el.setAttribute("rotation", rotation);
    el.setAttribute("taille-auto", { taille });
    el.addEventListener("model-error", () => console.warn("Modèle introuvable :", fichier));
    scene.appendChild(el);
    return el;
}

function placerRadio(scene) {
    creerModele(scene, RADIO);
}

function placerVoitures(scene) {
    for (const [nomPlace, numero] of Object.entries(OCCUPATION)) {
        const place = PLACES[nomPlace];
        if (!place) {
            console.warn("Place inconnue :", nomPlace);
            continue;
        }
        creerModele(scene, {
            fichier: VOITURES[numero - 1],
            position: place.position,
            rotation: place.rotation,
            taille: TAILLE_VOITURE,
        });
    }
}

// --- Outils pour le hasard ---
// Hasard « figé » : la même GRAINE donne toujours le même tirage
let etat = GRAINE >>> 0;
function hasard() {
    etat = (etat + 0x6d2b79f5) >>> 0;
    let t = etat;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function auHasard(min, max) {
    return min + hasard() * (max - min);
}

function melanger(liste) {
    const copie = [...liste];
    for (let i = copie.length - 1; i > 0; i--) {
        const j = Math.floor(hasard() * (i + 1));
        [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
}

function placerVoituresAuHasard(scene) {
    const voitures = VOITURES.filter(estRempli);
    if (voitures.length === 0) return;

    const places = melanger(Object.keys(PLACES)).slice(0, NOMBRE_VOITURES_GAREES);
    // Mélange les voitures ; s'il y a plus de places que de voitures, on en réutilise
    let pioche = melanger(voitures);

    for (const nomPlace of places) {
        if (pioche.length === 0) pioche = melanger(voitures);
        const fichier = pioche.pop();

        const [x, y, z] = PLACES[nomPlace].position.split(" ").map(Number);
        const [rx, ry, rz] = PLACES[nomPlace].rotation.split(" ").map(Number);

        const angle =
            ry + auHasard(-ANGLE_MAX, ANGLE_MAX) + (hasard() < CHANCE_MARCHE_ARRIERE ? 180 : 0);

        creerModele(scene, {
            fichier,
            position: `${x + auHasard(-DECALAGE_MAX, DECALAGE_MAX)} ${y} ${z + auHasard(-DECALAGE_MAX, DECALAGE_MAX)}`,
            rotation: `${rx} ${angle} ${rz}`,
            taille: TAILLE_VOITURE,
        });
    }
}

// Toutes les voitures en grille (7 par rangée), derrière le mur du fond,
// avec leur numéro au-dessus pour les reconnaître
function placerGalerie(scene) {
    VOITURES.forEach((fichier, i) => {
        const x = ((i % 7) - 3) * 5;
        const z = -18 - Math.floor(i / 7) * 7;

        creerModele(scene, { fichier, position: `${x} 0 ${z}`, taille: TAILLE_VOITURE });

        const numero = document.createElement("a-text");
        numero.setAttribute("value", String(i + 1));
        numero.setAttribute("align", "center");
        numero.setAttribute("width", 12);
        numero.setAttribute("position", `${x} 2.5 ${z}`);
        scene.appendChild(numero);
    });
}

export function placerModeles(scene) {
    placerRadio(scene);
    if (MODE_GALERIE) {
        placerGalerie(scene);
    } else if (PLACEMENT_ALEATOIRE) {
        placerVoituresAuHasard(scene);
    } else {
        placerVoitures(scene);
    }
}