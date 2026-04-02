// src/services/authService.js

import axios from 'axios';

// 🔥 CHANGE THIS if needed (same WiFi required)
const API = 'http://10.166.125.51:5000/api/auth';

// ✅ Common error handler
const handleError = (error) => {
  if (error.response && error.response.data) {
    throw new Error(error.response.data.message);
  } else {
    throw new Error("Network error. Check your server or IP.");
  }
};

// ✅ REGISTER
export const registerUser = async (name, email, password) => {
  try {
    const response = await axios.post(`${API}/register`, {
      name,
      email,
      password,
    });

    return response.data;

  } catch (error) {
    handleError(error);
  }
};

// ✅ LOGIN
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(`${API}/login`, {
      email,
      password,
    });

    return response.data;

  } catch (error) {
    handleError(error);
  }
};

// ✅ FORGOT PASSWORD (optional for now)
export const resetPassword = async (email) => {
  try {
    const response = await axios.post(`${API}/forgot-password`, {
      email,
    });

    return response.data;

  } catch (error) {
    handleError(error);
  }
};