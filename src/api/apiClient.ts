import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://api.escuelajs.co/api/v1',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a response interceptor to log API responses
apiClient.interceptors.response.use(
    (response) => {
        console.log(`[API Response] ${response.config.url}:`, response.data);
        return response;
    },
    (error) => {
        console.error(`[API Error] ${error.config?.url}:`, error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default apiClient;
