import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Получить новости
export const fetchNews = async (filters = {}) => {
    try {
        const response = await api.get('/api/news', {
            params: {
                date: filters.date || '',
                topic: filters.topic || '',
                limit: filters.limit || 10,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Ошибка при получении новостей:', error);
        throw error;
    }
};

// Поиск по запросу
export const searchNews = async (query) => {
    try {
        const response = await api.post('/api/search', {
            query: query,
        });
        return response.data;
    } catch (error) {
        console.error('Ошибка при поиске:', error);
        throw error;
    }
};

// Получить связанные новости по узлу
export const fetchRelatedNews = async (nodeName) => {
    try {
        const response = await api.get(`/api/news/related`, {
            params: {
                entity: nodeName,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Ошибка при получении связанных новостей:', error);
        throw error;
    }
};

// Получить граф связей
export const fetchGraphData = async () => {
    try {
        const response = await api.get('/api/graph');
        return response.data;
    } catch (error) {
        console.error('Ошибка при получении графа:', error);
        throw error;
    }
};

// Получить ответ от AI (RAG)
export const getAIAnswer = async (query) => {
    try {
        const response = await api.post('/api/rag/answer', {
            query: query,
        });
        return response.data;
    } catch (error) {
        console.error('Ошибка при получении ответа AI:', error);
        throw error;
    }
};

export default api;