// src/utils/validators.js
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const isValidPassword = (pw) => pw.length >= 8;

export const isNotEmpty = (val) => val?.trim().length > 0;

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!isValidEmail(email))    errors.email    = 'Enter a valid email address';
  if (!isValidPassword(password)) errors.password = 'Password must be at least 8 characters';
  return errors;
};

export const validateRegisterForm = ({ name, email, password, confirm }) => {
  const errors = {};
  if (!isNotEmpty(name))       errors.name     = 'Name is required';
  if (!isValidEmail(email))    errors.email    = 'Enter a valid email address';
  if (!isValidPassword(password)) errors.password = 'Password must be at least 8 characters';
  if (password !== confirm)    errors.confirm  = 'Passwords do not match';
  return errors;
};
