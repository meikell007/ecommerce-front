import React, { useState, useEffect } from 'react';
import Store from './pages/Store';
import ControlPanel from './pages/ControlPanel';
import { getUserDashboard } from './api/client';
import './App.css';

function App() {
  const [view, setView] = useState('store'); // 'store' o 'control-panel'
  const [userId, setUserId] = useState('001'); // '001' (Luisa) o '002' (Andrés)
  const [currentUser, setCurrentUser] = useState(null);
  const [isMockMode, setIsMockMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch user profile dashboard when userId changes
  useEffect(() => {
    setLoading(true);
    getUserDashboard(userId)
      .then((res) => {
        setCurrentUser(res.data);
        setIsMockMode(res.isMock);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching dashboard:', err);
        setIsMockMode(true);
        setLoading(false);
      });
  }, [userId]);

  // Cart operations
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        // Limit quantity in cart to available stock
        const newQty = Math.min(existing.qty + 1, product.stock);
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: newQty } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const handleUpdateCartQty = (id, qty) => {
    if (qty <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  if (loading && !currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center font-sans">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="mt-4 text-sm text-gray-500 font-semibold">Cargando la experiencia colesmanisORG...</p>
      </div>
    );
  }

  return (
    <>
      {view === 'store' ? (
        <Store
          currentUser={currentUser}
          onNavigateToPanel={() => setView('control-panel')}
          onChangeUser={(id) => setUserId(id)}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateCartQty={handleUpdateCartQty}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
          isMockMode={isMockMode}
        />
      ) : (
        <ControlPanel
          currentUser={currentUser}
          onNavigateToStore={() => setView('store')}
          onChangeUser={(id) => setUserId(id)}
          isMockMode={isMockMode}
        />
      )}
    </>
  );
}

export default App;
