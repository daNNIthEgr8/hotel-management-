import jwt from 'jsonwebtoken';
import { config } from '../config/appConfig.js';
import { USER_ROLES } from '../constants/roles.js';

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.jwt.accessSecret);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}

export function authorize(allowedRoles = [USER_ROLES.USER, USER_ROLES.ADMIN]) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: 'You are not permitted to perform this action' });
    }
    return next();
  };
}

export default { authenticate, authorize };