# Configuration Guide

This project uses a centralized configuration system. All configuration is managed through the `config/index.js` file.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

### Server Configuration
```env
PORT=3000
NODE_ENV=development
HOST=localhost
```

### AI Configuration
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Database Configuration (for future use)
```env
DATABASE_URL=postgresql://username:password@localhost:5432/job_task_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=job_task_db
DB_USER=username
DB_PASSWORD=password
```

### API Configuration
```env
API_BASE_URL=http://localhost:3000
CORS_ORIGIN=*
```

### Logging Configuration
```env
LOG_LEVEL=info
LOG_FORMAT=combined
LOG_FILE=./logs/app.log
```

## Configuration Structure

The config file exports the following configuration objects:

### `serverConfig`
- `port`: Server port (default: 3000)
- `nodeEnv`: Node environment (default: development)
- `host`: Server host (default: localhost)

### `aiConfig`
- `geminiApiKey`: Google Gemini API key
- `model`: AI model to use (default: gemini-1.5-flash)
- `maxTokens`: Maximum tokens for AI response (default: 1000)
- `temperature`: AI temperature setting (default: 0.7)

### `dbConfig`
- `url`: Database connection URL
- `host`: Database host
- `port`: Database port
- `name`: Database name
- `user`: Database username
- `password`: Database password

### `apiConfig`
- `baseUrl`: API base URL
- `corsOrigin`: CORS origin setting
- `rateLimit`: Rate limiting configuration

### `pathsConfig`
- `dataDir`: Data directory path
- `imagesFile`: Images JSON file path
- `uploadsDir`: Uploads directory path
- `logsDir`: Logs directory path

### `loggingConfig`
- `level`: Log level
- `format`: Log format
- `file`: Log file path

## Usage

Import the configuration in your files:

```javascript
// Import specific config
import { serverConfig, aiConfig } from './config/index.js';

// Import all config
import { config } from './config/index.js';

// Import default config
import config from './config/index.js';
```

## Example

```javascript
import { config } from './config/index.js';

const app = express();
const PORT = config.server.port;
const apiKey = config.ai.geminiApiKey;
```
