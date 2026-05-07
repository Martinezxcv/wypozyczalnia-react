import React, { useState, useEffect } from 'react';
import { accountService } from '@/services/accountService';
import styles from './Account.module.css';
import toast from 'react-hot-toast';
import {
    HiOutlineUser, HiOutlineHome, HiOutlineLockClosed,
    HiOutlineEnvelope, HiOutlinePhone, HiOutlinePencilSquare
} from "react-icons/hi2";

const AccountSettings = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [userData, setUserData] = useState(null);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);

    // Form States
    const [profileForm, setProfileForm] = useState({ firstname: '', lastname: '', email: '', phone: '' });
    const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    const [addresses, setAddresses] = useState([]);
    const [addressForm, setAddressForm] = useState({ city: '', street: '', number: '', postalCode: '' });

    useEffect(() => { loadData(); }, []);


    const loadData = async () => {
        try {
            const [info, addrList] = await Promise.all([
                accountService.getUserInfo(),
                accountService.getAddresses()
            ]);
            setUserData(info);
            setAddresses(addrList);
            // ... fill your profile form
            console.log(addrList)
        } catch (err) {
            toast.error("Failed to load data");
        }
    };

    const handleSetDefault = async (id) => {
        try {
            await accountService.setDefaultAddress(id);
            toast.success("Default address updated");
            loadData(); // Refresh the list to move the badge
        } catch (err) {
            toast.error("Update failed");
        }
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();
        try {
            await accountService.addAddress(addressForm);
            toast.success("Address added");
            setAddressForm({ city: '', street: '', number: '', postalCode: '' }); // Reset form
            loadData(); // Refresh list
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
            toast.error("Failed to update profile");
        }
    };

    return (
        <div className={styles.settingsPage}>
            <div className={styles.container}>
                {/* Left Sidebar */}
                <aside className={styles.sidebar}>
                    <div className={styles.userIdentity}>
                        <div className={styles.avatarLarge}>
                            {userData?.firstname?.[0]}{userData?.lastname?.[0]}
                        </div>
                        <h3>{userData?.firstname} {userData?.lastname}</h3>
                        <span>{userData?.role || 'Customer'}</span>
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
                            {/* Profile Info Block */}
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
                                    <form onSubmit={handleProfileUpdate} className={styles.formGrid}>
                                        <div className={styles.inputGroup}>
                                            <label>First Name</label>
                                            <input type="text" value={profileForm.firstname} onChange={e => setProfileForm({...profileForm, firstname: e.target.value})} />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Last Name</label>
                                            <input type="text" value={profileForm.lastname} onChange={e => setProfileForm({...profileForm, lastname: e.target.value})} />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Email Address</label>
                                            <input type="email" value={profileForm.email} onChange={e => setProfileForm({...profileForm, email: e.target.value})} />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Phone Number</label>
                                            <input type="text" value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} />
                                        </div>
                                        <div className={styles.formActions}>
                                            <button type="submit" className={styles.btnPrimary}>Save Changes</button>
                                            <button type="button" onClick={() => setIsEditingProfile(false)} className={styles.btnGhost}>Cancel</button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className={styles.infoDisplay}>
                                        <div className={styles.infoItem}><HiOutlineEnvelope /> {userData?.email}</div>
                                        <div className={styles.infoItem}><HiOutlinePhone /> {userData?.phone || 'No phone provided'}</div>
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
                                        <button onClick={() => setIsChangingPassword(true)} className={styles.btnSecondary}>
                                            Change Password
                                        </button>
                                    </div>
                                ) : (
                                    <form className={styles.formGrid}>
                                        <div className={styles.fullWidth}>
                                            <label>New Password</label>
                                            <input type="password" placeholder="Min. 8 characters" />
                                        </div>
                                        <div className={styles.fullWidth}>
                                            <label>Confirm New Password</label>
                                            <input type="password" />
                                        </div>
                                        <div className={styles.formActions}>
                                            <button className={styles.btnPrimary}>Update Password</button>
                                            <button onClick={() => setIsChangingPassword(false)} className={styles.btnGhost}>Cancel</button>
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
                                                        {addr.default &&
                                                            <span className={styles.defaultBadge}>Default</span>}
                                                    </div>
                                                    <p>{addr.street} {addr.number}, {addr.postalCode}</p>
                                                </div>
                                            </div>
                                            <div className={styles.addressActions}>
                                                {!addr.default && (
                                                    <button onClick={() => handleSetDefault(addr.addressId)}
                                                            className={styles.btnSecondary}>
                                                        Set as Default
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Add New Address Form */}
                            <div className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h2>Add New Address</h2>
                                </div>
                                <form onSubmit={handleAddAddress} className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>City</label>
                                        <input type="text" placeholder="e.g. Warsaw" value={addressForm.city}
                                               onChange={e => setAddressForm({...addressForm, city: e.target.value})}
                                               required/>
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Street</label>
                                        <input type="text" placeholder="e.g. Zwycięstwa" value={addressForm.street} onChange={e => setAddressForm({...addressForm, street: e.target.value})} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Number</label>
                                        <input type="text" placeholder="e.g. 44" value={addressForm.number} onChange={e => setAddressForm({...addressForm, number: e.target.value})} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Postal Code</label>
                                        <input type="text" placeholder="00-000" value={addressForm.postalCode} onChange={e => setAddressForm({...addressForm, postalCode: e.target.value})} required />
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