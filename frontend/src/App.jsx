import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/login/Login.jsx';
import MainDashboard from './components/MainDashboard';
import Register from "@/components/register/Register.jsx";
import ProtectedRoute from "@/components/ProtectedRoute.jsx";
import {ROUTES} from "@/Routes.js";

function App() {
    return (
            <Routes>
                <Route path="/" element={<Navigate to={ROUTES.LOGIN}/>} />
                <Route path={ROUTES.LOGIN} element={<Login />} />
                <Route path={ROUTES.REGISTER} element={<Register />} />

                <Route element={<ProtectedRoute/>}>
                    <Route path={ROUTES.DASHBOARD} element={<MainDashboard />} />
                </Route>
            </Routes>
    );
}

export default App;