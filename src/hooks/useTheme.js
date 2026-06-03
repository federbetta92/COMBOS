import { useEffect, useState } from 'react';
import { CLIENT_CONFIG } from '../config/clientConfig';

export const useTheme = () => {
  // 1. Buscamos si ya hay un tema guardado en la memoria del navegador
  const savedTheme = localStorage.getItem('demo_theme');
  
  // 2. Usamos el tema guardado, o en su defecto, el que viene por defecto en el config
  const initialThemeId = savedTheme && CLIENT_CONFIG.themes[savedTheme] 
    ? savedTheme 
    : CLIENT_CONFIG.currentTheme;

  const [currentThemeId] = useState(initialThemeId);
  const theme = CLIENT_CONFIG.themes[currentThemeId];

  useEffect(() => {
    if (!theme) return;

    const root = document.documentElement;

    // Inyectamos los colores en las variables CSS globales
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-cream', theme.colors.cream);
    
    // Opcional: También inyectamos una clase de layout al body por si queremos estilos extra
    root.setAttribute('data-layout', theme.layout);

  }, [theme]);

  // Retornamos todo el objeto del tema (nombre, logo, layout, etc.)
  return theme;
}