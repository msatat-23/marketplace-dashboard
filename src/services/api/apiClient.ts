import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
    baseURL: API_URL,
    timeout: 60000,
    headers: {
        Accept: 'application/json',
    },
});

apiClient.interceptors.request.use(
    (config) => {

        const rawToken = localStorage.getItem("token");

        const token = rawToken ? JSON.parse(rawToken) : null;

        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // clear token, redirect to login, etc.
        }
        return Promise.reject(error);
    }
);