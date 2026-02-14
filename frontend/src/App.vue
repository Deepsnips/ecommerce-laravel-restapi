<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex">
            <router-link to="/" class="flex-shrink-0 flex items-center text-indigo-600 font-bold text-xl">
              E-Shop
            </router-link>
            <div class="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
              <router-link to="/" class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Home</router-link>
              <router-link v-if="authStore.user" to="/orders" class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Orders</router-link>
              <router-link v-if="authStore.role === 'admin'" to="/admin" class="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">Admin</router-link>
            </div>
          </div>
          <div class="flex items-center">
            <router-link to="/cart" class="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium relative">
              Cart
              <span v-if="cartStore.items.length" class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">{{ cartStore.items.length }}</span>
            </router-link>
            <div v-if="!authStore.user" class="ml-4 flex items-center space-x-4">
              <router-link to="/login" class="text-gray-500 hover:text-gray-700 text-sm font-medium">Login</router-link>
              <router-link to="/register" class="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">Register</router-link>
            </div>
             <div v-else class="ml-4 flex items-center space-x-4">
              <span class="text-gray-700 text-sm">{{ authStore.user.name }}</span>
              <button @click="handleLogout" class="text-gray-500 hover:text-gray-700 text-sm font-medium">Logout</button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <main class="py-10">
      <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <router-view></router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth';
import { useCartStore } from './stores/cart';
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';

const authStore = useAuthStore();
const cartStore = useCartStore();
const router = useRouter();

onMounted(async () => {
    await authStore.fetchUser();
    if (authStore.user) {
        await cartStore.fetchCart();
    }
});

const handleLogout = async () => {
  await authStore.logout();
  router.push('/login');
};
</script>
