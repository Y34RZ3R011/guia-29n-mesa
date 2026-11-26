#!/usr/bin/env node
/**
 * Empaquetador sin dependencias para generar una versión 100% autocontenida
 * en un único archivo HTML (dist/guia-29n-icloud.html), lista para guardar
 * en iCloud Drive y abrir offline en iPhone / Mac sin servidor ni CORS.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const htmlSrc = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const cssSrc = fs.readFileSync(path.join(rootDir, 'css', 'styles.css'), 'utf8');
const dataSrc = fs.readFileSync(path.join(rootDir, 'js', 'data.js'), 'utf8');
const appSrc = fs.readFileSync(path.join(rootDir, 'js', 'app.js'), 'utf8');
const iconSvg = fs.readFileSync(path.join(rootDir, 'assets', 'icon.svg'), 'utf8');

const iconDataUri = 'data:image/svg+xml;base64,' + Buffer.from(iconSvg, 'utf8').toString('base64');

let bundled = htmlSrc
  // Remove external manifest & apple-touch-icon links that don't resolve in standalone single-file
  .replace(/\s*<link rel="manifest"[^>]*>/g, '')
  .replace(/\s*<link rel="apple-touch-icon"[^>]*>/g, '')
  .replace(
    /<link rel="icon"[^>]*>/g,
    `<link rel="icon" type="image/svg+xml" href="${iconDataUri}">`
  )
  // Inline stylesheet
  .replace(
    /<link rel="stylesheet" href="\.\/css\/styles\.css">/,
    () => `<style>\n${cssSrc}\n</style>`
  )
  // Inline data.js + app.js with singlefile flag
  .replace(
    /<script src="\.\/js\/data\.js"><\/script>\s*<script src="\.\/js\/app\.js"><\/script>/,
    () => `<script>\nwindow.__GUIA_29N_SINGLEFILE__ = true;\n${dataSrc}\n</script>\n<script>\n${appSrc}\n</script>`
  );

fs.mkdirSync(distDir, { recursive: true });
const outFile = path.join(distDir, 'guia-29n-icloud.html');
fs.writeFileSync(outFile, bundled, 'utf8');

const sizeKb = (Buffer.byteLength(bundled, 'utf8') / 1024).toFixed(1);
console.log(`Generado correctamente: ${outFile} (${sizeKb} KB)`);
