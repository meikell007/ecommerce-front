import React, { useState } from 'react';
import UserProfile from './UserProfile';
import OrderList from './OrderList';
import OrderDetails from './OrderDetails';

export default function Dashboard() {
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-1/6 bg-white shadow-md p-4">
        <h1 className="text-xl font-bold mb-4">Mi Mercado Global</h1>
        <nav className="space-y-2">
          <a href="#" className="block p-2 hover:bg-gray-100 rounded">Inicio</a>
          <a href="#" className="block p-2 hover:bg-gray-100 rounded">Usuarios</a>
          <a href="#" className="block p-2 hover:bg-gray-100 rounded">Pedidos</a>
          <a href="#" className="block p-2 hover:bg-gray-100 rounded">Productos</a>
          <a href="#" className="block p-2 hover:bg-gray-100 rounded">Salir</a>
        </nav>
      </div>

      {/* Contenido Principal */}
      <div className="flex-1 p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Columna Izquierda */}
          <div className="col-span-1">
            <UserProfile />
          </div>

          {/* Columna Central - Pedidos Recientes */}
          <div className="col-span-1">
            <OrderList onSelectOrder={setSelectedOrder} />
          </div>

          {/* Columna Derecha - Detalles */}
          <div className="col-span-1">
            <OrderDetails order={selectedOrder} />
          </div>
        </div>
      </div>
    </div>
  );
}