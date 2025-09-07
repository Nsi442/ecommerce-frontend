import api from './api';

export const orderService = {
  checkout: async (cartItems) => {
    const items = cartItems.map(item => ({
      productId: item.product.id,
      quantity: item.quantity,
    }));
    const response = await api.post('/orders/checkout', { items });
    return response.data;
  },

  getOrderHistory: async () => {
    const response = await api.get('/orders');
    return response.data;
  },
};