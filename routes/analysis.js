import express from 'express';
import { analyzeText } from '../services/aiService.js';
import { getImageData } from '../services/dataService.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import { pathsConfig } from '../config/index.js';

const router = express.Router();

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// POST /api/analysis/score
// Analyzes user input text against image description and returns score with feedback
router.post('/score', async (req, res) => {
  try {
    const { userText, imageId } = req.body;

    // Validate input
    if (!userText || !imageId) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Both userText and imageId are required'
      });
    }

    // Get image data (description) from JSON file
    const imageData = getImageData(imageId);
    if (!imageData) {
      return res.status(404).json({
        error: 'Image not found',
        message: 'Invalid imageId provided'
      });
    }

    // Analyze the text using AI
    const analysisResult = await analyzeText(userText, imageData.description);

    res.json({
      success: true,
      data: {
        imageId: imageData.id,
        imageUrl: imageData.imageUrl,
        originalDescription: imageData.description,
        userText: userText,
        score: analysisResult.score,
        feedback: analysisResult.feedback,
        improvements: analysisResult.improvements,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error in analysis:', error);
    res.status(500).json({
      error: 'Analysis failed',
      message: error.message
    });
  }
});

// GET /api/analysis/images
// Returns list of available images for testing
router.get('/images', (req, res) => {
  try {
    const imagesPath = path.join(__dirname, '..', pathsConfig.imagesFile);
    const images = JSON.parse(readFileSync(imagesPath, 'utf8'));
    res.json({
      success: true,
      data: images.map(img => ({
        id: img.id,
        imageUrl: img.imageUrl,
        difficulty: img.difficulty,
        category: img.category
      }))
    });
  } catch (error) {
    console.error('Error fetching images:', error);
    res.status(500).json({
      error: 'Failed to fetch images',
      message: error.message
    });
  }
});

export default router;
