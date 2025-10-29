# Job Task API

Simple API for English proficiency assessment using AI.

## What it does

This API lets users describe images and get scored on their English writing skills. It uses Google's Gemini AI to compare user descriptions against reference descriptions.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Get a Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

3. Create a `.env` file:
   ```
   GEMINI_API_KEY=your_api_key_here
   ELEVENLABS_API_KEY=your_elevenlabs_key_here
   ```

4. Run the server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Health check
```
GET /health
```

### Get images
```
GET /api/analysis/images
```

### Score text
```
POST /api/analysis/score
{
  "userText": "A beautiful mountain scene",
  "imageId": "img_001"
}
```

### Text to speech
```
POST /api/elevenlabs/text-to-speech
{
  "text": "Hello world"
}
```

## How it works

1. User gets an image from the `/images` endpoint
2. User describes the image
3. API sends both descriptions to Gemini AI
4. AI returns a score (0-100) with feedback
5. Optional: Convert feedback to speech using ElevenLabs

## Project structure

```
├── data/images.json       # Image data
├── routes/               # API routes
├── services/             # AI and data services
├── config/               # Configuration
└── server.js             # Main server
```

## Images

Currently has 5 sample images with different difficulty levels:
- Beginner: city street, playground
- Intermediate: mountain landscape, kitchen
- Advanced: art gallery

## Scoring

The AI scores based on:
- Content accuracy (40%)
- Grammar (25%) 
- Vocabulary (20%)
- Clarity (10%)
- Completeness (5%)

## License

ISC
