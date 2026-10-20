import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');
const dist = path.resolve(root, 'dist');

if (fs.existsSync(dist)) {
  // Sync dist files to root so root folder can be loaded directly
  ['popup.html', 'sidepanel.html', 'manifest.json', 'service-worker-loader.js'].forEach(file => {
    const src = path.join(dist, file);
    const dest = path.join(root, file);
    if (fs.existsSync(src)) fs.copyFileSync(src, dest);
  });

  const distAssets = path.join(dist, 'assets');
  const rootAssets = path.join(root, 'assets');
  if (fs.existsSync(distAssets)) {
    fs.cpSync(distAssets, rootAssets, { recursive: true, force: true });
  }

  const distEditor = path.join(dist, 'editor');
  const rootEditor = path.join(root, 'editor');
  if (fs.existsSync(distEditor)) {
    fs.cpSync(distEditor, rootEditor, { recursive: true, force: true });
  }

  const distScripts = path.join(dist, 'scripts');
  const rootScripts = path.join(root, 'scripts');
  if (fs.existsSync(distScripts)) {
    fs.cpSync(distScripts, rootScripts, { recursive: true, force: true });
  }

  console.log('[ONE SPACE] Root directory successfully synced with compiled dist assets!');
}
