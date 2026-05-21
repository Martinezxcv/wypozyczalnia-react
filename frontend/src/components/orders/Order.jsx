import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { orderService } from '@/services/orderService';
import styles from './Order.module.css';
import toast from 'react-hot-toast';
import {
    HiOutlineUser, HiOutlinePhone, HiOutlineMapPin,
    HiOutlineCalendar, HiOutlineBell, HiOutlineCurrencyDollar,
    HiOutlineEye,
    HiChevronLeft, HiChevronRight
} from "react-icons/hi2";
import { HiOutlinePaperAirplane } from "react-icons/hi2";
import { HiOutlineEyeOff } from "react-icons/hi";

// Declarative mapping to eliminate magic numbers and ease backend indexing coordination
const STATUS_IDS = {
    PROCESSING: 1,
    READY: 2,
    RENTED: 3,
    RETURNED: 4,
    REJECTED: 5,
    ACCEPTED: 6,
    CANCELED: 7
};

const Orders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const [orderDetails, setOrderDetails] = useState({});

    const [filterStatus, setFilterStatus] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 4;

    const isStaff = user?.role === 'Manager' || user?.role === 'Employee' || user?.role === 'Online Sales Representative';
    const statusOptions = ['All', 'Processing', 'Accepted', 'Ready', 'Rented', 'Returned', 'Rejected', 'Canceled'];

    const loadOrders = async () => {
        try {
            const data = await orderService.getOrders(isStaff);
            setOrders(data);
        } catch (err) {
            toast.error("Failed to load order history");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            loadOrders();
        }
    }, [user, isStaff]);

    const filteredOrders = useMemo(() => {
        if (filterStatus === 'All') return orders;
        return orders.filter(order =>
            order.orderStatus.status.toLowerCase() === filterStatus.toLowerCase()
        );
    }, [orders, filterStatus]);

    // Safety fallback: Reset navigation position indices back to index 1 on switch
    const handleFilterChange = (e) => {
        setFilterStatus(e.target.value);
        setCurrentPage(1);
    };

    const handleToggleDetails = async (orderId) => {
        if (expandedOrderId === orderId) {
            setExpandedOrderId(null);
            return;
        }
        if (!orderDetails[orderId]) {
            try {
                const data = await orderService.getOrderDetails(orderId);
                setOrderDetails(prev => ({ ...prev, [orderId]: data }));
            } catch (err) {
                toast.error("Could not fetch items for this order.");
                return;
            }
        }
        setExpandedOrderId(orderId);
    };

    const handleStatusChange = async (orderId, statusId) => {
        try {
            await orderService.changeStatus(orderId, statusId);
            toast.success("Order status updated!");
            await loadOrders();
        } catch (err) {
            toast.error("Failed to update status.");
        }
    };

    const getStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case 'accepted':
            case 'approved':
            case 'ready':
            case 'rented':
            case 'returned':
                return styles.statusGreen;
            case 'rejected':
            case 'canceled':
                return styles.statusRed;
            default:
                return styles.statusYellow;
        }
    };

    const handleSendInvoice = async (orderId) => {
        try {
            await orderService.sendInvoice(orderId);
            toast.success("Invoice sent successfully!");
        } catch (err) {
            toast.error("Error sending invoice.");
        }
    };

    const totalPages = Math.max(1, Math.ceil(filteredOrders.length / ordersPerPage));

    const paginatedOrders = useMemo(() => {
        const start = (currentPage - 1) * ordersPerPage;
        return filteredOrders.slice(start, start + ordersPerPage);
    }, [filteredOrders, currentPage]);

    if (loading) return <div className={styles.loader}>Loading orders...</div>;

    return (
        <div className={styles.container}>
            <header className={styles.pageHeader}>
                <h1 className={styles.pageTitle}>Orders History</h1>

                <div className={styles.filterSection}>
                    <span>Filter by Status:</span>
                    <select
                        value={filterStatus}
                        onChange={handleFilterChange}
                        className={styles.statusSelect}
                    >
                        {statusOptions.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>
            </header>

            <div className={styles.orderGrid}>
                {paginatedOrders.length === 0 ? (
                    <div className={styles.emptyOrdersCard}>
                        <p>No logged rental entries match your current status filter criteria.</p>
                    </div>
                ) : (
                    paginatedOrders.map(order => (
                        <div key={order.orderId} className={styles.orderCard}>
                            <div className={styles.cardMain}>
                                <div className={styles.header}>
                                    <h3><HiOutlineUser /> {order.cart.user.firstname} {order.cart.user.lastname}'s Order</h3>
                                    <p className={styles.contact}><HiOutlinePhone /> Client contact: {order.cart.user.phone}</p>
                                </div>

                                <div className={styles.infoLine}>
                                    <HiOutlineMapPin />
                                    <span>Address: {order.address.city}, {order.address.street} {order.address.number}</span>
                                </div>
                                <div className={styles.infoLine}>
                                    <HiOutlineCalendar />
                                    <span>Rental: {new Date(order.rentalDateStart).toLocaleDateString()} - {new Date(order.rentalDateEnd).toLocaleDateString()}</span>
                                </div>
                                <div className={styles.infoLine}>
                                    <HiOutlineBell />
                                    <span>
                                        Status: <span className={`${styles.statusBadge} ${getStatusClass(order.orderStatus.status)}`}>{order.orderStatus.status}</span>
                                    </span>
                                </div>
                                <div className={styles.infoLine}>
                                    <HiOutlineCurrencyDollar />
                                    <span>Cost: <strong>{order.totalCost.toFixed(2)} zł</strong></span>
                                </div>

                                <div className={styles.actionButtons}>
                                    <button onClick={() => handleToggleDetails(order.orderId)} className={styles.btnShow}>
                                        {expandedOrderId === order.orderId ? (
                                            <><HiOutlineEyeOff /> Hide</>
                                        ) : (
                                            <><HiOutlineEye /> Show details</>
                                        )}
                                    </button>

                                    <button onClick={() => handleSendInvoice(order.orderId)} className={styles.btnInvoice}>
                                        <HiOutlinePaperAirplane /> Send Invoice
                                    </button>

                                    {/* Client-specific Cancel */}
                                    {order.orderStatus.orderStatusId === STATUS_IDS.PROCESSING && !isStaff && (
                                        <button onClick={() => handleStatusChange(order.orderId, STATUS_IDS.CANCELED)}
                                                className={styles.btnCancel}>
                                            Cancel Order
                                        </button>
                                    )}

                                    {/* Staff-specific State Machine */}
                                    {isStaff && (
                                        <div className={styles.staffActions}>
                                            {order.orderStatus.orderStatusId === STATUS_IDS.PROCESSING && (
                                                <>
                                                    <button onClick={() => handleStatusChange(order.orderId, STATUS_IDS.ACCEPTED)}
                                                            className={styles.btnApprove}>Approve
                                                    </button>
                                                    <button onClick={() => handleStatusChange(order.orderId, STATUS_IDS.REJECTED)}
                                                            className={styles.btnReject}>Reject
                                                    </button>
                                                </>
                                            )}
                                            {order.orderStatus.orderStatusId === STATUS_IDS.ACCEPTED && (
                                                <button onClick={() => handleStatusChange(order.orderId, STATUS_IDS.READY)}
                                                        className={styles.btnReady}>Ready</button>
                                            )}
                                            {order.orderStatus.orderStatusId === STATUS_IDS.READY && (
                                                <button onClick={() => handleStatusChange(order.orderId, STATUS_IDS.RENTED)}
                                                        className={styles.btnRent}>Rent</button>
                                            )}
                                            {order.orderStatus.orderStatusId === STATUS_IDS.RENTED && (
                                                <button onClick={() => handleStatusChange(order.orderId, STATUS_IDS.RETURNED)}
                                                        className={styles.btnReturn}>Return</button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {expandedOrderId === order.orderId && orderDetails[order.orderId] && (
                                <div className={styles.detailsTray}>
                                    <h4>Items in this order:</h4>
                                    <div className={styles.productList}>
                                        {orderDetails[order.orderId].productsDTO.map((product, idx) => (
                                            <div key={`${product.name}-${idx}`} className={styles.productMiniCard}>
                                                <img
                                                    src={`${import.meta.env.VITE_API_BASE_URL}/img/products/${product.imageFilepath?.split('/').pop()}`}
                                                    alt={product.name}
                                                />
                                                <p>{product.name}</p>
                                                <span>{product.price} zł</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            <div className={styles.pagination}>
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
                    <HiChevronLeft />
                </button>
                <span>Page {currentPage} of {totalPages}</span>
                <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
                    <HiChevronRight />
                </button>
            </div>
        </div>
    );
};

export default Orders;