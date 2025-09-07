import api from './api';

export const productService = {
  getProducts: async (category = null) => {
    const response = await api.get('/products', {
      params: category ? { category } : {},
    });
    return response.data;
  },

  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/products/categories');
    return response.data;
  },

  searchProducts: async (name) => {
    const response = await api.get('/products/search', {
      params: { name },
    });
    return response.data;
  },
};
