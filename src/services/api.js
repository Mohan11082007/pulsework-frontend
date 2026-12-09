
import axios from 'axios';

const api = axios.create({
    baseURL: 'https://pulsework-backend-unwl.onrender.com/api/v1',
    withCredentials: true
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem('pulseworks_token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
