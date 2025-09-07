import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const activeCategory = searchParams.get('category');

    useEffect(() => {
        const fetchProductsAndCategories = async () => {
            setLoading(true);
            try {
                const [productsData, categoriesData] = await Promise.all([
                    productService.getProducts(activeCategory),
                    productService.getCategories()
                ]);
                setProducts(productsData);
                setCategories(['All', ...categoriesData]);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProductsAndCategories();
    }, [activeCategory]);
    
    const handleCategoryClick = (category) => {
        setSearchParams(category === 'All' ? {} : { category });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold text-center text-gradient mb-8">Our Products</h1>
            <div className="flex justify-center flex-wrap gap-4 mb-8">
                {categories.map(category => (
                    <button 
                        key={category}
                        onClick={() => handleCategoryClick(category)}
                        className={`category-tab ${!activeCategory && category === 'All' || activeCategory === category ? 'active' : ''}`}
                    >
                        {category}
                    </button>
                ))}
            </div>
            {loading ? (
                <div className="flex justify-center items-center py-20"><div className="loading-spinner"></div></div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map(product => <ProductCard key={product.id} product={product} />)}
                </div>
            )}
        </div>
    );
};

export default ProductsPage;