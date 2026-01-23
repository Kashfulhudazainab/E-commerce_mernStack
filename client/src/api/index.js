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

export const getAllCommentsAdmin = () => api('/comments/admin');

export const getCommentsByProduct = (productId) => 
  api(`/comments/product/${productId}`);

// Must wrap commentData in a body object
export const postComment = (commentData) => 
  api('/comments', { method: 'POST', body: commentData });

// Must specify DELETE method
export const deleteComment = (id) => 
  api(`/comments/${id}`, { method: 'DELETE' });

// Must specify PUT method and wrap status in body
export const updateCommentStatus = (id, status) => 
  api(`/comments/${id}/status`, { method: 'PUT', body: { status } });

/**
 * ORDERS MANAGEMENT
 */

// 1. Create a new order (User)
export const createOrder = (orderData) => 
  api('/orders', { method: 'POST', body: orderData });

// 2. Fetch logged-in user's order history (User)
export const getMyOrders = () => 
  api('/orders/myorders');

// 3. Delete/Cancel an order if not shipped (User)
export const deleteOrder = (id) => 
  api(`/orders/${id}`, { method: 'DELETE' });

// 4. Get every order in the system (Admin)
export const getAllOrdersAdmin = () => 
  api('/orders/admin/all');

// 5. Update order status (Admin)
export const updateOrderStatus = (id, status) => 
  api(`/orders/${id}/status`, { method: 'PUT', body: { status } });

export default api;