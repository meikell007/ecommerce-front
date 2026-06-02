import React, { useState, useEffect } from 'react';
import { getOrderDetails } from '../api/client';

export default function OrderDetails({ orderId }) {
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!orderId) {
      setOrderDetails(null);
      return;
    }

    setLoading(true);
    setError(null);

    getOrderDetails(orderId)
      .then((res) => {
        setOrderDetails(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching order details:', err);
        setError('No se pudieron cargar los detalles de este pedido.');
        setLoading(false);
      });
  }, [orderId]);

  if (!orderId) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/80 p-8 shadow-sm flex flex-col items-center justify-center text-center min-h-[300px] text-gray-400">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-300 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-gray-500">Selecciona un pedido</p>
        <p className="text-xs text-gray-400 mt-1 max-w-[200px]">Haz clic en cualquier fila de la lista de pedidos para ver su desglose detallado.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/80 p-8 shadow-sm flex flex-col items-center justify-center min-h-[300px]">
        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-xs text-gray-400 mt-3 font-semibold">Consultando detalles de orden...</p>
      </div>
    );
  }

  if (error || !orderDetails) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/80 p-8 shadow-sm flex flex-col items-center justify-center text-center min-h-[300px] text-rose-500">
        <svg className="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-xs font-bold">{error || 'Ocurrió un error inesperado'}</p>
      </div>
    );
  }

  const { order, totalPrice, items } = orderDetails;

  const formatCOP = (num) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(num);
  };

  const getStatusBadgeClass = (status) => {
    const norm = status ? status.toLowerCase().replace('_', ' ') : '';
    if (norm.includes('exitoso') || norm.includes('enviado') && norm.includes('pago')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (norm.includes('enviado')) return 'bg-blue-50 text-blue-700 border-blue-200';
    if (norm.includes('cancelado')) return 'bg-rose-50 text-rose-700 border-rose-200';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      const date = new Date(dateStr);
      return date.toLocaleString();
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 animate-fade-in">
      <h3 className="text-base font-bold text-gray-800 mb-5 pb-2.5 border-b border-gray-100 flex items-center space-x-2">
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <span>Detalle del Pedido ORD#{order?.id || orderId}</span>
      </h3>

      {/* Información General Card Layout (Matches the photo) */}
      <div className="bg-gray-50 border border-gray-150 rounded-2xl p-4 mb-6 space-y-3.5 text-xs text-gray-600">
        <h4 className="font-bold text-gray-800 text-[10px] uppercase tracking-wider border-b border-gray-200 pb-1.5 flex items-center justify-between">
          <span>Información General</span>
          <span className={`px-2 py-0.5 rounded-md border text-[9px] font-bold ${getStatusBadgeClass(order?.status)}`}>
            {order?.status || 'Pago exitoso'}
          </span>
        </h4>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Número de Orden</p>
            <p className="font-bold text-gray-900 text-sm mt-0.5">ORD#{order?.id || orderId}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Fecha de Creación</p>
            <p className="font-semibold text-gray-700 mt-0.5">{formatDate(order?.creationDate)}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Dirección de Envío</p>
            <p className="font-semibold text-gray-700 mt-0.5 truncate" title={order?.shippingAddress}>{order?.shippingAddress || 'No definida'}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Total Facturado</p>
            <p className="font-extrabold text-indigo-700 text-sm mt-0.5">{formatCOP(totalPrice || 0)}</p>
          </div>
        </div>
      </div>

      {/* Items del Pedido (Matches table in photo) */}
      <div className="space-y-3">
        <h4 className="font-bold text-gray-800 text-[10px] uppercase tracking-wider">Ítems del Pedido</h4>
        
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-2.5 px-3">Producto</th>
                <th className="py-2.5 px-3 text-center">Cant.</th>
                <th className="py-2.5 px-3 text-right">Precio Unit.</th>
                <th className="py-2.5 px-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items && items.length > 0 ? (
                items.map((item, idx) => {
                  const qty = parseInt(item.quantityRequested) || 1;
                  const price = parseFloat(item.price) || 0;
                  const subtotal = qty * price;

                  return (
                    <tr key={idx} className="hover:bg-gray-50/50">
                      <td className="py-2.5 px-3 font-semibold text-gray-800 line-clamp-1" title={item.name}>
                        {item.name}
                      </td>
                      <td className="py-2.5 px-3 text-center font-bold text-gray-700">
                        {qty}
                      </td>
                      <td className="py-2.5 px-3 text-right text-gray-600 font-medium">
                        {formatCOP(price)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-indigo-600 font-bold">
                        {formatCOP(subtotal)}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4" className="py-4 text-center text-gray-400 italic">
                    No hay productos en esta orden
                  </td>
                </tr>
              )}
            </tbody>
            {items && items.length > 0 && (
              <tfoot>
                <tr className="bg-indigo-50/30 font-bold border-t border-indigo-50">
                  <td colSpan="3" className="py-2.5 px-3 text-gray-700 text-right uppercase tracking-wider text-[10px]">Total de la Compra</td>
                  <td className="py-2.5 px-3 text-right text-indigo-700 text-xs font-extrabold">{formatCOP(totalPrice || 0)}</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}