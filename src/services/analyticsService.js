// src/services/analyticsService.js
import axios from 'axios';

const apiBaseUrl = 'http://localhost:5000/api';

export const getPlayCounts = async (startDate = null, endDate = null, language = 'English') => {
  try {
    const params = startDate && endDate 
      ? `?start_date=${startDate}&end_date=${endDate}&language=${language}`
      : `?language=${language}`;
    const response = await axios.get(`${apiBaseUrl}/analytics/play_counts${params}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    return response.data.data;
  } catch (error) {
    throw error.response?.data?.error || 'Failed to fetch play counts';
  }
};

export const getCategoryDistribution = async (language = 'English') => {
  try {
    const response = await axios.get(`${apiBaseUrl}/analytics/category_distribution?language=${language}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    return response.data.data;
  } catch (error) {
    throw error.response?.data?.error || 'Failed to fetch category data';
  }
};