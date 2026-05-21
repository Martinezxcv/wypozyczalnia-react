import React, {useEffect, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';

import styles from './Login.module.css';
import loginBg from '@/assets/Snowboarder.jpg';
import logoImg from '@/assets/shredgear-logo.png'
import {authService} from "@/services/authService.js";
import {useAuth} from "@/context/AuthContext.jsx";
import {ROUTES} from "@/Routes.js";

const Login = () => {
    const {login, isAuthenticated} = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate(ROUTES.STORE.DASHBOARD, { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleLogin = async (event) => {
        event.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const data = await authService.login({ username, password });
            login(data.jwtToken)
        } catch (err) {
            const message = err.response?.data?.message || 'Login failed. Check your connection.';
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.mainWrapper}>
            <div className={styles.loginCard}>

                <div className={styles.imageColumn}>
                    <img src={loginBg} alt="Snowboarder jumping in the snow" />
                </div>

                <div className={styles.formColumn}>
                    <div className={styles.logoArea}>
                        <img src={logoImg} alt="ShredGear Logo" className={styles.mainLogo}/>
                    </div>
                    <p className={styles.subtitle}>Sign into your account</p>

                    {error && <div className={styles.errorMessage}>{error}</div>}

                    <form onSubmit={handleLogin} className={styles.loginForm}>

                        <div className={styles.inputGroup}>
                            <label htmlFor="username" className={styles.label}>Username</label>
                            <input
                                id="username"
                                type="text"
                                className={styles.inputField}
                                onChange={(e) => setUsername(e.target.value)}
                                value={username}
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password" className={styles.label}>Password</label>
                            <input
                                id="password"
                                type="password"
                                className={styles.inputField}
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className={styles.loginButton}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Signing in...' : 'Login'}
                        </button>
                    </form>

                    <div className={styles.secondaryLinks}>
                        <a href="#forgot" className={styles.forgotLink}>Forgot password?</a>
                        <span className={styles.registerText}>
              Don't have an account? <Link to={ROUTES.AUTH.REGISTER} className={styles.registerLink}>Register here</Link>
            </span>
                    </div>

                    <div className={styles.footerLinks}>
                        <a href="#terms">Terms of use</a>. <a href="#privacy">Privacy policy</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;