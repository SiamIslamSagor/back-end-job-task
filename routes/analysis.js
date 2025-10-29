import express from 'express';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pathsConfig } from '../config/index.js';
import { analyzeText } from '../services/aiService.js';
import { getImageData } from '../services/dataService.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// score user's text against image description
router.post('/score', async (req, res) => {
  try {
    console.log(req.body);
    const { userText, imageId } = req.body;

    if (!userText || !imageId) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Both userText and imageId are required'
      });
    }

    const imageData = getImageData(imageId);
    if (!imageData) {
      return res.status(404).json({
        error: 'Image not found',
        message: 'Invalid imageId provided'
      });
    }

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
    console.error('Analysis error:', error);
    res.status(500).json({
      error: 'Analysis failed',
      message: error.message
    });
  }
});

// get list of available images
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
        category: img.category,
        description: img.description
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
