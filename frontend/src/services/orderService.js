import api from './api';
import {API_ENDPOINTS} from "@/Routes.js";

export const orderService = {
    getOrders: async (isStaff) => {
        const response = await api.get(API_ENDPOINTS.GET_ORDERS(isStaff));
        return response.data;
    },

    getOrderDetails: async (orderId) => {
        const response = await api.get(API_ENDPOINTS.GET_ORDER_DETAILS, { params: { orderId } });
        return response.data;
    },

    sendInvoice: async (orderId) => {
        return await api.get(API_ENDPOINTS.SEND_INVOICE, { params: { orderId } });
    },

    changeStatus: async (orderId, statusId) => {
        const response = await api.post(API_ENDPOINTS.CHANGE_ORDER_STATUS, {
            orderId,
            statusId
        });
        return response.data;
    }
};