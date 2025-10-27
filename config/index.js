import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables with explicit path
const result = dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Debug: Log if environment variables were loaded
if (result.error) {
  console.error('Error loading .env file:', result.error);
} else {
  console.log(`Environment variables loaded: ${Object.keys(result.parsed || {}).length} variables`);
}

// Server Configuration
export const serverConfig = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  host: process.env.HOST || 'localhost'
};

// AI Configuration
export const aiConfig = {
  geminiApiKey: process.env.GEMINI_API_KEY || 'your_gemini_api_key_here',
  model: 'gemini-2.5-flash',
  maxTokens: 1000,
  temperature: 0.7
};

// Database Configuration (for future use)
export const dbConfig = {
  url: process.env.DATABASE_URL || 'postgresql://username:password@localhost:5432/job_task_db',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  name: process.env.DB_NAME || 'job_task_db',
  user: process.env.DB_USER || 'username',
  password: process.env.DB_PASSWORD || 'password'
};

// API Configuration
export const apiConfig = {
  baseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
  }
};

// File Paths Configuration
export const pathsConfig = {
  dataDir: './data',
  imagesFile: './data/images.json',
  uploadsDir: './uploads',
  logsDir: './logs'
};

// Logging Configuration
export const loggingConfig = {
  level: process.env.LOG_LEVEL || 'info',
  format: process.env.LOG_FORMAT || 'combined',
  file: process.env.LOG_FILE || './logs/app.log'
};

// All configuration combined
export const config = {
  server: serverConfig,
  ai: aiConfig,
  database: dbConfig,
  api: apiConfig,
  paths: pathsConfig,
  logging: loggingConfig
};

// Export individual configs for convenience
export default config;
