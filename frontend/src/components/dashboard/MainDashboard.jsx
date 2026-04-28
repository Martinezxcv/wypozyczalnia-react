import React from 'react';
import { useAuth } from '@/context/AuthContext';
import EmployeeView from './views/EmployeeView';
import ClientView from './views/ClientView';

const MainDashboard = () => {
    const { user } = useAuth();

    if (user?.role === 'Manager' || user?.role === 'Employee') {
        return <EmployeeView />;
    }

    return <ClientView />;
};

export default MainDashboard;