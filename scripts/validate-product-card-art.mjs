import { readFile, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(join(dirname(fileURLToPath(import.meta.url)), '..'));
const data = JSON.parse(await readFile(join(repoRoot, 'data.json'), 'utf8'));
if (data.version !== 'v4') throw new Error(`Versión de catálogo inesperada: ${data.version}`);
if (data.products.length !== 39) throw new Error(`Se esperaban 39 productos y hay ${data.products.length}`);

const ids = new Set();
const images = new Set();
let totalBytes = 0;
let largestBytes = 0;

for (const product of data.products) {
  if (ids.has(product.id)) throw new Error(`ID duplicado: ${product.id}`);
  ids.add(product.id);
  if (!Array.isArray(product.cardHighlights) || product.cardHighlights.length !== 3) {
    throw new Error(`${product.id}: cardHighlights debe tener 3 elementos`);
  }
  if (!product.cardImageUrl?.startsWith('assets/cards/')) throw new Error(`${product.id}: cardImageUrl inválido`);
  if (images.has(product.cardImageUrl)) throw new Error(`${product.id}: miniatura reutilizada`);
  images.add(product.cardImageUrl);
  const imagePath = resolve(repoRoot, product.cardImageUrl);
  if (!imagePath.startsWith(resolve(repoRoot, 'assets', 'cards'))) throw new Error(`${product.id}: ruta fuera de assets/cards`);
  const svg = await readFile(imagePath, 'utf8');
  const withoutNamespace = svg.replace('http://www.w3.org/2000/svg', '');
  if (!svg.includes('<svg') || svg.includes('<script') || /https?:\/\//.test(withoutNamespace)) {
    throw new Error(`${product.id}: SVG inválido o con recursos externos`);
  }
  const size = (await stat(imagePath)).size;
  if (size > 20_000) throw new Error(`${product.id}: SVG supera 20 KB`);
  totalBytes += size;
  largestBytes = Math.max(largestBytes, size);
}

function validateInlineScripts(fileName) {
  return readFile(join(repoRoot, fileName), 'utf8').then(html => {
    const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
      .filter(match => match[1].trim() && !/type=["']application\/ld\+json["']/i.test(match[0]));
    for (const script of scripts) new Function(script[1]);
    return scripts.length;
  });
}

console.log(JSON.stringify({
  products: data.products.length,
  uniqueCardImages: images.size,
  totalSvgBytes: totalBytes,
  largestSvgBytes: largestBytes,
  inlineScripts: {
    index: await validateInlineScripts('index.html'),
    admin: await validateInlineScripts('admin.html')
  }
}, null, 2));
