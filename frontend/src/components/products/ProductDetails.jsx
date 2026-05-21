import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService } from '@/services/productService';
import { cartService } from '@/services/cartService';
import styles from './ProductDetails.module.css';
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import { HiOutlineShoppingBag, HiOutlineInformationCircle } from "react-icons/hi";
import toast from "react-hot-toast";

const ProductDetails = () => {
    const { name } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isInCart, setIsInCart] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await productService.getByName(name);
                setProduct(data);
            } catch (err) {
                toast.error("Could not find this piece of gear.");
            } finally {
                setLoading(false);
            }
        };
        if (name) fetchDetails();
    }, [name]);

    useEffect(() => {
        const syncCart = async () => {
            if (!product) return;
            try {
                const cartItems = await cartService.getCart();
                const alreadyThere = cartItems.some(item =>
                    item.product?.name === product.name || item.name === product.name
                );
                setIsInCart(alreadyThere);
            } catch (err) {
                console.error("Failed to sync cart", err);
            }
        };

        syncCart();
    }, [product]);

    const handleAddToCart = async () => {
        if (isAdding || isInCart || !product?.available) return;

        setIsAdding(true);
        try {
            await cartService.addProduct(product.name);
            window.dispatchEvent(new Event('cartUpdated'));
            setIsInCart(true);
            toast.success(`${product.name} is now in your cart!`, {
                icon: <HiOutlineShoppingBag style={{ color: '#0066ff' }} />,
                duration: 3000
            });
        } catch (error) {
            if (error.response?.status === 409) {
                toast('This item is already in your cart', {
                    icon: <HiOutlineInformationCircle style={{ color: '#0066ff', fontSize: '1.25rem' }} />
                });
                setIsInCart(true);
            } else {
                toast.error(error.response?.data?.message || "Failed to add to cart");
            }
        } finally {
            setIsAdding(false);
        }
    };

    if (loading) return <div className={styles.loader}>Shredding through data...</div>;
    if (!product) return <div className={styles.error}>Gear not found.</div>;

    const imageUrl = `${import.meta.env.VITE_API_BASE_URL}/img/products/${product.imageFilepath?.split('/').pop()}`;

    return (
        <div className={styles.pageWrapper}>
            <button className={styles.backBtn} onClick={() => navigate(-1)}>
                ← Back to Gallery
            </button>

            <main className={styles.mainContent}>
                {/* Left: Image Section */}
                <section className={styles.imageGallery}>
                    <div className={styles.mainImageContainer}>
                        <img src={imageUrl} alt={product.name} crossOrigin="anonymous" />
                    </div>
                </section>

                {/* Right: Info Section */}
                <section className={styles.infoPanel}>
                    <div className={styles.breadcrumb}>
                        Products / {product.category?.name}
                    </div>

                    <h1 className={styles.title}>{product.name}</h1>
                    <p className={styles.brand}>{product.brand?.name || 'Pro Series'}</p>

                    <div className={styles.priceTag}>{product.price} zł</div>

                    <div className={styles.specsGrid}>
                        <div className={styles.specItem}>
                            <span>Size</span>
                            <strong>{product.size || 'N/A'}</strong>
                        </div>
                        <div className={styles.specItem}>
                            <span>Level</span>
                            <strong>{product.skillLevel?.name || 'All Levels'}</strong>
                        </div>
                        <div className={styles.specItem}>
                            <span>Weight</span>
                            <strong>{product.weight ? `${product.weight} kg` : 'N/A'}</strong>
                        </div>
                    </div>

                    <p className={styles.description}>
                        {product.description || "Engineered for maximum performance and durability in all conditions."}
                    </p>

                    <button
                        className={`${styles.ctaButton} ${isInCart ? styles.added : ''}`}
                        disabled={!product.available || isAdding || isInCart}
                        onClick={handleAddToCart}
                    >
                        {isAdding ? (
                            <span className={styles.spinner}></span>
                        ) : !product.available ? (
                            'Currently Rented'
                        ) : isInCart ? (
                            <>
                                <IoCheckmarkDoneSharp style={{ marginRight: '8px' }} />
                                Reserved in Cart
                            </>
                        ) : (
                            'Add to Cart'
                        )}
                    </button>
                </section>
            </main>
        </div>
    );
};

export default ProductDetails;