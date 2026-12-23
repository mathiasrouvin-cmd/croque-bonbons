// Fabrique public/pixi.js : la petite partie de PixiJS dont le jeu se sert, en un seul fichier.
// Dans un dossier à part : npm i pixi.js@8.24.0 esbuild, copier ce fichier, puis
//   npx esbuild entree.js --bundle --minify --format=esm --banner:js="/*! PixiJS 8.24.0, licence MIT, (c) Mathew Groves, Chad Engler */" --outfile=<dépôt>/public/pixi.js
import 'pixi.js/unsafe-eval'; // PixiJS sans code fabriqué à la volée, que la page peut interdire
export { WebGLRenderer, Container, Sprite, Texture, Ticker } from 'pixi.js';
