import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const makeRequest = async (method, endpoint, data = null) => {
  try {
    const config = {
      method,
      url: endpoint,
    };

    if (data) {
      config.data = data;
    }

    const response = await api(config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Example API methods - add more as needed
export const apiService = {
  get: (endpoint) => makeRequest('GET', endpoint),
  post: (endpoint, data) => makeRequest('POST', endpoint, data),
  put: (endpoint, data) => makeRequest('PUT', endpoint, data),
  delete: (endpoint) => makeRequest('DELETE', endpoint),
};