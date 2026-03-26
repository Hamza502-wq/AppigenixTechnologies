const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
    // Contact form submission
    static async submitContact(formData) {
        try {
            const response = await fetch(`${API_BASE_URL}/contacts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            return await response.json();
        } catch (error) {
            console.error('Contact submission error:', error);
            throw error;
        }
    }

    // Get all services
    static async getServices() {
        try {
            const response = await fetch(`${API_BASE_URL}/services`);
            return await response.json();
        } catch (error) {
            console.error('Get services error:', error);
            throw error;
        }
    }

    // User authentication
    static async login(email, password) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                // Store token in localStorage
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
            }

            return data;
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    }

    // Get current user
    static async getCurrentUser() {
        try {
            const token = localStorage.getItem('token');

            if (!token) {
                return null;
            }

            const response = await fetch(`${API_BASE_URL}/auth/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            return await response.json();
        } catch (error) {
            console.error('Get user error:', error);
            return null;
        }
    }

    // Check if user is authenticated
    static isAuthenticated() {
        return !!localStorage.getItem('token');
    }

    // Logout
    static logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
    }
}

// Export for use in frontend
window.ApiService = ApiService;