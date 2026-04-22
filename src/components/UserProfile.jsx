import React, { useState, useEffect } from 'react';
import client from '../api/client';

export default function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Llamar a tu endpoint del backend
    client.get('/usuarios/perfil')
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!user) return <p>Cargando perfil...</p>;

  return (
    <div className="border-l-4 border-blue-500 pl-4">
      <h2 className="text-lg font-bold mb-2">Mi Perfil</h2>
      <p className="text-sm"><strong>Nombre:</strong> {user.nombre}</p>
      <p className="text-sm"><strong>Email:</strong> {user.email}</p>
      <p className="text-sm"><strong>Dirección:</strong> {user.direccion}</p>
      <p className="text-sm"><strong>Teléfono:</strong> {user.telefono}</p>
      <p className="text-sm"><strong>Páginas:</strong> {user.paginas || 'N/A'}</p>
    </div>
  );
}
