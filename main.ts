import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync(process.env.MAKEFUN_INPUT_DIR ?? '/input')[0], rows = readFileSync((process.env.MAKEFUN_INPUT_DIR ?? '/input') + '/' + file, 'utf8').split('\n');
if (!rows.at(-1)) rows.pop();
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR ?? '/output') + '/' + file.slice(0, -2) + 'out', rows.length ? rows.map((line) => Array.from(line).reverse().join('')).join('\n') + '\n' : '');