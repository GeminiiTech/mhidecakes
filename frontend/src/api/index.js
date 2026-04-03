import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);
export const getMe = () => api.get('/auth/me');

// Products
export const getProducts = (params) => api.get('/products/', { params });
export const getProduct = (id) => api.get(`/products/${id}`);
export const getCategories = () => api.get('/products/categories/');

// Cart
export const getCart = () => api.get('/cart/');
export const addToCart = (data) => api.post('/cart/', data);
export const updateCartItem = (id, quantity) => api.put(`/cart/${id}?quantity=${quantity}`);
export const removeFromCart = (id) => api.delete(`/cart/${id}`);
export const clearCart = () => api.delete('/cart/');

// Orders
export const checkout = (data) => api.post('/orders/checkout', null, { params: data });
export const getOrders = () => api.get('/orders/');
export const getOrder = (id) => api.get(`/orders/${id}`);

// Reviews
export const getReviews = (productId) => api.get(`/reviews/${productId}`);
export const createReview = (data) => api.post('/reviews/', data);

// Admin
export const getDashboard = () => api.get('/admin/dashboard');
export const createProduct = (data) => api.post('/admin/products', data);
export const updateProduct = (id, data) => api.put(`/admin/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/admin/products/${id}`);
export const updateOrderStatus = (id, status) => api.put(`/admin/orders/${id}/status?status=${status}`);

export default api;
