// services/dataService.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pathsConfig } from '../config/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, '..', pathsConfig.imagesFile);

let images = [];
try {
  const raw = fs.readFileSync(dataPath, 'utf8');
  images = JSON.parse(raw);
} catch (err) {
  console.error('Failed to load images.json:', err);
}

// get image by id
function getImageData(imageId) {
  return images.find(img => img.id === imageId) || null;
}

// get all images
function getAllImages() {
  return images;
}

export { getImageData, getAllImages };
