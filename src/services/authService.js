// src/services/authService.js
import axios from 'axios';

const apiBaseUrl = 'http://localhost:5000/api';

const getHeaders = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const register = async (data) => {
  const response = await axios.post(`${apiBaseUrl}/auth/register`, data);
  return response.data;
};

export const login = async (data) => {
  const response = await axios.post(`${apiBaseUrl}/auth/login`, data);
  localStorage.setItem('token', response.data.token);
  return response.data;
};

export const googleLogin = async (idToken, language) => {
  const response = await axios.post(`${apiBaseUrl}/auth/login/google`, { id_token: idToken, language });
  localStorage.setItem('token', response.data.token);
  return response.data;
};

export const requestOtp = async (email, language) => {
  const response = await axios.post(`${apiBaseUrl}/auth/login/otp/request`, { email, language });
  return response.data;
};

export const verifyOtp = async (userId, otp, language) => {
  const response = await axios.post(`${apiBaseUrl}/auth/login/otp/verify`, { user_id: userId, otp_code: otp, language });
  localStorage.setItem('token', response.data.token);
  return response.data;
};

export const updateProfile = async (userId, updates, language) => {
  const response = await axios.put(`${apiBaseUrl}/auth/profile`, { user_id: userId, ...updates, language }, getHeaders());
  return response.data;
};

// src/services/authService.js  (add at the bottom)

export const uploadProfileImage = async (file, userId, language = 'English') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('user_id', userId);
  formData.append('language', language);

  const response = await axios.post(
    `${apiBaseUrl}/auth/profile/image`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data;
};

export const requestPasswordReset = async (email, language = 'English') => {
  const response = await axios.post(`${apiBaseUrl}/auth/reset-password/request`, {
    email,
    language,
  });
  return response.data;
};

export const verifyPasswordReset = async (token, newPassword, language = 'English') => {
  const response = await axios.post(`${apiBaseUrl}/auth/reset-password/verify`, {
    token,
    new_password: newPassword,
    language,
  });
  return response.data;
};