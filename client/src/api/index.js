// Use an environment variable instead of a hardcoded string
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * CORE CLIENT UTILITY
 */
const api = async (endpoint, { body, ...customConfig } = {}) => {
  const token = localStorage.getItem('token');
  
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    method: customConfig.method || (body ? 'POST' : 'GET'),
    ...customConfig,
    headers: { ...headers, ...customConfig.headers },
  };

  if (body) config.body = JSON.stringify(body);

  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  
  if (response.status === 204) return true;

  const data = await response.json();
  if (response.ok) return data;
  
  throw new Error(data.message || 'Server Error');
};

/**
 * AUTHENTICATION (Route: /api/auth)
 */
export const loginUser = (credentials) => api('/auth/login', { body: credentials });
export const registerUser = (userData) => api('/auth/register', { body: userData });

/**
 * USERS MANAGEMENT (New Route: /api/users)
 */
export const getAllUsers = () => api('/users'); // No more manual fetch!

// Add this to your existing exports in api/index.js
export const deleteUser = (id) => api(`/users/${id}`, { method: 'DELETE' });
/**
 * PRODUCTS (JEWELRY)
 */


export const getProducts = () => api('/products');
export const getFeaturedProducts = () => api('/products/featured');
export const getProductById = (id) => api(`/products/${id}`);
export const addProduct = (formData) => api('/products', { method: 'POST', body: formData });
export const updateProduct = (id, data) => api(`/products/${id}`, { method: 'PUT', body: data });
export const removeProduct = (id) => api(`/products/${id}`, { method: 'DELETE' });
export const getCategoryStats = () => api('/products/categories/stats');
export const getCategoryPreviews = () => api('/products/categories/previews');
export const getRelatedProducts = (category, id) => 
  api(`/products/related?category=${category}&id=${id}`);

// Comment Endpoints
export const getCommentsByProduct = (productId) => api.get(`/comments/product/${productId}`);
export const postComment = (commentData) => api.post('/comments', commentData);
export const deleteComment = (id) => api.delete(`/comments/${id}`);

// Admin Comment Endpoints
export const getAllCommentsAdmin = () => api.get('/comments/admin');
export const updateCommentStatus = (id, status) => api.put(`/comments/${id}/status`, { status });

export default api;