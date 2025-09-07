import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
    const { currentUser, logout } = useAuth();
    const { getCartItemsCount } = useCart();
    const cartCount = getCartItemsCount();
    const [isMenuOpen, setIsMenuOpen] = useState(false); // State to manage mobile menu

    // Helper function to define NavLink classes
    const navLinkClass = ({ isActive }) => isActive ? 'nav-link active' : 'nav-link';
    
    // Close mobile menu when a link is clicked
    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar-glass sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2" onClick={handleLinkClick}>
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">S</span>
                        </div>
                        <span className="text-2xl font-bold text-gradient">ShopHub</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/" className={navLinkClass}>Home</NavLink>
                        <NavLink to="/products" className={navLinkClass}>Products</NavLink>
                        {currentUser && <NavLink to="/orders" className={navLinkClass}>My Orders</NavLink>}
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center space-x-4">
                        <Link to="/cart" className="relative p-2">
                            <svg className="w-7 h-7 text-gray-600 hover:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            {cartCount > 0 && <span className="cart-badge flex items-center justify-center w-5 h-5">{cartCount}</span>}
                        </Link>

                        {/* Login/Logout for Desktop */}
                        <div className="hidden md:flex items-center space-x-4">
                            {currentUser ? (
                                <>
                                    <span className="text-gray-700 font-medium">Hi, {currentUser.firstName}</span>
                                    <button onClick={logout} className="btn-modern">Logout</button>
                                </>
                            ) : (
                                <Link to="/login" className="btn-modern">Login</Link>
                            )}
                        </div>

                        {/* Mobile Menu Button (Hamburger) */}
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600">
                                {isMenuOpen ? (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden navbar-glass absolute top-20 left-0 w-full">
                    <div className="px-6 pt-2 pb-6 space-y-2">
                        <NavLink to="/" className={navLinkClass} onClick={handleLinkClick}>Home</NavLink>
                        <NavLink to="/products" className={navLinkClass} onClick={handleLinkClick}>Products</NavLink>
                        {currentUser && <NavLink to="/orders" className={navLinkClass} onClick={handleLinkClick}>My Orders</NavLink>}
                        <div className="border-t border-gray-200 pt-4 mt-2">
                            {currentUser ? (
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-700 font-medium">Hi, {currentUser.firstName}</span>
                                    <button onClick={() => { logout(); handleLinkClick(); }} className="btn-modern">Logout</button>
                                </div>
                            ) : (
                                <Link to="/login" className="btn-modern w-full text-center block" onClick={handleLinkClick}>Login</Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;