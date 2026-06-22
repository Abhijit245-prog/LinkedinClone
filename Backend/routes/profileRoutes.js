import { Router } from 'express';
import { body } from 'express-validator';
import protect from '../middleware/authMiddleware.js';
import { getProfile, updateProfile } from '../controllers/profileController.js';

const updateValidation = [
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description max 500 characters'),
  body('collegeName').optional().trim().isLength({ max: 120 }).withMessage('College name max 120 characters'),
  body('city').optional().trim().isLength({ max: 80 }).withMessage('City max 80 characters'),
];

const router = Router();

router.get('/me', protect, getProfile);
router.put('/me', protect, updateValidation, updateProfile);

export default router;
