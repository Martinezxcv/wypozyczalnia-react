import api from './api';
import { API_ENDPOINTS } from "@/Routes.js";

export const accountService = {
    getUserInfo: async () => {
        const response = await api.get(API_ENDPOINTS.USER_INFO);
        return response.data;
    },

    updateUser: async (userData) => {
        const response = await api.put(API_ENDPOINTS.UPDATE_USER, userData);
        return response.data;
    },

    getAddresses: async () => {
        const response = await api.get(API_ENDPOINTS.GET_ADDRESSES);
        return response.data;
    },

    addAddress: async (addressDto) => {
        const response = await api.post(API_ENDPOINTS.ADD_ADDRESS, addressDto);
        return response.data;
    },

    setDefaultAddress: async (addressId) => {
        const params = new URLSearchParams();
        params.append('addressId', addressId);

        const response = await api.post(API_ENDPOINTS.SET_DEFAULT_ADDRESS, params, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        return response.data;
    }
};