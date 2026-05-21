import React, { useState, useEffect } from 'react';
import { accountService } from '@/services/accountService';
import styles from './Account.module.css';
import toast from 'react-hot-toast';
import {
    HiOutlineUser, HiOutlineHome,
    HiOutlineEnvelope, HiOutlinePhone, HiOutlinePencilSquare
} from "react-icons/hi2";

const AccountSettings = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [userData, setUserData] = useState(null);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);

    const [profileForm, setProfileForm] = useState({ firstname: '', lastname: '', username:'', email: '', phone: '' });
    const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    const [addresses, setAddresses] = useState([]);
    const [addressForm, setAddressForm] = useState({ city: '', street: '', number: '', postalCode: '' });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [info, addrList] = await Promise.all([
                accountService.getUserInfo(),
                accountService.getAddresses()
            ]);
            setUserData(info);
            setAddresses(addrList);

            setProfileForm({
                firstname: info?.firstname || '',
                lastname: info?.lastname || '',
                username: info?.username || '',
                email: info?.email || '',
                phone: info?.phone || ''
            });
        } catch (err) {
            toast.error("Failed to load data");
        }
    };

    const handleProfileChange = (field, value) => {
        setProfileForm(prev => ({ ...prev, [field]: value }));
    };

    const handlePasswordChange = (field, value) => {
        setPasswordForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSetDefault = async (id) => {
        try {
            await accountService.setDefaultAddress(id);
            toast.success("Default address updated");
            loadData();
        } catch (err) {
            toast.error("Update failed");
        }
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();
        try {
            await accountService.addAddress(addressForm);
            toast.success("Address added");
            setAddressForm({ city: '', street: '', number: '', postalCode: '' });
            loadData();
        } catch (err) {
            toast.error("Failed to add address");
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            await accountService.updateUser(profileForm);
            toast.success("Profile updated successfully");
            setIsEditingProfile(false);
            loadData();
        } catch (err) {
            console.log(err);
            toast.error("Failed to update profile");
        }
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            return toast.error("Passwords do not match");
        }
        try {
            // await accountService.updatePassword(passwordForm);
            toast.success("Password changed!");
            setIsChangingPassword(false);
            setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            toast.error("Failed to change password");
        }
    };

    return (
        <div className={styles.settingsPage}>
            <div className={styles.container}>
                {/* Left Sidebar */}
                <aside className={styles.sidebar}>
                    <div className={styles.userIdentity}>
                        <div className={styles.avatarLarge}>
                            {userData?.firstname?.[0]?.toUpperCase()}{userData?.lastname?.[0]?.toUpperCase()}
                        </div>
                        <h3>{userData?.firstname} {userData?.lastname}</h3>
                        <span className={styles.roleTag}>{userData?.role || 'User'}</span>
                    </div>
                    <nav className={styles.sideNav}>
                        <button className={activeTab === 'profile' ? styles.active : ''} onClick={() => setActiveTab('profile')}>
                            <HiOutlineUser /> General
                        </button>
                        <button className={activeTab === 'addresses' ? styles.active : ''} onClick={() => setActiveTab('addresses')}>
                            <HiOutlineHome /> Addresses
                        </button>
                    </nav>
                </aside>

                {/* Main Content Area */}
                <main className={styles.content}>
                    {activeTab === 'profile' && (
                        <div className={styles.profileSection}>
                            <div className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h2>Personal Information</h2>
                                    {!isEditingProfile && (
                                        <button onClick={() => setIsEditingProfile(true)} className={styles.btnSecondary}>
                                            <HiOutlinePencilSquare /> Edit
                                        </button>
                                    )}
                                </div>

                                {isEditingProfile ? (
                                    <form onSubmit={handleProfileUpdate} className={styles.profileForm}>
                                        <div className={styles.formGrid}>
                                            <div className={styles.inputGroup}>
                                                <label>First Name</label>
                                                <input type="text" value={profileForm.firstname}
                                                       onChange={e => handleProfileChange('firstname', e.target.value)}
                                                       required/>
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label>Last Name</label>
                                                <input type="text" value={profileForm.lastname}
                                                       onChange={e => handleProfileChange('lastname', e.target.value)}
                                                       required/>
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label>Username</label>
                                                <input type="text" value={profileForm.username}
                                                       onChange={e => handleProfileChange('username', e.target.value)}
                                                       required/>
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label>Email Address</label>
                                                <input type="email" value={profileForm.email}
                                                       onChange={e => handleProfileChange('email', e.target.value)}
                                                       required/>
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label>Phone Number</label>
                                                <input type="text" value={profileForm.phone}
                                                       onChange={e => handleProfileChange('phone', e.target.value)}/>
                                            </div>
                                        </div>

                                        <div className={styles.formActionsUnder}>
                                            <button type="button" onClick={() => setIsEditingProfile(false)} className={styles.btnGhost}>
                                                Cancel
                                            </button>
                                            <button type="submit" className={styles.btnPrimary}>
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className={styles.infoDisplay}>
                                        <div className={styles.infoItem}><HiOutlineEnvelope/> {userData?.email}</div>
                                        <div className={styles.infoItem}>
                                            <HiOutlinePhone/> {userData?.phone || 'No phone provided'}</div>
                                    </div>
                                )}
                            </div>

                            {/* Password Block */}
                            <div className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h2>Security</h2>
                                </div>
                                {!isChangingPassword ? (
                                    <div className={styles.passwordSummary}>
                                        <p>Manage your account password to keep your data secure.</p>
                                        <button onClick={() => setIsChangingPassword(true)}
                                                className={styles.btnSecondary}>
                                            Change Password
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handlePasswordUpdate} className={styles.profileForm}>
                                        <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                            <label>New Password</label>
                                            <input
                                                type="password"
                                                placeholder="Min. 8 characters"
                                                value={passwordForm.newPassword}
                                                onChange={e => handlePasswordChange('newPassword', e.target.value)}
                                                required
                                            />
                                        </div>

                                        <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                            <label>Confirm New Password</label>
                                            <input
                                                type="password"
                                                value={passwordForm.confirmPassword}
                                                onChange={e => handlePasswordChange('confirmPassword', e.target.value)}
                                                required
                                            />
                                        </div>

                                        <div className={styles.formActionsRight}>
                                            <button type="button" onClick={() => setIsChangingPassword(false)}
                                                    className={styles.btnGhost}>
                                                Cancel
                                            </button>
                                            <button type="submit" className={styles.btnPrimary}>
                                                Update Password
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'addresses' && (
                        <div className={styles.addressSection}>
                            <div className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h2>My Addresses</h2>
                                </div>

                                <div className={styles.addressList}>
                                    {addresses.map(addr => (
                                        <div key={addr.addressId}
                                             className={`${styles.addressCard} ${addr.default ? styles.default : ''}`}>
                                            <div className={styles.addressInfo}>
                                                <HiOutlineHome className={styles.addressIcon}/>
                                                <div>
                                                    <div className={styles.addressHeaderRow}>
                                                    <p><strong>{addr.city}</strong></p>
                                                        {addr.default && <span className={styles.defaultBadge}>Default</span>}
                                                    </div>
                                                    <p>{addr.street} {addr.number}, {addr.postalCode}</p>
                                                </div>
                                            </div>
                                            <div className={styles.addressActions}>
                                                {!addr.default && (
                                                    <button onClick={() => handleSetDefault(addr.addressId)} className={styles.btnSecondary}>
                                                        Set as Default
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h2>Add New Address</h2>
                                </div>
                                <form onSubmit={handleAddAddress} className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>City</label>
                                        <input type="text" placeholder="e.g. Warsaw" value={addressForm.city} onChange={e => setAddressForm(prev => ({...prev, city: e.target.value}))} required/>
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Street</label>
                                        <input type="text" placeholder="e.g. Zwycięstwa" value={addressForm.street} onChange={e => setAddressForm(prev => ({...prev, street: e.target.value}))} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Number</label>
                                        <input type="text" placeholder="e.g. 44" value={addressForm.number} onChange={e => setAddressForm(prev => ({...prev, number: e.target.value}))} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Postal Code</label>
                                        <input type="text" placeholder="00-000" value={addressForm.postalCode} onChange={e => setAddressForm(prev => ({...prev, postalCode: e.target.value}))} required />
                                    </div>
                                    <div className={styles.fullWidth}>
                                        <button type="submit" className={styles.btnPrimary}>Save Address</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AccountSettings;