import React from 'react';

export default function OrderDetails({ order }) {
  if (!order) return <p>Selecciona un pedido</p>;

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-bold mb-4">Detalle del Pedido {order.id}</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm font-semibold">Número de Orden</p>
          <p className="text-2xl font-bold">{order.id}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Fecha de Entrega</p>
          <p>{order.fechaEntrega || 'Por definir'}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Total Factura</p>
          <p>${order.total}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Dr. Calle o Seguro</p>
          <p>{order.calle || 'N/A'}</p>
        </div>
      </div>

      <h4 className="font-bold mb-2">Información General</h4>
      <p className="text-sm mb-4">{order.informacionGeneral || 'Sin información'}</p>

      <h4 className="font-bold mb-2">Items del Pedido</h4>
      <table className="w-full text-sm border">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left p-2">Producto</th>
            <th className="text-left p-2">Cantidad</th>
            <th className="text-left p-2">Precio Unitario</th>
            <th className="text-left p-2">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {order.items?.map((item, idx) => (
            <tr key={idx} className="border-t">
              <td className="p-2">{item.producto}</td>
              <td className="p-2">{item.cantidad}</td>
              <td className="p-2">${item.precioUnitario}</td>
              <td className="p-2">${item.subtotal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}