import React, { useState } from "react";
import { Link } from 'react-router-dom';
import ProductCard3 from './ProductCard3';
import { products1 } from './ProductsData1'
import './Women.css'
import SignUp from "./SignUp";
// استيراد الأيقونات
import { User, Heart, Settings, PlusCircle } from 'lucide-react';

function Maner({ user, setUser }) { // استقبال props
    const [isOpen, setIsOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [showSignUp, setShowSignUp] = useState(false);
    const [showProfileInfo, setShowProfileInfo] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setIsOpen(false);
    };

    const handleLoginSuccess = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        setShowSignUp(false);
    };

    return (
        <>
            <div>
                <button onClick={() => setIsOpen(true)} className="menu-trigger">Menu</button>

                <div className={`sidebar-nav ${isOpen ? 'open' : ''}`}>
                    <button className="close-btn" onClick={() => setIsOpen(false)}>close</button>

                    <ul className="nav-links">
                        {/* ملف العميل */}
                        {user && user.role === 'client' && (
                            <li className="profile-item" onClick={() => setShowProfileInfo(!showProfileInfo)}>
                                <User size={24} className="profile-icon-ui" />
                                <span className="profile-text">Profile</span>
                                {showProfileInfo && (
                                    <div className="profile-dropdown-info">
                                        <p>Welcome, <strong>{user.username}</strong></p>
                                        <div className="wishlist-link">
                                            <Heart size={16} color="red" /> Favorites
                                        </div>
                                        <button className="edit-btn">Edit My Info</button>
                                    </div>
                                )}
                            </li>
                        )}

                        <li><Link to='/Maner' onClick={() => setIsOpen(false)}>Women</Link></li>
                        <li><Link to='/Man' onClick={() => setIsOpen(false)}>Men</Link></li>
                        <li><Link to='/shop' onClick={() => setIsOpen(false)}>New collection</Link></li>

                        {/* لوحة الأدمن */}
                        {user && user.role === 'admin' && (
                            <li className="admin-section">
                                <p className="admin-label">Admin Dashboard</p>
                                <div className="admin-actions">
                                    <button><PlusCircle size={16} /> Add Product</button>
                                    <button><Settings size={16} /> Manage Shop</button>
                                </div>
                            </li>
                        )}

                        {!user ? (
                            <li onClick={() => setShowSignUp(true)} className="cursor-pointer">Sign In</li>
                        ) : (
                            <li onClick={handleLogout} className="logout-btn">Log Out</li>
                        )}
                    </ul>
                </div>

                <div className="bg-white min-h-screen font-sans text-[#1b1b1b]">
                    <div className="px-6 py-12 lg:px-16 text-center lg:text-right">
                        <h1 className="text-4xl mt-2 mb-4 font-serif italic tracking-wide">
                            Womens's Ready-to-Wear
                        </h1>
                        <p className="max-w-2xl lg:mr-0 lg:ml-auto text-sm text-gray-500 leading-relaxed">
                            between luxury and classic .between style and vibe
                        </p>
                    </div>

                    <div className="max-w-[1440px] mx-auto px-4 py-10 lg:px-12">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12">
                            {products1.map((item) => (
                                <ProductCard3 key={item.id} product={item} />
                            ))}
                        </div>
                    </div>

                    <div className="py-20 text-center border-t border-gray-50 mt-10">
                        <p className="text-[11px] uppercase tracking-widest text-gray-400">
                            © 2026 ABF BRANDING - ALL RIGHTS RESERVED
                        </p>
                    </div>
                </div>

                {showSignUp && (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
                        <div className="relative bg-white w-full max-w-4xl rounded-3xl p-8">
                            <SignUp 
                                onsuccess={handleLoginSuccess} 
                                onclose={() => setShowSignUp(false)} 
                            />
                            <button onClick={() => setShowSignUp(false)} className="absolute top-4 right-4 text-2xl">✕</button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
export default Maner;