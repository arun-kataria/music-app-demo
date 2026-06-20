#!/usr/bin/env node
/**
 * Generates app icons for web + Capacitor from resources/icon.svg
 */
import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const resourcesDir = join(root, 'resources');
const publicDir = join(root, 'public');

mkdirSync(resourcesDir, { recursive: true });
mkdirSync(publicDir, { recursive: true });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect width="1024" height="1024" rx="220" fill="#000000"/>
  <circle cx="512" cy="512" r="300" fill="#1DB954"/>
  <path d="M420 360c120-40 280-40 400 0v80c-110-30-250-30-360 0v240c0 30-24 54-54 54s-54-24-54-54V360z" fill="#000000"/>
  <path d="M420 520c90-28 210-28 300 0v80c-75-22-175-22-250 0v120c0 22-18 40-40 40s-40-18-40-40V520z" fill="#000000"/>
</svg>`;

const svgPath = join(resourcesDir, 'icon.svg');
writeFileSync(svgPath, svg);

function renderWithMagick(size, outPath) {
  execSync(`magick -background none "${svgPath}" -resize ${size}x${size} "${outPath}"`, {
    stdio: 'inherit',
  });
}

function renderWithSips(outPath) {
  const tmpPng = join(resourcesDir, 'icon-1024.png');
  if (!existsSync(tmpPng)) {
    execSync(`qlmanage -t -s 1024 -o "${resourcesDir}" "${svgPath}"`, { stdio: 'inherit' });
    const generated = join(resourcesDir, 'icon.svg.png');
    if (existsSync(generated)) {
      execSync(`mv "${generated}" "${tmpPng}"`);
    }
  }
  execSync(`sips -z 512 512 "${tmpPng}" --out "${outPath}"`, { stdio: 'inherit' });
}

const icon512 = join(publicDir, 'icon-512.png');
const icon192 = join(publicDir, 'icon-192.png');
const resourceIcon = join(resourcesDir, 'icon.png');

try {
  renderWithMagick(512, icon512);
  renderWithMagick(192, icon192);
  renderWithMagick(1024, resourceIcon);
  console.log('Icons generated with ImageMagick.');
} catch {
  try {
    renderWithSips(icon512);
    copyFileSync(icon512, resourceIcon);
    execSync(`sips -z 192 192 "${icon512}" --out "${icon192}"`, { stdio: 'inherit' });
    console.log('Icons generated with sips/qlmanage.');
  } catch (error) {
    console.warn('Could not render SVG icons; using embedded fallback PNG.');
    const fallback = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    );
    writeFileSync(icon512, fallback);
    writeFileSync(icon192, fallback);
    writeFileSync(resourceIcon, fallback);
    console.warn(error);
  }
}
