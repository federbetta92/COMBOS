import { useTheme } from "../hooks/useTheme"; // Importamos el motor de temas
import whatsappIcon from "../assets/whatsapp.png";
import instagramIcon from "../assets/instagram.png";

export default function Footer() {
  const themeData = useTheme(); // Obtenemos los datos del cliente actual

  return (
    <footer className="bg-brand-primary text-brand-white mt-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">

        {/* INFO DINÁMICA */}
        <div>
          <h3 className="font-semibold uppercase tracking-wide mb-3 text-brand-accent">
            {themeData.name} {/* Nombre dinámico */}
          </h3>
          <p>Tu tienda de confianza con envío a domicilio.</p>
          <p className="mt-1 opacity-80">📍 {themeData.name === "Froporeo" ? "Zona de entregas locales" : "Envíos a todo el país"}</p>
        </div>

        {/* HORARIOS (Podrían ser dinámicos también si los sumas al config) */}
        <div>
          <h3 className="font-semibold uppercase tracking-wide mb-3 text-brand-accent">
            Horarios
          </h3>
          <p>Lunes a Viernes: 9:00 a 20:00</p>
          <p>Sábados: 9:00 a 13:00</p>
          <p className="opacity-80">Domingos y feriados: Cerrado</p>
        </div>

        {/* CONTACTO */}
        <div>
          <h3 className="font-semibold uppercase tracking-wide mb-3 text-brand-accent">
            Contacto
          </h3>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/549XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <img
                src={whatsappIcon}
                alt="WhatsApp"
                className="w-10 h-10"
              />
            </a>

            <a
              href="https://instagram.com/tucuenta"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <img
                src={instagramIcon}
                alt="Instagram"
                className="w-10 h-10"
              />
            </a>
          </div>

          <p className="mt-4 text-sm opacity-80">
            {themeData.layout === "impact" 
              ? "🚀 Envíos flash para clientes seleccionados" 
              : "🚚 Envíos en el día y alrededores"}
          </p>
        </div>
      </div>

      {/* COPYRIGHT DINÁMICO */}
      <div className="text-center text-xs py-4 border-t border-brand-white/20">
        © {new Date().getFullYear()} {themeData.name.toUpperCase()} · Todos los derechos reservados
      </div>
    </footer>
  );
}