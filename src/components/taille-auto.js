// src/components/taille-auto.js
// Met un modèle à la bonne taille (en mètres), le centre et le pose au sol,
// quelle que soit l'échelle d'origine du fichier.
import AFRAME from "aframe";

const THREE = AFRAME.THREE;

AFRAME.registerComponent("taille-auto", {
    schema: {
        taille: { type: "number", default: 1 }, // plus grande dimension au sol (largeur ou longueur)
    },

    init() {
        this.el.addEventListener("model-loaded", () => this.ajuster());
    },

    ajuster() {
        const modele = this.el.getObject3D("mesh");
        if (!modele) return;

        // Boîte englobante du modèle, dans le repère de l'entité
        modele.position.set(0, 0, 0);
        modele.scale.set(1, 1, 1);
        this.el.object3D.updateMatrixWorld(true);
        const inverse = new THREE.Matrix4().copy(this.el.object3D.matrixWorld).invert();
        const boite = new THREE.Box3().setFromObject(modele).applyMatrix4(inverse);

        const dimensions = boite.getSize(new THREE.Vector3());
        const plusGrand = Math.max(dimensions.x, dimensions.z);
        if (plusGrand === 0) return;

        const echelle = this.data.taille / plusGrand;
        const centre = boite.getCenter(new THREE.Vector3());

        modele.scale.setScalar(echelle);
        modele.position.set(-centre.x * echelle, -boite.min.y * echelle, -centre.z * echelle);
    },
});