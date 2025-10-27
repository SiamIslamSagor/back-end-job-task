# Job Task API - English Proficiency Assessment

A backend API that assesses English writing proficiency by comparing user descriptions with AI-generated image descriptions using Google's Gemini AI.

## Features

- **AI-Powered Assessment**: Uses Google Gemini AI to evaluate user text against reference descriptions
- **Image-Based Testing**: Provides various images with different difficulty levels for testing
- **Detailed Feedback**: Returns scores, feedback, and improvement suggestions
- **RESTful API**: Clean and simple API endpoints for easy integration
- **No Database Required**: Uses JSON files for data storage (as requested)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key (free tier available)

## Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_actual_api_key_here
     ```

## Getting Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key and add it to your `.env` file

## Usage

### Start the server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

### API Endpoints

#### 1. Health Check
```
GET /health
```
Returns server status.

#### 2. Get Available Images
```
GET /api/analysis/images
```
Returns a list of available images for testing.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "img_001",
      "imageUrl": "https://...",
      "difficulty": "intermediate",
      "category": "nature"
    }
  ]
}
```

#### 3. Analyze Text
```
POST /api/analysis/score
```

**Request Body:**
```json
{
  "userText": "A beautiful mountain scene with a lake reflecting the peaks",
  "imageId": "img_001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "imageId": "img_001",
    "imageUrl": "https://...",
    "originalDescription": "A serene mountain landscape...",
    "userText": "A beautiful mountain scene...",
    "score": 85,
    "feedback": "Good description! You captured the main elements...",
    "improvements": [
      "Try to include more specific details about the lighting",
      "Consider mentioning the colors you see",
      "Add more descriptive adjectives"
    ],
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}
```

## Project Structure

```
job-task/
├── data/
│   └── images.json          # Image data with descriptions
├── routes/
│   └── analysis.js          # API routes for text analysis
├── services/
│   ├── aiService.js         # Gemini AI integration
│   └── dataService.js       # Data management utilities
├── server.js                # Main server file
├── package.json
└── README.md
```

## Sample Images

The API includes 5 sample images with different difficulty levels:

- **Beginner**: City street, Playground
- **Intermediate**: Mountain landscape, Kitchen scene
- **Advanced**: Art gallery

Each image has:
- Unique ID
- Image URL
- Detailed description
- Difficulty level
- Category
- Keywords

## Scoring System

The AI evaluates text on a 0-100 scale based on:

- **Accuracy of content** (40%): How well it matches the original description
- **Grammar and sentence structure** (25%): Proper English usage
- **Vocabulary usage** (20%): Word choice and variety
- **Clarity and coherence** (10%): How well ideas flow
- **Completeness** (5%): Whether all important elements are mentioned

## Error Handling

The API includes comprehensive error handling:

- Input validation
- AI service fallbacks
- JSON parsing error handling
- Network error management

## Development

### Adding New Images

1. Add image data to `data/images.json`
2. Include: id, imageUrl, description, difficulty, category, keywords
3. Restart the server

### Customizing AI Prompts

Edit the prompt in `services/aiService.js` to modify how the AI evaluates text.

## Future Enhancements

- Database integration with Prisma
- User authentication
- Score history tracking
- More detailed analytics
- Multiple language support

## License

ISC

## Support

For issues or questions, please check the error logs and ensure your Gemini API key is correctly configured.
