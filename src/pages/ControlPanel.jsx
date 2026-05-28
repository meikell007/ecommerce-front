import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import UserProfile from '../components/UserProfile';
import OrderList from '../components/OrderList';
import OrderDetails from '../components/OrderDetails';

export default function ControlPanel({
  currentUser,
  onNavigateToStore,
  onChangeUser,
  isMockMode
}) {
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      {/* Simulation Banner */}
      {isMockMode && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center space-x-2 shadow-inner">
          <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span><strong>Modo Simulado Activo:</strong> Cargando datos de perfil e historial desde mocks locales interactivos.</span>
        </div>
      )}

      {/* Main Panel Content */}
      <div className="flex flex-1 flex-col lg:flex-row min-h-0">
        
        {/* Sidebar */}
        <Sidebar onNavigateToStore={onNavigateToStore} onChangeUser={onChangeUser} currentUser={currentUser} />

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {/* Top Info Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-2xl border border-gray-200/80 shadow-sm gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">colesmanisORG — Panel de Control</h2>
              <div className="flex items-center space-x-2 text-xs text-gray-400 mt-1">
                <span>Inicio</span>
                <span>/</span>
                <span>Usuario</span>
                <span>/</span>
                <span className="text-indigo-600 font-semibold">{currentUser?.username || 'Perfil'}</span>
                <span>/</span>
                <span className="text-gray-600">Pedidos Recientes</span>
              </div>
            </div>

            {/* Quick user switcher */}
            <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Simular:</span>
              <button
                onClick={() => { onChangeUser('001'); setSelectedOrderId(null); }}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${currentUser?.id === '001' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              >
                Luisa (001)
              </button>
              <button
                onClick={() => { onChangeUser('002'); setSelectedOrderId(null); }}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${currentUser?.id === '002' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
              >
                Andrés (002)
              </button>
            </div>
          </div>

          {/* Three columns grid layout (Matches the photo) */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            
            {/* Column 1: User Profile Card */}
            <div className="xl:col-span-1">
              <UserProfile currentUser={currentUser} />
            </div>

            {/* Column 2: Recent Orders Table */}
            <div className="xl:col-span-1">
              <OrderList
                orders={currentUser?.recentOrders || []}
                selectedOrderId={selectedOrderId}
                onSelectOrder={(id) => setSelectedOrderId(id)}
              />
            </div>

            {/* Column 3: Order Detailed View */}
            <div className="xl:col-span-1">
              <OrderDetails orderId={selectedOrderId} />
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
