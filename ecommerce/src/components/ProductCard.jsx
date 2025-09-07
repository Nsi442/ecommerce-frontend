import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [isAdding, setIsAdding] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const handleAddToCart = async (e) => {
        e.preventDefault();
        setIsAdding(true);
        
        // Add a small delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
        
        addToCart(product);
        setIsAdding(false);
    };

    return (
        <div 
            className="group relative bg-white/80 backdrop-blur-sm border border-white/50 shadow-xl rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Floating Badge */}
            <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg">
                    NEW
                </span>
            </div>

            {/* Wishlist Button */}
            <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 group/heart">
                <svg 
                    className={`w-5 h-5 transition-colors duration-300 ${isHovered ? 'text-red-500' : 'text-gray-400'} group-hover/heart:text-red-500`} 
                    fill={isHovered ? "currentColor" : "none"} 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </button>

            <Link to={`/products/${product.id}`} className="block">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
                    <img
                        src={product.imageUrl || 'https://placehold.co/400x400/e2e8f0/4a5568?text=No+Image'}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Quick View Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <button className="px-6 py-3 bg-white/90 backdrop-blur-sm text-gray-800 font-semibold rounded-full shadow-lg hover:bg-white hover:scale-105 transform transition-all duration-200">
                            Quick View
                        </button>
                    </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                    <div className="mb-3">
                        <span className="inline-block px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                            {product.category}
                        </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2">
                        {product.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                </svg>
                            ))}
                        </div>
                        <span className="text-sm text-gray-600">(4.5)</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                ${product.price.toFixed(2)}
                            </span>
                            <span className="text-sm text-gray-400 line-through ml-2">
                                ${(product.price * 1.2).toFixed(2)}
                            </span>
                        </div>
                        <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                            20% OFF
                        </span>
                    </div>
                </div>
            </Link>

            {/* Add to Cart Button */}
            <div className="p-6 pt-0">
                <button
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className="w-full relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                    <span className={`flex items-center justify-center gap-2 transition-all duration-300 ${isAdding ? 'opacity-0 transform -translate-y-4' : 'opacity-100'}`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add to Cart
                    </span>
                    
                    {/* Loading State */}
                    <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isAdding ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`}>
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Adding...
                        </div>
                    </span>
                    
                    {/* Success Ripple Effect */}
                    <span className="absolute inset-0 bg-white/20 rounded-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                </button>
            </div>

            {/* Floating Animation Elements */}
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-0 group-hover:opacity-70 transition-all duration-500 animate-bounce"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-0 group-hover:opacity-70 transition-all duration-700 animate-pulse"></div>
        </div>
    );
};

export default ProductCard;