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
    }
};