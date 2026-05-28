import React from 'react';

export default function UserProfile({ currentUser }) {
  if (!currentUser) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex items-center justify-center min-h-[180px]">
        <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Split addresses or payment methods if they are listed as string or array
  const addresses = currentUser.shippingAddresses ? currentUser.shippingAddresses.split(';') : [];
  const payments = currentUser.paymentMethods ? currentUser.paymentMethods.split(';') : [];

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm relative overflow-hidden group hover:border-indigo-100 hover:shadow-md transition-all duration-300">
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>

      <h3 className="text-base font-bold text-gray-800 mb-5 pb-2.5 border-b border-gray-100 flex items-center space-x-2">
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span>Mi Perfil</span>
      </h3>

      {/* User Card Layout (Matches photo layout but with premium styling) */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
        {/* Profile Avatar */}
        <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-700 font-extrabold text-2xl flex items-center justify-center shadow-inner uppercase flex-shrink-0">
          {currentUser.username ? currentUser.username.substring(0, 2) : 'US'}
        </div>

        {/* Profile details */}
        <div className="flex-1 min-w-0 text-center sm:text-left space-y-2">
          <div>
            <h4 className="text-base font-bold text-gray-900 leading-tight">
              {currentUser.username || 'Nombre no disponible'}
            </h4>
            <p className="text-xs text-gray-400 font-medium truncate mt-0.5">
              {currentUser.email || 'correo@colesmanis.org'}
            </p>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-gray-50 text-xs">
            <div className="text-gray-600 leading-relaxed">
              <span className="font-bold text-gray-400 block text-[10px] uppercase tracking-wider mb-0.5">Direcciones</span>
              {addresses.length > 0 ? (
                addresses.map((addr, idx) => (
                  <p key={idx} className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0"></span>
                    <span className="truncate">{addr.trim()}</span>
                  </p>
                ))
              ) : (
                <p className="text-gray-400 italic">No hay direcciones registradas</p>
              )}
            </div>

            <div className="text-gray-600 leading-relaxed pt-1.5">
              <span className="font-bold text-gray-400 block text-[10px] uppercase tracking-wider mb-0.5">Métodos de Pago</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {payments.length > 0 ? (
                  payments.map((pay, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-50 border border-gray-200 text-gray-700 font-bold px-2 py-0.5 rounded-lg text-[9px] uppercase tracking-tight flex items-center space-x-1"
                    >
                      <span>💳</span>
                      <span>{pay.trim()}</span>
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400 italic text-[10px]">No registrado</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
