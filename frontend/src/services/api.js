// src/services/api.js
import axios from 'axios';
import {API_ENDPOINTS} from "@/Routes.js";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const authService = {
    login: async (credentials) => {
        const response = await api.post(API_ENDPOINTS.LOGIN, credentials);
        return response.data;
    },

    register: async (userData) => {
        const response = await api.post(API_ENDPOINTS.REGISTER, userData);
        return response.data;
    }
};

export default api;