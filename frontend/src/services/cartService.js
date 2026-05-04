import api from './api';
import {API_ENDPOINTS} from "@/Routes.js";

export const cartService = {
    addProduct: async (productName) => {

        const response = await api.post(API_ENDPOINTS.ADD_PRODUCT_TO_CART, null, {
            params: { productName }
        });
        return response.data;
    },

    getCart: async () => {
        const response = await api.get(API_ENDPOINTS.GET_CART);
        return response.data;
    },

    deleteProduct: async (productName) => {
        const response = await api.delete(API_ENDPOINTS.DELETE_PRODUCT_FROM_CART, {
            params: { productName }
        });
        return response.data;
    },

    placeOrder: async (startDate, endDate) => {
        const response = await api.post(API_ENDPOINTS.PLACE_ORDER, null, {
            params: {
                rentalDateStart: startDate,
                rentalDateEnd: endDate
            }
        });
        return response.data;
    },

};