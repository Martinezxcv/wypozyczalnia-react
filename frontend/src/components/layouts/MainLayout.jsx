import React, {useEffect, useState} from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/Routes';
import styles from './MainLayout.module.css';
import logoImg from '@/assets/shredgear-logo.png';
import {cartService} from "@/services/cartService.js";

const MainLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    const handleLogout = () => {
        logout();
        navigate(ROUTES.AUTH.LOGIN);
    };

    useEffect(() => {
        const updateCartCount = async () => {
            try {
                const items = await cartService.getCart();
                setCartCount(items.length);
            } catch (err) {
                console.error("Cart sync failed", err);
            }
        };
        updateCartCount();

        window.addEventListener('cartUpdated', updateCartCount);
        return () => window.removeEventListener('cartUpdated', updateCartCount);
    }, []);

    return (
        <div className={styles.dashboardContainer}>
            <nav className={styles.navbar}>
                <div className={styles.navLeft}>
                    <Link to={ROUTES.STORE.DASHBOARD}>
                        <img src={logoImg} alt="ShredGear" className={styles.navLogo}/>
                    </Link>
                </div>

                <div className={styles.navRight}>
                    <div className={styles.navLinks}>
                        <Link to={ROUTES.STORE.PRODUCTS} className={styles.navItem}>
                            Products
                        </Link>

                        {(user?.role === 'Manager' || user?.role === 'Employee') && (
                            <Link to={ROUTES.MANAGEMENT.DASHBOARD} className={styles.navItem}>
                                Management
                            </Link>
                        )}

                        <Link to={ROUTES.ACCOUNT.ORDERS} className={styles.navItem}>
                            Orders
                        </Link>

                        <Link to={ROUTES.STORE.CART} className={styles.cartWrapper}>
                            Cart
                            {cartCount > 0 && (
                                <span className={styles.cartCountBadge}>{cartCount}</span>
                            )}
                        </Link>

                        <div
                            className={styles.accountWrapper}
                            onMouseEnter={() => setIsMenuOpen(true)}
                            onMouseLeave={() => setIsMenuOpen(false)}
                        >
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
                                    <Link
                                        to={ROUTES.ACCOUNT.PROFILE}
                                        className={styles.dropdownItem}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        My Profile
                                    </Link>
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