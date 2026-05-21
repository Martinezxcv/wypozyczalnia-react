import React, { useState } from 'react';
import {generatePath, useNavigate} from "react-router-dom";
import { cartService } from '@/services/cartService';
import styles from './ProductCard.module.css';
import {
    HiOutlineExclamationCircle,
    HiOutlineInformationCircle,
    HiOutlineShoppingBag,
    HiOutlineShoppingCart
} from "react-icons/hi";
import {IoCheckmarkDoneSharp} from "react-icons/io5";
import toast from "react-hot-toast";
import {ROUTES} from "@/Routes.js";

const ProductCard = ({ product, isAlreadyInCart}) => {
    const [isAdding, setIsAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);
    const isInCart = isAlreadyInCart || justAdded;
    const navigate = useNavigate();

    const handleCardClick = () => {
        const path = generatePath(ROUTES.STORE.PRODUCT_DETAILS, { name: product.name });
        navigate(path);
    };

    const handleAddToCart = async (e) => {
        e.stopPropagation();
        if(isAdding || isInCart) return;
        setIsAdding(true);

        try {
            await cartService.addProduct(product.name);
            toast.success(`${product.name} added to cart!`, {
                icon: <HiOutlineShoppingBag style={{ color: '#0066ff' }} />,
                duration: 3000
            });
            window.dispatchEvent(new Event('cartUpdated'))
            setJustAdded(true);
        } catch (error) {
            if (error.response?.status === 409) {
                toast('Already in your cart!', {
                    icon: <HiOutlineInformationCircle style={{ color: '#0066ff', fontSize: '1.25rem' }} />,
                    style: {
                        borderRadius: '10px',
                        background: '#f8fafc',
                        color: '#1e293b',
                    },
                });
                setJustAdded(true);
            } else {
                toast.error(error.response?.data || "Could not add to cart", {
                    icon: <HiOutlineExclamationCircle style={{ color: '#ef4444' }} />
                });
            }
        } finally {
            setIsAdding(false);
        }
    };

    return (
        <div className={styles.card} onClick={handleCardClick}>

            <div className={styles.imageWrapper}>
                <img
                    src={`${import.meta.env.VITE_API_BASE_URL}/img/products/${product.imageFilepath?.split('/').pop()}`}
                    alt={product.name}
                    crossOrigin="anonymous"
                />
                {!product.available && <div className={styles.outOfStock}>Rented</div>}
            </div>

            <div className={styles.info}>
                <span className={styles.brand}>brand {product.brand?.toLowerCase()}</span>
                <h4>{product.name}</h4>
                <p className={styles.specs}>
                    category {product.category?.name?.toLowerCase()} • size {product.size}
                </p>

                <div className={styles.footer}>
                    <span className={styles.price}>{product.price}zł <small>/ day</small></span>

                    {product.available && (
                        <button
                            className={isInCart ? styles.alreadyInCartBtn : styles.cartBtn}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(e);
                            }}
                            disabled={isAdding || isInCart}
                            title={isInCart ? "Already in cart" : "Add to cart"}
                        >
                            {isAdding ? (
                                <span className={styles.spinner}></span>
                            ) : isInCart ? (
                                <IoCheckmarkDoneSharp/>
                            ) : (
                                <HiOutlineShoppingCart/>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;