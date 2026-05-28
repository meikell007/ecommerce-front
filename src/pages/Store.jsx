import React, { useState } from 'react';

// MOCK PRODUCTS FOR THE STORE
const PRODUCTS = [
  {
    id: 'prod1',
    name: 'Teléfono Inteligente X100',
    price: 850000,
    category: 'Electrónica',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400',
    description: 'Pantalla OLED de última generación, cámara de 108MP y batería de larga duración.'
  },
  {
    id: 'prod2',
    name: 'Portátil WorkPro 15',
    price: 2200000,
    category: 'Electrónica',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&q=80&w=400',
    description: 'Procesador de alto rendimiento, 16GB de RAM y SSD ultra rápido para productividad.'
  },
  {
    id: 'prod3',
    name: 'Auriculares Bluetooth Z5',
    price: 120000,
    category: 'Electrónica',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
    description: 'Cancelación activa de ruido, audio de alta resolución y 30 horas de autonomía.'
  },
  {
    id: 'prod4',
    name: 'Reloj Inteligente FitTrack',
    price: 350000,
    category: 'Electrónica',
    stock: 3,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400',
    description: 'Monitoreo de ritmo cardíaco, GPS integrado y resistencia al agua premium.'
  },
  {
    id: 'prod5',
    name: 'Mochila de Viaje Ergonómica',
    price: 90000,
    category: 'Hogar',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400',
    description: 'Espaciosa, impermeable, con compartimento seguro para laptop y diseño ergonómico.'
  },
  {
    id: 'prod6',
    name: 'Camiseta Algodón Orgánico',
    price: 45000,
    category: 'Ropa',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=400',
    description: 'Fabricada con 100% algodón orgánico, suave con la piel y amigable con el medio ambiente.'
  },
  {
    id: 'prod7',
    name: 'Cafetera Espresso Premium',
    price: 480000,
    category: 'Hogar',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&q=80&w=400',
    description: 'Bomba italiana de 19 bares para un espresso perfecto con crema densa.'
  },
  {
    id: 'prod8',
    name: 'Balón de Fútbol Profesional',
    price: 150000,
    category: 'Deportes',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=400',
    description: 'Balón oficial de alta durabilidad y excelente control de trayectoria.'
  }
];

export default function Store({
  currentUser,
  onNavigateToPanel,
  onChangeUser,
  cart,
  onAddToCart,
  onUpdateCartQty,
  onRemoveFromCart,
  onClearCart,
  isMockMode
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Filter products by search term and category
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      onClearCart();
      setIsCartOpen(false);
    }, 3000);
  };

  const formatCOP = (num) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Dynamic Simulation Banner */}
      {isMockMode && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center space-x-2 shadow-inner">
          <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span><strong>Modo Simulado Activo:</strong> El backend local no está disponible. Mostrando datos locales de demostración de forma interactiva.</span>
        </div>
      )}

      {/* Modern Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 shadow-sm flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { setSelectedCategory('Todos'); setSearchTerm(''); }}>
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-indigo-200">
            C
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            colesmanis<span className="text-indigo-600">ORG</span>
          </span>
        </div>

        {/* Real-time Search */}
        <div className="flex-1 max-w-md mx-8 relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Buscar productos en colesmanisORG..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-100 hover:bg-gray-200/75 focus:bg-white border-transparent focus:border-indigo-500 rounded-xl text-sm transition-all focus:ring-2 focus:ring-indigo-100 outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Links, Cart, and Profile */}
        <div className="flex items-center space-x-6">
          <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
            <span className="hover:text-indigo-600 cursor-pointer transition-colors" onClick={() => setSelectedCategory('Todos')}>Inicio</span>
            <span className="hover:text-indigo-600 cursor-pointer transition-colors" onClick={() => setSelectedCategory('Electrónica')}>Categorías</span>
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">Ofertas</span>
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">Marcas</span>
          </nav>

          <div className="h-6 w-[1px] bg-gray-200 hidden md:block"></div>

          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-xl transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-rose-600 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-2 p-1 bg-gray-100 hover:bg-indigo-50 hover:ring-2 hover:ring-indigo-100 rounded-xl transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm uppercase">
                {currentUser?.username?.substring(0, 2) || 'US'}
              </div>
              <span className="text-sm font-semibold text-gray-700 pr-2 hidden sm:inline">
                {currentUser?.username || 'Usuario'}
              </span>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-40 animate-fade-in-down">
                <div className="border-b border-gray-100 pb-3 mb-3">
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Sesión Activa</p>
                  <p className="font-bold text-gray-800 text-base">{currentUser?.username || 'Invitado'}</p>
                  <p className="text-xs text-gray-500 break-all">{currentUser?.email || 'sin-correo@colesmanis.org'}</p>
                </div>

                <div className="space-y-1.5 text-xs text-gray-600 mb-4 bg-indigo-50/50 p-2.5 rounded-xl border border-indigo-100/50">
                  <p><strong>📍 Envío:</strong> {currentUser?.shippingAddresses || 'No definida'}</p>
                  <p><strong>💳 Pago:</strong> {currentUser?.paymentMethods || 'No definido'}</p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => { setIsProfileOpen(false); onNavigateToPanel(); }}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-3 rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-100 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>Ver Mi Panel de Control</span>
                  </button>

                  <div className="border-t border-gray-100 my-2 pt-2">
                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-1.5">Simular Otro Usuario (Pruebas)</p>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => { onChangeUser('001'); setIsProfileOpen(false); }}
                        className={`flex-1 py-1 px-2 text-[10px] font-bold rounded-lg border transition-all ${currentUser?.id === '001' ? 'bg-indigo-50 text-indigo-700 border-indigo-300' : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'}`}
                      >
                        Luisa (001)
                      </button>
                      <button
                        onClick={() => { onChangeUser('002'); setIsProfileOpen(false); }}
                        className={`flex-1 py-1 px-2 text-[10px] font-bold rounded-lg border transition-all ${currentUser?.id === '002' ? 'bg-indigo-50 text-indigo-700 border-indigo-300' : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'}`}
                      >
                        Andrés (002)
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => { setIsProfileOpen(false); onChangeUser('001'); }}
                    className="w-full hover:bg-rose-50 text-rose-600 hover:text-rose-700 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-8">
        
        {/* Sidebar categories (Matches image structure) */}
        <aside className="w-full md:w-1/4 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-200/75 p-5 shadow-sm sticky top-24">
            <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              <span>Categorías</span>
            </h3>
            
            <div className="space-y-1">
              {['Todos', 'Electrónica', 'Ropa', 'Hogar', 'Deportes'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left py-2.5 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-between ${selectedCategory === cat ? 'bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-50/50' : 'text-gray-600 hover:bg-gray-100/70 hover:text-gray-900'}`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${selectedCategory === cat ? 'bg-indigo-200 text-indigo-800' : 'bg-gray-100 text-gray-400'}`}>
                    {cat === 'Todos' ? PRODUCTS.length : PRODUCTS.filter(p => p.category === cat).length}
                  </span>
                </button>
              ))}
            </div>

            <div className="border-t border-gray-100 mt-6 pt-6">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 p-4 rounded-xl border border-indigo-100">
                <h4 className="text-xs font-bold text-indigo-900 mb-1">¡Descuento de Temporada!</h4>
                <p className="text-[11px] text-indigo-700 leading-relaxed">Usa el código <strong>COLESMANIS15</strong> en tu carrito para obtener 15% extra.</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid Section */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Nuestros Productos</h2>
              <p className="text-xs text-gray-500 mt-1">Mostrando {filteredProducts.length} productos en la categoría <strong>{selectedCategory}</strong></p>
            </div>

            {/* Layout switch or filter tags */}
            <div className="text-xs text-gray-400 font-medium">
              Orden: <span className="text-gray-700 font-semibold cursor-pointer underline">Destacados</span>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-sm">
              <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">No encontramos coincidencias</h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto">No hay productos que coincidan con la búsqueda "{searchTerm}". Intenta buscar algo diferente o borra el filtro de búsqueda.</p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory('Todos'); }}
                className="mt-4 inline-flex bg-indigo-600 text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
              >
                Limpiar Filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const isOutOfStock = product.stock <= 0;
                const quantityInCart = cart.find(item => item.id === product.id)?.qty || 0;

                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-2xl border border-gray-200/80 hover:border-indigo-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    {/* Product Image */}
                    <div className="h-48 bg-gray-100 overflow-hidden relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-indigo-700 font-bold text-[10px] uppercase px-2 py-0.5 rounded-lg border border-indigo-100 shadow-sm">
                        {product.category}
                      </span>
                      {product.stock <= 5 && !isOutOfStock && (
                        <span className="absolute top-3 right-3 bg-rose-500 text-white font-extrabold text-[9px] uppercase px-2 py-0.5 rounded-lg shadow-sm">
                          ¡Últimas {product.stock} unidades!
                        </span>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors text-base line-clamp-1">
                          {product.name}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-5">
                        {/* Price & Stock */}
                        <div className="flex items-baseline justify-between mb-3.5">
                          <span className="text-lg font-extrabold text-gray-900">
                            {formatCOP(product.price)}
                          </span>
                          <span className="text-xs text-gray-400 font-medium">
                            Stock: <strong className="text-gray-600 font-semibold">{product.stock}</strong>
                          </span>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                          onClick={() => onAddToCart(product)}
                          disabled={isOutOfStock}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center space-x-2 ${
                            isOutOfStock
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100 hover:shadow-lg'
                          }`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          <span>Añadir al Carrito {quantityInCart > 0 && `(${quantityInCart})`}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Slide-over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Backdrop */}
            <div
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-gray-500/75 backdrop-blur-xs transition-opacity"
            ></div>

            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md transform bg-white shadow-2xl transition-all duration-300">
                <div className="flex h-full flex-col justify-between p-6">
                  {/* Cart Header */}
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <h3 className="text-lg font-bold text-gray-800 flex items-center space-x-2">
                      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>Carrito de Compras</span>
                    </h3>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Cart Items Content */}
                  <div className="flex-1 overflow-y-auto py-4 space-y-4">
                    {checkoutSuccess ? (
                      <div className="flex flex-col items-center justify-center h-full text-center p-6">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 animate-bounce">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h4 className="text-xl font-bold text-gray-800">¡Pedido Exitoso!</h4>
                        <p className="text-sm text-gray-500 mt-2">Hemos procesado tu compra exitosamente en colesmanisORG. Tu pedido está en camino.</p>
                      </div>
                    ) : cart.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 p-6">
                        <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <p className="text-sm font-semibold text-gray-500">Tu carrito está vacío</p>
                        <p className="text-xs text-gray-400 mt-1">¡Añade algunos productos a tu bolsa para comenzar a comprar!</p>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div key={item.id} className="flex space-x-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-white" />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h5 className="text-xs font-bold text-gray-800 line-clamp-1">{item.name}</h5>
                              <p className="text-xs font-semibold text-indigo-600 mt-0.5">{formatCOP(item.price)}</p>
                            </div>
                            
                            <div className="flex items-center justify-between mt-2">
                              {/* Quantity selectors */}
                              <div className="flex items-center space-x-2 bg-white rounded-lg border border-gray-200 px-1 py-0.5">
                                <button
                                  onClick={() => onUpdateCartQty(item.id, item.qty - 1)}
                                  className="text-gray-500 hover:text-indigo-600 px-1 text-sm font-bold"
                                >
                                  -
                                </button>
                                <span className="text-[11px] font-bold text-gray-700 w-4 text-center">{item.qty}</span>
                                <button
                                  onClick={() => onUpdateCartQty(item.id, item.qty + 1)}
                                  className="text-gray-500 hover:text-indigo-600 px-1 text-sm font-bold"
                                  disabled={item.qty >= item.stock}
                                >
                                  +
                                </button>
                              </div>
                              
                              <button
                                onClick={() => onRemoveFromCart(item.id)}
                                className="text-xs text-rose-500 hover:text-rose-700 font-bold"
                              >
                                Eliminar
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Summary & Checkout */}
                  {!checkoutSuccess && cart.length > 0 && (
                    <div className="border-t border-gray-100 pt-4 space-y-4">
                      <div className="space-y-1.5 text-sm text-gray-600">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span className="font-medium text-gray-800">{formatCOP(cartTotal)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-green-600">
                          <span>Envío (¡Gratis!)</span>
                          <span>$0 COP</span>
                        </div>
                        <div className="border-t border-gray-100 my-2 pt-2 flex justify-between text-base font-extrabold text-gray-900">
                          <span>Total</span>
                          <span>{formatCOP(cartTotal)}</span>
                        </div>
                      </div>

                      <button
                        onClick={handleCheckout}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-xs transition-all shadow-lg shadow-indigo-100 hover:shadow-xl flex items-center justify-center space-x-2"
                      >
                        <span>Proceder a Comprar</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modern Footer */}
      <footer className="bg-gray-900 text-gray-400 text-xs py-10 border-t border-gray-800 mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-base">
                C
              </div>
              <span className="text-base font-bold text-white tracking-tight">colesmanisORG</span>
            </div>
            <p className="leading-relaxed text-[11px]">Plataforma de compras seguras, inteligentes e integradas en tiempo real a nivel nacional.</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 uppercase tracking-wider text-[10px]">Tienda</h4>
            <ul className="space-y-2 text-[11px]">
              <li className="hover:text-indigo-400 cursor-pointer" onClick={() => setSelectedCategory('Electrónica')}>Electrónica</li>
              <li className="hover:text-indigo-400 cursor-pointer" onClick={() => setSelectedCategory('Ropa')}>Moda & Ropa</li>
              <li className="hover:text-indigo-400 cursor-pointer" onClick={() => setSelectedCategory('Hogar')}>Hogar & Decoración</li>
              <li className="hover:text-indigo-400 cursor-pointer" onClick={() => setSelectedCategory('Deportes')}>Deporte & Fitness</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 uppercase tracking-wider text-[10px]">Cuenta & Soporte</h4>
            <ul className="space-y-2 text-[11px]">
              <li className="hover:text-indigo-400 cursor-pointer font-bold text-indigo-400" onClick={onNavigateToPanel}>
                ➡️ Ver Mis Pedidos (Control Panel)
              </li>
              <li className="hover:text-indigo-400 cursor-pointer">Soporte 24/7</li>
              <li className="hover:text-indigo-400 cursor-pointer">Preguntas Frecuentes</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 uppercase tracking-wider text-[10px]">Legal</h4>
            <ul className="space-y-2 text-[11px]">
              <li className="hover:text-indigo-400 cursor-pointer">Política de Privacidad</li>
              <li className="hover:text-indigo-400 cursor-pointer">Términos de Servicio</li>
              <li className="hover:text-indigo-400 cursor-pointer">Cookies</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-gray-800/60 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-500">
          <p>© 2026 colesmanisORG. Todos los derechos reservados. Ejecución local segura.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span className="hover:text-gray-400 cursor-pointer">Garantía Segura</span>
            <span className="hover:text-gray-400 cursor-pointer">Colombia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
