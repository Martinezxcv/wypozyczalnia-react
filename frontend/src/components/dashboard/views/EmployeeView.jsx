import React from 'react';
import styles from './EmployeeView.module.css';

const EmployeeView = () => {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Operations Dashboard</h1>
                <p>Monitor equipment rentals and manage ShredGear inventory.</p>
            </header>

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <span className={styles.label}>Active Rentals</span>
                    <span className={styles.value}>42</span>
                    <span className={styles.trendUp}>+12% from yesterday</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.label}>Pending Orders</span>
                    <span className={styles.value}>8</span>
                    <span className={styles.statusYellow}>Requires Action</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.label}>Items Overdue</span>
                    <span className={styles.value}>3</span>
                    <span className={styles.statusRed}>Critical</span>
                </div>
            </div>

            <div className={styles.mainGrid}>
                {/* Quick Actions */}
                <section className={styles.section}>
                    <h3>Quick Management</h3>
                    <div className={styles.buttonGrid}>
                        <button className={styles.actionBtn}>Add New Product</button>
                        <button className={styles.actionBtn}>Scan Return</button>
                        <button className={styles.actionBtnSecondary}>Generate Report</button>
                    </div>
                </section>

                {/* Inventory Overview */}
                <section className={styles.section}>
                    <h3>Inventory Health</h3>
                    <div className={styles.healthBarWrapper}>
                        <div className={styles.healthLabel}>
                            <span>Snowboards</span>
                            <span>85%</span>
                        </div>
                        <div className={styles.barContainer}>
                            <div className={styles.barFill} style={{ width: '85%' }}></div>
                        </div>
                    </div>
                    <div className={styles.healthBarWrapper}>
                        <div className={styles.healthLabel}>
                            <span>Boots & Bindings</span>
                            <span>40%</span>
                        </div>
                        <div className={styles.barContainer}>
                            <div className={styles.barFillLow} style={{ width: '40%' }}></div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default EmployeeView;