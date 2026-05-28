import React from 'react';

export default function Sidebar({ onNavigateToStore, onChangeUser, currentUser }) {
  return (
    <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 p-5 flex flex-col flex-shrink-0">
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-3 mb-8 cursor-pointer" onClick={onNavigateToStore}>
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-indigo-100">
          C
        </div>
        <span className="text-lg font-bold tracking-tight text-gray-900">
          colesmanis<span className="text-indigo-600">ORG</span>
        </span>
      </div>

      {/* Nav Menu */}
      <nav className="space-y-1.5 flex-1">
        {/* Navigation Home */}
        <button
          onClick={onNavigateToStore}
          className="w-full flex items-center space-x-3 py-2.5 px-4 rounded-xl text-xs font-bold text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all text-left"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Inicio</span>
        </button>

        {/* Users (Simulated Link) */}
        <button
          className="w-full flex items-center space-x-3 py-2.5 px-4 rounded-xl text-xs font-bold text-gray-400 cursor-not-allowed text-left"
          disabled
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span>Usuarios</span>
        </button>

        {/* Orders (Active View) */}
        <button
          className="w-full flex items-center space-x-3 py-2.5 px-4 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-50/50 text-left"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          <span>Pedidos</span>
        </button>

        {/* Products Page Link */}
        <button
          onClick={onNavigateToStore}
          className="w-full flex items-center space-x-3 py-2.5 px-4 rounded-xl text-xs font-bold text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all text-left"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span>Productos</span>
        </button>
      </nav>

      {/* User Info & Logout */}
      <div className="border-t border-gray-100 pt-4 mt-auto">
        <div className="flex items-center space-x-3 mb-4 p-2 bg-gray-50 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs uppercase flex-shrink-0">
            {currentUser?.username?.substring(0, 2) || 'US'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-gray-800 truncate">{currentUser?.username || 'Invitado'}</p>
            <p className="text-[10px] text-gray-400 truncate">{currentUser?.email || 'colesmanis.org'}</p>
          </div>
        </div>

        <button
          onClick={onNavigateToStore}
          className="w-full flex items-center space-x-3 py-2 px-4 rounded-xl text-xs font-bold text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-all text-left"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Salir a Tienda</span>
        </button>
      </div>
    </aside>
  );
}
