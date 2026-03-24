import axios from "axios";
const API_BASE_URL = "http://localhost:3001";
const api = axios.create({ baseURL: API_BASE_URL, headers: { "Content-Type": "application/json" } });

export const getProducts = async (page = 1, limit = 12, sort = "created_at", order = "DESC") =>
  (await api.get(`/products?page=${page}&limit=${limit}&sort=${sort}&order=${order}`)).data;
export const getProductById = async (id) => (await api.get(`/products/${id}`)).data;
export const createProduct = async (data) => (await api.post("/products", data)).data;
export const updateProduct = async (id, data) => (await api.put(`/products/${id}`, data)).data;
export const deleteProduct = async (id) => (await api.delete(`/products/${id}`)).data;
export const rateProduct = async (productId, rating, userId = null) =>
  (await api.post(`/products/${productId}/rate`, { rating, userId })).data;

export const loginUser = async (email, password) => (await api.post("/users/login", { email, password })).data;
export const registerUser = async (userData) => (await api.post("/users", userData)).data;
export const getUsers = async () => (await api.get("/users")).data;
export const getUserById = async (id) => (await api.get(`/users/${id}`)).data;
export const updateUser = async (id, data) => (await api.put(`/users/${id}`, data)).data;
export const deleteUser = async (id) => (await api.delete(`/users/${id}`)).data;

export const addToCart = async (userId, productId, amount = 1) =>
  (await api.post("/cart/addProduct", { userId, productId, amount })).data;
export const getCart = async (userId) => (await api.get(`/cart/${userId}`)).data;
export const updateCartRow = async (cartRowId, amount) => (await api.put(`/cart/row/${cartRowId}`, { amount })).data;
export const removeCartRow = async (cartRowId) => (await api.delete(`/cart/row/${cartRowId}`)).data;

export default api;
