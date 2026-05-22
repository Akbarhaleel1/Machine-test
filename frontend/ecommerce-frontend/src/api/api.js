const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const authHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
});

const jsonHeaders = () => ({ 'Content-Type': 'application/json' });

const handleResponse = async (res) => {
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
};

// Auth
export const loginUser = async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
};

export const registerUser = async (name, email, password) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify({ name, email, password }),
    });
    return handleResponse(res);
};

// User
export const getMe = async () => {
    const res = await fetch(`${API_BASE}/users/me`, { headers: authHeaders() });
    return handleResponse(res);
};

export const updateMe = async (data) => {
    const res = await fetch(`${API_BASE}/users/me`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(res);
};

// Products
export const getProducts = async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/products?${query}`);
    return handleResponse(res);
};

export const getProductBySlug = async (slug) => {
    const res = await fetch(`${API_BASE}/products/${slug}`);
    return handleResponse(res);
};

export const createProduct = async (data) => {
    const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(res);
};

export const updateProduct = async (id, data) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(res);
};

export const deleteProduct = async (id) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'DELETE',
        headers: authHeaders(),
    });
    return handleResponse(res);
};

// Orders
export const createOrder = async (data) => {
    const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(res);
};

export const getOrders = async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/orders?${query}`, { headers: authHeaders() });
    return handleResponse(res);
};

export const getOrderById = async (id) => {
    const res = await fetch(`${API_BASE}/orders/${id}`, { headers: authHeaders() });
    return handleResponse(res);
};
