import React from 'react';
import { CLIENT_CONFIG } from '../config/clientConfig';

export default function DemoSwitcher() {
  // Función para cambiar el tema sin recargar la página (usando localStorage o estado)
  // Para que sea simple en esta etapa, haremos que recargue con un parámetro en la URL
  const changeTheme = (themeId) => {
    localStorage.setItem('demo_theme', themeId);
    window.location.reload();
  };

  return (
    <div className="fixed bottom-4 left-4 z-[9999] flex gap-2 bg-white/90 backdrop-blur-sm p-2 rounded-2xl shadow-2xl border border-gray-200">
      <p className="text-[10px] font-bold text-gray-400 uppercase vertical-text py-2 border-r pr-2 mr-1">
        Demos
      </p>
      {Object.keys(CLIENT_CONFIG.themes).map((themeId) => (
        <button
          key={themeId}
          onClick={() => changeTheme(themeId)}
          className="px-3 py-2 rounded-xl text-xs font-bold transition-all hover:scale-105 active:scale-95"
          style={{
            backgroundColor: CLIENT_CONFIG.themes[themeId].colors.primary,
            color: '#fff'
          }}
        >
          {CLIENT_CONFIG.themes[themeId].name}
        </button>
      ))}
      <button 
        onClick={() => {
            localStorage.removeItem('demo_theme');
            window.location.reload();
        }}
        className="px-3 py-2 rounded-xl text-xs font-bold bg-gray-200 text-gray-600"
      >
        Reset
      </button>
    </div>
  );
}