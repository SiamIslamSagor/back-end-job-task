import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pathsConfig } from '../config/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// get image data by id
function getImageData(imageId) {
  try {
    const dataPath = path.join(__dirname, '..', pathsConfig.imagesFile);
    const rawData = fs.readFileSync(dataPath, 'utf8');
    const images = JSON.parse(rawData);
    
    return images.find(img => img.id === imageId) || null;
  } catch (error) {
    console.error('Error reading image data:', error);
    return null;
  }
}

// get all images
function getAllImages() {
  try {
    const dataPath = path.join(__dirname, '..', pathsConfig.imagesFile);
    const rawData = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Error reading all images:', error);
    return [];
  }
}


export {
  getImageData,
  getAllImages, 
};
