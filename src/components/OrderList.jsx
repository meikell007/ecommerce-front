import React, { useState, useEffect } from 'react';
import client from '../api/client';

export default function OrderList({ onSelectOrder }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    client.get('/pedidos/recientes')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  const getStatusColor = (estado) => {
    const colors = {
      'Pago enviado': 'bg-green-100 text-green-800',
      'Enviado': 'bg-blue-100 text-blue-800',
      'Pago': 'bg-green-100 text-green-800',
    };
    return colors[estado] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-bold mb-4">Pedidos Recientes</h3>
      <table className="w-full text-sm">
        <thead className="border-b">
          <tr>
            <th className="text-left py-2">Estado</th>
            <th className="text-left py-2">Fecha Creación</th>
            <th className="text-left py-2">Dirección</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr
              key={order.id}
              onClick={() => onSelectOrder(order)}
              className="border-b hover:bg-gray-50 cursor-pointer"
            >
              <td className="py-2">
                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(order.estado)}`}>
                  {order.estado}
                </span>
              </td>
              <td className="py-2">{order.fechaCreacion}</td>
              <td className="py-2">{order.direccion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}