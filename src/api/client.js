import axios from 'axios';

// El frontend SIEMPRE llama a /api/... (mismo origen, no CORS)
// En DEV: Vite proxy reescribe /api/ → API Gateway
// En Docker: nginx reescribe /api/ → API Gateway
const API_BASE_URL = '/api';

console.log('🌐 API Base:', API_BASE_URL, '(sin CORS — proxy inverso)');

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Dashboard ────────────────────────────────────────
export async function getUserDashboard(userId) {
  const res = await client.get(`/users/${userId}/dashboard`);
  return { data: res.data, isMock: false };
}

// ─── Órdenes ──────────────────────────────────────────
export async function getOrderDetails(orderId) {
  const res = await client.get(`/orders/${orderId}`);
  return { data: res.data, isMock: false };
}

// ─── Productos ────────────────────────────────────────
export async function getAllProducts() {
  const res = await client.get('/products');
  return { data: res.data, isMock: false };
}

export async function getProductById(productId) {
  const res = await client.get(`/products/${productId}`);
  return { data: res.data, isMock: false };
}

export async function getProductsByBrand(brandName) {
  const res = await client.get(`/products/brand/${encodeURIComponent(brandName)}`);
  return { data: res.data, isMock: false };
}

export async function getProductsByCategory(categoryName) {
  const res = await client.get(`/products/category/${encodeURIComponent(categoryName)}`);
  return { data: res.data, isMock: false };
}

// ─── Carrito ──────────────────────────────────────────
export async function getCartByUser(userId) {
  const res = await client.get(`/users/${userId}/cart`);
  return { data: res.data, isMock: false };
}

export async function getFullCart(userId, cartId) {
  const res = await client.get(`/users/${userId}/cart/${cartId}`);
  return { data: res.data, isMock: false };
}

export async function addItemToCart(userId, cartId, item) {
  const res = await client.post(`/users/${userId}/cart/${cartId}/items`, item);
  return { data: res.data, isMock: false };
}

export async function removeItemFromCart(userId, cartId, productId) {
  await client.delete(`/users/${userId}/cart/${cartId}/items/${productId}`);
  return { isMock: false };
}

export default client;
