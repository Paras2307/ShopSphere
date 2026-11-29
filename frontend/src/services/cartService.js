import API from './api';

export const getCart = async () => {
  try {
    const { data } = await API.get('/cart');
    return data.data || data;
  } catch (error) {
    const localCart = localStorage.getItem('cartItems');
    return localCart ? JSON.parse(localCart) : [];
  }
};

export const syncCart = async (cartItems) => {
  try {
    const { data } = await API.post('/cart/sync', { cartItems });
    return data.data || data;
  } catch (error) {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    return cartItems;
  }
};
