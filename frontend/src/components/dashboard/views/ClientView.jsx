import React from 'react';
import styles from './ClientView.module.css';

const ClientView = () => {
    return (
        <div className={styles.container}>
            {/* Hero Section */}
            <header className={styles.hero}>
                <div className={styles.heroText}>
                    <h1>Ready to hit the powder?</h1>
                    <p>Check out the latest gear and upcoming ShredEvents.</p>
                    <button className={styles.ctaBtn}>Browse New Arrivals</button>
                </div>
            </header>

            <div className={styles.dashboardGrid}>
                {/* Promotions Panel */}
                <section className={`${styles.panel} ${styles.promoPanel}`}>
                    <h3>Current Promotions</h3>
                    <div className={styles.promoContent}>
                        <div className={styles.badge}>SALE</div>
                        <h4>End of Season Clearance</h4>
                        <p>Up to 40% off on all 2025 bindings.</p>
                    </div>
                </section>

                {/* Recommendations */}
                <section className={styles.panel}>
                    <h3>Recommended for Your Style</h3>
                    <div className={styles.recomGrid}>
                        <div className={styles.miniCard}>Burton Custom</div>
                        <div className={styles.miniCard}>Lib Tech Orca</div>
                    </div>
                </section>

                {/* Events Panel */}
                <section className={`${styles.panel} ${styles.eventPanel}`}>
                    <h3>Upcoming Events</h3>
                    <ul>
                        <li>
                            <strong>Mar 12:</strong> ShredGear Night Session
                        </li>
                        <li>
                            <strong>Mar 20:</strong> Waxing Workshop (Free)
                        </li>
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default ClientView;