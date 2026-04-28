import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/Routes';
import styles from './MainLayout.module.css';
import logoImg from '@/assets/shredgear-logo.png';

const MainLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate(ROUTES.LOGIN);
    };

    return (
        <div className={styles.dashboardContainer}>
            <nav className={styles.navbar}>
                <div className={styles.navLeft}>
                    <Link to={ROUTES.DASHBOARD}>
                        <img src={logoImg} alt="ShredGear" className={styles.navLogo}/>
                    </Link>
                </div>

                <div className={styles.navRight}>
                    <div className={styles.navLinks}>
                        <Link to={ROUTES.PRODUCTS} className={styles.navItem}>
                            Products
                        </Link>

                        {(user?.role === 'Manager' || user?.role === 'Employee') && (
                            <Link to="/management" className={styles.navItem}>
                                Management
                            </Link>
                        )}

                        <Link to="/orders" className={styles.navItem}>
                            Orders
                        </Link>

                        <div className={styles.accountWrapper}>
                            <div
                                className={styles.navItem}
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                style={{cursor: 'pointer'}}
                            >
                                Account ▾
                            </div>

                            {isMenuOpen && (
                                <div className={styles.dropdown}>
                                    <div className={styles.userInfo}>
                                        <strong>{user?.username}</strong>
                                        <span>{user?.role}</span>
                                    </div>
                                    <Link to="/profile" className={styles.dropdownItem}>My Profile</Link>
                                    <button onClick={handleLogout} className={styles.logoutBtn}>
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <main className={styles.content}>
                <Outlet/>
            </main>
        </div>
    );
};

export default MainLayout;