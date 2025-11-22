import pino from 'pino';
import path from 'path';
import { config } from '../config/appConfig.js';

export const logger = pino({
  level: config.env === 'development' ? 'debug' : 'info',
  transport: config.env === 'development'
    ? {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard'
        }
      }
    : undefined
}, path.join(config.logsDir, 'app.log'));

export default logger;