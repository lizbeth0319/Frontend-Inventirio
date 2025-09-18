import axios from 'axios';
import { UseLoginStore } from '../stores/LoginStore.js'

const token = JSON.parse(localStorage.getItem('Login'))  || '';

export const apiClient = axios.create({
    //baseURL: 'http://localhost:4560/api',
    baseURL: 'https://mini-inventario-backend.onrender.com/inventario',
    headers: {
        "x-token": token.token
    }
});

// Interceptor: se ejecuta antes de cada petición
apiClient.interceptors.request.use((config) => {
    const loginStore = UseLoginStore ();
    if (loginStore.token) {
        config.headers["x-token"] = loginStore.token;
    }
    return config;
});