import React, { useState, useEffect, useMemo } from 'react';
import { productService } from '@/services/productService.js'
import ProductCard from './ProductCard';
import styles from './ProductPage.module.css';
import {cartService} from "@/services/cartService.js";

const ITEMS_PER_PAGE = 6;

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [absoluteMaxPrice, setAbsoluteMaxPrice] = useState(500);
    const [cartItems, setCartItems] = useState([]);
    const [filters, setFilters] = useState({
        equipmentType: 'All',
        category: 'All',
        skillLevel: 'All',
        size: 'All',
        maxPrice: 500,

    });

    useEffect(() => {
        const loadData = async () => {
            const productData = await productService.getAll();
            setProducts(productData);

            try {
                const cartData = await cartService.getCart();
                setCartItems(cartData);
            } catch (err) {
                console.log("User not logged in, cart empty.");
            }

            if (productData && productData.length > 0) {
                const highest = Math.max(...productData.map(p => p.price));
                setAbsoluteMaxPrice(highest);
                setFilters(prev => ({ ...prev, maxPrice: highest }));
            }
        };
        loadData();
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const typeMatch = filters.equipmentType === 'All' || p.equipmentType.name === filters.equipmentType;
            const catMatch = filters.category === 'All' || p.category.name === filters.category;
            const skillMatch = filters.skillLevel === 'All' || p.skillLevel.name === filters.skillLevel;
            const sizeMatch = filters.size === 'All' || p.size.name === filters.size;
            const priceMatch = p.price <= filters.maxPrice;

            return typeMatch && catMatch && skillMatch && sizeMatch && priceMatch;
        });
    }, [products, filters]);

    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    // Pagination Calculation
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const currentItems = filteredProducts.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleFilterChange = (e) => {
        const { name, value } = e.target;

        setFilters(prev => ({
            ...prev,
            [name]: name === 'maxPrice' ? parseFloat(value) : value
        }));
    };

    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.stickyFilters}>
                    <h3>Filters</h3>

                    <div className={styles.filterGroup}>
                        <label>Equipment</label>
                        <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange}>
                            <option value="All">All Types</option>
                            <option value="Snowboard">Snowboard</option>
                            <option value="Ski">Ski</option>
                            <option value="Helmet">Helmet</option>
                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label>Category</label>
                        <select name="category" value={filters.category} onChange={handleFilterChange}>
                            <option value="All">All Categories</option>
                            <option value="Racing">Racing</option>
                            <option value="Freestyle">Freestyle</option>
                            <option value="All-Mountain">All-Mountain</option>
                            <option value="Freeride">Freeride</option>
                            <option value="Cross Country">Cross Country</option>
                            <option value="All-Mountain-Freestyle">All-Mountain-Freestyle</option>
                            <option value="Powder">Powder</option>
                            <option value="Big-Mountain">Big-Mountain</option>

                        </select>
                    </div>

                    <div className={styles.filterGroup}>
                        <label>Size</label>
                        <select name="size" value={filters.size} onChange={handleFilterChange}>
                            <option value="All">Any Size</option>
                            <option value="S">S</option>
                            <option value="M">M</option>
                            <option value="L">L</option>
                            <option value="XL">XL</option>
                        </select>
                    </div>
                    <div className={styles.filterGroup}>
                        <label>Max Price: <strong>{filters.maxPrice}zł</strong></label>
                        <input
                            type="range"
                            name="maxPrice"
                            min="0"
                            max={absoluteMaxPrice}
                            step="1"
                            value={filters.maxPrice}
                            onChange={handleFilterChange}
                            className={styles.priceSlider}
                        />
                        <div className={styles.priceLabels}>
                            <span>0zł</span>
                            <span>{absoluteMaxPrice}zł</span>
                        </div>
                    </div>
                </div>
            </aside>

            <main className={styles.mainContent}>
                <div className={styles.grid}>
                    {currentItems.map(product => (
                        <ProductCard
                            key={product.productId}
                            product={product}
                            isAlreadyInCart={cartItems.some(item => item.name === product.name)}
                        />
                    ))}
                </div>

                {totalPages > 1 && (
                    <div className={styles.pagination}>
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(p => p - 1)}
                        >
                            &laquo;
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i + 1}
                                className={currentPage === i + 1 ? styles.activePage : ''}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(p => p + 1)}
                        >
                            &raquo;
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ProductsPage;