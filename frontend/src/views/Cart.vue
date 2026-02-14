<template>
  <div class="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
     <h1 class="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Shopping Cart</h1>

     <div v-if="cartStore.items.length === 0" class="mt-12">
        Your cart is empty. <router-link to="/" class="text-indigo-600">Go shopping</router-link>
     </div>

     <div v-else class="mt-12">
        <ul role="list" class="border-t border-b border-gray-200 divide-y divide-gray-200">
            <li v-for="item in cartStore.items" :key="item.id" class="flex py-6 sm:py-10">
                <div class="flex-shrink-0">
                    <img :src="item.product.image || 'https://via.placeholder.com/150'" :alt="item.product.name" class="w-24 h-24 rounded-md object-center object-cover sm:w-48 sm:h-48">
                </div>
                 <div class="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                    <div class="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                        <div>
                            <div class="flex justify-between">
                                <h3 class="text-sm">
                                    <a href="#" class="font-medium text-gray-700 hover:text-gray-800">{{ item.product.name }}</a>
                                </h3>
                            </div>
                            <p class="mt-1 text-sm font-medium text-gray-900">${{ item.product.price }}</p>
                        </div>
                         <div class="mt-4 sm:mt-0 sm:pr-9">
                            <label :for="`quantity-${item.id}`" class="sr-only">Quantity, {{ item.product.name }}</label>
                            <select :id="`quantity-${item.id}`" :name="`quantity-${item.id}`" v-model="item.quantity" @change="updateQuantity(item)" class="max-w-full rounded-md border border-gray-300 py-1.5 text-base leading-5 font-medium text-gray-700 text-left shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                            </select>

                            <div class="absolute top-0 right-0">
                                <button type="button" @click="removeItem(item.id)" class="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500">
                                    <span class="sr-only">Remove</span>
                                    <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                 </div>
            </li>
        </ul>

         <div class="border-t border-gray-200 py-6 px-4 sm:px-6">
            <div class="flex justify-between text-base font-medium text-gray-900">
                <p>Subtotal</p>
                <p>${{ cartStore.total.toFixed(2) }}</p>
            </div>
            <p class="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
            <div class="mt-6">
                <button @click="checkout" class="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                    Place Order (COD)
                </button>
            </div>
        </div>
     </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart';
import api from '../axios';
import { useRouter } from 'vue-router';

const cartStore = useCartStore();
const router = useRouter();

const updateQuantity = async (item) => {
    await cartStore.updateQuantity(item.id, parseInt(item.quantity));
};

const removeItem = async (itemId) => {
    if (confirm('Are you sure you want to remove this item?')) {
        await cartStore.removeFromCart(itemId);
    }
};

const checkout = async () => {
    try {
        await api.post('/orders');
        await cartStore.fetchCart(); // Clear cart in state
        alert('Order placed successfully!');
        router.push('/orders');
    } catch (e) {
        alert('Failed to place order.');
    }
};
</script>
