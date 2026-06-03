export const CLIENT_CONFIG = {
  // Cambia aquí para ver los distintos estilos: 'natural', 'techno', 'vibrant'
  currentTheme: 'natural', 

  themes: {
    natural: {
      name: "Eco Market",
      logo: null, 
      colors: { 
        primary: "#3e5c40", // Verde bosque profundo
        accent: "#c28e5e",  // Tono tierra/madera
        cream: "#f4f1ea"    // Papel reciclado/crema claro
      },
      layout: "classic",
      showHero: false,
      whatsappMessage: "¡Hola Eco Market! Me gustaría hacer un pedido de productos naturales."
    },
    techno: {  
      name: "Cyber Tech",
      logo: null, 
      colors: { 
        primary: "#0f172a", // Azul noche muy oscuro (Slate 900)
        accent: "#38bdf8",  // Celeste neón (Sky 400)
        cream: "#f1f5f9"    // Gris muy frío y limpio (Slate 100)
      },
      layout: "clean",
      showHero: true,
      whatsappMessage: "Hola Cyber Tech, consulto por disponibilidad de este artículo:"
    },
    vibrant: {
      name: "Candy Pop",
      logo: null,
      colors: { 
        primary: "#7e22ce", // Violeta intenso
        accent: "#f43f5e",  // Rosa/Rojo vibrante
        cream: "#fff1f2"    // Rosa blanquecino muy suave
      },
      layout: "impact",
      showHero: true,
      whatsappMessage: "¡Hola! Vi esto en la web de Candy Pop y me encantó:"
    }
  }
}