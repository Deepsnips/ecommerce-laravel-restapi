import { defineStore } from 'pinia';
import api from '../axios';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: localStorage.getItem('token'),
        role: null
    }),
    actions: {
        async login(email, password) {
            const response = await api.post('/login', { email, password });
            this.token = response.data.access_token;
            this.user = response.data.user;
            this.role = response.data.user.role;
            localStorage.setItem('token', this.token);
        },
        async register(name, email, password, password_confirmation) {
            const response = await api.post('/register', {
                name, email, password, password_confirmation
            });
            this.token = response.data.access_token;
            this.user = response.data.user;
            this.role = response.data.user.role;
            localStorage.setItem('token', this.token);
        },
        async logout() {
            await api.post('/logout');
            this.user = null;
            this.token = null;
            this.role = null;
            localStorage.removeItem('token');
        },
        async fetchUser() {
            if (this.token) {
                try {
                    const response = await api.get('/user');
                    this.user = response.data;
                    this.role = response.data.role;
                } catch (error) {
                    this.logout();
                }
            }
        }
    }
});
