// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { ShoppingCart, Star, RefreshCw } from "lucide-react";

// export default function ProductCard({ product }) {
//   const [seed, setSeed] = useState(() => Math.floor(Math.random() * 100000));
//   const [loading, setLoading] = useState(true);

//   const imageUrl = `https://image.pollinations.ai/p/${encodeURIComponent(
//     product.basePrompt
//   )}?width=400&height=400&nologo=true&seed=${seed}`;

//   const triggerVariant = (e) => {
//     e.stopPropagation();
//     setLoading(true);
//     setSeed(Math.floor(Math.random() * 100000));
//   };

//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, scale: 0.9 }}
//       transition={{ duration: 0.4 }}
//       className="bg-zinc-800/50 backdrop-blur-md rounded-2xl overflow-hidden border border-zinc-700/50 shadow-xl flex flex-col group hover:border-cyan-500/50 transition-all duration-300"
//     >
//       {/* Container Image */}
//       <div className="relative aspect-square w-full bg-zinc-950 overflow-hidden">
//         {loading && (
//           <div className="absolute inset-0 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 animate-pulse flex flex-col items-center justify-center gap-2 z-10">
//             <RefreshCw className="w-6 h-6 text-cyan-400 animate-spin" />
//             <span className="text-[10px] tracking-widest text-zinc-400 font-bold uppercase">Génération IA...</span>
//           </div>
//         )}

//         <img
//           src={imageUrl}
//           alt={product.name}
//           className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
//             loading ? "opacity-0 scale-95 blur-sm" : "opacity-100 scale-100 blur-0"
//           }`}
//           onLoad={() => setLoading(false)}
//         />

//         {/* Badge Catégorie */}
//         <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-black tracking-wider uppercase bg-black/60 text-cyan-400 backdrop-blur-md rounded-lg border border-zinc-700/50">
//           {product.category}
//         </span>

//         {/* Rafraîchir la variante */}
//         <button
//           onClick={triggerVariant}
//           className="absolute top-3 right-3 p-2 bg-black/60 hover:bg-cyan-500 hover:text-zinc-950 text-white rounded-xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[-5px] group-hover:translate-y-0"
//           title="Générer une autre variante"
//         >
//           <RefreshCw className="w-4 h-4" />
//         </button>
//       </div>

//       {/* Détails du Produit */}
//       <div className="p-4 flex flex-col flex-grow justify-between gap-4">
//         <div className="space-y-1.5">
//           {/* Étoiles & Notes */}
//           <div className="flex items-center gap-1 text-amber-400 text-xs">
//             <div className="flex items-center">
//               {[...Array(5)].map((_, i) => (
//                 <Star
//                   key={i}
//                   className={`w-3.5 h-3.5 ${
//                     i < Math.floor(product.rating) ? "fill-amber-400" : "text-zinc-600"
//                   }`}
//                 />
//               ))}
//             </div>
//             <span className="font-bold text-zinc-300 ml-1">{product.rating}</span>
//             <span className="text-zinc-500">({product.reviews})</span>
//           </div>

//           <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
//             {product.name}
//           </h3>
          
//           <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
//             {product.description}
//           </p>
//         </div>

//         {/* Prix et Action */}
//         <div className="flex items-center justify-between pt-2 border-t border-zinc-700/30">
//           <div className="flex flex-col">
//             <span className="text-xs text-zinc-500 font-medium">Prix FOB</span>
//             <span className="text-xl font-black text-white">{product.price.toFixed(2)} €</span>
//           </div>

//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="p-2.5 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-xl font-bold flex items-center justify-center transition-colors shadow-lg shadow-cyan-500/10"
//           >
//             <ShoppingCart className="w-4 h-4" />
//           </motion.button>
//         </div>
//       </div>
//     </motion.div>
//   );
// }


import React, { createContext, useState, useContext, useEffect } from "react";

const CurrencyContext = createContext();
const CartContext = createContext();

export function AppProvider({ children }) {
  // Gestion Devise
  const [currency, setCurrency] = useState("€");
  const [exchangeRate, setExchangeRate] = useState(1);

  const clearCart = () => setCart([]);

  useEffect(() => {
    // Taux fictifs simples basés sur 1 € (EUR)
    if (currency === "€") setExchangeRate(1);
    else if (currency === "$") setExchangeRate(1.12); // 1€ = 1.12$
    else if (currency === "FCFA") setExchangeRate(655.95); // 1€ = 655.95 FCFA
  }, [currency]);

  // Gestion Panier
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Nombre total d'articles dans le panier
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);




  // Nouvel état global pour l'utilisateur simulé
  const [user, setUser] = useState(null); 

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, exchangeRate }}>
      <CartContext.Provider value={{ cart, addToCart, totalItems, clearCart, user, 
      login, 
      logout}}>
        {children}
      </CartContext.Provider>
    </CurrencyContext.Provider>


  );
}

// Hooks personnalisés pour un code plus propre
export const useCurrency = () => useContext(CurrencyContext);
export const useCart = () => useContext(CartContext);