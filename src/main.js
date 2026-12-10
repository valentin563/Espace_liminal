// src/main.js
import AFRAME from "aframe";
import "./style.css";
import "./components/taille-auto.js";
import { placerModeles } from "./scene/placerModeles.js";

const THREE = AFRAME.THREE; // à utiliser dans vos composants

const scene = document.querySelector("a-scene");

if (scene.hasLoaded) {
    placerModeles(scene);
} else {
    scene.addEventListener("loaded", () => placerModeles(scene));
}