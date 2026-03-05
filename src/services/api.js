import axios from 'axios';

// Get API URL from env, default to localhost for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    timeout: 1000, // Fail fast if server is down for better UX
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to add the auth token to headers
api.interceptors.request.use(
    (config) => {
        // Check if token exists in localStorage (or any other state management)
        // Assuming backend sends back { success, token, ...userConfig } on login
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            const parsedUserInfo = JSON.parse(userInfo);
            if (parsedUserInfo.token) {
                config.headers.Authorization = `Bearer ${parsedUserInfo.token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

// Example specific API call functions
export const authAPI = {
    login: (email, password) => api.post('/auth/login', { email, password }),
    register: (userData) => api.post('/auth/register', userData),
};

export const productAPI = {
    getAll: (params) => api.get('/products', { params }),
    getById: (id) => api.get(`/products/${id}`),
    create: (data) => api.post('/products', data),
    delete: (id) => api.delete(`/products/${id}`),
    update: (id, data) => api.put(`/products/${id}`, data),
};

export const orderAPI = {
    create: (data) => api.post('/orders', data),
    getMyOrders: () => api.get('/orders/my-orders'),
    getFarmerOrders: () => api.get('/orders/farmer-orders'),
    updateStatus: (id, status) => api.put(`/orders/status/${id}`, { status }),
};

export const cartAPI = {
    get: () => api.get('/cart'),
    addItem: (productId, quantity) => api.post('/cart/add', { productId, quantity }),
    removeItem: (productId) => api.delete(`/cart/${productId}`),
    updateQuantity: (productId, quantity) => api.put(`/cart/${productId}`, { quantity }),
    clear: () => api.delete('/cart/clear'),
};

export const deliveryAPI = {
    getAssigned: () => api.get('/delivery/assigned'),
    updateStatus: (id, status) => api.put(`/delivery/update-status/${id}`, { status }),
};

export const adminAPI = {
    getUsers: () => api.get('/admin/users'),
    getStats: () => api.get('/admin/stats'),
};
