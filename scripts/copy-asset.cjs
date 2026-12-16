const { copyFileSync, mkdirSync } = require('node:fs');
const { basename, join, resolve } = require('node:path');

const sources = new Map([
  ['html', 'index.html'],
  ['js-map', 'node_modules/material-design-lite/material.min.js.map'],
  ['css-map', 'node_modules/material-design-lite/material.min.css.map'],
]);
const source = sources.get(process.argv[2]);
if (!source) throw new Error('Expected html, js-map, or css-map');

const root = resolve(__dirname, '..');
const destination = join(root, 'docs');
mkdirSync(destination, { recursive: true });
copyFileSync(join(root, source), join(destination, basename(source)));
