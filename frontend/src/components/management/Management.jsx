import React, { useState, useEffect, useMemo } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { productService } from '@/services/productService.js';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch } from 'react-icons/hi';
import toast from 'react-hot-toast';
import styles from './Management.module.css';
import { ROUTES } from "@/Routes.js";

const Management = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [absoluteMaxPrice, setAbsoluteMaxPrice] = useState(1000);

    const [filters, setFilters] = useState({
        search: '',
        equipmentType: 'All',
        category: 'All',
        skillLevel: 'All',
        maxPrice: 1000,
    });

    const loadInventory = async () => {
        setLoading(true);
        try {
            const data = await productService.getAll();
            setProducts(data);

            if (data && data.length > 0) {
                const highest = Math.max(...data.map(p => p.price));
                setAbsoluteMaxPrice(highest);
                setFilters(prev => ({ ...prev, maxPrice: prev.maxPrice > highest ? highest : prev.maxPrice }));
            }
        } catch (err) {
            toast.error("Failed to sync inventory");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadInventory();
    }, []);

    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: `You won't be able to revert the deletion of ${name}!`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#e53e3e', // Your red theme color
            cancelButtonColor: '#718096',
            confirmButtonText: 'Yes, delete it!'
        });

        if (result.isConfirmed) {
            try {
                await productService.delete(id);
                toast.success("Gear deleted");
                await loadInventory();
            } catch (err) {
                toast.error("Delete failed");
            }
        }
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: name === 'maxPrice' ? parseFloat(value) : value
        }));
    };

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const nameMatch = p.name.toLowerCase().includes(filters.search.toLowerCase());
            const typeMatch = filters.equipmentType === 'All' || p.equipmentType?.name === filters.equipmentType;
            const catMatch = filters.category === 'All' || p.category?.name === filters.category;
            const skillMatch = filters.skillLevel === 'All' || p.skillLevel?.name === filters.skillLevel;
            const priceMatch = p.price <= filters.maxPrice;
            return nameMatch && typeMatch && catMatch && skillMatch && priceMatch;
        });
    }, [products, filters]);

    if (loading) return <div className={styles.loader}>Accessing ShredGear Database...</div>;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Inventory Management</h1>
                    <p>Showing {filteredProducts.length} of {products.length} items</p>
                </div>
                <button className={styles.addBtn} onClick={() => navigate(ROUTES.MANAGEMENT.PRODUCT_FORM)}>
                    <HiOutlinePlus /> Add New Gear
                </button>
            </header>

            <section className={styles.filterBar}>
                <div className={styles.searchBox}>
                    <HiOutlineSearch />
                    <input name="search" placeholder="Search by name..." value={filters.search} onChange={handleFilterChange} />
                </div>
                <div className={styles.selectGroup}>
                    <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange}>
                        <option value="All">All Types</option>
                        <option value="Ski">Ski</option>
                        <option value="Snowboard">Snowboard</option>
                    </select>
                    <select name="category" value={filters.category} onChange={handleFilterChange}>
                        <option value="All">All Categories</option>
                        <option value="Racing">Racing</option>
                        <option value="Freestyle">Freestyle</option>
                    </select>
                </div>
                <div className={styles.priceRange}>
                    <label>Max: <strong>{filters.maxPrice}zł</strong></label>
                    <input type="range" name="maxPrice" min="0" max={absoluteMaxPrice} value={filters.maxPrice} onChange={handleFilterChange} />
                </div>
            </section>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th>Product Details</th>
                        <th>Type / Category</th>
                        <th>Status</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredProducts.length === 0 ? (
                        <tr>
                            <td colSpan="5" className={styles.emptyTableState}>
                                No gear items match your selected filter criteria.
                            </td>
                        </tr>
                    ) : (
                        filteredProducts.map(product => (
                            <tr key={product.productId}>
                                <td>
                                    <div className={styles.productInfo}>
                                        <strong>{product.name}</strong>
                                        <span className={styles.subText}>
                            {product.brand} {product.model}
                        </span>
                                    </div>
                                </td>
                                <td>{product.equipmentType?.name} / {product.category?.name}</td>
                                <td>
                    <span
                        className={`${styles.statusBadge} ${product.available ? styles.available : styles.unavailable}`}>
                        {product.available ? "Available" : "Unavailable"}
                    </span>
                                </td>
                                <td>{product.price} zł</td>
                                <td>
                                    <div className={styles.actionBtns}>
                                        <button className={styles.editBtn}
                                                onClick={() => navigate(`${ROUTES.MANAGEMENT.PRODUCT_FORM}/${product.name}`)}>
                                            <HiOutlinePencil/>
                                        </button>
                                        <button className={styles.deleteBtn}
                                                onClick={() => handleDelete(product.productId, product.name)}>
                                            <HiOutlineTrash/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Management;