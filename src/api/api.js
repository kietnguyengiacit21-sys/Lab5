import axios from 'axios';

const api = axios.create({
  baseURL: 'https://kami-backend-5rs0.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

export default api;