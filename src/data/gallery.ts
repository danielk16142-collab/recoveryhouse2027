// The house photos (El Poblado only), with alt text per language.
import type { Lang } from "../i18n/ui";
import images from "./images.json";

type Alt = Record<Lang, string>;
export type Shot = { src: string; alt: Alt; group: "outdoor" | "rooms" | "spaces" | "food" };

const s = (name: string, group: Shot["group"], en: string, fr: string, es: string): Shot => ({ src: name, group, alt: { en, fr, es } });

export const houseShots: Shot[] = [
  s("garden-lawn", "outdoor", "The garden lawn surrounded by trees", "La pelouse du jardin entourée d'arbres", "El jardín rodeado de árboles"),
  s("room-window", "rooms", "A private room with a large window", "Une chambre privée avec une grande fenêtre", "Una habitación privada con un gran ventanal"),
  s("pergola-terrace", "outdoor", "The covered pergola terrace", "La terrasse couverte sous la pergola", "La terraza cubierta con pérgola"),
  s("lounge-chair", "spaces", "A reading chair in the lounge", "Un fauteuil de lecture dans le salon", "Un sillón de lectura en la sala"),
  s("room-never-give-up", "rooms", "A private room with a hand-lettered quote", "Une chambre privée avec une citation calligraphiée", "Una habitación privada con una frase a mano"),
  s("garden-path", "outdoor", "A stone path through the garden", "Un chemin de pierre dans le jardin", "Un camino de piedra en el jardín"),
  s("bathroom-rails", "rooms", "A private bathroom with safety rails", "Une salle de bain privée avec barres d'appui", "Un baño privado con barras de apoyo"),
  s("dining-room", "spaces", "The dining room", "La salle à manger", "El comedor"),
  s("vertical-garden", "outdoor", "The vertical garden", "Le jardin vertical", "El jardín vertical"),
  s("room-tv", "rooms", "A private room with television", "Une chambre privée avec télévision", "Una habitación privada con televisor"),
  s("terrace-glass", "outdoor", "The glass-roofed terrace", "La terrasse sous verrière", "La terraza con techo de vidrio"),
  s("bathroom-shower", "rooms", "A walk-in shower", "Une douche à l'italienne", "Una ducha a ras de piso"),
  s("house-facade", "outdoor", "The house among the trees", "La maison parmi les arbres", "La casa entre los árboles"),
  s("room-quote", "rooms", "A bright private room", "Une chambre privée lumineuse", "Una habitación privada luminosa"),
  s("garden-bench", "outdoor", "A bench in the garden", "Un banc dans le jardin", "Una banca en el jardín"),
  s("bathroom-sink", "rooms", "A private bathroom", "Une salle de bain privée", "Un baño privado"),
  s("terrace-stairs", "outdoor", "Stairs to the terrace", "L'escalier vers la terrasse", "Las escaleras a la terraza"),
  s("balcony-plants", "spaces", "A balcony with plants", "Un balcon fleuri", "Un balcón con plantas"),
  s("garden-stairs", "outdoor", "Garden stairs", "L'escalier du jardin", "Las escaleras del jardín"),
  s("flowers-wall", "spaces", "Flowers along a wall", "Des fleurs le long d'un mur", "Flores junto a un muro"),
  s("house-stone", "outdoor", "A stone wall in the garden", "Un mur de pierre dans le jardin", "Un muro de piedra en el jardín"),
  s("garden-plants", "outdoor", "Plants in the garden", "Les plantes du jardin", "Las plantas del jardín"),
  s("terrace-dining", "outdoor", "The terrace dining table", "La table de la terrasse", "La mesa de la terraza"),
];

export const foodShots: Shot[] = [
  s("fruit-flower", "food", "Fruit arranged like a flower", "Des fruits disposés en fleur", "Frutas en forma de flor"),
  s("breakfast", "food", "A healthy breakfast", "Un petit-déjeuner équilibré", "Un desayuno saludable"),
  s("soup", "food", "A homemade soup", "Une soupe maison", "Una sopa casera"),
  s("chicken-dish", "food", "Grilled chicken with vegetables", "Poulet grillé et légumes", "Pollo a la plancha con verduras"),
  s("fish-dish", "food", "Fish with vegetables", "Poisson et légumes", "Pescado con verduras"),
  s("fruit-plate", "food", "A fresh fruit plate", "Une assiette de fruits frais", "Un plato de frutas frescas"),
];

/** The largest pre-sized file (up to 1600px), for the lightbox. */
export const large = (name: string) => {
  const w = (images as Record<string, { widths: number[] }>)[name].widths.filter((x) => x <= 1600).pop();
  return `/img/${name}-${w}.webp`;
};
