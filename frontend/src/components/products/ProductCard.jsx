import React, { useState } from 'react';
import { cartService } from '@/services/cartService';
import styles from './ProductCard.module.css';
import {HiOutlineShoppingCart} from "react-icons/hi";
import {IoCheckmarkDoneSharp} from "react-icons/io5";

const ProductCard = ({ product, isAlreadyInCart}) => {
    const [isAdding, setIsAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);
    const isInCart = isAlreadyInCart || justAdded;

    const handleAddToCart = async (e) => {
        e.stopPropagation();
        setIsAdding(true);

        try {
            await cartService.addProduct(product.name);
            setJustAdded(true);
        } catch (error) {
            if (error.response?.status === 409) {
                setJustAdded(true);
            } else {
                alert(error.response?.data?.message || "Error adding to cart");
            }
        } finally {
            setIsAdding(false);
        }
    };

    return (
        <div className={styles.info}>
            <div className={styles.imageWrapper}>
                <img
                    src={`${import.meta.env.VITE_API_BASE_URL}/img/products/${product.imageFilepath?.split('/').pop()}`}
                    alt={product.name}
                    crossOrigin="anonymous"
                />
                {!product.available && <div className={styles.outOfStock}>Rented</div>}
            </div>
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
                        onClick={handleAddToCart}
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
    );
};

export default ProductCard;