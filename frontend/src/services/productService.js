import API from './api';

export const getProducts = async (params = {}) => {
  const { data } = await API.get('/products', { params });
  return {
    products: data.data || [],
    page: data.page || 1,
    pages: data.pages || 1,
    total: data.totalProducts ?? (data.data ? data.data.length : 0),
  };
};

export const getProductById = async (id) => {
  const { data } = await API.get(`/products/${id}`);
  return data.data || data;
};

export const getFeaturedProducts = async () => {
  const { data } = await API.get('/products', { params: { pageSize: 8 } });
  return data.data || [];
};

export const createProduct = async (productData) => {
  const isFormData = productData instanceof FormData;
  const { data } = await API.post('/products', productData, {
    headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
  });
  return data.data || data;
};

export const updateProduct = async (id, productData) => {
  const isFormData = productData instanceof FormData;
  const { data } = await API.put(`/products/${id}`, productData, {
    headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
  });
  return data.data || data;
};

export const deleteProduct = async (id) => {
  const { data } = await API.delete(`/products/${id}`);
  return data;
};

export const getCategories = async () => {
  const { data } = await API.get('/categories');
  return data.data || [];
};
