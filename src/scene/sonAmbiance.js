// src/scene/sonAmbiance.js
// Joue tous les sons d'ambiance de src/config/son.js en même temps.
// Les navigateurs bloquent le son tant que l'utilisateur n'a pas interagi avec la page :
// tout démarre donc au premier clic ou à la première touche.
import { SONS_AMBIANCE } from "../config/son.js";

function chemin(fichier) {
    return `${import.meta.env.BASE_URL}sounds/${encodeURIComponent(fichier)}`;
}

function auHasard(min, max) {
    return min + Math.random() * (max - min);
}

function preparerSon({ fichier, mode, volume = 0.5, pauseMin = 3, pauseMax = 10 }) {
    const son = new Audio(chemin(fichier));
    son.volume = volume;
    son.addEventListener("error", () => console.warn("Son introuvable :", fichier));

    if (mode === "aleatoire") {
        // À la fin du son, on attend un moment au hasard avant de le rejouer
        son.addEventListener("ended", () => {
            setTimeout(() => son.play().catch(() => { }), auHasard(pauseMin, pauseMax) * 1000);
        });
        // Premier déclenchement aussi après une pause au hasard
        return () => setTimeout(() => son.play().catch(() => { }), auHasard(pauseMin, pauseMax) * 1000);
    }

    son.loop = true;
    return () => son.play().catch(() => { });
}

export function lancerSonAmbiance() {
    const demarreurs = SONS_AMBIANCE.filter((s) => s.fichier && !s.fichier.includes("<")).map(preparerSon);

    const demarrer = () => {
        demarreurs.forEach((lancer) => lancer());
        window.removeEventListener("pointerdown", demarrer);
        window.removeEventListener("keydown", demarrer);
    };

    window.addEventListener("pointerdown", demarrer);
    window.addEventListener("keydown", demarrer);
}