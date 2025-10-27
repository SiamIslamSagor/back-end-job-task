import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pathsConfig } from '../config/index.js';

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Gets image data by ID from the JSON file
 * @param {string} imageId - The ID of the image to retrieve
 * @returns {Object|null} Image data object or null if not found
 */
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

/**
 * Gets all available images
 * @returns {Array} Array of all image objects
 */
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

/**
 * Gets images by difficulty level
 * @param {string} difficulty - The difficulty level (beginner, intermediate, advanced)
 * @returns {Array} Array of image objects matching the difficulty
 */
function getImagesByDifficulty(difficulty) {
  try {
    const allImages = getAllImages();
    return allImages.filter(img => img.difficulty === difficulty);
  } catch (error) {
    console.error('Error filtering images by difficulty:', error);
    return [];
  }
}

/**
 * Gets images by category
 * @param {string} category - The category (nature, urban, lifestyle, children, culture)
 * @returns {Array} Array of image objects matching the category
 */
function getImagesByCategory(category) {
  try {
    const allImages = getAllImages();
    return allImages.filter(img => img.category === category);
  } catch (error) {
    console.error('Error filtering images by category:', error);
    return [];
  }
}

export {
  getImageData,
  getAllImages,
  getImagesByDifficulty,
  getImagesByCategory
};
