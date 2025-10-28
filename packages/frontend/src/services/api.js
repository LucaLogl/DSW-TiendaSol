// src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const apiClient = {
    get(endpoint, params = {}) {
        const queryParams = new URLSearchParams();

        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                queryParams.append(key, value);
            }
        });

        const queryString = queryParams.toString();
        const url = `${API_BASE_URL}${endpoint}${queryString ? `?${queryString}` : ''}`;

        return fetch(url, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then(response => {
                if (!response.ok) {
                    return response.json()
                        .catch(() => ({}))
                        .then(errorData => {
                            throw new Error(errorData.message || `Error ${response.status}`);
                        });
                }
                return response.json();
            });
    },

    post(endpoint, data) {
        return fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
            .then(response => {
                if (!response.ok) {
                    return response.json()
                        .catch(() => ({}))
                        .then(errorData => {
                            throw new Error(errorData.message || `Error ${response.status}`);
                        });
                }
                return response.json();
            });
    }
};

export default apiClient;
