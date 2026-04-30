import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/login/Login.jsx';
import MainDashboard from './components/dashboard/MainDashboard.jsx';
import Register from "@/components/register/Register.jsx";
import ProtectedRoute from "@/components/ProtectedRoute.jsx";
import {ROUTES} from "@/Routes.js";
import MainLayout from "@/components/layouts/MainLayout.jsx";
import ProductPage from "@/components/products/ProductPage.jsx";

function App() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Navigate to={ROUTES.LOGIN} />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.REGISTER} element={<Register />} />

            {/* Private Routes */}
            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route path={ROUTES.DASHBOARD} element={<MainDashboard />} />
                    <Route path="/products" element={<ProductPage />} />
                    {/*<Route path="/orders" element={<Orders />} />*/}
                </Route>
            </Route>
        </Routes>
    );
}

export default App;