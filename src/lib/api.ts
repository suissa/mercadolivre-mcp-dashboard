import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Produtos
export const searchProducts = (query: string, limit: number = 50) =>
  api.get('/products/search', { params: { query, limit } });

export const getProduct = (itemId: string) =>
  api.get(`/products/${itemId}`);

export const getUserProducts = (userId: string, status?: string) =>
  api.get(`/users/${userId}/products`, { params: { status } });

export const createProduct = (data: any) =>
  api.post('/products', data);

export const updateProduct = (itemId: string, data: any) =>
  api.put(`/products/${itemId}`, data);

export const updateStock = (itemId: string, quantity: number) =>
  api.put(`/products/${itemId}/stock`, { quantity });

export const updatePrice = (itemId: string, price: number) =>
  api.put(`/products/${itemId}/price`, { price });

export const pauseProduct = (itemId: string) =>
  api.post(`/products/${itemId}/pause`);

export const activateProduct = (itemId: string) =>
  api.post(`/products/${itemId}/activate`);

// Pedidos
export const getSellerOrders = (sellerId: string, filters?: any) =>
  api.get(`/sellers/${sellerId}/orders`, { params: filters });

export const getOrder = (orderId: string) =>
  api.get(`/orders/${orderId}`);

// Perguntas
export const getReceivedQuestions = (filters?: any) =>
  api.get('/questions/received', { params: filters });

export const answerQuestion = (questionId: string, text: string) =>
  api.post(`/questions/${questionId}/answer`, { text });

// Envios
export const getShipment = (shipmentId: string) =>
  api.get(`/shipments/${shipmentId}`);

export const printShipmentLabel = (shipmentIds: string[], format: 'pdf' | 'zpl2' = 'pdf') =>
  api.post('/shipments/labels', { shipmentIds, format });

// Métricas
export const getUserVisits = (userId: string, dateFrom: string, dateTo: string) =>
  api.get(`/users/${userId}/visits`, { params: { dateFrom, dateTo } });

export default api;
