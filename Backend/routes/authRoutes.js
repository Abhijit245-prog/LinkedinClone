import { Router } from 'express';
import { body } from 'express-validator';
import { signup, login } from '../controllers/authController.js';

const signupValidation = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const router = Router();

router.post('/signup', signupValidation, signup);
router.post('/login', loginValidation, login);

export default router;
