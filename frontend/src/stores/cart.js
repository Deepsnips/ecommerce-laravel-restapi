import { defineStore } from 'pinia';
import api from '../axios';

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: [],
        total: 0
    }),
    actions: {
        async fetchCart() {
            try {
                const response = await api.get('/cart');
                this.items = response.data.items || [];
                this.calculateTotal();
            } catch (error) {
                this.items = [];
            }
        },
        async addToCart(productId, quantity = 1) {
            const response = await api.post('/cart/add', { product_id: productId, quantity });
            this.items = response.data.items;
            this.calculateTotal();
        },
        async updateQuantity(cartItemId, quantity) {
            await api.put(`/cart/${cartItemId}`, { quantity });
            await this.fetchCart();
        },
        async removeFromCart(cartItemId) {
            await api.delete(`/cart/${cartItemId}`);
            await this.fetchCart();
        },
        calculateTotal() {
            this.total = this.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        }
    }
});
