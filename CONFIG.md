# Configuration

All config is in `config/index.js`. Create a `.env` file with:

```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
ELEVENLABS_API_KEY=your_elevenlabs_key_here
DATABASE_URL=your_db_url
NODE_ENV=development

```

## Available settings

- `PORT`: Server port (default: 3000)
- `GEMINI_API_KEY`: Google Gemini API key (required)
- `ELEVENLABS_API_KEY`: ElevenLabs API key (optional)
- `DATABASE_URL`=your_db_url
- `NODE_ENV`: Environment (development/production)

## Usage

```javascript
import { config } from './config/index.js';

const PORT = config.server.port;
const apiKey = config.ai.geminiApiKey;
```
