import API from './api';

export const createOrder = async (orderData) => {
  const { data } = await API.post('/orders', orderData);
  return data.data || data;
};

export const getMyOrders = async () => {
  const { data } = await API.get('/orders/myorders');
  return data.data || data;
};

export const getOrderById = async (id) => {
  const { data } = await API.get(`/orders/${id}`);
  return data.data || data;
};

export const getAllOrders = async () => {
  const { data } = await API.get('/orders');
  return data.data || data;
};

export const updateOrderStatus = async (id, status) => {
  const { data } = await API.put(`/orders/${id}/status`, { status });
  return data.data || data;
};
