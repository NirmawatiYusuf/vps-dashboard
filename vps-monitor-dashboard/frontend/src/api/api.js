import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });
    return response.data;
};

export const getMetrics = async (token) => {
    const response = await axios.get(`${API_URL}/metrics`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};