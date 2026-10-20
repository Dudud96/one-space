import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

// Restore source HTML and manifest for fresh compilation
if (fs.existsSync(path.join(root, 'popup.src.html'))) {
  fs.copyFileSync(path.join(root, 'popup.src.html'), path.join(root, 'popup.html'));
}
if (fs.existsSync(path.join(root, 'sidepanel.src.html'))) {
  fs.copyFileSync(path.join(root, 'sidepanel.src.html'), path.join(root, 'sidepanel.html'));
}
if (fs.existsSync(path.join(root, 'manifest.src.json'))) {
  fs.copyFileSync(path.join(root, 'manifest.src.json'), path.join(root, 'manifest.json'));
}
console.log('[ONE SPACE] Pre-build sources restored.');
