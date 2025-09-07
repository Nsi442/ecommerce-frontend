import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../contexts/CartContext';

const ProductDetailPage = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await productService.getProductById(id);
                setProduct(data);
            } catch (error) {
                console.error("Error fetching product:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="flex justify-center items-center py-20"><div className="loading-spinner"></div></div>;
    if (!product) return <div className="text-center py-20">Product not found.</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-12">
                <div className="card p-4">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded-xl" />
                </div>
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                    <p className="text-3xl font-bold text-purple-600 mb-6">${product.price.toFixed(2)}</p>
                    <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
                    <div className="flex items-center gap-4 mb-8">
                        <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))} className="form-input w-20 text-center" />
                        <button onClick={() => addToCart(product, quantity)} className="btn btn-primary flex-1">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
