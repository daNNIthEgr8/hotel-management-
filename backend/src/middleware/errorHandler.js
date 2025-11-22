import logger from '../lib/logger.js';
import { config } from '../config/appConfig.js';

export function errorHandler(err, req, res, next) {
  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.publicMessage || 'An unexpected error occurred',
    details: config.env === 'development' ? err.message : undefined
  });
}

export default errorHandler;