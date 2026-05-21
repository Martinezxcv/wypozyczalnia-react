import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { cartService } from '@/services/cartService';
import styles from './Cart.module.css';
import {
    HiOutlineTrash,
    HiCalendar,
    HiOutlineShoppingBag,
    HiOutlineCheckCircle,
    HiOutlineExclamation
} from "react-icons/hi";
import toast from "react-hot-toast";

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(null);
    const [totalCost, setTotalCost] = useState(0);
    const [isOrdering, setIsOrdering] = useState(false);

    useEffect(() => {
        loadCart();
    }, []);

    useEffect(() => {
        calculateTotal();
    }, [cartItems, startDate, endDate]);

    const loadCart = async () => {
        try {
            const data = await cartService.getCart();
            setCartItems(data);
        } catch (err) { toast.error("Could not load your cart."); }
        finally { setLoading(false); }
    };

    const calculateTotal = () => {
        const productsPrice = cartItems.reduce((acc, item) => acc + (item.price || 0), 0);
        if (!startDate || !endDate) {
            setTotalCost(productsPrice);
            return;
        }
        const diffTime = Math.abs(endDate - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

        const month = startDate.getMonth();
        let multiplier = ([11, 0, 1].includes(month)) ? 2 : ([2, 3, 10].includes(month) ? 1.5 : 1);

        setTotalCost(productsPrice + (diffDays * 10 * multiplier));
    };

    const handleDelete = async (name) => {
        try {
            await cartService.deleteProduct(name);
            setCartItems(prev => prev.filter(i => i.name !== name));
            window.dispatchEvent(new Event('cartUpdated'));
            toast.success(`${name} removed`);
        } catch (err) {
            toast.error("Failed to remove item.");
        }
    };

    const handlePlaceOrder = async () => {
        if (!startDate || !endDate) {
            toast.error("Please select a return date on the calendar.", {
                icon: <HiOutlineExclamation style={{color: '#f59e0b'}}/>
            });
            return;
        }

        setIsOrdering(true);
        try {
            const startStr = startDate.toISOString().split('T')[0];
            const endStr = endDate.toISOString().split('T')[0];

            await cartService.placeOrder(startStr, endStr);

            toast.success('Order placed! Get ready for the slopes.', {
                duration: 5000,
                icon: <HiOutlineCheckCircle style={{ color: '#0066ff', fontSize: '1.5rem' }} />,
                style: {
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    padding: '16px',
                },
            });

            setCartItems([]);
            setEndDate(null);
            window.dispatchEvent(new Event('cartUpdated'));

        } catch (err) {
            const errorMsg = err.response?.data || "Failed to place order.";
            toast.error(errorMsg);
        } finally {
            setIsOrdering(false);
        }
    };

    if (loading) return <div className={styles.loader}>Loading...</div>;

    return (
        <div className={styles.cartPage}>
            <div className={styles.container}>
                <h1 className={styles.title}><HiOutlineShoppingBag /> Your Selection</h1>
                {cartItems.length === 0 ? (
                    <div className={styles.emptyCartCard}>
                        <p>Your equipment selection is empty. Head back to our inventory to choose gear!</p>
                    </div>
                ) : (
                    <div className={styles.mainGrid}>
                        {/* LEFT: Items List */}
                        <div className={styles.itemsSection}>
                            {cartItems.map((item) => (
                                <div key={item.name} className={styles.itemCard}>
                                    <div className={styles.imageWrapper}>
                                        <img
                                            src={`${import.meta.env.VITE_API_BASE_URL}/img/products/${item.imageFilepath?.split('/').pop()}`}
                                            alt={item.name}
                                            crossOrigin="anonymous"
                                        />
                                    </div>
                                    <div className={styles.itemInfo}>
                                        <h3>{item.name}</h3>
                                        <p>{item.price?.toFixed(2)} zł / day</p>
                                    </div>
                                    <button onClick={() => handleDelete(item.name)} className={styles.removeIconBtn}>
                                        <HiOutlineTrash/>
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* RIGHT: Summary & Calendar */}
                        <aside className={styles.summarySidebar}>
                            <div className={styles.stickyBox}>
                                <h3>Rental Details</h3>

                                <div className={styles.datePickerGroup}>
                                    <label><HiCalendar/> Pick-up & Return</label>
                                    <DatePicker
                                        selected={startDate}
                                        onChange={(dates) => {
                                            const [start, end] = dates;
                                            setStartDate(start);
                                            setEndDate(end);
                                        }}
                                        startDate={startDate}
                                        endDate={endDate}
                                        selectsRange
                                        inline
                                        minDate={new Date()}
                                    />
                                </div>

                                <div className={styles.costBreakdown}>
                                    <div className={styles.costRow}>
                                        <span>Estimated Total:</span>
                                        <span className={styles.totalPrice}>{totalCost.toFixed(2)} zł</span>
                                    </div>
                                    <button
                                        className={styles.checkoutBtn}
                                        onClick={handlePlaceOrder}
                                        disabled={!endDate || cartItems.length === 0 || isOrdering}
                                    >
                                        {isOrdering ? "Processing..." : "Checkout Now"}
                                    </button>
                                </div>
                            </div>
                        </aside>
                    </div>
                )
                }

            </div>
        </div>
    );
};

export default Cart;