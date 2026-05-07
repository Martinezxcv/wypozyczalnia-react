export const ROUTES = {
    LOGIN: '/login',
    REGISTER: '/register',
    DASHBOARD: '/main',
    PRODUCTS: '/products',
    PRODUCT_DETAILS: '/products/:name',
    CART: '/cart',
    PROFILE: '/profile',
    FORGOT_PASSWORD: '/forgot-password',
    ORDERS: '/orders',
    ACCOUNT: '/account'
};

export const API_ENDPOINTS = {
    LOGIN: '/user/signin',
    REGISTER: '/user/signup',
    BROWSE_PRODUCTS: '/product',
    GET_CART: '/cart',
    ADD_PRODUCT_TO_CART: '/cart/addProduct',
    DELETE_PRODUCT_FROM_CART: '/cart/deleteProduct',
    CLEAR_CART: '/cart/clear',
    PLACE_ORDER: '/orders',
    PRODUCT_DETAILS: (name) => `/product/${encodeURIComponent(name)}`,
    GET_ORDERS: (isStaff) => isStaff ? '/orders/all' : '/orders',
    GET_ORDER_DETAILS: `/orders/details`,
    SEND_INVOICE: `/orders/invoice`,
    CHANGE_ORDER_STATUS: '/orders/changeOrderStatus',
    USER_INFO: '/user/info',
    UPDATE_USER: '/user/change',
    GET_ADDRESSES: '/address',
    ADD_ADDRESS: '/address/add',
    SET_DEFAULT_ADDRESS: '/address/setDefault',
};