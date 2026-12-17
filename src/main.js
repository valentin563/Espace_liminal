// src/main.js
import AFRAME from "aframe";
import "./style.css";

const THREE = AFRAME.THREE; // à utiliser dans vos composants

window.addEventListener("DOMContentLoaded", () => {
    const ecran = document.getElementById("ecran-entree");
    const bouton = document.getElementById("btn-entrer");

    bouton.addEventListener("click", () => {
        // 1. Masquer l'écran d'accueil
        ecran.style.opacity = "0";
        setTimeout(() => ecran.remove(), 1000);

        // 2. Réveiller le contexte audio et lancer les sons en autoplay
        const scene = document.querySelector("a-scene");
        if (
            scene.audioListener &&
            scene.audioListener.context.state === "suspended"
        ) {
            scene.audioListener.context.resume();
        }

        document.querySelectorAll("[sound]").forEach((el) => {
            const comp = el.components.sound;
            if (comp && comp.data.autoplay && !comp.isPlaying) {
                comp.playSound();
            }
        });
    });
});

// --- Mutation : s'approcher de la radio ---
// Quand on arrive assez près de la radio : la radio se tait, les phares s'éteignent,
// puis les néons : noir complet. Quand la lumière revient (en grésillant),
// voitures et radio ont disparu.
const DUREE_NOIR = 4000; // durée du noir complet, en millisecondes
const DISTANCE_DECLENCHEMENT = 1; // distance à la radio (en mètres) qui lance la mutation

window.addEventListener("DOMContentLoaded", () => {
    const scene = document.querySelector("a-scene");
    const radio = document.getElementById("radio");
    let mutationFaite = false;

    // Couleurs d'origine du fond et du brouillard, pour les remettre ensuite
    const couleurFond = scene.getAttribute("background").color;
    const couleurBrouillard = scene.getAttribute("fog").color;

    // Phares et feux des voitures : ce sont les matériaux émissifs du modèle
    function allumerPhares(allume) {
        document.querySelectorAll(".voiture a-gltf-model").forEach((el) => {
            const modele = el.getObject3D("mesh");
            if (!modele) return;
            modele.traverse((objet) => {
                const materiau = objet.material;
                if (!materiau || !materiau.emissive) return;
                if (materiau.userData.emissiveDeBase === undefined) {
                    materiau.userData.emissiveDeBase = materiau.emissive.getHex();
                }
                materiau.emissive.setHex(allume ? materiau.userData.emissiveDeBase : 0x000000);
            });
        });
    }

    // Lumières (ambiante + spots) et néons, avec leur bourdonnement
    function allumerLumieres(allume) {
        document.querySelectorAll(".lumiere").forEach((el) => {
            if (el.dataset.intensite === undefined) {
                el.dataset.intensite = el.getAttribute("light").intensity;
            }
            el.setAttribute("light", "intensity", allume ? Number(el.dataset.intensite) : 0);
        });
        document.querySelectorAll(".neon").forEach((el) => {
            el.setAttribute("visible", allume);
            const son = el.components.sound;
            if (son) allume ? son.playSound() : son.stopSound();
        });
        scene.setAttribute("background", "color", allume ? couleurFond : "#000000");
        scene.setAttribute("fog", "color", allume ? couleurBrouillard : "#000000");
    }

    // Distance au sol (sans tenir compte de la hauteur) entre le joueur et la radio.
    // scene.camera suit le casque en VR et la caméra ZQSD sur ordinateur.
    function distanceALaRadio() {
        const posJoueur = new THREE.Vector3();
        const posRadio = new THREE.Vector3();
        scene.camera.getWorldPosition(posJoueur);
        radio.object3D.getWorldPosition(posRadio);
        return Math.hypot(posJoueur.x - posRadio.x, posJoueur.z - posRadio.z);
    }

    // Vérifie la distance 10 fois par seconde
    const surveillance = setInterval(() => {
        if (!scene.camera) return;
        if (distanceALaRadio() < DISTANCE_DECLENCHEMENT) {
            clearInterval(surveillance);
            declencher();
        }
    }, 100);

    function declencher() {
        if (mutationFaite) return;
        mutationFaite = true;

        // 1. La radio se tait et les phares s'éteignent en même temps
        radio.components.sound.stopSound();
        allumerPhares(false);

        // 2. Un instant après, les néons s'éteignent : noir complet
        setTimeout(() => allumerLumieres(false), 600);

        // 3. Pendant le noir, voitures et radio disparaissent,
        //    puis la lumière revient en grésillant (allumé, éteint, allumé)
        setTimeout(() => {
            document.querySelectorAll(".voiture").forEach((el) => el.setAttribute("visible", false));
            radio.setAttribute("visible", false);

            allumerLumieres(true);
            setTimeout(() => allumerLumieres(false), 120);
            setTimeout(() => allumerLumieres(true), 300);
        }, 600 + DUREE_NOIR);
    }
});