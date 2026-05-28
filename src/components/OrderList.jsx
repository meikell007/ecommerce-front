import React from 'react';

export default function OrderList({ orders, selectedOrderId, onSelectOrder }) {
  
  const getStatusStyle = (status) => {
    // Normalizar estados (ej. "Pago_exitoso" -> "Pago exitoso")
    const normStatus = status ? status.replace('_', ' ').toLowerCase() : '';
    
    if (normStatus.includes('exitoso') || normStatus.includes('enviado') && normStatus.includes('pago')) {
      return {
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500'
      };
    } else if (normStatus.includes('enviado')) {
      return {
        badge: 'bg-blue-50 text-blue-700 border-blue-200',
        dot: 'bg-blue-500'
      };
    } else if (normStatus.includes('cancelado')) {
      return {
        badge: 'bg-rose-50 text-rose-700 border-rose-200',
        dot: 'bg-rose-500'
      };
    }
    
    return {
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-amber-500'
    };
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      const date = new Date(dateStr);
      // Retornar formato YYYY-MM-DD
      return date.toISOString().split('T')[0];
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <h3 className="text-base font-bold text-gray-800 mb-5 pb-2.5 border-b border-gray-100 flex items-center space-x-2">
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <span>Pedidos Recientes</span>
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
              <th className="py-3 px-3">Estado</th>
              <th className="py-3 px-3">Fecha Creación</th>
              <th className="py-3 px-3">Dirección Envío</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orders.length === 0 ? (
              <tr>
                <td colSpan="3" className="py-6 text-center text-gray-400 italic">
                  No hay pedidos recientes
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const styles = getStatusStyle(order.status);
                const isSelected = selectedOrderId === order.id;

                return (
                  <tr
                    key={order.id}
                    onClick={() => onSelectOrder(order.id)}
                    className={`cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-indigo-50/70 hover:bg-indigo-50 font-semibold'
                        : 'hover:bg-gray-50/75'
                    }`}
                  >
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-lg border text-[10px] font-bold ${styles.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></span>
                        <span>{order.status || 'Pago exitoso'}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3 text-gray-600">
                      {formatDate(order.creationDate)}
                    </td>
                    <td className="py-3 px-3 text-gray-600 truncate max-w-[120px]" title={order.shippingAddress}>
                      {order.shippingAddress}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}