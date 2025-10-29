import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// load .env file
const result = dotenv.config({ path: path.join(__dirname, '..', '.env') });

if (result.error) {
  console.error('Error loading .env file:', result.error);
} else {
  console.log(`Loaded ${Object.keys(result.parsed || {}).length} env vars`);
}

// server settings
export const serverConfig = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  host: process.env.HOST || 'localhost'
};

// gemini ai config
export const aiConfig = {
  geminiApiKey: process.env.GEMINI_API_KEY || 'gemini_api_key_here',
  model: 'gemini-2.5-flash',
  maxTokens: 1000,
  temperature: 0.7
};

// elevenlabs tts config
export const elevenLabsConfig = {
  apiKey: process.env.ELEVENLABS_API_KEY || 'eleven_labs_api_key_here',
  model: 'eleven_multilingual_v2',
  // voiceId: '21m00Tcm4TlvDq8ikWAM', // female voice
  voiceId: 'pqHfZKP75CvOlQylNhV4', // male voice
  outputFormat: 'mp3',
  stability: 0.5,
  similarityBoost: 0.75
};

// api settings
export const apiConfig = {
  baseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 min
    max: 100
  }
};

// file paths
export const pathsConfig = {
  dataDir: './data',
  imagesFile: './public/data/images.json',
  uploadsDir: './uploads',
  logsDir: './logs'
};

// logging setup
export const loggingConfig = {
  level: process.env.LOG_LEVEL || 'info',
  format: process.env.LOG_FORMAT || 'combined',
  file: process.env.LOG_FILE || './logs/app.log'
};

// main config object
export const config = {
  server: serverConfig,
  ai: aiConfig,
  api: apiConfig,
  paths: pathsConfig,
  logging: loggingConfig
};

export default config;
