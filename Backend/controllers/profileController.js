import { validationResult } from 'express-validator';
import * as profileService from '../services/profileService.js';

export const getProfile = async (req, res, next) => {
  try {
    const profile = await profileService.getProfile(req.user._id);
    res.json({ user: profile });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const profile = await profileService.updateProfile(req.user._id, req.body);
    res.json({ user: profile });
  } catch (error) {
    next(error);
  }
};
