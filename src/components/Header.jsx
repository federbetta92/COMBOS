import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../hooks/useTheme';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const themeData = useTheme();
  const navigate = useNavigate();

  // Esta función decide qué mostrar: o la IMAGEN o el RECUADRO "TU LOGO"
  const renderLogoContent = () => {
    // Si el logo es nulo, vacío o contiene la palabra 'minimal' (que sabemos que no tienes el archivo)
    if (!themeData.logo || themeData.logo === "" || themeData.logo.includes("minimal") || themeData.logo.includes("retro")) {
      return (
        <div className="bg-white/20 border-2 border-dashed border-white/40 w-12 h-12 rounded-lg flex items-center justify-center text-center p-1">
          <span className="text-[9px] font-black leading-tight uppercase tracking-tighter text-white">
            Tu Logo<br/>Aquí
          </span>
        </div>
      );
    }

    // Solo si el logo existe y no es de los "temporales", intentamos cargar la imagen
    return (
      <img 
        src={themeData.logo} 
        alt={themeData.name} 
        className="h-12 w-12 object-contain"
      />
    );
  };

  return (
    <header className="bg-brand-primary text-brand-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        
        <Link to="/" className="flex items-center gap-3 group">
          <div className="transition-transform group-hover:scale-105">
            {renderLogoContent()}
          </div>
          
          <span className={`text-xl font-bold tracking-tight ${themeData.layout === 'impact' ? 'uppercase italic' : ''}`}>
            {themeData.name}
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/checkout" className="relative p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
            <span className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-accent text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-2xl">
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}