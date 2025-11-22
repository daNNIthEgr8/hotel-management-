import { body, param, query, validationResult } from 'express-validator';

export const registerValidator = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

export const loginValidator = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

export const createHostelValidator = [
  body('name').notEmpty(),
  body('city').notEmpty(),
  body('address').notEmpty(),
  body('pricePerNight').isFloat({ gt: 0 }),
  body('totalRooms').isInt({ gt: 0 })
];

export const updateHostelValidator = [
  param('id').notEmpty().withMessage('Hostel id is required')
];

export const searchHostelValidator = [
  query('priceMin').optional().isFloat({ min: 0 }),
  query('priceMax').optional().isFloat({ min: 0 }),
  query('city').optional().isString()
];

export const bookingValidator = [
  body('hostelId').notEmpty(),
  body('checkIn').isISO8601(),
  body('checkOut').isISO8601(),
  body('rooms').isInt({ gt: 0 })
];

export const reviewValidator = [
  body('hostelId').notEmpty(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').isLength({ min: 5 })
];

export function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  return next();
}