import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
});

export const getProducts = () => api.get('/products/');
export const createProduct = (product) => api.post('/products/', product);

export const getCustomers = () => api.get('/customers/');
export const createCustomer = (customer) => api.post('/customers/', customer);

export const getOrders = () => api.get('/orders/');
export const createOrder = (order) => api.post('/orders/', order);

export default api;
