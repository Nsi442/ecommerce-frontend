import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [heroVisible, setHeroVisible] = useState(false);

    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                const products = await productService.getProducts();
                // We'll use more products now for the category backgrounds
                setFeaturedProducts(products.slice(0, 8));
            } catch (error) {
                console.error('Error fetching featured products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFeaturedProducts();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setHeroVisible(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        // This opening <div> was missing. React components must return a single root element.
        <div className="bg-gray-50 font-sans">
            
            {/* ===== Hero Section ===== */}
            {/* This opening <section> tag was missing. */}
            <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gray-900 text-white">
                
                {/* Floating Elements */}
                <div className="absolute top-20 left-20 w-20 h-20 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full blur-xl opacity-70 animate-pulse"></div>
                <div className="absolute top-40 right-32 w-32 h-32 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-xl opacity-50 animate-bounce" style={{animationDuration: '3s'}}></div>
                <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full blur-xl opacity-60 animate-pulse" style={{animationDelay: '1s'}}></div>
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <div className={`transform transition-all duration-1000 ease-out ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <div className="mb-6">
                            <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10 rounded-full text-white/90 text-sm font-medium mb-8">
                                ✨ Welcome to the future of shopping
                            </span>
                        </div>
                        
                        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-none">
                            Welcome to
                            <span className="block mt-4 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent animate-pulse">
                                ShopHub
                            </span>
                        </h1>
                        
                        <p className="text-lg sm:text-xl md:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
                            Discover premium products, unbeatable prices, and exceptional service.
                            <span className="block mt-2 text-purple-200">Your shopping journey starts here.</span>
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link 
                                to="/products" 
                                className="group relative px-8 sm:px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-base sm:text-lg rounded-2xl shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 border border-white/10 backdrop-blur-sm overflow-hidden w-full sm:w-auto"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                <span className="relative flex items-center justify-center gap-2">
                                    Shop Now
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                                </span>
                            </Link>
                            
                            <button className="px-6 sm:px-8 py-4 text-white font-semibold text-base sm:text-lg rounded-2xl border-2 border-white/20 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:border-white/40 w-full sm:w-auto">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>
                
                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                </div>

                {/* ===== NEW: SVG Wave Divider ===== */}
                <div className="absolute bottom-0 left-0 w-full h-24 text-gray-50">
                    <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
                        <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"></path>
                    </svg>
                </div>
            </section>

            {/* ===== Features Section ===== */}
            <section className="py-16 sm:py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature items remain the same */}
                         <div className="text-center group hover:scale-105 transition-transform duration-300">
                             <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-6 transition-transform duration-300 shadow-lg">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Free Shipping</h3>
                            <p className="text-gray-600">On all orders over $50</p>
                        </div>
                        <div className="text-center group hover:scale-105 transition-transform duration-300">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-6 transition-transform duration-300 shadow-lg">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Secure Payment</h3>
                            <p className="text-gray-600">100% secure transactions</p>
                        </div>
                        <div className="text-center group hover:scale-105 transition-transform duration-300">
                            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-6 transition-transform duration-300 shadow-lg">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">24/7 Support</h3>
                            <p className="text-gray-600">Always here to help</p>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* ===== NEW: Category Showcase Section ===== */}
            <section className="py-16 sm:py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800">Shop by Category</h2>
                        <p className="text-lg sm:text-xl text-gray-600 mt-4 max-w-2xl mx-auto">Explore our curated collections for every need and style.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {[
                            { name: 'Electronics', img: featuredProducts[0]?.imageUrl },
                            { name: 'Apparel', img: featuredProducts[1]?.imageUrl },
                            { name: 'Home Goods', img: featuredProducts[2]?.imageUrl }
                        ].map((cat, index) => (
                            <Link to="/products" key={index} className="group relative block h-72 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover">
                                <img src={cat.img || 'https://via.placeholder.com/400'} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>
                                <div className="relative h-full flex items-end p-6">
                                    <h3 className="text-2xl font-bold text-white tracking-wider">{cat.name}</h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== Featured Products Section ===== */}
            <section className="py-16 sm:py-20 px-4 bg-gradient-to-b from-purple-50 to-white">
                {/* Section remains the same */}
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 sm:mb-16">
                        <span className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-semibold mb-4">
                            Our Collection
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                                Featured Products
                            </span>
                        </h2>
                        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                            Handpicked favorites that our customers love most.
                        </p>
                    </div>
                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            {/* Loading spinner remains the same */}
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
                                {featuredProducts.slice(0, 6).map((product, index) => (
                                    <div 
                                        key={product.id} 
                                        className="opacity-0 animate-slideInUp"
                                        style={{ 
                                            animationDelay: `${index * 150}ms`,
                                            animationFillMode: 'forwards',
                                            animationDuration: '0.6s'
                                        }}
                                    >
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                            <div className="text-center">
                                <Link 
                                    to="/products" 
                                    className="inline-flex items-center gap-2 px-6 sm:px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-base sm:text-lg rounded-2xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                                >
                                    View All Products
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </section>
            
            {/* ===== NEW: Customer Testimonials Section ===== */}
            <section className="py-16 sm:py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800">What Our Customers Say</h2>
                        <p className="text-lg sm:text-xl text-gray-600 mt-4 max-w-2xl mx-auto">We're built on trust, and our customers' feedback proves it.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { quote: "Amazing quality and fast shipping! I'm a customer for life.", name: "Jessica M.", rating: 5 },
                            { quote: "The customer support was incredibly helpful. They guided me to the perfect product.", name: "David L.", rating: 5 },
                            { quote: "I was hesitant to shop online, but ShopHub made it a seamless and secure experience.", name: "Sarah K.", rating: 5 }
                        ].map((testimonial, index) => (
                             <div key={index} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover-lift">
                                <div className="flex items-center mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    ))}
                                </div>
                                <p className="text-gray-600 mb-6">"{testimonial.quote}"</p>
                                <p className="font-bold text-gray-800">{testimonial.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* ===== NEW: Newsletter Signup Section ===== */}
            <section className="py-16 sm:py-24 px-4 bg-gradient-to-r from-purple-600 to-blue-600">
                <div className="max-w-4xl mx-auto text-center">
                     <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Stay in the Loop</h2>
                     <p className="text-lg sm:text-xl text-purple-200 mt-4 mb-8">Join our newsletter to get exclusive deals, product updates, and more.</p>
                     <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                        <input 
                            type="email" 
                            placeholder="Enter your email" 
                            className="flex-grow px-6 py-4 rounded-xl border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all w-full" 
                        />
                        <button 
                            type="submit" 
                            className="px-8 py-4 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transform hover:scale-105 transition-all shadow-lg"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default HomePage;