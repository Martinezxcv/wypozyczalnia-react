import React from 'react';

const MainDashboard = () => {
    const token = localStorage.getItem('jwtToken');

    return (
        <div>
            <h1>Welcome to the Dashboard</h1>
            <p>Your token: {token ? "Logged In" : "No token found"}</p>
            <button onClick={() => {
                localStorage.removeItem('jwtToken');
                window.location.href = '/login'; // Or use navigate('/login')
            }}>Logout</button>
        </div>
    );
};

export default MainDashboard;