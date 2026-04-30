import api from './api';
import { API_ENDPOINTS } from "@/Routes.js";

export const productService = {
    getAll: async () => {
        const response = await api.get(API_ENDPOINTS.BROWSE_PRODUCTS);
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`${API_ENDPOINTS.BROWSE_PRODUCTS}/${id}`);
        return response.data;
    }
};