import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService } from '@/services/productService.js';
import { HiOutlineArrowLeft, HiOutlineSave } from 'react-icons/hi';
import toast from 'react-hot-toast';
import styles from './ProductForm.module.css';
import { ROUTES } from "@/Routes.js"; // Ensure this is imported

const GearManagement = () => {
    const { name } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!name;

    const categories = [
        "Racing",
        "Freestyle",
        "All-Mountain",
        "Freeride",
        "Cross Country",
        "Powder",
        "Big-Mountain"
    ];
    const skillLevels = ["Beginner", "Intermediate", "Advanced", "Expert"];
    const equipmentTypes = ["Ski", "Snowboard", "Helmet"];

    const [formData, setFormData] = useState({
        id: '',
        name: '',
        brand: '',
        model: '',
        price: '',
        description: '',
        size: '',
        weight: '',
        imageFilepath: '',
        categoryName: '',
        skillLevelName: '',
        equipmentTypeName: '',
        available: true
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            const fetchProduct = async () => {
                try {
                    const data = await productService.getByName(name);
                    setFormData({

                        id: data.id || data.productId || '',
                        name: data.name || '',
                        brand: data.brand || '',
                        model: data.model || '',
                        price: data.price || '',
                        description: data.description || '',
                        size: data.size || '',
                        weight: data.weight || '',
                        imageFilepath: data.imageFilepath || '',
                        // Ensure these match your hardcoded arrays EXACTLY
                        categoryName: data.category?.name || '',
                        skillLevelName: data.skillLevel?.name || '',
                        equipmentTypeName: data.equipmentType?.name || '',
                        available: data.available ?? true
                    });
                } catch (err) {
                    toast.error("Error fetching gear details");
                    navigate(ROUTES.MANAGEMENT.DASHBOARD);
                }
            };
            fetchProduct();
        }
    }, [name, isEditMode, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const requestPayload = {
            productDTO: {
                productId: Number(formData.id),
                name: formData.name,
                brand: formData.brand, // Add this line
                model: formData.model, // Add this line
                price: formData.price,
                description: formData.description,
                size: formData.size,
                weight: formData.weight,
                imageFilepath: formData.imageFilepath,
                available: formData.available
            },
            categoryName: formData.categoryName,
            skillLevelName: formData.skillLevelName,
            equipmentTypeName: formData.equipmentTypeName
        };

        try {
            if (isEditMode) {
                await productService.update(requestPayload);
                toast.success("Gear updated!");
            } else {
                await productService.create(requestPayload);
                toast.success("New gear added!");
            }
            navigate(ROUTES.MANAGEMENT.DASHBOARD);
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button onClick={() => navigate(ROUTES.MANAGEMENT.DASHBOARD)} className={styles.backBtn}>
                    <HiOutlineArrowLeft /> Back to Management
                </button>
                <h1>
                    {isEditMode && name !== ":name" ? `Editing: ${name}` : 'Add New Equipment'}
                </h1>
            </header>

            <form onSubmit={handleSubmit} className={styles.infoCard}>
                <div className={styles.inputGroup}>
                    <label>Product Name</label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        required
                        disabled={isEditMode} // Usually better to prevent name changes in edit mode
                    />
                </div>
                <div className={styles.row}>
                    <div className={styles.inputGroup}>
                        <label>Brand</label>
                        <input
                            type="text"
                            value={formData.brand}
                            onChange={e => setFormData({...formData, brand: e.target.value})}
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Model</label>
                        <input
                            type="text"
                            value={formData.model}
                            onChange={e => setFormData({...formData, model: e.target.value})}
                            required
                        />
                    </div>
                </div>
                <div className={styles.row}>
                    <div className={styles.inputGroup}>
                        <label>Price (PLN)</label>
                        <input
                            type="number"
                            value={formData.price}
                            onChange={e => setFormData({...formData, price: e.target.value})}
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Image Filename</label>
                        <input
                            type="text"
                            value={formData.imageFilepath}
                            onChange={e => setFormData({...formData, imageFilepath: e.target.value})}
                        />
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.inputGroup}>
                        <label>Category</label>
                        <select
                            value={formData.categoryName}
                            onChange={e => setFormData({...formData, categoryName: e.target.value})}
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Equipment Type</label>
                        <select
                            value={formData.equipmentTypeName}
                            onChange={e => setFormData({...formData, equipmentTypeName: e.target.value})}
                            required
                        >
                            <option value="">Select Type</option>
                            {equipmentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.inputGroup}>
                        <label>Size</label>
                        <input
                            type="text"
                            value={formData.size}
                            onChange={e => setFormData({...formData, size: e.target.value})}
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label>Skill Level</label>
                        <select
                            value={formData.skillLevelName}
                            onChange={e => setFormData({...formData, skillLevelName: e.target.value})}
                            required
                        >
                            <option value="">Select Level</option>
                            {skillLevels.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label>Description</label>
                    <textarea
                        rows="4"
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                </div>

                <button type="submit" className={styles.saveBtn} disabled={loading}>
                    <HiOutlineSave/> {loading ? 'Saving...' : 'Save Equipment'}
                </button>
            </form>
        </div>
    );
};

export default GearManagement;