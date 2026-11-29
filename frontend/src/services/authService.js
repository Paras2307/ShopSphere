import API from './api';

export const loginUser = async (credentials) => {
  const { data } = await API.post('/auth/login', credentials);
  const userData = data.data || data;
  localStorage.setItem('userInfo', JSON.stringify(userData));
  return userData;
};

export const registerUser = async (userData) => {
  const { data } = await API.post('/auth/register', userData);
  const created = data.data || data;
  localStorage.setItem('userInfo', JSON.stringify(created));
  return created;
};

export const getUserProfile = async () => {
  const { data } = await API.get('/users/profile');
  return data.data || data;
};

export const updateUserProfile = async (userData) => {
  const { data } = await API.put('/users/profile', userData);
  const updated = data.data || data;
  const saved = localStorage.getItem('userInfo');
  const token = saved ? JSON.parse(saved).token : undefined;
  localStorage.setItem('userInfo', JSON.stringify({ ...updated, token }));
  return { ...updated, token };
};

export const logoutUser = async () => {
  try {
    await API.post('/auth/logout');
  } finally {
    localStorage.removeItem('userInfo');
  }
};
