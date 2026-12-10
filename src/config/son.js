// src/config/son.js
// Sons d'ambiance, tous dans public/sounds. Mets seulement le nom du fichier.
//
// mode "boucle"    : le son tourne en continu
// mode "aleatoire" : le son est rejoué de temps en temps, avec une pause au hasard
//                    entre pauseMin et pauseMax (en secondes)
// volume : de 0 (muet) à 1 (fort)

export const SONS_AMBIANCE = [
    { fichier: "ventilation.mp3", mode: "boucle", volume: 0.4 },
    { fichier: "neon.mp3", mode: "boucle", volume: 0.25 },
    { fichier: "grave.mp3", mode: "boucle", volume: 0.3 },
    { fichier: "goutte.mp3", mode: "aleatoire", volume: 0.5, pauseMin: 3, pauseMax: 10 },
];
