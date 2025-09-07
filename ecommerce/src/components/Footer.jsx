import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white/50 backdrop-blur-sm mt-16">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="col-span-2 md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 mb-4">
                             <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">S</span>
                            </div>
                            <span className="text-2xl font-bold text-gradient">ShopHub</span>
                        </Link>
                        <p className="text-gray-500">Your one-stop shop for premium products.</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-800 tracking-wider uppercase">Shop</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/products" className="text-base text-gray-600 hover:text-purple-600">All Products</Link></li>
                            <li><Link to="/products?category=Electronics" className="text-base text-gray-600 hover:text-purple-600">Electronics</Link></li>
                            <li><Link to="/products?category=Clothing" className="text-base text-gray-600 hover:text-purple-600">Clothing</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-800 tracking-wider uppercase">Support</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-base text-gray-600 hover:text-purple-600">Contact Us</a></li>
                            <li><a href="#" className="text-base text-gray-600 hover:text-purple-600">FAQ</a></li>
                            <li><a href="#" className="text-base text-gray-600 hover:text-purple-600">Shipping</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-200 pt-8 text-center">
                    <p className="text-base text-gray-500">&copy; {new Date().getFullYear()} ShopHub. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;