import axios from 'axios';

// Usar '/api' para que pase a través del proxy de Vite
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

console.log('API Base URL:', API_BASE_URL);

const client = axios.create({
  baseURL: API_BASE_URL,
});

// --- DATOS MOCK DE PRUEBA ---
const MOCK_DASHBOARDS = {
  '001': {
    id: '001',
    username: 'Luisa',
    email: 'l@x.com',
    shippingAddresses: 'Calle 10, Bogotá',
    paymentMethods: 'Visa ...1234',
    recentOrders: [
      {
        id: '555',
        creationDate: '2023-10-27T08:00Z',
        status: 'Pago exitoso',
        shippingAddress: 'Calle 10, Bogotá'
      },
      {
        id: '554',
        creationDate: '2023-11-01T09:15Z',
        status: 'Enviado',
        shippingAddress: 'Calle 10, Bogotá'
      },
      {
        id: '553',
        creationDate: '2023-10-10T11:45Z',
        status: 'Enviado',
        shippingAddress: 'Ave. 5, Medellín'
      },
      {
        id: '552',
        creationDate: '2023-09-25T16:00Z',
        status: 'Pago exitoso',
        shippingAddress: 'Ave. 5, Medellín'
      }
    ]
  },
  '002': {
    id: '002',
    username: 'Andrés',
    email: 'A@x.com',
    shippingAddresses: 'Barranquilla Carrera 25',
    paymentMethods: 'Visa ...1234',
    recentOrders: [
      {
        id: '100',
        creationDate: '2024-10-27T08:00Z',
        status: 'Pago exitoso',
        shippingAddress: 'Barranquilla Carrera 25'
      }
    ]
  }
};

const MOCK_ORDERS = {
  '552': {
    order: {
      id: '552',
      creationDate: '2022-10-27T08:00Z',
      status: 'Cancelado',
      shippingAddress: 'Calle 10, Barranquilla'
    },
    totalPrice: 170.0,
    items: [
      {
        name: 'Mouse Gamer',
        price: '50',
        quantityRequested: '1'
      },
      {
        name: 'Teclado Mecánico',
        price: '120',
        quantityRequested: '1'
      }
    ]
  },
  '553': {
    order: {
      id: '553',
      creationDate: '2022-11-20T11:45Z',
      status: 'Pago exitoso',
      shippingAddress: 'Ave. 5, Medellín'
    },
    totalPrice: 230.0,
    items: [
      {
        name: 'Maquina de afeitar',
        price: '80',
        quantityRequested: '1'
      },
      {
        name: 'Cremas para afeitar',
        price: '30',
        quantityRequested: '5'
      }
    ]
  },
  '554': {
    order: {
      id: '554',
      creationDate: '2023-07-27T09:15Z',
      status: 'Pago exitoso',
      shippingAddress: 'Calle 10, Bogotá'
    },
    totalPrice: 110.0,
    items: [
      {
        name: 'Cartera de cuero',
        price: '30',
        quantityRequested: '2'
      },
      {
        name: 'Audifonos Lenovo',
        price: '40',
        quantityRequested: '1'
      },
      {
        name: '1 par de guantes',
        price: '10',
        quantityRequested: '1'
      }
    ]
  },
  '555': {
    order: {
      id: '555',
      creationDate: '2023-10-27T08:00Z',
      status: 'Pago exitoso',
      shippingAddress: 'Calle 10, Bogotá'
    },
    totalPrice: 1250.0,
    items: [
      {
        name: 'Laptop XPS',
        price: '1200',
        quantityRequested: '1'
      },
      {
        name: 'Libro: El Capital',
        price: '25',
        quantityRequested: '2'
      }
    ]
  },
  '100': {
    order: {
      id: '100',
      creationDate: '2024-10-27T08:00Z',
      status: 'Pago exitoso',
      shippingAddress: 'Barranquilla Carrera 25'
    },
    totalPrice: 110.0,
    items: [
      {
        name: 'Pantalones cortos',
        price: '10',
        quantityRequested: '5'
      },
      {
        name: 'Pares de calcetines',
        price: '30',
        quantityRequested: '2'
      }
    ]
  }
};

// Objeto de la API exportado
export const api = {
  getUserDashboard: async (userId) => {
    try {
      const res = await client.post('/getUserDashboard', userId, {
        headers: { 'Content-Type': 'text/plain' },
      });
      console.log(`[API] Dashboard obtenido exitosamente para usuario ${userId}`);
      return { data: res.data, isMock: false };
    } catch (err) {
      console.warn(`[API - ADVERTENCIA] No se pudo conectar al backend. Usando datos mock para usuario ${userId}:`, err.message);
      const mockData = MOCK_DASHBOARDS[userId] || MOCK_DASHBOARDS['001'];
      return { data: mockData, isMock: true };
    }
  },
  getOrderDetails: async (orderId) => {
    try {
      const res = await client.post('/getOrderDetails', orderId, {
        headers: { 'Content-Type': 'text/plain' },
      });
      console.log(`[API] Detalles obtenidos exitosamente para orden ${orderId}`);
      return { data: res.data, isMock: false };
    } catch (err) {
      console.warn(`[API - ADVERTENCIA] No se pudo conectar al backend. Usando datos mock para orden ${orderId}:`, err.message);
      const mockData = MOCK_ORDERS[orderId] || MOCK_ORDERS['555'];
      return { data: mockData, isMock: true };
    }
  }
};

export default client;