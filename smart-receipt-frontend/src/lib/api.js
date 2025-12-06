import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', 
});

// 👇 Naya Function: List mangwane ke liye
export const getReceipts = async () => {
    const response = await api.get('/receipts');
    return response.data;
};

export default api;