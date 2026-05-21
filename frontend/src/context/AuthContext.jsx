import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const logout = useCallback(() => {
        localStorage.removeItem('jwtToken');
        setUser(null);
        setIsAuthenticated(false);
    }, []);

    const login = useCallback((token) => {
        if (!token) return false;

        try {
            localStorage.setItem('jwtToken', token);
            const decoded = jwtDecode(token);
            setUser({ username: decoded.sub, role: decoded.role });
            setIsAuthenticated(true);
            return true;
        } catch (error) {
            console.error("Failed to decode login token payload:", error);
            logout();
            return false;
        }
    }, [logout]);

    useEffect(() => {
        const token = localStorage.getItem('jwtToken');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                const currentTime = Date.now() / 1000;

                if (decoded.exp < currentTime) {
                    logout();
                } else {
                    setUser({ username: decoded.sub, role: decoded.role });
                    setIsAuthenticated(true);
                }
            } catch (error) {
                logout();
            }
        }
    }, [logout]);

    useEffect(() => {
        const handleAuthExpiry = () => {
            logout();
        };

        window.addEventListener('authExpired', handleAuthExpiry);
        return () => window.removeEventListener('authExpired', handleAuthExpiry);
    }, [logout]);

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);