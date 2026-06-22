export const formatUser = (user) => ({
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  description: user.description || '',
  collegeName: user.collegeName || '',
  city: user.city || '',
});
