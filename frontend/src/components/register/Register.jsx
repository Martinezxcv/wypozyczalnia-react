import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Register.module.css';
import registerBg from '@/assets/Snowboarder.jpg';
import logoImg from '@/assets/shredgear-logo.png';
import { ROUTES } from "@/Routes.js";
import { authService } from "@/services/authService.js";
import { registerSchema } from "@/schemas/authSchema.js";
import toast from 'react-hot-toast';

const Register = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const originalStyle = window.getComputedStyle(document.body).overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = originalStyle;
        };
    }, []);

    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '',
        phone: '', username: '', password: ''
    });

    const [fieldErrors, setFieldErrors] = useState({});
    const [formError, setFormError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { id, value } = e.target;

        setFormData(prev => ({ ...prev, [id]: value }));

        const fieldSchema = registerSchema.shape[id] || registerSchema.shape[id.toLowerCase()];

        if (fieldSchema) {
            const result = fieldSchema.safeParse(value);
            setFieldErrors(prev => ({
                ...prev,
                [id]: result.success ? '' : result.error.issues[0].message
            }));
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setFormError('');

        const validationPayload = {
            firstname: formData.firstName,
            lastname: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            username: formData.username,
            password: formData.password
        };

        const result = registerSchema.safeParse(validationPayload);

        if (!result.success) {
            const newErrors = {};
            result.error.issues.forEach((issue) => {
                const formFieldKey = issue.path[0] === 'firstname' ? 'firstName' :
                    issue.path[0] === 'lastname' ? 'lastName' : issue.path[0];
                newErrors[formFieldKey] = issue.message;
            });
            setFieldErrors(newErrors);
            toast.error("Please correct the highlighted fields.");
            return;
        }

        setIsLoading(true);
        try {
            await authService.register(validationPayload);
            toast.success('Registration successful! Welcome to ShredGear.');
            navigate(ROUTES.AUTH.LOGIN);
        } catch (err) {
            const backendData = err.response?.data;
            const message = (typeof backendData === 'object' ? backendData.message : backendData)
                || 'Registration failed. Please try again.';
            setFormError(message);
        } finally {
            setIsLoading(false);
        }
    };

    const renderInput = (id, placeholder, type = "text") => (
        <div className={styles.inputGroup}>
            <input
                id={id}
                type={type}
                placeholder={placeholder}
                onChange={handleChange}
                value={formData[id]}
                required
                className={`${styles.inputField} ${fieldErrors[id] ? styles.inputError : ''}`}
            />
            {fieldErrors[id] && <span className={styles.errorText}>{fieldErrors[id]}</span>}
        </div>
    );

    return (
        <div className={styles.mainWrapper}>
            <div className={`${styles.loginCard} ${styles.registerCard}`}>
                <div className={styles.imageColumn}>
                    <img src={registerBg} alt="Snowboarder" />
                </div>

                <div className={styles.formColumn}>
                    <div className={styles.logoArea}>
                        <img src={logoImg} alt="Logo" className={styles.mainLogo} />
                    </div>

                    {formError && <div className={styles.errorMessage}>{formError}</div>}

                    <form onSubmit={handleRegister} className={styles.loginForm}>
                        <div className={styles.row}>
                            {renderInput('firstName', 'First Name')}
                            {renderInput('lastName', 'Last Name')}
                        </div>
                        {renderInput('email', 'Email', 'email')}
                        {renderInput('phone', 'Phone (9 digits)')}
                        {renderInput('username', 'Username')}
                        {renderInput('password', 'Password', 'password')}

                        <button type="submit" className={styles.loginButton} disabled={isLoading}>
                            {isLoading ? 'Creating Account...' : 'Register'}
                        </button>
                    </form>

                    <p className={styles.registerText}>
                        Already have an account? <Link to={ROUTES.AUTH.LOGIN} className={styles.registerLink}>Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;