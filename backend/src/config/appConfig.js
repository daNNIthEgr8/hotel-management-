import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env in root if available
dotenv.config({ path: path.join(__dirname, '../../..', '.env') });

const rootDir = path.join(__dirname, '../..');

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 4000,
  baseUrl: process.env.BASE_URL || 'http://localhost:4000',
  uploadsDir: path.join(rootDir, process.env.UPLOADS_DIR || 'uploads'),
  dataDir: path.join(rootDir, 'src', 'data'),
  logsDir: path.join(rootDir, '..', 'logs'),
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'change-me-access',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'change-me-refresh',
    accessExpiry: process.env.ACCESS_TOKEN_EXPIRY || '15m',
    refreshExpiry: process.env.REFRESH_TOKEN_EXPIRY || '7d'
  },
  smtp: {
    from: process.env.SMTP_FROM || 'HostelHub <no-reply@hostelhub.local>'
  }
};

export default config;