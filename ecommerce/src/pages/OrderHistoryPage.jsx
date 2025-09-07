import React, { useState, useEffect } from 'react';
import { orderService } from '../services/orderService';

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [debugInfo, setDebugInfo] = useState(null); // Add debug info state

    useEffect(() => {
    const fetchOrders = async () => {
        try {
            // Fetch the raw data from your service
            let data = await orderService.getOrderHistory();

            // *** FIX STARTS HERE ***
            // Check if the data is a string; if so, parse it
            if (typeof data === 'string') {
                try {
                    data = JSON.parse(data);
                } catch (e) {
                    console.error("Failed to parse JSON from server:", e);
                    throw new Error("Received malformed data."); // Throw an error to be caught below
                }
            }
            // *** FIX ENDS HERE ***

            console.log('Orders data received:', data);
            console.log('Data type:', typeof data);
            console.log('Is array:', Array.isArray(data));
            
            setDebugInfo({
                raw: data,
                type: typeof data,
                isArray: Array.isArray(data),
                keys: data && typeof data === 'object' && !Array.isArray(data) ? Object.keys(data) : null
            });
            
            let ordersArray = [];
            
            if (Array.isArray(data)) {
                ordersArray = data;
            } else if (data && Array.isArray(data.orders)) {
                ordersArray = data.orders;
            } else if (data && Array.isArray(data.data)) {
                ordersArray = data.data;
            } else if (data && data.result && Array.isArray(data.result)) {
                ordersArray = data.result;
            } else {
                console.warn('Expected array but received:', typeof data, data);
                ordersArray = [];
            }
            
            console.log('Final orders array:', ordersArray);
            setOrders(ordersArray);
            
        } catch (error) {
            console.error("Error fetching order history:", error);
            setError(`Failed to load order history: ${error.message}`);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };
    fetchOrders();
}, []);
    const getStatusColor = (orderDate) => {
        const daysSinceOrder = Math.floor((new Date() - new Date(orderDate)) / (1000 * 60 * 60 * 24));
        if (daysSinceOrder <= 1) return 'bg-blue-100 text-blue-800';
        if (daysSinceOrder <= 7) return 'bg-green-100 text-green-800';
        return 'bg-gray-100 text-gray-800';
    };

    const getStatusText = (orderDate) => {
        const daysSinceOrder = Math.floor((new Date() - new Date(orderDate)) / (1000 * 60 * 60 * 24));
        if (daysSinceOrder <= 1) return 'Processing';
        if (daysSinceOrder <= 7) return 'Delivered';
        return 'Completed';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading your orders...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center p-8 max-w-2xl">
                    <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    
                    {/* Debug Information */}
                    {debugInfo && (
                        <div className="mt-6 p-4 bg-gray-100 rounded-lg text-left">
                            <h3 className="font-bold mb-2">Debug Info:</h3>
                            <pre className="text-xs text-gray-700 overflow-auto">
                                {JSON.stringify(debugInfo, null, 2)}
                            </pre>
                        </div>
                    )}
                    
                    <button 
                        onClick={() => window.location.reload()} 
                        className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors mt-4"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
                        Order History
                    </h1>
                    <p className="text-gray-600 text-lg">Track your purchases and view order details</p>
                </div>

                

                {!Array.isArray(orders) || orders.length === 0 ? (
                    // Empty State
                    <div className="text-center py-20">
                        <div className="max-w-md mx-auto">
                            <svg className="w-24 h-24 text-gray-300 mx-auto mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">No Orders Yet</h3>
                            <p className="text-gray-600 mb-8">
                                You haven't made any purchases yet. Start shopping to see your order history here!
                            </p>
                            {/* Show debug info in empty state too */}
                            {debugInfo && (
                                <div className="mb-6 p-3 bg-gray-100 rounded text-left text-sm">
                                    <p><strong>Debug:</strong> Found {orders.length} orders in processed data</p>
                                    <p><strong>Raw data type:</strong> {debugInfo.type}</p>
                                </div>
                            )}
                            <button 
                                onClick={() => window.location.href = '/products'}
                                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                            >
                                Start Shopping
                            </button>
                        </div>
                    </div>
                ) : (
                    // Orders List
                    <div className="space-y-6">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-gray-600">
                                <span className="font-semibold text-gray-800">{orders.length}</span> 
                                {orders.length === 1 ? ' order' : ' orders'} found
                            </p>
                        </div>

                        {orders.map((order, index) => (
                            <div key={order.id || index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
                                {/* Order Header */}
                                <div className="bg-gradient-to-r from-gray-50 to-blue-50 px-6 py-4 border-b border-gray-100">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <h2 className="text-lg font-bold text-gray-800">
                                                    Order #{order.id || 'N/A'}
                                                </h2>
                                                <p className="text-sm text-gray-500">
                                                    {order.orderDate || order.order_date ? 
                                                        formatDate(order.orderDate || order.order_date) : 
                                                        'Date not available'
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center space-x-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.orderDate || order.order_date)}`}>
                                                {getStatusText(order.orderDate || order.order_date)}
                                            </span>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-gray-800">
                                                    ${parseFloat(order.totalAmount || order.total_amount || 0).toFixed(2)}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {(order.orderItems || order.order_items || []).length} item{((order.orderItems || order.order_items || []).length !== 1) ? 's' : ''}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {(order.orderItems || order.order_items || []).map((item, itemIndex) => (
                                            <div key={item.id || itemIndex} className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                                                        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800">
                                                            {(item.product && item.product.name) || item.product_name || 'Product Name'}
                                                        </h4>
                                                        <p className="text-sm text-gray-600">
                                                            Quantity: {item.quantity || 1}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            Unit price: ${parseFloat(item.price || 0).toFixed(2)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-lg text-gray-800">
                                                        ${(parseFloat(item.price || 0) * (item.quantity || 1)).toFixed(2)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Order Actions */}
                                    <div className="mt-6 pt-4 border-t border-gray-100">
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <button 
                                                onClick={() => setSelectedOrder(selectedOrder === (order.id || index) ? null : (order.id || index))}
                                                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                                            >
                                                {selectedOrder === (order.id || index) ? 'Hide Details' : 'View Details'}
                                            </button>
                                            <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                                                Reorder Items
                                            </button>
                                            <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                                                Download Receipt
                                            </button>
                                        </div>
                                    </div>

                                    {/* Expanded Details */}
                                    {selectedOrder === (order.id || index) && (
                                        <div className="mt-6 pt-4 border-t border-gray-100 bg-blue-50 rounded-xl p-4">
                                            <h4 className="font-semibold text-gray-800 mb-3">Order Summary</h4>
                                            <div className="space-y-2 text-sm">
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Order ID:</span>
                                                    <span className="font-medium">#{order.id || 'N/A'}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Order Date:</span>
                                                    <span className="font-medium">
                                                        {order.orderDate || order.order_date ? 
                                                            formatDate(order.orderDate || order.order_date) : 
                                                            'Date not available'
                                                        }
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Total Items:</span>
                                                    <span className="font-medium">
                                                        {(order.orderItems || order.order_items || []).reduce((sum, item) => sum + (item.quantity || 1), 0)}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between border-t border-blue-200 pt-2">
                                                    <span className="text-gray-800 font-semibold">Total Amount:</span>
                                                    <span className="font-bold text-lg">
                                                        ${parseFloat(order.totalAmount || order.total_amount || 0).toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Back to Shopping */}
                {Array.isArray(orders) && orders.length > 0 && (
                    <div className="text-center mt-12">
                        <button 
                            onClick={() => window.location.href = '/products'}
                            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                        >
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistoryPage;