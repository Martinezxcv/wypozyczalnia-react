import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/login/Login.jsx';
import MainDashboard from './components/dashboard/MainDashboard.jsx';
import Register from "@/components/register/Register.jsx";
import ProtectedRoute from "@/components/ProtectedRoute.jsx";
import {ROUTES} from "@/Routes.js";
import MainLayout from "@/components/layouts/MainLayout.jsx";
import ProductPage from "@/components/products/ProductPage.jsx";
import ProductDetails from "@/components/products/ProductDetails.jsx";
import Cart from "@/components/cart/Cart.jsx";
import {Toaster} from "react-hot-toast";
import Orders from "@/components/orders/Order.jsx";
import Account from "@/components/account/account.jsx";
import ProductManagement from "@/components/management/ProductForm.jsx";
import Management from "@/components/management/Management.jsx";
import AddProduct from "@/components/management/ProductForm.jsx";
import ProductForm from "@/components/management/ProductForm.jsx";

function App() {
    return (
        <>
            <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{
                    style: {
                        borderRadius: '10px',
                        background: '#333',
                        color: '#fff',
                    },
                }}
            />

            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Navigate to={ROUTES.AUTH.LOGIN} />} />
                <Route path={ROUTES.AUTH.LOGIN} element={<Login />} />
                <Route path={ROUTES.AUTH.REGISTER} element={<Register />} />

                {/* Private Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>
                        <Route path={ROUTES.STORE.DASHBOARD} element={<MainDashboard />} />
                        <Route path={ROUTES.STORE.PRODUCTS} element={<ProductPage />} />
                        <Route path={ROUTES.STORE.PRODUCT_DETAILS} element={<ProductDetails />} />
                        <Route path={ROUTES.STORE.CART} element={<Cart/>} />
                        <Route path={ROUTES.ACCOUNT.ORDERS} element={<Orders/>} />
                        <Route path={ROUTES.ACCOUNT.PROFILE} element={<Account/>} />
                        <Route path={ROUTES.MANAGEMENT.PRODUCT_FORM_PATTERN} element={<ProductForm/>} />
                        <Route path={ROUTES.MANAGEMENT.DASHBOARD} element={<Management/>} />
                    </Route>
                </Route>
            </Routes>
        </>
    );
}

export default App;