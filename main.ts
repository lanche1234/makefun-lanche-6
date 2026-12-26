import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const name = readdirSync('/input')[0], text = readFileSync('/input/' + name, 'utf8');
const flipped = text.split('\n').map((line) => Array.from(line).reverse().join(''));
if (text.endsWith('\n')) flipped.pop();
writeFileSync('/output/' + name.slice(0, -2) + 'out', flipped.join('\n') + (text.length ? '\n' : ''));
