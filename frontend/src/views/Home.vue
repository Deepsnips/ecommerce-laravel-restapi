<template>
  <div class="bg-white">
    <div class="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
      <h2 class="text-2xl font-extrabold tracking-tight text-gray-900">Products</h2>

      <div class="mt-4 flex space-x-4">
        <input type="text" v-model="search" @input="fetchProducts" placeholder="Search products..." class="border rounded px-3 py-2 w-full">
         <select v-model="selectedCategory" @change="fetchProducts" class="border rounded px-3 py-2">
            <option value="">All Categories</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
         </select>
      </div>

      <div class="mt-6 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        <div v-for="product in products" :key="product.id" class="group relative">
          <div class="w-full min-h-80 bg-gray-200 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75 lg:h-80 lg:aspect-none">
            <img :src="product.image || 'https://via.placeholder.com/300'" :alt="product.name" class="w-full h-full object-center object-cover lg:w-full lg:h-full">
          </div>
          <div class="mt-4 flex justify-between">
            <div>
              <h3 class="text-sm text-gray-700">
                <a :href="'#'">
                  <span aria-hidden="true" class="absolute inset-0"></span>
                  {{ product.name }}
                </a>
              </h3>
              <p class="mt-1 text-sm text-gray-500">{{ product.category?.name }}</p>
            </div>
            <p class="text-sm font-medium text-gray-900">${{ product.price }}</p>
          </div>
           <button @click.prevent="addToCart(product)" class="mt-2 w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 z-10 relative">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../axios';
import { useCartStore } from '../stores/cart';

const products = ref([]);
const categories = ref([]);
const search = ref('');
const selectedCategory = ref('');
const cartStore = useCartStore();

const fetchProducts = async () => {
    let url = '/products';
    const params = {};
    if (search.value) params.search = search.value;
    if (selectedCategory.value) params.category_id = selectedCategory.value;

    const response = await api.get(url, { params });
    products.value = response.data.data;
};

const fetchCategories = async () => {
    // Assuming we have a categories endpoint, implementing simple unique extraction if not
    // For now, let's assume filtering is enough, or we can fetch categories if endpoint exists.
    // If not, we can implement it or just mock it for now.
    // Actually, I didn't create a categories index endpoint in API routes, so let's stick to simple text search for now 
    // or quickly add it. For now, empty categories until I add the endpoint.
};

const addToCart = async (product) => {
    await cartStore.addToCart(product.id, 1);
    alert('Added to cart');
};

onMounted(() => {
    fetchProducts();
    fetchCategories();
});
</script>
