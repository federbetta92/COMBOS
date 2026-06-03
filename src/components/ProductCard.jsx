import { useCart } from "../context/CartContext";
import { useTheme } from "../hooks/useTheme";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const themeData = useTheme();

  const styles = {
    classic: {
      card: "rounded-xl shadow-sm bg-white border border-transparent",
      img: "rounded-lg",
      btn: "rounded-lg uppercase text-xs"
    },
    clean: {
      card: "rounded-none bg-transparent border-b border-brand-primary/10 shadow-none",
      img: "rounded-none",
      btn: "rounded-none uppercase tracking-tighter"
    },
    impact: {
      card: "rounded-[2rem] shadow-xl bg-white border-2 border-brand-primary/5",
      img: "rounded-[1.5rem]",
      btn: "rounded-full font-black italic"
    }
  }[themeData.layout];

  return (
    <div className={`p-3 flex flex-col transition-transform hover:scale-[1.02] ${styles.card}`}>
      <div className={`aspect-square mb-3 overflow-hidden bg-brand-cream ${styles.img}`}>
        <img  src={product.image || `https://placehold.co/400x400/png?text=${product.name}`} 
  alt={product.name} 
  className="w-full h-full object-cover"/>
      </div>
      <h3 className="font-bold text-sm text-brand-text line-clamp-2 mb-1">{product.name}</h3>
      <p className="text-brand-primary font-black mb-3">${product.price}</p>
      
      <button
        onClick={() => addToCart(product)}
        className={`mt-auto py-2 bg-brand-accent text-white hover:brightness-110 transition-all ${styles.btn}`}
      >
        Agregar +
      </button>
    </div>
  );
}