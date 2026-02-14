<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

      <!-- Tabs -->
      <div class="mb-6 border-b border-gray-200">
          <nav class="-mb-px flex space-x-8" aria-label="Tabs">
              <button @click="currentTab = 'products'" :class="[currentTab === 'products' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300', 'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm']">
                  Products
              </button>
              <button @click="currentTab = 'orders'" :class="[currentTab === 'orders' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300', 'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm']">
                  Orders
              </button>
          </nav>
      </div>

    <!-- Products Tab -->
    <div v-show="currentTab === 'products'">
        <div class="flex justify-between mb-4">
             <h2 class="text-xl font-semibold">Product Management</h2>
             <button @click="showAddProductFunc" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Add Product</button>
        </div>
        
        <!-- Add/Edit Product Form -->
        <div v-if="showProductForm" class="bg-gray-50 p-4 rounded mb-6 border">
            <h3 class="text-lg font-medium mb-4">{{ isEditing ? 'Edit Product' : 'Add New Product' }}</h3>
            <form @submit.prevent="saveProduct" class="space-y-4">
                <div>
                     <label class="block text-sm font-medium text-gray-700">Name</label>
                     <input v-model="productForm.name" type="text" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                </div>
                 <div>
                     <label class="block text-sm font-medium text-gray-700">Category ID</label>
                     <input v-model="productForm.category_id" type="number" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                </div>
                 <div>
                     <label class="block text-sm font-medium text-gray-700">Price</label>
                     <input v-model="productForm.price" type="number" step="0.01" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                </div>
                 <div>
                     <label class="block text-sm font-medium text-gray-700">Stock</label>
                     <input v-model="productForm.stock" type="number" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                </div>
                <div>
                    <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
                    <button type="button" @click="showProductForm = false" class="ml-2 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400">Cancel</button>
                </div>
            </form>
        </div>

        <table class="min-w-full divide-y divide-gray-200">
            <thead>
                <tr>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="product in products" :key="product.id">
                    <td class="px-6 py-4 whitespace-nowrap">{{ product.id }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">{{ product.name }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">${{ product.price }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">{{ product.stock }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <button @click="editProduct(product)" class="text-indigo-600 hover:text-indigo-900 mr-2">Edit</button>
                        <button @click="deleteProduct(product.id)" class="text-red-600 hover:text-red-900">Delete</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- Orders Tab -->
    <div v-show="currentTab === 'orders'">
         <h2 class="text-xl font-semibold mb-4">Order Management</h2>
          <table class="min-w-full divide-y divide-gray-200">
            <thead>
                <tr>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                     <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="order in orders" :key="order.id">
                    <td class="px-6 py-4 whitespace-nowrap">{{ order.id }}</td>
                     <td class="px-6 py-4 whitespace-nowrap">{{ order.user?.name }} ({{ order.user?.email }})</td>
                    <td class="px-6 py-4 whitespace-nowrap">${{ order.total_price }}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span :class="{'bg-yellow-100 text-yellow-800': order.status === 'pending', 'bg-green-100 text-green-800': order.status === 'delivered'}" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                            {{ order.status }}
                        </span>
                    </td>
                     <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                         <select @change="updateStatus(order, $event.target.value)" :value="order.status" class="border border-gray-300 rounded px-2 py-1">
                             <option value="pending">Pending</option>
                             <option value="confirmed">Confirmed</option>
                             <option value="shipped">Shipped</option>
                             <option value="delivered">Delivered</option>
                             <option value="cancelled">Cancelled</option>
                         </select>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../axios';

const currentTab = ref('products');
const products = ref([]);
const orders = ref([]);
const showProductForm = ref(false);
const isEditing = ref(false);

const productForm = ref({
    name: '',
    category_id: 1, // Defaulting to 1 for now
    price: 0,
    stock: 0
});

const fetchProducts = async () => {
    const response = await api.get('/products');
    products.value = response.data.data;
};

const fetchOrders = async () => {
    const response = await api.get('/orders'); // Actually this is for user, need admin endpoint
     // Correcting to admin endpoint if I created it, checking api.php... 
     // Yes: Route::get('/admin/orders', [OrderController::class, 'adminIndex']);
    const adminResponse = await api.get('/admin/orders');
    orders.value = adminResponse.data.data;
};

const showAddProductFunc = () => {
    isEditing.value = false;
    productForm.value = { name: '', category_id: 1, price: 0, stock: 0 };
    showProductForm.value = true;
};

const editProduct = (product) => {
    isEditing.value = true;
    productForm.value = { ...product }; // Shallow copy
    showProductForm.value = true;
};

const saveProduct = async () => {
    try {
        if (isEditing.value) {
            await api.put(`/products/${productForm.value.id}`, productForm.value);
        } else {
            await api.post('/products', productForm.value);
        }
        showProductForm.value = false;
        fetchProducts();
    } catch (e) {
        alert('Error saving product');
    }
};

const deleteProduct = async (id) => {
    if (confirm('Are you sure?')) {
        await api.delete(`/products/${id}`);
        fetchProducts();
    }
};

const updateStatus = async (order, newStatus) => {
    try {
        await api.put(`/admin/orders/${order.id}/status`, { status: newStatus });
        fetchOrders();
    } catch (e) {
        alert('Error updating status');
    }
};

onMounted(() => {
    fetchProducts();
    fetchOrders();
});
</script>
