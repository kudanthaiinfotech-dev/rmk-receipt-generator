import api from './api';

export const getDashboardStats = async () => {
  const { data } = await api.get('/dashboard/stats');
  return data;
};

export const createReceipt = async (payload) => {
  const { data } = await api.post('/receipts', payload);
  return data;
};

export const getReceipts = async (params = {}) => {
  const { data } = await api.get('/receipts', { params });
  return data;
};

export const getReceiptById = async (id) => {
  const { data } = await api.get(`/receipts/${id}`);
  return data;
};

export const updateReceipt = async (id, payload) => {
  const { data } = await api.put(`/receipts/${id}`, payload);
  return data;
};

export const deleteReceipt = async (id) => {
  const { data } = await api.delete(`/receipts/${id}`);
  return data;
};
