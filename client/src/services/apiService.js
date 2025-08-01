// client/src/services/apiService.js
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/v1';

// --- SERVICIOS PRIVADOS (Requieren Token) ---
export const getCategorias = () => axios.get(`${API_URL}/categorias`);
export const createCategoria = (nombre_categoria) => axios.post(`${API_URL}/categorias`, { nombre_categoria });
export const updateCategoria = (id, data) => axios.put(`${API_URL}/categorias/${id}`, data);
export const deleteCategoria = (id) => axios.delete(`${API_URL}/categorias/${id}`);

export const getPlatos = () => axios.get(`${API_URL}/platos`);
export const createPlato = (platoData) => axios.post(`${API_URL}/platos`, platoData);
export const updatePlato = (id, platoData) => axios.put(`${API_URL}/platos/${id}`, platoData);
export const deletePlato = (id) => axios.delete(`${API_URL}/platos/${id}`);

export const getMenuDelDia = () => axios.get(`${API_URL}/menu-del-dia/dia`);
export const setMenuDelDia = (menuData) => axios.post(`${API_URL}/menu-del-dia/dia`, menuData);
// --- [NUEVO] SERVICIO PARA ELIMINAR ---
export const deleteMenuDelDia = (id) => axios.delete(`${API_URL}/menu-del-dia/${id}`);

// --- SERVICIOS PÚBLICOS (No Requieren Token) ---
export const getPublicMenu = (slug) => {
  const publicAxios = axios.create();
  return publicAxios.get(`${API_URL}/publico/menu/${slug}`);
};