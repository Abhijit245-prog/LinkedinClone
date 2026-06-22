import User from '../models/User.js';
import { formatUser } from '../utils/formatUser.js';

export const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  return formatUser(user);
};

export const updateProfile = async (userId, { description, collegeName, city }) => {
  const user = await User.findById(userId);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  if (description !== undefined) user.description = description;
  if (collegeName !== undefined) user.collegeName = collegeName;
  if (city !== undefined) user.city = city;

  await user.save();
  return formatUser(user);
};
